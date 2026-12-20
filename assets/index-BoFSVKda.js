(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function D_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Rd={exports:{}},ha={},Pd={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fg;function I_(){if(fg)return Mt;fg=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function _(z){return z===null||typeof z!="object"?null:(z=v&&z[v]||z["@@iterator"],typeof z=="function"?z:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function x(z,ie,Oe){this.props=z,this.context=ie,this.refs=T,this.updater=Oe||M}x.prototype.isReactComponent={},x.prototype.setState=function(z,ie){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ie,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function g(){}g.prototype=x.prototype;function b(z,ie,Oe){this.props=z,this.context=ie,this.refs=T,this.updater=Oe||M}var A=b.prototype=new g;A.constructor=b,E(A,x.prototype),A.isPureReactComponent=!0;var w=Array.isArray,U=Object.prototype.hasOwnProperty,I={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function F(z,ie,Oe){var te,me={},ge=null,_e=null;if(ie!=null)for(te in ie.ref!==void 0&&(_e=ie.ref),ie.key!==void 0&&(ge=""+ie.key),ie)U.call(ie,te)&&!O.hasOwnProperty(te)&&(me[te]=ie[te]);var Ae=arguments.length-2;if(Ae===1)me.children=Oe;else if(1<Ae){for(var Ve=Array(Ae),it=0;it<Ae;it++)Ve[it]=arguments[it+2];me.children=Ve}if(z&&z.defaultProps)for(te in Ae=z.defaultProps,Ae)me[te]===void 0&&(me[te]=Ae[te]);return{$$typeof:s,type:z,key:ge,ref:_e,props:me,_owner:I.current}}function P(z,ie){return{$$typeof:s,type:z.type,key:ie,ref:z.ref,props:z.props,_owner:z._owner}}function R(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function H(z){var ie={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Oe){return ie[Oe]})}var J=/\/+/g;function $(z,ie){return typeof z=="object"&&z!==null&&z.key!=null?H(""+z.key):ie.toString(36)}function ue(z,ie,Oe,te,me){var ge=typeof z;(ge==="undefined"||ge==="boolean")&&(z=null);var _e=!1;if(z===null)_e=!0;else switch(ge){case"string":case"number":_e=!0;break;case"object":switch(z.$$typeof){case s:case e:_e=!0}}if(_e)return _e=z,me=me(_e),z=te===""?"."+$(_e,0):te,w(me)?(Oe="",z!=null&&(Oe=z.replace(J,"$&/")+"/"),ue(me,ie,Oe,"",function(it){return it})):me!=null&&(R(me)&&(me=P(me,Oe+(!me.key||_e&&_e.key===me.key?"":(""+me.key).replace(J,"$&/")+"/")+z)),ie.push(me)),1;if(_e=0,te=te===""?".":te+":",w(z))for(var Ae=0;Ae<z.length;Ae++){ge=z[Ae];var Ve=te+$(ge,Ae);_e+=ue(ge,ie,Oe,Ve,me)}else if(Ve=_(z),typeof Ve=="function")for(z=Ve.call(z),Ae=0;!(ge=z.next()).done;)ge=ge.value,Ve=te+$(ge,Ae++),_e+=ue(ge,ie,Oe,Ve,me);else if(ge==="object")throw ie=String(z),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return _e}function pe(z,ie,Oe){if(z==null)return z;var te=[],me=0;return ue(z,te,"","",function(ge){return ie.call(Oe,ge,me++)}),te}function ae(z){if(z._status===-1){var ie=z._result;ie=ie(),ie.then(function(Oe){(z._status===0||z._status===-1)&&(z._status=1,z._result=Oe)},function(Oe){(z._status===0||z._status===-1)&&(z._status=2,z._result=Oe)}),z._status===-1&&(z._status=0,z._result=ie)}if(z._status===1)return z._result.default;throw z._result}var fe={current:null},V={transition:null},se={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:V,ReactCurrentOwner:I};function re(){throw Error("act(...) is not supported in production builds of React.")}return Mt.Children={map:pe,forEach:function(z,ie,Oe){pe(z,function(){ie.apply(this,arguments)},Oe)},count:function(z){var ie=0;return pe(z,function(){ie++}),ie},toArray:function(z){return pe(z,function(ie){return ie})||[]},only:function(z){if(!R(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Mt.Component=x,Mt.Fragment=t,Mt.Profiler=o,Mt.PureComponent=b,Mt.StrictMode=i,Mt.Suspense=h,Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=se,Mt.act=re,Mt.cloneElement=function(z,ie,Oe){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var te=E({},z.props),me=z.key,ge=z.ref,_e=z._owner;if(ie!=null){if(ie.ref!==void 0&&(ge=ie.ref,_e=I.current),ie.key!==void 0&&(me=""+ie.key),z.type&&z.type.defaultProps)var Ae=z.type.defaultProps;for(Ve in ie)U.call(ie,Ve)&&!O.hasOwnProperty(Ve)&&(te[Ve]=ie[Ve]===void 0&&Ae!==void 0?Ae[Ve]:ie[Ve])}var Ve=arguments.length-2;if(Ve===1)te.children=Oe;else if(1<Ve){Ae=Array(Ve);for(var it=0;it<Ve;it++)Ae[it]=arguments[it+2];te.children=Ae}return{$$typeof:s,type:z.type,key:me,ref:ge,props:te,_owner:_e}},Mt.createContext=function(z){return z={$$typeof:c,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},Mt.createElement=F,Mt.createFactory=function(z){var ie=F.bind(null,z);return ie.type=z,ie},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(z){return{$$typeof:d,render:z}},Mt.isValidElement=R,Mt.lazy=function(z){return{$$typeof:m,_payload:{_status:-1,_result:z},_init:ae}},Mt.memo=function(z,ie){return{$$typeof:p,type:z,compare:ie===void 0?null:ie}},Mt.startTransition=function(z){var ie=V.transition;V.transition={};try{z()}finally{V.transition=ie}},Mt.unstable_act=re,Mt.useCallback=function(z,ie){return fe.current.useCallback(z,ie)},Mt.useContext=function(z){return fe.current.useContext(z)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(z){return fe.current.useDeferredValue(z)},Mt.useEffect=function(z,ie){return fe.current.useEffect(z,ie)},Mt.useId=function(){return fe.current.useId()},Mt.useImperativeHandle=function(z,ie,Oe){return fe.current.useImperativeHandle(z,ie,Oe)},Mt.useInsertionEffect=function(z,ie){return fe.current.useInsertionEffect(z,ie)},Mt.useLayoutEffect=function(z,ie){return fe.current.useLayoutEffect(z,ie)},Mt.useMemo=function(z,ie){return fe.current.useMemo(z,ie)},Mt.useReducer=function(z,ie,Oe){return fe.current.useReducer(z,ie,Oe)},Mt.useRef=function(z){return fe.current.useRef(z)},Mt.useState=function(z){return fe.current.useState(z)},Mt.useSyncExternalStore=function(z,ie,Oe){return fe.current.useSyncExternalStore(z,ie,Oe)},Mt.useTransition=function(){return fe.current.useTransition()},Mt.version="18.3.1",Mt}var pg;function Sf(){return pg||(pg=1,Pd.exports=I_()),Pd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mg;function U_(){if(mg)return ha;mg=1;var s=Sf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,h,p){var m,v={},_=null,M=null;p!==void 0&&(_=""+p),h.key!==void 0&&(_=""+h.key),h.ref!==void 0&&(M=h.ref);for(m in h)i.call(h,m)&&!l.hasOwnProperty(m)&&(v[m]=h[m]);if(d&&d.defaultProps)for(m in h=d.defaultProps,h)v[m]===void 0&&(v[m]=h[m]);return{$$typeof:e,type:d,key:_,ref:M,props:v,_owner:o.current}}return ha.Fragment=t,ha.jsx=c,ha.jsxs=c,ha}var gg;function O_(){return gg||(gg=1,Rd.exports=U_()),Rd.exports}var S=O_(),Qe=Sf();const F_=D_(Qe);var Xl={},Ld={exports:{}},Gn={},Nd={exports:{}},Dd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vg;function k_(){return vg||(vg=1,function(s){function e(V,se){var re=V.length;V.push(se);e:for(;0<re;){var z=re-1>>>1,ie=V[z];if(0<o(ie,se))V[z]=se,V[re]=ie,re=z;else break e}}function t(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var se=V[0],re=V.pop();if(re!==se){V[0]=re;e:for(var z=0,ie=V.length,Oe=ie>>>1;z<Oe;){var te=2*(z+1)-1,me=V[te],ge=te+1,_e=V[ge];if(0>o(me,re))ge<ie&&0>o(_e,me)?(V[z]=_e,V[ge]=re,z=ge):(V[z]=me,V[te]=re,z=te);else if(ge<ie&&0>o(_e,re))V[z]=_e,V[ge]=re,z=ge;else break e}}return se}function o(V,se){var re=V.sortIndex-se.sortIndex;return re!==0?re:V.id-se.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var h=[],p=[],m=1,v=null,_=3,M=!1,E=!1,T=!1,x=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(V){for(var se=t(p);se!==null;){if(se.callback===null)i(p);else if(se.startTime<=V)i(p),se.sortIndex=se.expirationTime,e(h,se);else break;se=t(p)}}function w(V){if(T=!1,A(V),!E)if(t(h)!==null)E=!0,ae(U);else{var se=t(p);se!==null&&fe(w,se.startTime-V)}}function U(V,se){E=!1,T&&(T=!1,g(F),F=-1),M=!0;var re=_;try{for(A(se),v=t(h);v!==null&&(!(v.expirationTime>se)||V&&!H());){var z=v.callback;if(typeof z=="function"){v.callback=null,_=v.priorityLevel;var ie=z(v.expirationTime<=se);se=s.unstable_now(),typeof ie=="function"?v.callback=ie:v===t(h)&&i(h),A(se)}else i(h);v=t(h)}if(v!==null)var Oe=!0;else{var te=t(p);te!==null&&fe(w,te.startTime-se),Oe=!1}return Oe}finally{v=null,_=re,M=!1}}var I=!1,O=null,F=-1,P=5,R=-1;function H(){return!(s.unstable_now()-R<P)}function J(){if(O!==null){var V=s.unstable_now();R=V;var se=!0;try{se=O(!0,V)}finally{se?$():(I=!1,O=null)}}else I=!1}var $;if(typeof b=="function")$=function(){b(J)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,pe=ue.port2;ue.port1.onmessage=J,$=function(){pe.postMessage(null)}}else $=function(){x(J,0)};function ae(V){O=V,I||(I=!0,$())}function fe(V,se){F=x(function(){V(s.unstable_now())},se)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,ae(U))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(V){switch(_){case 1:case 2:case 3:var se=3;break;default:se=_}var re=_;_=se;try{return V()}finally{_=re}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,se){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var re=_;_=V;try{return se()}finally{_=re}},s.unstable_scheduleCallback=function(V,se,re){var z=s.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?z+re:z):re=z,V){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=re+ie,V={id:m++,callback:se,priorityLevel:V,startTime:re,expirationTime:ie,sortIndex:-1},re>z?(V.sortIndex=re,e(p,V),t(h)===null&&V===t(p)&&(T?(g(F),F=-1):T=!0,fe(w,re-z))):(V.sortIndex=ie,e(h,V),E||M||(E=!0,ae(U))),V},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(V){var se=_;return function(){var re=_;_=se;try{return V.apply(this,arguments)}finally{_=re}}}}(Dd)),Dd}var xg;function z_(){return xg||(xg=1,Nd.exports=k_()),Nd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _g;function B_(){if(_g)return Gn;_g=1;var s=Sf(),e=z_();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)r+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function l(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(o[n]=r,n=0;n<r.length;n++)i.add(r[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function _(n){return h.call(v,n)?!0:h.call(m,n)?!1:p.test(n)?v[n]=!0:(m[n]=!0,!1)}function M(n,r,a,u){if(a!==null&&a.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,r,a,u){if(r===null||typeof r>"u"||M(n,r,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function T(n,r,a,u,f,y,C){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=u,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=r,this.sanitizeURL=y,this.removeEmptyString=C}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];x[r]=new T(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function b(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(g,b);x[r]=new T(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(g,b);x[r]=new T(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(g,b);x[r]=new T(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function A(n,r,a,u){var f=x.hasOwnProperty(r)?x[r]:null;(f!==null?f.type!==0:u||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(E(r,a,f,u)&&(a=null),u||f===null?_(r)&&(a===null?n.removeAttribute(r):n.setAttribute(r,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(r=f.attributeName,u=f.attributeNamespace,a===null?n.removeAttribute(r):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,u?n.setAttributeNS(u,r,a):n.setAttribute(r,a))))}var w=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),I=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),H=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),ue=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),V=Symbol.iterator;function se(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var re=Object.assign,z;function ie(n){if(z===void 0)try{throw Error()}catch(a){var r=a.stack.trim().match(/\n( *(at )?)/);z=r&&r[1]||""}return`
`+z+n}var Oe=!1;function te(n,r){if(!n||Oe)return"";Oe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(oe){var u=oe}Reflect.construct(n,[],r)}else{try{r.call()}catch(oe){u=oe}n.call(r.prototype)}else{try{throw Error()}catch(oe){u=oe}n()}}catch(oe){if(oe&&u&&typeof oe.stack=="string"){for(var f=oe.stack.split(`
`),y=u.stack.split(`
`),C=f.length-1,k=y.length-1;1<=C&&0<=k&&f[C]!==y[k];)k--;for(;1<=C&&0<=k;C--,k--)if(f[C]!==y[k]){if(C!==1||k!==1)do if(C--,k--,0>k||f[C]!==y[k]){var G=`
`+f[C].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=C&&0<=k);break}}}finally{Oe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function me(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=te(n.type,!1),n;case 11:return n=te(n.type.render,!1),n;case 1:return n=te(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case O:return"Fragment";case I:return"Portal";case P:return"Profiler";case F:return"StrictMode";case $:return"Suspense";case ue:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case R:return(n._context.displayName||"Context")+".Provider";case J:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case pe:return r=n.displayName||null,r!==null?r:ge(n.type)||"Memo";case ae:r=n._payload,n=n._init;try{return ge(n(r))}catch{}}return null}function _e(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(r);case 8:return r===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Ae(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ve(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function it(n){var r=Ve(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),u=""+n[r];if(!n.hasOwnProperty(r)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,y=a.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return f.call(this)},set:function(C){u=""+C,y.call(this,C)}}),Object.defineProperty(n,r,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(C){u=""+C},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function St(n){n._valueTracker||(n._valueTracker=it(n))}function Le(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var a=r.getValue(),u="";return n&&(u=Ve(n)?n.checked?"true":"false":n.value),n=u,n!==a?(r.setValue(n),!0):!1}function at(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function W(n,r){var a=r.checked;return re({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function ye(n,r){var a=r.defaultValue==null?"":r.defaultValue,u=r.checked!=null?r.checked:r.defaultChecked;a=Ae(r.value!=null?r.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function xe(n,r){r=r.checked,r!=null&&A(n,"checked",r,!1)}function we(n,r){xe(n,r);var a=Ae(r.value),u=r.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Ze(n,r.type,a):r.hasOwnProperty("defaultValue")&&Ze(n,r.type,Ae(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function be(n,r,a){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var u=r.type;if(!(u!=="submit"&&u!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,a||r===n.value||(n.value=r),n.defaultValue=r}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Ze(n,r,a){(r!=="number"||at(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ue=Array.isArray;function D(n,r,a,u){if(n=n.options,r){r={};for(var f=0;f<a.length;f++)r["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=r.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&u&&(n[a].defaultSelected=!0)}else{for(a=""+Ae(a),r=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,u&&(n[f].defaultSelected=!0);return}r!==null||n[f].disabled||(r=n[f])}r!==null&&(r.selected=!0)}}function L(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return re({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Z(n,r){var a=r.value;if(a==null){if(a=r.children,r=r.defaultValue,a!=null){if(r!=null)throw Error(t(92));if(Ue(a)){if(1<a.length)throw Error(t(93));a=a[0]}r=a}r==null&&(r=""),a=r}n._wrapperState={initialValue:Ae(a)}}function ve(n,r){var a=Ae(r.value),u=Ae(r.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),r.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function K(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function Q(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function De(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?Q(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,de=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,a,u,f){MSApp.execUnsafeLocalFunction(function(){return n(r,a,u,f)})}:n}(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function We(n,r){if(r){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=r;return}}n.textContent=r}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Me=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(n){Me.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Ee[r]=Ee[n]})});function Be(n,r,a){return r==null||typeof r=="boolean"||r===""?"":a||typeof r!="number"||r===0||Ee.hasOwnProperty(n)&&Ee[n]?(""+r).trim():r+"px"}function Ce(n,r){n=n.style;for(var a in r)if(r.hasOwnProperty(a)){var u=a.indexOf("--")===0,f=Be(a,r[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,f):n[a]=f}}var ze=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qe(n,r){if(r){if(ze[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Ke(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ft=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ge=null,he=null,Se=null;function $e(n){if(n=Ko(n)){if(typeof Ge!="function")throw Error(t(280));var r=n.stateNode;r&&(r=al(r),Ge(n.stateNode,n.type,r))}}function je(n){he?Se?Se.push(n):Se=[n]:he=n}function dt(){if(he){var n=he,r=Se;if(Se=he=null,$e(n),r)for(n=0;n<r.length;n++)$e(r[n])}}function Ot(n,r){return n(r)}function Jt(){}var Et=!1;function On(n,r,a){if(Et)return n(r,a);Et=!0;try{return Ot(n,r,a)}finally{Et=!1,(he!==null||Se!==null)&&(Jt(),dt())}}function Pn(n,r){var a=n.stateNode;if(a===null)return null;var u=al(a);if(u===null)return null;a=u[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,r,typeof a));return a}var bs=!1;if(d)try{var hr={};Object.defineProperty(hr,"passive",{get:function(){bs=!0}}),window.addEventListener("test",hr,hr),window.removeEventListener("test",hr,hr)}catch{bs=!1}function Vi(n,r,a,u,f,y,C,k,G){var oe=Array.prototype.slice.call(arguments,3);try{r.apply(a,oe)}catch(Re){this.onError(Re)}}var Gi=!1,$r=null,Yr=!1,fr=null,Ha={onError:function(n){Gi=!0,$r=n}};function As(n,r,a,u,f,y,C,k,G){Gi=!1,$r=null,Vi.apply(Ha,arguments)}function Va(n,r,a,u,f,y,C,k,G){if(As.apply(this,arguments),Gi){if(Gi){var oe=$r;Gi=!1,$r=null}else throw Error(t(198));Yr||(Yr=!0,fr=oe)}}function Ci(n){var r=n,a=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,r.flags&4098&&(a=r.return),n=r.return;while(n)}return r.tag===3?a:null}function Ga(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function ja(n){if(Ci(n)!==n)throw Error(t(188))}function Kc(n){var r=n.alternate;if(!r){if(r=Ci(n),r===null)throw Error(t(188));return r!==n?null:n}for(var a=n,u=r;;){var f=a.return;if(f===null)break;var y=f.alternate;if(y===null){if(u=f.return,u!==null){a=u;continue}break}if(f.child===y.child){for(y=f.child;y;){if(y===a)return ja(f),n;if(y===u)return ja(f),r;y=y.sibling}throw Error(t(188))}if(a.return!==u.return)a=f,u=y;else{for(var C=!1,k=f.child;k;){if(k===a){C=!0,a=f,u=y;break}if(k===u){C=!0,u=f,a=y;break}k=k.sibling}if(!C){for(k=y.child;k;){if(k===a){C=!0,a=y,u=f;break}if(k===u){C=!0,u=y,a=f;break}k=k.sibling}if(!C)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:r}function N(n){return n=Kc(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=Y(n);if(r!==null)return r;n=n.sibling}return null}var le=e.unstable_scheduleCallback,ce=e.unstable_cancelCallback,q=e.unstable_shouldYield,ke=e.unstable_requestPaint,Ie=e.unstable_now,rt=e.unstable_getCurrentPriorityLevel,tt=e.unstable_ImmediatePriority,pt=e.unstable_UserBlockingPriority,gt=e.unstable_NormalPriority,st=e.unstable_LowPriority,Tt=e.unstable_IdlePriority,Dt=null,wt=null;function Mn(n){if(wt&&typeof wt.onCommitFiberRoot=="function")try{wt.onCommitFiberRoot(Dt,n,void 0,(n.current.flags&128)===128)}catch{}}var xt=Math.clz32?Math.clz32:Pt,lt=Math.log,pi=Math.LN2;function Pt(n){return n>>>=0,n===0?32:31-(lt(n)/pi|0)|0}var Sn=64,mi=4194304;function sn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ri(n,r){var a=n.pendingLanes;if(a===0)return 0;var u=0,f=n.suspendedLanes,y=n.pingedLanes,C=a&268435455;if(C!==0){var k=C&~f;k!==0?u=sn(k):(y&=C,y!==0&&(u=sn(y)))}else C=a&~f,C!==0?u=sn(C):y!==0&&(u=sn(y));if(u===0)return 0;if(r!==0&&r!==u&&!(r&f)&&(f=u&-u,y=r&-r,f>=y||f===16&&(y&4194240)!==0))return r;if(u&4&&(u|=a&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=u;0<r;)a=31-xt(r),f=1<<a,u|=n[a],r&=~f;return u}function Vt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ri(n,r){for(var a=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,y=n.pendingLanes;0<y;){var C=31-xt(y),k=1<<C,G=f[C];G===-1?(!(k&a)||k&u)&&(f[C]=Vt(k,r)):G<=r&&(n.expiredLanes|=k),y&=~k}}function ji(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ln(){var n=Sn;return Sn<<=1,!(Sn&4194240)&&(Sn=64),n}function si(n){for(var r=[],a=0;31>a;a++)r.push(n);return r}function Fn(n,r,a){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-xt(r),n[r]=a}function Wa(n,r){var a=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-xt(a),y=1<<f;r[f]=0,u[f]=-1,n[f]=-1,a&=~y}}function Jc(n,r){var a=n.entangledLanes|=r;for(n=n.entanglements;a;){var u=31-xt(a),f=1<<u;f&r|n[u]&r&&(n[u]|=r),a&=~f}}var Ft=0;function Wf(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Xf,Qc,$f,Yf,qf,eu=!1,Xa=[],pr=null,mr=null,gr=null,Uo=new Map,Oo=new Map,vr=[],tx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Zf(n,r){switch(n){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":Uo.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oo.delete(r.pointerId)}}function Fo(n,r,a,u,f,y){return n===null||n.nativeEvent!==y?(n={blockedOn:r,domEventName:a,eventSystemFlags:u,nativeEvent:y,targetContainers:[f]},r!==null&&(r=Ko(r),r!==null&&Qc(r)),n):(n.eventSystemFlags|=u,r=n.targetContainers,f!==null&&r.indexOf(f)===-1&&r.push(f),n)}function nx(n,r,a,u,f){switch(r){case"focusin":return pr=Fo(pr,n,r,a,u,f),!0;case"dragenter":return mr=Fo(mr,n,r,a,u,f),!0;case"mouseover":return gr=Fo(gr,n,r,a,u,f),!0;case"pointerover":var y=f.pointerId;return Uo.set(y,Fo(Uo.get(y)||null,n,r,a,u,f)),!0;case"gotpointercapture":return y=f.pointerId,Oo.set(y,Fo(Oo.get(y)||null,n,r,a,u,f)),!0}return!1}function Kf(n){var r=qr(n.target);if(r!==null){var a=Ci(r);if(a!==null){if(r=a.tag,r===13){if(r=Ga(a),r!==null){n.blockedOn=r,qf(n.priority,function(){$f(a)});return}}else if(r===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function $a(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var a=nu(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);ft=u,a.target.dispatchEvent(u),ft=null}else return r=Ko(a),r!==null&&Qc(r),n.blockedOn=a,!1;r.shift()}return!0}function Jf(n,r,a){$a(n)&&a.delete(r)}function ix(){eu=!1,pr!==null&&$a(pr)&&(pr=null),mr!==null&&$a(mr)&&(mr=null),gr!==null&&$a(gr)&&(gr=null),Uo.forEach(Jf),Oo.forEach(Jf)}function ko(n,r){n.blockedOn===r&&(n.blockedOn=null,eu||(eu=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,ix)))}function zo(n){function r(f){return ko(f,n)}if(0<Xa.length){ko(Xa[0],n);for(var a=1;a<Xa.length;a++){var u=Xa[a];u.blockedOn===n&&(u.blockedOn=null)}}for(pr!==null&&ko(pr,n),mr!==null&&ko(mr,n),gr!==null&&ko(gr,n),Uo.forEach(r),Oo.forEach(r),a=0;a<vr.length;a++)u=vr[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<vr.length&&(a=vr[0],a.blockedOn===null);)Kf(a),a.blockedOn===null&&vr.shift()}var Cs=w.ReactCurrentBatchConfig,Ya=!0;function rx(n,r,a,u){var f=Ft,y=Cs.transition;Cs.transition=null;try{Ft=1,tu(n,r,a,u)}finally{Ft=f,Cs.transition=y}}function sx(n,r,a,u){var f=Ft,y=Cs.transition;Cs.transition=null;try{Ft=4,tu(n,r,a,u)}finally{Ft=f,Cs.transition=y}}function tu(n,r,a,u){if(Ya){var f=nu(n,r,a,u);if(f===null)_u(n,r,u,qa,a),Zf(n,u);else if(nx(f,n,r,a,u))u.stopPropagation();else if(Zf(n,u),r&4&&-1<tx.indexOf(n)){for(;f!==null;){var y=Ko(f);if(y!==null&&Xf(y),y=nu(n,r,a,u),y===null&&_u(n,r,u,qa,a),y===f)break;f=y}f!==null&&u.stopPropagation()}else _u(n,r,u,null,a)}}var qa=null;function nu(n,r,a,u){if(qa=null,n=j(u),n=qr(n),n!==null)if(r=Ci(n),r===null)n=null;else if(a=r.tag,a===13){if(n=Ga(r),n!==null)return n;n=null}else if(a===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return qa=n,null}function Qf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(rt()){case tt:return 1;case pt:return 4;case gt:case st:return 16;case Tt:return 536870912;default:return 16}default:return 16}}var xr=null,iu=null,Za=null;function ep(){if(Za)return Za;var n,r=iu,a=r.length,u,f="value"in xr?xr.value:xr.textContent,y=f.length;for(n=0;n<a&&r[n]===f[n];n++);var C=a-n;for(u=1;u<=C&&r[a-u]===f[y-u];u++);return Za=f.slice(n,1<u?1-u:void 0)}function Ka(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Ja(){return!0}function tp(){return!1}function qn(n){function r(a,u,f,y,C){this._reactName=a,this._targetInst=f,this.type=u,this.nativeEvent=y,this.target=C,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(y):y[k]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?Ja:tp,this.isPropagationStopped=tp,this}return re(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),r}var Rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ru=qn(Rs),Bo=re({},Rs,{view:0,detail:0}),ox=qn(Bo),su,ou,Ho,Qa=re({},Bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ho&&(Ho&&n.type==="mousemove"?(su=n.screenX-Ho.screenX,ou=n.screenY-Ho.screenY):ou=su=0,Ho=n),su)},movementY:function(n){return"movementY"in n?n.movementY:ou}}),np=qn(Qa),ax=re({},Qa,{dataTransfer:0}),lx=qn(ax),cx=re({},Bo,{relatedTarget:0}),au=qn(cx),ux=re({},Rs,{animationName:0,elapsedTime:0,pseudoElement:0}),dx=qn(ux),hx=re({},Rs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),fx=qn(hx),px=re({},Rs,{data:0}),ip=qn(px),mx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xx(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=vx[n])?!!r[n]:!1}function lu(){return xx}var _x=re({},Bo,{key:function(n){if(n.key){var r=mx[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Ka(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?gx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lu,charCode:function(n){return n.type==="keypress"?Ka(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ka(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),yx=qn(_x),Mx=re({},Qa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rp=qn(Mx),Sx=re({},Bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lu}),Ex=qn(Sx),wx=re({},Rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Tx=qn(wx),bx=re({},Qa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Ax=qn(bx),Cx=[9,13,27,32],cu=d&&"CompositionEvent"in window,Vo=null;d&&"documentMode"in document&&(Vo=document.documentMode);var Rx=d&&"TextEvent"in window&&!Vo,sp=d&&(!cu||Vo&&8<Vo&&11>=Vo),op=" ",ap=!1;function lp(n,r){switch(n){case"keyup":return Cx.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ps=!1;function Px(n,r){switch(n){case"compositionend":return cp(r);case"keypress":return r.which!==32?null:(ap=!0,op);case"textInput":return n=r.data,n===op&&ap?null:n;default:return null}}function Lx(n,r){if(Ps)return n==="compositionend"||!cu&&lp(n,r)?(n=ep(),Za=iu=xr=null,Ps=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return sp&&r.locale!=="ko"?null:r.data;default:return null}}var Nx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function up(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!Nx[n.type]:r==="textarea"}function dp(n,r,a,u){je(u),r=rl(r,"onChange"),0<r.length&&(a=new ru("onChange","change",null,a,u),n.push({event:a,listeners:r}))}var Go=null,jo=null;function Dx(n){Rp(n,0)}function el(n){var r=Us(n);if(Le(r))return n}function Ix(n,r){if(n==="change")return r}var hp=!1;if(d){var uu;if(d){var du="oninput"in document;if(!du){var fp=document.createElement("div");fp.setAttribute("oninput","return;"),du=typeof fp.oninput=="function"}uu=du}else uu=!1;hp=uu&&(!document.documentMode||9<document.documentMode)}function pp(){Go&&(Go.detachEvent("onpropertychange",mp),jo=Go=null)}function mp(n){if(n.propertyName==="value"&&el(jo)){var r=[];dp(r,jo,n,j(n)),On(Dx,r)}}function Ux(n,r,a){n==="focusin"?(pp(),Go=r,jo=a,Go.attachEvent("onpropertychange",mp)):n==="focusout"&&pp()}function Ox(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return el(jo)}function Fx(n,r){if(n==="click")return el(r)}function kx(n,r){if(n==="input"||n==="change")return el(r)}function zx(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var gi=typeof Object.is=="function"?Object.is:zx;function Wo(n,r){if(gi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var a=Object.keys(n),u=Object.keys(r);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var f=a[u];if(!h.call(r,f)||!gi(n[f],r[f]))return!1}return!0}function gp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function vp(n,r){var a=gp(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=r&&u>=r)return{node:a,offset:r-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=gp(a)}}function xp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?xp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function _p(){for(var n=window,r=at();r instanceof n.HTMLIFrameElement;){try{var a=typeof r.contentWindow.location.href=="string"}catch{a=!1}if(a)n=r.contentWindow;else break;r=at(n.document)}return r}function hu(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function Bx(n){var r=_p(),a=n.focusedElem,u=n.selectionRange;if(r!==a&&a&&a.ownerDocument&&xp(a.ownerDocument.documentElement,a)){if(u!==null&&hu(a)){if(r=u.start,n=u.end,n===void 0&&(n=r),"selectionStart"in a)a.selectionStart=r,a.selectionEnd=Math.min(n,a.value.length);else if(n=(r=a.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,y=Math.min(u.start,f);u=u.end===void 0?y:Math.min(u.end,f),!n.extend&&y>u&&(f=u,u=y,y=f),f=vp(a,y);var C=vp(a,u);f&&C&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==C.node||n.focusOffset!==C.offset)&&(r=r.createRange(),r.setStart(f.node,f.offset),n.removeAllRanges(),y>u?(n.addRange(r),n.extend(C.node,C.offset)):(r.setEnd(C.node,C.offset),n.addRange(r)))}}for(r=[],n=a;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<r.length;a++)n=r[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Hx=d&&"documentMode"in document&&11>=document.documentMode,Ls=null,fu=null,Xo=null,pu=!1;function yp(n,r,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;pu||Ls==null||Ls!==at(u)||(u=Ls,"selectionStart"in u&&hu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Xo&&Wo(Xo,u)||(Xo=u,u=rl(fu,"onSelect"),0<u.length&&(r=new ru("onSelect","select",null,r,a),n.push({event:r,listeners:u}),r.target=Ls)))}function tl(n,r){var a={};return a[n.toLowerCase()]=r.toLowerCase(),a["Webkit"+n]="webkit"+r,a["Moz"+n]="moz"+r,a}var Ns={animationend:tl("Animation","AnimationEnd"),animationiteration:tl("Animation","AnimationIteration"),animationstart:tl("Animation","AnimationStart"),transitionend:tl("Transition","TransitionEnd")},mu={},Mp={};d&&(Mp=document.createElement("div").style,"AnimationEvent"in window||(delete Ns.animationend.animation,delete Ns.animationiteration.animation,delete Ns.animationstart.animation),"TransitionEvent"in window||delete Ns.transitionend.transition);function nl(n){if(mu[n])return mu[n];if(!Ns[n])return n;var r=Ns[n],a;for(a in r)if(r.hasOwnProperty(a)&&a in Mp)return mu[n]=r[a];return n}var Sp=nl("animationend"),Ep=nl("animationiteration"),wp=nl("animationstart"),Tp=nl("transitionend"),bp=new Map,Ap="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _r(n,r){bp.set(n,r),l(r,[n])}for(var gu=0;gu<Ap.length;gu++){var vu=Ap[gu],Vx=vu.toLowerCase(),Gx=vu[0].toUpperCase()+vu.slice(1);_r(Vx,"on"+Gx)}_r(Sp,"onAnimationEnd"),_r(Ep,"onAnimationIteration"),_r(wp,"onAnimationStart"),_r("dblclick","onDoubleClick"),_r("focusin","onFocus"),_r("focusout","onBlur"),_r(Tp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jx=new Set("cancel close invalid load scroll toggle".split(" ").concat($o));function Cp(n,r,a){var u=n.type||"unknown-event";n.currentTarget=a,Va(u,r,void 0,n),n.currentTarget=null}function Rp(n,r){r=(r&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],f=u.event;u=u.listeners;e:{var y=void 0;if(r)for(var C=u.length-1;0<=C;C--){var k=u[C],G=k.instance,oe=k.currentTarget;if(k=k.listener,G!==y&&f.isPropagationStopped())break e;Cp(f,k,oe),y=G}else for(C=0;C<u.length;C++){if(k=u[C],G=k.instance,oe=k.currentTarget,k=k.listener,G!==y&&f.isPropagationStopped())break e;Cp(f,k,oe),y=G}}}if(Yr)throw n=fr,Yr=!1,fr=null,n}function Wt(n,r){var a=r[Tu];a===void 0&&(a=r[Tu]=new Set);var u=n+"__bubble";a.has(u)||(Pp(r,n,2,!1),a.add(u))}function xu(n,r,a){var u=0;r&&(u|=4),Pp(a,n,u,r)}var il="_reactListening"+Math.random().toString(36).slice(2);function Yo(n){if(!n[il]){n[il]=!0,i.forEach(function(a){a!=="selectionchange"&&(jx.has(a)||xu(a,!1,n),xu(a,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[il]||(r[il]=!0,xu("selectionchange",!1,r))}}function Pp(n,r,a,u){switch(Qf(r)){case 1:var f=rx;break;case 4:f=sx;break;default:f=tu}a=f.bind(null,r,a,n),f=void 0,!bs||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(f=!0),u?f!==void 0?n.addEventListener(r,a,{capture:!0,passive:f}):n.addEventListener(r,a,!0):f!==void 0?n.addEventListener(r,a,{passive:f}):n.addEventListener(r,a,!1)}function _u(n,r,a,u,f){var y=u;if(!(r&1)&&!(r&2)&&u!==null)e:for(;;){if(u===null)return;var C=u.tag;if(C===3||C===4){var k=u.stateNode.containerInfo;if(k===f||k.nodeType===8&&k.parentNode===f)break;if(C===4)for(C=u.return;C!==null;){var G=C.tag;if((G===3||G===4)&&(G=C.stateNode.containerInfo,G===f||G.nodeType===8&&G.parentNode===f))return;C=C.return}for(;k!==null;){if(C=qr(k),C===null)return;if(G=C.tag,G===5||G===6){u=y=C;continue e}k=k.parentNode}}u=u.return}On(function(){var oe=y,Re=j(a),Ne=[];e:{var Te=bp.get(n);if(Te!==void 0){var Ye=ru,et=n;switch(n){case"keypress":if(Ka(a)===0)break e;case"keydown":case"keyup":Ye=yx;break;case"focusin":et="focus",Ye=au;break;case"focusout":et="blur",Ye=au;break;case"beforeblur":case"afterblur":Ye=au;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ye=np;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ye=lx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ye=Ex;break;case Sp:case Ep:case wp:Ye=dx;break;case Tp:Ye=Tx;break;case"scroll":Ye=ox;break;case"wheel":Ye=Ax;break;case"copy":case"cut":case"paste":Ye=fx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ye=rp}var nt=(r&4)!==0,Qt=!nt&&n==="scroll",ee=nt?Te!==null?Te+"Capture":null:Te;nt=[];for(var X=oe,ne;X!==null;){ne=X;var Fe=ne.stateNode;if(ne.tag===5&&Fe!==null&&(ne=Fe,ee!==null&&(Fe=Pn(X,ee),Fe!=null&&nt.push(qo(X,Fe,ne)))),Qt)break;X=X.return}0<nt.length&&(Te=new Ye(Te,et,null,a,Re),Ne.push({event:Te,listeners:nt}))}}if(!(r&7)){e:{if(Te=n==="mouseover"||n==="pointerover",Ye=n==="mouseout"||n==="pointerout",Te&&a!==ft&&(et=a.relatedTarget||a.fromElement)&&(qr(et)||et[Wi]))break e;if((Ye||Te)&&(Te=Re.window===Re?Re:(Te=Re.ownerDocument)?Te.defaultView||Te.parentWindow:window,Ye?(et=a.relatedTarget||a.toElement,Ye=oe,et=et?qr(et):null,et!==null&&(Qt=Ci(et),et!==Qt||et.tag!==5&&et.tag!==6)&&(et=null)):(Ye=null,et=oe),Ye!==et)){if(nt=np,Fe="onMouseLeave",ee="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(nt=rp,Fe="onPointerLeave",ee="onPointerEnter",X="pointer"),Qt=Ye==null?Te:Us(Ye),ne=et==null?Te:Us(et),Te=new nt(Fe,X+"leave",Ye,a,Re),Te.target=Qt,Te.relatedTarget=ne,Fe=null,qr(Re)===oe&&(nt=new nt(ee,X+"enter",et,a,Re),nt.target=ne,nt.relatedTarget=Qt,Fe=nt),Qt=Fe,Ye&&et)t:{for(nt=Ye,ee=et,X=0,ne=nt;ne;ne=Ds(ne))X++;for(ne=0,Fe=ee;Fe;Fe=Ds(Fe))ne++;for(;0<X-ne;)nt=Ds(nt),X--;for(;0<ne-X;)ee=Ds(ee),ne--;for(;X--;){if(nt===ee||ee!==null&&nt===ee.alternate)break t;nt=Ds(nt),ee=Ds(ee)}nt=null}else nt=null;Ye!==null&&Lp(Ne,Te,Ye,nt,!1),et!==null&&Qt!==null&&Lp(Ne,Qt,et,nt,!0)}}e:{if(Te=oe?Us(oe):window,Ye=Te.nodeName&&Te.nodeName.toLowerCase(),Ye==="select"||Ye==="input"&&Te.type==="file")var ot=Ix;else if(up(Te))if(hp)ot=kx;else{ot=Ox;var ct=Ux}else(Ye=Te.nodeName)&&Ye.toLowerCase()==="input"&&(Te.type==="checkbox"||Te.type==="radio")&&(ot=Fx);if(ot&&(ot=ot(n,oe))){dp(Ne,ot,a,Re);break e}ct&&ct(n,Te,oe),n==="focusout"&&(ct=Te._wrapperState)&&ct.controlled&&Te.type==="number"&&Ze(Te,"number",Te.value)}switch(ct=oe?Us(oe):window,n){case"focusin":(up(ct)||ct.contentEditable==="true")&&(Ls=ct,fu=oe,Xo=null);break;case"focusout":Xo=fu=Ls=null;break;case"mousedown":pu=!0;break;case"contextmenu":case"mouseup":case"dragend":pu=!1,yp(Ne,a,Re);break;case"selectionchange":if(Hx)break;case"keydown":case"keyup":yp(Ne,a,Re)}var ut;if(cu)e:{switch(n){case"compositionstart":var mt="onCompositionStart";break e;case"compositionend":mt="onCompositionEnd";break e;case"compositionupdate":mt="onCompositionUpdate";break e}mt=void 0}else Ps?lp(n,a)&&(mt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(mt="onCompositionStart");mt&&(sp&&a.locale!=="ko"&&(Ps||mt!=="onCompositionStart"?mt==="onCompositionEnd"&&Ps&&(ut=ep()):(xr=Re,iu="value"in xr?xr.value:xr.textContent,Ps=!0)),ct=rl(oe,mt),0<ct.length&&(mt=new ip(mt,n,null,a,Re),Ne.push({event:mt,listeners:ct}),ut?mt.data=ut:(ut=cp(a),ut!==null&&(mt.data=ut)))),(ut=Rx?Px(n,a):Lx(n,a))&&(oe=rl(oe,"onBeforeInput"),0<oe.length&&(Re=new ip("onBeforeInput","beforeinput",null,a,Re),Ne.push({event:Re,listeners:oe}),Re.data=ut))}Rp(Ne,r)})}function qo(n,r,a){return{instance:n,listener:r,currentTarget:a}}function rl(n,r){for(var a=r+"Capture",u=[];n!==null;){var f=n,y=f.stateNode;f.tag===5&&y!==null&&(f=y,y=Pn(n,a),y!=null&&u.unshift(qo(n,y,f)),y=Pn(n,r),y!=null&&u.push(qo(n,y,f))),n=n.return}return u}function Ds(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Lp(n,r,a,u,f){for(var y=r._reactName,C=[];a!==null&&a!==u;){var k=a,G=k.alternate,oe=k.stateNode;if(G!==null&&G===u)break;k.tag===5&&oe!==null&&(k=oe,f?(G=Pn(a,y),G!=null&&C.unshift(qo(a,G,k))):f||(G=Pn(a,y),G!=null&&C.push(qo(a,G,k)))),a=a.return}C.length!==0&&n.push({event:r,listeners:C})}var Wx=/\r\n?/g,Xx=/\u0000|\uFFFD/g;function Np(n){return(typeof n=="string"?n:""+n).replace(Wx,`
`).replace(Xx,"")}function sl(n,r,a){if(r=Np(r),Np(n)!==r&&a)throw Error(t(425))}function ol(){}var yu=null,Mu=null;function Su(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Eu=typeof setTimeout=="function"?setTimeout:void 0,$x=typeof clearTimeout=="function"?clearTimeout:void 0,Dp=typeof Promise=="function"?Promise:void 0,Yx=typeof queueMicrotask=="function"?queueMicrotask:typeof Dp<"u"?function(n){return Dp.resolve(null).then(n).catch(qx)}:Eu;function qx(n){setTimeout(function(){throw n})}function wu(n,r){var a=r,u=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(u===0){n.removeChild(f),zo(r);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=f}while(a);zo(r)}function yr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Ip(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(r===0)return n;r--}else a==="/$"&&r++}n=n.previousSibling}return null}var Is=Math.random().toString(36).slice(2),Pi="__reactFiber$"+Is,Zo="__reactProps$"+Is,Wi="__reactContainer$"+Is,Tu="__reactEvents$"+Is,Zx="__reactListeners$"+Is,Kx="__reactHandles$"+Is;function qr(n){var r=n[Pi];if(r)return r;for(var a=n.parentNode;a;){if(r=a[Wi]||a[Pi]){if(a=r.alternate,r.child!==null||a!==null&&a.child!==null)for(n=Ip(n);n!==null;){if(a=n[Pi])return a;n=Ip(n)}return r}n=a,a=n.parentNode}return null}function Ko(n){return n=n[Pi]||n[Wi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Us(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function al(n){return n[Zo]||null}var bu=[],Os=-1;function Mr(n){return{current:n}}function Xt(n){0>Os||(n.current=bu[Os],bu[Os]=null,Os--)}function Gt(n,r){Os++,bu[Os]=n.current,n.current=r}var Sr={},En=Mr(Sr),kn=Mr(!1),Zr=Sr;function Fs(n,r){var a=n.type.contextTypes;if(!a)return Sr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===r)return u.__reactInternalMemoizedMaskedChildContext;var f={},y;for(y in a)f[y]=r[y];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=f),f}function zn(n){return n=n.childContextTypes,n!=null}function ll(){Xt(kn),Xt(En)}function Up(n,r,a){if(En.current!==Sr)throw Error(t(168));Gt(En,r),Gt(kn,a)}function Op(n,r,a){var u=n.stateNode;if(r=r.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var f in u)if(!(f in r))throw Error(t(108,_e(n)||"Unknown",f));return re({},a,u)}function cl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Sr,Zr=En.current,Gt(En,n),Gt(kn,kn.current),!0}function Fp(n,r,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=Op(n,r,Zr),u.__reactInternalMemoizedMergedChildContext=n,Xt(kn),Xt(En),Gt(En,n)):Xt(kn),Gt(kn,a)}var Xi=null,ul=!1,Au=!1;function kp(n){Xi===null?Xi=[n]:Xi.push(n)}function Jx(n){ul=!0,kp(n)}function Er(){if(!Au&&Xi!==null){Au=!0;var n=0,r=Ft;try{var a=Xi;for(Ft=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}Xi=null,ul=!1}catch(f){throw Xi!==null&&(Xi=Xi.slice(n+1)),le(tt,Er),f}finally{Ft=r,Au=!1}}return null}var ks=[],zs=0,dl=null,hl=0,oi=[],ai=0,Kr=null,$i=1,Yi="";function Jr(n,r){ks[zs++]=hl,ks[zs++]=dl,dl=n,hl=r}function zp(n,r,a){oi[ai++]=$i,oi[ai++]=Yi,oi[ai++]=Kr,Kr=n;var u=$i;n=Yi;var f=32-xt(u)-1;u&=~(1<<f),a+=1;var y=32-xt(r)+f;if(30<y){var C=f-f%5;y=(u&(1<<C)-1).toString(32),u>>=C,f-=C,$i=1<<32-xt(r)+f|a<<f|u,Yi=y+n}else $i=1<<y|a<<f|u,Yi=n}function Cu(n){n.return!==null&&(Jr(n,1),zp(n,1,0))}function Ru(n){for(;n===dl;)dl=ks[--zs],ks[zs]=null,hl=ks[--zs],ks[zs]=null;for(;n===Kr;)Kr=oi[--ai],oi[ai]=null,Yi=oi[--ai],oi[ai]=null,$i=oi[--ai],oi[ai]=null}var Zn=null,Kn=null,$t=!1,vi=null;function Bp(n,r){var a=di(5,null,null,0);a.elementType="DELETED",a.stateNode=r,a.return=n,r=n.deletions,r===null?(n.deletions=[a],n.flags|=16):r.push(a)}function Hp(n,r){switch(n.tag){case 5:var a=n.type;return r=r.nodeType!==1||a.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,Zn=n,Kn=yr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,Zn=n,Kn=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(a=Kr!==null?{id:$i,overflow:Yi}:null,n.memoizedState={dehydrated:r,treeContext:a,retryLane:1073741824},a=di(18,null,null,0),a.stateNode=r,a.return=n,n.child=a,Zn=n,Kn=null,!0):!1;default:return!1}}function Pu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Lu(n){if($t){var r=Kn;if(r){var a=r;if(!Hp(n,r)){if(Pu(n))throw Error(t(418));r=yr(a.nextSibling);var u=Zn;r&&Hp(n,r)?Bp(u,a):(n.flags=n.flags&-4097|2,$t=!1,Zn=n)}}else{if(Pu(n))throw Error(t(418));n.flags=n.flags&-4097|2,$t=!1,Zn=n}}}function Vp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Zn=n}function fl(n){if(n!==Zn)return!1;if(!$t)return Vp(n),$t=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!Su(n.type,n.memoizedProps)),r&&(r=Kn)){if(Pu(n))throw Gp(),Error(t(418));for(;r;)Bp(n,r),r=yr(r.nextSibling)}if(Vp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(r===0){Kn=yr(n.nextSibling);break e}r--}else a!=="$"&&a!=="$!"&&a!=="$?"||r++}n=n.nextSibling}Kn=null}}else Kn=Zn?yr(n.stateNode.nextSibling):null;return!0}function Gp(){for(var n=Kn;n;)n=yr(n.nextSibling)}function Bs(){Kn=Zn=null,$t=!1}function Nu(n){vi===null?vi=[n]:vi.push(n)}var Qx=w.ReactCurrentBatchConfig;function Jo(n,r,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var f=u,y=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===y?r.ref:(r=function(C){var k=f.refs;C===null?delete k[y]:k[y]=C},r._stringRef=y,r)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function pl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function jp(n){var r=n._init;return r(n._payload)}function Wp(n){function r(ee,X){if(n){var ne=ee.deletions;ne===null?(ee.deletions=[X],ee.flags|=16):ne.push(X)}}function a(ee,X){if(!n)return null;for(;X!==null;)r(ee,X),X=X.sibling;return null}function u(ee,X){for(ee=new Map;X!==null;)X.key!==null?ee.set(X.key,X):ee.set(X.index,X),X=X.sibling;return ee}function f(ee,X){return ee=Lr(ee,X),ee.index=0,ee.sibling=null,ee}function y(ee,X,ne){return ee.index=ne,n?(ne=ee.alternate,ne!==null?(ne=ne.index,ne<X?(ee.flags|=2,X):ne):(ee.flags|=2,X)):(ee.flags|=1048576,X)}function C(ee){return n&&ee.alternate===null&&(ee.flags|=2),ee}function k(ee,X,ne,Fe){return X===null||X.tag!==6?(X=Ed(ne,ee.mode,Fe),X.return=ee,X):(X=f(X,ne),X.return=ee,X)}function G(ee,X,ne,Fe){var ot=ne.type;return ot===O?Re(ee,X,ne.props.children,Fe,ne.key):X!==null&&(X.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===ae&&jp(ot)===X.type)?(Fe=f(X,ne.props),Fe.ref=Jo(ee,X,ne),Fe.return=ee,Fe):(Fe=kl(ne.type,ne.key,ne.props,null,ee.mode,Fe),Fe.ref=Jo(ee,X,ne),Fe.return=ee,Fe)}function oe(ee,X,ne,Fe){return X===null||X.tag!==4||X.stateNode.containerInfo!==ne.containerInfo||X.stateNode.implementation!==ne.implementation?(X=wd(ne,ee.mode,Fe),X.return=ee,X):(X=f(X,ne.children||[]),X.return=ee,X)}function Re(ee,X,ne,Fe,ot){return X===null||X.tag!==7?(X=os(ne,ee.mode,Fe,ot),X.return=ee,X):(X=f(X,ne),X.return=ee,X)}function Ne(ee,X,ne){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Ed(""+X,ee.mode,ne),X.return=ee,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case U:return ne=kl(X.type,X.key,X.props,null,ee.mode,ne),ne.ref=Jo(ee,null,X),ne.return=ee,ne;case I:return X=wd(X,ee.mode,ne),X.return=ee,X;case ae:var Fe=X._init;return Ne(ee,Fe(X._payload),ne)}if(Ue(X)||se(X))return X=os(X,ee.mode,ne,null),X.return=ee,X;pl(ee,X)}return null}function Te(ee,X,ne,Fe){var ot=X!==null?X.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number")return ot!==null?null:k(ee,X,""+ne,Fe);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case U:return ne.key===ot?G(ee,X,ne,Fe):null;case I:return ne.key===ot?oe(ee,X,ne,Fe):null;case ae:return ot=ne._init,Te(ee,X,ot(ne._payload),Fe)}if(Ue(ne)||se(ne))return ot!==null?null:Re(ee,X,ne,Fe,null);pl(ee,ne)}return null}function Ye(ee,X,ne,Fe,ot){if(typeof Fe=="string"&&Fe!==""||typeof Fe=="number")return ee=ee.get(ne)||null,k(X,ee,""+Fe,ot);if(typeof Fe=="object"&&Fe!==null){switch(Fe.$$typeof){case U:return ee=ee.get(Fe.key===null?ne:Fe.key)||null,G(X,ee,Fe,ot);case I:return ee=ee.get(Fe.key===null?ne:Fe.key)||null,oe(X,ee,Fe,ot);case ae:var ct=Fe._init;return Ye(ee,X,ne,ct(Fe._payload),ot)}if(Ue(Fe)||se(Fe))return ee=ee.get(ne)||null,Re(X,ee,Fe,ot,null);pl(X,Fe)}return null}function et(ee,X,ne,Fe){for(var ot=null,ct=null,ut=X,mt=X=0,pn=null;ut!==null&&mt<ne.length;mt++){ut.index>mt?(pn=ut,ut=null):pn=ut.sibling;var Lt=Te(ee,ut,ne[mt],Fe);if(Lt===null){ut===null&&(ut=pn);break}n&&ut&&Lt.alternate===null&&r(ee,ut),X=y(Lt,X,mt),ct===null?ot=Lt:ct.sibling=Lt,ct=Lt,ut=pn}if(mt===ne.length)return a(ee,ut),$t&&Jr(ee,mt),ot;if(ut===null){for(;mt<ne.length;mt++)ut=Ne(ee,ne[mt],Fe),ut!==null&&(X=y(ut,X,mt),ct===null?ot=ut:ct.sibling=ut,ct=ut);return $t&&Jr(ee,mt),ot}for(ut=u(ee,ut);mt<ne.length;mt++)pn=Ye(ut,ee,mt,ne[mt],Fe),pn!==null&&(n&&pn.alternate!==null&&ut.delete(pn.key===null?mt:pn.key),X=y(pn,X,mt),ct===null?ot=pn:ct.sibling=pn,ct=pn);return n&&ut.forEach(function(Nr){return r(ee,Nr)}),$t&&Jr(ee,mt),ot}function nt(ee,X,ne,Fe){var ot=se(ne);if(typeof ot!="function")throw Error(t(150));if(ne=ot.call(ne),ne==null)throw Error(t(151));for(var ct=ot=null,ut=X,mt=X=0,pn=null,Lt=ne.next();ut!==null&&!Lt.done;mt++,Lt=ne.next()){ut.index>mt?(pn=ut,ut=null):pn=ut.sibling;var Nr=Te(ee,ut,Lt.value,Fe);if(Nr===null){ut===null&&(ut=pn);break}n&&ut&&Nr.alternate===null&&r(ee,ut),X=y(Nr,X,mt),ct===null?ot=Nr:ct.sibling=Nr,ct=Nr,ut=pn}if(Lt.done)return a(ee,ut),$t&&Jr(ee,mt),ot;if(ut===null){for(;!Lt.done;mt++,Lt=ne.next())Lt=Ne(ee,Lt.value,Fe),Lt!==null&&(X=y(Lt,X,mt),ct===null?ot=Lt:ct.sibling=Lt,ct=Lt);return $t&&Jr(ee,mt),ot}for(ut=u(ee,ut);!Lt.done;mt++,Lt=ne.next())Lt=Ye(ut,ee,mt,Lt.value,Fe),Lt!==null&&(n&&Lt.alternate!==null&&ut.delete(Lt.key===null?mt:Lt.key),X=y(Lt,X,mt),ct===null?ot=Lt:ct.sibling=Lt,ct=Lt);return n&&ut.forEach(function(N_){return r(ee,N_)}),$t&&Jr(ee,mt),ot}function Qt(ee,X,ne,Fe){if(typeof ne=="object"&&ne!==null&&ne.type===O&&ne.key===null&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case U:e:{for(var ot=ne.key,ct=X;ct!==null;){if(ct.key===ot){if(ot=ne.type,ot===O){if(ct.tag===7){a(ee,ct.sibling),X=f(ct,ne.props.children),X.return=ee,ee=X;break e}}else if(ct.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===ae&&jp(ot)===ct.type){a(ee,ct.sibling),X=f(ct,ne.props),X.ref=Jo(ee,ct,ne),X.return=ee,ee=X;break e}a(ee,ct);break}else r(ee,ct);ct=ct.sibling}ne.type===O?(X=os(ne.props.children,ee.mode,Fe,ne.key),X.return=ee,ee=X):(Fe=kl(ne.type,ne.key,ne.props,null,ee.mode,Fe),Fe.ref=Jo(ee,X,ne),Fe.return=ee,ee=Fe)}return C(ee);case I:e:{for(ct=ne.key;X!==null;){if(X.key===ct)if(X.tag===4&&X.stateNode.containerInfo===ne.containerInfo&&X.stateNode.implementation===ne.implementation){a(ee,X.sibling),X=f(X,ne.children||[]),X.return=ee,ee=X;break e}else{a(ee,X);break}else r(ee,X);X=X.sibling}X=wd(ne,ee.mode,Fe),X.return=ee,ee=X}return C(ee);case ae:return ct=ne._init,Qt(ee,X,ct(ne._payload),Fe)}if(Ue(ne))return et(ee,X,ne,Fe);if(se(ne))return nt(ee,X,ne,Fe);pl(ee,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"?(ne=""+ne,X!==null&&X.tag===6?(a(ee,X.sibling),X=f(X,ne),X.return=ee,ee=X):(a(ee,X),X=Ed(ne,ee.mode,Fe),X.return=ee,ee=X),C(ee)):a(ee,X)}return Qt}var Hs=Wp(!0),Xp=Wp(!1),ml=Mr(null),gl=null,Vs=null,Du=null;function Iu(){Du=Vs=gl=null}function Uu(n){var r=ml.current;Xt(ml),n._currentValue=r}function Ou(n,r,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,u!==null&&(u.childLanes|=r)):u!==null&&(u.childLanes&r)!==r&&(u.childLanes|=r),n===a)break;n=n.return}}function Gs(n,r){gl=n,Du=Vs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&r&&(Bn=!0),n.firstContext=null)}function li(n){var r=n._currentValue;if(Du!==n)if(n={context:n,memoizedValue:r,next:null},Vs===null){if(gl===null)throw Error(t(308));Vs=n,gl.dependencies={lanes:0,firstContext:n}}else Vs=Vs.next=n;return r}var Qr=null;function Fu(n){Qr===null?Qr=[n]:Qr.push(n)}function $p(n,r,a,u){var f=r.interleaved;return f===null?(a.next=a,Fu(r)):(a.next=f.next,f.next=a),r.interleaved=a,qi(n,u)}function qi(n,r){n.lanes|=r;var a=n.alternate;for(a!==null&&(a.lanes|=r),a=n,n=n.return;n!==null;)n.childLanes|=r,a=n.alternate,a!==null&&(a.childLanes|=r),a=n,n=n.return;return a.tag===3?a.stateNode:null}var wr=!1;function ku(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Yp(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Zi(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Tr(n,r,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,At&2){var f=u.pending;return f===null?r.next=r:(r.next=f.next,f.next=r),u.pending=r,qi(n,a)}return f=u.interleaved,f===null?(r.next=r,Fu(u)):(r.next=f.next,f.next=r),u.interleaved=r,qi(n,a)}function vl(n,r,a){if(r=r.updateQueue,r!==null&&(r=r.shared,(a&4194240)!==0)){var u=r.lanes;u&=n.pendingLanes,a|=u,r.lanes=a,Jc(n,a)}}function qp(n,r){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var f=null,y=null;if(a=a.firstBaseUpdate,a!==null){do{var C={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};y===null?f=y=C:y=y.next=C,a=a.next}while(a!==null);y===null?f=y=r:y=y.next=r}else f=y=r;a={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:y,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=r:n.next=r,a.lastBaseUpdate=r}function xl(n,r,a,u){var f=n.updateQueue;wr=!1;var y=f.firstBaseUpdate,C=f.lastBaseUpdate,k=f.shared.pending;if(k!==null){f.shared.pending=null;var G=k,oe=G.next;G.next=null,C===null?y=oe:C.next=oe,C=G;var Re=n.alternate;Re!==null&&(Re=Re.updateQueue,k=Re.lastBaseUpdate,k!==C&&(k===null?Re.firstBaseUpdate=oe:k.next=oe,Re.lastBaseUpdate=G))}if(y!==null){var Ne=f.baseState;C=0,Re=oe=G=null,k=y;do{var Te=k.lane,Ye=k.eventTime;if((u&Te)===Te){Re!==null&&(Re=Re.next={eventTime:Ye,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var et=n,nt=k;switch(Te=r,Ye=a,nt.tag){case 1:if(et=nt.payload,typeof et=="function"){Ne=et.call(Ye,Ne,Te);break e}Ne=et;break e;case 3:et.flags=et.flags&-65537|128;case 0:if(et=nt.payload,Te=typeof et=="function"?et.call(Ye,Ne,Te):et,Te==null)break e;Ne=re({},Ne,Te);break e;case 2:wr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Te=f.effects,Te===null?f.effects=[k]:Te.push(k))}else Ye={eventTime:Ye,lane:Te,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Re===null?(oe=Re=Ye,G=Ne):Re=Re.next=Ye,C|=Te;if(k=k.next,k===null){if(k=f.shared.pending,k===null)break;Te=k,k=Te.next,Te.next=null,f.lastBaseUpdate=Te,f.shared.pending=null}}while(!0);if(Re===null&&(G=Ne),f.baseState=G,f.firstBaseUpdate=oe,f.lastBaseUpdate=Re,r=f.shared.interleaved,r!==null){f=r;do C|=f.lane,f=f.next;while(f!==r)}else y===null&&(f.shared.lanes=0);ns|=C,n.lanes=C,n.memoizedState=Ne}}function Zp(n,r,a){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var u=n[r],f=u.callback;if(f!==null){if(u.callback=null,u=a,typeof f!="function")throw Error(t(191,f));f.call(u)}}}var Qo={},Li=Mr(Qo),ea=Mr(Qo),ta=Mr(Qo);function es(n){if(n===Qo)throw Error(t(174));return n}function zu(n,r){switch(Gt(ta,r),Gt(ea,n),Gt(Li,Qo),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:De(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=De(r,n)}Xt(Li),Gt(Li,r)}function js(){Xt(Li),Xt(ea),Xt(ta)}function Kp(n){es(ta.current);var r=es(Li.current),a=De(r,n.type);r!==a&&(Gt(ea,n),Gt(Li,a))}function Bu(n){ea.current===n&&(Xt(Li),Xt(ea))}var Yt=Mr(0);function _l(n){for(var r=n;r!==null;){if(r.tag===13){var a=r.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if(r.flags&128)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Hu=[];function Vu(){for(var n=0;n<Hu.length;n++)Hu[n]._workInProgressVersionPrimary=null;Hu.length=0}var yl=w.ReactCurrentDispatcher,Gu=w.ReactCurrentBatchConfig,ts=0,qt=null,on=null,hn=null,Ml=!1,na=!1,ia=0,e_=0;function wn(){throw Error(t(321))}function ju(n,r){if(r===null)return!1;for(var a=0;a<r.length&&a<n.length;a++)if(!gi(n[a],r[a]))return!1;return!0}function Wu(n,r,a,u,f,y){if(ts=y,qt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,yl.current=n===null||n.memoizedState===null?r_:s_,n=a(u,f),na){y=0;do{if(na=!1,ia=0,25<=y)throw Error(t(301));y+=1,hn=on=null,r.updateQueue=null,yl.current=o_,n=a(u,f)}while(na)}if(yl.current=wl,r=on!==null&&on.next!==null,ts=0,hn=on=qt=null,Ml=!1,r)throw Error(t(300));return n}function Xu(){var n=ia!==0;return ia=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?qt.memoizedState=hn=n:hn=hn.next=n,hn}function ci(){if(on===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=on.next;var r=hn===null?qt.memoizedState:hn.next;if(r!==null)hn=r,on=n;else{if(n===null)throw Error(t(310));on=n,n={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},hn===null?qt.memoizedState=hn=n:hn=hn.next=n}return hn}function ra(n,r){return typeof r=="function"?r(n):r}function $u(n){var r=ci(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=on,f=u.baseQueue,y=a.pending;if(y!==null){if(f!==null){var C=f.next;f.next=y.next,y.next=C}u.baseQueue=f=y,a.pending=null}if(f!==null){y=f.next,u=u.baseState;var k=C=null,G=null,oe=y;do{var Re=oe.lane;if((ts&Re)===Re)G!==null&&(G=G.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),u=oe.hasEagerState?oe.eagerState:n(u,oe.action);else{var Ne={lane:Re,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};G===null?(k=G=Ne,C=u):G=G.next=Ne,qt.lanes|=Re,ns|=Re}oe=oe.next}while(oe!==null&&oe!==y);G===null?C=u:G.next=k,gi(u,r.memoizedState)||(Bn=!0),r.memoizedState=u,r.baseState=C,r.baseQueue=G,a.lastRenderedState=u}if(n=a.interleaved,n!==null){f=n;do y=f.lane,qt.lanes|=y,ns|=y,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[r.memoizedState,a.dispatch]}function Yu(n){var r=ci(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,f=a.pending,y=r.memoizedState;if(f!==null){a.pending=null;var C=f=f.next;do y=n(y,C.action),C=C.next;while(C!==f);gi(y,r.memoizedState)||(Bn=!0),r.memoizedState=y,r.baseQueue===null&&(r.baseState=y),a.lastRenderedState=y}return[y,u]}function Jp(){}function Qp(n,r){var a=qt,u=ci(),f=r(),y=!gi(u.memoizedState,f);if(y&&(u.memoizedState=f,Bn=!0),u=u.queue,qu(nm.bind(null,a,u,n),[n]),u.getSnapshot!==r||y||hn!==null&&hn.memoizedState.tag&1){if(a.flags|=2048,sa(9,tm.bind(null,a,u,f,r),void 0,null),fn===null)throw Error(t(349));ts&30||em(a,r,f)}return f}function em(n,r,a){n.flags|=16384,n={getSnapshot:r,value:a},r=qt.updateQueue,r===null?(r={lastEffect:null,stores:null},qt.updateQueue=r,r.stores=[n]):(a=r.stores,a===null?r.stores=[n]:a.push(n))}function tm(n,r,a,u){r.value=a,r.getSnapshot=u,im(r)&&rm(n)}function nm(n,r,a){return a(function(){im(r)&&rm(n)})}function im(n){var r=n.getSnapshot;n=n.value;try{var a=r();return!gi(n,a)}catch{return!0}}function rm(n){var r=qi(n,1);r!==null&&Mi(r,n,1,-1)}function sm(n){var r=Ni();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ra,lastRenderedState:n},r.queue=n,n=n.dispatch=i_.bind(null,qt,n),[r.memoizedState,n]}function sa(n,r,a,u){return n={tag:n,create:r,destroy:a,deps:u,next:null},r=qt.updateQueue,r===null?(r={lastEffect:null,stores:null},qt.updateQueue=r,r.lastEffect=n.next=n):(a=r.lastEffect,a===null?r.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,r.lastEffect=n)),n}function om(){return ci().memoizedState}function Sl(n,r,a,u){var f=Ni();qt.flags|=n,f.memoizedState=sa(1|r,a,void 0,u===void 0?null:u)}function El(n,r,a,u){var f=ci();u=u===void 0?null:u;var y=void 0;if(on!==null){var C=on.memoizedState;if(y=C.destroy,u!==null&&ju(u,C.deps)){f.memoizedState=sa(r,a,y,u);return}}qt.flags|=n,f.memoizedState=sa(1|r,a,y,u)}function am(n,r){return Sl(8390656,8,n,r)}function qu(n,r){return El(2048,8,n,r)}function lm(n,r){return El(4,2,n,r)}function cm(n,r){return El(4,4,n,r)}function um(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function dm(n,r,a){return a=a!=null?a.concat([n]):null,El(4,4,um.bind(null,r,n),a)}function Zu(){}function hm(n,r){var a=ci();r=r===void 0?null:r;var u=a.memoizedState;return u!==null&&r!==null&&ju(r,u[1])?u[0]:(a.memoizedState=[n,r],n)}function fm(n,r){var a=ci();r=r===void 0?null:r;var u=a.memoizedState;return u!==null&&r!==null&&ju(r,u[1])?u[0]:(n=n(),a.memoizedState=[n,r],n)}function pm(n,r,a){return ts&21?(gi(a,r)||(a=Ln(),qt.lanes|=a,ns|=a,n.baseState=!0),r):(n.baseState&&(n.baseState=!1,Bn=!0),n.memoizedState=a)}function t_(n,r){var a=Ft;Ft=a!==0&&4>a?a:4,n(!0);var u=Gu.transition;Gu.transition={};try{n(!1),r()}finally{Ft=a,Gu.transition=u}}function mm(){return ci().memoizedState}function n_(n,r,a){var u=Rr(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},gm(n))vm(r,a);else if(a=$p(n,r,a,u),a!==null){var f=Dn();Mi(a,n,u,f),xm(a,r,u)}}function i_(n,r,a){var u=Rr(n),f={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(gm(n))vm(r,f);else{var y=n.alternate;if(n.lanes===0&&(y===null||y.lanes===0)&&(y=r.lastRenderedReducer,y!==null))try{var C=r.lastRenderedState,k=y(C,a);if(f.hasEagerState=!0,f.eagerState=k,gi(k,C)){var G=r.interleaved;G===null?(f.next=f,Fu(r)):(f.next=G.next,G.next=f),r.interleaved=f;return}}catch{}finally{}a=$p(n,r,f,u),a!==null&&(f=Dn(),Mi(a,n,u,f),xm(a,r,u))}}function gm(n){var r=n.alternate;return n===qt||r!==null&&r===qt}function vm(n,r){na=Ml=!0;var a=n.pending;a===null?r.next=r:(r.next=a.next,a.next=r),n.pending=r}function xm(n,r,a){if(a&4194240){var u=r.lanes;u&=n.pendingLanes,a|=u,r.lanes=a,Jc(n,a)}}var wl={readContext:li,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},r_={readContext:li,useCallback:function(n,r){return Ni().memoizedState=[n,r===void 0?null:r],n},useContext:li,useEffect:am,useImperativeHandle:function(n,r,a){return a=a!=null?a.concat([n]):null,Sl(4194308,4,um.bind(null,r,n),a)},useLayoutEffect:function(n,r){return Sl(4194308,4,n,r)},useInsertionEffect:function(n,r){return Sl(4,2,n,r)},useMemo:function(n,r){var a=Ni();return r=r===void 0?null:r,n=n(),a.memoizedState=[n,r],n},useReducer:function(n,r,a){var u=Ni();return r=a!==void 0?a(r):r,u.memoizedState=u.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},u.queue=n,n=n.dispatch=n_.bind(null,qt,n),[u.memoizedState,n]},useRef:function(n){var r=Ni();return n={current:n},r.memoizedState=n},useState:sm,useDebugValue:Zu,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=sm(!1),r=n[0];return n=t_.bind(null,n[1]),Ni().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,a){var u=qt,f=Ni();if($t){if(a===void 0)throw Error(t(407));a=a()}else{if(a=r(),fn===null)throw Error(t(349));ts&30||em(u,r,a)}f.memoizedState=a;var y={value:a,getSnapshot:r};return f.queue=y,am(nm.bind(null,u,y,n),[n]),u.flags|=2048,sa(9,tm.bind(null,u,y,a,r),void 0,null),a},useId:function(){var n=Ni(),r=fn.identifierPrefix;if($t){var a=Yi,u=$i;a=(u&~(1<<32-xt(u)-1)).toString(32)+a,r=":"+r+"R"+a,a=ia++,0<a&&(r+="H"+a.toString(32)),r+=":"}else a=e_++,r=":"+r+"r"+a.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},s_={readContext:li,useCallback:hm,useContext:li,useEffect:qu,useImperativeHandle:dm,useInsertionEffect:lm,useLayoutEffect:cm,useMemo:fm,useReducer:$u,useRef:om,useState:function(){return $u(ra)},useDebugValue:Zu,useDeferredValue:function(n){var r=ci();return pm(r,on.memoizedState,n)},useTransition:function(){var n=$u(ra)[0],r=ci().memoizedState;return[n,r]},useMutableSource:Jp,useSyncExternalStore:Qp,useId:mm,unstable_isNewReconciler:!1},o_={readContext:li,useCallback:hm,useContext:li,useEffect:qu,useImperativeHandle:dm,useInsertionEffect:lm,useLayoutEffect:cm,useMemo:fm,useReducer:Yu,useRef:om,useState:function(){return Yu(ra)},useDebugValue:Zu,useDeferredValue:function(n){var r=ci();return on===null?r.memoizedState=n:pm(r,on.memoizedState,n)},useTransition:function(){var n=Yu(ra)[0],r=ci().memoizedState;return[n,r]},useMutableSource:Jp,useSyncExternalStore:Qp,useId:mm,unstable_isNewReconciler:!1};function xi(n,r){if(n&&n.defaultProps){r=re({},r),n=n.defaultProps;for(var a in n)r[a]===void 0&&(r[a]=n[a]);return r}return r}function Ku(n,r,a,u){r=n.memoizedState,a=a(u,r),a=a==null?r:re({},r,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Tl={isMounted:function(n){return(n=n._reactInternals)?Ci(n)===n:!1},enqueueSetState:function(n,r,a){n=n._reactInternals;var u=Dn(),f=Rr(n),y=Zi(u,f);y.payload=r,a!=null&&(y.callback=a),r=Tr(n,y,f),r!==null&&(Mi(r,n,f,u),vl(r,n,f))},enqueueReplaceState:function(n,r,a){n=n._reactInternals;var u=Dn(),f=Rr(n),y=Zi(u,f);y.tag=1,y.payload=r,a!=null&&(y.callback=a),r=Tr(n,y,f),r!==null&&(Mi(r,n,f,u),vl(r,n,f))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var a=Dn(),u=Rr(n),f=Zi(a,u);f.tag=2,r!=null&&(f.callback=r),r=Tr(n,f,u),r!==null&&(Mi(r,n,u,a),vl(r,n,u))}};function _m(n,r,a,u,f,y,C){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,y,C):r.prototype&&r.prototype.isPureReactComponent?!Wo(a,u)||!Wo(f,y):!0}function ym(n,r,a){var u=!1,f=Sr,y=r.contextType;return typeof y=="object"&&y!==null?y=li(y):(f=zn(r)?Zr:En.current,u=r.contextTypes,y=(u=u!=null)?Fs(n,f):Sr),r=new r(a,y),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Tl,n.stateNode=r,r._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=y),r}function Mm(n,r,a,u){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(a,u),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(a,u),r.state!==n&&Tl.enqueueReplaceState(r,r.state,null)}function Ju(n,r,a,u){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},ku(n);var y=r.contextType;typeof y=="object"&&y!==null?f.context=li(y):(y=zn(r)?Zr:En.current,f.context=Fs(n,y)),f.state=n.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(Ku(n,r,y,a),f.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(r=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),r!==f.state&&Tl.enqueueReplaceState(f,f.state,null),xl(n,a,f,u),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Ws(n,r){try{var a="",u=r;do a+=me(u),u=u.return;while(u);var f=a}catch(y){f=`
Error generating stack: `+y.message+`
`+y.stack}return{value:n,source:r,stack:f,digest:null}}function Qu(n,r,a){return{value:n,source:null,stack:a??null,digest:r??null}}function ed(n,r){try{console.error(r.value)}catch(a){setTimeout(function(){throw a})}}var a_=typeof WeakMap=="function"?WeakMap:Map;function Sm(n,r,a){a=Zi(-1,a),a.tag=3,a.payload={element:null};var u=r.value;return a.callback=function(){Nl||(Nl=!0,md=u),ed(n,r)},a}function Em(n,r,a){a=Zi(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;a.payload=function(){return u(f)},a.callback=function(){ed(n,r)}}var y=n.stateNode;return y!==null&&typeof y.componentDidCatch=="function"&&(a.callback=function(){ed(n,r),typeof u!="function"&&(Ar===null?Ar=new Set([this]):Ar.add(this));var C=r.stack;this.componentDidCatch(r.value,{componentStack:C!==null?C:""})}),a}function wm(n,r,a){var u=n.pingCache;if(u===null){u=n.pingCache=new a_;var f=new Set;u.set(r,f)}else f=u.get(r),f===void 0&&(f=new Set,u.set(r,f));f.has(a)||(f.add(a),n=M_.bind(null,n,r,a),r.then(n,n))}function Tm(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function bm(n,r,a,u,f){return n.mode&1?(n.flags|=65536,n.lanes=f,n):(n===r?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(r=Zi(-1,1),r.tag=2,Tr(a,r,1))),a.lanes|=1),n)}var l_=w.ReactCurrentOwner,Bn=!1;function Nn(n,r,a,u){r.child=n===null?Xp(r,null,a,u):Hs(r,n.child,a,u)}function Am(n,r,a,u,f){a=a.render;var y=r.ref;return Gs(r,f),u=Wu(n,r,a,u,y,f),a=Xu(),n!==null&&!Bn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~f,Ki(n,r,f)):($t&&a&&Cu(r),r.flags|=1,Nn(n,r,u,f),r.child)}function Cm(n,r,a,u,f){if(n===null){var y=a.type;return typeof y=="function"&&!Sd(y)&&y.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(r.tag=15,r.type=y,Rm(n,r,y,u,f)):(n=kl(a.type,null,u,r,r.mode,f),n.ref=r.ref,n.return=r,r.child=n)}if(y=n.child,!(n.lanes&f)){var C=y.memoizedProps;if(a=a.compare,a=a!==null?a:Wo,a(C,u)&&n.ref===r.ref)return Ki(n,r,f)}return r.flags|=1,n=Lr(y,u),n.ref=r.ref,n.return=r,r.child=n}function Rm(n,r,a,u,f){if(n!==null){var y=n.memoizedProps;if(Wo(y,u)&&n.ref===r.ref)if(Bn=!1,r.pendingProps=u=y,(n.lanes&f)!==0)n.flags&131072&&(Bn=!0);else return r.lanes=n.lanes,Ki(n,r,f)}return td(n,r,a,u,f)}function Pm(n,r,a){var u=r.pendingProps,f=u.children,y=n!==null?n.memoizedState:null;if(u.mode==="hidden")if(!(r.mode&1))r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Gt($s,Jn),Jn|=a;else{if(!(a&1073741824))return n=y!==null?y.baseLanes|a:a,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Gt($s,Jn),Jn|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=y!==null?y.baseLanes:a,Gt($s,Jn),Jn|=u}else y!==null?(u=y.baseLanes|a,r.memoizedState=null):u=a,Gt($s,Jn),Jn|=u;return Nn(n,r,f,a),r.child}function Lm(n,r){var a=r.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(r.flags|=512,r.flags|=2097152)}function td(n,r,a,u,f){var y=zn(a)?Zr:En.current;return y=Fs(r,y),Gs(r,f),a=Wu(n,r,a,u,y,f),u=Xu(),n!==null&&!Bn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~f,Ki(n,r,f)):($t&&u&&Cu(r),r.flags|=1,Nn(n,r,a,f),r.child)}function Nm(n,r,a,u,f){if(zn(a)){var y=!0;cl(r)}else y=!1;if(Gs(r,f),r.stateNode===null)Al(n,r),ym(r,a,u),Ju(r,a,u,f),u=!0;else if(n===null){var C=r.stateNode,k=r.memoizedProps;C.props=k;var G=C.context,oe=a.contextType;typeof oe=="object"&&oe!==null?oe=li(oe):(oe=zn(a)?Zr:En.current,oe=Fs(r,oe));var Re=a.getDerivedStateFromProps,Ne=typeof Re=="function"||typeof C.getSnapshotBeforeUpdate=="function";Ne||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(k!==u||G!==oe)&&Mm(r,C,u,oe),wr=!1;var Te=r.memoizedState;C.state=Te,xl(r,u,C,f),G=r.memoizedState,k!==u||Te!==G||kn.current||wr?(typeof Re=="function"&&(Ku(r,a,Re,u),G=r.memoizedState),(k=wr||_m(r,a,k,u,Te,G,oe))?(Ne||typeof C.UNSAFE_componentWillMount!="function"&&typeof C.componentWillMount!="function"||(typeof C.componentWillMount=="function"&&C.componentWillMount(),typeof C.UNSAFE_componentWillMount=="function"&&C.UNSAFE_componentWillMount()),typeof C.componentDidMount=="function"&&(r.flags|=4194308)):(typeof C.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=u,r.memoizedState=G),C.props=u,C.state=G,C.context=oe,u=k):(typeof C.componentDidMount=="function"&&(r.flags|=4194308),u=!1)}else{C=r.stateNode,Yp(n,r),k=r.memoizedProps,oe=r.type===r.elementType?k:xi(r.type,k),C.props=oe,Ne=r.pendingProps,Te=C.context,G=a.contextType,typeof G=="object"&&G!==null?G=li(G):(G=zn(a)?Zr:En.current,G=Fs(r,G));var Ye=a.getDerivedStateFromProps;(Re=typeof Ye=="function"||typeof C.getSnapshotBeforeUpdate=="function")||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(k!==Ne||Te!==G)&&Mm(r,C,u,G),wr=!1,Te=r.memoizedState,C.state=Te,xl(r,u,C,f);var et=r.memoizedState;k!==Ne||Te!==et||kn.current||wr?(typeof Ye=="function"&&(Ku(r,a,Ye,u),et=r.memoizedState),(oe=wr||_m(r,a,oe,u,Te,et,G)||!1)?(Re||typeof C.UNSAFE_componentWillUpdate!="function"&&typeof C.componentWillUpdate!="function"||(typeof C.componentWillUpdate=="function"&&C.componentWillUpdate(u,et,G),typeof C.UNSAFE_componentWillUpdate=="function"&&C.UNSAFE_componentWillUpdate(u,et,G)),typeof C.componentDidUpdate=="function"&&(r.flags|=4),typeof C.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof C.componentDidUpdate!="function"||k===n.memoizedProps&&Te===n.memoizedState||(r.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Te===n.memoizedState||(r.flags|=1024),r.memoizedProps=u,r.memoizedState=et),C.props=u,C.state=et,C.context=G,u=oe):(typeof C.componentDidUpdate!="function"||k===n.memoizedProps&&Te===n.memoizedState||(r.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Te===n.memoizedState||(r.flags|=1024),u=!1)}return nd(n,r,a,u,y,f)}function nd(n,r,a,u,f,y){Lm(n,r);var C=(r.flags&128)!==0;if(!u&&!C)return f&&Fp(r,a,!1),Ki(n,r,y);u=r.stateNode,l_.current=r;var k=C&&typeof a.getDerivedStateFromError!="function"?null:u.render();return r.flags|=1,n!==null&&C?(r.child=Hs(r,n.child,null,y),r.child=Hs(r,null,k,y)):Nn(n,r,k,y),r.memoizedState=u.state,f&&Fp(r,a,!0),r.child}function Dm(n){var r=n.stateNode;r.pendingContext?Up(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Up(n,r.context,!1),zu(n,r.containerInfo)}function Im(n,r,a,u,f){return Bs(),Nu(f),r.flags|=256,Nn(n,r,a,u),r.child}var id={dehydrated:null,treeContext:null,retryLane:0};function rd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Um(n,r,a){var u=r.pendingProps,f=Yt.current,y=!1,C=(r.flags&128)!==0,k;if((k=C)||(k=n!==null&&n.memoizedState===null?!1:(f&2)!==0),k?(y=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Gt(Yt,f&1),n===null)return Lu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(r.mode&1?n.data==="$!"?r.lanes=8:r.lanes=1073741824:r.lanes=1,null):(C=u.children,n=u.fallback,y?(u=r.mode,y=r.child,C={mode:"hidden",children:C},!(u&1)&&y!==null?(y.childLanes=0,y.pendingProps=C):y=zl(C,u,0,null),n=os(n,u,a,null),y.return=r,n.return=r,y.sibling=n,r.child=y,r.child.memoizedState=rd(a),r.memoizedState=id,n):sd(r,C));if(f=n.memoizedState,f!==null&&(k=f.dehydrated,k!==null))return c_(n,r,C,u,k,f,a);if(y){y=u.fallback,C=r.mode,f=n.child,k=f.sibling;var G={mode:"hidden",children:u.children};return!(C&1)&&r.child!==f?(u=r.child,u.childLanes=0,u.pendingProps=G,r.deletions=null):(u=Lr(f,G),u.subtreeFlags=f.subtreeFlags&14680064),k!==null?y=Lr(k,y):(y=os(y,C,a,null),y.flags|=2),y.return=r,u.return=r,u.sibling=y,r.child=u,u=y,y=r.child,C=n.child.memoizedState,C=C===null?rd(a):{baseLanes:C.baseLanes|a,cachePool:null,transitions:C.transitions},y.memoizedState=C,y.childLanes=n.childLanes&~a,r.memoizedState=id,u}return y=n.child,n=y.sibling,u=Lr(y,{mode:"visible",children:u.children}),!(r.mode&1)&&(u.lanes=a),u.return=r,u.sibling=null,n!==null&&(a=r.deletions,a===null?(r.deletions=[n],r.flags|=16):a.push(n)),r.child=u,r.memoizedState=null,u}function sd(n,r){return r=zl({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function bl(n,r,a,u){return u!==null&&Nu(u),Hs(r,n.child,null,a),n=sd(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function c_(n,r,a,u,f,y,C){if(a)return r.flags&256?(r.flags&=-257,u=Qu(Error(t(422))),bl(n,r,C,u)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(y=u.fallback,f=r.mode,u=zl({mode:"visible",children:u.children},f,0,null),y=os(y,f,C,null),y.flags|=2,u.return=r,y.return=r,u.sibling=y,r.child=u,r.mode&1&&Hs(r,n.child,null,C),r.child.memoizedState=rd(C),r.memoizedState=id,y);if(!(r.mode&1))return bl(n,r,C,null);if(f.data==="$!"){if(u=f.nextSibling&&f.nextSibling.dataset,u)var k=u.dgst;return u=k,y=Error(t(419)),u=Qu(y,u,void 0),bl(n,r,C,u)}if(k=(C&n.childLanes)!==0,Bn||k){if(u=fn,u!==null){switch(C&-C){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=f&(u.suspendedLanes|C)?0:f,f!==0&&f!==y.retryLane&&(y.retryLane=f,qi(n,f),Mi(u,n,f,-1))}return Md(),u=Qu(Error(t(421))),bl(n,r,C,u)}return f.data==="$?"?(r.flags|=128,r.child=n.child,r=S_.bind(null,n),f._reactRetry=r,null):(n=y.treeContext,Kn=yr(f.nextSibling),Zn=r,$t=!0,vi=null,n!==null&&(oi[ai++]=$i,oi[ai++]=Yi,oi[ai++]=Kr,$i=n.id,Yi=n.overflow,Kr=r),r=sd(r,u.children),r.flags|=4096,r)}function Om(n,r,a){n.lanes|=r;var u=n.alternate;u!==null&&(u.lanes|=r),Ou(n.return,r,a)}function od(n,r,a,u,f){var y=n.memoizedState;y===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:f}:(y.isBackwards=r,y.rendering=null,y.renderingStartTime=0,y.last=u,y.tail=a,y.tailMode=f)}function Fm(n,r,a){var u=r.pendingProps,f=u.revealOrder,y=u.tail;if(Nn(n,r,u.children,a),u=Yt.current,u&2)u=u&1|2,r.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Om(n,a,r);else if(n.tag===19)Om(n,a,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Gt(Yt,u),!(r.mode&1))r.memoizedState=null;else switch(f){case"forwards":for(a=r.child,f=null;a!==null;)n=a.alternate,n!==null&&_l(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=r.child,r.child=null):(f=a.sibling,a.sibling=null),od(r,!1,f,a,y);break;case"backwards":for(a=null,f=r.child,r.child=null;f!==null;){if(n=f.alternate,n!==null&&_l(n)===null){r.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}od(r,!0,a,null,y);break;case"together":od(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Al(n,r){!(r.mode&1)&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function Ki(n,r,a){if(n!==null&&(r.dependencies=n.dependencies),ns|=r.lanes,!(a&r.childLanes))return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,a=Lr(n,n.pendingProps),r.child=a,a.return=r;n.sibling!==null;)n=n.sibling,a=a.sibling=Lr(n,n.pendingProps),a.return=r;a.sibling=null}return r.child}function u_(n,r,a){switch(r.tag){case 3:Dm(r),Bs();break;case 5:Kp(r);break;case 1:zn(r.type)&&cl(r);break;case 4:zu(r,r.stateNode.containerInfo);break;case 10:var u=r.type._context,f=r.memoizedProps.value;Gt(ml,u._currentValue),u._currentValue=f;break;case 13:if(u=r.memoizedState,u!==null)return u.dehydrated!==null?(Gt(Yt,Yt.current&1),r.flags|=128,null):a&r.child.childLanes?Um(n,r,a):(Gt(Yt,Yt.current&1),n=Ki(n,r,a),n!==null?n.sibling:null);Gt(Yt,Yt.current&1);break;case 19:if(u=(a&r.childLanes)!==0,n.flags&128){if(u)return Fm(n,r,a);r.flags|=128}if(f=r.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Gt(Yt,Yt.current),u)break;return null;case 22:case 23:return r.lanes=0,Pm(n,r,a)}return Ki(n,r,a)}var km,ad,zm,Bm;km=function(n,r){for(var a=r.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===r)break;for(;a.sibling===null;){if(a.return===null||a.return===r)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ad=function(){},zm=function(n,r,a,u){var f=n.memoizedProps;if(f!==u){n=r.stateNode,es(Li.current);var y=null;switch(a){case"input":f=W(n,f),u=W(n,u),y=[];break;case"select":f=re({},f,{value:void 0}),u=re({},u,{value:void 0}),y=[];break;case"textarea":f=L(n,f),u=L(n,u),y=[];break;default:typeof f.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=ol)}qe(a,u);var C;a=null;for(oe in f)if(!u.hasOwnProperty(oe)&&f.hasOwnProperty(oe)&&f[oe]!=null)if(oe==="style"){var k=f[oe];for(C in k)k.hasOwnProperty(C)&&(a||(a={}),a[C]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(o.hasOwnProperty(oe)?y||(y=[]):(y=y||[]).push(oe,null));for(oe in u){var G=u[oe];if(k=f!=null?f[oe]:void 0,u.hasOwnProperty(oe)&&G!==k&&(G!=null||k!=null))if(oe==="style")if(k){for(C in k)!k.hasOwnProperty(C)||G&&G.hasOwnProperty(C)||(a||(a={}),a[C]="");for(C in G)G.hasOwnProperty(C)&&k[C]!==G[C]&&(a||(a={}),a[C]=G[C])}else a||(y||(y=[]),y.push(oe,a)),a=G;else oe==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,k=k?k.__html:void 0,G!=null&&k!==G&&(y=y||[]).push(oe,G)):oe==="children"?typeof G!="string"&&typeof G!="number"||(y=y||[]).push(oe,""+G):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(o.hasOwnProperty(oe)?(G!=null&&oe==="onScroll"&&Wt("scroll",n),y||k===G||(y=[])):(y=y||[]).push(oe,G))}a&&(y=y||[]).push("style",a);var oe=y;(r.updateQueue=oe)&&(r.flags|=4)}},Bm=function(n,r,a,u){a!==u&&(r.flags|=4)};function oa(n,r){if(!$t)switch(n.tailMode){case"hidden":r=n.tail;for(var a=null;r!==null;)r.alternate!==null&&(a=r),r=r.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Tn(n){var r=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(r)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags&14680064,u|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=a,r}function d_(n,r,a){var u=r.pendingProps;switch(Ru(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(r),null;case 1:return zn(r.type)&&ll(),Tn(r),null;case 3:return u=r.stateNode,js(),Xt(kn),Xt(En),Vu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(fl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&!(r.flags&256)||(r.flags|=1024,vi!==null&&(xd(vi),vi=null))),ad(n,r),Tn(r),null;case 5:Bu(r);var f=es(ta.current);if(a=r.type,n!==null&&r.stateNode!=null)zm(n,r,a,u,f),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!u){if(r.stateNode===null)throw Error(t(166));return Tn(r),null}if(n=es(Li.current),fl(r)){u=r.stateNode,a=r.type;var y=r.memoizedProps;switch(u[Pi]=r,u[Zo]=y,n=(r.mode&1)!==0,a){case"dialog":Wt("cancel",u),Wt("close",u);break;case"iframe":case"object":case"embed":Wt("load",u);break;case"video":case"audio":for(f=0;f<$o.length;f++)Wt($o[f],u);break;case"source":Wt("error",u);break;case"img":case"image":case"link":Wt("error",u),Wt("load",u);break;case"details":Wt("toggle",u);break;case"input":ye(u,y),Wt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!y.multiple},Wt("invalid",u);break;case"textarea":Z(u,y),Wt("invalid",u)}qe(a,y),f=null;for(var C in y)if(y.hasOwnProperty(C)){var k=y[C];C==="children"?typeof k=="string"?u.textContent!==k&&(y.suppressHydrationWarning!==!0&&sl(u.textContent,k,n),f=["children",k]):typeof k=="number"&&u.textContent!==""+k&&(y.suppressHydrationWarning!==!0&&sl(u.textContent,k,n),f=["children",""+k]):o.hasOwnProperty(C)&&k!=null&&C==="onScroll"&&Wt("scroll",u)}switch(a){case"input":St(u),be(u,y,!0);break;case"textarea":St(u),K(u);break;case"select":case"option":break;default:typeof y.onClick=="function"&&(u.onclick=ol)}u=f,r.updateQueue=u,u!==null&&(r.flags|=4)}else{C=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Q(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=C.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=C.createElement(a,{is:u.is}):(n=C.createElement(a),a==="select"&&(C=n,u.multiple?C.multiple=!0:u.size&&(C.size=u.size))):n=C.createElementNS(n,a),n[Pi]=r,n[Zo]=u,km(n,r,!1,!1),r.stateNode=n;e:{switch(C=Ke(a,u),a){case"dialog":Wt("cancel",n),Wt("close",n),f=u;break;case"iframe":case"object":case"embed":Wt("load",n),f=u;break;case"video":case"audio":for(f=0;f<$o.length;f++)Wt($o[f],n);f=u;break;case"source":Wt("error",n),f=u;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),f=u;break;case"details":Wt("toggle",n),f=u;break;case"input":ye(n,u),f=W(n,u),Wt("invalid",n);break;case"option":f=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},f=re({},u,{value:void 0}),Wt("invalid",n);break;case"textarea":Z(n,u),f=L(n,u),Wt("invalid",n);break;default:f=u}qe(a,f),k=f;for(y in k)if(k.hasOwnProperty(y)){var G=k[y];y==="style"?Ce(n,G):y==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&de(n,G)):y==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&We(n,G):typeof G=="number"&&We(n,""+G):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(o.hasOwnProperty(y)?G!=null&&y==="onScroll"&&Wt("scroll",n):G!=null&&A(n,y,G,C))}switch(a){case"input":St(n),be(n,u,!1);break;case"textarea":St(n),K(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Ae(u.value));break;case"select":n.multiple=!!u.multiple,y=u.value,y!=null?D(n,!!u.multiple,y,!1):u.defaultValue!=null&&D(n,!!u.multiple,u.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=ol)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Tn(r),null;case 6:if(n&&r.stateNode!=null)Bm(n,r,n.memoizedProps,u);else{if(typeof u!="string"&&r.stateNode===null)throw Error(t(166));if(a=es(ta.current),es(Li.current),fl(r)){if(u=r.stateNode,a=r.memoizedProps,u[Pi]=r,(y=u.nodeValue!==a)&&(n=Zn,n!==null))switch(n.tag){case 3:sl(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&sl(u.nodeValue,a,(n.mode&1)!==0)}y&&(r.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Pi]=r,r.stateNode=u}return Tn(r),null;case 13:if(Xt(Yt),u=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if($t&&Kn!==null&&r.mode&1&&!(r.flags&128))Gp(),Bs(),r.flags|=98560,y=!1;else if(y=fl(r),u!==null&&u.dehydrated!==null){if(n===null){if(!y)throw Error(t(318));if(y=r.memoizedState,y=y!==null?y.dehydrated:null,!y)throw Error(t(317));y[Pi]=r}else Bs(),!(r.flags&128)&&(r.memoizedState=null),r.flags|=4;Tn(r),y=!1}else vi!==null&&(xd(vi),vi=null),y=!0;if(!y)return r.flags&65536?r:null}return r.flags&128?(r.lanes=a,r):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(r.child.flags|=8192,r.mode&1&&(n===null||Yt.current&1?an===0&&(an=3):Md())),r.updateQueue!==null&&(r.flags|=4),Tn(r),null);case 4:return js(),ad(n,r),n===null&&Yo(r.stateNode.containerInfo),Tn(r),null;case 10:return Uu(r.type._context),Tn(r),null;case 17:return zn(r.type)&&ll(),Tn(r),null;case 19:if(Xt(Yt),y=r.memoizedState,y===null)return Tn(r),null;if(u=(r.flags&128)!==0,C=y.rendering,C===null)if(u)oa(y,!1);else{if(an!==0||n!==null&&n.flags&128)for(n=r.child;n!==null;){if(C=_l(n),C!==null){for(r.flags|=128,oa(y,!1),u=C.updateQueue,u!==null&&(r.updateQueue=u,r.flags|=4),r.subtreeFlags=0,u=a,a=r.child;a!==null;)y=a,n=u,y.flags&=14680066,C=y.alternate,C===null?(y.childLanes=0,y.lanes=n,y.child=null,y.subtreeFlags=0,y.memoizedProps=null,y.memoizedState=null,y.updateQueue=null,y.dependencies=null,y.stateNode=null):(y.childLanes=C.childLanes,y.lanes=C.lanes,y.child=C.child,y.subtreeFlags=0,y.deletions=null,y.memoizedProps=C.memoizedProps,y.memoizedState=C.memoizedState,y.updateQueue=C.updateQueue,y.type=C.type,n=C.dependencies,y.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Gt(Yt,Yt.current&1|2),r.child}n=n.sibling}y.tail!==null&&Ie()>Ys&&(r.flags|=128,u=!0,oa(y,!1),r.lanes=4194304)}else{if(!u)if(n=_l(C),n!==null){if(r.flags|=128,u=!0,a=n.updateQueue,a!==null&&(r.updateQueue=a,r.flags|=4),oa(y,!0),y.tail===null&&y.tailMode==="hidden"&&!C.alternate&&!$t)return Tn(r),null}else 2*Ie()-y.renderingStartTime>Ys&&a!==1073741824&&(r.flags|=128,u=!0,oa(y,!1),r.lanes=4194304);y.isBackwards?(C.sibling=r.child,r.child=C):(a=y.last,a!==null?a.sibling=C:r.child=C,y.last=C)}return y.tail!==null?(r=y.tail,y.rendering=r,y.tail=r.sibling,y.renderingStartTime=Ie(),r.sibling=null,a=Yt.current,Gt(Yt,u?a&1|2:a&1),r):(Tn(r),null);case 22:case 23:return yd(),u=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(r.flags|=8192),u&&r.mode&1?Jn&1073741824&&(Tn(r),r.subtreeFlags&6&&(r.flags|=8192)):Tn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function h_(n,r){switch(Ru(r),r.tag){case 1:return zn(r.type)&&ll(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return js(),Xt(kn),Xt(En),Vu(),n=r.flags,n&65536&&!(n&128)?(r.flags=n&-65537|128,r):null;case 5:return Bu(r),null;case 13:if(Xt(Yt),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Bs()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Xt(Yt),null;case 4:return js(),null;case 10:return Uu(r.type._context),null;case 22:case 23:return yd(),null;case 24:return null;default:return null}}var Cl=!1,bn=!1,f_=typeof WeakSet=="function"?WeakSet:Set,Je=null;function Xs(n,r){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){Kt(n,r,u)}else a.current=null}function ld(n,r,a){try{a()}catch(u){Kt(n,r,u)}}var Hm=!1;function p_(n,r){if(yu=Ya,n=_p(),hu(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var f=u.anchorOffset,y=u.focusNode;u=u.focusOffset;try{a.nodeType,y.nodeType}catch{a=null;break e}var C=0,k=-1,G=-1,oe=0,Re=0,Ne=n,Te=null;t:for(;;){for(var Ye;Ne!==a||f!==0&&Ne.nodeType!==3||(k=C+f),Ne!==y||u!==0&&Ne.nodeType!==3||(G=C+u),Ne.nodeType===3&&(C+=Ne.nodeValue.length),(Ye=Ne.firstChild)!==null;)Te=Ne,Ne=Ye;for(;;){if(Ne===n)break t;if(Te===a&&++oe===f&&(k=C),Te===y&&++Re===u&&(G=C),(Ye=Ne.nextSibling)!==null)break;Ne=Te,Te=Ne.parentNode}Ne=Ye}a=k===-1||G===-1?null:{start:k,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(Mu={focusedElem:n,selectionRange:a},Ya=!1,Je=r;Je!==null;)if(r=Je,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Je=n;else for(;Je!==null;){r=Je;try{var et=r.alternate;if(r.flags&1024)switch(r.tag){case 0:case 11:case 15:break;case 1:if(et!==null){var nt=et.memoizedProps,Qt=et.memoizedState,ee=r.stateNode,X=ee.getSnapshotBeforeUpdate(r.elementType===r.type?nt:xi(r.type,nt),Qt);ee.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var ne=r.stateNode.containerInfo;ne.nodeType===1?ne.textContent="":ne.nodeType===9&&ne.documentElement&&ne.removeChild(ne.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Fe){Kt(r,r.return,Fe)}if(n=r.sibling,n!==null){n.return=r.return,Je=n;break}Je=r.return}return et=Hm,Hm=!1,et}function aa(n,r,a){var u=r.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var f=u=u.next;do{if((f.tag&n)===n){var y=f.destroy;f.destroy=void 0,y!==void 0&&ld(r,a,y)}f=f.next}while(f!==u)}}function Rl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==r)}}function cd(n){var r=n.ref;if(r!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof r=="function"?r(n):r.current=n}}function Vm(n){var r=n.alternate;r!==null&&(n.alternate=null,Vm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Pi],delete r[Zo],delete r[Tu],delete r[Zx],delete r[Kx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Gm(n){return n.tag===5||n.tag===3||n.tag===4}function jm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Gm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ud(n,r,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,r?a.nodeType===8?a.parentNode.insertBefore(n,r):a.insertBefore(n,r):(a.nodeType===8?(r=a.parentNode,r.insertBefore(n,a)):(r=a,r.appendChild(n)),a=a._reactRootContainer,a!=null||r.onclick!==null||(r.onclick=ol));else if(u!==4&&(n=n.child,n!==null))for(ud(n,r,a),n=n.sibling;n!==null;)ud(n,r,a),n=n.sibling}function dd(n,r,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,r?a.insertBefore(n,r):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(dd(n,r,a),n=n.sibling;n!==null;)dd(n,r,a),n=n.sibling}var xn=null,_i=!1;function br(n,r,a){for(a=a.child;a!==null;)Wm(n,r,a),a=a.sibling}function Wm(n,r,a){if(wt&&typeof wt.onCommitFiberUnmount=="function")try{wt.onCommitFiberUnmount(Dt,a)}catch{}switch(a.tag){case 5:bn||Xs(a,r);case 6:var u=xn,f=_i;xn=null,br(n,r,a),xn=u,_i=f,xn!==null&&(_i?(n=xn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):xn.removeChild(a.stateNode));break;case 18:xn!==null&&(_i?(n=xn,a=a.stateNode,n.nodeType===8?wu(n.parentNode,a):n.nodeType===1&&wu(n,a),zo(n)):wu(xn,a.stateNode));break;case 4:u=xn,f=_i,xn=a.stateNode.containerInfo,_i=!0,br(n,r,a),xn=u,_i=f;break;case 0:case 11:case 14:case 15:if(!bn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){f=u=u.next;do{var y=f,C=y.destroy;y=y.tag,C!==void 0&&(y&2||y&4)&&ld(a,r,C),f=f.next}while(f!==u)}br(n,r,a);break;case 1:if(!bn&&(Xs(a,r),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(k){Kt(a,r,k)}br(n,r,a);break;case 21:br(n,r,a);break;case 22:a.mode&1?(bn=(u=bn)||a.memoizedState!==null,br(n,r,a),bn=u):br(n,r,a);break;default:br(n,r,a)}}function Xm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new f_),r.forEach(function(u){var f=E_.bind(null,n,u);a.has(u)||(a.add(u),u.then(f,f))})}}function yi(n,r){var a=r.deletions;if(a!==null)for(var u=0;u<a.length;u++){var f=a[u];try{var y=n,C=r,k=C;e:for(;k!==null;){switch(k.tag){case 5:xn=k.stateNode,_i=!1;break e;case 3:xn=k.stateNode.containerInfo,_i=!0;break e;case 4:xn=k.stateNode.containerInfo,_i=!0;break e}k=k.return}if(xn===null)throw Error(t(160));Wm(y,C,f),xn=null,_i=!1;var G=f.alternate;G!==null&&(G.return=null),f.return=null}catch(oe){Kt(f,r,oe)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)$m(r,n),r=r.sibling}function $m(n,r){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(r,n),Di(n),u&4){try{aa(3,n,n.return),Rl(3,n)}catch(nt){Kt(n,n.return,nt)}try{aa(5,n,n.return)}catch(nt){Kt(n,n.return,nt)}}break;case 1:yi(r,n),Di(n),u&512&&a!==null&&Xs(a,a.return);break;case 5:if(yi(r,n),Di(n),u&512&&a!==null&&Xs(a,a.return),n.flags&32){var f=n.stateNode;try{We(f,"")}catch(nt){Kt(n,n.return,nt)}}if(u&4&&(f=n.stateNode,f!=null)){var y=n.memoizedProps,C=a!==null?a.memoizedProps:y,k=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{k==="input"&&y.type==="radio"&&y.name!=null&&xe(f,y),Ke(k,C);var oe=Ke(k,y);for(C=0;C<G.length;C+=2){var Re=G[C],Ne=G[C+1];Re==="style"?Ce(f,Ne):Re==="dangerouslySetInnerHTML"?de(f,Ne):Re==="children"?We(f,Ne):A(f,Re,Ne,oe)}switch(k){case"input":we(f,y);break;case"textarea":ve(f,y);break;case"select":var Te=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!y.multiple;var Ye=y.value;Ye!=null?D(f,!!y.multiple,Ye,!1):Te!==!!y.multiple&&(y.defaultValue!=null?D(f,!!y.multiple,y.defaultValue,!0):D(f,!!y.multiple,y.multiple?[]:"",!1))}f[Zo]=y}catch(nt){Kt(n,n.return,nt)}}break;case 6:if(yi(r,n),Di(n),u&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,y=n.memoizedProps;try{f.nodeValue=y}catch(nt){Kt(n,n.return,nt)}}break;case 3:if(yi(r,n),Di(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{zo(r.containerInfo)}catch(nt){Kt(n,n.return,nt)}break;case 4:yi(r,n),Di(n);break;case 13:yi(r,n),Di(n),f=n.child,f.flags&8192&&(y=f.memoizedState!==null,f.stateNode.isHidden=y,!y||f.alternate!==null&&f.alternate.memoizedState!==null||(pd=Ie())),u&4&&Xm(n);break;case 22:if(Re=a!==null&&a.memoizedState!==null,n.mode&1?(bn=(oe=bn)||Re,yi(r,n),bn=oe):yi(r,n),Di(n),u&8192){if(oe=n.memoizedState!==null,(n.stateNode.isHidden=oe)&&!Re&&n.mode&1)for(Je=n,Re=n.child;Re!==null;){for(Ne=Je=Re;Je!==null;){switch(Te=Je,Ye=Te.child,Te.tag){case 0:case 11:case 14:case 15:aa(4,Te,Te.return);break;case 1:Xs(Te,Te.return);var et=Te.stateNode;if(typeof et.componentWillUnmount=="function"){u=Te,a=Te.return;try{r=u,et.props=r.memoizedProps,et.state=r.memoizedState,et.componentWillUnmount()}catch(nt){Kt(u,a,nt)}}break;case 5:Xs(Te,Te.return);break;case 22:if(Te.memoizedState!==null){Zm(Ne);continue}}Ye!==null?(Ye.return=Te,Je=Ye):Zm(Ne)}Re=Re.sibling}e:for(Re=null,Ne=n;;){if(Ne.tag===5){if(Re===null){Re=Ne;try{f=Ne.stateNode,oe?(y=f.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none"):(k=Ne.stateNode,G=Ne.memoizedProps.style,C=G!=null&&G.hasOwnProperty("display")?G.display:null,k.style.display=Be("display",C))}catch(nt){Kt(n,n.return,nt)}}}else if(Ne.tag===6){if(Re===null)try{Ne.stateNode.nodeValue=oe?"":Ne.memoizedProps}catch(nt){Kt(n,n.return,nt)}}else if((Ne.tag!==22&&Ne.tag!==23||Ne.memoizedState===null||Ne===n)&&Ne.child!==null){Ne.child.return=Ne,Ne=Ne.child;continue}if(Ne===n)break e;for(;Ne.sibling===null;){if(Ne.return===null||Ne.return===n)break e;Re===Ne&&(Re=null),Ne=Ne.return}Re===Ne&&(Re=null),Ne.sibling.return=Ne.return,Ne=Ne.sibling}}break;case 19:yi(r,n),Di(n),u&4&&Xm(n);break;case 21:break;default:yi(r,n),Di(n)}}function Di(n){var r=n.flags;if(r&2){try{e:{for(var a=n.return;a!==null;){if(Gm(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var f=u.stateNode;u.flags&32&&(We(f,""),u.flags&=-33);var y=jm(n);dd(n,y,f);break;case 3:case 4:var C=u.stateNode.containerInfo,k=jm(n);ud(n,k,C);break;default:throw Error(t(161))}}catch(G){Kt(n,n.return,G)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function m_(n,r,a){Je=n,Ym(n)}function Ym(n,r,a){for(var u=(n.mode&1)!==0;Je!==null;){var f=Je,y=f.child;if(f.tag===22&&u){var C=f.memoizedState!==null||Cl;if(!C){var k=f.alternate,G=k!==null&&k.memoizedState!==null||bn;k=Cl;var oe=bn;if(Cl=C,(bn=G)&&!oe)for(Je=f;Je!==null;)C=Je,G=C.child,C.tag===22&&C.memoizedState!==null?Km(f):G!==null?(G.return=C,Je=G):Km(f);for(;y!==null;)Je=y,Ym(y),y=y.sibling;Je=f,Cl=k,bn=oe}qm(n)}else f.subtreeFlags&8772&&y!==null?(y.return=f,Je=y):qm(n)}}function qm(n){for(;Je!==null;){var r=Je;if(r.flags&8772){var a=r.alternate;try{if(r.flags&8772)switch(r.tag){case 0:case 11:case 15:bn||Rl(5,r);break;case 1:var u=r.stateNode;if(r.flags&4&&!bn)if(a===null)u.componentDidMount();else{var f=r.elementType===r.type?a.memoizedProps:xi(r.type,a.memoizedProps);u.componentDidUpdate(f,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var y=r.updateQueue;y!==null&&Zp(r,y,u);break;case 3:var C=r.updateQueue;if(C!==null){if(a=null,r.child!==null)switch(r.child.tag){case 5:a=r.child.stateNode;break;case 1:a=r.child.stateNode}Zp(r,C,a)}break;case 5:var k=r.stateNode;if(a===null&&r.flags&4){a=k;var G=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var oe=r.alternate;if(oe!==null){var Re=oe.memoizedState;if(Re!==null){var Ne=Re.dehydrated;Ne!==null&&zo(Ne)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}bn||r.flags&512&&cd(r)}catch(Te){Kt(r,r.return,Te)}}if(r===n){Je=null;break}if(a=r.sibling,a!==null){a.return=r.return,Je=a;break}Je=r.return}}function Zm(n){for(;Je!==null;){var r=Je;if(r===n){Je=null;break}var a=r.sibling;if(a!==null){a.return=r.return,Je=a;break}Je=r.return}}function Km(n){for(;Je!==null;){var r=Je;try{switch(r.tag){case 0:case 11:case 15:var a=r.return;try{Rl(4,r)}catch(G){Kt(r,a,G)}break;case 1:var u=r.stateNode;if(typeof u.componentDidMount=="function"){var f=r.return;try{u.componentDidMount()}catch(G){Kt(r,f,G)}}var y=r.return;try{cd(r)}catch(G){Kt(r,y,G)}break;case 5:var C=r.return;try{cd(r)}catch(G){Kt(r,C,G)}}}catch(G){Kt(r,r.return,G)}if(r===n){Je=null;break}var k=r.sibling;if(k!==null){k.return=r.return,Je=k;break}Je=r.return}}var g_=Math.ceil,Pl=w.ReactCurrentDispatcher,hd=w.ReactCurrentOwner,ui=w.ReactCurrentBatchConfig,At=0,fn=null,nn=null,_n=0,Jn=0,$s=Mr(0),an=0,la=null,ns=0,Ll=0,fd=0,ca=null,Hn=null,pd=0,Ys=1/0,Ji=null,Nl=!1,md=null,Ar=null,Dl=!1,Cr=null,Il=0,ua=0,gd=null,Ul=-1,Ol=0;function Dn(){return At&6?Ie():Ul!==-1?Ul:Ul=Ie()}function Rr(n){return n.mode&1?At&2&&_n!==0?_n&-_n:Qx.transition!==null?(Ol===0&&(Ol=Ln()),Ol):(n=Ft,n!==0||(n=window.event,n=n===void 0?16:Qf(n.type)),n):1}function Mi(n,r,a,u){if(50<ua)throw ua=0,gd=null,Error(t(185));Fn(n,a,u),(!(At&2)||n!==fn)&&(n===fn&&(!(At&2)&&(Ll|=a),an===4&&Pr(n,_n)),Vn(n,u),a===1&&At===0&&!(r.mode&1)&&(Ys=Ie()+500,ul&&Er()))}function Vn(n,r){var a=n.callbackNode;ri(n,r);var u=Ri(n,n===fn?_n:0);if(u===0)a!==null&&ce(a),n.callbackNode=null,n.callbackPriority=0;else if(r=u&-u,n.callbackPriority!==r){if(a!=null&&ce(a),r===1)n.tag===0?Jx(Qm.bind(null,n)):kp(Qm.bind(null,n)),Yx(function(){!(At&6)&&Er()}),a=null;else{switch(Wf(u)){case 1:a=tt;break;case 4:a=pt;break;case 16:a=gt;break;case 536870912:a=Tt;break;default:a=gt}a=ag(a,Jm.bind(null,n))}n.callbackPriority=r,n.callbackNode=a}}function Jm(n,r){if(Ul=-1,Ol=0,At&6)throw Error(t(327));var a=n.callbackNode;if(qs()&&n.callbackNode!==a)return null;var u=Ri(n,n===fn?_n:0);if(u===0)return null;if(u&30||u&n.expiredLanes||r)r=Fl(n,u);else{r=u;var f=At;At|=2;var y=tg();(fn!==n||_n!==r)&&(Ji=null,Ys=Ie()+500,rs(n,r));do try{__();break}catch(k){eg(n,k)}while(!0);Iu(),Pl.current=y,At=f,nn!==null?r=0:(fn=null,_n=0,r=an)}if(r!==0){if(r===2&&(f=ji(n),f!==0&&(u=f,r=vd(n,f))),r===1)throw a=la,rs(n,0),Pr(n,u),Vn(n,Ie()),a;if(r===6)Pr(n,u);else{if(f=n.current.alternate,!(u&30)&&!v_(f)&&(r=Fl(n,u),r===2&&(y=ji(n),y!==0&&(u=y,r=vd(n,y))),r===1))throw a=la,rs(n,0),Pr(n,u),Vn(n,Ie()),a;switch(n.finishedWork=f,n.finishedLanes=u,r){case 0:case 1:throw Error(t(345));case 2:ss(n,Hn,Ji);break;case 3:if(Pr(n,u),(u&130023424)===u&&(r=pd+500-Ie(),10<r)){if(Ri(n,0)!==0)break;if(f=n.suspendedLanes,(f&u)!==u){Dn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Eu(ss.bind(null,n,Hn,Ji),r);break}ss(n,Hn,Ji);break;case 4:if(Pr(n,u),(u&4194240)===u)break;for(r=n.eventTimes,f=-1;0<u;){var C=31-xt(u);y=1<<C,C=r[C],C>f&&(f=C),u&=~y}if(u=f,u=Ie()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*g_(u/1960))-u,10<u){n.timeoutHandle=Eu(ss.bind(null,n,Hn,Ji),u);break}ss(n,Hn,Ji);break;case 5:ss(n,Hn,Ji);break;default:throw Error(t(329))}}}return Vn(n,Ie()),n.callbackNode===a?Jm.bind(null,n):null}function vd(n,r){var a=ca;return n.current.memoizedState.isDehydrated&&(rs(n,r).flags|=256),n=Fl(n,r),n!==2&&(r=Hn,Hn=a,r!==null&&xd(r)),n}function xd(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function v_(n){for(var r=n;;){if(r.flags&16384){var a=r.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var f=a[u],y=f.getSnapshot;f=f.value;try{if(!gi(y(),f))return!1}catch{return!1}}}if(a=r.child,r.subtreeFlags&16384&&a!==null)a.return=r,r=a;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Pr(n,r){for(r&=~fd,r&=~Ll,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var a=31-xt(r),u=1<<a;n[a]=-1,r&=~u}}function Qm(n){if(At&6)throw Error(t(327));qs();var r=Ri(n,0);if(!(r&1))return Vn(n,Ie()),null;var a=Fl(n,r);if(n.tag!==0&&a===2){var u=ji(n);u!==0&&(r=u,a=vd(n,u))}if(a===1)throw a=la,rs(n,0),Pr(n,r),Vn(n,Ie()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,ss(n,Hn,Ji),Vn(n,Ie()),null}function _d(n,r){var a=At;At|=1;try{return n(r)}finally{At=a,At===0&&(Ys=Ie()+500,ul&&Er())}}function is(n){Cr!==null&&Cr.tag===0&&!(At&6)&&qs();var r=At;At|=1;var a=ui.transition,u=Ft;try{if(ui.transition=null,Ft=1,n)return n()}finally{Ft=u,ui.transition=a,At=r,!(At&6)&&Er()}}function yd(){Jn=$s.current,Xt($s)}function rs(n,r){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,$x(a)),nn!==null)for(a=nn.return;a!==null;){var u=a;switch(Ru(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&ll();break;case 3:js(),Xt(kn),Xt(En),Vu();break;case 5:Bu(u);break;case 4:js();break;case 13:Xt(Yt);break;case 19:Xt(Yt);break;case 10:Uu(u.type._context);break;case 22:case 23:yd()}a=a.return}if(fn=n,nn=n=Lr(n.current,null),_n=Jn=r,an=0,la=null,fd=Ll=ns=0,Hn=ca=null,Qr!==null){for(r=0;r<Qr.length;r++)if(a=Qr[r],u=a.interleaved,u!==null){a.interleaved=null;var f=u.next,y=a.pending;if(y!==null){var C=y.next;y.next=f,u.next=C}a.pending=u}Qr=null}return n}function eg(n,r){do{var a=nn;try{if(Iu(),yl.current=wl,Ml){for(var u=qt.memoizedState;u!==null;){var f=u.queue;f!==null&&(f.pending=null),u=u.next}Ml=!1}if(ts=0,hn=on=qt=null,na=!1,ia=0,hd.current=null,a===null||a.return===null){an=1,la=r,nn=null;break}e:{var y=n,C=a.return,k=a,G=r;if(r=_n,k.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var oe=G,Re=k,Ne=Re.tag;if(!(Re.mode&1)&&(Ne===0||Ne===11||Ne===15)){var Te=Re.alternate;Te?(Re.updateQueue=Te.updateQueue,Re.memoizedState=Te.memoizedState,Re.lanes=Te.lanes):(Re.updateQueue=null,Re.memoizedState=null)}var Ye=Tm(C);if(Ye!==null){Ye.flags&=-257,bm(Ye,C,k,y,r),Ye.mode&1&&wm(y,oe,r),r=Ye,G=oe;var et=r.updateQueue;if(et===null){var nt=new Set;nt.add(G),r.updateQueue=nt}else et.add(G);break e}else{if(!(r&1)){wm(y,oe,r),Md();break e}G=Error(t(426))}}else if($t&&k.mode&1){var Qt=Tm(C);if(Qt!==null){!(Qt.flags&65536)&&(Qt.flags|=256),bm(Qt,C,k,y,r),Nu(Ws(G,k));break e}}y=G=Ws(G,k),an!==4&&(an=2),ca===null?ca=[y]:ca.push(y),y=C;do{switch(y.tag){case 3:y.flags|=65536,r&=-r,y.lanes|=r;var ee=Sm(y,G,r);qp(y,ee);break e;case 1:k=G;var X=y.type,ne=y.stateNode;if(!(y.flags&128)&&(typeof X.getDerivedStateFromError=="function"||ne!==null&&typeof ne.componentDidCatch=="function"&&(Ar===null||!Ar.has(ne)))){y.flags|=65536,r&=-r,y.lanes|=r;var Fe=Em(y,k,r);qp(y,Fe);break e}}y=y.return}while(y!==null)}ig(a)}catch(ot){r=ot,nn===a&&a!==null&&(nn=a=a.return);continue}break}while(!0)}function tg(){var n=Pl.current;return Pl.current=wl,n===null?wl:n}function Md(){(an===0||an===3||an===2)&&(an=4),fn===null||!(ns&268435455)&&!(Ll&268435455)||Pr(fn,_n)}function Fl(n,r){var a=At;At|=2;var u=tg();(fn!==n||_n!==r)&&(Ji=null,rs(n,r));do try{x_();break}catch(f){eg(n,f)}while(!0);if(Iu(),At=a,Pl.current=u,nn!==null)throw Error(t(261));return fn=null,_n=0,an}function x_(){for(;nn!==null;)ng(nn)}function __(){for(;nn!==null&&!q();)ng(nn)}function ng(n){var r=og(n.alternate,n,Jn);n.memoizedProps=n.pendingProps,r===null?ig(n):nn=r,hd.current=null}function ig(n){var r=n;do{var a=r.alternate;if(n=r.return,r.flags&32768){if(a=h_(a,r),a!==null){a.flags&=32767,nn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,nn=null;return}}else if(a=d_(a,r,Jn),a!==null){nn=a;return}if(r=r.sibling,r!==null){nn=r;return}nn=r=n}while(r!==null);an===0&&(an=5)}function ss(n,r,a){var u=Ft,f=ui.transition;try{ui.transition=null,Ft=1,y_(n,r,a,u)}finally{ui.transition=f,Ft=u}return null}function y_(n,r,a,u){do qs();while(Cr!==null);if(At&6)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var y=a.lanes|a.childLanes;if(Wa(n,y),n===fn&&(nn=fn=null,_n=0),!(a.subtreeFlags&2064)&&!(a.flags&2064)||Dl||(Dl=!0,ag(gt,function(){return qs(),null})),y=(a.flags&15990)!==0,a.subtreeFlags&15990||y){y=ui.transition,ui.transition=null;var C=Ft;Ft=1;var k=At;At|=4,hd.current=null,p_(n,a),$m(a,n),Bx(Mu),Ya=!!yu,Mu=yu=null,n.current=a,m_(a),ke(),At=k,Ft=C,ui.transition=y}else n.current=a;if(Dl&&(Dl=!1,Cr=n,Il=f),y=n.pendingLanes,y===0&&(Ar=null),Mn(a.stateNode),Vn(n,Ie()),r!==null)for(u=n.onRecoverableError,a=0;a<r.length;a++)f=r[a],u(f.value,{componentStack:f.stack,digest:f.digest});if(Nl)throw Nl=!1,n=md,md=null,n;return Il&1&&n.tag!==0&&qs(),y=n.pendingLanes,y&1?n===gd?ua++:(ua=0,gd=n):ua=0,Er(),null}function qs(){if(Cr!==null){var n=Wf(Il),r=ui.transition,a=Ft;try{if(ui.transition=null,Ft=16>n?16:n,Cr===null)var u=!1;else{if(n=Cr,Cr=null,Il=0,At&6)throw Error(t(331));var f=At;for(At|=4,Je=n.current;Je!==null;){var y=Je,C=y.child;if(Je.flags&16){var k=y.deletions;if(k!==null){for(var G=0;G<k.length;G++){var oe=k[G];for(Je=oe;Je!==null;){var Re=Je;switch(Re.tag){case 0:case 11:case 15:aa(8,Re,y)}var Ne=Re.child;if(Ne!==null)Ne.return=Re,Je=Ne;else for(;Je!==null;){Re=Je;var Te=Re.sibling,Ye=Re.return;if(Vm(Re),Re===oe){Je=null;break}if(Te!==null){Te.return=Ye,Je=Te;break}Je=Ye}}}var et=y.alternate;if(et!==null){var nt=et.child;if(nt!==null){et.child=null;do{var Qt=nt.sibling;nt.sibling=null,nt=Qt}while(nt!==null)}}Je=y}}if(y.subtreeFlags&2064&&C!==null)C.return=y,Je=C;else e:for(;Je!==null;){if(y=Je,y.flags&2048)switch(y.tag){case 0:case 11:case 15:aa(9,y,y.return)}var ee=y.sibling;if(ee!==null){ee.return=y.return,Je=ee;break e}Je=y.return}}var X=n.current;for(Je=X;Je!==null;){C=Je;var ne=C.child;if(C.subtreeFlags&2064&&ne!==null)ne.return=C,Je=ne;else e:for(C=X;Je!==null;){if(k=Je,k.flags&2048)try{switch(k.tag){case 0:case 11:case 15:Rl(9,k)}}catch(ot){Kt(k,k.return,ot)}if(k===C){Je=null;break e}var Fe=k.sibling;if(Fe!==null){Fe.return=k.return,Je=Fe;break e}Je=k.return}}if(At=f,Er(),wt&&typeof wt.onPostCommitFiberRoot=="function")try{wt.onPostCommitFiberRoot(Dt,n)}catch{}u=!0}return u}finally{Ft=a,ui.transition=r}}return!1}function rg(n,r,a){r=Ws(a,r),r=Sm(n,r,1),n=Tr(n,r,1),r=Dn(),n!==null&&(Fn(n,1,r),Vn(n,r))}function Kt(n,r,a){if(n.tag===3)rg(n,n,a);else for(;r!==null;){if(r.tag===3){rg(r,n,a);break}else if(r.tag===1){var u=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Ar===null||!Ar.has(u))){n=Ws(a,n),n=Em(r,n,1),r=Tr(r,n,1),n=Dn(),r!==null&&(Fn(r,1,n),Vn(r,n));break}}r=r.return}}function M_(n,r,a){var u=n.pingCache;u!==null&&u.delete(r),r=Dn(),n.pingedLanes|=n.suspendedLanes&a,fn===n&&(_n&a)===a&&(an===4||an===3&&(_n&130023424)===_n&&500>Ie()-pd?rs(n,0):fd|=a),Vn(n,r)}function sg(n,r){r===0&&(n.mode&1?(r=mi,mi<<=1,!(mi&130023424)&&(mi=4194304)):r=1);var a=Dn();n=qi(n,r),n!==null&&(Fn(n,r,a),Vn(n,a))}function S_(n){var r=n.memoizedState,a=0;r!==null&&(a=r.retryLane),sg(n,a)}function E_(n,r){var a=0;switch(n.tag){case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(r),sg(n,a)}var og;og=function(n,r,a){if(n!==null)if(n.memoizedProps!==r.pendingProps||kn.current)Bn=!0;else{if(!(n.lanes&a)&&!(r.flags&128))return Bn=!1,u_(n,r,a);Bn=!!(n.flags&131072)}else Bn=!1,$t&&r.flags&1048576&&zp(r,hl,r.index);switch(r.lanes=0,r.tag){case 2:var u=r.type;Al(n,r),n=r.pendingProps;var f=Fs(r,En.current);Gs(r,a),f=Wu(null,r,u,n,f,a);var y=Xu();return r.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,zn(u)?(y=!0,cl(r)):y=!1,r.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,ku(r),f.updater=Tl,r.stateNode=f,f._reactInternals=r,Ju(r,u,n,a),r=nd(null,r,u,!0,y,a)):(r.tag=0,$t&&y&&Cu(r),Nn(null,r,f,a),r=r.child),r;case 16:u=r.elementType;e:{switch(Al(n,r),n=r.pendingProps,f=u._init,u=f(u._payload),r.type=u,f=r.tag=T_(u),n=xi(u,n),f){case 0:r=td(null,r,u,n,a);break e;case 1:r=Nm(null,r,u,n,a);break e;case 11:r=Am(null,r,u,n,a);break e;case 14:r=Cm(null,r,u,xi(u.type,n),a);break e}throw Error(t(306,u,""))}return r;case 0:return u=r.type,f=r.pendingProps,f=r.elementType===u?f:xi(u,f),td(n,r,u,f,a);case 1:return u=r.type,f=r.pendingProps,f=r.elementType===u?f:xi(u,f),Nm(n,r,u,f,a);case 3:e:{if(Dm(r),n===null)throw Error(t(387));u=r.pendingProps,y=r.memoizedState,f=y.element,Yp(n,r),xl(r,u,null,a);var C=r.memoizedState;if(u=C.element,y.isDehydrated)if(y={element:u,isDehydrated:!1,cache:C.cache,pendingSuspenseBoundaries:C.pendingSuspenseBoundaries,transitions:C.transitions},r.updateQueue.baseState=y,r.memoizedState=y,r.flags&256){f=Ws(Error(t(423)),r),r=Im(n,r,u,a,f);break e}else if(u!==f){f=Ws(Error(t(424)),r),r=Im(n,r,u,a,f);break e}else for(Kn=yr(r.stateNode.containerInfo.firstChild),Zn=r,$t=!0,vi=null,a=Xp(r,null,u,a),r.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Bs(),u===f){r=Ki(n,r,a);break e}Nn(n,r,u,a)}r=r.child}return r;case 5:return Kp(r),n===null&&Lu(r),u=r.type,f=r.pendingProps,y=n!==null?n.memoizedProps:null,C=f.children,Su(u,f)?C=null:y!==null&&Su(u,y)&&(r.flags|=32),Lm(n,r),Nn(n,r,C,a),r.child;case 6:return n===null&&Lu(r),null;case 13:return Um(n,r,a);case 4:return zu(r,r.stateNode.containerInfo),u=r.pendingProps,n===null?r.child=Hs(r,null,u,a):Nn(n,r,u,a),r.child;case 11:return u=r.type,f=r.pendingProps,f=r.elementType===u?f:xi(u,f),Am(n,r,u,f,a);case 7:return Nn(n,r,r.pendingProps,a),r.child;case 8:return Nn(n,r,r.pendingProps.children,a),r.child;case 12:return Nn(n,r,r.pendingProps.children,a),r.child;case 10:e:{if(u=r.type._context,f=r.pendingProps,y=r.memoizedProps,C=f.value,Gt(ml,u._currentValue),u._currentValue=C,y!==null)if(gi(y.value,C)){if(y.children===f.children&&!kn.current){r=Ki(n,r,a);break e}}else for(y=r.child,y!==null&&(y.return=r);y!==null;){var k=y.dependencies;if(k!==null){C=y.child;for(var G=k.firstContext;G!==null;){if(G.context===u){if(y.tag===1){G=Zi(-1,a&-a),G.tag=2;var oe=y.updateQueue;if(oe!==null){oe=oe.shared;var Re=oe.pending;Re===null?G.next=G:(G.next=Re.next,Re.next=G),oe.pending=G}}y.lanes|=a,G=y.alternate,G!==null&&(G.lanes|=a),Ou(y.return,a,r),k.lanes|=a;break}G=G.next}}else if(y.tag===10)C=y.type===r.type?null:y.child;else if(y.tag===18){if(C=y.return,C===null)throw Error(t(341));C.lanes|=a,k=C.alternate,k!==null&&(k.lanes|=a),Ou(C,a,r),C=y.sibling}else C=y.child;if(C!==null)C.return=y;else for(C=y;C!==null;){if(C===r){C=null;break}if(y=C.sibling,y!==null){y.return=C.return,C=y;break}C=C.return}y=C}Nn(n,r,f.children,a),r=r.child}return r;case 9:return f=r.type,u=r.pendingProps.children,Gs(r,a),f=li(f),u=u(f),r.flags|=1,Nn(n,r,u,a),r.child;case 14:return u=r.type,f=xi(u,r.pendingProps),f=xi(u.type,f),Cm(n,r,u,f,a);case 15:return Rm(n,r,r.type,r.pendingProps,a);case 17:return u=r.type,f=r.pendingProps,f=r.elementType===u?f:xi(u,f),Al(n,r),r.tag=1,zn(u)?(n=!0,cl(r)):n=!1,Gs(r,a),ym(r,u,f),Ju(r,u,f,a),nd(null,r,u,!0,n,a);case 19:return Fm(n,r,a);case 22:return Pm(n,r,a)}throw Error(t(156,r.tag))};function ag(n,r){return le(n,r)}function w_(n,r,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(n,r,a,u){return new w_(n,r,a,u)}function Sd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function T_(n){if(typeof n=="function")return Sd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===J)return 11;if(n===pe)return 14}return 2}function Lr(n,r){var a=n.alternate;return a===null?(a=di(n.tag,r,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=r,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,r=n.dependencies,a.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function kl(n,r,a,u,f,y){var C=2;if(u=n,typeof n=="function")Sd(n)&&(C=1);else if(typeof n=="string")C=5;else e:switch(n){case O:return os(a.children,f,y,r);case F:C=8,f|=8;break;case P:return n=di(12,a,r,f|2),n.elementType=P,n.lanes=y,n;case $:return n=di(13,a,r,f),n.elementType=$,n.lanes=y,n;case ue:return n=di(19,a,r,f),n.elementType=ue,n.lanes=y,n;case fe:return zl(a,f,y,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case R:C=10;break e;case H:C=9;break e;case J:C=11;break e;case pe:C=14;break e;case ae:C=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=di(C,a,r,f),r.elementType=n,r.type=u,r.lanes=y,r}function os(n,r,a,u){return n=di(7,n,u,r),n.lanes=a,n}function zl(n,r,a,u){return n=di(22,n,u,r),n.elementType=fe,n.lanes=a,n.stateNode={isHidden:!1},n}function Ed(n,r,a){return n=di(6,n,null,r),n.lanes=a,n}function wd(n,r,a){return r=di(4,n.children!==null?n.children:[],n.key,r),r.lanes=a,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function b_(n,r,a,u,f){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=si(0),this.expirationTimes=si(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=si(0),this.identifierPrefix=u,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Td(n,r,a,u,f,y,C,k,G){return n=new b_(n,r,a,k,G),r===1?(r=1,y===!0&&(r|=8)):r=0,y=di(3,null,null,r),n.current=y,y.stateNode=n,y.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ku(y),n}function A_(n,r,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:u==null?null:""+u,children:n,containerInfo:r,implementation:a}}function lg(n){if(!n)return Sr;n=n._reactInternals;e:{if(Ci(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(zn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(zn(a))return Op(n,a,r)}return r}function cg(n,r,a,u,f,y,C,k,G){return n=Td(a,u,!0,n,f,y,C,k,G),n.context=lg(null),a=n.current,u=Dn(),f=Rr(a),y=Zi(u,f),y.callback=r??null,Tr(a,y,f),n.current.lanes=f,Fn(n,f,u),Vn(n,u),n}function Bl(n,r,a,u){var f=r.current,y=Dn(),C=Rr(f);return a=lg(a),r.context===null?r.context=a:r.pendingContext=a,r=Zi(y,C),r.payload={element:n},u=u===void 0?null:u,u!==null&&(r.callback=u),n=Tr(f,r,C),n!==null&&(Mi(n,f,C,y),vl(n,f,C)),C}function Hl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function ug(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<r?a:r}}function bd(n,r){ug(n,r),(n=n.alternate)&&ug(n,r)}function C_(){return null}var dg=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ad(n){this._internalRoot=n}Vl.prototype.render=Ad.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Bl(n,r,null,null)},Vl.prototype.unmount=Ad.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;is(function(){Bl(null,n,null,null)}),r[Wi]=null}};function Vl(n){this._internalRoot=n}Vl.prototype.unstable_scheduleHydration=function(n){if(n){var r=Yf();n={blockedOn:null,target:n,priority:r};for(var a=0;a<vr.length&&r!==0&&r<vr[a].priority;a++);vr.splice(a,0,n),a===0&&Kf(n)}};function Cd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Gl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function hg(){}function R_(n,r,a,u,f){if(f){if(typeof u=="function"){var y=u;u=function(){var oe=Hl(C);y.call(oe)}}var C=cg(r,u,n,0,null,!1,!1,"",hg);return n._reactRootContainer=C,n[Wi]=C.current,Yo(n.nodeType===8?n.parentNode:n),is(),C}for(;f=n.lastChild;)n.removeChild(f);if(typeof u=="function"){var k=u;u=function(){var oe=Hl(G);k.call(oe)}}var G=Td(n,0,!1,null,null,!1,!1,"",hg);return n._reactRootContainer=G,n[Wi]=G.current,Yo(n.nodeType===8?n.parentNode:n),is(function(){Bl(r,G,a,u)}),G}function jl(n,r,a,u,f){var y=a._reactRootContainer;if(y){var C=y;if(typeof f=="function"){var k=f;f=function(){var G=Hl(C);k.call(G)}}Bl(r,C,n,f)}else C=R_(a,r,n,f,u);return Hl(C)}Xf=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var a=sn(r.pendingLanes);a!==0&&(Jc(r,a|1),Vn(r,Ie()),!(At&6)&&(Ys=Ie()+500,Er()))}break;case 13:is(function(){var u=qi(n,1);if(u!==null){var f=Dn();Mi(u,n,1,f)}}),bd(n,1)}},Qc=function(n){if(n.tag===13){var r=qi(n,134217728);if(r!==null){var a=Dn();Mi(r,n,134217728,a)}bd(n,134217728)}},$f=function(n){if(n.tag===13){var r=Rr(n),a=qi(n,r);if(a!==null){var u=Dn();Mi(a,n,r,u)}bd(n,r)}},Yf=function(){return Ft},qf=function(n,r){var a=Ft;try{return Ft=n,r()}finally{Ft=a}},Ge=function(n,r,a){switch(r){case"input":if(we(n,a),r=a.name,a.type==="radio"&&r!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<a.length;r++){var u=a[r];if(u!==n&&u.form===n.form){var f=al(u);if(!f)throw Error(t(90));Le(u),we(u,f)}}}break;case"textarea":ve(n,a);break;case"select":r=a.value,r!=null&&D(n,!!a.multiple,r,!1)}},Ot=_d,Jt=is;var P_={usingClientEntryPoint:!1,Events:[Ko,Us,al,je,dt,_d]},da={findFiberByHostInstance:qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},L_={bundleType:da.bundleType,version:da.version,rendererPackageName:da.rendererPackageName,rendererConfig:da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=N(n),n===null?null:n.stateNode},findFiberByHostInstance:da.findFiberByHostInstance||C_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wl.isDisabled&&Wl.supportsFiber)try{Dt=Wl.inject(L_),wt=Wl}catch{}}return Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=P_,Gn.createPortal=function(n,r){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cd(r))throw Error(t(200));return A_(n,r,null,a)},Gn.createRoot=function(n,r){if(!Cd(n))throw Error(t(299));var a=!1,u="",f=dg;return r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),r=Td(n,1,!1,null,null,a,!1,u,f),n[Wi]=r.current,Yo(n.nodeType===8?n.parentNode:n),new Ad(r)},Gn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=N(r),n=n===null?null:n.stateNode,n},Gn.flushSync=function(n){return is(n)},Gn.hydrate=function(n,r,a){if(!Gl(r))throw Error(t(200));return jl(null,n,r,!0,a)},Gn.hydrateRoot=function(n,r,a){if(!Cd(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,f=!1,y="",C=dg;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(y=a.identifierPrefix),a.onRecoverableError!==void 0&&(C=a.onRecoverableError)),r=cg(r,null,n,1,a??null,f,!1,y,C),n[Wi]=r.current,Yo(n),u)for(n=0;n<u.length;n++)a=u[n],f=a._getVersion,f=f(a._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[a,f]:r.mutableSourceEagerHydrationData.push(a,f);return new Vl(r)},Gn.render=function(n,r,a){if(!Gl(r))throw Error(t(200));return jl(null,n,r,!1,a)},Gn.unmountComponentAtNode=function(n){if(!Gl(n))throw Error(t(40));return n._reactRootContainer?(is(function(){jl(null,null,n,!1,function(){n._reactRootContainer=null,n[Wi]=null})}),!0):!1},Gn.unstable_batchedUpdates=_d,Gn.unstable_renderSubtreeIntoContainer=function(n,r,a,u){if(!Gl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return jl(n,r,a,!1,u)},Gn.version="18.3.1-next-f1338f8080-20240426",Gn}var yg;function H_(){if(yg)return Ld.exports;yg=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ld.exports=B_(),Ld.exports}var Mg;function V_(){if(Mg)return Xl;Mg=1;var s=H_();return Xl.createRoot=s.createRoot,Xl.hydrateRoot=s.hydrateRoot,Xl}var G_=V_();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Z0=(...s)=>s.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var W_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=Qe.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:o="",children:l,iconNode:c,...d},h)=>Qe.createElement("svg",{ref:h,...W_,width:e,height:e,stroke:s,strokeWidth:i?Number(t)*24/Number(e):t,className:Z0("lucide",o),...d},[...c.map(([p,m])=>Qe.createElement(p,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=(s,e)=>{const t=Qe.forwardRef(({className:i,...o},l)=>Qe.createElement(X_,{ref:l,iconNode:e,className:Z0(`lucide-${j_(s)}`,i),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=Rt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Rt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Rt("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K0=Rt("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Rt("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=Rt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=Rt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Rt("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Rt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Rt("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Id=Rt("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=Rt("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0=Rt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=Rt("FileDown",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=Rt("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=Rt("GitCompare",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=Rt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=Rt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=Rt("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=Rt("Leaf",[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ac=Rt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mh=Rt("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=Rt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=Rt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=Rt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=Rt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xs=Rt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=Rt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=Rt("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=Rt("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=Rt("WifiOff",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=Rt("Wifi",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=Rt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wf="170",yo={ROTATE:0,DOLLY:1,PAN:2},go={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fy=0,Sg=1,py=2,sv=1,my=2,rr=3,Wr=0,Yn=1,gn=2,Gr=0,Mo=1,jt=2,Eg=3,wg=4,gy=5,ps=100,vy=101,xy=102,_y=103,yy=104,My=200,Sy=201,Ey=202,wy=203,Sh=204,Eh=205,Ty=206,by=207,Ay=208,Cy=209,Ry=210,Py=211,Ly=212,Ny=213,Dy=214,wh=0,Th=1,bh=2,bo=3,Ah=4,Ch=5,Rh=6,Ph=7,ov=0,Iy=1,Uy=2,jr=0,Oy=1,Fy=2,ky=3,av=4,zy=5,By=6,Hy=7,lv=300,Ao=301,Co=302,Lh=303,Nh=304,Xc=306,Dh=1e3,gs=1001,Ih=1002,ni=1003,Vy=1004,$l=1005,Fi=1006,Ud=1007,vs=1008,lr=1009,cv=1010,uv=1011,Da=1012,Tf=1013,_s=1014,ki=1015,za=1016,bf=1017,Af=1018,Ro=1020,dv=35902,hv=1021,fv=1022,Ai=1023,pv=1024,mv=1025,So=1026,Po=1027,Cf=1028,Rf=1029,gv=1030,Pf=1031,Lf=1033,Cc=33776,Rc=33777,Pc=33778,Lc=33779,Uh=35840,Oh=35841,Fh=35842,kh=35843,zh=36196,Bh=37492,Hh=37496,Vh=37808,Gh=37809,jh=37810,Wh=37811,Xh=37812,$h=37813,Yh=37814,qh=37815,Zh=37816,Kh=37817,Jh=37818,Qh=37819,ef=37820,tf=37821,Nc=36492,nf=36494,rf=36495,vv=36283,sf=36284,of=36285,af=36286,Gy=3200,jy=3201,xv=0,Wy=1,Br="",$n="srgb",Do="srgb-linear",$c="linear",kt="srgb",Zs=7680,Tg=519,Xy=512,$y=513,Yy=514,_v=515,qy=516,Zy=517,Ky=518,Jy=519,lf=35044,bg="300 es",sr=2e3,kc=2001;class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=Math.PI/180,cf=180/Math.PI;function or(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function yn(s,e,t){return Math.max(e,Math.min(t,s))}function Qy(s,e){return(s%e+e)%e}function Od(s,e,t){return(1-t)*s+t*e}function Ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function zt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const e1={DEG2RAD:Dc};class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*i-c*o+e.x,this.y=l*o+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e,t,i,o,l,c,d,h,p){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,l,c,d,h,p)}set(e,t,i,o,l,c,d,h,p){const m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=t,m[4]=l,m[5]=h,m[6]=i,m[7]=c,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,l=this.elements,c=i[0],d=i[3],h=i[6],p=i[1],m=i[4],v=i[7],_=i[2],M=i[5],E=i[8],T=o[0],x=o[3],g=o[6],b=o[1],A=o[4],w=o[7],U=o[2],I=o[5],O=o[8];return l[0]=c*T+d*b+h*U,l[3]=c*x+d*A+h*I,l[6]=c*g+d*w+h*O,l[1]=p*T+m*b+v*U,l[4]=p*x+m*A+v*I,l[7]=p*g+m*w+v*O,l[2]=_*T+M*b+E*U,l[5]=_*x+M*A+E*I,l[8]=_*g+M*w+E*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],m=e[8];return t*c*m-t*d*p-i*l*m+i*d*h+o*l*p-o*c*h}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],m=e[8],v=m*c-d*p,_=d*h-m*l,M=p*l-c*h,E=t*v+i*_+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=v*T,e[1]=(o*p-m*i)*T,e[2]=(d*i-o*c)*T,e[3]=_*T,e[4]=(m*t-o*h)*T,e[5]=(o*l-d*t)*T,e[6]=M*T,e[7]=(i*h-p*t)*T,e[8]=(c*t-i*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,l,c,d){const h=Math.cos(l),p=Math.sin(l);return this.set(i*h,i*p,-i*(h*c+p*d)+c+e,-o*p,o*h,-o*(-p*c+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Fd.makeScale(e,t)),this}rotate(e){return this.premultiply(Fd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fd=new _t;function yv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function zc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function t1(){const s=zc("canvas");return s.style.display="block",s}const Ag={};function ba(s){s in Ag||(Ag[s]=!0,console.warn(s))}function n1(s,e,t){return new Promise(function(i,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:i()}}setTimeout(l,t)})}function i1(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function r1(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ct={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===kt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===kt&&(s.r=Eo(s.r),s.g=Eo(s.g),s.b=Eo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Br?$c:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ar(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Eo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Cg=[.64,.33,.3,.6,.15,.06],Rg=[.2126,.7152,.0722],Pg=[.3127,.329],Lg=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ng=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[Do]:{primaries:Cg,whitePoint:Pg,transfer:$c,toXYZ:Lg,fromXYZ:Ng,luminanceCoefficients:Rg,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:Cg,whitePoint:Pg,transfer:kt,toXYZ:Lg,fromXYZ:Ng,luminanceCoefficients:Rg,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}});let Ks;class s1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ks===void 0&&(Ks=zc("canvas")),Ks.width=e.width,Ks.height=e.height;const i=Ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=ar(l[c]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ar(t[i]/255)*255):t[i]=ar(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let o1=0;class Mv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,d=o.length;c<d;c++)o[c].isDataTexture?l.push(kd(o[c].image)):l.push(kd(o[c]))}else l=kd(o);i.url=l}return t||(e.images[this.uuid]=i),i}}function kd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?s1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a1=0;class Rn extends Es{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,i=gs,o=gs,l=Fi,c=vs,d=Ai,h=lr,p=Rn.DEFAULT_ANISOTROPY,m=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=or(),this.name="",this.source=new Mv(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dh:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case Ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dh:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case Ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=lv;Rn.DEFAULT_ANISOTROPY=1;class Ht{constructor(e=0,t=0,i=0,o=1){Ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*i+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*i+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*i+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,l;const h=e.elements,p=h[0],m=h[4],v=h[8],_=h[1],M=h[5],E=h[9],T=h[2],x=h[6],g=h[10];if(Math.abs(m-_)<.01&&Math.abs(v-T)<.01&&Math.abs(E-x)<.01){if(Math.abs(m+_)<.1&&Math.abs(v+T)<.1&&Math.abs(E+x)<.1&&Math.abs(p+M+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(p+1)/2,w=(M+1)/2,U=(g+1)/2,I=(m+_)/4,O=(v+T)/4,F=(E+x)/4;return A>w&&A>U?A<.01?(i=0,o=.707106781,l=.707106781):(i=Math.sqrt(A),o=I/i,l=O/i):w>U?w<.01?(i=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),i=I/o,l=F/o):U<.01?(i=.707106781,o=.707106781,l=0):(l=Math.sqrt(U),i=O/l,o=F/l),this.set(i,o,l,t),this}let b=Math.sqrt((x-E)*(x-E)+(v-T)*(v-T)+(_-m)*(_-m));return Math.abs(b)<.001&&(b=1),this.x=(x-E)/b,this.y=(v-T)/b,this.z=(_-m)/b,this.w=Math.acos((p+M+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class l1 extends Es{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);const o={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const l=new Rn(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);l.flipY=!1,l.generateMipmaps=i.generateMipmaps,l.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let d=0;d<c;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,o=e.textures.length;i<o;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Mv(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ys extends l1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Sv extends Rn{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=ni,this.minFilter=ni,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class c1 extends Rn{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=ni,this.minFilter=ni,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ms{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,l,c,d){let h=i[o+0],p=i[o+1],m=i[o+2],v=i[o+3];const _=l[c+0],M=l[c+1],E=l[c+2],T=l[c+3];if(d===0){e[t+0]=h,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(d===1){e[t+0]=_,e[t+1]=M,e[t+2]=E,e[t+3]=T;return}if(v!==T||h!==_||p!==M||m!==E){let x=1-d;const g=h*_+p*M+m*E+v*T,b=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){const U=Math.sqrt(A),I=Math.atan2(U,g*b);x=Math.sin(x*I)/U,d=Math.sin(d*I)/U}const w=d*b;if(h=h*x+_*w,p=p*x+M*w,m=m*x+E*w,v=v*x+T*w,x===1-d){const U=1/Math.sqrt(h*h+p*p+m*m+v*v);h*=U,p*=U,m*=U,v*=U}}e[t]=h,e[t+1]=p,e[t+2]=m,e[t+3]=v}static multiplyQuaternionsFlat(e,t,i,o,l,c){const d=i[o],h=i[o+1],p=i[o+2],m=i[o+3],v=l[c],_=l[c+1],M=l[c+2],E=l[c+3];return e[t]=d*E+m*v+h*M-p*_,e[t+1]=h*E+m*_+p*v-d*M,e[t+2]=p*E+m*M+d*_-h*v,e[t+3]=m*E-d*v-h*_-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,l=e._z,c=e._order,d=Math.cos,h=Math.sin,p=d(i/2),m=d(o/2),v=d(l/2),_=h(i/2),M=h(o/2),E=h(l/2);switch(c){case"XYZ":this._x=_*m*v+p*M*E,this._y=p*M*v-_*m*E,this._z=p*m*E+_*M*v,this._w=p*m*v-_*M*E;break;case"YXZ":this._x=_*m*v+p*M*E,this._y=p*M*v-_*m*E,this._z=p*m*E-_*M*v,this._w=p*m*v+_*M*E;break;case"ZXY":this._x=_*m*v-p*M*E,this._y=p*M*v+_*m*E,this._z=p*m*E+_*M*v,this._w=p*m*v-_*M*E;break;case"ZYX":this._x=_*m*v-p*M*E,this._y=p*M*v+_*m*E,this._z=p*m*E-_*M*v,this._w=p*m*v+_*M*E;break;case"YZX":this._x=_*m*v+p*M*E,this._y=p*M*v+_*m*E,this._z=p*m*E-_*M*v,this._w=p*m*v-_*M*E;break;case"XZY":this._x=_*m*v-p*M*E,this._y=p*M*v-_*m*E,this._z=p*m*E+_*M*v,this._w=p*m*v+_*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],l=t[8],c=t[1],d=t[5],h=t[9],p=t[2],m=t[6],v=t[10],_=i+d+v;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(m-h)*M,this._y=(l-p)*M,this._z=(c-o)*M}else if(i>d&&i>v){const M=2*Math.sqrt(1+i-d-v);this._w=(m-h)/M,this._x=.25*M,this._y=(o+c)/M,this._z=(l+p)/M}else if(d>v){const M=2*Math.sqrt(1+d-i-v);this._w=(l-p)/M,this._x=(o+c)/M,this._y=.25*M,this._z=(h+m)/M}else{const M=2*Math.sqrt(1+v-i-d);this._w=(c-o)/M,this._x=(l+p)/M,this._y=(h+m)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,l=e._z,c=e._w,d=t._x,h=t._y,p=t._z,m=t._w;return this._x=i*m+c*d+o*p-l*h,this._y=o*m+c*h+l*d-i*p,this._z=l*m+c*p+i*h-o*d,this._w=c*m-i*d-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,l=this._z,c=this._w;let d=c*e._w+i*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=c,this._x=i,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const M=1-t;return this._w=M*c+t*this._w,this._x=M*i+t*this._x,this._y=M*o+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const p=Math.sqrt(h),m=Math.atan2(p,d),v=Math.sin((1-t)*m)/p,_=Math.sin(t*m)/p;return this._w=c*v+this._w*_,this._x=i*v+this._x*_,this._y=o*v+this._y*_,this._z=l*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),l=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*i+l[6]*o,this.y=l[1]*t+l[4]*i+l[7]*o,this.z=l[2]*t+l[5]*i+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*i+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*i+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*i+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*i+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,l=e.x,c=e.y,d=e.z,h=e.w,p=2*(c*o-d*i),m=2*(d*t-l*o),v=2*(l*i-c*t);return this.x=t+h*p+c*v-d*m,this.y=i+h*m+d*p-l*v,this.z=o+h*v+l*m-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*i+l[8]*o,this.y=l[1]*t+l[5]*i+l[9]*o,this.z=l[2]*t+l[6]*i+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,l=e.z,c=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*c-i*h,this.z=i*d-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zd.copy(this).projectOnVector(e),this.sub(zd)}reflect(e){return this.sub(zd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zd=new B,Dg=new Ms;class ws{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const l=i.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,Si):Si.fromBufferAttribute(l,c),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),ql.subVectors(this.max,fa),Js.subVectors(e.a,fa),Qs.subVectors(e.b,fa),eo.subVectors(e.c,fa),Dr.subVectors(Qs,Js),Ir.subVectors(eo,Qs),as.subVectors(Js,eo);let t=[0,-Dr.z,Dr.y,0,-Ir.z,Ir.y,0,-as.z,as.y,Dr.z,0,-Dr.x,Ir.z,0,-Ir.x,as.z,0,-as.x,-Dr.y,Dr.x,0,-Ir.y,Ir.x,0,-as.y,as.x,0];return!Bd(t,Js,Qs,eo,ql)||(t=[1,0,0,0,1,0,0,0,1],!Bd(t,Js,Qs,eo,ql))?!1:(Zl.crossVectors(Dr,Ir),t=[Zl.x,Zl.y,Zl.z],Bd(t,Js,Qs,eo,ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qi=[new B,new B,new B,new B,new B,new B,new B,new B],Si=new B,Yl=new ws,Js=new B,Qs=new B,eo=new B,Dr=new B,Ir=new B,as=new B,fa=new B,ql=new B,Zl=new B,ls=new B;function Bd(s,e,t,i,o){for(let l=0,c=s.length-3;l<=c;l+=3){ls.fromArray(s,l);const d=o.x*Math.abs(ls.x)+o.y*Math.abs(ls.y)+o.z*Math.abs(ls.z),h=e.dot(ls),p=t.dot(ls),m=i.dot(ls);if(Math.max(-Math.max(h,p,m),Math.min(h,p,m))>d)return!1}return!0}const u1=new ws,pa=new B,Hd=new B;class Ts{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):u1.setFromPoints(e).getCenter(i);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,i.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);const t=pa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(pa,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Hd)),this.expandByPoint(pa.copy(e.center).sub(Hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const er=new B,Vd=new B,Kl=new B,Ur=new B,Gd=new B,Jl=new B,jd=new B;class Ba{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Vd.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(Vd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Kl),d=Ur.dot(this.direction),h=-Ur.dot(Kl),p=Ur.lengthSq(),m=Math.abs(1-c*c);let v,_,M,E;if(m>0)if(v=c*h-d,_=c*d-h,E=l*m,v>=0)if(_>=-E)if(_<=E){const T=1/m;v*=T,_*=T,M=v*(v+c*_+2*d)+_*(c*v+_+2*h)+p}else _=l,v=Math.max(0,-(c*_+d)),M=-v*v+_*(_+2*h)+p;else _=-l,v=Math.max(0,-(c*_+d)),M=-v*v+_*(_+2*h)+p;else _<=-E?(v=Math.max(0,-(-c*l+d)),_=v>0?-l:Math.min(Math.max(-l,-h),l),M=-v*v+_*(_+2*h)+p):_<=E?(v=0,_=Math.min(Math.max(-l,-h),l),M=_*(_+2*h)+p):(v=Math.max(0,-(c*l+d)),_=v>0?l:Math.min(Math.max(-l,-h),l),M=-v*v+_*(_+2*h)+p);else _=c>0?-l:l,v=Math.max(0,-(c*_+d)),M=-v*v+_*(_+2*h)+p;return i&&i.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Vd).addScaledVector(Kl,_),M}intersectSphere(e,t){er.subVectors(e.center,this.origin);const i=er.dot(this.direction),o=er.dot(er)-i*i,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),d=i-c,h=i+c;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,l,c,d,h;const p=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,_=this.origin;return p>=0?(i=(e.min.x-_.x)*p,o=(e.max.x-_.x)*p):(i=(e.max.x-_.x)*p,o=(e.min.x-_.x)*p),m>=0?(l=(e.min.y-_.y)*m,c=(e.max.y-_.y)*m):(l=(e.max.y-_.y)*m,c=(e.min.y-_.y)*m),i>c||l>o||((l>i||isNaN(i))&&(i=l),(c<o||isNaN(o))&&(o=c),v>=0?(d=(e.min.z-_.z)*v,h=(e.max.z-_.z)*v):(d=(e.max.z-_.z)*v,h=(e.min.z-_.z)*v),i>h||d>o)||((d>i||i!==i)&&(i=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,i,o,l){Gd.subVectors(t,e),Jl.subVectors(i,e),jd.crossVectors(Gd,Jl);let c=this.direction.dot(jd),d;if(c>0){if(o)return null;d=1}else if(c<0)d=-1,c=-c;else return null;Ur.subVectors(this.origin,e);const h=d*this.direction.dot(Jl.crossVectors(Ur,Jl));if(h<0)return null;const p=d*this.direction.dot(Gd.cross(Ur));if(p<0||h+p>c)return null;const m=-d*Ur.dot(jd);return m<0?null:this.at(m/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,o,l,c,d,h,p,m,v,_,M,E,T,x){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,l,c,d,h,p,m,v,_,M,E,T,x)}set(e,t,i,o,l,c,d,h,p,m,v,_,M,E,T,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=o,g[1]=l,g[5]=c,g[9]=d,g[13]=h,g[2]=p,g[6]=m,g[10]=v,g[14]=_,g[3]=M,g[7]=E,g[11]=T,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/to.setFromMatrixColumn(e,0).length(),l=1/to.setFromMatrixColumn(e,1).length(),c=1/to.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*l,t[5]=i[5]*l,t[6]=i[6]*l,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,l=e.z,c=Math.cos(i),d=Math.sin(i),h=Math.cos(o),p=Math.sin(o),m=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const _=c*m,M=c*v,E=d*m,T=d*v;t[0]=h*m,t[4]=-h*v,t[8]=p,t[1]=M+E*p,t[5]=_-T*p,t[9]=-d*h,t[2]=T-_*p,t[6]=E+M*p,t[10]=c*h}else if(e.order==="YXZ"){const _=h*m,M=h*v,E=p*m,T=p*v;t[0]=_+T*d,t[4]=E*d-M,t[8]=c*p,t[1]=c*v,t[5]=c*m,t[9]=-d,t[2]=M*d-E,t[6]=T+_*d,t[10]=c*h}else if(e.order==="ZXY"){const _=h*m,M=h*v,E=p*m,T=p*v;t[0]=_-T*d,t[4]=-c*v,t[8]=E+M*d,t[1]=M+E*d,t[5]=c*m,t[9]=T-_*d,t[2]=-c*p,t[6]=d,t[10]=c*h}else if(e.order==="ZYX"){const _=c*m,M=c*v,E=d*m,T=d*v;t[0]=h*m,t[4]=E*p-M,t[8]=_*p+T,t[1]=h*v,t[5]=T*p+_,t[9]=M*p-E,t[2]=-p,t[6]=d*h,t[10]=c*h}else if(e.order==="YZX"){const _=c*h,M=c*p,E=d*h,T=d*p;t[0]=h*m,t[4]=T-_*v,t[8]=E*v+M,t[1]=v,t[5]=c*m,t[9]=-d*m,t[2]=-p*m,t[6]=M*v+E,t[10]=_-T*v}else if(e.order==="XZY"){const _=c*h,M=c*p,E=d*h,T=d*p;t[0]=h*m,t[4]=-v,t[8]=p*m,t[1]=_*v+T,t[5]=c*m,t[9]=M*v-E,t[2]=E*v-M,t[6]=d*m,t[10]=T*v+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d1,e,h1)}lookAt(e,t,i){const o=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Or.crossVectors(i,Qn),Or.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Or.crossVectors(i,Qn)),Or.normalize(),Ql.crossVectors(Qn,Or),o[0]=Or.x,o[4]=Ql.x,o[8]=Qn.x,o[1]=Or.y,o[5]=Ql.y,o[9]=Qn.y,o[2]=Or.z,o[6]=Ql.z,o[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,l=this.elements,c=i[0],d=i[4],h=i[8],p=i[12],m=i[1],v=i[5],_=i[9],M=i[13],E=i[2],T=i[6],x=i[10],g=i[14],b=i[3],A=i[7],w=i[11],U=i[15],I=o[0],O=o[4],F=o[8],P=o[12],R=o[1],H=o[5],J=o[9],$=o[13],ue=o[2],pe=o[6],ae=o[10],fe=o[14],V=o[3],se=o[7],re=o[11],z=o[15];return l[0]=c*I+d*R+h*ue+p*V,l[4]=c*O+d*H+h*pe+p*se,l[8]=c*F+d*J+h*ae+p*re,l[12]=c*P+d*$+h*fe+p*z,l[1]=m*I+v*R+_*ue+M*V,l[5]=m*O+v*H+_*pe+M*se,l[9]=m*F+v*J+_*ae+M*re,l[13]=m*P+v*$+_*fe+M*z,l[2]=E*I+T*R+x*ue+g*V,l[6]=E*O+T*H+x*pe+g*se,l[10]=E*F+T*J+x*ae+g*re,l[14]=E*P+T*$+x*fe+g*z,l[3]=b*I+A*R+w*ue+U*V,l[7]=b*O+A*H+w*pe+U*se,l[11]=b*F+A*J+w*ae+U*re,l[15]=b*P+A*$+w*fe+U*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],l=e[12],c=e[1],d=e[5],h=e[9],p=e[13],m=e[2],v=e[6],_=e[10],M=e[14],E=e[3],T=e[7],x=e[11],g=e[15];return E*(+l*h*v-o*p*v-l*d*_+i*p*_+o*d*M-i*h*M)+T*(+t*h*M-t*p*_+l*c*_-o*c*M+o*p*m-l*h*m)+x*(+t*p*v-t*d*M-l*c*v+i*c*M+l*d*m-i*p*m)+g*(-o*d*m-t*h*v+t*d*_+o*c*v-i*c*_+i*h*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],m=e[8],v=e[9],_=e[10],M=e[11],E=e[12],T=e[13],x=e[14],g=e[15],b=v*x*p-T*_*p+T*h*M-d*x*M-v*h*g+d*_*g,A=E*_*p-m*x*p-E*h*M+c*x*M+m*h*g-c*_*g,w=m*T*p-E*v*p+E*d*M-c*T*M-m*d*g+c*v*g,U=E*v*h-m*T*h-E*d*_+c*T*_+m*d*x-c*v*x,I=t*b+i*A+o*w+l*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return e[0]=b*O,e[1]=(T*_*l-v*x*l-T*o*M+i*x*M+v*o*g-i*_*g)*O,e[2]=(d*x*l-T*h*l+T*o*p-i*x*p-d*o*g+i*h*g)*O,e[3]=(v*h*l-d*_*l-v*o*p+i*_*p+d*o*M-i*h*M)*O,e[4]=A*O,e[5]=(m*x*l-E*_*l+E*o*M-t*x*M-m*o*g+t*_*g)*O,e[6]=(E*h*l-c*x*l-E*o*p+t*x*p+c*o*g-t*h*g)*O,e[7]=(c*_*l-m*h*l+m*o*p-t*_*p-c*o*M+t*h*M)*O,e[8]=w*O,e[9]=(E*v*l-m*T*l-E*i*M+t*T*M+m*i*g-t*v*g)*O,e[10]=(c*T*l-E*d*l+E*i*p-t*T*p-c*i*g+t*d*g)*O,e[11]=(m*d*l-c*v*l-m*i*p+t*v*p+c*i*M-t*d*M)*O,e[12]=U*O,e[13]=(m*T*o-E*v*o+E*i*_-t*T*_-m*i*x+t*v*x)*O,e[14]=(E*d*o-c*T*o-E*i*h+t*T*h+c*i*x-t*d*x)*O,e[15]=(c*v*o-m*d*o+m*i*h-t*v*h-c*i*_+t*d*_)*O,this}scale(e){const t=this.elements,i=e.x,o=e.y,l=e.z;return t[0]*=i,t[4]*=o,t[8]*=l,t[1]*=i,t[5]*=o,t[9]*=l,t[2]*=i,t[6]*=o,t[10]*=l,t[3]*=i,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),l=1-i,c=e.x,d=e.y,h=e.z,p=l*c,m=l*d;return this.set(p*c+i,p*d-o*h,p*h+o*d,0,p*d+o*h,m*d+i,m*h-o*c,0,p*h-o*d,m*h+o*c,l*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,l,c){return this.set(1,i,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,l=t._x,c=t._y,d=t._z,h=t._w,p=l+l,m=c+c,v=d+d,_=l*p,M=l*m,E=l*v,T=c*m,x=c*v,g=d*v,b=h*p,A=h*m,w=h*v,U=i.x,I=i.y,O=i.z;return o[0]=(1-(T+g))*U,o[1]=(M+w)*U,o[2]=(E-A)*U,o[3]=0,o[4]=(M-w)*I,o[5]=(1-(_+g))*I,o[6]=(x+b)*I,o[7]=0,o[8]=(E+A)*O,o[9]=(x-b)*O,o[10]=(1-(_+T))*O,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let l=to.set(o[0],o[1],o[2]).length();const c=to.set(o[4],o[5],o[6]).length(),d=to.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ei.copy(this);const p=1/l,m=1/c,v=1/d;return Ei.elements[0]*=p,Ei.elements[1]*=p,Ei.elements[2]*=p,Ei.elements[4]*=m,Ei.elements[5]*=m,Ei.elements[6]*=m,Ei.elements[8]*=v,Ei.elements[9]*=v,Ei.elements[10]*=v,t.setFromRotationMatrix(Ei),i.x=l,i.y=c,i.z=d,this}makePerspective(e,t,i,o,l,c,d=sr){const h=this.elements,p=2*l/(t-e),m=2*l/(i-o),v=(t+e)/(t-e),_=(i+o)/(i-o);let M,E;if(d===sr)M=-(c+l)/(c-l),E=-2*c*l/(c-l);else if(d===kc)M=-c/(c-l),E=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=p,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=m,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,o,l,c,d=sr){const h=this.elements,p=1/(t-e),m=1/(i-o),v=1/(c-l),_=(t+e)*p,M=(i+o)*m;let E,T;if(d===sr)E=(c+l)*v,T=-2*v;else if(d===kc)E=l*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*p,h[4]=0,h[8]=0,h[12]=-_,h[1]=0,h[5]=2*m,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=T,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const to=new B,Ei=new It,d1=new B(0,0,0),h1=new B(1,1,1),Or=new B,Ql=new B,Qn=new B,Ig=new It,Ug=new Ms;class zi{constructor(e=0,t=0,i=0,o=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,l=o[0],c=o[4],d=o[8],h=o[1],p=o[5],m=o[9],v=o[2],_=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(yn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,M),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(yn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-yn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(yn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,p),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-yn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-m,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ig.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ig,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ug.setFromEuler(this),this.setFromQuaternion(Ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Nf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let f1=0;const Og=new B,no=new Ms,tr=new It,ec=new B,ma=new B,p1=new B,m1=new Ms,Fg=new B(1,0,0),kg=new B(0,1,0),zg=new B(0,0,1),Bg={type:"added"},g1={type:"removed"},io={type:"childadded",child:null},Wd={type:"childremoved",child:null};class en extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new B,t=new zi,i=new Ms,o=new B(1,1,1);function l(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(l),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new It},normalMatrix:{value:new _t}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(Fg,e)}rotateY(e){return this.rotateOnAxis(kg,e)}rotateZ(e){return this.rotateOnAxis(zg,e)}translateOnAxis(e,t){return Og.copy(e).applyQuaternion(this.quaternion),this.position.add(Og.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fg,e)}translateY(e){return this.translateOnAxis(kg,e)}translateZ(e){return this.translateOnAxis(zg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ec.copy(e):ec.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(ma,ec,this.up):tr.lookAt(ec,ma,this.up),this.quaternion.setFromRotationMatrix(tr),o&&(tr.extractRotation(o.matrixWorld),no.setFromRotationMatrix(tr),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bg),io.child=e,this.dispatchEvent(io),io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g1),Wd.child=e,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bg),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,p1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,m1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,m=h.length;p<m;p++){const v=h[p];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=c(e.geometries),h=c(e.materials),p=c(e.textures),m=c(e.images),v=c(e.shapes),_=c(e.skeletons),M=c(e.animations),E=c(e.nodes);d.length>0&&(i.geometries=d),h.length>0&&(i.materials=h),p.length>0&&(i.textures=p),m.length>0&&(i.images=m),v.length>0&&(i.shapes=v),_.length>0&&(i.skeletons=_),M.length>0&&(i.animations=M),E.length>0&&(i.nodes=E)}return i.object=o,i;function c(d){const h=[];for(const p in d){const m=d[p];delete m.metadata,h.push(m)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}en.DEFAULT_UP=new B(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new B,nr=new B,Xd=new B,ir=new B,ro=new B,so=new B,Hg=new B,$d=new B,Yd=new B,qd=new B,Zd=new Ht,Kd=new Ht,Jd=new Ht;class fi{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),wi.subVectors(e,t),o.cross(wi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,i,o,l){wi.subVectors(o,t),nr.subVectors(i,t),Xd.subVectors(e,t);const c=wi.dot(wi),d=wi.dot(nr),h=wi.dot(Xd),p=nr.dot(nr),m=nr.dot(Xd),v=c*p-d*d;if(v===0)return l.set(0,0,0),null;const _=1/v,M=(p*h-d*m)*_,E=(c*m-d*h)*_;return l.set(1-M-E,E,M)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,i,o,l,c,d,h){return this.getBarycoord(e,t,i,o,ir)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,ir.x),h.addScaledVector(c,ir.y),h.addScaledVector(d,ir.z),h)}static getInterpolatedAttribute(e,t,i,o,l,c){return Zd.setScalar(0),Kd.setScalar(0),Jd.setScalar(0),Zd.fromBufferAttribute(e,t),Kd.fromBufferAttribute(e,i),Jd.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(Zd,l.x),c.addScaledVector(Kd,l.y),c.addScaledVector(Jd,l.z),c}static isFrontFacing(e,t,i,o){return wi.subVectors(i,t),nr.subVectors(e,t),wi.cross(nr).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),wi.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,l){return fi.getInterpolation(e,this.a,this.b,this.c,t,i,o,l)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,l=this.c;let c,d;ro.subVectors(o,i),so.subVectors(l,i),$d.subVectors(e,i);const h=ro.dot($d),p=so.dot($d);if(h<=0&&p<=0)return t.copy(i);Yd.subVectors(e,o);const m=ro.dot(Yd),v=so.dot(Yd);if(m>=0&&v<=m)return t.copy(o);const _=h*v-m*p;if(_<=0&&h>=0&&m<=0)return c=h/(h-m),t.copy(i).addScaledVector(ro,c);qd.subVectors(e,l);const M=ro.dot(qd),E=so.dot(qd);if(E>=0&&M<=E)return t.copy(l);const T=M*p-h*E;if(T<=0&&p>=0&&E<=0)return d=p/(p-E),t.copy(i).addScaledVector(so,d);const x=m*E-M*v;if(x<=0&&v-m>=0&&M-E>=0)return Hg.subVectors(l,o),d=(v-m)/(v-m+(M-E)),t.copy(o).addScaledVector(Hg,d);const g=1/(x+T+_);return c=T*g,d=_*g,t.copy(i).addScaledVector(ro,c).addScaledVector(so,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ev={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},tc={h:0,s:0,l:0};function Qd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class vt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.toWorkingColorSpace(this,o),this}setHSL(e,t,i,o=Ct.workingColorSpace){if(e=Qy(e,1),t=yn(t,0,1),i=yn(i,0,1),t===0)this.r=this.g=this.b=i;else{const l=i<=.5?i*(1+t):i+t-i*t,c=2*i-l;this.r=Qd(c,l,e+1/3),this.g=Qd(c,l,e),this.b=Qd(c,l,e-1/3)}return Ct.toWorkingColorSpace(this,o),this}setStyle(e,t=$n){function i(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],d=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return i(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return i(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return i(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){const i=Ev[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Ct.fromWorkingColorSpace(Cn.copy(this),e),Math.round(yn(Cn.r*255,0,255))*65536+Math.round(yn(Cn.g*255,0,255))*256+Math.round(yn(Cn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(Cn.copy(this),t);const i=Cn.r,o=Cn.g,l=Cn.b,c=Math.max(i,o,l),d=Math.min(i,o,l);let h,p;const m=(d+c)/2;if(d===c)h=0,p=0;else{const v=c-d;switch(p=m<=.5?v/(c+d):v/(2-c-d),c){case i:h=(o-l)/v+(o<l?6:0);break;case o:h=(l-i)/v+2;break;case l:h=(i-o)/v+4;break}h/=6}return e.h=h,e.s=p,e.l=m,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=$n){Ct.fromWorkingColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,o=Cn.b;return e!==$n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(tc);const i=Od(Fr.h,tc.h,t),o=Od(Fr.s,tc.s,t),l=Od(Fr.l,tc.l,t);return this.setHSL(i,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*i+l[6]*o,this.g=l[1]*t+l[4]*i+l[7]*o,this.b=l[2]*t+l[5]*i+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new vt;vt.NAMES=Ev;let v1=0;class Xr extends Es{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=or(),this.name="",this.blending=Mo,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Eh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mo&&(i.blending=this.blending),this.side!==Wr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sh&&(i.blendSrc=this.blendSrc),this.blendDst!==Eh&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(i.textures=l),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let l=0;l!==o;++l)i[l]=t[l].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ut extends Xr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=ov,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rn=new B,nc=new He;class ii{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),o=zt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,l){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),o=zt(o,this.array),l=zt(l,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lf&&(e.usage=this.usage),e}}class wv extends ii{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Tv extends ii{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class bt extends ii{constructor(e,t,i){super(new Float32Array(e),t,i)}}let x1=0;const hi=new It,eh=new en,oo=new B,ei=new ws,ga=new ws,mn=new B;class tn extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yv(e)?Tv:wv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const l=new _t().getNormalMatrix(e);i.applyNormalMatrix(l),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new bt(i,3))}else{for(let i=0,o=t.count;i<o;i++){const l=e[i];t.setXYZ(i,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const l=t[i];ei.setFromBufferAttribute(l),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];ga.setFromBufferAttribute(d),this.morphTargetsRelative?(mn.addVectors(ei.min,ga.min),ei.expandByPoint(mn),mn.addVectors(ei.max,ga.max),ei.expandByPoint(mn)):(ei.expandByPoint(ga.min),ei.expandByPoint(ga.max))}ei.getCenter(i);let o=0;for(let l=0,c=e.count;l<c;l++)mn.fromBufferAttribute(e,l),o=Math.max(o,i.distanceToSquared(mn));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,m=d.count;p<m;p++)mn.fromBufferAttribute(d,p),h&&(oo.fromBufferAttribute(e,p),mn.add(oo)),o=Math.max(o,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),d=[],h=[];for(let F=0;F<i.count;F++)d[F]=new B,h[F]=new B;const p=new B,m=new B,v=new B,_=new He,M=new He,E=new He,T=new B,x=new B;function g(F,P,R){p.fromBufferAttribute(i,F),m.fromBufferAttribute(i,P),v.fromBufferAttribute(i,R),_.fromBufferAttribute(l,F),M.fromBufferAttribute(l,P),E.fromBufferAttribute(l,R),m.sub(p),v.sub(p),M.sub(_),E.sub(_);const H=1/(M.x*E.y-E.x*M.y);isFinite(H)&&(T.copy(m).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(H),x.copy(v).multiplyScalar(M.x).addScaledVector(m,-E.x).multiplyScalar(H),d[F].add(T),d[P].add(T),d[R].add(T),h[F].add(x),h[P].add(x),h[R].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,P=b.length;F<P;++F){const R=b[F],H=R.start,J=R.count;for(let $=H,ue=H+J;$<ue;$+=3)g(e.getX($+0),e.getX($+1),e.getX($+2))}const A=new B,w=new B,U=new B,I=new B;function O(F){U.fromBufferAttribute(o,F),I.copy(U);const P=d[F];A.copy(P),A.sub(U.multiplyScalar(U.dot(P))).normalize(),w.crossVectors(I,P);const H=w.dot(h[F])<0?-1:1;c.setXYZW(F,A.x,A.y,A.z,H)}for(let F=0,P=b.length;F<P;++F){const R=b[F],H=R.start,J=R.count;for(let $=H,ue=H+J;$<ue;$+=3)O(e.getX($+0)),O(e.getX($+1)),O(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ii(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let _=0,M=i.count;_<M;_++)i.setXYZ(_,0,0,0);const o=new B,l=new B,c=new B,d=new B,h=new B,p=new B,m=new B,v=new B;if(e)for(let _=0,M=e.count;_<M;_+=3){const E=e.getX(_+0),T=e.getX(_+1),x=e.getX(_+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),c.fromBufferAttribute(t,x),m.subVectors(c,l),v.subVectors(o,l),m.cross(v),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,T),p.fromBufferAttribute(i,x),d.add(m),h.add(m),p.add(m),i.setXYZ(E,d.x,d.y,d.z),i.setXYZ(T,h.x,h.y,h.z),i.setXYZ(x,p.x,p.y,p.z)}else for(let _=0,M=t.count;_<M;_+=3)o.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),m.subVectors(c,l),v.subVectors(o,l),m.cross(v),i.setXYZ(_+0,m.x,m.y,m.z),i.setXYZ(_+1,m.x,m.y,m.z),i.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(d,h){const p=d.array,m=d.itemSize,v=d.normalized,_=new p.constructor(h.length*m);let M=0,E=0;for(let T=0,x=h.length;T<x;T++){d.isInterleavedBufferAttribute?M=h[T]*d.data.stride+d.offset:M=h[T]*m;for(let g=0;g<m;g++)_[E++]=p[M++]}return new ii(_,m,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,i=this.index.array,o=this.attributes;for(const d in o){const h=o[d],p=e(h,i);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let m=0,v=p.length;m<v;m++){const _=p[m],M=e(_,i);h.push(M)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,h=c.length;d<h;d++){const p=c[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const h in i){const p=i[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],m=[];for(let v=0,_=p.length;v<_;v++){const M=p[v];m.push(M.toJSON(e.data))}m.length>0&&(o[h]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const o=e.attributes;for(const p in o){const m=o[p];this.setAttribute(p,m.clone(t))}const l=e.morphAttributes;for(const p in l){const m=[],v=l[p];for(let _=0,M=v.length;_<M;_++)m.push(v[_].clone(t));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,m=c.length;p<m;p++){const v=c[p];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vg=new It,cs=new Ba,ic=new Ts,Gg=new B,rc=new B,sc=new B,oc=new B,th=new B,ac=new B,jg=new B,lc=new B;class ht extends en{constructor(e=new tn,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,l=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){ac.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const m=d[h],v=l[h];m!==0&&(th.fromBufferAttribute(v,e),c?ac.addScaledVector(th,m):ac.addScaledVector(th.sub(t),m))}t.add(ac)}return t}raycast(e,t){const i=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(l),cs.copy(e.ray).recast(e.near),!(ic.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ic,Gg)===null||cs.origin.distanceToSquared(Gg)>(e.far-e.near)**2))&&(Vg.copy(l).invert(),cs.copy(e.ray).applyMatrix4(Vg),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,i){let o;const l=this.geometry,c=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,m=l.attributes.uv1,v=l.attributes.normal,_=l.groups,M=l.drawRange;if(d!==null)if(Array.isArray(c))for(let E=0,T=_.length;E<T;E++){const x=_[E],g=c[x.materialIndex],b=Math.max(x.start,M.start),A=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let w=b,U=A;w<U;w+=3){const I=d.getX(w),O=d.getX(w+1),F=d.getX(w+2);o=cc(this,g,e,i,p,m,v,I,O,F),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let x=E,g=T;x<g;x+=3){const b=d.getX(x),A=d.getX(x+1),w=d.getX(x+2);o=cc(this,c,e,i,p,m,v,b,A,w),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let E=0,T=_.length;E<T;E++){const x=_[E],g=c[x.materialIndex],b=Math.max(x.start,M.start),A=Math.min(h.count,Math.min(x.start+x.count,M.start+M.count));for(let w=b,U=A;w<U;w+=3){const I=w,O=w+1,F=w+2;o=cc(this,g,e,i,p,m,v,I,O,F),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let x=E,g=T;x<g;x+=3){const b=x,A=x+1,w=x+2;o=cc(this,c,e,i,p,m,v,b,A,w),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function _1(s,e,t,i,o,l,c,d){let h;if(e.side===Yn?h=i.intersectTriangle(c,l,o,!0,d):h=i.intersectTriangle(o,l,c,e.side===Wr,d),h===null)return null;lc.copy(d),lc.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(lc);return p<t.near||p>t.far?null:{distance:p,point:lc.clone(),object:s}}function cc(s,e,t,i,o,l,c,d,h,p){s.getVertexPosition(d,rc),s.getVertexPosition(h,sc),s.getVertexPosition(p,oc);const m=_1(s,e,t,i,rc,sc,oc,jg);if(m){const v=new B;fi.getBarycoord(jg,rc,sc,oc,v),o&&(m.uv=fi.getInterpolatedAttribute(o,d,h,p,v,new He)),l&&(m.uv1=fi.getInterpolatedAttribute(l,d,h,p,v,new He)),c&&(m.normal=fi.getInterpolatedAttribute(c,d,h,p,v,new B),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));const _={a:d,b:h,c:p,normal:new B,materialIndex:0};fi.getNormal(rc,sc,oc,_.normal),m.face=_,m.barycoord=v}return m}class Xn extends tn{constructor(e=1,t=1,i=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:l,depthSegments:c};const d=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const h=[],p=[],m=[],v=[];let _=0,M=0;E("z","y","x",-1,-1,i,t,e,c,l,0),E("z","y","x",1,-1,i,t,-e,c,l,1),E("x","z","y",1,1,e,i,t,o,c,2),E("x","z","y",1,-1,e,i,-t,o,c,3),E("x","y","z",1,-1,e,t,i,o,l,4),E("x","y","z",-1,-1,e,t,-i,o,l,5),this.setIndex(h),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(v,2));function E(T,x,g,b,A,w,U,I,O,F,P){const R=w/O,H=U/F,J=w/2,$=U/2,ue=I/2,pe=O+1,ae=F+1;let fe=0,V=0;const se=new B;for(let re=0;re<ae;re++){const z=re*H-$;for(let ie=0;ie<pe;ie++){const Oe=ie*R-J;se[T]=Oe*b,se[x]=z*A,se[g]=ue,p.push(se.x,se.y,se.z),se[T]=0,se[x]=0,se[g]=I>0?1:-1,m.push(se.x,se.y,se.z),v.push(ie/O),v.push(1-re/F),fe+=1}}for(let re=0;re<F;re++)for(let z=0;z<O;z++){const ie=_+z+pe*re,Oe=_+z+pe*(re+1),te=_+(z+1)+pe*(re+1),me=_+(z+1)+pe*re;h.push(ie,Oe,me),h.push(Oe,te,me),V+=6}d.addGroup(M,V,P),M+=V,_+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Lo(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const o=s[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function Un(s){const e={};for(let t=0;t<s.length;t++){const i=Lo(s[t]);for(const o in i)e[o]=i[o]}return e}function y1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bv(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const M1={clone:Lo,merge:Un};var S1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cr extends Xr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S1,this.fragmentShader=E1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=y1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Av extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kr=new B,Wg=new He,Xg=new He;class ti extends Av{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cf*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Wg,Xg),t.subVectors(Xg,Wg)}setViewOffset(e,t,i,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Dc*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,p=c.fullHeight;l+=c.offsetX*o/h,t-=c.offsetY*i/p,o*=c.width/h,i*=c.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ao=-90,lo=1;class w1 extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ti(ao,lo,e,t);o.layers=this.layers,this.add(o);const l=new ti(ao,lo,e,t);l.layers=this.layers,this.add(l);const c=new ti(ao,lo,e,t);c.layers=this.layers,this.add(c);const d=new ti(ao,lo,e,t);d.layers=this.layers,this.add(d);const h=new ti(ao,lo,e,t);h.layers=this.layers,this.add(h);const p=new ti(ao,lo,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,l,c,d,h]=t;for(const p of t)this.remove(p);if(e===sr)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===kc)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,h,p,m]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,l),e.setRenderTarget(i,1,o),e.render(t,c),e.setRenderTarget(i,2,o),e.render(t,d),e.setRenderTarget(i,3,o),e.render(t,h),e.setRenderTarget(i,4,o),e.render(t,p),i.texture.generateMipmaps=T,e.setRenderTarget(i,5,o),e.render(t,m),e.setRenderTarget(v,_,M),e.xr.enabled=E,i.texture.needsPMREMUpdate=!0}}class Cv extends Rn{constructor(e,t,i,o,l,c,d,h,p,m){e=e!==void 0?e:[],t=t!==void 0?t:Ao,super(e,t,i,o,l,c,d,h,p,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class T1 extends ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new Cv(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Xn(5,5,5),l=new cr({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Gr});l.uniforms.tEquirect.value=t;const c=new ht(o,l),d=t.minFilter;return t.minFilter===vs&&(t.minFilter=Fi),new w1(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,i,o){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,o);e.setRenderTarget(l)}}const nh=new B,b1=new B,A1=new _t;class zr{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=nh.subVectors(i,t).cross(b1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(nh),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(i,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||A1.getNormalMatrix(e),o=this.coplanarPoint(nh).applyMatrix4(e),l=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new Ts,uc=new B;class Df{constructor(e=new zr,t=new zr,i=new zr,o=new zr,l=new zr,c=new zr){this.planes=[e,t,i,o,l,c]}set(e,t,i,o,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(i),d[3].copy(o),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=sr){const i=this.planes,o=e.elements,l=o[0],c=o[1],d=o[2],h=o[3],p=o[4],m=o[5],v=o[6],_=o[7],M=o[8],E=o[9],T=o[10],x=o[11],g=o[12],b=o[13],A=o[14],w=o[15];if(i[0].setComponents(h-l,_-p,x-M,w-g).normalize(),i[1].setComponents(h+l,_+p,x+M,w+g).normalize(),i[2].setComponents(h+c,_+m,x+E,w+b).normalize(),i[3].setComponents(h-c,_-m,x-E,w-b).normalize(),i[4].setComponents(h-d,_-v,x-T,w-A).normalize(),t===sr)i[5].setComponents(h+d,_+v,x+T,w+A).normalize();else if(t===kc)i[5].setComponents(d,v,T,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(uc.x=o.normal.x>0?e.max.x:e.min.x,uc.y=o.normal.y>0?e.max.y:e.min.y,uc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rv(){let s=null,e=!1,t=null,i=null;function o(l,c){t(l,c),i=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function C1(s){const e=new WeakMap;function t(d,h){const p=d.array,m=d.usage,v=p.byteLength,_=s.createBuffer();s.bindBuffer(h,_),s.bufferData(h,p,m),d.onUploadCallback();let M;if(p instanceof Float32Array)M=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=s.SHORT;else if(p instanceof Uint32Array)M=s.UNSIGNED_INT;else if(p instanceof Int32Array)M=s.INT;else if(p instanceof Int8Array)M=s.BYTE;else if(p instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:v}}function i(d,h,p){const m=h.array,v=h.updateRanges;if(s.bindBuffer(p,d),v.length===0)s.bufferSubData(p,0,m);else{v.sort((M,E)=>M.start-E.start);let _=0;for(let M=1;M<v.length;M++){const E=v[_],T=v[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,v[_]=T)}v.length=_+1;for(let M=0,E=v.length;M<E;M++){const T=v[M];s.bufferSubData(p,T.start*m.BYTES_PER_ELEMENT,m,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function c(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,h));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,d,h),p.version=d.version}}return{get:o,remove:l,update:c}}class No extends tn{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const l=e/2,c=t/2,d=Math.floor(i),h=Math.floor(o),p=d+1,m=h+1,v=e/d,_=t/h,M=[],E=[],T=[],x=[];for(let g=0;g<m;g++){const b=g*_-c;for(let A=0;A<p;A++){const w=A*v-l;E.push(w,-b,0),T.push(0,0,1),x.push(A/d),x.push(1-g/h)}}for(let g=0;g<h;g++)for(let b=0;b<d;b++){const A=b+p*g,w=b+p*(g+1),U=b+1+p*(g+1),I=b+1+p*g;M.push(A,w,I),M.push(w,U,I)}this.setIndex(M),this.setAttribute("position",new bt(E,3)),this.setAttribute("normal",new bt(T,3)),this.setAttribute("uv",new bt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.width,e.height,e.widthSegments,e.heightSegments)}}var R1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F1=`#ifdef USE_BATCHING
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
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V1=`#ifdef USE_IRIDESCENCE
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
#endif`,G1=`#ifdef USE_BUMPMAP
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J1=`#define PI 3.141592653589793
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
} // validated`,Q1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eM=`vec3 transformedNormal = objectNormal;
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
#endif`,tM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sM="gl_FragColor = linearToOutputTexel( gl_FragColor );",oM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aM=`#ifdef USE_ENVMAP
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
#endif`,lM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gM=`#ifdef USE_GRADIENTMAP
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
}`,vM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yM=`uniform bool receiveShadow;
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
#endif`,MM=`#ifdef USE_ENVMAP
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
#endif`,SM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bM=`PhysicalMaterial material;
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
#endif`,AM=`struct PhysicalMaterial {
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
}`,CM=`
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
#endif`,RM=`#if defined( RE_IndirectDiffuse )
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
#endif`,PM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kM=`#if defined( USE_POINTS_UV )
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
#endif`,zM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,VM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jM=`#ifdef USE_MORPHTARGETS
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
#endif`,WM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$M=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,KM=`#ifdef USE_NORMALMAP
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
#endif`,JM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fS=`float getShadowMask() {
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
}`,pS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,xS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SS=`#ifdef USE_TRANSMISSION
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
#endif`,ES=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RS=`uniform sampler2D t2D;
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`#include <common>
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
}`,US=`#if DEPTH_PACKING == 3200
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
}`,OS=`#define DISTANCE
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
}`,FS=`#define DISTANCE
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
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`uniform float scale;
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
}`,HS=`uniform vec3 diffuse;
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
}`,VS=`#include <common>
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
}`,GS=`uniform vec3 diffuse;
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
}`,jS=`#define LAMBERT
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
}`,WS=`#define LAMBERT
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
}`,XS=`#define MATCAP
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
}`,$S=`#define MATCAP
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
}`,YS=`#define NORMAL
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
}`,qS=`#define NORMAL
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
}`,ZS=`#define PHONG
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
}`,KS=`#define PHONG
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
}`,JS=`#define STANDARD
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
}`,QS=`#define STANDARD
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
}`,eE=`#define TOON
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
}`,tE=`#define TOON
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
}`,nE=`uniform float size;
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
}`,iE=`uniform vec3 diffuse;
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
}`,rE=`#include <common>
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
}`,sE=`uniform vec3 color;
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
}`,oE=`uniform float rotation;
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
}`,aE=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:R1,alphahash_pars_fragment:P1,alphamap_fragment:L1,alphamap_pars_fragment:N1,alphatest_fragment:D1,alphatest_pars_fragment:I1,aomap_fragment:U1,aomap_pars_fragment:O1,batching_pars_vertex:F1,batching_vertex:k1,begin_vertex:z1,beginnormal_vertex:B1,bsdfs:H1,iridescence_fragment:V1,bumpmap_pars_fragment:G1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:W1,clipping_planes_pars_vertex:X1,clipping_planes_vertex:$1,color_fragment:Y1,color_pars_fragment:q1,color_pars_vertex:Z1,color_vertex:K1,common:J1,cube_uv_reflection_fragment:Q1,defaultnormal_vertex:eM,displacementmap_pars_vertex:tM,displacementmap_vertex:nM,emissivemap_fragment:iM,emissivemap_pars_fragment:rM,colorspace_fragment:sM,colorspace_pars_fragment:oM,envmap_fragment:aM,envmap_common_pars_fragment:lM,envmap_pars_fragment:cM,envmap_pars_vertex:uM,envmap_physical_pars_fragment:MM,envmap_vertex:dM,fog_vertex:hM,fog_pars_vertex:fM,fog_fragment:pM,fog_pars_fragment:mM,gradientmap_pars_fragment:gM,lightmap_pars_fragment:vM,lights_lambert_fragment:xM,lights_lambert_pars_fragment:_M,lights_pars_begin:yM,lights_toon_fragment:SM,lights_toon_pars_fragment:EM,lights_phong_fragment:wM,lights_phong_pars_fragment:TM,lights_physical_fragment:bM,lights_physical_pars_fragment:AM,lights_fragment_begin:CM,lights_fragment_maps:RM,lights_fragment_end:PM,logdepthbuf_fragment:LM,logdepthbuf_pars_fragment:NM,logdepthbuf_pars_vertex:DM,logdepthbuf_vertex:IM,map_fragment:UM,map_pars_fragment:OM,map_particle_fragment:FM,map_particle_pars_fragment:kM,metalnessmap_fragment:zM,metalnessmap_pars_fragment:BM,morphinstance_vertex:HM,morphcolor_vertex:VM,morphnormal_vertex:GM,morphtarget_pars_vertex:jM,morphtarget_vertex:WM,normal_fragment_begin:XM,normal_fragment_maps:$M,normal_pars_fragment:YM,normal_pars_vertex:qM,normal_vertex:ZM,normalmap_pars_fragment:KM,clearcoat_normal_fragment_begin:JM,clearcoat_normal_fragment_maps:QM,clearcoat_pars_fragment:eS,iridescence_pars_fragment:tS,opaque_fragment:nS,packing:iS,premultiplied_alpha_fragment:rS,project_vertex:sS,dithering_fragment:oS,dithering_pars_fragment:aS,roughnessmap_fragment:lS,roughnessmap_pars_fragment:cS,shadowmap_pars_fragment:uS,shadowmap_pars_vertex:dS,shadowmap_vertex:hS,shadowmask_pars_fragment:fS,skinbase_vertex:pS,skinning_pars_vertex:mS,skinning_vertex:gS,skinnormal_vertex:vS,specularmap_fragment:xS,specularmap_pars_fragment:_S,tonemapping_fragment:yS,tonemapping_pars_fragment:MS,transmission_fragment:SS,transmission_pars_fragment:ES,uv_pars_fragment:wS,uv_pars_vertex:TS,uv_vertex:bS,worldpos_vertex:AS,background_vert:CS,background_frag:RS,backgroundCube_vert:PS,backgroundCube_frag:LS,cube_vert:NS,cube_frag:DS,depth_vert:IS,depth_frag:US,distanceRGBA_vert:OS,distanceRGBA_frag:FS,equirect_vert:kS,equirect_frag:zS,linedashed_vert:BS,linedashed_frag:HS,meshbasic_vert:VS,meshbasic_frag:GS,meshlambert_vert:jS,meshlambert_frag:WS,meshmatcap_vert:XS,meshmatcap_frag:$S,meshnormal_vert:YS,meshnormal_frag:qS,meshphong_vert:ZS,meshphong_frag:KS,meshphysical_vert:JS,meshphysical_frag:QS,meshtoon_vert:eE,meshtoon_frag:tE,points_vert:nE,points_frag:iE,shadow_vert:rE,shadow_frag:sE,sprite_vert:oE,sprite_frag:aE},Xe={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Ii={basic:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new vt(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Un([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Un([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new vt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Un([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Un([Xe.points,Xe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Un([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Un([Xe.common,Xe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Un([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Un([Xe.sprite,Xe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:Un([Xe.common,Xe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:Un([Xe.lights,Xe.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ii.physical={uniforms:Un([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const dc={r:0,b:0,g:0},ds=new zi,lE=new It;function cE(s,e,t,i,o,l,c){const d=new vt(0);let h=l===!0?0:1,p,m,v=null,_=0,M=null;function E(b){let A=b.isScene===!0?b.background:null;return A&&A.isTexture&&(A=(b.backgroundBlurriness>0?t:e).get(A)),A}function T(b){let A=!1;const w=E(b);w===null?g(d,h):w&&w.isColor&&(g(w,1),A=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,c):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,A){const w=E(A);w&&(w.isCubeTexture||w.mapping===Xc)?(m===void 0&&(m=new ht(new Xn(1,1,1),new cr({name:"BackgroundCubeMaterial",uniforms:Lo(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(U,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),ds.copy(A.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(lE.makeRotationFromEuler(ds)),m.material.toneMapped=Ct.getTransfer(w.colorSpace)!==kt,(v!==w||_!==w.version||M!==s.toneMapping)&&(m.material.needsUpdate=!0,v=w,_=w.version,M=s.toneMapping),m.layers.enableAll(),b.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(p===void 0&&(p=new ht(new No(2,2),new cr({name:"BackgroundMaterial",uniforms:Lo(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=w,p.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,p.material.toneMapped=Ct.getTransfer(w.colorSpace)!==kt,w.matrixAutoUpdate===!0&&w.updateMatrix(),p.material.uniforms.uvTransform.value.copy(w.matrix),(v!==w||_!==w.version||M!==s.toneMapping)&&(p.material.needsUpdate=!0,v=w,_=w.version,M=s.toneMapping),p.layers.enableAll(),b.unshift(p,p.geometry,p.material,0,0,null))}function g(b,A){b.getRGB(dc,bv(s)),i.buffers.color.setClear(dc.r,dc.g,dc.b,A,c)}return{getClearColor:function(){return d},setClearColor:function(b,A=1){d.set(b),h=A,g(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,g(d,h)},render:T,addToRenderList:x}}function uE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},o=_(null);let l=o,c=!1;function d(R,H,J,$,ue){let pe=!1;const ae=v($,J,H);l!==ae&&(l=ae,p(l.object)),pe=M(R,$,J,ue),pe&&E(R,$,J,ue),ue!==null&&e.update(ue,s.ELEMENT_ARRAY_BUFFER),(pe||c)&&(c=!1,w(R,H,J,$),ue!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function h(){return s.createVertexArray()}function p(R){return s.bindVertexArray(R)}function m(R){return s.deleteVertexArray(R)}function v(R,H,J){const $=J.wireframe===!0;let ue=i[R.id];ue===void 0&&(ue={},i[R.id]=ue);let pe=ue[H.id];pe===void 0&&(pe={},ue[H.id]=pe);let ae=pe[$];return ae===void 0&&(ae=_(h()),pe[$]=ae),ae}function _(R){const H=[],J=[],$=[];for(let ue=0;ue<t;ue++)H[ue]=0,J[ue]=0,$[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:J,attributeDivisors:$,object:R,attributes:{},index:null}}function M(R,H,J,$){const ue=l.attributes,pe=H.attributes;let ae=0;const fe=J.getAttributes();for(const V in fe)if(fe[V].location>=0){const re=ue[V];let z=pe[V];if(z===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),re===void 0||re.attribute!==z||z&&re.data!==z.data)return!0;ae++}return l.attributesNum!==ae||l.index!==$}function E(R,H,J,$){const ue={},pe=H.attributes;let ae=0;const fe=J.getAttributes();for(const V in fe)if(fe[V].location>=0){let re=pe[V];re===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(re=R.instanceColor));const z={};z.attribute=re,re&&re.data&&(z.data=re.data),ue[V]=z,ae++}l.attributes=ue,l.attributesNum=ae,l.index=$}function T(){const R=l.newAttributes;for(let H=0,J=R.length;H<J;H++)R[H]=0}function x(R){g(R,0)}function g(R,H){const J=l.newAttributes,$=l.enabledAttributes,ue=l.attributeDivisors;J[R]=1,$[R]===0&&(s.enableVertexAttribArray(R),$[R]=1),ue[R]!==H&&(s.vertexAttribDivisor(R,H),ue[R]=H)}function b(){const R=l.newAttributes,H=l.enabledAttributes;for(let J=0,$=H.length;J<$;J++)H[J]!==R[J]&&(s.disableVertexAttribArray(J),H[J]=0)}function A(R,H,J,$,ue,pe,ae){ae===!0?s.vertexAttribIPointer(R,H,J,ue,pe):s.vertexAttribPointer(R,H,J,$,ue,pe)}function w(R,H,J,$){T();const ue=$.attributes,pe=J.getAttributes(),ae=H.defaultAttributeValues;for(const fe in pe){const V=pe[fe];if(V.location>=0){let se=ue[fe];if(se===void 0&&(fe==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),fe==="instanceColor"&&R.instanceColor&&(se=R.instanceColor)),se!==void 0){const re=se.normalized,z=se.itemSize,ie=e.get(se);if(ie===void 0)continue;const Oe=ie.buffer,te=ie.type,me=ie.bytesPerElement,ge=te===s.INT||te===s.UNSIGNED_INT||se.gpuType===Tf;if(se.isInterleavedBufferAttribute){const _e=se.data,Ae=_e.stride,Ve=se.offset;if(_e.isInstancedInterleavedBuffer){for(let it=0;it<V.locationSize;it++)g(V.location+it,_e.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let it=0;it<V.locationSize;it++)x(V.location+it);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let it=0;it<V.locationSize;it++)A(V.location+it,z/V.locationSize,te,re,Ae*me,(Ve+z/V.locationSize*it)*me,ge)}else{if(se.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)g(V.location+_e,se.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let _e=0;_e<V.locationSize;_e++)x(V.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let _e=0;_e<V.locationSize;_e++)A(V.location+_e,z/V.locationSize,te,re,z*me,z/V.locationSize*_e*me,ge)}}else if(ae!==void 0){const re=ae[fe];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(V.location,re);break;case 3:s.vertexAttrib3fv(V.location,re);break;case 4:s.vertexAttrib4fv(V.location,re);break;default:s.vertexAttrib1fv(V.location,re)}}}}b()}function U(){F();for(const R in i){const H=i[R];for(const J in H){const $=H[J];for(const ue in $)m($[ue].object),delete $[ue];delete H[J]}delete i[R]}}function I(R){if(i[R.id]===void 0)return;const H=i[R.id];for(const J in H){const $=H[J];for(const ue in $)m($[ue].object),delete $[ue];delete H[J]}delete i[R.id]}function O(R){for(const H in i){const J=i[H];if(J[R.id]===void 0)continue;const $=J[R.id];for(const ue in $)m($[ue].object),delete $[ue];delete J[R.id]}}function F(){P(),c=!0,l!==o&&(l=o,p(l.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:F,resetDefaultState:P,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:T,enableAttribute:x,disableUnusedAttributes:b}}function dE(s,e,t){let i;function o(p){i=p}function l(p,m){s.drawArrays(i,p,m),t.update(m,i,1)}function c(p,m,v){v!==0&&(s.drawArraysInstanced(i,p,m,v),t.update(m,i,v))}function d(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,m,0,v);let M=0;for(let E=0;E<v;E++)M+=m[E];t.update(M,i,1)}function h(p,m,v,_){if(v===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<p.length;E++)c(p[E],m[E],_[E]);else{M.multiDrawArraysInstancedWEBGL(i,p,0,m,0,_,0,v);let E=0;for(let T=0;T<v;T++)E+=m[T]*_[T];t.update(E,i,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function hE(s,e,t,i){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(O){return!(O!==Ai&&i.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const F=O===za&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==lr&&i.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ki&&!F)}function h(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const m=h(p);m!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",m,"instead."),p=m);const v=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=E>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:w,vertexTextures:U,maxSamples:I}}function fE(s){const e=this;let t=null,i=0,o=!1,l=!1;const c=new zr,d=new _t,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const M=v.length!==0||_||i!==0||o;return o=_,i=v.length,M},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,_){t=m(v,_,0)},this.setState=function(v,_,M){const E=v.clippingPlanes,T=v.clipIntersection,x=v.clipShadows,g=s.get(v);if(!o||E===null||E.length===0||l&&!x)l?m(null):p();else{const b=l?0:i,A=b*4;let w=g.clippingState||null;h.value=w,w=m(E,_,A,M);for(let U=0;U!==A;++U)w[U]=t[U];g.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function m(v,_,M,E){const T=v!==null?v.length:0;let x=null;if(T!==0){if(x=h.value,E!==!0||x===null){const g=M+T*4,b=_.matrixWorldInverse;d.getNormalMatrix(b),(x===null||x.length<g)&&(x=new Float32Array(g));for(let A=0,w=M;A!==T;++A,w+=4)c.copy(v[A]).applyMatrix4(b,d),c.normal.toArray(x,w),x[w+3]=c.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}function pE(s){let e=new WeakMap;function t(c,d){return d===Lh?c.mapping=Ao:d===Nh&&(c.mapping=Co),c}function i(c){if(c&&c.isTexture){const d=c.mapping;if(d===Lh||d===Nh)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const p=new T1(h.height);return p.fromEquirectangularTexture(s,c),e.set(c,p),c.addEventListener("dispose",o),t(p.texture,c.mapping)}else return null}}return c}function o(c){const d=c.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:i,dispose:l}}class Pv extends Av{constructor(e=-1,t=1,i=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=i-e,c=i+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,d-=m*this.view.offsetY,h=d-m*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const vo=4,$g=[.125,.215,.35,.446,.526,.582],ms=20,ih=new Pv,Yg=new vt;let rh=null,sh=0,oh=0,ah=!1;const fs=(1+Math.sqrt(5))/2,co=1/fs,qg=[new B(-fs,co,0),new B(fs,co,0),new B(-co,0,fs),new B(co,0,fs),new B(0,fs,-co),new B(0,fs,co),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Zg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100){rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rh,sh,oh),this._renderer.xr.enabled=ah,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ao||e.mapping===Co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:za,format:Ai,colorSpace:Do,depthBuffer:!1},o=Kg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kg(e,t,i);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mE(l)),this._blurMaterial=gE(l,e,t)}return o}_compileMaterial(e){const t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,ih)}_sceneToCubeUV(e,t,i,o){const d=new ti(90,1,t,i),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,_=m.toneMapping;m.getClearColor(Yg),m.toneMapping=jr,m.autoClear=!1;const M=new Ut({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),E=new ht(new Xn,M);let T=!1;const x=e.background;x?x.isColor&&(M.color.copy(x),e.background=null,T=!0):(M.color.copy(Yg),T=!0);for(let g=0;g<6;g++){const b=g%3;b===0?(d.up.set(0,h[g],0),d.lookAt(p[g],0,0)):b===1?(d.up.set(0,0,h[g]),d.lookAt(0,p[g],0)):(d.up.set(0,h[g],0),d.lookAt(0,0,p[g]));const A=this._cubeSize;hc(o,b*A,g>2?A:0,A,A),m.setRenderTarget(o),T&&m.render(E,d),m.render(e,d)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=_,m.autoClear=v,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===Ao||e.mapping===Co;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jg());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new ht(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;hc(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(c,ih)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=qg[(o-l-1)%qg.length];this._blur(e,l-1,l,c,d)}t.autoClear=i}_blur(e,t,i,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,o,"latitudinal",l),this._halfBlur(c,e,i,i,o,"longitudinal",l)}_halfBlur(e,t,i,o,l,c,d){const h=this._renderer,p=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,v=new ht(this._lodPlanes[o],p),_=p.uniforms,M=this._sizeLods[i]-1,E=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*ms-1),T=l/E,x=isFinite(l)?1+Math.floor(m*T):ms;x>ms&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ms}`);const g=[];let b=0;for(let O=0;O<ms;++O){const F=O/T,P=Math.exp(-F*F/2);g.push(P),O===0?b+=P:O<x&&(b+=2*P)}for(let O=0;O<g.length;O++)g[O]=g[O]/b;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=g,_.latitudinal.value=c==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:A}=this;_.dTheta.value=E,_.mipInt.value=A-i;const w=this._sizeLods[o],U=3*w*(o>A-vo?o-A+vo:0),I=4*(this._cubeSize-w);hc(t,U,I,3*w,2*w),h.setRenderTarget(t),h.render(v,ih)}}function mE(s){const e=[],t=[],i=[];let o=s;const l=s-vo+1+$g.length;for(let c=0;c<l;c++){const d=Math.pow(2,o);t.push(d);let h=1/d;c>s-vo?h=$g[c-s+vo-1]:c===0&&(h=0),i.push(h);const p=1/(d-2),m=-p,v=1+p,_=[m,m,v,m,v,v,m,m,v,v,m,v],M=6,E=6,T=3,x=2,g=1,b=new Float32Array(T*E*M),A=new Float32Array(x*E*M),w=new Float32Array(g*E*M);for(let I=0;I<M;I++){const O=I%3*2/3-1,F=I>2?0:-1,P=[O,F,0,O+2/3,F,0,O+2/3,F+1,0,O,F,0,O+2/3,F+1,0,O,F+1,0];b.set(P,T*E*I),A.set(_,x*E*I);const R=[I,I,I,I,I,I];w.set(R,g*E*I)}const U=new tn;U.setAttribute("position",new ii(b,T)),U.setAttribute("uv",new ii(A,x)),U.setAttribute("faceIndex",new ii(w,g)),e.push(U),o>vo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Kg(s,e,t){const i=new ys(s,e,t);return i.texture.mapping=Xc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hc(s,e,t,i,o){s.viewport.set(e,t,i,o),s.scissor.set(e,t,i,o)}function gE(s,e,t){const i=new Float32Array(ms),o=new B(0,1,0);return new cr({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:If(),fragmentShader:`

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
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function Jg(){return new cr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:If(),fragmentShader:`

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
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function Qg(){return new cr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function If(){return`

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
	`}function vE(s){let e=new WeakMap,t=null;function i(d){if(d&&d.isTexture){const h=d.mapping,p=h===Lh||h===Nh,m=h===Ao||h===Co;if(p||m){let v=e.get(d);const _=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return t===null&&(t=new Zg(s)),v=p?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const M=d.image;return p&&M&&M.height>0||m&&M&&o(M)?(t===null&&(t=new Zg(s)),v=p?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function o(d){let h=0;const p=6;for(let m=0;m<p;m++)d[m]!==void 0&&h++;return h===p}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function xE(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&ba("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function _E(s,e,t,i){const o={},l=new WeakMap;function c(v){const _=v.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);for(const E in _.morphAttributes){const T=_.morphAttributes[E];for(let x=0,g=T.length;x<g;x++)e.remove(T[x])}_.removeEventListener("dispose",c),delete o[_.id];const M=l.get(_);M&&(e.remove(M),l.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function d(v,_){return o[_.id]===!0||(_.addEventListener("dispose",c),o[_.id]=!0,t.memory.geometries++),_}function h(v){const _=v.attributes;for(const E in _)e.update(_[E],s.ARRAY_BUFFER);const M=v.morphAttributes;for(const E in M){const T=M[E];for(let x=0,g=T.length;x<g;x++)e.update(T[x],s.ARRAY_BUFFER)}}function p(v){const _=[],M=v.index,E=v.attributes.position;let T=0;if(M!==null){const b=M.array;T=M.version;for(let A=0,w=b.length;A<w;A+=3){const U=b[A+0],I=b[A+1],O=b[A+2];_.push(U,I,I,O,O,U)}}else if(E!==void 0){const b=E.array;T=E.version;for(let A=0,w=b.length/3-1;A<w;A+=3){const U=A+0,I=A+1,O=A+2;_.push(U,I,I,O,O,U)}}else return;const x=new(yv(_)?Tv:wv)(_,1);x.version=T;const g=l.get(v);g&&e.remove(g),l.set(v,x)}function m(v){const _=l.get(v);if(_){const M=v.index;M!==null&&_.version<M.version&&p(v)}else p(v);return l.get(v)}return{get:d,update:h,getWireframeAttribute:m}}function yE(s,e,t){let i;function o(_){i=_}let l,c;function d(_){l=_.type,c=_.bytesPerElement}function h(_,M){s.drawElements(i,M,l,_*c),t.update(M,i,1)}function p(_,M,E){E!==0&&(s.drawElementsInstanced(i,M,l,_*c,E),t.update(M,i,E))}function m(_,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,M,0,l,_,0,E);let x=0;for(let g=0;g<E;g++)x+=M[g];t.update(x,i,1)}function v(_,M,E,T){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<_.length;g++)p(_[g]/c,M[g],T[g]);else{x.multiDrawElementsInstancedWEBGL(i,M,0,l,_,0,T,0,E);let g=0;for(let b=0;b<E;b++)g+=M[b]*T[b];t.update(g,i,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=m,this.renderMultiDrawInstances=v}function ME(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function SE(s,e,t){const i=new WeakMap,o=new Ht;function l(c,d,h){const p=c.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=m!==void 0?m.length:0;let _=i.get(d);if(_===void 0||_.count!==v){let R=function(){F.dispose(),i.delete(d),d.removeEventListener("dispose",R)};var M=R;_!==void 0&&_.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],b=d.morphAttributes.normal||[],A=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),T===!0&&(w=2),x===!0&&(w=3);let U=d.attributes.position.count*w,I=1;U>e.maxTextureSize&&(I=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const O=new Float32Array(U*I*4*v),F=new Sv(O,U,I,v);F.type=ki,F.needsUpdate=!0;const P=w*4;for(let H=0;H<v;H++){const J=g[H],$=b[H],ue=A[H],pe=U*I*4*H;for(let ae=0;ae<J.count;ae++){const fe=ae*P;E===!0&&(o.fromBufferAttribute(J,ae),O[pe+fe+0]=o.x,O[pe+fe+1]=o.y,O[pe+fe+2]=o.z,O[pe+fe+3]=0),T===!0&&(o.fromBufferAttribute($,ae),O[pe+fe+4]=o.x,O[pe+fe+5]=o.y,O[pe+fe+6]=o.z,O[pe+fe+7]=0),x===!0&&(o.fromBufferAttribute(ue,ae),O[pe+fe+8]=o.x,O[pe+fe+9]=o.y,O[pe+fe+10]=o.z,O[pe+fe+11]=ue.itemSize===4?o.w:1)}}_={count:v,texture:F,size:new He(U,I)},i.set(d,_),d.addEventListener("dispose",R)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let x=0;x<p.length;x++)E+=p[x];const T=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",T),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function EE(s,e,t,i){let o=new WeakMap;function l(h){const p=i.render.frame,m=h.geometry,v=e.get(h,m);if(o.get(v)!==p&&(e.update(v),o.set(v,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==p&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,p))),h.isSkinnedMesh){const _=h.skeleton;o.get(_)!==p&&(_.update(),o.set(_,p))}return v}function c(){o=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:c}}class Lv extends Rn{constructor(e,t,i,o,l,c,d,h,p,m=So){if(m!==So&&m!==Po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&m===So&&(i=_s),i===void 0&&m===Po&&(i=Ro),super(null,o,l,c,d,h,m,i,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:ni,this.minFilter=h!==void 0?h:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Nv=new Rn,e0=new Lv(1,1),Dv=new Sv,Iv=new c1,Uv=new Cv,t0=[],n0=[],i0=new Float32Array(16),r0=new Float32Array(9),s0=new Float32Array(4);function Io(s,e,t){const i=s[0];if(i<=0||i>0)return s;const o=e*t;let l=t0[o];if(l===void 0&&(l=new Float32Array(o),t0[o]=l),e!==0){i.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Yc(s,e){let t=n0[e];t===void 0&&(t=new Int32Array(e),n0[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function wE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function TE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function bE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function AE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function CE(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,i))return;s0.set(i),s.uniformMatrix2fv(this.addr,!1,s0),dn(t,i)}}function RE(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,i))return;r0.set(i),s.uniformMatrix3fv(this.addr,!1,r0),dn(t,i)}}function PE(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,i))return;i0.set(i),s.uniformMatrix4fv(this.addr,!1,i0),dn(t,i)}}function LE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function NE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function DE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function IE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function UE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function OE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function FE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function kE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function zE(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(e0.compareFunction=_v,l=e0):l=Nv,t.setTexture2D(e||l,o)}function BE(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||Iv,o)}function HE(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||Uv,o)}function VE(s,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||Dv,o)}function GE(s){switch(s){case 5126:return wE;case 35664:return TE;case 35665:return bE;case 35666:return AE;case 35674:return CE;case 35675:return RE;case 35676:return PE;case 5124:case 35670:return LE;case 35667:case 35671:return NE;case 35668:case 35672:return DE;case 35669:case 35673:return IE;case 5125:return UE;case 36294:return OE;case 36295:return FE;case 36296:return kE;case 35678:case 36198:case 36298:case 36306:case 35682:return zE;case 35679:case 36299:case 36307:return BE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return VE}}function jE(s,e){s.uniform1fv(this.addr,e)}function WE(s,e){const t=Io(e,this.size,2);s.uniform2fv(this.addr,t)}function XE(s,e){const t=Io(e,this.size,3);s.uniform3fv(this.addr,t)}function $E(s,e){const t=Io(e,this.size,4);s.uniform4fv(this.addr,t)}function YE(s,e){const t=Io(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function qE(s,e){const t=Io(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ZE(s,e){const t=Io(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function KE(s,e){s.uniform1iv(this.addr,e)}function JE(s,e){s.uniform2iv(this.addr,e)}function QE(s,e){s.uniform3iv(this.addr,e)}function ew(s,e){s.uniform4iv(this.addr,e)}function tw(s,e){s.uniform1uiv(this.addr,e)}function nw(s,e){s.uniform2uiv(this.addr,e)}function iw(s,e){s.uniform3uiv(this.addr,e)}function rw(s,e){s.uniform4uiv(this.addr,e)}function sw(s,e,t){const i=this.cache,o=e.length,l=Yc(t,o);un(i,l)||(s.uniform1iv(this.addr,l),dn(i,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||Nv,l[c])}function ow(s,e,t){const i=this.cache,o=e.length,l=Yc(t,o);un(i,l)||(s.uniform1iv(this.addr,l),dn(i,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||Iv,l[c])}function aw(s,e,t){const i=this.cache,o=e.length,l=Yc(t,o);un(i,l)||(s.uniform1iv(this.addr,l),dn(i,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||Uv,l[c])}function lw(s,e,t){const i=this.cache,o=e.length,l=Yc(t,o);un(i,l)||(s.uniform1iv(this.addr,l),dn(i,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||Dv,l[c])}function cw(s){switch(s){case 5126:return jE;case 35664:return WE;case 35665:return XE;case 35666:return $E;case 35674:return YE;case 35675:return qE;case 35676:return ZE;case 5124:case 35670:return KE;case 35667:case 35671:return JE;case 35668:case 35672:return QE;case 35669:case 35673:return ew;case 5125:return tw;case 36294:return nw;case 36295:return iw;case 36296:return rw;case 35678:case 36198:case 36298:case 36306:case 35682:return sw;case 35679:case 36299:case 36307:return ow;case 35680:case 36300:case 36308:case 36293:return aw;case 36289:case 36303:case 36311:case 36292:return lw}}class uw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=GE(t.type)}}class dw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cw(t.type)}}class hw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const d=o[l];d.setValue(e,t[d.id],i)}}}const lh=/(\w+)(\])?(\[|\.)?/g;function o0(s,e){s.seq.push(e),s.map[e.id]=e}function fw(s,e,t){const i=s.name,o=i.length;for(lh.lastIndex=0;;){const l=lh.exec(i),c=lh.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&c+2===o){o0(t,p===void 0?new uw(d,s,e):new dw(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new hw(d),o0(t,v)),t=v}}}class Ic{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);fw(l,c,this)}}setValue(e,t,i,o){const l=this.map[t];l!==void 0&&l.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let l=0,c=t.length;l!==c;++l){const d=t[l],h=i[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&i.push(c)}return i}}function a0(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const pw=37297;let mw=0;function gw(s,e){const t=s.split(`
`),i=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const d=c+1;i.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return i.join(`
`)}const l0=new _t;function vw(s){Ct._getMatrix(l0,Ct.workingColorSpace,s);const e=`mat3( ${l0.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case $c:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function c0(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(i&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+gw(s.getShaderSource(e),c)}else return o}function xw(s,e){const t=vw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _w(s,e){let t;switch(e){case Oy:t="Linear";break;case Fy:t="Reinhard";break;case ky:t="Cineon";break;case av:t="ACESFilmic";break;case By:t="AgX";break;case Hy:t="Neutral";break;case zy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fc=new B;function yw(){Ct.getLuminanceCoefficients(fc);const s=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Sw(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ew(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const l=s.getActiveAttrib(e,o),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function Aa(s){return s!==""}function u0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function d0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ww=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(s){return s.replace(ww,bw)}const Tw=new Map;function bw(s,e){let t=yt[e];if(t===void 0){const i=Tw.get(e);if(i!==void 0)t=yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return uf(t)}const Aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(s){return s.replace(Aw,Cw)}function Cw(s,e,t,i){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function f0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===sv?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===my?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===rr&&(e="SHADOWMAP_TYPE_VSM"),e}function Pw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ao:case Co:e="ENVMAP_TYPE_CUBE";break;case Xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Co:e="ENVMAP_MODE_REFRACTION";break}return e}function Nw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ov:e="ENVMAP_BLENDING_MULTIPLY";break;case Iy:e="ENVMAP_BLENDING_MIX";break;case Uy:e="ENVMAP_BLENDING_ADD";break}return e}function Dw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Iw(s,e,t,i){const o=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const h=Rw(t),p=Pw(t),m=Lw(t),v=Nw(t),_=Dw(t),M=Mw(t),E=Sw(l),T=o.createProgram();let x,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Aa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Aa).join(`
`),g.length>0&&(g+=`
`)):(x=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),g=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jr?"#define TONE_MAPPING":"",t.toneMapping!==jr?yt.tonemapping_pars_fragment:"",t.toneMapping!==jr?_w("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,xw("linearToOutputTexel",t.outputColorSpace),yw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),c=uf(c),c=u0(c,t),c=d0(c,t),d=uf(d),d=u0(d,t),d=d0(d,t),c=h0(c),d=h0(d),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===bg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const A=b+x+c,w=b+g+d,U=a0(o,o.VERTEX_SHADER,A),I=a0(o,o.FRAGMENT_SHADER,w);o.attachShader(T,U),o.attachShader(T,I),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function O(H){if(s.debug.checkShaderErrors){const J=o.getProgramInfoLog(T).trim(),$=o.getShaderInfoLog(U).trim(),ue=o.getShaderInfoLog(I).trim();let pe=!0,ae=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(pe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,U,I);else{const fe=c0(o,U,"vertex"),V=c0(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+J+`
`+fe+`
`+V)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):($===""||ue==="")&&(ae=!1);ae&&(H.diagnostics={runnable:pe,programLog:J,vertexShader:{log:$,prefix:x},fragmentShader:{log:ue,prefix:g}})}o.deleteShader(U),o.deleteShader(I),F=new Ic(o,T),P=Ew(o,T)}let F;this.getUniforms=function(){return F===void 0&&O(this),F};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=o.getProgramParameter(T,pw)),R},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=U,this.fragmentShader=I,this}let Uw=0;class Ow{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Fw(e),t.set(e,i)),i}}class Fw{constructor(e){this.id=Uw++,this.code=e,this.usedTimes=0}}function kw(s,e,t,i,o,l,c){const d=new Nf,h=new Ow,p=new Set,m=[],v=o.logarithmicDepthBuffer,_=o.vertexTextures;let M=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(P){return p.add(P),P===0?"uv":`uv${P}`}function x(P,R,H,J,$){const ue=J.fog,pe=$.geometry,ae=P.isMeshStandardMaterial?J.environment:null,fe=(P.isMeshStandardMaterial?t:e).get(P.envMap||ae),V=fe&&fe.mapping===Xc?fe.image.height:null,se=E[P.type];P.precision!==null&&(M=o.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const re=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,z=re!==void 0?re.length:0;let ie=0;pe.morphAttributes.position!==void 0&&(ie=1),pe.morphAttributes.normal!==void 0&&(ie=2),pe.morphAttributes.color!==void 0&&(ie=3);let Oe,te,me,ge;if(se){const Et=Ii[se];Oe=Et.vertexShader,te=Et.fragmentShader}else Oe=P.vertexShader,te=P.fragmentShader,h.update(P),me=h.getVertexShaderID(P),ge=h.getFragmentShaderID(P);const _e=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),Ve=$.isInstancedMesh===!0,it=$.isBatchedMesh===!0,St=!!P.map,Le=!!P.matcap,at=!!fe,W=!!P.aoMap,ye=!!P.lightMap,xe=!!P.bumpMap,we=!!P.normalMap,be=!!P.displacementMap,Ze=!!P.emissiveMap,Ue=!!P.metalnessMap,D=!!P.roughnessMap,L=P.anisotropy>0,Z=P.clearcoat>0,ve=P.dispersion>0,K=P.iridescence>0,Q=P.sheen>0,De=P.transmission>0,Pe=L&&!!P.anisotropyMap,de=Z&&!!P.clearcoatMap,We=Z&&!!P.clearcoatNormalMap,Ee=Z&&!!P.clearcoatRoughnessMap,Me=K&&!!P.iridescenceMap,Be=K&&!!P.iridescenceThicknessMap,Ce=Q&&!!P.sheenColorMap,ze=Q&&!!P.sheenRoughnessMap,qe=!!P.specularMap,Ke=!!P.specularColorMap,ft=!!P.specularIntensityMap,j=De&&!!P.transmissionMap,Ge=De&&!!P.thicknessMap,he=!!P.gradientMap,Se=!!P.alphaMap,$e=P.alphaTest>0,je=!!P.alphaHash,dt=!!P.extensions;let Ot=jr;P.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Ot=s.toneMapping);const Jt={shaderID:se,shaderType:P.type,shaderName:P.name,vertexShader:Oe,fragmentShader:te,defines:P.defines,customVertexShaderID:me,customFragmentShaderID:ge,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:it,batchingColor:it&&$._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&$.instanceColor!==null,instancingMorph:Ve&&$.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Do,alphaToCoverage:!!P.alphaToCoverage,map:St,matcap:Le,envMap:at,envMapMode:at&&fe.mapping,envMapCubeUVHeight:V,aoMap:W,lightMap:ye,bumpMap:xe,normalMap:we,displacementMap:_&&be,emissiveMap:Ze,normalMapObjectSpace:we&&P.normalMapType===Wy,normalMapTangentSpace:we&&P.normalMapType===xv,metalnessMap:Ue,roughnessMap:D,anisotropy:L,anisotropyMap:Pe,clearcoat:Z,clearcoatMap:de,clearcoatNormalMap:We,clearcoatRoughnessMap:Ee,dispersion:ve,iridescence:K,iridescenceMap:Me,iridescenceThicknessMap:Be,sheen:Q,sheenColorMap:Ce,sheenRoughnessMap:ze,specularMap:qe,specularColorMap:Ke,specularIntensityMap:ft,transmission:De,transmissionMap:j,thicknessMap:Ge,gradientMap:he,opaque:P.transparent===!1&&P.blending===Mo&&P.alphaToCoverage===!1,alphaMap:Se,alphaTest:$e,alphaHash:je,combine:P.combine,mapUv:St&&T(P.map.channel),aoMapUv:W&&T(P.aoMap.channel),lightMapUv:ye&&T(P.lightMap.channel),bumpMapUv:xe&&T(P.bumpMap.channel),normalMapUv:we&&T(P.normalMap.channel),displacementMapUv:be&&T(P.displacementMap.channel),emissiveMapUv:Ze&&T(P.emissiveMap.channel),metalnessMapUv:Ue&&T(P.metalnessMap.channel),roughnessMapUv:D&&T(P.roughnessMap.channel),anisotropyMapUv:Pe&&T(P.anisotropyMap.channel),clearcoatMapUv:de&&T(P.clearcoatMap.channel),clearcoatNormalMapUv:We&&T(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&T(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&T(P.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&T(P.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&T(P.sheenColorMap.channel),sheenRoughnessMapUv:ze&&T(P.sheenRoughnessMap.channel),specularMapUv:qe&&T(P.specularMap.channel),specularColorMapUv:Ke&&T(P.specularColorMap.channel),specularIntensityMapUv:ft&&T(P.specularIntensityMap.channel),transmissionMapUv:j&&T(P.transmissionMap.channel),thicknessMapUv:Ge&&T(P.thicknessMap.channel),alphaMapUv:Se&&T(P.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(we||L),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!pe.attributes.uv&&(St||Se),fog:!!ue,useFog:P.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ae,skinning:$.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ie,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ot,decodeVideoTexture:St&&P.map.isVideoTexture===!0&&Ct.getTransfer(P.map.colorSpace)===kt,decodeVideoTextureEmissive:Ze&&P.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(P.emissiveMap.colorSpace)===kt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===gn,flipSided:P.side===Yn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:dt&&P.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&P.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Jt.vertexUv1s=p.has(1),Jt.vertexUv2s=p.has(2),Jt.vertexUv3s=p.has(3),p.clear(),Jt}function g(P){const R=[];if(P.shaderID?R.push(P.shaderID):(R.push(P.customVertexShaderID),R.push(P.customFragmentShaderID)),P.defines!==void 0)for(const H in P.defines)R.push(H),R.push(P.defines[H]);return P.isRawShaderMaterial===!1&&(b(R,P),A(R,P),R.push(s.outputColorSpace)),R.push(P.customProgramCacheKey),R.join()}function b(P,R){P.push(R.precision),P.push(R.outputColorSpace),P.push(R.envMapMode),P.push(R.envMapCubeUVHeight),P.push(R.mapUv),P.push(R.alphaMapUv),P.push(R.lightMapUv),P.push(R.aoMapUv),P.push(R.bumpMapUv),P.push(R.normalMapUv),P.push(R.displacementMapUv),P.push(R.emissiveMapUv),P.push(R.metalnessMapUv),P.push(R.roughnessMapUv),P.push(R.anisotropyMapUv),P.push(R.clearcoatMapUv),P.push(R.clearcoatNormalMapUv),P.push(R.clearcoatRoughnessMapUv),P.push(R.iridescenceMapUv),P.push(R.iridescenceThicknessMapUv),P.push(R.sheenColorMapUv),P.push(R.sheenRoughnessMapUv),P.push(R.specularMapUv),P.push(R.specularColorMapUv),P.push(R.specularIntensityMapUv),P.push(R.transmissionMapUv),P.push(R.thicknessMapUv),P.push(R.combine),P.push(R.fogExp2),P.push(R.sizeAttenuation),P.push(R.morphTargetsCount),P.push(R.morphAttributeCount),P.push(R.numDirLights),P.push(R.numPointLights),P.push(R.numSpotLights),P.push(R.numSpotLightMaps),P.push(R.numHemiLights),P.push(R.numRectAreaLights),P.push(R.numDirLightShadows),P.push(R.numPointLightShadows),P.push(R.numSpotLightShadows),P.push(R.numSpotLightShadowsWithMaps),P.push(R.numLightProbes),P.push(R.shadowMapType),P.push(R.toneMapping),P.push(R.numClippingPlanes),P.push(R.numClipIntersection),P.push(R.depthPacking)}function A(P,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),P.push(d.mask)}function w(P){const R=E[P.type];let H;if(R){const J=Ii[R];H=M1.clone(J.uniforms)}else H=P.uniforms;return H}function U(P,R){let H;for(let J=0,$=m.length;J<$;J++){const ue=m[J];if(ue.cacheKey===R){H=ue,++H.usedTimes;break}}return H===void 0&&(H=new Iw(s,R,P,l),m.push(H)),H}function I(P){if(--P.usedTimes===0){const R=m.indexOf(P);m[R]=m[m.length-1],m.pop(),P.destroy()}}function O(P){h.remove(P)}function F(){h.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:w,acquireProgram:U,releaseProgram:I,releaseShaderCache:O,programs:m,dispose:F}}function zw(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function i(c){s.delete(c)}function o(c,d,h){s.get(c)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:l}}function Bw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function p0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function m0(){const s=[];let e=0;const t=[],i=[],o=[];function l(){e=0,t.length=0,i.length=0,o.length=0}function c(v,_,M,E,T,x){let g=s[e];return g===void 0?(g={id:v.id,object:v,geometry:_,material:M,groupOrder:E,renderOrder:v.renderOrder,z:T,group:x},s[e]=g):(g.id=v.id,g.object=v,g.geometry=_,g.material=M,g.groupOrder=E,g.renderOrder=v.renderOrder,g.z=T,g.group=x),e++,g}function d(v,_,M,E,T,x){const g=c(v,_,M,E,T,x);M.transmission>0?i.push(g):M.transparent===!0?o.push(g):t.push(g)}function h(v,_,M,E,T,x){const g=c(v,_,M,E,T,x);M.transmission>0?i.unshift(g):M.transparent===!0?o.unshift(g):t.unshift(g)}function p(v,_){t.length>1&&t.sort(v||Bw),i.length>1&&i.sort(_||p0),o.length>1&&o.sort(_||p0)}function m(){for(let v=e,_=s.length;v<_;v++){const M=s[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:o,init:l,push:d,unshift:h,finish:m,sort:p}}function Hw(){let s=new WeakMap;function e(i,o){const l=s.get(i);let c;return l===void 0?(c=new m0,s.set(i,[c])):o>=l.length?(c=new m0,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function Vw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new vt};break;case"SpotLight":t={position:new B,direction:new B,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function Gw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let jw=0;function Ww(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Xw(s){const e=new Vw,t=Gw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new B);const o=new B,l=new It,c=new It;function d(p){let m=0,v=0,_=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let M=0,E=0,T=0,x=0,g=0,b=0,A=0,w=0,U=0,I=0,O=0;p.sort(Ww);for(let P=0,R=p.length;P<R;P++){const H=p[P],J=H.color,$=H.intensity,ue=H.distance,pe=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)m+=J.r*$,v+=J.g*$,_+=J.b*$;else if(H.isLightProbe){for(let ae=0;ae<9;ae++)i.probe[ae].addScaledVector(H.sh.coefficients[ae],$);O++}else if(H.isDirectionalLight){const ae=e.get(H);if(ae.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const fe=H.shadow,V=t.get(H);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,i.directionalShadow[M]=V,i.directionalShadowMap[M]=pe,i.directionalShadowMatrix[M]=H.shadow.matrix,b++}i.directional[M]=ae,M++}else if(H.isSpotLight){const ae=e.get(H);ae.position.setFromMatrixPosition(H.matrixWorld),ae.color.copy(J).multiplyScalar($),ae.distance=ue,ae.coneCos=Math.cos(H.angle),ae.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ae.decay=H.decay,i.spot[T]=ae;const fe=H.shadow;if(H.map&&(i.spotLightMap[U]=H.map,U++,fe.updateMatrices(H),H.castShadow&&I++),i.spotLightMatrix[T]=fe.matrix,H.castShadow){const V=t.get(H);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,i.spotShadow[T]=V,i.spotShadowMap[T]=pe,w++}T++}else if(H.isRectAreaLight){const ae=e.get(H);ae.color.copy(J).multiplyScalar($),ae.halfWidth.set(H.width*.5,0,0),ae.halfHeight.set(0,H.height*.5,0),i.rectArea[x]=ae,x++}else if(H.isPointLight){const ae=e.get(H);if(ae.color.copy(H.color).multiplyScalar(H.intensity),ae.distance=H.distance,ae.decay=H.decay,H.castShadow){const fe=H.shadow,V=t.get(H);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,V.shadowCameraNear=fe.camera.near,V.shadowCameraFar=fe.camera.far,i.pointShadow[E]=V,i.pointShadowMap[E]=pe,i.pointShadowMatrix[E]=H.shadow.matrix,A++}i.point[E]=ae,E++}else if(H.isHemisphereLight){const ae=e.get(H);ae.skyColor.copy(H.color).multiplyScalar($),ae.groundColor.copy(H.groundColor).multiplyScalar($),i.hemi[g]=ae,g++}}x>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2):(i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=v,i.ambient[2]=_;const F=i.hash;(F.directionalLength!==M||F.pointLength!==E||F.spotLength!==T||F.rectAreaLength!==x||F.hemiLength!==g||F.numDirectionalShadows!==b||F.numPointShadows!==A||F.numSpotShadows!==w||F.numSpotMaps!==U||F.numLightProbes!==O)&&(i.directional.length=M,i.spot.length=T,i.rectArea.length=x,i.point.length=E,i.hemi.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=w+U-I,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=O,F.directionalLength=M,F.pointLength=E,F.spotLength=T,F.rectAreaLength=x,F.hemiLength=g,F.numDirectionalShadows=b,F.numPointShadows=A,F.numSpotShadows=w,F.numSpotMaps=U,F.numLightProbes=O,i.version=jw++)}function h(p,m){let v=0,_=0,M=0,E=0,T=0;const x=m.matrixWorldInverse;for(let g=0,b=p.length;g<b;g++){const A=p[g];if(A.isDirectionalLight){const w=i.directional[v];w.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(x),v++}else if(A.isSpotLight){const w=i.spot[M];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(x),M++}else if(A.isRectAreaLight){const w=i.rectArea[E];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),c.identity(),l.copy(A.matrixWorld),l.premultiply(x),c.extractRotation(l),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),E++}else if(A.isPointLight){const w=i.point[_];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),_++}else if(A.isHemisphereLight){const w=i.hemi[T];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(x),T++}}}return{setup:d,setupView:h,state:i}}function g0(s){const e=new Xw(s),t=[],i=[];function o(m){p.camera=m,t.length=0,i.length=0}function l(m){t.push(m)}function c(m){i.push(m)}function d(){e.setup(t)}function h(m){e.setupView(t,m)}const p={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:c}}function $w(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let d;return c===void 0?(d=new g0(s),e.set(o,[d])):l>=c.length?(d=new g0(s),c.push(d)):d=c[l],d}function i(){e=new WeakMap}return{get:t,dispose:i}}class Yw extends Xr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qw extends Xr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kw=`uniform sampler2D shadow_pass;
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
}`;function Jw(s,e,t){let i=new Df;const o=new He,l=new He,c=new Ht,d=new Yw({depthPacking:jy}),h=new qw,p={},m=t.maxTextureSize,v={[Wr]:Yn,[Yn]:Wr,[gn]:gn},_=new cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Zw,fragmentShader:Kw}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const E=new tn;E.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ht(E,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sv;let g=this.type;this.render=function(I,O,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const P=s.getRenderTarget(),R=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),J=s.state;J.setBlending(Gr),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const $=g!==rr&&this.type===rr,ue=g===rr&&this.type!==rr;for(let pe=0,ae=I.length;pe<ae;pe++){const fe=I[pe],V=fe.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const se=V.getFrameExtents();if(o.multiply(se),l.copy(V.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/se.x),o.x=l.x*se.x,V.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/se.y),o.y=l.y*se.y,V.mapSize.y=l.y)),V.map===null||$===!0||ue===!0){const z=this.type!==rr?{minFilter:ni,magFilter:ni}:{};V.map!==null&&V.map.dispose(),V.map=new ys(o.x,o.y,z),V.map.texture.name=fe.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const re=V.getViewportCount();for(let z=0;z<re;z++){const ie=V.getViewport(z);c.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),J.viewport(c),V.updateMatrices(fe,z),i=V.getFrustum(),w(O,F,V.camera,fe,this.type)}V.isPointLightShadow!==!0&&this.type===rr&&b(V,F),V.needsUpdate=!1}g=this.type,x.needsUpdate=!1,s.setRenderTarget(P,R,H)};function b(I,O){const F=e.update(T);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ys(o.x,o.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(O,null,F,_,T,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(O,null,F,M,T,null)}function A(I,O,F,P){let R=null;const H=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)R=H;else if(R=F.isPointLight===!0?h:d,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const J=R.uuid,$=O.uuid;let ue=p[J];ue===void 0&&(ue={},p[J]=ue);let pe=ue[$];pe===void 0&&(pe=R.clone(),ue[$]=pe,O.addEventListener("dispose",U)),R=pe}if(R.visible=O.visible,R.wireframe=O.wireframe,P===rr?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:v[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,F.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const J=s.properties.get(R);J.light=F}return R}function w(I,O,F,P,R){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===rr)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);const $=e.update(I),ue=I.material;if(Array.isArray(ue)){const pe=$.groups;for(let ae=0,fe=pe.length;ae<fe;ae++){const V=pe[ae],se=ue[V.materialIndex];if(se&&se.visible){const re=A(I,se,P,R);I.onBeforeShadow(s,I,O,F,$,re,V),s.renderBufferDirect(F,null,$,re,I,V),I.onAfterShadow(s,I,O,F,$,re,V)}}}else if(ue.visible){const pe=A(I,ue,P,R);I.onBeforeShadow(s,I,O,F,$,pe,null),s.renderBufferDirect(F,null,$,pe,I,null),I.onAfterShadow(s,I,O,F,$,pe,null)}}const J=I.children;for(let $=0,ue=J.length;$<ue;$++)w(J[$],O,F,P,R)}function U(I){I.target.removeEventListener("dispose",U);for(const F in p){const P=p[F],R=I.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}const Qw={[wh]:Th,[bh]:Rh,[Ah]:Ph,[bo]:Ch,[Th]:wh,[Rh]:bh,[Ph]:Ah,[Ch]:bo};function e2(s,e){function t(){let j=!1;const Ge=new Ht;let he=null;const Se=new Ht(0,0,0,0);return{setMask:function($e){he!==$e&&!j&&(s.colorMask($e,$e,$e,$e),he=$e)},setLocked:function($e){j=$e},setClear:function($e,je,dt,Ot,Jt){Jt===!0&&($e*=Ot,je*=Ot,dt*=Ot),Ge.set($e,je,dt,Ot),Se.equals(Ge)===!1&&(s.clearColor($e,je,dt,Ot),Se.copy(Ge))},reset:function(){j=!1,he=null,Se.set(-1,0,0,0)}}}function i(){let j=!1,Ge=!1,he=null,Se=null,$e=null;return{setReversed:function(je){if(Ge!==je){const dt=e.get("EXT_clip_control");Ge?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);const Ot=$e;$e=null,this.setClear(Ot)}Ge=je},getReversed:function(){return Ge},setTest:function(je){je?_e(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(je){he!==je&&!j&&(s.depthMask(je),he=je)},setFunc:function(je){if(Ge&&(je=Qw[je]),Se!==je){switch(je){case wh:s.depthFunc(s.NEVER);break;case Th:s.depthFunc(s.ALWAYS);break;case bh:s.depthFunc(s.LESS);break;case bo:s.depthFunc(s.LEQUAL);break;case Ah:s.depthFunc(s.EQUAL);break;case Ch:s.depthFunc(s.GEQUAL);break;case Rh:s.depthFunc(s.GREATER);break;case Ph:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=je}},setLocked:function(je){j=je},setClear:function(je){$e!==je&&(Ge&&(je=1-je),s.clearDepth(je),$e=je)},reset:function(){j=!1,he=null,Se=null,$e=null,Ge=!1}}}function o(){let j=!1,Ge=null,he=null,Se=null,$e=null,je=null,dt=null,Ot=null,Jt=null;return{setTest:function(Et){j||(Et?_e(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(Et){Ge!==Et&&!j&&(s.stencilMask(Et),Ge=Et)},setFunc:function(Et,On,Pn){(he!==Et||Se!==On||$e!==Pn)&&(s.stencilFunc(Et,On,Pn),he=Et,Se=On,$e=Pn)},setOp:function(Et,On,Pn){(je!==Et||dt!==On||Ot!==Pn)&&(s.stencilOp(Et,On,Pn),je=Et,dt=On,Ot=Pn)},setLocked:function(Et){j=Et},setClear:function(Et){Jt!==Et&&(s.clearStencil(Et),Jt=Et)},reset:function(){j=!1,Ge=null,he=null,Se=null,$e=null,je=null,dt=null,Ot=null,Jt=null}}}const l=new t,c=new i,d=new o,h=new WeakMap,p=new WeakMap;let m={},v={},_=new WeakMap,M=[],E=null,T=!1,x=null,g=null,b=null,A=null,w=null,U=null,I=null,O=new vt(0,0,0),F=0,P=!1,R=null,H=null,J=null,$=null,ue=null;const pe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,fe=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(V)[1]),ae=fe>=1):V.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ae=fe>=2);let se=null,re={};const z=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Oe=new Ht().fromArray(z),te=new Ht().fromArray(ie);function me(j,Ge,he,Se){const $e=new Uint8Array(4),je=s.createTexture();s.bindTexture(j,je),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<he;dt++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(Ge,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,$e):s.texImage2D(Ge+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,$e);return je}const ge={};ge[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),_e(s.DEPTH_TEST),c.setFunc(bo),xe(!1),we(Sg),_e(s.CULL_FACE),W(Gr);function _e(j){m[j]!==!0&&(s.enable(j),m[j]=!0)}function Ae(j){m[j]!==!1&&(s.disable(j),m[j]=!1)}function Ve(j,Ge){return v[j]!==Ge?(s.bindFramebuffer(j,Ge),v[j]=Ge,j===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Ge),j===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Ge),!0):!1}function it(j,Ge){let he=M,Se=!1;if(j){he=_.get(Ge),he===void 0&&(he=[],_.set(Ge,he));const $e=j.textures;if(he.length!==$e.length||he[0]!==s.COLOR_ATTACHMENT0){for(let je=0,dt=$e.length;je<dt;je++)he[je]=s.COLOR_ATTACHMENT0+je;he.length=$e.length,Se=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Se=!0);Se&&s.drawBuffers(he)}function St(j){return E!==j?(s.useProgram(j),E=j,!0):!1}const Le={[ps]:s.FUNC_ADD,[vy]:s.FUNC_SUBTRACT,[xy]:s.FUNC_REVERSE_SUBTRACT};Le[_y]=s.MIN,Le[yy]=s.MAX;const at={[My]:s.ZERO,[Sy]:s.ONE,[Ey]:s.SRC_COLOR,[Sh]:s.SRC_ALPHA,[Ry]:s.SRC_ALPHA_SATURATE,[Ay]:s.DST_COLOR,[Ty]:s.DST_ALPHA,[wy]:s.ONE_MINUS_SRC_COLOR,[Eh]:s.ONE_MINUS_SRC_ALPHA,[Cy]:s.ONE_MINUS_DST_COLOR,[by]:s.ONE_MINUS_DST_ALPHA,[Py]:s.CONSTANT_COLOR,[Ly]:s.ONE_MINUS_CONSTANT_COLOR,[Ny]:s.CONSTANT_ALPHA,[Dy]:s.ONE_MINUS_CONSTANT_ALPHA};function W(j,Ge,he,Se,$e,je,dt,Ot,Jt,Et){if(j===Gr){T===!0&&(Ae(s.BLEND),T=!1);return}if(T===!1&&(_e(s.BLEND),T=!0),j!==gy){if(j!==x||Et!==P){if((g!==ps||w!==ps)&&(s.blendEquation(s.FUNC_ADD),g=ps,w=ps),Et)switch(j){case Mo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jt:s.blendFunc(s.ONE,s.ONE);break;case Eg:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wg:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Mo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Eg:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wg:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}b=null,A=null,U=null,I=null,O.set(0,0,0),F=0,x=j,P=Et}return}$e=$e||Ge,je=je||he,dt=dt||Se,(Ge!==g||$e!==w)&&(s.blendEquationSeparate(Le[Ge],Le[$e]),g=Ge,w=$e),(he!==b||Se!==A||je!==U||dt!==I)&&(s.blendFuncSeparate(at[he],at[Se],at[je],at[dt]),b=he,A=Se,U=je,I=dt),(Ot.equals(O)===!1||Jt!==F)&&(s.blendColor(Ot.r,Ot.g,Ot.b,Jt),O.copy(Ot),F=Jt),x=j,P=!1}function ye(j,Ge){j.side===gn?Ae(s.CULL_FACE):_e(s.CULL_FACE);let he=j.side===Yn;Ge&&(he=!he),xe(he),j.blending===Mo&&j.transparent===!1?W(Gr):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),c.setFunc(j.depthFunc),c.setTest(j.depthTest),c.setMask(j.depthWrite),l.setMask(j.colorWrite);const Se=j.stencilWrite;d.setTest(Se),Se&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ze(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(j){R!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),R=j)}function we(j){j!==fy?(_e(s.CULL_FACE),j!==H&&(j===Sg?s.cullFace(s.BACK):j===py?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),H=j}function be(j){j!==J&&(ae&&s.lineWidth(j),J=j)}function Ze(j,Ge,he){j?(_e(s.POLYGON_OFFSET_FILL),($!==Ge||ue!==he)&&(s.polygonOffset(Ge,he),$=Ge,ue=he)):Ae(s.POLYGON_OFFSET_FILL)}function Ue(j){j?_e(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function D(j){j===void 0&&(j=s.TEXTURE0+pe-1),se!==j&&(s.activeTexture(j),se=j)}function L(j,Ge,he){he===void 0&&(se===null?he=s.TEXTURE0+pe-1:he=se);let Se=re[he];Se===void 0&&(Se={type:void 0,texture:void 0},re[he]=Se),(Se.type!==j||Se.texture!==Ge)&&(se!==he&&(s.activeTexture(he),se=he),s.bindTexture(j,Ge||ge[j]),Se.type=j,Se.texture=Ge)}function Z(){const j=re[se];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ve(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function De(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function de(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function We(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Me(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ce(j){Oe.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),Oe.copy(j))}function ze(j){te.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),te.copy(j))}function qe(j,Ge){let he=p.get(Ge);he===void 0&&(he=new WeakMap,p.set(Ge,he));let Se=he.get(j);Se===void 0&&(Se=s.getUniformBlockIndex(Ge,j.name),he.set(j,Se))}function Ke(j,Ge){const Se=p.get(Ge).get(j);h.get(Ge)!==Se&&(s.uniformBlockBinding(Ge,Se,j.__bindingPointIndex),h.set(Ge,Se))}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},se=null,re={},v={},_=new WeakMap,M=[],E=null,T=!1,x=null,g=null,b=null,A=null,w=null,U=null,I=null,O=new vt(0,0,0),F=0,P=!1,R=null,H=null,J=null,$=null,ue=null,Oe.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:_e,disable:Ae,bindFramebuffer:Ve,drawBuffers:it,useProgram:St,setBlending:W,setMaterial:ye,setFlipSided:xe,setCullFace:we,setLineWidth:be,setPolygonOffset:Ze,setScissorTest:Ue,activeTexture:D,bindTexture:L,unbindTexture:Z,compressedTexImage2D:ve,compressedTexImage3D:K,texImage2D:Me,texImage3D:Be,updateUBOMapping:qe,uniformBlockBinding:Ke,texStorage2D:We,texStorage3D:Ee,texSubImage2D:Q,texSubImage3D:De,compressedTexSubImage2D:Pe,compressedTexSubImage3D:de,scissor:Ce,viewport:ze,reset:ft}}function v0(s,e,t,i){const o=t2(i);switch(t){case hv:return s*e;case pv:return s*e;case mv:return s*e*2;case Cf:return s*e/o.components*o.byteLength;case Rf:return s*e/o.components*o.byteLength;case gv:return s*e*2/o.components*o.byteLength;case Pf:return s*e*2/o.components*o.byteLength;case fv:return s*e*3/o.components*o.byteLength;case Ai:return s*e*4/o.components*o.byteLength;case Lf:return s*e*4/o.components*o.byteLength;case Cc:case Rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oh:case kh:return Math.max(s,16)*Math.max(e,8)/4;case Uh:case Fh:return Math.max(s,8)*Math.max(e,8)/2;case zh:case Bh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case jh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case $h:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ef:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case tf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Nc:case nf:case rf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case vv:case sf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case of:case af:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t2(s){switch(s){case lr:case cv:return{byteLength:1,components:1};case Da:case uv:case za:return{byteLength:2,components:1};case bf:case Af:return{byteLength:2,components:4};case _s:case Tf:case ki:return{byteLength:4,components:1};case dv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function n2(s,e,t,i,o,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new He,m=new WeakMap;let v;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(D,L){return M?new OffscreenCanvas(D,L):zc("canvas")}function T(D,L,Z){let ve=1;const K=Ue(D);if((K.width>Z||K.height>Z)&&(ve=Z/Math.max(K.width,K.height)),ve<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Q=Math.floor(ve*K.width),De=Math.floor(ve*K.height);v===void 0&&(v=E(Q,De));const Pe=L?E(Q,De):v;return Pe.width=Q,Pe.height=De,Pe.getContext("2d").drawImage(D,0,0,Q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Q+"x"+De+")."),Pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),D;return D}function x(D){return D.generateMipmaps}function g(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(D,L,Z,ve,K=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=L;if(L===s.RED&&(Z===s.FLOAT&&(Q=s.R32F),Z===s.HALF_FLOAT&&(Q=s.R16F),Z===s.UNSIGNED_BYTE&&(Q=s.R8)),L===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Q=s.R8UI),Z===s.UNSIGNED_SHORT&&(Q=s.R16UI),Z===s.UNSIGNED_INT&&(Q=s.R32UI),Z===s.BYTE&&(Q=s.R8I),Z===s.SHORT&&(Q=s.R16I),Z===s.INT&&(Q=s.R32I)),L===s.RG&&(Z===s.FLOAT&&(Q=s.RG32F),Z===s.HALF_FLOAT&&(Q=s.RG16F),Z===s.UNSIGNED_BYTE&&(Q=s.RG8)),L===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Q=s.RG8UI),Z===s.UNSIGNED_SHORT&&(Q=s.RG16UI),Z===s.UNSIGNED_INT&&(Q=s.RG32UI),Z===s.BYTE&&(Q=s.RG8I),Z===s.SHORT&&(Q=s.RG16I),Z===s.INT&&(Q=s.RG32I)),L===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),Z===s.UNSIGNED_INT&&(Q=s.RGB32UI),Z===s.BYTE&&(Q=s.RGB8I),Z===s.SHORT&&(Q=s.RGB16I),Z===s.INT&&(Q=s.RGB32I)),L===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),Z===s.UNSIGNED_INT&&(Q=s.RGBA32UI),Z===s.BYTE&&(Q=s.RGBA8I),Z===s.SHORT&&(Q=s.RGBA16I),Z===s.INT&&(Q=s.RGBA32I)),L===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),L===s.RGBA){const De=K?$c:Ct.getTransfer(ve);Z===s.FLOAT&&(Q=s.RGBA32F),Z===s.HALF_FLOAT&&(Q=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(Q=De===kt?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function w(D,L){let Z;return D?L===null||L===_s||L===Ro?Z=s.DEPTH24_STENCIL8:L===ki?Z=s.DEPTH32F_STENCIL8:L===Da&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===_s||L===Ro?Z=s.DEPTH_COMPONENT24:L===ki?Z=s.DEPTH_COMPONENT32F:L===Da&&(Z=s.DEPTH_COMPONENT16),Z}function U(D,L){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==ni&&D.minFilter!==Fi?Math.log2(Math.max(L.width,L.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?L.mipmaps.length:1}function I(D){const L=D.target;L.removeEventListener("dispose",I),F(L),L.isVideoTexture&&m.delete(L)}function O(D){const L=D.target;L.removeEventListener("dispose",O),R(L)}function F(D){const L=i.get(D);if(L.__webglInit===void 0)return;const Z=D.source,ve=_.get(Z);if(ve){const K=ve[L.__cacheKey];K.usedTimes--,K.usedTimes===0&&P(D),Object.keys(ve).length===0&&_.delete(Z)}i.remove(D)}function P(D){const L=i.get(D);s.deleteTexture(L.__webglTexture);const Z=D.source,ve=_.get(Z);delete ve[L.__cacheKey],c.memory.textures--}function R(D){const L=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(L.__webglFramebuffer[ve]))for(let K=0;K<L.__webglFramebuffer[ve].length;K++)s.deleteFramebuffer(L.__webglFramebuffer[ve][K]);else s.deleteFramebuffer(L.__webglFramebuffer[ve]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[ve])}else{if(Array.isArray(L.__webglFramebuffer))for(let ve=0;ve<L.__webglFramebuffer.length;ve++)s.deleteFramebuffer(L.__webglFramebuffer[ve]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ve=0;ve<L.__webglColorRenderbuffer.length;ve++)L.__webglColorRenderbuffer[ve]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[ve]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const Z=D.textures;for(let ve=0,K=Z.length;ve<K;ve++){const Q=i.get(Z[ve]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),c.memory.textures--),i.remove(Z[ve])}i.remove(D)}let H=0;function J(){H=0}function $(){const D=H;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),H+=1,D}function ue(D){const L=[];return L.push(D.wrapS),L.push(D.wrapT),L.push(D.wrapR||0),L.push(D.magFilter),L.push(D.minFilter),L.push(D.anisotropy),L.push(D.internalFormat),L.push(D.format),L.push(D.type),L.push(D.generateMipmaps),L.push(D.premultiplyAlpha),L.push(D.flipY),L.push(D.unpackAlignment),L.push(D.colorSpace),L.join()}function pe(D,L){const Z=i.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){const ve=D.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(Z,D,L);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+L)}function ae(D,L){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){te(Z,D,L);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+L)}function fe(D,L){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){te(Z,D,L);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+L)}function V(D,L){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){me(Z,D,L);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+L)}const se={[Dh]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[Ih]:s.MIRRORED_REPEAT},re={[ni]:s.NEAREST,[Vy]:s.NEAREST_MIPMAP_NEAREST,[$l]:s.NEAREST_MIPMAP_LINEAR,[Fi]:s.LINEAR,[Ud]:s.LINEAR_MIPMAP_NEAREST,[vs]:s.LINEAR_MIPMAP_LINEAR},z={[Xy]:s.NEVER,[Jy]:s.ALWAYS,[$y]:s.LESS,[_v]:s.LEQUAL,[Yy]:s.EQUAL,[Ky]:s.GEQUAL,[qy]:s.GREATER,[Zy]:s.NOTEQUAL};function ie(D,L){if(L.type===ki&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Fi||L.magFilter===Ud||L.magFilter===$l||L.magFilter===vs||L.minFilter===Fi||L.minFilter===Ud||L.minFilter===$l||L.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,se[L.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,se[L.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,se[L.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,re[L.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,re[L.minFilter]),L.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,z[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===ni||L.minFilter!==$l&&L.minFilter!==vs||L.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,o.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function Oe(D,L){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,L.addEventListener("dispose",I));const ve=L.source;let K=_.get(ve);K===void 0&&(K={},_.set(ve,K));const Q=ue(L);if(Q!==D.__cacheKey){K[Q]===void 0&&(K[Q]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,Z=!0),K[Q].usedTimes++;const De=K[D.__cacheKey];De!==void 0&&(K[D.__cacheKey].usedTimes--,De.usedTimes===0&&P(L)),D.__cacheKey=Q,D.__webglTexture=K[Q].texture}return Z}function te(D,L,Z){let ve=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ve=s.TEXTURE_3D);const K=Oe(D,L),Q=L.source;t.bindTexture(ve,D.__webglTexture,s.TEXTURE0+Z);const De=i.get(Q);if(Q.version!==De.__version||K===!0){t.activeTexture(s.TEXTURE0+Z);const Pe=Ct.getPrimaries(Ct.workingColorSpace),de=L.colorSpace===Br?null:Ct.getPrimaries(L.colorSpace),We=L.colorSpace===Br||Pe===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Ee=T(L.image,!1,o.maxTextureSize);Ee=Ze(L,Ee);const Me=l.convert(L.format,L.colorSpace),Be=l.convert(L.type);let Ce=A(L.internalFormat,Me,Be,L.colorSpace,L.isVideoTexture);ie(ve,L);let ze;const qe=L.mipmaps,Ke=L.isVideoTexture!==!0,ft=De.__version===void 0||K===!0,j=Q.dataReady,Ge=U(L,Ee);if(L.isDepthTexture)Ce=w(L.format===Po,L.type),ft&&(Ke?t.texStorage2D(s.TEXTURE_2D,1,Ce,Ee.width,Ee.height):t.texImage2D(s.TEXTURE_2D,0,Ce,Ee.width,Ee.height,0,Me,Be,null));else if(L.isDataTexture)if(qe.length>0){Ke&&ft&&t.texStorage2D(s.TEXTURE_2D,Ge,Ce,qe[0].width,qe[0].height);for(let he=0,Se=qe.length;he<Se;he++)ze=qe[he],Ke?j&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ze.width,ze.height,Me,Be,ze.data):t.texImage2D(s.TEXTURE_2D,he,Ce,ze.width,ze.height,0,Me,Be,ze.data);L.generateMipmaps=!1}else Ke?(ft&&t.texStorage2D(s.TEXTURE_2D,Ge,Ce,Ee.width,Ee.height),j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Me,Be,Ee.data)):t.texImage2D(s.TEXTURE_2D,0,Ce,Ee.width,Ee.height,0,Me,Be,Ee.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Ke&&ft&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,Ce,qe[0].width,qe[0].height,Ee.depth);for(let he=0,Se=qe.length;he<Se;he++)if(ze=qe[he],L.format!==Ai)if(Me!==null)if(Ke){if(j)if(L.layerUpdates.size>0){const $e=v0(ze.width,ze.height,L.format,L.type);for(const je of L.layerUpdates){const dt=ze.data.subarray(je*$e/ze.data.BYTES_PER_ELEMENT,(je+1)*$e/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,je,ze.width,ze.height,1,Me,dt)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ze.width,ze.height,Ee.depth,Me,ze.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,Ce,ze.width,ze.height,Ee.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?j&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ze.width,ze.height,Ee.depth,Me,Be,ze.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,Ce,ze.width,ze.height,Ee.depth,0,Me,Be,ze.data)}else{Ke&&ft&&t.texStorage2D(s.TEXTURE_2D,Ge,Ce,qe[0].width,qe[0].height);for(let he=0,Se=qe.length;he<Se;he++)ze=qe[he],L.format!==Ai?Me!==null?Ke?j&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,ze.width,ze.height,Me,ze.data):t.compressedTexImage2D(s.TEXTURE_2D,he,Ce,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?j&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ze.width,ze.height,Me,Be,ze.data):t.texImage2D(s.TEXTURE_2D,he,Ce,ze.width,ze.height,0,Me,Be,ze.data)}else if(L.isDataArrayTexture)if(Ke){if(ft&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,Ce,Ee.width,Ee.height,Ee.depth),j)if(L.layerUpdates.size>0){const he=v0(Ee.width,Ee.height,L.format,L.type);for(const Se of L.layerUpdates){const $e=Ee.data.subarray(Se*he/Ee.data.BYTES_PER_ELEMENT,(Se+1)*he/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Se,Ee.width,Ee.height,1,Me,Be,$e)}L.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Me,Be,Ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ce,Ee.width,Ee.height,Ee.depth,0,Me,Be,Ee.data);else if(L.isData3DTexture)Ke?(ft&&t.texStorage3D(s.TEXTURE_3D,Ge,Ce,Ee.width,Ee.height,Ee.depth),j&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Me,Be,Ee.data)):t.texImage3D(s.TEXTURE_3D,0,Ce,Ee.width,Ee.height,Ee.depth,0,Me,Be,Ee.data);else if(L.isFramebufferTexture){if(ft)if(Ke)t.texStorage2D(s.TEXTURE_2D,Ge,Ce,Ee.width,Ee.height);else{let he=Ee.width,Se=Ee.height;for(let $e=0;$e<Ge;$e++)t.texImage2D(s.TEXTURE_2D,$e,Ce,he,Se,0,Me,Be,null),he>>=1,Se>>=1}}else if(qe.length>0){if(Ke&&ft){const he=Ue(qe[0]);t.texStorage2D(s.TEXTURE_2D,Ge,Ce,he.width,he.height)}for(let he=0,Se=qe.length;he<Se;he++)ze=qe[he],Ke?j&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Me,Be,ze):t.texImage2D(s.TEXTURE_2D,he,Ce,Me,Be,ze);L.generateMipmaps=!1}else if(Ke){if(ft){const he=Ue(Ee);t.texStorage2D(s.TEXTURE_2D,Ge,Ce,he.width,he.height)}j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Be,Ee)}else t.texImage2D(s.TEXTURE_2D,0,Ce,Me,Be,Ee);x(L)&&g(ve),De.__version=Q.version,L.onUpdate&&L.onUpdate(L)}D.__version=L.version}function me(D,L,Z){if(L.image.length!==6)return;const ve=Oe(D,L),K=L.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Z);const Q=i.get(K);if(K.version!==Q.__version||ve===!0){t.activeTexture(s.TEXTURE0+Z);const De=Ct.getPrimaries(Ct.workingColorSpace),Pe=L.colorSpace===Br?null:Ct.getPrimaries(L.colorSpace),de=L.colorSpace===Br||De===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const We=L.isCompressedTexture||L.image[0].isCompressedTexture,Ee=L.image[0]&&L.image[0].isDataTexture,Me=[];for(let Se=0;Se<6;Se++)!We&&!Ee?Me[Se]=T(L.image[Se],!0,o.maxCubemapSize):Me[Se]=Ee?L.image[Se].image:L.image[Se],Me[Se]=Ze(L,Me[Se]);const Be=Me[0],Ce=l.convert(L.format,L.colorSpace),ze=l.convert(L.type),qe=A(L.internalFormat,Ce,ze,L.colorSpace),Ke=L.isVideoTexture!==!0,ft=Q.__version===void 0||ve===!0,j=K.dataReady;let Ge=U(L,Be);ie(s.TEXTURE_CUBE_MAP,L);let he;if(We){Ke&&ft&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,qe,Be.width,Be.height);for(let Se=0;Se<6;Se++){he=Me[Se].mipmaps;for(let $e=0;$e<he.length;$e++){const je=he[$e];L.format!==Ai?Ce!==null?Ke?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e,0,0,je.width,je.height,Ce,je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e,qe,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e,0,0,je.width,je.height,Ce,ze,je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e,qe,je.width,je.height,0,Ce,ze,je.data)}}}else{if(he=L.mipmaps,Ke&&ft){he.length>0&&Ge++;const Se=Ue(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,qe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ee){Ke?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Me[Se].width,Me[Se].height,Ce,ze,Me[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,qe,Me[Se].width,Me[Se].height,0,Ce,ze,Me[Se].data);for(let $e=0;$e<he.length;$e++){const dt=he[$e].image[Se].image;Ke?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e+1,0,0,dt.width,dt.height,Ce,ze,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e+1,qe,dt.width,dt.height,0,Ce,ze,dt.data)}}else{Ke?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ce,ze,Me[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,qe,Ce,ze,Me[Se]);for(let $e=0;$e<he.length;$e++){const je=he[$e];Ke?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e+1,0,0,Ce,ze,je.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e+1,qe,Ce,ze,je.image[Se])}}}x(L)&&g(s.TEXTURE_CUBE_MAP),Q.__version=K.version,L.onUpdate&&L.onUpdate(L)}D.__version=L.version}function ge(D,L,Z,ve,K,Q){const De=l.convert(Z.format,Z.colorSpace),Pe=l.convert(Z.type),de=A(Z.internalFormat,De,Pe,Z.colorSpace),We=i.get(L),Ee=i.get(Z);if(Ee.__renderTarget=L,!We.__hasExternalTextures){const Me=Math.max(1,L.width>>Q),Be=Math.max(1,L.height>>Q);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,Q,de,Me,Be,L.depth,0,De,Pe,null):t.texImage2D(K,Q,de,Me,Be,0,De,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),we(L)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,K,Ee.__webglTexture,0,xe(L)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,K,Ee.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(D,L,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,D),L.depthBuffer){const ve=L.depthTexture,K=ve&&ve.isDepthTexture?ve.type:null,Q=w(L.stencilBuffer,K),De=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=xe(L);we(L)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,Q,L.width,L.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,Q,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,Q,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,D)}else{const ve=L.textures;for(let K=0;K<ve.length;K++){const Q=ve[K],De=l.convert(Q.format,Q.colorSpace),Pe=l.convert(Q.type),de=A(Q.internalFormat,De,Pe,Q.colorSpace),We=xe(L);Z&&we(L)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,de,L.width,L.height):we(L)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,de,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,de,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(D,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=i.get(L.depthTexture);ve.__renderTarget=L,(!ve.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),pe(L.depthTexture,0);const K=ve.__webglTexture,Q=xe(L);if(L.depthTexture.format===So)we(L)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(L.depthTexture.format===Po)we(L)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ve(D){const L=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==D.depthTexture){const ve=D.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ve){const K=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ve.removeEventListener("dispose",K)};ve.addEventListener("dispose",K),L.__depthDisposeCallback=K}L.__boundDepthTexture=ve}if(D.depthTexture&&!L.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Ae(L.__webglFramebuffer,D)}else if(Z){L.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[ve]),L.__webglDepthbuffer[ve]===void 0)L.__webglDepthbuffer[ve]=s.createRenderbuffer(),_e(L.__webglDepthbuffer[ve],D,!1);else{const K=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=L.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),_e(L.__webglDepthbuffer,D,!1);else{const ve=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,K)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(D,L,Z){const ve=i.get(D);L!==void 0&&ge(ve.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Ve(D)}function St(D){const L=D.texture,Z=i.get(D),ve=i.get(L);D.addEventListener("dispose",O);const K=D.textures,Q=D.isWebGLCubeRenderTarget===!0,De=K.length>1;if(De||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=L.version,c.memory.textures++),Q){Z.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(L.mipmaps&&L.mipmaps.length>0){Z.__webglFramebuffer[Pe]=[];for(let de=0;de<L.mipmaps.length;de++)Z.__webglFramebuffer[Pe][de]=s.createFramebuffer()}else Z.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Pe=0;Pe<L.mipmaps.length;Pe++)Z.__webglFramebuffer[Pe]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(De)for(let Pe=0,de=K.length;Pe<de;Pe++){const We=i.get(K[Pe]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),c.memory.textures++)}if(D.samples>0&&we(D)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Pe=0;Pe<K.length;Pe++){const de=K[Pe];Z.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Pe]);const We=l.convert(de.format,de.colorSpace),Ee=l.convert(de.type),Me=A(de.internalFormat,We,Ee,de.colorSpace,D.isXRRenderTarget===!0),Be=xe(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Me,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),ie(s.TEXTURE_CUBE_MAP,L);for(let Pe=0;Pe<6;Pe++)if(L.mipmaps&&L.mipmaps.length>0)for(let de=0;de<L.mipmaps.length;de++)ge(Z.__webglFramebuffer[Pe][de],D,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,de);else ge(Z.__webglFramebuffer[Pe],D,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);x(L)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Pe=0,de=K.length;Pe<de;Pe++){const We=K[Pe],Ee=i.get(We);t.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),ie(s.TEXTURE_2D,We),ge(Z.__webglFramebuffer,D,We,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),x(We)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ve.__webglTexture),ie(Pe,L),L.mipmaps&&L.mipmaps.length>0)for(let de=0;de<L.mipmaps.length;de++)ge(Z.__webglFramebuffer[de],D,L,s.COLOR_ATTACHMENT0,Pe,de);else ge(Z.__webglFramebuffer,D,L,s.COLOR_ATTACHMENT0,Pe,0);x(L)&&g(Pe),t.unbindTexture()}D.depthBuffer&&Ve(D)}function Le(D){const L=D.textures;for(let Z=0,ve=L.length;Z<ve;Z++){const K=L[Z];if(x(K)){const Q=b(D),De=i.get(K).__webglTexture;t.bindTexture(Q,De),g(Q),t.unbindTexture()}}}const at=[],W=[];function ye(D){if(D.samples>0){if(we(D)===!1){const L=D.textures,Z=D.width,ve=D.height;let K=s.COLOR_BUFFER_BIT;const Q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=i.get(D),Pe=L.length>1;if(Pe)for(let de=0;de<L.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let de=0;de<L.length;de++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[de]);const We=i.get(L[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,Z,ve,0,0,Z,ve,K,s.NEAREST),h===!0&&(at.length=0,W.length=0,at.push(s.COLOR_ATTACHMENT0+de),D.depthBuffer&&D.resolveDepthBuffer===!1&&(at.push(Q),W.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let de=0;de<L.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,De.__webglColorRenderbuffer[de]);const We=i.get(L[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const L=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function xe(D){return Math.min(o.maxSamples,D.samples)}function we(D){const L=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function be(D){const L=c.render.frame;m.get(D)!==L&&(m.set(D,L),D.update())}function Ze(D,L){const Z=D.colorSpace,ve=D.format,K=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Do&&Z!==Br&&(Ct.getTransfer(Z)===kt?(ve!==Ai||K!==lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),L}function Ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.setTexture2D=pe,this.setTexture2DArray=ae,this.setTexture3D=fe,this.setTextureCube=V,this.rebindTextures=it,this.setupRenderTarget=St,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=we}function i2(s,e){function t(i,o=Br){let l;const c=Ct.getTransfer(o);if(i===lr)return s.UNSIGNED_BYTE;if(i===bf)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Af)return s.UNSIGNED_SHORT_5_5_5_1;if(i===dv)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===cv)return s.BYTE;if(i===uv)return s.SHORT;if(i===Da)return s.UNSIGNED_SHORT;if(i===Tf)return s.INT;if(i===_s)return s.UNSIGNED_INT;if(i===ki)return s.FLOAT;if(i===za)return s.HALF_FLOAT;if(i===hv)return s.ALPHA;if(i===fv)return s.RGB;if(i===Ai)return s.RGBA;if(i===pv)return s.LUMINANCE;if(i===mv)return s.LUMINANCE_ALPHA;if(i===So)return s.DEPTH_COMPONENT;if(i===Po)return s.DEPTH_STENCIL;if(i===Cf)return s.RED;if(i===Rf)return s.RED_INTEGER;if(i===gv)return s.RG;if(i===Pf)return s.RG_INTEGER;if(i===Lf)return s.RGBA_INTEGER;if(i===Cc||i===Rc||i===Pc||i===Lc)if(c===kt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(i===Cc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(i===Cc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uh||i===Oh||i===Fh||i===kh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(i===Uh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zh||i===Bh||i===Hh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(i===zh||i===Bh)return c===kt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(i===Hh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vh||i===Gh||i===jh||i===Wh||i===Xh||i===$h||i===Yh||i===qh||i===Zh||i===Kh||i===Jh||i===Qh||i===ef||i===tf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(i===Vh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$h)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ef)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tf)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nc||i===nf||i===rf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(i===Nc)return c===kt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vv||i===sf||i===of||i===af)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(i===Nc)return l.COMPRESSED_RED_RGTC1_EXT;if(i===sf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===of)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===af)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}class r2 extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class vn extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const s2={type:"move"};class ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,l=null,c=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const T of e.hand.values()){const x=t.getJointPose(T,i),g=this._getHandJoint(p,T);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const m=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=m.position.distanceTo(v.position),M=.02,E=.005;p.inputState.pinching&&_>M+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=M-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,i),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(s2)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`;class l2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const o=new Rn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new cr({vertexShader:o2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new No(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c2 extends Es{constructor(e,t){super();const i=this;let o=null,l=1,c=null,d="local-floor",h=1,p=null,m=null,v=null,_=null,M=null,E=null;const T=new l2,x=t.getContextAttributes();let g=null,b=null;const A=[],w=[],U=new He;let I=null;const O=new ti;O.viewport=new Ht;const F=new ti;F.viewport=new Ht;const P=[O,F],R=new r2;let H=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let me=A[te];return me===void 0&&(me=new ch,A[te]=me),me.getTargetRaySpace()},this.getControllerGrip=function(te){let me=A[te];return me===void 0&&(me=new ch,A[te]=me),me.getGripSpace()},this.getHand=function(te){let me=A[te];return me===void 0&&(me=new ch,A[te]=me),me.getHandSpace()};function $(te){const me=w.indexOf(te.inputSource);if(me===-1)return;const ge=A[me];ge!==void 0&&(ge.update(te.inputSource,te.frame,p||c),ge.dispatchEvent({type:te.type,data:te.inputSource}))}function ue(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",ue),o.removeEventListener("inputsourceschange",pe);for(let te=0;te<A.length;te++){const me=w[te];me!==null&&(w[te]=null,A[te].disconnect(me))}H=null,J=null,T.reset(),e.setRenderTarget(g),M=null,_=null,v=null,o=null,b=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){l=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){d=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(te){p=te},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(te){if(o=te,o!==null){if(g=e.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",ue),o.addEventListener("inputsourceschange",pe),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(U),o.renderState.layers===void 0){const me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,me),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),b=new ys(M.framebufferWidth,M.framebufferHeight,{format:Ai,type:lr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let me=null,ge=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=x.stencil?Po:So,ge=x.stencil?Ro:_s);const Ae={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};v=new XRWebGLBinding(o,t),_=v.createProjectionLayer(Ae),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),b=new ys(_.textureWidth,_.textureHeight,{format:Ai,type:lr,depthTexture:new Lv(_.textureWidth,_.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),p=null,c=await o.requestReferenceSpace(d),Oe.setContext(o),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function pe(te){for(let me=0;me<te.removed.length;me++){const ge=te.removed[me],_e=w.indexOf(ge);_e>=0&&(w[_e]=null,A[_e].disconnect(ge))}for(let me=0;me<te.added.length;me++){const ge=te.added[me];let _e=w.indexOf(ge);if(_e===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=w.length){w.push(ge),_e=Ve;break}else if(w[Ve]===null){w[Ve]=ge,_e=Ve;break}if(_e===-1)break}const Ae=A[_e];Ae&&Ae.connect(ge)}}const ae=new B,fe=new B;function V(te,me,ge){ae.setFromMatrixPosition(me.matrixWorld),fe.setFromMatrixPosition(ge.matrixWorld);const _e=ae.distanceTo(fe),Ae=me.projectionMatrix.elements,Ve=ge.projectionMatrix.elements,it=Ae[14]/(Ae[10]-1),St=Ae[14]/(Ae[10]+1),Le=(Ae[9]+1)/Ae[5],at=(Ae[9]-1)/Ae[5],W=(Ae[8]-1)/Ae[0],ye=(Ve[8]+1)/Ve[0],xe=it*W,we=it*ye,be=_e/(-W+ye),Ze=be*-W;if(me.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ze),te.translateZ(be),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ae[10]===-1)te.projectionMatrix.copy(me.projectionMatrix),te.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Ue=it+be,D=St+be,L=xe-Ze,Z=we+(_e-Ze),ve=Le*St/D*Ue,K=at*St/D*Ue;te.projectionMatrix.makePerspective(L,Z,ve,K,Ue,D),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function se(te,me){me===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(me.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(o===null)return;let me=te.near,ge=te.far;T.texture!==null&&(T.depthNear>0&&(me=T.depthNear),T.depthFar>0&&(ge=T.depthFar)),R.near=F.near=O.near=me,R.far=F.far=O.far=ge,(H!==R.near||J!==R.far)&&(o.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,J=R.far),O.layers.mask=te.layers.mask|2,F.layers.mask=te.layers.mask|4,R.layers.mask=O.layers.mask|F.layers.mask;const _e=te.parent,Ae=R.cameras;se(R,_e);for(let Ve=0;Ve<Ae.length;Ve++)se(Ae[Ve],_e);Ae.length===2?V(R,O,F):R.projectionMatrix.copy(O.projectionMatrix),re(te,R,_e)};function re(te,me,ge){ge===null?te.matrix.copy(me.matrixWorld):(te.matrix.copy(ge.matrixWorld),te.matrix.invert(),te.matrix.multiply(me.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(me.projectionMatrix),te.projectionMatrixInverse.copy(me.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=cf*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(_===null&&M===null))return h},this.setFoveation=function(te){h=te,_!==null&&(_.fixedFoveation=te),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=te)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(R)};let z=null;function ie(te,me){if(m=me.getViewerPose(p||c),E=me,m!==null){const ge=m.views;M!==null&&(e.setRenderTargetFramebuffer(b,M.framebuffer),e.setRenderTarget(b));let _e=!1;ge.length!==R.cameras.length&&(R.cameras.length=0,_e=!0);for(let Ve=0;Ve<ge.length;Ve++){const it=ge[Ve];let St=null;if(M!==null)St=M.getViewport(it);else{const at=v.getViewSubImage(_,it);St=at.viewport,Ve===0&&(e.setRenderTargetTextures(b,at.colorTexture,_.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(b))}let Le=P[Ve];Le===void 0&&(Le=new ti,Le.layers.enable(Ve),Le.viewport=new Ht,P[Ve]=Le),Le.matrix.fromArray(it.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(it.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(St.x,St.y,St.width,St.height),Ve===0&&(R.matrix.copy(Le.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),_e===!0&&R.cameras.push(Le)}const Ae=o.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const Ve=v.getDepthInformation(ge[0]);Ve&&Ve.isValid&&Ve.texture&&T.init(e,Ve,o.renderState)}}for(let ge=0;ge<A.length;ge++){const _e=w[ge],Ae=A[ge];_e!==null&&Ae!==void 0&&Ae.update(_e,me,p||c)}z&&z(te,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),E=null}const Oe=new Rv;Oe.setAnimationLoop(ie),this.setAnimationLoop=function(te){z=te},this.dispose=function(){}}}const hs=new zi,u2=new It;function d2(s,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,bv(s)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function o(x,g,b,A,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(x,g):g.isMeshToonMaterial?(l(x,g),v(x,g)):g.isMeshPhongMaterial?(l(x,g),m(x,g)):g.isMeshStandardMaterial?(l(x,g),_(x,g),g.isMeshPhysicalMaterial&&M(x,g,w)):g.isMeshMatcapMaterial?(l(x,g),E(x,g)):g.isMeshDepthMaterial?l(x,g):g.isMeshDistanceMaterial?(l(x,g),T(x,g)):g.isMeshNormalMaterial?l(x,g):g.isLineBasicMaterial?(c(x,g),g.isLineDashedMaterial&&d(x,g)):g.isPointsMaterial?h(x,g,b,A):g.isSpriteMaterial?p(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Yn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Yn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const b=e.get(g),A=b.envMap,w=b.envMapRotation;A&&(x.envMap.value=A,hs.copy(w),hs.x*=-1,hs.y*=-1,hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),x.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(hs)),x.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function d(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function h(x,g,b,A){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*b,x.scale.value=A*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function p(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function m(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function v(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function _(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function M(x,g,b){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,g){g.matcap&&(x.matcap.value=g.matcap)}function T(x,g){const b=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function h2(s,e,t,i){let o={},l={},c=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(b,A){const w=A.program;i.uniformBlockBinding(b,w)}function p(b,A){let w=o[b.id];w===void 0&&(E(b),w=m(b),o[b.id]=w,b.addEventListener("dispose",x));const U=A.program;i.updateUBOMapping(b,U);const I=e.render.frame;l[b.id]!==I&&(_(b),l[b.id]=I)}function m(b){const A=v();b.__bindingPointIndex=A;const w=s.createBuffer(),U=b.__size,I=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,U,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,w),w}function v(){for(let b=0;b<d;b++)if(c.indexOf(b)===-1)return c.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(b){const A=o[b.id],w=b.uniforms,U=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let I=0,O=w.length;I<O;I++){const F=Array.isArray(w[I])?w[I]:[w[I]];for(let P=0,R=F.length;P<R;P++){const H=F[P];if(M(H,I,P,U)===!0){const J=H.__offset,$=Array.isArray(H.value)?H.value:[H.value];let ue=0;for(let pe=0;pe<$.length;pe++){const ae=$[pe],fe=T(ae);typeof ae=="number"||typeof ae=="boolean"?(H.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,J+ue,H.__data)):ae.isMatrix3?(H.__data[0]=ae.elements[0],H.__data[1]=ae.elements[1],H.__data[2]=ae.elements[2],H.__data[3]=0,H.__data[4]=ae.elements[3],H.__data[5]=ae.elements[4],H.__data[6]=ae.elements[5],H.__data[7]=0,H.__data[8]=ae.elements[6],H.__data[9]=ae.elements[7],H.__data[10]=ae.elements[8],H.__data[11]=0):(ae.toArray(H.__data,ue),ue+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,J,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(b,A,w,U){const I=b.value,O=A+"_"+w;if(U[O]===void 0)return typeof I=="number"||typeof I=="boolean"?U[O]=I:U[O]=I.clone(),!0;{const F=U[O];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return U[O]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function E(b){const A=b.uniforms;let w=0;const U=16;for(let O=0,F=A.length;O<F;O++){const P=Array.isArray(A[O])?A[O]:[A[O]];for(let R=0,H=P.length;R<H;R++){const J=P[R],$=Array.isArray(J.value)?J.value:[J.value];for(let ue=0,pe=$.length;ue<pe;ue++){const ae=$[ue],fe=T(ae),V=w%U,se=V%fe.boundary,re=V+se;w+=se,re!==0&&U-re<fe.storage&&(w+=U-re),J.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=w,w+=fe.storage}}}const I=w%U;return I>0&&(w+=U-I),b.__size=w,b.__cache={},this}function T(b){const A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),A}function x(b){const A=b.target;A.removeEventListener("dispose",x);const w=c.indexOf(A.__bindingPointIndex);c.splice(w,1),s.deleteBuffer(o[A.id]),delete o[A.id],delete l[A.id]}function g(){for(const b in o)s.deleteBuffer(o[b]);c=[],o={},l={}}return{bind:h,update:p,dispose:g}}class f2{constructor(e={}){const{canvas:t=t1(),context:i=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=c;const E=new Uint32Array(4),T=new Int32Array(4);let x=null,g=null;const b=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this.toneMapping=jr,this.toneMappingExposure=1;const w=this;let U=!1,I=0,O=0,F=null,P=-1,R=null;const H=new Ht,J=new Ht;let $=null;const ue=new vt(0);let pe=0,ae=t.width,fe=t.height,V=1,se=null,re=null;const z=new Ht(0,0,ae,fe),ie=new Ht(0,0,ae,fe);let Oe=!1;const te=new Df;let me=!1,ge=!1;const _e=new It,Ae=new It,Ve=new B,it=new Ht,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function at(){return F===null?V:1}let W=i;function ye(N,Y){return t.getContext(N,Y)}try{const N={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wf}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",je,!1),W===null){const Y="webgl2";if(W=ye(Y,N),W===null)throw ye(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let xe,we,be,Ze,Ue,D,L,Z,ve,K,Q,De,Pe,de,We,Ee,Me,Be,Ce,ze,qe,Ke,ft,j;function Ge(){xe=new xE(W),xe.init(),Ke=new i2(W,xe),we=new hE(W,xe,e,Ke),be=new e2(W,xe),we.reverseDepthBuffer&&_&&be.buffers.depth.setReversed(!0),Ze=new ME(W),Ue=new zw,D=new n2(W,xe,be,Ue,we,Ke,Ze),L=new pE(w),Z=new vE(w),ve=new C1(W),ft=new uE(W,ve),K=new _E(W,ve,Ze,ft),Q=new EE(W,K,ve,Ze),Ce=new SE(W,we,D),Ee=new fE(Ue),De=new kw(w,L,Z,xe,we,ft,Ee),Pe=new d2(w,Ue),de=new Hw,We=new $w(xe),Be=new cE(w,L,Z,be,Q,M,h),Me=new Jw(w,Q,we),j=new h2(W,Ze,we,be),ze=new dE(W,xe,Ze),qe=new yE(W,xe,Ze),Ze.programs=De.programs,w.capabilities=we,w.extensions=xe,w.properties=Ue,w.renderLists=de,w.shadowMap=Me,w.state=be,w.info=Ze}Ge();const he=new c2(w,W);this.xr=he,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const N=xe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=xe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(N){N!==void 0&&(V=N,this.setSize(ae,fe,!1))},this.getSize=function(N){return N.set(ae,fe)},this.setSize=function(N,Y,le=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=N,fe=Y,t.width=Math.floor(N*V),t.height=Math.floor(Y*V),le===!0&&(t.style.width=N+"px",t.style.height=Y+"px"),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(ae*V,fe*V).floor()},this.setDrawingBufferSize=function(N,Y,le){ae=N,fe=Y,V=le,t.width=Math.floor(N*le),t.height=Math.floor(Y*le),this.setViewport(0,0,N,Y)},this.getCurrentViewport=function(N){return N.copy(H)},this.getViewport=function(N){return N.copy(z)},this.setViewport=function(N,Y,le,ce){N.isVector4?z.set(N.x,N.y,N.z,N.w):z.set(N,Y,le,ce),be.viewport(H.copy(z).multiplyScalar(V).round())},this.getScissor=function(N){return N.copy(ie)},this.setScissor=function(N,Y,le,ce){N.isVector4?ie.set(N.x,N.y,N.z,N.w):ie.set(N,Y,le,ce),be.scissor(J.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(N){be.setScissorTest(Oe=N)},this.setOpaqueSort=function(N){se=N},this.setTransparentSort=function(N){re=N},this.getClearColor=function(N){return N.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(N=!0,Y=!0,le=!0){let ce=0;if(N){let q=!1;if(F!==null){const ke=F.texture.format;q=ke===Lf||ke===Pf||ke===Rf}if(q){const ke=F.texture.type,Ie=ke===lr||ke===_s||ke===Da||ke===Ro||ke===bf||ke===Af,rt=Be.getClearColor(),tt=Be.getClearAlpha(),pt=rt.r,gt=rt.g,st=rt.b;Ie?(E[0]=pt,E[1]=gt,E[2]=st,E[3]=tt,W.clearBufferuiv(W.COLOR,0,E)):(T[0]=pt,T[1]=gt,T[2]=st,T[3]=tt,W.clearBufferiv(W.COLOR,0,T))}else ce|=W.COLOR_BUFFER_BIT}Y&&(ce|=W.DEPTH_BUFFER_BIT),le&&(ce|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",je,!1),de.dispose(),We.dispose(),Ue.dispose(),L.dispose(),Z.dispose(),Q.dispose(),ft.dispose(),j.dispose(),De.dispose(),he.dispose(),he.removeEventListener("sessionstart",bs),he.removeEventListener("sessionend",hr),Vi.stop()};function Se(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function $e(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const N=Ze.autoReset,Y=Me.enabled,le=Me.autoUpdate,ce=Me.needsUpdate,q=Me.type;Ge(),Ze.autoReset=N,Me.enabled=Y,Me.autoUpdate=le,Me.needsUpdate=ce,Me.type=q}function je(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function dt(N){const Y=N.target;Y.removeEventListener("dispose",dt),Ot(Y)}function Ot(N){Jt(N),Ue.remove(N)}function Jt(N){const Y=Ue.get(N).programs;Y!==void 0&&(Y.forEach(function(le){De.releaseProgram(le)}),N.isShaderMaterial&&De.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,le,ce,q,ke){Y===null&&(Y=St);const Ie=q.isMesh&&q.matrixWorld.determinant()<0,rt=Ga(N,Y,le,ce,q);be.setMaterial(ce,Ie);let tt=le.index,pt=1;if(ce.wireframe===!0){if(tt=K.getWireframeAttribute(le),tt===void 0)return;pt=2}const gt=le.drawRange,st=le.attributes.position;let Tt=gt.start*pt,Dt=(gt.start+gt.count)*pt;ke!==null&&(Tt=Math.max(Tt,ke.start*pt),Dt=Math.min(Dt,(ke.start+ke.count)*pt)),tt!==null?(Tt=Math.max(Tt,0),Dt=Math.min(Dt,tt.count)):st!=null&&(Tt=Math.max(Tt,0),Dt=Math.min(Dt,st.count));const wt=Dt-Tt;if(wt<0||wt===1/0)return;ft.setup(q,ce,rt,le,tt);let Mn,xt=ze;if(tt!==null&&(Mn=ve.get(tt),xt=qe,xt.setIndex(Mn)),q.isMesh)ce.wireframe===!0?(be.setLineWidth(ce.wireframeLinewidth*at()),xt.setMode(W.LINES)):xt.setMode(W.TRIANGLES);else if(q.isLine){let lt=ce.linewidth;lt===void 0&&(lt=1),be.setLineWidth(lt*at()),q.isLineSegments?xt.setMode(W.LINES):q.isLineLoop?xt.setMode(W.LINE_LOOP):xt.setMode(W.LINE_STRIP)}else q.isPoints?xt.setMode(W.POINTS):q.isSprite&&xt.setMode(W.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)xt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const lt=q._multiDrawStarts,pi=q._multiDrawCounts,Pt=q._multiDrawCount,Sn=tt?ve.get(tt).bytesPerElement:1,mi=Ue.get(ce).currentProgram.getUniforms();for(let sn=0;sn<Pt;sn++)mi.setValue(W,"_gl_DrawID",sn),xt.render(lt[sn]/Sn,pi[sn])}else if(q.isInstancedMesh)xt.renderInstances(Tt,wt,q.count);else if(le.isInstancedBufferGeometry){const lt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,pi=Math.min(le.instanceCount,lt);xt.renderInstances(Tt,wt,pi)}else xt.render(Tt,wt)};function Et(N,Y,le){N.transparent===!0&&N.side===gn&&N.forceSinglePass===!1?(N.side=Yn,N.needsUpdate=!0,As(N,Y,le),N.side=Wr,N.needsUpdate=!0,As(N,Y,le),N.side=gn):As(N,Y,le)}this.compile=function(N,Y,le=null){le===null&&(le=N),g=We.get(le),g.init(Y),A.push(g),le.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),N!==le&&N.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();const ce=new Set;return N.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ke=q.material;if(ke)if(Array.isArray(ke))for(let Ie=0;Ie<ke.length;Ie++){const rt=ke[Ie];Et(rt,le,q),ce.add(rt)}else Et(ke,le,q),ce.add(ke)}),A.pop(),g=null,ce},this.compileAsync=function(N,Y,le=null){const ce=this.compile(N,Y,le);return new Promise(q=>{function ke(){if(ce.forEach(function(Ie){Ue.get(Ie).currentProgram.isReady()&&ce.delete(Ie)}),ce.size===0){q(N);return}setTimeout(ke,10)}xe.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let On=null;function Pn(N){On&&On(N)}function bs(){Vi.stop()}function hr(){Vi.start()}const Vi=new Rv;Vi.setAnimationLoop(Pn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(N){On=N,he.setAnimationLoop(N),N===null?Vi.stop():Vi.start()},he.addEventListener("sessionstart",bs),he.addEventListener("sessionend",hr),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(Y),Y=he.getCamera()),N.isScene===!0&&N.onBeforeRender(w,N,Y,F),g=We.get(N,A.length),g.init(Y),A.push(g),Ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),te.setFromProjectionMatrix(Ae),ge=this.localClippingEnabled,me=Ee.init(this.clippingPlanes,ge),x=de.get(N,b.length),x.init(),b.push(x),he.enabled===!0&&he.isPresenting===!0){const ke=w.xr.getDepthSensingMesh();ke!==null&&Gi(ke,Y,-1/0,w.sortObjects)}Gi(N,Y,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(se,re),Le=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Le&&Be.addToRenderList(x,N),this.info.render.frame++,me===!0&&Ee.beginShadows();const le=g.state.shadowsArray;Me.render(le,N,Y),me===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const ce=x.opaque,q=x.transmissive;if(g.setupLights(),Y.isArrayCamera){const ke=Y.cameras;if(q.length>0)for(let Ie=0,rt=ke.length;Ie<rt;Ie++){const tt=ke[Ie];Yr(ce,q,N,tt)}Le&&Be.render(N);for(let Ie=0,rt=ke.length;Ie<rt;Ie++){const tt=ke[Ie];$r(x,N,tt,tt.viewport)}}else q.length>0&&Yr(ce,q,N,Y),Le&&Be.render(N),$r(x,N,Y);F!==null&&(D.updateMultisampleRenderTarget(F),D.updateRenderTargetMipmap(F)),N.isScene===!0&&N.onAfterRender(w,N,Y),ft.resetDefaultState(),P=-1,R=null,A.pop(),A.length>0?(g=A[A.length-1],me===!0&&Ee.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function Gi(N,Y,le,ce){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)le=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)g.pushLight(N),N.castShadow&&g.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||te.intersectsSprite(N)){ce&&it.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ae);const Ie=Q.update(N),rt=N.material;rt.visible&&x.push(N,Ie,rt,le,it.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||te.intersectsObject(N))){const Ie=Q.update(N),rt=N.material;if(ce&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),it.copy(N.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),it.copy(Ie.boundingSphere.center)),it.applyMatrix4(N.matrixWorld).applyMatrix4(Ae)),Array.isArray(rt)){const tt=Ie.groups;for(let pt=0,gt=tt.length;pt<gt;pt++){const st=tt[pt],Tt=rt[st.materialIndex];Tt&&Tt.visible&&x.push(N,Ie,Tt,le,it.z,st)}}else rt.visible&&x.push(N,Ie,rt,le,it.z,null)}}const ke=N.children;for(let Ie=0,rt=ke.length;Ie<rt;Ie++)Gi(ke[Ie],Y,le,ce)}function $r(N,Y,le,ce){const q=N.opaque,ke=N.transmissive,Ie=N.transparent;g.setupLightsView(le),me===!0&&Ee.setGlobalState(w.clippingPlanes,le),ce&&be.viewport(H.copy(ce)),q.length>0&&fr(q,Y,le),ke.length>0&&fr(ke,Y,le),Ie.length>0&&fr(Ie,Y,le),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Yr(N,Y,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ce.id]===void 0&&(g.state.transmissionRenderTarget[ce.id]=new ys(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?za:lr,minFilter:vs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const ke=g.state.transmissionRenderTarget[ce.id],Ie=ce.viewport||H;ke.setSize(Ie.z,Ie.w);const rt=w.getRenderTarget();w.setRenderTarget(ke),w.getClearColor(ue),pe=w.getClearAlpha(),pe<1&&w.setClearColor(16777215,.5),w.clear(),Le&&Be.render(le);const tt=w.toneMapping;w.toneMapping=jr;const pt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),g.setupLightsView(ce),me===!0&&Ee.setGlobalState(w.clippingPlanes,ce),fr(N,le,ce),D.updateMultisampleRenderTarget(ke),D.updateRenderTargetMipmap(ke),xe.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let st=0,Tt=Y.length;st<Tt;st++){const Dt=Y[st],wt=Dt.object,Mn=Dt.geometry,xt=Dt.material,lt=Dt.group;if(xt.side===gn&&wt.layers.test(ce.layers)){const pi=xt.side;xt.side=Yn,xt.needsUpdate=!0,Ha(wt,le,ce,Mn,xt,lt),xt.side=pi,xt.needsUpdate=!0,gt=!0}}gt===!0&&(D.updateMultisampleRenderTarget(ke),D.updateRenderTargetMipmap(ke))}w.setRenderTarget(rt),w.setClearColor(ue,pe),pt!==void 0&&(ce.viewport=pt),w.toneMapping=tt}function fr(N,Y,le){const ce=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,ke=N.length;q<ke;q++){const Ie=N[q],rt=Ie.object,tt=Ie.geometry,pt=ce===null?Ie.material:ce,gt=Ie.group;rt.layers.test(le.layers)&&Ha(rt,Y,le,tt,pt,gt)}}function Ha(N,Y,le,ce,q,ke){N.onBeforeRender(w,Y,le,ce,q,ke),N.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),q.onBeforeRender(w,Y,le,ce,N,ke),q.transparent===!0&&q.side===gn&&q.forceSinglePass===!1?(q.side=Yn,q.needsUpdate=!0,w.renderBufferDirect(le,Y,ce,q,N,ke),q.side=Wr,q.needsUpdate=!0,w.renderBufferDirect(le,Y,ce,q,N,ke),q.side=gn):w.renderBufferDirect(le,Y,ce,q,N,ke),N.onAfterRender(w,Y,le,ce,q,ke)}function As(N,Y,le){Y.isScene!==!0&&(Y=St);const ce=Ue.get(N),q=g.state.lights,ke=g.state.shadowsArray,Ie=q.state.version,rt=De.getParameters(N,q.state,ke,Y,le),tt=De.getProgramCacheKey(rt);let pt=ce.programs;ce.environment=N.isMeshStandardMaterial?Y.environment:null,ce.fog=Y.fog,ce.envMap=(N.isMeshStandardMaterial?Z:L).get(N.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,pt===void 0&&(N.addEventListener("dispose",dt),pt=new Map,ce.programs=pt);let gt=pt.get(tt);if(gt!==void 0){if(ce.currentProgram===gt&&ce.lightsStateVersion===Ie)return Ci(N,rt),gt}else rt.uniforms=De.getUniforms(N),N.onBeforeCompile(rt,w),gt=De.acquireProgram(rt,tt),pt.set(tt,gt),ce.uniforms=rt.uniforms;const st=ce.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(st.clippingPlanes=Ee.uniform),Ci(N,rt),ce.needsLights=Kc(N),ce.lightsStateVersion=Ie,ce.needsLights&&(st.ambientLightColor.value=q.state.ambient,st.lightProbe.value=q.state.probe,st.directionalLights.value=q.state.directional,st.directionalLightShadows.value=q.state.directionalShadow,st.spotLights.value=q.state.spot,st.spotLightShadows.value=q.state.spotShadow,st.rectAreaLights.value=q.state.rectArea,st.ltc_1.value=q.state.rectAreaLTC1,st.ltc_2.value=q.state.rectAreaLTC2,st.pointLights.value=q.state.point,st.pointLightShadows.value=q.state.pointShadow,st.hemisphereLights.value=q.state.hemi,st.directionalShadowMap.value=q.state.directionalShadowMap,st.directionalShadowMatrix.value=q.state.directionalShadowMatrix,st.spotShadowMap.value=q.state.spotShadowMap,st.spotLightMatrix.value=q.state.spotLightMatrix,st.spotLightMap.value=q.state.spotLightMap,st.pointShadowMap.value=q.state.pointShadowMap,st.pointShadowMatrix.value=q.state.pointShadowMatrix),ce.currentProgram=gt,ce.uniformsList=null,gt}function Va(N){if(N.uniformsList===null){const Y=N.currentProgram.getUniforms();N.uniformsList=Ic.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function Ci(N,Y){const le=Ue.get(N);le.outputColorSpace=Y.outputColorSpace,le.batching=Y.batching,le.batchingColor=Y.batchingColor,le.instancing=Y.instancing,le.instancingColor=Y.instancingColor,le.instancingMorph=Y.instancingMorph,le.skinning=Y.skinning,le.morphTargets=Y.morphTargets,le.morphNormals=Y.morphNormals,le.morphColors=Y.morphColors,le.morphTargetsCount=Y.morphTargetsCount,le.numClippingPlanes=Y.numClippingPlanes,le.numIntersection=Y.numClipIntersection,le.vertexAlphas=Y.vertexAlphas,le.vertexTangents=Y.vertexTangents,le.toneMapping=Y.toneMapping}function Ga(N,Y,le,ce,q){Y.isScene!==!0&&(Y=St),D.resetTextureUnits();const ke=Y.fog,Ie=ce.isMeshStandardMaterial?Y.environment:null,rt=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Do,tt=(ce.isMeshStandardMaterial?Z:L).get(ce.envMap||Ie),pt=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,gt=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),st=!!le.morphAttributes.position,Tt=!!le.morphAttributes.normal,Dt=!!le.morphAttributes.color;let wt=jr;ce.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(wt=w.toneMapping);const Mn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,xt=Mn!==void 0?Mn.length:0,lt=Ue.get(ce),pi=g.state.lights;if(me===!0&&(ge===!0||N!==R)){const Ln=N===R&&ce.id===P;Ee.setState(ce,N,Ln)}let Pt=!1;ce.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==pi.state.version||lt.outputColorSpace!==rt||q.isBatchedMesh&&lt.batching===!1||!q.isBatchedMesh&&lt.batching===!0||q.isBatchedMesh&&lt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&lt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&lt.instancing===!1||!q.isInstancedMesh&&lt.instancing===!0||q.isSkinnedMesh&&lt.skinning===!1||!q.isSkinnedMesh&&lt.skinning===!0||q.isInstancedMesh&&lt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&lt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&lt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&lt.instancingMorph===!1&&q.morphTexture!==null||lt.envMap!==tt||ce.fog===!0&&lt.fog!==ke||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==Ee.numPlanes||lt.numIntersection!==Ee.numIntersection)||lt.vertexAlphas!==pt||lt.vertexTangents!==gt||lt.morphTargets!==st||lt.morphNormals!==Tt||lt.morphColors!==Dt||lt.toneMapping!==wt||lt.morphTargetsCount!==xt)&&(Pt=!0):(Pt=!0,lt.__version=ce.version);let Sn=lt.currentProgram;Pt===!0&&(Sn=As(ce,Y,q));let mi=!1,sn=!1,Ri=!1;const Vt=Sn.getUniforms(),ri=lt.uniforms;if(be.useProgram(Sn.program)&&(mi=!0,sn=!0,Ri=!0),ce.id!==P&&(P=ce.id,sn=!0),mi||R!==N){be.buffers.depth.getReversed()?(_e.copy(N.projectionMatrix),i1(_e),r1(_e),Vt.setValue(W,"projectionMatrix",_e)):Vt.setValue(W,"projectionMatrix",N.projectionMatrix),Vt.setValue(W,"viewMatrix",N.matrixWorldInverse);const si=Vt.map.cameraPosition;si!==void 0&&si.setValue(W,Ve.setFromMatrixPosition(N.matrixWorld)),we.logarithmicDepthBuffer&&Vt.setValue(W,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Vt.setValue(W,"isOrthographic",N.isOrthographicCamera===!0),R!==N&&(R=N,sn=!0,Ri=!0)}if(q.isSkinnedMesh){Vt.setOptional(W,q,"bindMatrix"),Vt.setOptional(W,q,"bindMatrixInverse");const Ln=q.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Vt.setValue(W,"boneTexture",Ln.boneTexture,D))}q.isBatchedMesh&&(Vt.setOptional(W,q,"batchingTexture"),Vt.setValue(W,"batchingTexture",q._matricesTexture,D),Vt.setOptional(W,q,"batchingIdTexture"),Vt.setValue(W,"batchingIdTexture",q._indirectTexture,D),Vt.setOptional(W,q,"batchingColorTexture"),q._colorsTexture!==null&&Vt.setValue(W,"batchingColorTexture",q._colorsTexture,D));const ji=le.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&Ce.update(q,le,Sn),(sn||lt.receiveShadow!==q.receiveShadow)&&(lt.receiveShadow=q.receiveShadow,Vt.setValue(W,"receiveShadow",q.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(ri.envMap.value=tt,ri.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&Y.environment!==null&&(ri.envMapIntensity.value=Y.environmentIntensity),sn&&(Vt.setValue(W,"toneMappingExposure",w.toneMappingExposure),lt.needsLights&&ja(ri,Ri),ke&&ce.fog===!0&&Pe.refreshFogUniforms(ri,ke),Pe.refreshMaterialUniforms(ri,ce,V,fe,g.state.transmissionRenderTarget[N.id]),Ic.upload(W,Va(lt),ri,D)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Ic.upload(W,Va(lt),ri,D),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Vt.setValue(W,"center",q.center),Vt.setValue(W,"modelViewMatrix",q.modelViewMatrix),Vt.setValue(W,"normalMatrix",q.normalMatrix),Vt.setValue(W,"modelMatrix",q.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const Ln=ce.uniformsGroups;for(let si=0,Fn=Ln.length;si<Fn;si++){const Wa=Ln[si];j.update(Wa,Sn),j.bind(Wa,Sn)}}return Sn}function ja(N,Y){N.ambientLightColor.needsUpdate=Y,N.lightProbe.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function Kc(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(N,Y,le){Ue.get(N.texture).__webglTexture=Y,Ue.get(N.depthTexture).__webglTexture=le;const ce=Ue.get(N);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Y){const le=Ue.get(N);le.__webglFramebuffer=Y,le.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,le=0){F=N,I=Y,O=le;let ce=!0,q=null,ke=!1,Ie=!1;if(N){const tt=Ue.get(N);if(tt.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(W.FRAMEBUFFER,null),ce=!1;else if(tt.__webglFramebuffer===void 0)D.setupRenderTarget(N);else if(tt.__hasExternalTextures)D.rebindTextures(N,Ue.get(N.texture).__webglTexture,Ue.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const st=N.depthTexture;if(tt.__boundDepthTexture!==st){if(st!==null&&Ue.has(st)&&(N.width!==st.image.width||N.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(N)}}const pt=N.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Ie=!0);const gt=Ue.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(gt[Y])?q=gt[Y][le]:q=gt[Y],ke=!0):N.samples>0&&D.useMultisampledRTT(N)===!1?q=Ue.get(N).__webglMultisampledFramebuffer:Array.isArray(gt)?q=gt[le]:q=gt,H.copy(N.viewport),J.copy(N.scissor),$=N.scissorTest}else H.copy(z).multiplyScalar(V).floor(),J.copy(ie).multiplyScalar(V).floor(),$=Oe;if(be.bindFramebuffer(W.FRAMEBUFFER,q)&&ce&&be.drawBuffers(N,q),be.viewport(H),be.scissor(J),be.setScissorTest($),ke){const tt=Ue.get(N.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,tt.__webglTexture,le)}else if(Ie){const tt=Ue.get(N.texture),pt=Y||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,tt.__webglTexture,le||0,pt)}P=-1},this.readRenderTargetPixels=function(N,Y,le,ce,q,ke,Ie){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=Ue.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ie!==void 0&&(rt=rt[Ie]),rt){be.bindFramebuffer(W.FRAMEBUFFER,rt);try{const tt=N.texture,pt=tt.format,gt=tt.type;if(!we.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-ce&&le>=0&&le<=N.height-q&&W.readPixels(Y,le,ce,q,Ke.convert(pt),Ke.convert(gt),ke)}finally{const tt=F!==null?Ue.get(F).__webglFramebuffer:null;be.bindFramebuffer(W.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(N,Y,le,ce,q,ke,Ie){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=Ue.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ie!==void 0&&(rt=rt[Ie]),rt){const tt=N.texture,pt=tt.format,gt=tt.type;if(!we.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=N.width-ce&&le>=0&&le<=N.height-q){be.bindFramebuffer(W.FRAMEBUFFER,rt);const st=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,st),W.bufferData(W.PIXEL_PACK_BUFFER,ke.byteLength,W.STREAM_READ),W.readPixels(Y,le,ce,q,Ke.convert(pt),Ke.convert(gt),0);const Tt=F!==null?Ue.get(F).__webglFramebuffer:null;be.bindFramebuffer(W.FRAMEBUFFER,Tt);const Dt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await n1(W,Dt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,st),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ke),W.deleteBuffer(st),W.deleteSync(Dt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Y=null,le=0){N.isTexture!==!0&&(ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,N=arguments[1]);const ce=Math.pow(2,-le),q=Math.floor(N.image.width*ce),ke=Math.floor(N.image.height*ce),Ie=Y!==null?Y.x:0,rt=Y!==null?Y.y:0;D.setTexture2D(N,0),W.copyTexSubImage2D(W.TEXTURE_2D,le,0,0,Ie,rt,q,ke),be.unbindTexture()},this.copyTextureToTexture=function(N,Y,le=null,ce=null,q=0){N.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,N=arguments[1],Y=arguments[2],q=arguments[3]||0,le=null);let ke,Ie,rt,tt,pt,gt,st,Tt,Dt;const wt=N.isCompressedTexture?N.mipmaps[q]:N.image;le!==null?(ke=le.max.x-le.min.x,Ie=le.max.y-le.min.y,rt=le.isBox3?le.max.z-le.min.z:1,tt=le.min.x,pt=le.min.y,gt=le.isBox3?le.min.z:0):(ke=wt.width,Ie=wt.height,rt=wt.depth||1,tt=0,pt=0,gt=0),ce!==null?(st=ce.x,Tt=ce.y,Dt=ce.z):(st=0,Tt=0,Dt=0);const Mn=Ke.convert(Y.format),xt=Ke.convert(Y.type);let lt;Y.isData3DTexture?(D.setTexture3D(Y,0),lt=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),lt=W.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),lt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);const pi=W.getParameter(W.UNPACK_ROW_LENGTH),Pt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Sn=W.getParameter(W.UNPACK_SKIP_PIXELS),mi=W.getParameter(W.UNPACK_SKIP_ROWS),sn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,wt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,wt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,tt),W.pixelStorei(W.UNPACK_SKIP_ROWS,pt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,gt);const Ri=N.isDataArrayTexture||N.isData3DTexture,Vt=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){const ri=Ue.get(N),ji=Ue.get(Y),Ln=Ue.get(ri.__renderTarget),si=Ue.get(ji.__renderTarget);be.bindFramebuffer(W.READ_FRAMEBUFFER,Ln.__webglFramebuffer),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let Fn=0;Fn<rt;Fn++)Ri&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,q,gt+Fn),N.isDepthTexture?(Vt&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.get(Y).__webglTexture,q,Dt+Fn),W.blitFramebuffer(tt,pt,ke,Ie,st,Tt,ke,Ie,W.DEPTH_BUFFER_BIT,W.NEAREST)):Vt?W.copyTexSubImage3D(lt,q,st,Tt,Dt+Fn,tt,pt,ke,Ie):W.copyTexSubImage2D(lt,q,st,Tt,Dt+Fn,tt,pt,ke,Ie);be.bindFramebuffer(W.READ_FRAMEBUFFER,null),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Vt?N.isDataTexture||N.isData3DTexture?W.texSubImage3D(lt,q,st,Tt,Dt,ke,Ie,rt,Mn,xt,wt.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(lt,q,st,Tt,Dt,ke,Ie,rt,Mn,wt.data):W.texSubImage3D(lt,q,st,Tt,Dt,ke,Ie,rt,Mn,xt,wt):N.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,st,Tt,ke,Ie,Mn,xt,wt.data):N.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,st,Tt,wt.width,wt.height,Mn,wt.data):W.texSubImage2D(W.TEXTURE_2D,q,st,Tt,ke,Ie,Mn,xt,wt);W.pixelStorei(W.UNPACK_ROW_LENGTH,pi),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Pt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Sn),W.pixelStorei(W.UNPACK_SKIP_ROWS,mi),W.pixelStorei(W.UNPACK_SKIP_IMAGES,sn),q===0&&Y.generateMipmaps&&W.generateMipmap(lt),be.unbindTexture()},this.copyTextureToTexture3D=function(N,Y,le=null,ce=null,q=0){return N.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,N=arguments[2],Y=arguments[3],q=arguments[4]||0),ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,Y,le,ce,q)},this.initRenderTarget=function(N){Ue.get(N).__webglFramebuffer===void 0&&D.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?D.setTextureCube(N,0):N.isData3DTexture?D.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?D.setTexture2DArray(N,0):D.setTexture2D(N,0),be.unbindTexture()},this.resetState=function(){I=0,O=0,F=null,be.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}class Uf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(e),this.density=t}clone(){return new Uf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class p2 extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class m2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lf,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[i+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=or()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=or()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new B;class Bc{constructor(e,t,i,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),o=zt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=o,this}setXYZW(e,t,i,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),o=zt(o,this.array),l=zt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const o=i*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new ii(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Bc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const o=i*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ov extends Xr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let uo;const va=new B,ho=new B,fo=new B,po=new He,xa=new He,Fv=new It,pc=new B,_a=new B,mc=new B,x0=new He,uh=new He,_0=new He;class g2 extends en{constructor(e=new Ov){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new tn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new m2(t,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new Bc(i,3,0,!1)),uo.setAttribute("uv",new Bc(i,2,3,!1))}this.geometry=uo,this.material=e,this.center=new He(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),Fv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-fo.z);const i=this.material.rotation;let o,l;i!==0&&(l=Math.cos(i),o=Math.sin(i));const c=this.center;gc(pc.set(-.5,-.5,0),fo,c,ho,o,l),gc(_a.set(.5,-.5,0),fo,c,ho,o,l),gc(mc.set(.5,.5,0),fo,c,ho,o,l),x0.set(0,0),uh.set(1,0),_0.set(1,1);let d=e.ray.intersectTriangle(pc,_a,mc,!1,va);if(d===null&&(gc(_a.set(-.5,.5,0),fo,c,ho,o,l),uh.set(0,1),d=e.ray.intersectTriangle(pc,mc,_a,!1,va),d===null))return;const h=e.ray.origin.distanceTo(va);h<e.near||h>e.far||t.push({distance:h,point:va.clone(),uv:fi.getInterpolation(va,pc,_a,mc,x0,uh,_0,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function gc(s,e,t,i,o,l){po.subVectors(s,t).addScalar(.5).multiply(i),o!==void 0?(xa.x=l*po.x-o*po.y,xa.y=o*po.x+l*po.y):xa.copy(po),s.copy(e),s.x+=xa.x,s.y+=xa.y,s.applyMatrix4(Fv)}class v2 extends Rn{constructor(e=null,t=1,i=1,o,l,c,d,h,p=ni,m=ni,v,_){super(null,c,d,h,p,m,o,l,v,_),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class y0 extends ii{constructor(e,t,i,o=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new It,M0=new It,vc=[],S0=new ws,x2=new It,ya=new ht,Ma=new Ts;class dh extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new y0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,x2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ws),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),S0.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(S0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Ma.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,o=this.morphTexture.source.data.data,l=i.length+1,c=e*l+1;for(let d=0;d<i.length;d++)i[d]=o[c+d]}raycast(e,t){const i=this.matrixWorld,o=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,mo),M0.multiplyMatrices(i,mo),ya.matrixWorld=M0,ya.raycast(e,vc);for(let c=0,d=vc.length;c<d;c++){const h=vc[c];h.instanceId=l,h.object=this,t.push(h)}vc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new y0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new v2(new Float32Array(o*this.count),o,this.count,Cf,ki));const l=this.morphTexture.source.data.data;let c=0;for(let p=0;p<i.length;p++)c+=i[p];const d=this.geometry.morphTargetsRelative?1:1-c,h=o*e;l[h]=d,l.set(i,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Of extends Xr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Hc=new B,Vc=new B,E0=new It,Sa=new Ba,xc=new Ts,hh=new B,w0=new B;class kv extends en{constructor(e=new tn,t=new Of){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,l=t.count;o<l;o++)Hc.fromBufferAttribute(t,o-1),Vc.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Hc.distanceTo(Vc);e.setAttribute("lineDistance",new bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(o),xc.radius+=l,e.ray.intersectsSphere(xc)===!1)return;E0.copy(o).invert(),Sa.copy(e.ray).applyMatrix4(E0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=this.isLineSegments?2:1,m=i.index,_=i.attributes.position;if(m!==null){const M=Math.max(0,c.start),E=Math.min(m.count,c.start+c.count);for(let T=M,x=E-1;T<x;T+=p){const g=m.getX(T),b=m.getX(T+1),A=_c(this,e,Sa,h,g,b);A&&t.push(A)}if(this.isLineLoop){const T=m.getX(E-1),x=m.getX(M),g=_c(this,e,Sa,h,T,x);g&&t.push(g)}}else{const M=Math.max(0,c.start),E=Math.min(_.count,c.start+c.count);for(let T=M,x=E-1;T<x;T+=p){const g=_c(this,e,Sa,h,T,T+1);g&&t.push(g)}if(this.isLineLoop){const T=_c(this,e,Sa,h,E-1,M);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function _c(s,e,t,i,o,l){const c=s.geometry.attributes.position;if(Hc.fromBufferAttribute(c,o),Vc.fromBufferAttribute(c,l),t.distanceSqToSegment(Hc,Vc,hh,w0)>i)return;hh.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(hh);if(!(h<e.near||h>e.far))return{distance:h,point:w0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const T0=new B,b0=new B;class _2 extends kv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let o=0,l=t.count;o<l;o+=2)T0.fromBufferAttribute(t,o),b0.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+T0.distanceTo(b0);e.setAttribute("lineDistance",new bt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zv extends Xr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const A0=new It,df=new Ba,yc=new Ts,Mc=new B;class y2 extends en{constructor(e=new tn,t=new zv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(o),yc.radius+=l,e.ray.intersectsSphere(yc)===!1)return;A0.copy(o).invert(),df.copy(e.ray).applyMatrix4(A0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=i.index,v=i.attributes.position;if(p!==null){const _=Math.max(0,c.start),M=Math.min(p.count,c.start+c.count);for(let E=_,T=M;E<T;E++){const x=p.getX(E);Mc.fromBufferAttribute(v,x),C0(Mc,x,h,o,e,t,this)}}else{const _=Math.max(0,c.start),M=Math.min(v.count,c.start+c.count);for(let E=_,T=M;E<T;E++)Mc.fromBufferAttribute(v,E),C0(Mc,E,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function C0(s,e,t,i,o,l,c){const d=df.distanceSqToPoint(s);if(d<t){const h=new B;df.closestPointToPoint(s,h),h.applyMatrix4(i);const p=o.ray.origin.distanceTo(h);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class M2 extends Rn{constructor(e,t,i,o,l,c,d,h,p){super(e,t,i,o,l,c,d,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,o=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)i=this.getPoint(c/e),l+=i.distanceTo(o),t.push(l),o=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let o=0;const l=i.length;let c;t?c=t:c=e*i[l-1];let d=0,h=l-1,p;for(;d<=h;)if(o=Math.floor(d+(h-d)/2),p=i[o]-c,p<0)d=o+1;else if(p>0)h=o-1;else{h=o;break}if(o=h,i[o]===c)return o/(l-1);const m=i[o],_=i[o+1]-m,M=(c-m)/_;return(o+M)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const c=this.getPoint(o),d=this.getPoint(l),h=t||(c.isVector2?new He:new B);return h.copy(d).sub(c).normalize(),h}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new B,o=[],l=[],c=[],d=new B,h=new It;for(let M=0;M<=e;M++){const E=M/e;o[M]=this.getTangentAt(E,new B)}l[0]=new B,c[0]=new B;let p=Number.MAX_VALUE;const m=Math.abs(o[0].x),v=Math.abs(o[0].y),_=Math.abs(o[0].z);m<=p&&(p=m,i.set(1,0,0)),v<=p&&(p=v,i.set(0,1,0)),_<=p&&i.set(0,0,1),d.crossVectors(o[0],i).normalize(),l[0].crossVectors(o[0],d),c[0].crossVectors(o[0],l[0]);for(let M=1;M<=e;M++){if(l[M]=l[M-1].clone(),c[M]=c[M-1].clone(),d.crossVectors(o[M-1],o[M]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(yn(o[M-1].dot(o[M]),-1,1));l[M].applyMatrix4(h.makeRotationAxis(d,E))}c[M].crossVectors(o[M],l[M])}if(t===!0){let M=Math.acos(yn(l[0].dot(l[e]),-1,1));M/=e,o[0].dot(d.crossVectors(l[0],l[e]))>0&&(M=-M);for(let E=1;E<=e;E++)l[E].applyMatrix4(h.makeRotationAxis(o[E],M*E)),c[E].crossVectors(o[E],l[E])}return{tangents:o,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ff extends Hi{constructor(e=0,t=0,i=1,o=1,l=0,c=Math.PI*2,d=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=d,this.aRotation=h}getPoint(e,t=new He){const i=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(c?l=0:l=o),this.aClockwise===!0&&!c&&(l===o?l=-o:l=l-o);const d=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const m=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=h-this.aX,M=p-this.aY;h=_*m-M*v+this.aX,p=_*v+M*m+this.aY}return i.set(h,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class S2 extends Ff{constructor(e,t,i,o,l,c){super(e,t,i,i,o,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function kf(){let s=0,e=0,t=0,i=0;function o(l,c,d,h){s=l,e=d,t=-3*l+3*c-2*d-h,i=2*l-2*c+d+h}return{initCatmullRom:function(l,c,d,h,p){o(c,d,p*(d-l),p*(h-c))},initNonuniformCatmullRom:function(l,c,d,h,p,m,v){let _=(c-l)/p-(d-l)/(p+m)+(d-c)/m,M=(d-c)/m-(h-c)/(m+v)+(h-d)/v;_*=m,M*=m,o(c,d,_,M)},calc:function(l){const c=l*l,d=c*l;return s+e*l+t*c+i*d}}}const Sc=new B,fh=new kf,ph=new kf,mh=new kf;class hf extends Hi{constructor(e=[],t=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=o}getPoint(e,t=new B){const i=t,o=this.points,l=o.length,c=(l-(this.closed?0:1))*e;let d=Math.floor(c),h=c-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let p,m;this.closed||d>0?p=o[(d-1)%l]:(Sc.subVectors(o[0],o[1]).add(o[0]),p=Sc);const v=o[d%l],_=o[(d+1)%l];if(this.closed||d+2<l?m=o[(d+2)%l]:(Sc.subVectors(o[l-1],o[l-2]).add(o[l-1]),m=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(v),M),T=Math.pow(v.distanceToSquared(_),M),x=Math.pow(_.distanceToSquared(m),M);T<1e-4&&(T=1),E<1e-4&&(E=T),x<1e-4&&(x=T),fh.initNonuniformCatmullRom(p.x,v.x,_.x,m.x,E,T,x),ph.initNonuniformCatmullRom(p.y,v.y,_.y,m.y,E,T,x),mh.initNonuniformCatmullRom(p.z,v.z,_.z,m.z,E,T,x)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(p.x,v.x,_.x,m.x,this.tension),ph.initCatmullRom(p.y,v.y,_.y,m.y,this.tension),mh.initCatmullRom(p.z,v.z,_.z,m.z,this.tension));return i.set(fh.calc(h),ph.calc(h),mh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(new B().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function R0(s,e,t,i,o){const l=(i-e)*.5,c=(o-t)*.5,d=s*s,h=s*d;return(2*t-2*i+l+c)*h+(-3*t+3*i-2*l-c)*d+l*s+t}function E2(s,e){const t=1-s;return t*t*e}function w2(s,e){return 2*(1-s)*s*e}function T2(s,e){return s*s*e}function Ca(s,e,t,i){return E2(s,e)+w2(s,t)+T2(s,i)}function b2(s,e){const t=1-s;return t*t*t*e}function A2(s,e){const t=1-s;return 3*t*t*s*e}function C2(s,e){return 3*(1-s)*s*s*e}function R2(s,e){return s*s*s*e}function Ra(s,e,t,i,o){return b2(s,e)+A2(s,t)+C2(s,i)+R2(s,o)}class Bv extends Hi{constructor(e=new He,t=new He,i=new He,o=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=o}getPoint(e,t=new He){const i=t,o=this.v0,l=this.v1,c=this.v2,d=this.v3;return i.set(Ra(e,o.x,l.x,c.x,d.x),Ra(e,o.y,l.y,c.y,d.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class P2 extends Hi{constructor(e=new B,t=new B,i=new B,o=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=o}getPoint(e,t=new B){const i=t,o=this.v0,l=this.v1,c=this.v2,d=this.v3;return i.set(Ra(e,o.x,l.x,c.x,d.x),Ra(e,o.y,l.y,c.y,d.y),Ra(e,o.z,l.z,c.z,d.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hv extends Hi{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class L2 extends Hi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vv extends Hi{constructor(e=new He,t=new He,i=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new He){const i=t,o=this.v0,l=this.v1,c=this.v2;return i.set(Ca(e,o.x,l.x,c.x),Ca(e,o.y,l.y,c.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gv extends Hi{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,o=this.v0,l=this.v1,c=this.v2;return i.set(Ca(e,o.x,l.x,c.x),Ca(e,o.y,l.y,c.y),Ca(e,o.z,l.z,c.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jv extends Hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){const i=t,o=this.points,l=(o.length-1)*e,c=Math.floor(l),d=l-c,h=o[c===0?c:c-1],p=o[c],m=o[c>o.length-2?o.length-1:c+1],v=o[c>o.length-3?o.length-1:c+2];return i.set(R0(d,h.x,p.x,m.x,v.x),R0(d,h.y,p.y,m.y,v.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(new He().fromArray(o))}return this}}var ff=Object.freeze({__proto__:null,ArcCurve:S2,CatmullRomCurve3:hf,CubicBezierCurve:Bv,CubicBezierCurve3:P2,EllipseCurve:Ff,LineCurve:Hv,LineCurve3:L2,QuadraticBezierCurve:Vv,QuadraticBezierCurve3:Gv,SplineCurve:jv});class N2 extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ff[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=i){const c=o[l]-i,d=this.curves[l],h=d.getLength(),p=h===0?0:1-c/h;return d.getPointAt(p,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,o=this.curves.length;i<o;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let o=0,l=this.curves;o<l.length;o++){const c=l[o],d=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,h=c.getPoints(d);for(let p=0;p<h.length;p++){const m=h[p];i&&i.equals(m)||(t.push(m),i=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const o=e.curves[t];this.curves.push(new ff[o.type]().fromJSON(o))}return this}}class P0 extends N2{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Hv(this.currentPoint.clone(),new He(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,o){const l=new Vv(this.currentPoint.clone(),new He(e,t),new He(i,o));return this.curves.push(l),this.currentPoint.set(i,o),this}bezierCurveTo(e,t,i,o,l,c){const d=new Bv(this.currentPoint.clone(),new He(e,t),new He(i,o),new He(l,c));return this.curves.push(d),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new jv(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,o,l,c){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+d,t+h,i,o,l,c),this}absarc(e,t,i,o,l,c){return this.absellipse(e,t,i,i,o,l,c),this}ellipse(e,t,i,o,l,c,d,h){const p=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+p,t+m,i,o,l,c,d,h),this}absellipse(e,t,i,o,l,c,d,h){const p=new Ff(e,t,i,o,l,c,d,h);if(this.curves.length>0){const v=p.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(p);const m=p.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ia extends tn{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const l=[],c=[],d=[],h=[],p=new B,m=new He;c.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let v=0,_=3;v<=t;v++,_+=3){const M=i+v/t*o;p.x=e*Math.cos(M),p.y=e*Math.sin(M),c.push(p.x,p.y,p.z),d.push(0,0,1),m.x=(c[_]/e+1)/2,m.y=(c[_+1]/e+1)/2,h.push(m.x,m.y)}for(let v=1;v<=t;v++)l.push(v,v+1,0);this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Oi extends tn{constructor(e=1,t=1,i=1,o=32,l=1,c=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h};const p=this;o=Math.floor(o),l=Math.floor(l);const m=[],v=[],_=[],M=[];let E=0;const T=[],x=i/2;let g=0;b(),c===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(m),this.setAttribute("position",new bt(v,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(M,2));function b(){const w=new B,U=new B;let I=0;const O=(t-e)/i;for(let F=0;F<=l;F++){const P=[],R=F/l,H=R*(t-e)+e;for(let J=0;J<=o;J++){const $=J/o,ue=$*h+d,pe=Math.sin(ue),ae=Math.cos(ue);U.x=H*pe,U.y=-R*i+x,U.z=H*ae,v.push(U.x,U.y,U.z),w.set(pe,O,ae).normalize(),_.push(w.x,w.y,w.z),M.push($,1-R),P.push(E++)}T.push(P)}for(let F=0;F<o;F++)for(let P=0;P<l;P++){const R=T[P][F],H=T[P+1][F],J=T[P+1][F+1],$=T[P][F+1];(e>0||P!==0)&&(m.push(R,H,$),I+=3),(t>0||P!==l-1)&&(m.push(H,J,$),I+=3)}p.addGroup(g,I,0),g+=I}function A(w){const U=E,I=new He,O=new B;let F=0;const P=w===!0?e:t,R=w===!0?1:-1;for(let J=1;J<=o;J++)v.push(0,x*R,0),_.push(0,R,0),M.push(.5,.5),E++;const H=E;for(let J=0;J<=o;J++){const ue=J/o*h+d,pe=Math.cos(ue),ae=Math.sin(ue);O.x=P*ae,O.y=x*R,O.z=P*pe,v.push(O.x,O.y,O.z),_.push(0,R,0),I.x=pe*.5+.5,I.y=ae*.5*R+.5,M.push(I.x,I.y),E++}for(let J=0;J<o;J++){const $=U+J,ue=H+J;w===!0?m.push(ue,ue+1,$):m.push(ue+1,ue,$),F+=3}p.addGroup(g,F,w===!0?1:2),g+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zf extends Oi{constructor(e=1,t=1,i=32,o=1,l=!1,c=0,d=Math.PI*2){super(0,e,t,i,o,l,c,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:d}}static fromJSON(e){return new zf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bf extends tn{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const l=[],c=[];d(o),p(i),m(),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(l.slice(),3)),this.setAttribute("uv",new bt(c,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function d(b){const A=new B,w=new B,U=new B;for(let I=0;I<t.length;I+=3)M(t[I+0],A),M(t[I+1],w),M(t[I+2],U),h(A,w,U,b)}function h(b,A,w,U){const I=U+1,O=[];for(let F=0;F<=I;F++){O[F]=[];const P=b.clone().lerp(w,F/I),R=A.clone().lerp(w,F/I),H=I-F;for(let J=0;J<=H;J++)J===0&&F===I?O[F][J]=P:O[F][J]=P.clone().lerp(R,J/H)}for(let F=0;F<I;F++)for(let P=0;P<2*(I-F)-1;P++){const R=Math.floor(P/2);P%2===0?(_(O[F][R+1]),_(O[F+1][R]),_(O[F][R])):(_(O[F][R+1]),_(O[F+1][R+1]),_(O[F+1][R]))}}function p(b){const A=new B;for(let w=0;w<l.length;w+=3)A.x=l[w+0],A.y=l[w+1],A.z=l[w+2],A.normalize().multiplyScalar(b),l[w+0]=A.x,l[w+1]=A.y,l[w+2]=A.z}function m(){const b=new B;for(let A=0;A<l.length;A+=3){b.x=l[A+0],b.y=l[A+1],b.z=l[A+2];const w=x(b)/2/Math.PI+.5,U=g(b)/Math.PI+.5;c.push(w,1-U)}E(),v()}function v(){for(let b=0;b<c.length;b+=6){const A=c[b+0],w=c[b+2],U=c[b+4],I=Math.max(A,w,U),O=Math.min(A,w,U);I>.9&&O<.1&&(A<.2&&(c[b+0]+=1),w<.2&&(c[b+2]+=1),U<.2&&(c[b+4]+=1))}}function _(b){l.push(b.x,b.y,b.z)}function M(b,A){const w=b*3;A.x=e[w+0],A.y=e[w+1],A.z=e[w+2]}function E(){const b=new B,A=new B,w=new B,U=new B,I=new He,O=new He,F=new He;for(let P=0,R=0;P<l.length;P+=9,R+=6){b.set(l[P+0],l[P+1],l[P+2]),A.set(l[P+3],l[P+4],l[P+5]),w.set(l[P+6],l[P+7],l[P+8]),I.set(c[R+0],c[R+1]),O.set(c[R+2],c[R+3]),F.set(c[R+4],c[R+5]),U.copy(b).add(A).add(w).divideScalar(3);const H=x(U);T(I,R+0,b,H),T(O,R+2,A,H),T(F,R+4,w,H)}}function T(b,A,w,U){U<0&&b.x===1&&(c[A]=b.x-1),w.x===0&&w.z===0&&(c[A]=U/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bf(e.vertices,e.indices,e.radius,e.details)}}class Wv extends P0{constructor(e){super(e),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,o=this.holes.length;i<o;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const o=e.holes[t];this.holes.push(new P0().fromJSON(o))}return this}}const D2={triangulate:function(s,e,t=2){const i=e&&e.length,o=i?e[0]*t:s.length;let l=Xv(s,0,o,t,!0);const c=[];if(!l||l.next===l.prev)return c;let d,h,p,m,v,_,M;if(i&&(l=k2(s,e,l,t)),s.length>80*t){d=p=s[0],h=m=s[1];for(let E=t;E<o;E+=t)v=s[E],_=s[E+1],v<d&&(d=v),_<h&&(h=_),v>p&&(p=v),_>m&&(m=_);M=Math.max(p-d,m-h),M=M!==0?32767/M:0}return Ua(l,c,t,d,h,M,0),c}};function Xv(s,e,t,i,o){let l,c;if(o===q2(s,e,t,i)>0)for(l=e;l<t;l+=i)c=L0(l,s[l],s[l+1],c);else for(l=t-i;l>=e;l-=i)c=L0(l,s[l],s[l+1],c);return c&&qc(c,c.next)&&(Fa(c),c=c.next),c}function Ss(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(qc(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Fa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ua(s,e,t,i,o,l,c){if(!s)return;!c&&l&&G2(s,i,o,l);let d=s,h,p;for(;s.prev!==s.next;){if(h=s.prev,p=s.next,l?U2(s,i,o,l):I2(s)){e.push(h.i/t|0),e.push(s.i/t|0),e.push(p.i/t|0),Fa(s),s=p.next,d=p.next;continue}if(s=p,s===d){c?c===1?(s=O2(Ss(s),e,t),Ua(s,e,t,i,o,l,2)):c===2&&F2(s,e,t,i,o,l):Ua(Ss(s),e,t,i,o,l,1);break}}}function I2(s){const e=s.prev,t=s,i=s.next;if(Zt(e,t,i)>=0)return!1;const o=e.x,l=t.x,c=i.x,d=e.y,h=t.y,p=i.y,m=o<l?o<c?o:c:l<c?l:c,v=d<h?d<p?d:p:h<p?h:p,_=o>l?o>c?o:c:l>c?l:c,M=d>h?d>p?d:p:h>p?h:p;let E=i.next;for(;E!==e;){if(E.x>=m&&E.x<=_&&E.y>=v&&E.y<=M&&xo(o,d,l,h,c,p,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function U2(s,e,t,i){const o=s.prev,l=s,c=s.next;if(Zt(o,l,c)>=0)return!1;const d=o.x,h=l.x,p=c.x,m=o.y,v=l.y,_=c.y,M=d<h?d<p?d:p:h<p?h:p,E=m<v?m<_?m:_:v<_?v:_,T=d>h?d>p?d:p:h>p?h:p,x=m>v?m>_?m:_:v>_?v:_,g=pf(M,E,e,t,i),b=pf(T,x,e,t,i);let A=s.prevZ,w=s.nextZ;for(;A&&A.z>=g&&w&&w.z<=b;){if(A.x>=M&&A.x<=T&&A.y>=E&&A.y<=x&&A!==o&&A!==c&&xo(d,m,h,v,p,_,A.x,A.y)&&Zt(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=M&&w.x<=T&&w.y>=E&&w.y<=x&&w!==o&&w!==c&&xo(d,m,h,v,p,_,w.x,w.y)&&Zt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=g;){if(A.x>=M&&A.x<=T&&A.y>=E&&A.y<=x&&A!==o&&A!==c&&xo(d,m,h,v,p,_,A.x,A.y)&&Zt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=b;){if(w.x>=M&&w.x<=T&&w.y>=E&&w.y<=x&&w!==o&&w!==c&&xo(d,m,h,v,p,_,w.x,w.y)&&Zt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function O2(s,e,t){let i=s;do{const o=i.prev,l=i.next.next;!qc(o,l)&&$v(o,i,i.next,l)&&Oa(o,l)&&Oa(l,o)&&(e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Fa(i),Fa(i.next),i=s=l),i=i.next}while(i!==s);return Ss(i)}function F2(s,e,t,i,o,l){let c=s;do{let d=c.next.next;for(;d!==c.prev;){if(c.i!==d.i&&X2(c,d)){let h=Yv(c,d);c=Ss(c,c.next),h=Ss(h,h.next),Ua(c,e,t,i,o,l,0),Ua(h,e,t,i,o,l,0);return}d=d.next}c=c.next}while(c!==s)}function k2(s,e,t,i){const o=[];let l,c,d,h,p;for(l=0,c=e.length;l<c;l++)d=e[l]*i,h=l<c-1?e[l+1]*i:s.length,p=Xv(s,d,h,i,!1),p===p.next&&(p.steiner=!0),o.push(W2(p));for(o.sort(z2),l=0;l<o.length;l++)t=B2(o[l],t);return t}function z2(s,e){return s.x-e.x}function B2(s,e){const t=H2(s,e);if(!t)return e;const i=Yv(t,s);return Ss(i,i.next),Ss(t,t.next)}function H2(s,e){let t=e,i=-1/0,o;const l=s.x,c=s.y;do{if(c<=t.y&&c>=t.next.y&&t.next.y!==t.y){const _=t.x+(c-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=l&&_>i&&(i=_,o=t.x<t.next.x?t:t.next,_===l))return o}t=t.next}while(t!==e);if(!o)return null;const d=o,h=o.x,p=o.y;let m=1/0,v;t=o;do l>=t.x&&t.x>=h&&l!==t.x&&xo(c<p?l:i,c,h,p,c<p?i:l,c,t.x,t.y)&&(v=Math.abs(c-t.y)/(l-t.x),Oa(t,s)&&(v<m||v===m&&(t.x>o.x||t.x===o.x&&V2(o,t)))&&(o=t,m=v)),t=t.next;while(t!==d);return o}function V2(s,e){return Zt(s.prev,s,e.prev)<0&&Zt(e.next,s,s.next)<0}function G2(s,e,t,i){let o=s;do o.z===0&&(o.z=pf(o.x,o.y,e,t,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,j2(o)}function j2(s){let e,t,i,o,l,c,d,h,p=1;do{for(t=s,s=null,l=null,c=0;t;){for(c++,i=t,d=0,e=0;e<p&&(d++,i=i.nextZ,!!i);e++);for(h=p;d>0||h>0&&i;)d!==0&&(h===0||!i||t.z<=i.z)?(o=t,t=t.nextZ,d--):(o=i,i=i.nextZ,h--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=i}l.nextZ=null,p*=2}while(c>1);return s}function pf(s,e,t,i,o){return s=(s-t)*o|0,e=(e-i)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function W2(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function xo(s,e,t,i,o,l,c,d){return(o-c)*(e-d)>=(s-c)*(l-d)&&(s-c)*(i-d)>=(t-c)*(e-d)&&(t-c)*(l-d)>=(o-c)*(i-d)}function X2(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$2(s,e)&&(Oa(s,e)&&Oa(e,s)&&Y2(s,e)&&(Zt(s.prev,s,e.prev)||Zt(s,e.prev,e))||qc(s,e)&&Zt(s.prev,s,s.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function qc(s,e){return s.x===e.x&&s.y===e.y}function $v(s,e,t,i){const o=wc(Zt(s,e,t)),l=wc(Zt(s,e,i)),c=wc(Zt(t,i,s)),d=wc(Zt(t,i,e));return!!(o!==l&&c!==d||o===0&&Ec(s,t,e)||l===0&&Ec(s,i,e)||c===0&&Ec(t,s,i)||d===0&&Ec(t,e,i))}function Ec(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function wc(s){return s>0?1:s<0?-1:0}function $2(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&$v(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Oa(s,e){return Zt(s.prev,s,s.next)<0?Zt(s,e,s.next)>=0&&Zt(s,s.prev,e)>=0:Zt(s,e,s.prev)<0||Zt(s,s.next,e)<0}function Y2(s,e){let t=s,i=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function Yv(s,e){const t=new mf(s.i,s.x,s.y),i=new mf(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,i.next=t,t.prev=i,l.next=i,i.prev=l,i}function L0(s,e,t,i){const o=new mf(s,e,t);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function Fa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function mf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function q2(s,e,t,i){let o=0;for(let l=e,c=t-i;l<t;l+=i)o+=(s[c]-s[l])*(s[l+1]+s[c+1]),c=l;return o}class Pa{static area(e){const t=e.length;let i=0;for(let o=t-1,l=0;l<t;o=l++)i+=e[o].x*e[l].y-e[l].x*e[o].y;return i*.5}static isClockWise(e){return Pa.area(e)<0}static triangulateShape(e,t){const i=[],o=[],l=[];N0(e),D0(i,e);let c=e.length;t.forEach(N0);for(let h=0;h<t.length;h++)o.push(c),c+=t[h].length,D0(i,t[h]);const d=D2.triangulate(i,o);for(let h=0;h<d.length;h+=3)l.push(d.slice(h,h+3));return l}}function N0(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function D0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class La extends Bf{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new La(e.radius,e.detail)}}class Hr extends tn{constructor(e=.5,t=1,i=32,o=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:l,thetaLength:c},i=Math.max(3,i),o=Math.max(1,o);const d=[],h=[],p=[],m=[];let v=e;const _=(t-e)/o,M=new B,E=new He;for(let T=0;T<=o;T++){for(let x=0;x<=i;x++){const g=l+x/i*c;M.x=v*Math.cos(g),M.y=v*Math.sin(g),h.push(M.x,M.y,M.z),p.push(0,0,1),E.x=(M.x/t+1)/2,E.y=(M.y/t+1)/2,m.push(E.x,E.y)}v+=_}for(let T=0;T<o;T++){const x=T*(i+1);for(let g=0;g<i;g++){const b=g+x,A=b,w=b+i+1,U=b+i+2,I=b+1;d.push(A,w,I),d.push(w,U,I)}}this.setIndex(d),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Hf extends tn{constructor(e=new Wv([new He(0,.5),new He(-.5,-.5),new He(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],o=[],l=[],c=[];let d=0,h=0;if(Array.isArray(e)===!1)p(e);else for(let m=0;m<e.length;m++)p(e[m]),this.addGroup(d,h,m),d+=h,h=0;this.setIndex(i),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2));function p(m){const v=o.length/3,_=m.extractPoints(t);let M=_.shape;const E=_.holes;Pa.isClockWise(M)===!1&&(M=M.reverse());for(let x=0,g=E.length;x<g;x++){const b=E[x];Pa.isClockWise(b)===!0&&(E[x]=b.reverse())}const T=Pa.triangulateShape(M,E);for(let x=0,g=E.length;x<g;x++){const b=E[x];M=M.concat(b)}for(let x=0,g=M.length;x<g;x++){const b=M[x];o.push(b.x,b.y,0),l.push(0,0,1),c.push(b.x,b.y)}for(let x=0,g=T.length;x<g;x++){const b=T[x],A=b[0]+v,w=b[1]+v,U=b[2]+v;i.push(A,w,U),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Z2(t,e)}static fromJSON(e,t){const i=[];for(let o=0,l=e.shapes.length;o<l;o++){const c=t[e.shapes[o]];i.push(c)}return new Hf(i,e.curveSegments)}}function Z2(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,i=s.length;t<i;t++){const o=s[t];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e}class wo extends tn{constructor(e=1,t=32,i=16,o=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const h=Math.min(c+d,Math.PI);let p=0;const m=[],v=new B,_=new B,M=[],E=[],T=[],x=[];for(let g=0;g<=i;g++){const b=[],A=g/i;let w=0;g===0&&c===0?w=.5/t:g===i&&h===Math.PI&&(w=-.5/t);for(let U=0;U<=t;U++){const I=U/t;v.x=-e*Math.cos(o+I*l)*Math.sin(c+A*d),v.y=e*Math.cos(c+A*d),v.z=e*Math.sin(o+I*l)*Math.sin(c+A*d),E.push(v.x,v.y,v.z),_.copy(v).normalize(),T.push(_.x,_.y,_.z),x.push(I+w,1-A),b.push(p++)}m.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){const A=m[g][b+1],w=m[g][b],U=m[g+1][b],I=m[g+1][b+1];(g!==0||c>0)&&M.push(A,w,I),(g!==i-1||h<Math.PI)&&M.push(w,U,I)}this.setIndex(M),this.setAttribute("position",new bt(E,3)),this.setAttribute("normal",new bt(T,3)),this.setAttribute("uv",new bt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vf extends tn{constructor(e=1,t=.4,i=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:l},i=Math.floor(i),o=Math.floor(o);const c=[],d=[],h=[],p=[],m=new B,v=new B,_=new B;for(let M=0;M<=i;M++)for(let E=0;E<=o;E++){const T=E/o*l,x=M/i*Math.PI*2;v.x=(e+t*Math.cos(x))*Math.cos(T),v.y=(e+t*Math.cos(x))*Math.sin(T),v.z=t*Math.sin(x),d.push(v.x,v.y,v.z),m.x=e*Math.cos(T),m.y=e*Math.sin(T),_.subVectors(v,m).normalize(),h.push(_.x,_.y,_.z),p.push(E/o),p.push(M/i)}for(let M=1;M<=i;M++)for(let E=1;E<=o;E++){const T=(o+1)*M+E-1,x=(o+1)*(M-1)+E-1,g=(o+1)*(M-1)+E,b=(o+1)*M+E;c.push(T,x,b),c.push(x,g,b)}this.setIndex(c),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Na extends tn{constructor(e=new Gv(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,o=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:o,closed:l};const c=e.computeFrenetFrames(t,l);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const d=new B,h=new B,p=new He;let m=new B;const v=[],_=[],M=[],E=[];T(),this.setIndex(E),this.setAttribute("position",new bt(v,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(M,2));function T(){for(let A=0;A<t;A++)x(A);x(l===!1?t:0),b(),g()}function x(A){m=e.getPointAt(A/t,m);const w=c.normals[A],U=c.binormals[A];for(let I=0;I<=o;I++){const O=I/o*Math.PI*2,F=Math.sin(O),P=-Math.cos(O);h.x=P*w.x+F*U.x,h.y=P*w.y+F*U.y,h.z=P*w.z+F*U.z,h.normalize(),_.push(h.x,h.y,h.z),d.x=m.x+i*h.x,d.y=m.y+i*h.y,d.z=m.z+i*h.z,v.push(d.x,d.y,d.z)}}function g(){for(let A=1;A<=t;A++)for(let w=1;w<=o;w++){const U=(o+1)*(A-1)+(w-1),I=(o+1)*A+(w-1),O=(o+1)*A+w,F=(o+1)*(A-1)+w;E.push(U,I,F),E.push(I,O,F)}}function b(){for(let A=0;A<=t;A++)for(let w=0;w<=o;w++)p.x=A/t,p.y=w/o,M.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Na(new ff[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ti extends Xr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xv,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gf extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class K2 extends Gf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const gh=new It,I0=new B,U0=new B;class qv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Df,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;I0.setFromMatrixPosition(e.matrixWorld),t.position.copy(I0),U0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U0),t.updateMatrixWorld(),gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const O0=new It,Ea=new B,vh=new B;class J2 extends qv{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,o=this.matrix,l=e.distance||i.far;l!==i.far&&(i.far=l,i.updateProjectionMatrix()),Ea.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ea),vh.copy(i.position),vh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(vh),i.updateMatrixWorld(),o.makeTranslation(-Ea.x,-Ea.y,-Ea.z),O0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(O0)}}class F0 extends Gf{constructor(e,t,i=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new J2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Q2 extends qv{constructor(){super(new Pv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eT extends Gf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Q2}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class tT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=k0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=k0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function k0(){return performance.now()}const z0=new It;class nT{constructor(e,t,i=0,o=1/0){this.ray=new Ba(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new Nf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return z0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(z0),this}intersectObject(e,t=!0,i=[]){return gf(e,this,i,t),i.sort(B0),i}intersectObjects(e,t=!0,i=[]){for(let o=0,l=e.length;o<l;o++)gf(e[o],this,i,t);return i.sort(B0),i}}function B0(s,e){return s.distance-e.distance}function gf(s,e,t,i){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const l=s.children;for(let c=0,d=l.length;c<d;c++)gf(l[c],e,t,!0)}}class H0{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(yn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class iT extends _2{constructor(e=10,t=10,i=4473924,o=8947848){i=new vt(i),o=new vt(o);const l=t/2,c=e/t,d=e/2,h=[],p=[];for(let _=0,M=0,E=-d;_<=t;_++,E+=c){h.push(-d,0,E,d,0,E),h.push(E,0,-d,E,0,d);const T=_===l?i:o;T.toArray(p,M),M+=3,T.toArray(p,M),M+=3,T.toArray(p,M),M+=3,T.toArray(p,M),M+=3}const m=new tn;m.setAttribute("position",new bt(h,3)),m.setAttribute("color",new bt(p,3));const v=new Of({vertexColors:!0,toneMapped:!1});super(m,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class rT extends Es{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wf);const V0={type:"change"},jf={type:"start"},Zv={type:"end"},Tc=new Ba,G0=new zr,sT=Math.cos(70*e1.DEG2RAD),ln=new B,jn=2*Math.PI,Bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xh=1e-6;class oT extends rT{constructor(e,t=null){super(e,t),this.state=Bt.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yo.ROTATE,MIDDLE:yo.DOLLY,RIGHT:yo.PAN},this.touches={ONE:go.ROTATE,TWO:go.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Ms,this._lastTargetPosition=new B,this._quat=new Ms().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new H0,this._sphericalDelta=new H0,this._scale=1,this._panOffset=new B,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new B,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lT.bind(this),this._onPointerDown=aT.bind(this),this._onPointerUp=cT.bind(this),this._onContextMenu=gT.bind(this),this._onMouseWheel=hT.bind(this),this._onKeyDown=fT.bind(this),this._onTouchStart=pT.bind(this),this._onTouchMove=mT.bind(this),this._onMouseDown=uT.bind(this),this._onMouseMove=dT.bind(this),this._interceptControlDown=vT.bind(this),this._interceptControlUp=xT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(V0),this.update(),this.state=Bt.NONE}update(e=null){const t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=jn:i>Math.PI&&(i-=jn),o<-Math.PI?o+=jn:o>Math.PI&&(o-=jn),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=c!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const d=ln.length();c=this._clampDistance(d*this._scale);const h=d-c;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new B(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const p=new B(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),c=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Tc.origin.copy(this.object.position),Tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tc.direction))<sT?this.object.lookAt(this.target):(G0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tc.intersectPlane(G0,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xh||this._lastTargetPosition.distanceToSquared(this.target)>xh?(this.dispatchEvent(V0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jn/60*this.autoRotateSpeed*e:jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;ln.copy(o).sub(this.target);let l=ln.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/i.clientHeight,this.object.matrix),this._panUp(2*t*l/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),o=e-i.left,l=t-i.top,c=i.width,d=i.height;this._mouse.x=o/c*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(i,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(i*i+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),o=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(c,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new He,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function aT(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function lT(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function cT(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zv),this.state=Bt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function uT(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case yo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Bt.DOLLY;break;case yo.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Bt.ROTATE}break;case yo.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Bt.PAN}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(jf)}function dT(s){switch(this.state){case Bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function hT(s){this.enabled===!1||this.enableZoom===!1||this.state!==Bt.NONE||(s.preventDefault(),this.dispatchEvent(jf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Zv))}function fT(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function pT(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case go.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Bt.TOUCH_ROTATE;break;case go.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Bt.TOUCH_PAN;break;default:this.state=Bt.NONE}break;case 2:switch(this.touches.TWO){case go.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Bt.TOUCH_DOLLY_PAN;break;case go.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Bt.TOUCH_DOLLY_ROTATE;break;default:this.state=Bt.NONE}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(jf)}function mT(s){switch(this._trackPointer(s),this.state){case Bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Bt.NONE}}function gT(s){this.enabled!==!1&&s.preventDefault()}function vT(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const vf="SIM-ZZ-2026.12.20",Gc=[{id:"campus",label:"高校",color:"#55e9ff"},{id:"commercial",label:"商业",color:"#ffcf6e"},{id:"residential",label:"居住",color:"#8aa8ff"},{id:"logistics",label:"物流",color:"#42f5b3"}],Nt={revenuePerOrder:11.5,variableCostPerOrder:5.2,fixedOpexPerStation:28,daysPerYear:365,constructionShare:.6,equipmentShare:.24,reserveShare:.16},Uc="我计划投资 500 万元，在郑州建设低空物流服务网络，主要面向高校和商业区，请帮我制定一份建设方案。",Kv={budget:500,weights:{campus:1.7,commercial:1.45,residential:1,logistics:1},districtBoosts:{},mode:"balanced"},Bi={balanced:{label:"均衡决策",short:"均衡",desc:"兼顾需求覆盖与投资回报",coverage:.64,profit:.36},coverage:{label:"覆盖优先",short:"覆盖",desc:"最大化加权服务需求覆盖",coverage:1,profit:0},roi:{label:"回本优先",short:"回本",desc:"最大化年度经营利润与资本效率",coverage:.18,profit:.82}},ka=[{id:"erqi",name:"二七老城",en:"ERQI",x:-1.8,z:.6,sigma:3.4,orders:470,mix:{campus:.05,commercial:.43,residential:.42,logistics:.1},blurb:"高密度居住与传统商圈"},{id:"cbd",name:"郑东CBD",en:"CBD",x:7.2,z:-2,sigma:3,orders:390,mix:{campus:.04,commercial:.62,residential:.21,logistics:.13},blurb:"总部经济与高时效商务需求"},{id:"beilonghu",name:"北龙湖",en:"BEILONGHU",x:6.2,z:-7.6,sigma:2.7,orders:205,mix:{campus:.02,commercial:.48,residential:.43,logistics:.07},blurb:"金融岛与高品质居住区"},{id:"eaststation",name:"郑州东站",en:"EAST HUB",x:9.2,z:.3,sigma:2.9,orders:315,mix:{campus:.05,commercial:.32,residential:.25,logistics:.38},blurb:"米字型高铁枢纽与商务流量"},{id:"longzihu",name:"龙子湖高校园区",en:"LONGZIHU",x:12.4,z:-5,sigma:3.1,orders:430,mix:{campus:.6,commercial:.15,residential:.2,logistics:.05},blurb:"高校组团，郑航龙子湖校区所在地"},{id:"jingkai",name:"经开智造城",en:"JINGKAI",x:10.4,z:4.6,sigma:3,orders:255,mix:{campus:.15,commercial:.14,residential:.34,logistics:.37},blurb:"智能制造、产业社区与物流园区"},{id:"binhe",name:"滨河国际新城",en:"BINHE",x:9,z:8,sigma:2.7,orders:225,mix:{campus:.1,commercial:.27,residential:.47,logistics:.16},blurb:"新兴居住与商业配套"},{id:"airport",name:"郑州航空港",en:"AIRPORT ZONE",x:21,z:22.2,sigma:4.6,orders:460,mix:{campus:.06,commercial:.14,residential:.23,logistics:.57},blurb:"国际航空货运枢纽与物流产业集群"}],dr=Object.fromEntries(ka.map(s=>[s.id,s])),cn=[{id:"erqi",name:"二七广场站",districtId:"erqi",x:-1.6,z:.2,cost:78,capacity:195,radius:3.3,land:"商圈复合"},{id:"yixueyuan",name:"医学院站",districtId:"erqi",x:-4.6,z:1.8,cost:64,capacity:155,radius:3.1,land:"社区医疗"},{id:"zijingshan",name:"紫荆山南站",districtId:"erqi",x:.6,z:2.4,cost:70,capacity:170,radius:3.1,land:"城市综合"},{id:"longhai",name:"陇海路站",districtId:"erqi",x:-2.6,z:4.4,cost:60,capacity:145,radius:3,land:"社区站点"},{id:"qianxi",name:"千玺广场站",districtId:"cbd",x:7.4,z:-2.1,cost:92,capacity:225,radius:3.5,land:"超高层改造"},{id:"huizhan",name:"会展中心站",districtId:"cbd",x:6,z:-.6,cost:82,capacity:195,radius:3.3,land:"会展商圈"},{id:"nongye",name:"农业东路站",districtId:"cbd",x:5.2,z:-3.4,cost:70,capacity:165,radius:3.1,land:"商务街区"},{id:"minsheng",name:"民生路社区站",districtId:"cbd",x:8.8,z:-3.8,cost:60,capacity:140,radius:2.9,land:"社区嵌入式"},{id:"jinrongdao",name:"金融岛站",districtId:"beilonghu",x:6.1,z:-7.4,cost:88,capacity:190,radius:3.4,land:"岛上综合"},{id:"longhu",name:"龙湖公园站",districtId:"beilonghu",x:4.4,z:-6,cost:64,capacity:150,radius:3,land:"公园绿地"},{id:"longyuan",name:"龙源路站",districtId:"beilonghu",x:8,z:-8.4,cost:68,capacity:155,radius:3,land:"居住区配套"},{id:"easthub",name:"郑州东站站",districtId:"eaststation",x:9.4,z:0,cost:90,capacity:235,radius:3.7,land:"枢纽屋顶"},{id:"shangding",name:"商鼎路站",districtId:"eaststation",x:10.8,z:-.8,cost:68,capacity:160,radius:3.1,land:"商办配套"},{id:"xinyi",name:"心怡路站",districtId:"eaststation",x:8.2,z:2,cost:62,capacity:150,radius:3,land:"社区站点"},{id:"zua",name:"郑航龙子湖站",districtId:"longzihu",x:11.8,z:-5.3,cost:58,capacity:180,radius:3.3,land:"校园共享起降点"},{id:"longzihu",name:"龙子湖高教站",districtId:"longzihu",x:13.6,z:-4,cost:70,capacity:190,radius:3.3,land:"高校组团"},{id:"pingan",name:"平安大道站",districtId:"longzihu",x:11.2,z:-3,cost:62,capacity:150,radius:3,land:"校园商业配套"},{id:"jicheng",name:"祭城社区站",districtId:"longzihu",x:11,z:-1.2,cost:56,capacity:135,radius:2.8,land:"社区站点"},{id:"jingkai",name:"经开中心站",districtId:"jingkai",x:10.8,z:4.8,cost:70,capacity:170,radius:3.2,land:"产城综合"},{id:"hanghai",name:"航海东路站",districtId:"jingkai",x:12.4,z:3.6,cost:62,capacity:150,radius:3,land:"产业社区"},{id:"wuliu",name:"经开物流站",districtId:"jingkai",x:12.2,z:6.4,cost:76,capacity:185,radius:3.4,land:"物流园区"},{id:"binhe",name:"滨河国际站",districtId:"binhe",x:8.8,z:7.4,cost:66,capacity:155,radius:3.1,land:"新城综合"},{id:"airporthub",name:"航空港枢纽站",districtId:"airport",x:20.6,z:21.6,cost:94,capacity:265,radius:4.9,land:"空铁联运枢纽"},{id:"zongbao",name:"新郑综保区站",districtId:"airport",x:22.6,z:23.8,cost:86,capacity:240,radius:4.7,land:"保税物流"},{id:"beihuoyun",name:"北货运区站",districtId:"airport",x:18.6,z:19.8,cost:84,capacity:230,radius:4.5,land:"航空货运"},{id:"shuanghehu",name:"双鹤湖科创站",districtId:"airport",x:20.2,z:26.4,cost:72,capacity:180,radius:4,land:"科创社区"},{id:"yuanboyuan",name:"园博园社区站",districtId:"airport",x:25,z:25,cost:62,capacity:140,radius:3.8,land:"文旅社区"}],jc=Object.fromEntries(cn.map(s=>[s.id,s])),_T={minX:-15,maxX:28.5,minZ:-15.5,maxZ:31},wa=1.25;function yT(s,e,t){return Math.exp(-(s*s+e*e)/(2*t*t))}function MT(){const{minX:s,maxX:e,minZ:t,maxZ:i}=_T,o=[],l=[];for(let m=s;m<=e+1e-6;m+=wa)o.push(m);for(let m=t;m<=i+1e-6;m+=wa)l.push(m);const c=ka.map(m=>{const v=[];let _=0;for(const M of o)for(const E of l){const T=yT(M-m.x,E-m.z,m.sigma);T>.018&&(v.push({x:M,z:E,g:T}),_+=T)}return{d:m,entries:v,sum:_,contribution:new Float64Array(o.length*l.length)}}),d=new Map;c.forEach(({d:m,entries:v,sum:_})=>{for(const M of v){const E=Math.round((M.x-s)/wa),T=Math.round((M.z-t)/wa),x=E*1e3+T;d.has(x)||d.set(x,{x:M.x,z:M.z,demand:0,contrib:{},dominant:m.id});const g=d.get(x),b=m.orders*M.g/_;g.demand+=b,g.contrib[m.id]=b}});const h=[...d.values()];let p=0;for(const m of h){p+=m.demand;const v={campus:0,commercial:0,residential:0,logistics:0};let _="erqi",M=-1;for(const[E,T]of Object.entries(m.contrib)){const x=dr[E];T>M&&(M=T,_=E);for(const g of Object.keys(v))v[g]+=T/m.demand*x.mix[g]}m.mix=v,m.districtId=_,m.dominant=Gc.reduce((E,T)=>v[E.id]>=v[T.id]?E:T).id,m.demand=Math.round(m.demand*100)/100,delete m.contrib}return h.sort((m,v)=>v.demand-m.demand),{cells:h,total:h.reduce((m,v)=>m+v.demand,0),xs:o.length,zs:l.length,step:wa}}const Oc=MT();function ST(s,e){var i;let t=0;for(const o of Gc)t+=(s.mix[o.id]||0)*(((i=e.weights)==null?void 0:i[o.id])??1);if(e.districtBoosts){const o=e.districtBoosts[s.districtId]??1;t*=o}return t}function ur(s,e=1){return`${(s*100).toFixed(e)}%`}const j0={erqi:"#7fa7ff",cbd:"#ffcf6e",beilonghu:"#ffd88a",eaststation:"#5fe7ff",longzihu:"#4fe9ff",jingkai:"#42f5b3",binhe:"#8aa8ff",airport:"#42f5b3"},ET={erqi:{spacing:.9,extent:1.55,hMin:.9,hMax:2.9,wMin:.34,wMax:.58,density:.53},cbd:{spacing:.96,extent:1.26,hMin:1.8,hMax:7.2,wMin:.42,wMax:.78,density:.52},beilonghu:{spacing:.98,extent:1.45,hMin:1.4,hMax:4.4,wMin:.38,wMax:.66,density:.48,lake:1.9},eaststation:{spacing:1.02,extent:1.15,hMin:1.1,hMax:3.4,wMin:.38,wMax:.68,density:.43,plaza:!0},longzihu:{spacing:1,extent:1.32,hMin:1.1,hMax:3.3,wMin:.36,wMax:.66,density:.49,lake:1.15},jingkai:{spacing:1.1,extent:1.24,hMin:.75,hMax:2,wMin:.56,wMax:.94,density:.45},binhe:{spacing:1.06,extent:1.2,hMin:1.3,hMax:3.6,wMin:.38,wMax:.66,density:.46},airport:{spacing:1.72,extent:1.2,hMin:.55,hMax:1.6,wMin:1,wMax:2,density:.5,airport:!0}};function W0(s){let e=s>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}function Fc(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function wT(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.82)"),t.addColorStop(.42,"rgba(255,255,255,0.28)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=new M2(s);return i.colorSpace=$n,i}function xf(s,e,t,i=.8){const o=new Ov({map:s,color:e,transparent:!0,opacity:i,blending:jt,depthWrite:!1,toneMapped:!1}),l=new g2(o);return l.scale.setScalar(t),l}function TT(s,e){const t={},i=new vn;i.position.set(0,0,0),s.add(i);const o=new Wv,l=-17.5,c=30,d=3.2,h=18.5,p=-32.5;o.moveTo(l+d,h),o.lineTo(c-d,h),o.quadraticCurveTo(c,h,c,h-d),o.lineTo(c,p+d),o.quadraticCurveTo(c,p,c-d,p),o.lineTo(l+d,p),o.quadraticCurveTo(l,p,l,p+d),o.lineTo(l,h-d),o.quadraticCurveTo(l,h,l+d,h);const m=new Hf(o,18),v=new Ti({color:"#071521",roughness:.84,metalness:.24}),_=new ht(m,v);_.rotation.x=-Math.PI/2,_.position.y=-.04,i.add(_);const M=o.getPoints(80).map(ye=>new B(ye.x,.035,-ye.y)),E=new tn().setFromPoints(M),T=new kv(E,new Of({color:"#2fbfc8",transparent:!0,opacity:.42}));i.add(T);const x=new iT(72,48,1926004,996162);x.position.set(6.25,.012,7),x.material.transparent=!0,x.material.opacity=.22,x.material.depthWrite=!1,i.add(x);const g=new Ut({map:e,color:"#0d8da0",transparent:!0,opacity:.22,blending:jt,depthWrite:!1,toneMapped:!1}),b=new ht(new No(58,62),g);b.rotation.x=-Math.PI/2,b.position.set(6.25,-.02,7),i.add(b);const A=new Ti({color:"#041a27",roughness:.2,metalness:.55,transparent:!0,opacity:.96}),w=new Ut({color:"#2dc7d7",transparent:!0,opacity:.38,blending:jt,depthWrite:!1,side:gn});function U(ye,xe,we,be,Ze=.032){const Ue=new ht(new Ia(1,72),A);Ue.rotation.x=-Math.PI/2,Ue.scale.set(we,be,1),Ue.position.set(ye,Ze,xe),i.add(Ue);const D=new ht(new Hr(.945,1,72),w);D.rotation.x=-Math.PI/2,D.scale.set(we,be,1),D.position.set(ye,Ze+.005,xe),i.add(D)}U(6.2,-7.6,1.95,1.62),U(12.7,-5.05,1.12,.95);const I=[];for(const ye of ka){const xe=ET[ye.id],we=W0(Fc(ye.id+"-buildings")),be=Math.ceil(xe.extent*ye.sigma/xe.spacing)+1;for(let Ze=-be;Ze<=be;Ze++)for(let Ue=-be;Ue<=be;Ue++){let D=Ze*xe.spacing+(we()-.5)*xe.spacing*.42,L=Ue*xe.spacing+(we()-.5)*xe.spacing*.42;const Z=Math.hypot(D,L),ve=xe.extent*ye.sigma;if(Z>ve)continue;const K=xe.density*Math.exp(-(Z*Z)/(2*Math.pow(ve*.68,2)));if(we()>K||xe.lake&&Z<xe.lake*1.08||xe.plaza&&Math.abs(D-.05)<1.9&&Math.abs(L-.1)<1.2)continue;if(xe.airport){const We=D+.4,Ee=L-.2;if(Math.abs(We-.1*0+0)<1.1&&Math.abs(Ee)<4.6||Math.abs(We-.7)<1.8&&Math.abs(Ee-.2)<1.2)continue}const Q=xe.wMin+(xe.wMax-xe.wMin)*we(),De=xe.wMin+(xe.wMax-xe.wMin)*we(),Pe=Math.exp(-(Z*Z)/(2*Math.pow(ye.sigma*.68,2))),de=xe.hMin+(xe.hMax-xe.hMin)*we()*(.55+.45*Pe);I.push({x:ye.x+D,z:ye.z+L,w:Q,d:De,h:de,districtId:ye.id,accent:j0[ye.id],bright:.85+we()*.35})}}const O=new Xn(1,1,1),F=new Ti({color:"#ffffff",roughness:.28,metalness:.5,transparent:!0,opacity:.94,emissive:"#0d3b51",emissiveIntensity:.82}),P=new dh(O,F,I.length),R=new Xn(1,1,1),H=new Ut({color:"#ffffff",transparent:!0,opacity:.68,blending:jt,depthWrite:!1,toneMapped:!1}),J=new dh(R,H,I.length),$=new en,ue=new vt("#0e2b41"),pe=new vt("#24536e"),ae=new vt;I.forEach((ye,xe)=>{$.position.set(ye.x,ye.h/2,ye.z),$.rotation.set(0,0,0),$.scale.set(ye.w,ye.h,ye.d),$.updateMatrix(),P.setMatrixAt(xe,$.matrix);const we=ue.clone().lerp(pe,Math.min(1,ye.h/6)*.6+(ye.bright-.85)*.5);P.setColorAt(xe,we),$.position.set(ye.x,ye.h+.025,ye.z),$.scale.set(ye.w*.92,.05,ye.d*.92),$.updateMatrix(),J.setMatrixAt(xe,$.matrix),ae.set(ye.accent).multiplyScalar(.66+Math.min(.6,ye.h/12)),J.setColorAt(xe,ae)}),P.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),J.instanceColor&&(J.instanceColor.needsUpdate=!0);const fe=new vn;fe.add(P,J),i.add(fe),t.buildings=fe;function V(ye,xe,we,be,Ze,Ue=.85){const D=new ht(new Vf(xe,be,8,40),new Ut({color:Ze,transparent:!0,opacity:Ue,blending:jt,depthWrite:!1,toneMapped:!1}));return D.rotation.x=Math.PI/2,D.position.y=we,ye.add(D),D}{const ye=new vn;ye.position.set(6.72,0,-1.65);const xe=new ht(new Oi(.62,.72,.42,28),new Ti({color:"#0d2434",roughness:.4,metalness:.6}));xe.position.y=.21,ye.add(xe);const we=new Ti({color:"#6e4c1d",emissive:"#ffb84d",emissiveIntensity:1.05,metalness:.45,roughness:.28,transparent:!0,opacity:.86}),be=10;for(let L=0;L<be;L++){const Z=L/(be-1),ve=.5*(1-.52*Z),K=.5*(1-.57*(Z+1/be)),Q=.62+.16*Z,De=new ht(new Oi(K,ve,Q,24,1,!0),we),Pe=.48+L*.65+Q/2;De.position.y=Pe,ye.add(De),V(ye,ve+.025,.48+L*.65,.022,"#ffd37f",.75)}const Ze=new ht(new zf(.2,.32,20),new Ut({color:"#ffd88a",toneMapped:!1}));Ze.position.y=.48+be*.65+.13,ye.add(Ze);const Ue=new ht(new Oi(.018,.035,1.35,8),new Ut({color:"#ffe2a6",toneMapped:!1}));Ue.position.y=Ze.position.y+.72,ye.add(Ue);const D=xf(e,"#ffbe55",2.4,.55);D.position.y=Ze.position.y+.3,ye.add(D),i.add(ye)}{const ye=new vn;ye.position.set(9.42,0,-.08);const xe=new ht(new Xn(4.5,.72,2.35),new Ti({color:"#0c2638",roughness:.4,metalness:.55}));xe.position.y=.36,ye.add(xe);const we=new ht(new wo(1,36,18,0,Math.PI*2,0,Math.PI/2),new Ti({color:"#21506a",emissive:"#37c7e4",emissiveIntensity:.55,metalness:.68,roughness:.24,transparent:!0,opacity:.9}));we.scale.set(2.38,.58,1.25),we.position.y=.72,ye.add(we);for(let be=-2;be<=2;be++){const Ze=new ht(new Xn(.035,.055,2.1-Math.abs(be)*.22),new Ut({color:"#6ff1ff",transparent:!0,opacity:.64,blending:jt,depthWrite:!1,toneMapped:!1}));Ze.position.set(be*.78,1.13-Math.abs(be)*.09,0),Ze.rotation.y=be*.08,ye.add(Ze)}i.add(ye)}{let ye=function(ve,K,Q){const De=new vn;De.position.set(ve,.048,K),De.rotation.y=Q;const Pe=new ht(new Xn(.46,.032,8.6),we);De.add(Pe);for(let de=-6;de<=6;de++){const We=new ht(new Xn(.09,.012,.36),be);We.position.set(0,.025,de*.64),De.add(We)}for(const de of[-.46,.46]){const We=new ht(new Xn(.025,.02,8.6),new Ut({color:"#3de8ff",transparent:!0,opacity:.38,blending:jt,depthWrite:!1,toneMapped:!1}));We.position.set(de,.02,0),De.add(We)}xe.add(De)};const xe=new vn;xe.position.set(21,0,22.2);const we=new Ti({color:"#163848",emissive:"#1b6177",emissiveIntensity:.65,roughness:.45,metalness:.35}),be=new Ut({color:"#b9fbff",transparent:!0,opacity:.55,blending:jt,depthWrite:!1,toneMapped:!1});ye(-.85,0,-.16),ye(1.15,1.45,-.16);const Ze=new ht(new Xn(3.1,.72,1.45),new Ti({color:"#102d3f",roughness:.38,metalness:.55}));Ze.position.set(1.05,.36,-.75),Ze.rotation.y=-.16,xe.add(Ze);const Ue=new ht(new wo(1,30,14,0,Math.PI*2,0,Math.PI/2),new Ti({color:"#1c4b5e",emissive:"#3ed7ec",emissiveIntensity:.42,metalness:.62,roughness:.3,transparent:!0,opacity:.88}));Ue.scale.set(1.72,.56,.95),Ue.position.set(1.05,.72,-.75),Ue.rotation.y=-.16,xe.add(Ue);const D=new ht(new Oi(.1,.17,2.3,12),new Ti({color:"#35586c",emissive:"#2ea9be",emissiveIntensity:.4,metalness:.5,roughness:.3}));D.position.set(-2.55,1.15,1.65),xe.add(D);const L=new ht(new Oi(.32,.22,.3,16),new Ut({color:"#7af2ff",transparent:!0,opacity:.8,toneMapped:!1}));L.position.set(-2.55,2.36,1.65),xe.add(L);const Z=xf(e,"#52f0ff",1.5,.56);Z.position.set(-2.55,2.45,1.65),xe.add(Z),i.add(xe)}const se=Oc.cells,re=Math.max(...se.map(ye=>ye.demand)),z=new Xn(Oc.step*.9,1,Oc.step*.9),ie=new Ut({color:"#ffffff",transparent:!0,opacity:.38,blending:jt,depthWrite:!1,toneMapped:!1}),Oe=new dh(z,ie,se.length),te=new vt("#0a4d79"),me=new vt("#15b8ad"),ge=new vt("#ffc65c");se.forEach((ye,xe)=>{const we=Math.min(1,Math.pow(ye.demand/re,.62)),be=.035+we*1.12;$.position.set(ye.x,be/2+.025,ye.z),$.rotation.set(0,0,0),$.scale.set(1,be,1),$.updateMatrix(),Oe.setMatrixAt(xe,$.matrix);const Ze=we<.52?te.clone().lerp(me,we/.52):me.clone().lerp(ge,(we-.52)/.48);Oe.setColorAt(xe,Ze)}),Oe.instanceMatrix.needsUpdate=!0,Oe.instanceColor&&(Oe.instanceColor.needsUpdate=!0);const _e=new vn;_e.add(Oe);for(const ye of ka){const xe=j0[ye.id],we=new ht(new No(ye.sigma*8.2,ye.sigma*8.2),new Ut({map:e,color:xe,transparent:!0,opacity:.075,blending:jt,depthWrite:!1,toneMapped:!1}));we.rotation.x=-Math.PI/2,we.position.set(ye.x,.018,ye.z),_e.add(we)}i.add(_e),t.heat=_e;const Ae=[];function Ve(ye,xe,we=.035,be=.3,Ze=.04){const Ue=ye.map(([K,Q])=>new B(K,Ze,Q)),D=new hf(Ue,!1,"catmullrom",.35),L=new Na(D,70,we,5,!1),Z=new Ut({color:xe,transparent:!0,opacity:be,blending:jt,depthWrite:!1,toneMapped:!1}),ve=new ht(L,Z);return i.add(ve),{curve:D,mesh:ve}}{const ye=Ve([[-1.8,.6],[.6,2.4],[6.4,3.5],[10.4,4.6],[10.6,7],[9,8]],"#2da9ba",.032,.3),xe=Ve([[6.2,-7.6],[6.8,-5],[7.2,-2],[9.2,.3],[10.6,-1.8],[12.4,-5]],"#2aa8d0",.03,.28),we=Ve([[-1.8,.6],[-3,-2.6],[1.8,-4],[6.2,-7.6]],"#4c88c8",.028,.22);Ae.push({curve:ye.curve,dots:7,speed:.025,color:"#9cf8ff"},{curve:xe.curve,dots:8,speed:.032,color:"#a9fff1"},{curve:we.curve,dots:5,speed:.022,color:"#bfe0ff"})}const it=[new B(9.4,1.45,0),new B(11.8,2.4,4.2),new B(14.4,3.6,8.8),new B(16.8,4.1,13.8),new B(19,3,18.2),new B(20.6,1.35,21.4)],St=new hf(it,!1,"catmullrom",.35),Le=new ht(new Na(St,120,.052,6,!1),new Ut({color:"#38f0d0",transparent:!0,opacity:.56,blending:jt,depthWrite:!1,toneMapped:!1}));i.add(Le);const at=new ht(new Na(St,120,.12,6,!1),new Ut({color:"#1fd5c0",transparent:!0,opacity:.085,blending:jt,depthWrite:!1,toneMapped:!1}));i.add(at),Ae.push({curve:St,dots:15,speed:.042,color:"#ccfff7",size:.11});const W=[];for(const ye of Ae)for(let xe=0;xe<ye.dots;xe++){const we=new ht(new wo(ye.size??.075,8,8),new Ut({color:ye.color,transparent:!0,opacity:.95,blending:jt,depthWrite:!1,toneMapped:!1}));we.userData={curve:ye.curve,offset:xe/ye.dots,speed:ye.speed},i.add(we),W.push(we)}{const ye=W0(20261220),xe=260,we=new Float32Array(xe*3);for(let Ue=0;Ue<xe;Ue++)we[Ue*3]=-22+ye()*58,we[Ue*3+1]=1.2+ye()*24,we[Ue*3+2]=-25+ye()*62;const be=new tn;be.setAttribute("position",new ii(we,3));const Ze=new zv({color:"#6deede",size:.11,transparent:!0,opacity:.34,blending:jt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});i.add(new y2(be,Ze))}return t.root=i,t.transit=Ae,{groups:t,movingDots:W,heatMat:ie,buildingsGroup:fe,groundShape:o}}function X0(s,e,t){const i=document.createElement("div");return i.className=e,i.innerHTML=t,s.appendChild(i),i}const bT=Qe.forwardRef(function({plan:e,show:t,selectedId:i,onHoverStation:o,onSelectStation:l},c){const d=Qe.useRef(null),h=Qe.useRef(null),p=Qe.useRef(e),m=Qe.useRef(t),[v,_]=Qe.useState(null),M=Qe.useRef(null);Qe.useEffect(()=>{p.current=e,m.current=t},[e,t]),Qe.useImperativeHandle(c,()=>({resetView(){const x=h.current;x&&(x.flyTo(new B(2.6,45.5,55.5),new B(5.2,0,6.6),1.15),x.controls.autoRotate=!0)},focusOn(x,g,b=27){const A=h.current;if(!A)return;const w=new B(-.12,.82,.62).normalize(),U=new B(x,.4,g);A.flyTo(U.clone().addScaledVector(w,b),U,1.05)},capture(){const x=h.current;return x?(x.controls.update(),x.renderer.render(x.scene,x.camera),x.renderer.domElement.toDataURL("image/png")):null}})),Qe.useEffect(()=>{const x=d.current;if(!x)return;let g=x.clientWidth||900,b=x.clientHeight||700;const A=new p2;A.background=new vt("#050b12"),A.fog=new Uf(330514,.0042);const w=new ti(35,g/b,.1,320);w.position.set(2.6,45.5,55.5);const U=new f2({antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});U.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),U.setSize(g,b),U.outputColorSpace=$n,U.toneMapping=av,U.toneMappingExposure=1.15,U.domElement.style.display="block",U.domElement.style.width="100%",U.domElement.style.height="100%",U.domElement.style.cursor="grab",x.appendChild(U.domElement);const I=new oT(w,U.domElement);I.target.set(5.2,0,6.6),I.enableDamping=!0,I.dampingFactor=.065,I.minDistance=20,I.maxDistance=105,I.minPolarAngle=.32,I.maxPolarAngle=Math.PI*.465,I.autoRotate=!0,I.autoRotateSpeed=.26,I.enablePan=!0,I.screenSpacePanning=!1,I.update(),A.add(new K2("#8fd8ff","#07131d",1.5));const O=new eT("#bceaff",2.1);O.position.set(-18,42,22),A.add(O);const F=new F0("#ffc36b",95,32,2);F.position.set(6.5,8,-1.5),A.add(F);const P=new F0("#42f0dc",75,42,2);P.position.set(17,8,15),A.add(P);const R=wT(),{groups:H,movingDots:J,heatMat:$,buildingsGroup:ue}=TT(A,R),pe=new vn,ae=new vn,fe=new vn,V=new vn,se=new vn;A.add(ae,fe,pe,V,se);const re=document.createElement("div");re.className="scene-label-layer",x.appendChild(re);const z=[],ie={erqi:[0,2.8],cbd:[0,8.2],beilonghu:[0,4.8],eaststation:[-1.5,2.1],longzihu:[0,3.6],jingkai:[0,2.4],binhe:[0,4],airport:[0,4.3]};for(const K of ka){const Q=ie[K.id]??[0,3.2],De=X0(re,`district-label district-${K.id}`,`<span class="district-cn">${K.name}</span><span class="district-en">${K.en}</span>`);z.push({el:De,position:new B(K.x+Q[0],Q[1],K.z),layer:"district"})}new B(5.2,0,6.6);const Oe=new tT;let te=0,me=!1;const ge={scene:A,camera:w,renderer:U,controls:I,groups:H,heatMat:$,buildingsGroup:ue,labels:z,labelLayer:re,dynGroup:pe,covGroup:ae,candGroup:fe,hitGroup:V,pulseGroup:se,movingDots:J,glowTex:R,hitMeshes:[],pulseRings:[],markers:[],coverageMaterials:[],cameraTween:null,pointerDown:null,selectedId:i};ge.flyTo=(K,Q,De=1)=>{I.autoRotate=!1,ge.cameraTween={fromPos:w.position.clone(),toPos:K.clone(),fromTarget:I.target.clone(),toTarget:Q.clone(),start:Oe.elapsedTime,duration:De}},h.current=ge;const _e={easthub:{baseY:1.25},qianxi:{baseY:.28},airporthub:{baseY:.15}};function Ae(K){var Q;for(;K.children.length;){const De=K.children.pop();(Q=De.traverse)==null||Q.call(De,Pe=>{var de,We,Ee,Me;Pe.geometry&&((We=(de=Pe.geometry).dispose)==null||We.call(de)),Pe.material&&(Array.isArray(Pe.material)?Pe.material.forEach(Be=>{var Ce;return(Ce=Be.dispose)==null?void 0:Ce.call(Be)}):(Me=(Ee=Pe.material).dispose)==null||Me.call(Ee))})}}function Ve(K,Q){for(const Me of[pe,ae,fe,V,se])Ae(Me);for(const Me of z)Me.layer==="station"&&Me.el.remove();for(let Me=z.length-1;Me>=0;Me--)z[Me].layer==="station"&&z.splice(Me,1);ge.hitMeshes=[],ge.pulseRings=[],ge.markers=[],ge.coverageMaterials=[];const De=Oe.elapsedTime;if(!K)return;const Pe=new Set(K.selectedIds??[]),de=K.stations??[];for(const Me of de){const Be=new cr({transparent:!0,depthWrite:!1,blending:jt,side:gn,uniforms:{uColor:{value:new vt("#38f2d3")},uTime:{value:0},uFade:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
            varying vec2 vUv; uniform vec3 uColor; uniform float uTime; uniform float uFade;
            void main(){
              float d = clamp(distance(vUv, vec2(0.5))*2.0, 0.0, 1.0);
              float fill = 0.062*pow(1.0-d, 1.5);
              float ring = smoothstep(0.845, 0.955, d)*(1.0-smoothstep(0.962, 0.997, d));
              float innerGlow = 0.024*smoothstep(0.55,0.95,d)*(1.0-smoothstep(0.95,1.0,d));
              float scan = 0.5 + 0.5*sin(uTime*1.2 + d*9.0);
              float pulse = 0.86 + 0.14*scan;
              float alpha = (fill + ring*0.64 + innerGlow) * uFade * pulse;
              if(d >= 0.999) discard;
              gl_FragColor = vec4(uColor, alpha);
            }`});Be.userData={fadeStart:De},ge.coverageMaterials.push(Be);const Ce=new ht(new Ia(1,72),Be);Ce.rotation.x=-Math.PI/2,Ce.scale.set(Me.radius,Me.radius,1),Ce.position.set(Me.x,.085,Me.z),ae.add(Ce);const ze=new Ut({color:"#74ffe6",transparent:!0,opacity:0,blending:jt,depthWrite:!1,side:gn,toneMapped:!1}),qe=new ht(new Hr(.955,1,80),ze);qe.rotation.x=-Math.PI/2,qe.position.set(Me.x,.094,Me.z),qe.userData={radius:Me.radius,phase:(Me.x*.13+Me.z*.07)%1,fadeStart:De},se.add(qe),ge.pulseRings.push(qe)}for(const Me of cn){const Be=Pe.has(Me.id),Ce=M.current===Me.id;if(!Be){const ze=_e[Me.id]??{},qe=new vn;qe.position.set(Me.x,ze.baseY??0,Me.z);const Ke=new ht(new La(Ce?.27:.2,0),new Ut({color:Ce?"#e9fffb":"#89bcc8",transparent:!0,opacity:Ce?.98:.62,toneMapped:!1}));Ke.position.y=.68,Ke.userData.spin=.4+Fc(Me.id)%10*.015,qe.add(Ke);const ft=new ht(new Hr(.13,.19,24),new Ut({color:"#84cdd8",transparent:!0,opacity:.42,side:gn,depthWrite:!1,blending:jt,toneMapped:!1}));ft.rotation.x=-Math.PI/2,ft.position.y=.09,qe.add(ft),fe.add(qe),ge.markers.push({type:"candidate",id:Me.id,octa:Ke})}}for(let Me=0;Me<de.length;Me++){const Be=de[Me],ze=(_e[Be.id]??{}).baseY??0,qe=new vn;qe.position.set(Be.x,ze,Be.z),qe.userData.spawn=De;const Ke=Q===Be.id,ft=new ht(new Ia(.62,36),new Ut({color:"#2bf5d4",transparent:!0,opacity:.16,blending:jt,depthWrite:!1,side:gn,toneMapped:!1}));ft.rotation.x=-Math.PI/2,ft.position.y=.11,qe.add(ft);const j=new ht(new Hr(.33,.42,36),new Ut({color:"#9bfff0",transparent:!0,opacity:.92,side:gn,depthWrite:!1,blending:jt,toneMapped:!1}));j.rotation.x=-Math.PI/2,j.position.y=.13,qe.add(j);const Ge=new ht(new Hr(.56,.59,36,1,0,Math.PI*1.45),new Ut({color:"#43e8d1",transparent:!0,opacity:.6,side:gn,depthWrite:!1,blending:jt,toneMapped:!1}));Ge.rotation.x=-Math.PI/2,Ge.position.y=.135,qe.add(Ge);const he=new ht(new Oi(.045,.12,2.95,10,1,!0),new Ut({color:"#41f5d9",transparent:!0,opacity:.3,blending:jt,depthWrite:!1,side:gn,toneMapped:!1}));he.position.y=1.62,qe.add(he);const Se=new ht(new Oi(.012,.032,3.2,6,1,!0),new Ut({color:"#d1fff8",transparent:!0,opacity:.8,blending:jt,depthWrite:!1,toneMapped:!1}));Se.position.y=1.72,qe.add(Se);const $e=new Ut({color:"#b9fff5",toneMapped:!1}),je=new ht(new La(Ke?.36:.29,0),$e);je.position.y=3.25,qe.add(je);const dt=new ht(new La(Ke?.52:.43,0),new Ut({color:"#36f2d3",wireframe:!0,transparent:!0,opacity:Ke?.85:.52,toneMapped:!1}));dt.position.y=3.25,qe.add(dt);const Ot=xf(R,"#35f5d9",Ke?2.6:2.1,.72);if(Ot.position.y=3.25,qe.add(Ot),Ke){const Et=new ht(new Hr(.7,.76,40),new Ut({color:"#fff2b0",transparent:!0,opacity:.8,side:gn,depthWrite:!1,blending:jt,toneMapped:!1}));Et.rotation.x=-Math.PI/2,Et.position.y=.14,qe.add(Et)}pe.add(qe),ge.markers.push({type:"station",id:Be.id,group:qe,diamond:je,cage:dt,halo:Ot,beam:he,ring2:Ge,station:Be});const Jt=X0(re,`station-label${Ke?" is-selected":""}`,`<span class="st-idx">${String(Me+1).padStart(2,"0")}</span><span class="st-name">${Be.name}</span><span class="st-meta">${Math.round(Be.served)} 单/日 · ${Be.cost} 万</span>`);z.push({el:Jt,position:new B(Be.x,ze+3.95,Be.z),layer:"station",id:Be.id})}const We=new wo(.72,10,8),Ee=new Ut({transparent:!0,opacity:0,depthWrite:!1});for(const Me of cn){const Be=_e[Me.id]??{},Ce=new ht(We,Ee);Ce.position.set(Me.x,(Be.baseY??0)+.95,Me.z),Ce.userData.id=Me.id,V.add(Ce),ge.hitMeshes.push(Ce)}it()}function it(){const K=m.current??{};ae.visible=K.coverage!==!1,se.visible=K.coverage!==!1,fe.visible=K.candidates!==!1,H.heat.visible=K.heat!==!1,ue.visible=K.buildings!==!1,re.classList.toggle("hide-district",K.labels===!1),re.classList.toggle("hide-station",K.labels===!1);for(const Q of z)Q.layer==="station"&&(Q.el.style.display=K.labels===!1?"none":"");for(const Q of z)Q.layer==="district"&&(Q.el.style.display=K.labels===!1?"none":"")}ge.applyVisibility=it,ge.rebuild=Ve;const St=new nT,Le=new He;function at(K){const Q=U.domElement.getBoundingClientRect(),De=(K.clientX-Q.left)/Q.width*2-1,Pe=-((K.clientY-Q.top)/Q.height)*2+1;Le.set(De,Pe),St.setFromCamera(Le,w);const de=St.intersectObjects(ge.hitMeshes,!1);return de.length?de[0].object.userData.id:null}function W(K){var De,Pe;const Q=at(K);if(Q!==M.current){M.current=Q;const de=x.getBoundingClientRect();if(Q){jc[Q];const We=(Pe=(De=p.current)==null?void 0:De.selectedIds)==null?void 0:Pe.includes(Q);_({id:Q,x:K.clientX-de.left,y:K.clientY-de.top,isSelected:We})}else _(null);o==null||o(Q),h.current&&h.current.rebuild(p.current,h.current.selectedId)}else if(Q){const de=x.getBoundingClientRect();_(We=>We&&{...We,x:K.clientX-de.left,y:K.clientY-de.top})}U.domElement.style.cursor=Q?"pointer":ge._dragging?"grabbing":"grab"}function ye(){M.current=null,_(null),o==null||o(null),h.current&&h.current.rebuild(p.current,h.current.selectedId)}function xe(){ge._dragging=!0,U.domElement.style.cursor="grabbing",I.autoRotate=!1}function we(){ge._dragging=!1,U.domElement.style.cursor=M.current?"pointer":"grab"}let be=null;function Ze(K){be={x:K.clientX,y:K.clientY},xe()}function Ue(K){if(be&&Math.hypot(K.clientX-be.x,K.clientY-be.y)>5)return;const Q=at(K);Q&&(l==null||l(Q))}U.domElement.addEventListener("pointermove",W),U.domElement.addEventListener("pointerleave",ye),U.domElement.addEventListener("pointerdown",Ze),window.addEventListener("pointerup",we),U.domElement.addEventListener("click",Ue);const D=()=>{I.autoRotate=!1};I.addEventListener("start",D);const L=new ResizeObserver(()=>{const K=x.clientWidth||900,Q=x.clientHeight||700;K===g&&Q===b||(g=K,b=Q,w.aspect=K/Q,w.updateProjectionMatrix(),U.setSize(K,Q))});L.observe(x);const Z=new B;function ve(){var Pe;if(me)return;te=requestAnimationFrame(ve);const K=Oe.getElapsedTime();if(Math.min(Oe.getDelta(),.05),ge.cameraTween){const de=ge.cameraTween,We=Math.min(1,(K-de.start)/de.duration),Ee=We<.5?4*We*We*We:1-Math.pow(-2*We+2,3)/2;w.position.lerpVectors(de.fromPos,de.toPos,Ee),I.target.lerpVectors(de.fromTarget,de.toTarget,Ee),We>=1&&(ge.cameraTween=null)}I.update(),$.opacity=.365+Math.sin(K*1.35)*.035;for(const de of ge.markers)if(de.type==="station"){const We=K-de.group.userData.spawn,Ee=Math.min(1,We/.55),Me=1-Math.pow(1-Ee,3);de.group.scale.setScalar(.55+.45*Me+Math.sin(K*1.8+de.station.x)*.012),de.diamond.rotation.y=K*.75+de.station.x,de.diamond.rotation.x=Math.sin(K*.6+de.station.z)*.15,de.diamond.position.y=3.25+Math.sin(K*1.5+de.station.x*.6)*.085,de.cage.rotation.y=-K*.5+de.station.z,de.cage.position.y=de.diamond.position.y,de.halo.position.y=de.diamond.position.y,de.halo.material.opacity=.55+.16*Math.sin(K*2.1+de.station.x),de.ring2.rotation.z=K*.65,de.beam.material.opacity=.25+.08*Math.sin(K*2.4+de.station.z)}else de.type==="candidate"&&(de.octa.rotation.y=K*.55+Fc(de.id)%10*.2,de.octa.position.y=.68+Math.sin(K*1.5+Fc(de.id)%7)*.035);for(const de of ge.pulseRings){const We=K-de.userData.fadeStart,Ee=Math.min(1,We/.8),Me=(K*.19+de.userData.phase)%1,Be=de.userData.radius*(.16+.86*Me);de.scale.set(Be,Be,1),de.material.opacity=(1-Me)*.25*Ee}for(const de of ge.coverageMaterials)de.uniforms.uTime.value=K,de.uniforms.uFade.value=Math.min(1,(K-de.userData.fadeStart)/.75);for(const de of J){const{curve:We,offset:Ee,speed:Me}=de.userData,Be=(Ee+K*Me)%1,Ce=We.getPointAt(Be);de.position.copy(Ce);const ze=.8+.25*Math.sin(K*3+Ee*20);de.scale.setScalar(ze)}!ge.cameraTween&&I.autoRotate;const Q=g,De=b;if(((Pe=m.current)==null?void 0:Pe.labels)!==!1){const de=[],We=[];for(const Ce of z){Z.copy(Ce.position).project(w);const ze=Z.z>-1&&Z.z<1&&Math.abs(Z.x)<1.15&&Math.abs(Z.y)<1.15;if(Ce._visible=ze,Ce._x=(Z.x*.5+.5)*Q,Ce._y=(-Z.y*.5+.5)*De,!ze){Ce.el.style.opacity="0";continue}Ce.layer==="station"?de.push(Ce):We.push(Ce)}de.sort((Ce,ze)=>Ce._y-ze._y);const Ee=[],Me=[[0,0],[0,-34],[-92,-12],[92,-12],[0,-68],[-112,-42],[112,-42],[0,26],[-105,22],[105,22],[0,54],[-120,-72],[120,-72]];for(const Ce of de){const ze=Ce.el.offsetWidth||150,qe=Ce.el.offsetHeight||24;let Ke=Me[0];for(const ft of Me){const j={l:Ce._x+ft[0]-ze/2,r:Ce._x+ft[0]+ze/2,t:Ce._y+ft[1]-qe,b:Ce._y+ft[1]+1};if(j.l<4||j.r>Q-4||j.t<4||j.b>De-4)continue;if(!Ee.some(he=>j.l<he.r+5&&j.r>he.l-5&&j.t<he.b+4&&j.b>he.t-4)){Ke=ft,Ee.push(j);break}}Ce.el.style.transform=`translate3d(${(Ce._x+Ke[0]).toFixed(1)}px, ${(Ce._y+Ke[1]).toFixed(1)}px, 0)`,Ce.el.style.opacity="1"}const Be=[...Ee];for(const Ce of We){const ze=Ce.el.offsetWidth||110,qe=Ce.el.offsetHeight||26,Ke={l:Ce._x-ze/2,r:Ce._x+ze/2,t:Ce._y-qe/2,b:Ce._y+qe/2},ft=Be.some(j=>Ke.l<j.r+3&&Ke.r>j.l-3&&Ke.t<j.b+3&&Ke.b>j.t-3);Ce.el.style.transform=`translate3d(${Ce._x.toFixed(1)}px, ${Ce._y.toFixed(1)}px, 0)`,Ce.el.style.opacity=ft?"0":"0.86",ft||Be.push(Ke)}}U.render(A,w)}return ve(),()=>{me=!0,cancelAnimationFrame(te),L.disconnect(),U.domElement.removeEventListener("pointermove",W),U.domElement.removeEventListener("pointerleave",ye),U.domElement.removeEventListener("pointerdown",Ze),window.removeEventListener("pointerup",we),U.domElement.removeEventListener("click",Ue),I.removeEventListener("start",D),I.dispose(),re.remove(),U.dispose(),U.domElement.parentNode===x&&x.removeChild(U.domElement),h.current=null}},[]),Qe.useEffect(()=>{const x=h.current;x&&(x.selectedId=i,x.rebuild(p.current,i))},[e,i]),Qe.useEffect(()=>{const x=h.current;x&&x.applyVisibility()},[t]);const E=v?jc[v.id]:null,T=E?dr[E.districtId]:null;return S.jsx("div",{className:"city-scene",ref:d,children:v&&E&&S.jsxs("div",{className:"map-tooltip",style:{left:v.x+16,top:v.y-14},children:[S.jsxs("div",{className:"tooltip-top",children:[S.jsx("span",{className:`tooltip-dot${v.isSelected?" on":""}`}),S.jsx("span",{className:"tooltip-name",children:E.name}),S.jsx("span",{className:`tooltip-tag${v.isSelected?" on":""}`,children:v.isSelected?"推荐站点":"候选站点"})]}),S.jsxs("div",{className:"tooltip-sub",children:[T==null?void 0:T.name," · ",E.land]}),S.jsxs("div",{className:"tooltip-grid",children:[S.jsxs("span",{children:["单站投资 ",S.jsxs("b",{children:[E.cost," 万"]})]}),S.jsxs("span",{children:["服务半径 ",S.jsxs("b",{children:[E.radius," km"]})]}),S.jsxs("span",{children:["设计产能 ",S.jsxs("b",{children:[E.capacity," 单/日"]})]}),S.jsxs("span",{children:["模拟需求 ",S.jsx("b",{children:Math.round(E.standaloneCoverage??0)})]})]})]})})}),Vr=200,To=800,AT={campus:["高校","大学","校园","学生","郑航","龙子湖","高教","学校","学院"],commercial:["商业","商圈","CBD","cbd","商务","写字楼","会展","总部","商场","楼宇"],residential:["居住","社区","居民","住宅","小区","生活区","人口"],logistics:["物流","快递","货运","仓储","航空港","机场","保税","航空货运","制造业","产业园区"]},_f={campus:"高校",commercial:"商业",residential:"居住",logistics:"物流"},CT={campus:1.7,commercial:1.45,logistics:1.6,residential:1.4},RT=[{ids:["airport"],words:["航空港","机场","航空货运","综保区","新郑"]},{ids:["longzihu"],words:["龙子湖","郑航","高校园区","高教"]},{ids:["cbd","beilonghu"],words:["郑东新区","CBD","cbd","千玺","会展","金融岛","北龙湖"]},{ids:["eaststation"],words:["东站","高铁站","枢纽"]},{ids:["jingkai"],words:["经开区","经开","制造城","物流园"]},{ids:["binhe"],words:["滨河","国际新城"]},{ids:["erqi"],words:["二七","老城","老城区"]}],PT=/更重视|更加重视|重点|优先|侧重|聚焦|主要面向|主要服务|面向|转向|改为|调整为/,LT=/兼顾|也考虑|适当|关注一下|增加.*关注/,NT=/解读|解释|为什么|为何|分析一下|总结|概括|讲讲|说说.*方案|当前方案/,$0={零:0,一:1,二:2,两:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9},Y0={十:10,百:100,千:1e3};function DT(s){let e=0,t=0;for(const i of s)if(i in $0)t=$0[i];else if(i in Y0){const o=Y0[i];t===0&&o===10&&(t=1),e+=t*o,t=0}else return NaN;return e+t}function IT(s){let e=s.match(/(\d+(?:\.\d+)?)\s*(?:万元|万|w|W)/);if(e)return Number(e[1]);if(e=s.match(/([零一二两三四五六七八九十百千]+)\s*万元?/),e){const t=DT(e[1]);if(Number.isFinite(t))return t}return e=s.match(/(?:预算|投资|资金)(?:调整|降|提高|增加|改|控制)?(?:到|至|为|在)?\s*(\d{3,4}(?:\.\d+)?)(?:\s*元)?/),e?Number(e[1]):null}function UT(s){return{budget:s.budget,weights:{...s.weights},districtBoosts:{...s.districtBoosts??{}},mode:s.mode??"balanced"}}function Zc(s){const t=Object.entries(s.weights??{}).filter(([,o])=>o>=1.24).sort((o,l)=>l[1]-o[1]).map(([o,l])=>`${_f[o]} ×${l.toFixed(2)}`),i=Object.entries(s.districtBoosts??{}).filter(([,o])=>o>1.01).map(([o,l])=>{var c;return`${((c=dr[o])==null?void 0:c.name)??o} ×${l.toFixed(2)}`});return{labels:t,boosts:i,modeLabel:(Bi[s.mode]??Bi.balanced).label}}function Jv(s,e=Kv){const t=String(s??"").trim(),i=UT(e),o=[];let l=IT(t),c=!1;l!==null&&(l<Vr&&(l=Vr,c=!0),l>To&&(l=To,c=!0),Math.abs(l-i.budget)>1e-9&&(o.push(`预算 ${i.budget} 万 → ${l} 万`),i.budget=l));const d=t.replace(/低空物流(?:服务)?(?:网络|体系)?/g,"").replace(/物流服务网络/g,""),h=[];for(const[x,g]of Object.entries(AT))g.some(b=>d.includes(b))&&h.push(x);const p={};for(const{ids:x,words:g}of RT)if(g.some(b=>t.includes(b)))for(const b of x)p[b]=1.18;const m=PT.test(t)||h.length>0,v=LT.test(t);if(h.length>0)if(m){const x={campus:1,commercial:1,residential:1,logistics:1};for(const g of h)x[g]=CT[g]+(h.length===1?.15:0);i.weights=x,i.districtBoosts={},o.push(`偏好更新：${h.map(g=>_f[g]).join(" + ")}优先`),h.includes("logistics")&&/航空港|机场|航空货运|综保区/.test(t)&&(i.districtBoosts.airport=1.45),h.includes("campus")&&/龙子湖|郑航|高教/.test(t)&&(i.districtBoosts.longzihu=1.38);for(const[g,b]of Object.entries(p))i.districtBoosts[g]=Math.max(i.districtBoosts[g]??1,b+.1)}else{for(const x of h)i.weights[x]=Math.min(1.9,(i.weights[x]??1)+.2);for(const[x,g]of Object.entries(p))i.districtBoosts[x]=Math.min(1.8,(i.districtBoosts[x]??1)+.12);o.push(`偏好微调：${h.map(x=>_f[x]).join(" + ")}关注度上调`)}if(h.length===0&&Object.keys(p).length>0){m&&(i.districtBoosts={});for(const[x,g]of Object.entries(p))i.districtBoosts[x]=Math.max(i.districtBoosts[x]??1,m?g+.18:g);o.push(`区域侧重：${Object.keys(p).map(x=>{var g;return((g=dr[x])==null?void 0:g.name)??x}).join("、")}`)}let _=i.mode;/回本优先|回本|回收期|盈利优先|利润优先|赚钱|投资回报优先|回报优先|现金回报/.test(t)?_="roi":/覆盖优先|覆盖率优先|覆盖更多人|最大覆盖|服务更多|普惠|广泛覆盖|覆盖面优先/.test(t)?_="coverage":/均衡|平衡|稳健|综合/.test(t)&&(_="balanced"),_!==i.mode&&(o.push(`决策模式：${Bi[i.mode].label} → ${Bi[_].label}`),i.mode=_);const M=NT.test(t)&&o.length===0,E=o.length>0||M||h.length>0,T=c?`预算已按演示范围限制在 ${Vr}–${To} 万元。`:"";return{prefs:i,parsed:{budgetChanged:l!==null&&l!==e.budget,mentionedTypes:h,districtBoosts:p,modeChanged:_!==e.mode,isShift:m,isSoft:v,explainOnly:M,understood:E,actions:o,clamped:c,note:T}}}function OT(s,e){const t=(s-e)*100;return`${t>=0?"+":""}${t.toFixed(1)} pp`}function _h(s,e,t=1,i=""){const o=s-e;return`${o>=0?"+":""}${o.toFixed(t)}${i}`}function FT(s){const{labels:e,boosts:t,modeLabel:i}=Zc(s),o=[];return e.length&&o.push(e.join("、")),t.length&&o.push(t.join("、")),o.push(i),o.join(" · ")}function Wc({userText:s,prefs:e,plan:t,previous:i=null,parsed:o=null}){var M,E,T,x;const l=((M=o==null?void 0:o.parsed)==null?void 0:M.explainOnly)||/解读|解释|为什么|为何|分析/.test(s??"");FT(e);const c=t.payback?`${t.payback.toFixed(2)} 年`:"暂不可回本",d=i&&i.selectedIds.join("|")!==t.selectedIds.join("|")?`已按 ${e.budget} 万元预算重新求解`:l?"当前方案解读":t.count>0?`已生成 ${e.budget} 万元建设方案`:"当前预算下暂无可行方案";if(t.count===0){const g=`在 ${e.budget} 万元预算下，没有任何候选站点的单站投资低于预算，暂时无法形成网络。建议提高预算。`;return{title:d,lead:g,bullets:[],insight:"求解器没有输出“看起来有方案”的假结果，而是如实反馈不可行。",footer:"口径：模拟数据 · 静态回收期未计融资、税费与折旧。",plain:`${d}
${g}`}}const h=`${d}：推荐建设 ${t.count} 座起降站，总投入 ${t.spent} 万元（预算余量 ${t.remainingBudget} 万元）。预计服务 ${Math.round(t.servedRaw)} 单/日、需求覆盖率 ${ur(t.coverage)}，年经营利润 ${t.annualProfit.toFixed(1)} 万元，静态回收期约 ${c}。`,p=[];if(i&&i.selectedIds.join("|")!==t.selectedIds.join("|")){const g=i.stations.filter(U=>!t.selectedIds.includes(U.id)),b=t.stations.filter(U=>!i.selectedIds.includes(U.id)),A=t.stations.filter(U=>i.selectedIds.includes(U.id)),w=[];g.length&&w.push(`撤出：${g.map(U=>U.name).join("、")}`),b.length&&w.push(`新增：${b.map(U=>U.name).join("、")}`),A.length&&w.push(`保留：${A.map(U=>U.name).join("、")}`),w.length&&p.push({label:"站点变化",text:w.join("；")+"。"}),p.push({label:"代价与取舍",text:`投入 ${_h(t.spent,i.spent,0," 万元")}，需求覆盖率 ${OT(t.coverage,i.coverage)}，年利润 ${_h(t.annualProfit,i.annualProfit,1," 万元")}，回收期 ${i.payback?_h(t.payback??0,i.payback,2," 年"):"重新计算"}。${t.coverage<i.coverage?"预算约束下，系统优先保留了边际需求更高的站点。":"新增投入开始转化为覆盖增量。"}`})}else{const g=[...t.stations].sort((b,A)=>A.marginalRaw-b.marginalRaw);for(const b of g.slice(0,5)){const A=dr[b.districtId],w=b.utilization>=.985?"接近满载":b.utilization>=.78?"产能利用充分":"保留弹性运力",U=(((E=e.districtBoosts)==null?void 0:E[b.districtId])??1)>1.01?"，获得区域偏好加成":"";p.push({label:b.name,text:`${A.name} · ${b.land}，投资 ${b.cost} 万元，预计服务 ${Math.round(b.served)} 单/日（${w}${U}）；移除它会使全网服务量减少约 ${Math.round(b.marginalRaw)} 单/日。`})}if(t.stations.length>5){const b=new Set(g.slice(0,5).map(w=>w.id)),A=t.stations.filter(w=>!b.has(w.id)).map(w=>w.name);A.length&&p.push({label:"网络补位",text:`${A.join("、")}承担边缘需求与网络冗余，提升整体服务覆盖。`})}}let m;if((T=o==null?void 0:o.parsed)!=null&&T.budgetChanged&&i)m="这是预算约束下的主动取舍：不是简单“少建几座”，而是重新比较每座候选站的边际需求、容量与投资效率后，保留更值得先建的网络骨架。";else if(e.mode==="coverage")m="当前为“覆盖优先”，求解器更偏向服务更多人口与高校；若更看重回本，可输入“改成回本优先”重新比较。";else if(e.mode==="roi")m="当前为“回本优先”，求解器提高利润与资本效率的权重，可能容忍较低的服务覆盖率。";else{const g=(x=t.rejected)!=null&&x.length?Math.min(...t.rejected.map(b=>b.cost)):null;g&&t.remainingBudget<g?m=`还有 ${t.remainingBudget} 万元预算余量，但不足以再建一座候选站（最低 ${g} 万元），因此没有为花完预算而强行加站。`:m=`剩余 ${t.remainingBudget} 万元未继续投入，是因为新增站点带来的边际效用不足以抵消投资回报下降；系统不追求“把预算花完”。`}const v=`测算口径：模拟需求 2,750 单/日 · 单均收入 ${t.revenuePerOrder.toFixed(1)} 元 · 单均变动成本 ${Nt.variableCostPerOrder} 元 · 单站年固定运营成本 ${Nt.fixedOpexPerStation} 万元 · 静态回收期。`,_=`${h}

${p.map(g=>`• ${g.label}：${g.text}`).join(`
`)}

${m}
${v}`;return{title:d,lead:h,bullets:p,insight:m,footer:v,plain:_}}function kT(s){const e=String(s).trim();return{title:"我还没有完全理解这条指令",lead:`“${e.length>48?`${e.slice(0,48)}…`:e}”里没有识别到预算、客群偏好、区域侧重或决策模式。`,bullets:[{label:"试试这样问",text:"“预算降到 300 万” / “更重视航空港物流” / “改成回本优先” / “解读当前方案”"}],insight:"当前方案保持不变。你也可以直接拖动左侧预算滑块，地图与指标会同步重算。",footer:"提示：所有计算都在本地完成，不依赖网络。",plain:""}}function Ta({value:s,digits:e=0,className:t=""}){const[i,o]=Qe.useState(s),l=Qe.useRef(s),c=Qe.useRef(0);return Qe.useEffect(()=>{const d=Number.isFinite(l.current)?l.current:s,h=Number.isFinite(s)?s:0,p=performance.now(),m=420;cancelAnimationFrame(c.current);const v=_=>{const M=Math.min(1,(_-p)/m),E=1-Math.pow(1-M,3),T=d+(h-d)*E;o(T),M<1?c.current=requestAnimationFrame(v):l.current=h};return c.current=requestAnimationFrame(v),()=>cancelAnimationFrame(c.current)},[s]),S.jsx("span",{className:t,children:Number(i||0).toLocaleString("zh-CN",{minimumFractionDigits:e,maximumFractionDigits:e})})}function bc({icon:s,label:e,value:t,unit:i,sub:o,tone:l="teal",delay:c=0}){return S.jsxs("div",{className:`metric-card tone-${l}`,style:{"--delay":`${c}ms`},children:[S.jsxs("div",{className:"metric-head",children:[S.jsx("span",{className:"metric-icon",children:S.jsx(s,{size:14,strokeWidth:1.9})}),S.jsx("span",{className:"metric-label",children:e})]}),S.jsxs("div",{className:"metric-value-row",children:[S.jsx("span",{className:"metric-value",children:t}),i&&S.jsx("span",{className:"metric-unit",children:i})]}),S.jsx("div",{className:"metric-sub",children:o})]})}function zT({prefs:s,plan:e,onBudgetChange:t,onBudgetCommit:i,onModeChange:o,onQuickPrompt:l}){const c=Zc(s),d=(s.budget-Vr)/(To-Vr)*100,h=s.budget>0?Math.min(100,e.spent/s.budget*100):0,p=e.payback==null?"warm":e.payback<=4.2?"teal":e.payback<=5.2?"cyan":"amber",m=[{label:"建安与起降设施",pct:Nt.constructionShare,color:"#41e8d0"},{label:"飞行器与充换电",pct:Nt.equipmentShare,color:"#52b8ff"},{label:"运营准备金",pct:Nt.reserveShare,color:"#f6c163"}];return S.jsxs("aside",{className:"left-panel panel-scroll",children:[S.jsxs("section",{className:"side-section scenario-overview",children:[S.jsxs("div",{className:"section-kicker",children:[S.jsx("span",{children:"SCENARIO · 规划情景"}),S.jsxs("span",{className:"live-chip",children:[S.jsx("i",{})," 实时求解"]})]}),S.jsxs("div",{className:"scenario-city",children:[S.jsx("div",{className:"city-pin",children:S.jsx(Mh,{size:17})}),S.jsxs("div",{children:[S.jsx("div",{className:"city-name",children:"河南 · 郑州"}),S.jsx("div",{className:"city-sub",children:"低空物流基础设施选址 · 模拟情景"})]})]}),S.jsxs("div",{className:"budget-block",children:[S.jsxs("div",{className:"budget-label-row",children:[S.jsxs("span",{children:[S.jsx(nv,{size:14})," 建设预算"]}),S.jsx("span",{className:"budget-hint",children:"可拖动 · 实时重算"})]}),S.jsxs("div",{className:"budget-value-row",children:[S.jsx("span",{className:"currency",children:"¥"}),S.jsx("span",{className:"budget-value",children:S.jsx(Ta,{value:s.budget,digits:0})}),S.jsx("span",{className:"budget-unit",children:"万元"}),S.jsxs("span",{className:"budget-spent",children:["已用 ",e.spent," 万"]})]}),S.jsxs("div",{className:"budget-slider-wrap",children:[S.jsx("div",{className:"slider-track-bg"}),S.jsx("div",{className:"slider-track-fill",style:{width:`${d}%`}}),S.jsx("div",{className:"slider-ticks",children:[200,300,400,500,600,700,800].map(v=>S.jsx("span",{className:v===300||v===500||v===800?"major":"",style:{left:`${(v-Vr)/(To-Vr)*100}%`}},v))}),S.jsx("input",{"aria-label":"建设预算（万元）",className:"budget-slider",type:"range",min:Vr,max:To,step:"10",value:s.budget,onChange:v=>t(Number(v.target.value)),onPointerUp:v=>i(Number(v.currentTarget.value)),onKeyUp:v=>i(Number(v.currentTarget.value)),onTouchEnd:v=>i(Number(v.currentTarget.value))})]}),S.jsxs("div",{className:"slider-labels",children:[S.jsx("span",{children:"200 万"}),S.jsx("span",{className:"slider-quick",onClick:()=>l("把预算调整到 300 万元"),children:"300"}),S.jsx("span",{className:"slider-quick",onClick:()=>l("把预算调整到 500 万元"),children:"500"}),S.jsx("span",{className:"slider-quick",onClick:()=>l("把预算调整到 800 万元"),children:"800 万"})]})]}),S.jsxs("div",{className:"pref-block",children:[S.jsx("div",{className:"pref-title",children:"已解析偏好"}),S.jsxs("div",{className:"pref-chips",children:[c.labels.map(v=>S.jsx("span",{className:"pref-chip",children:v},v)),c.boosts.map(v=>S.jsx("span",{className:"pref-chip boost",children:v},v)),c.labels.length===0&&S.jsx("span",{className:"pref-chip muted",children:"无额外客群偏好"})]}),S.jsx("div",{className:"mode-switch",role:"group","aria-label":"决策模式",children:Object.entries(Bi).map(([v,_])=>S.jsx("button",{className:`mode-btn${s.mode===v?" active":""}`,onClick:()=>o(v),title:_.desc,children:_.short},v))})]})]}),S.jsxs("section",{className:"side-section",children:[S.jsxs("div",{className:"section-heading",children:[S.jsxs("div",{children:[S.jsx("div",{className:"section-kicker",children:"DECISION OUTPUT · 决策结果"}),S.jsx("h2",{children:"方案核心指标"})]}),S.jsx("span",{className:"result-tag",children:"SIM"})]}),S.jsxs("div",{className:"metrics-grid",children:[S.jsx(bc,{icon:K0,label:"推荐起降站",value:S.jsx(Ta,{value:e.count}),unit:"座",sub:"候选站点池 27 座",tone:"teal"}),S.jsx(bc,{icon:Ef,label:"模拟需求覆盖率",value:S.jsx(Ta,{value:e.coverage*100,digits:1}),unit:"%",sub:`${Math.round(e.servedRaw).toLocaleString()} / 2,750 单/日`,tone:"cyan"}),S.jsx(bc,{icon:J_,label:"静态回收期",value:e.payback?S.jsx(Ta,{value:e.payback,digits:2}):"—",unit:e.payback?"年":"",sub:e.payback?`年化经营回报 ${ur(e.roi)}`:"当前方案经营利润为负",tone:p,delay:60}),S.jsx(bc,{icon:tv,label:"年经营利润",value:S.jsx(Ta,{value:e.annualProfit,digits:1}),unit:"万元",sub:`年运行成本 ${Math.round(e.annualFixedOpex)} 万 · 余 ${e.remainingBudget} 万`,tone:e.annualProfit>=0?"green":"red",delay:80})]})]}),S.jsxs("section",{className:"side-section investment-section",children:[S.jsxs("div",{className:"section-heading compact",children:[S.jsxs("div",{children:[S.jsx("div",{className:"section-kicker",children:"CAPITAL ALLOCATION · 投资结构"}),S.jsx("h2",{children:"预算使用与成本拆分"})]}),S.jsxs("span",{className:"budget-ratio",children:[e.spent,S.jsxs("small",{children:[" / ",s.budget," 万"]})]})]}),S.jsx("div",{className:"spent-bar",children:S.jsx("span",{style:{width:`${h}%`}})}),S.jsxs("div",{className:"spent-note",children:[S.jsxs("span",{children:["已用预算 ",h.toFixed(1),"%"]}),S.jsxs("span",{children:["预算余量 ",S.jsx("b",{children:e.remainingBudget})," 万元"]})]}),S.jsx("div",{className:"cost-split",children:m.map(v=>S.jsxs("div",{className:"cost-row",children:[S.jsxs("div",{className:"cost-top",children:[S.jsx("span",{children:v.label}),S.jsxs("b",{children:[(e.spent*v.pct).toFixed(0)," 万"]})]}),S.jsx("div",{className:"cost-bar",children:S.jsx("span",{style:{width:`${v.pct*100}%`,background:v.color}})})]},v.label))})]}),S.jsxs("div",{className:"side-footnote",children:[S.jsx(oy,{size:13}),S.jsx("span",{children:"全部数据为大赛演示模拟口径；不构成真实投资、选址或飞行审批结论。"})]})]})}const BT=["预算降到 300 万","更重视航空港物流","改为回本优先","改成覆盖优先","解读当前方案"];function HT({message:s,llmLoading:e,llmStatus:t}){const[i,o]=Qe.useState(!1),l=s.narrative,c=(l==null?void 0:l.bullets)??[],d=i?c:c.slice(0,3),h=c.length>3;return S.jsxs("div",{className:"msg-row assistant",children:[S.jsx("div",{className:"assistant-avatar",children:S.jsx(xs,{size:14})}),S.jsxs("div",{className:"assistant-bubble",children:[S.jsxs("div",{className:"assistant-name",children:[S.jsx("span",{children:"AIRGRID COPILOT"}),S.jsx("i",{children:"基于求解结果生成"})]}),S.jsx("div",{className:"ai-title",children:l.title}),S.jsx("p",{className:"ai-lead",children:l.lead}),d.length>0&&S.jsx("div",{className:"ai-bullets",children:d.map((p,m)=>S.jsxs("div",{className:"ai-bullet",children:[S.jsx("span",{className:"ai-bullet-mark"}),S.jsxs("div",{children:[S.jsx("b",{children:p.label}),S.jsx("span",{children:p.text})]})]},`${p.label}-${m}`))}),h&&S.jsx("button",{className:"ai-expand",onClick:()=>o(p=>!p),children:i?S.jsxs(S.Fragment,{children:["收起依据 ",S.jsx(K_,{size:13})]}):S.jsxs(S.Fragment,{children:["展开全部 ",c.length," 条依据 ",S.jsx(Z_,{size:13})]})}),l.insight&&S.jsxs("div",{className:"ai-insight",children:[S.jsxs("span",{className:"ai-insight-label",children:[S.jsx(Y_,{size:13})," 决策洞察"]}),S.jsx("p",{children:l.insight})]}),s.llmInsight&&S.jsxs("div",{className:"ai-llm",children:[S.jsxs("span",{className:"ai-llm-label",children:[S.jsx(xs,{size:13})," AI 深度解读",s.llmModel?` · ${s.llmModel}`:""]}),S.jsx("p",{children:s.llmInsight})]}),e&&S.jsxs("div",{className:"ai-llm loading",children:[S.jsx(Ac,{size:13,className:"spin"}),S.jsx("span",{children:"云端 LLM 正在结合事实包生成深度解读…失败时自动使用本地引擎"})]}),!s.llmInsight&&!e&&t==="offline"&&s.latest&&S.jsxs("div",{className:"ai-llm-note",children:[S.jsx(iv,{size:12})," 当前使用本地结构化语义引擎，数值与解释均已完成；配置 LLM 后可获得增强解读。"]}),S.jsx("div",{className:"ai-footer",children:l.footer})]})]})}function VT({messages:s,processing:e,llmStatus:t,llmLoadingId:i,onSend:o,onQuickPrompt:l,onOpenSettings:c}){const[d,h]=Qe.useState(""),p=Qe.useRef(null),m=Qe.useRef(null),v=Qe.useRef(s.length);Qe.useEffect(()=>{const x=p.current,g=m.current;if(!(!x||!g)){if(s.length>2&&s.length!==v.current){const b=g.querySelectorAll(".msg-row"),A=b[b.length-1],w=b[b.length-2],U=(A!=null&&A.classList.contains("assistant")&&(w!=null&&w.classList.contains("user"))?w:A)??A;U&&requestAnimationFrame(()=>x.scrollTo({top:Math.max(0,U.offsetTop-8),behavior:"smooth"}))}v.current=s.length}},[s.length,e]);const _=x=>{const g=String(x??"").trim();!g||e||(h(""),o(g))},M=x=>{x.key==="Enter"&&!x.shiftKey&&!x.nativeEvent.isComposing&&(x.preventDefault(),_(d))},E=t==="online"?{label:"云端 LLM 在线",cls:"online",icon:hy}:t==="loading"?{label:"LLM 增强中",cls:"loading",icon:Ac}:{label:"离线语义引擎",cls:"offline",icon:iv},T=E.icon;return S.jsxs("aside",{className:"right-panel",children:[S.jsxs("div",{className:"assistant-head",children:[S.jsxs("div",{className:"assistant-head-left",children:[S.jsx("div",{className:"copilot-orb",children:S.jsx(xs,{size:17})}),S.jsxs("div",{children:[S.jsxs("div",{className:"copilot-title",children:["AI 决策助手 ",S.jsx("span",{children:"COPILOT"})]}),S.jsxs("div",{className:`copilot-status ${E.cls}`,children:[S.jsx(T,{size:11,className:t==="loading"?"spin":""}),E.label,S.jsx("i",{children:"·"}),"郑州低空经济情景"]})]})]}),S.jsx("button",{className:"icon-btn subtle",title:"AI 设置 / 配置 LLM",onClick:c,children:S.jsx(cy,{size:17})})]}),S.jsx("div",{className:"chat-scroll",ref:p,children:S.jsxs("div",{className:"chat-inner",ref:m,children:[S.jsxs("div",{className:"chat-system-note",children:[S.jsx("span",{className:"sys-dot"}),"所有站点、财务数字均来自本地求解器；AI 只负责理解意图与解释决策。"]}),s.map(x=>x.role==="user"?S.jsxs("div",{className:"msg-row user",children:[S.jsx("div",{className:"user-bubble",children:x.text}),S.jsx("div",{className:"user-avatar",children:"你"})]},x.id):S.jsx(HT,{message:x,llmLoading:i===x.id,llmStatus:t},x.id)),e&&S.jsxs("div",{className:"msg-row assistant",children:[S.jsx("div",{className:"assistant-avatar",children:S.jsx(Ac,{size:14,className:"spin"})}),S.jsxs("div",{className:"assistant-bubble processing-bubble",children:[S.jsxs("div",{className:"thinking-line",children:[S.jsx("span",{className:"thinking-dot"}),"解析投资意图"]}),S.jsxs("div",{className:"thinking-line",children:[S.jsx("span",{className:"thinking-dot"}),"校验预算与偏好约束"]}),S.jsxs("div",{className:"thinking-line",children:[S.jsx("span",{className:"thinking-dot"}),"求解候选站点组合并测算财务"]})]})]})]})}),S.jsxs("div",{className:"assistant-compose",children:[S.jsxs("div",{className:"suggest-label",children:[S.jsx(xs,{size:12})," 试试这样追问"]}),S.jsx("div",{className:"suggestions",children:BT.map(x=>S.jsx("button",{className:"suggestion-chip",disabled:e,onClick:()=>l(x),children:x},x))}),S.jsxs("div",{className:"input-box",children:[S.jsx("textarea",{"aria-label":"向 AI 决策助手描述你的投资需求",value:d,onChange:x=>h(x.target.value),onKeyDown:M,rows:2,placeholder:"例如：预算 400 万，重点发展航空港物流，尽快回本…",disabled:e}),S.jsx("button",{className:"send-btn","aria-label":"发送",disabled:!d.trim()||e,onClick:()=>_(d),children:e?S.jsx(Ac,{size:17,className:"spin"}):S.jsx(ly,{size:17})})]}),S.jsxs("div",{className:"compose-hint",children:[S.jsx("span",{children:"Enter 发送 · Shift+Enter 换行"}),S.jsx("span",{children:"本地求解 < 0.1s"})]})]})]})}function GT({frontier:s,currentBudget:e}){const t=Qe.useId().replace(/:/g,""),i=700,o=286,l={l:46,r:54,t:28,b:38},c=i-l.l-l.r,d=o-l.t-l.b,h=s[0].budget,p=s[s.length-1].budget,m=Math.max(60,Math.ceil(Math.max(...s.map(P=>P.coverage*100))/10)*10+5),v=s.map(P=>P.payback).filter(P=>Number.isFinite(P)),_=Math.max(6,Math.ceil(Math.max(...v,0)+.6)),M=P=>l.l+(P-h)/(p-h)*c,E=P=>l.t+d-P/m*d,T=P=>l.t+d-P/_*d,x=s.map(P=>[M(P.budget),E(P.coverage*100)]),g=s.map(P=>[M(P.budget),T(Math.min(_,P.payback??_))]),b=P=>P.map((R,H)=>`${H===0?"M":"L"} ${R[0].toFixed(1)} ${R[1].toFixed(1)}`).join(" "),A=`${b(x)} L ${x[x.length-1][0].toFixed(1)} ${l.t+d} L ${x[0][0].toFixed(1)} ${l.t+d} Z`,w=4,U=s.reduce((P,R)=>Math.abs(R.budget-e)<Math.abs(P.budget-e)?R:P,s[0]),I=M(U.budget),O=E(U.coverage*100),F=T(Math.min(_,U.payback??_));return S.jsxs("svg",{className:"frontier-svg",viewBox:`0 0 ${i} ${o}`,role:"img","aria-label":"预算—覆盖前沿与回收期曲线",children:[S.jsxs("defs",{children:[S.jsxs("linearGradient",{id:`cov-${t}`,x1:"0",x2:"0",y1:"0",y2:"1",children:[S.jsx("stop",{offset:"0%",stopColor:"#36efd1",stopOpacity:"0.32"}),S.jsx("stop",{offset:"100%",stopColor:"#36efd1",stopOpacity:"0.015"})]}),S.jsxs("linearGradient",{id:`line-${t}`,x1:"0",x2:"1",children:[S.jsx("stop",{offset:"0%",stopColor:"#1b9fae"}),S.jsx("stop",{offset:"100%",stopColor:"#61ffe3"})]})]}),Array.from({length:w+1}).map((P,R)=>{const H=l.t+d*R/w;return S.jsxs("g",{children:[S.jsx("line",{x1:l.l,x2:l.l+c,y1:H,y2:H,stroke:"#1c3b4a",strokeWidth:"1",strokeDasharray:R===w?"0":"3 6"}),S.jsxs("text",{x:l.l-10,y:H+4,textAnchor:"end",className:"chart-tick",children:[Math.round(m*(1-R/w)),"%"]}),S.jsxs("text",{x:l.l+c+10,y:H+4,textAnchor:"start",className:"chart-tick pay",children:[(_*(1-R/w)).toFixed(1),"年"]})]},R)}),s.filter(P=>P.budget%100===0||P.budget===250).map(P=>S.jsxs("text",{x:M(P.budget),y:o-12,textAnchor:"middle",className:"chart-tick",children:[P.budget,P.budget===800?"万":""]},P.budget)),S.jsx("path",{d:A,fill:`url(#cov-${t})`}),S.jsx("path",{d:b(x),fill:"none",stroke:`url(#line-${t})`,strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round"}),S.jsx("path",{d:b(g),fill:"none",stroke:"#ffc768",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"1 0",opacity:"0.9"}),s.map(P=>{var R;return S.jsxs("g",{children:[S.jsx("circle",{cx:M(P.budget),cy:E(P.coverage*100),r:"3.1",fill:"#06161e",stroke:"#4ff3d9",strokeWidth:"1.8",children:S.jsx("title",{children:`${P.budget}万：覆盖 ${ur(P.coverage)}，${P.count} 站`})}),S.jsx("circle",{cx:M(P.budget),cy:T(Math.min(_,P.payback??_)),r:"2.7",fill:"#06161e",stroke:"#ffc768",strokeWidth:"1.5",children:S.jsx("title",{children:`${P.budget}万：静态回收期 ${((R=P.payback)==null?void 0:R.toFixed(2))??"—"} 年`})})]},P.budget)}),S.jsx("line",{x1:I,x2:I,y1:l.t,y2:l.t+d,stroke:"#d8fff8",strokeWidth:"1",strokeDasharray:"4 5",opacity:"0.5"}),S.jsx("circle",{cx:I,cy:O,r:"7",fill:"#44f5d8",fillOpacity:"0.14"}),S.jsx("circle",{cx:I,cy:O,r:"4.2",fill:"#6bffe6",stroke:"#e8fffb",strokeWidth:"1.4"}),S.jsx("circle",{cx:I,cy:F,r:"4.2",fill:"#ffc768",stroke:"#fff3da",strokeWidth:"1.3"}),S.jsxs("g",{transform:`translate(${Math.min(i-170,Math.max(l.l+6,I-70))}, ${l.t+4})`,children:[S.jsx("rect",{width:"138",height:"24",rx:"6",fill:"#0b202b",stroke:"#2a5b6b"}),S.jsxs("text",{x:"69",y:"16",textAnchor:"middle",className:"chart-highlight",children:["当前 ",U.budget," 万 · ",U.count," 站"]})]}),S.jsxs("g",{transform:`translate(${l.l+14}, ${O-13})`,className:"chart-callout",children:[S.jsx("rect",{x:"-4",y:"-14",width:"98",height:"21",rx:"5",fill:"#062028",stroke:"#1d8d8c",opacity:"0.95"}),S.jsxs("text",{x:"45",y:"1",textAnchor:"middle",children:["覆盖 ",ur(U.coverage)]})]})]})}function jT(s){return s==null?{bg:"rgba(213, 74, 82, .26)",border:"rgba(255,102,115,.45)",text:"#ffb3ba"}:s<=3.8?{bg:"rgba(27, 181, 150, .34)",border:"rgba(71,244,213,.55)",text:"#c9fff5"}:s<=4.6?{bg:"rgba(24, 138, 150, .3)",border:"rgba(62,203,216,.46)",text:"#c4f5fb"}:s<=5.6?{bg:"rgba(187, 148, 48, .28)",border:"rgba(255,203,102,.48)",text:"#ffe4ad"}:s<=7?{bg:"rgba(190, 105, 45, .3)",border:"rgba(255,158,92,.5)",text:"#ffd3b0"}:{bg:"rgba(172, 62, 66, .34)",border:"rgba(255,112,116,.52)",text:"#ffc0c3"}}function WT({sensitivity:s}){const e=["−20%","−10%","基准","+10%","+20%"];return S.jsxs("div",{className:"heatmap-wrap",children:[S.jsxs("div",{className:"heatmap-grid",style:{gridTemplateColumns:`86px repeat(${s.revenues.length}, minmax(0,1fr))`},children:[S.jsxs("div",{className:"heat-corner",children:["订单密度",S.jsx("span",{children:"↓ / 收入 →"})]}),s.revenues.map(t=>S.jsxs("div",{className:"heat-col-head",children:[t.toFixed(2),S.jsx("small",{children:"元/单"})]},t)),s.cells.map((t,i)=>S.jsxs(F_.Fragment,{children:[S.jsxs("div",{className:`heat-row-head${i===2?" base":""}`,children:[e[i],S.jsxs("small",{children:[Math.round(2750*s.demandFactors[i]).toLocaleString()," 单/日"]})]}),t.map((o,l)=>{var h;const c=jT(o.payback),d=i===2&&l===2;return S.jsxs("div",{className:`heat-cell${d?" base":""}`,style:{background:c.bg,borderColor:d?"#fff0b8":c.border,color:c.text},title:`${e[i]}需求 · ${o.revenue.toFixed(2)}元/单：年利润 ${o.profit.toFixed(1)}万，回收期 ${((h=o.payback)==null?void 0:h.toFixed(2))??"不可回本"} 年`,children:[S.jsx("b",{children:o.payback==null?"—":o.payback.toFixed(1)}),S.jsx("small",{children:d?"基准":"年"})]},l)})]},i))]}),S.jsxs("div",{className:"heat-legend",children:[S.jsx("span",{children:"回本更快"}),S.jsx("i",{className:"lg fast"}),S.jsx("i",{className:"lg mid"}),S.jsx("i",{className:"lg slow"}),S.jsx("i",{className:"lg risk"}),S.jsx("span",{children:"回本更慢 / 亏损"})]})]})}function XT({prefs:s,plan:e,frontier:t,sensitivity:i,scenarios:o,onRunPrompt:l}){return S.jsxs("div",{className:"compare-view panel-scroll",children:[S.jsxs("div",{className:"compare-title-row",children:[S.jsxs("div",{children:[S.jsx("div",{className:"section-kicker",children:"INVESTMENT INTELLIGENCE · 投资洞察"}),S.jsx("h1",{children:"方案对比与决策边界"}),S.jsx("p",{children:"同一套需求与偏好下，预算如何改变选址结构？哪些假设最影响回本？"})]}),S.jsxs("div",{className:"compare-summary-pills",children:[S.jsxs("span",{children:[S.jsx(dy,{size:13})," ",s.budget," 万元预算"]}),S.jsxs("span",{children:[S.jsx(K0,{size:13})," ",e.count," 座推荐站点"]}),S.jsxs("span",{children:[S.jsx(tv,{size:13})," ",ur(e.coverage)," 覆盖率"]})]})]}),S.jsx("div",{className:"scenario-cards",children:o.map((c,d)=>{var p;const h=c.budget===s.budget;return S.jsxs("div",{className:`scenario-card${h?" active":""}`,style:{"--idx":d},children:[S.jsxs("div",{className:"scenario-card-top",children:[S.jsxs("div",{className:"scenario-budget",children:[S.jsx(nv,{size:15})," ",c.budget," 万元"]}),h?S.jsx("span",{className:"current-badge",children:"当前方案"}):S.jsx("span",{className:"scenario-label",children:c.budget<=300?"紧凑型":c.budget>=800?"扩展型":"标准型"})]}),S.jsxs("div",{className:"scenario-main",children:[S.jsxs("div",{className:"scenario-big",children:[S.jsx("span",{children:c.count}),S.jsx("small",{children:"座起降站"})]}),S.jsxs("div",{className:"scenario-side",children:[S.jsxs("span",{children:["覆盖率 ",S.jsx("b",{children:ur(c.coverage)})]}),S.jsxs("span",{children:["静态回收期 ",S.jsxs("b",{children:[((p=c.payback)==null?void 0:p.toFixed(2))??"—"," 年"]})]})]})]}),S.jsxs("div",{className:"scenario-mini-bars",children:[S.jsxs("div",{children:[S.jsx("span",{children:"预算使用"}),S.jsx("div",{children:S.jsx("i",{style:{width:`${c.spent/c.budget*100}%`}})}),S.jsxs("b",{children:[c.spent,"/",c.budget]})]}),S.jsxs("div",{children:[S.jsx("span",{children:"年经营利润"}),S.jsx("div",{children:S.jsx("i",{className:"profit",style:{width:`${Math.min(100,Math.max(4,c.annualProfit/160*100))}%`}})}),S.jsxs("b",{children:[c.annualProfit.toFixed(1)," 万"]})]})]}),S.jsxs("div",{className:"scenario-sites",children:[c.stations.slice(0,4).map(m=>m.name).join(" · "),c.stations.length>4?` 等 ${c.stations.length} 座`:""]}),S.jsx("button",{className:`scenario-btn${h?" active":""}`,disabled:h,onClick:()=>l(`把预算调整到 ${c.budget} 万元`),children:h?"正在查看此预算":S.jsxs(S.Fragment,{children:["切换到 ",c.budget," 万方案 ",S.jsx($_,{size:14})]})})]},c.budget)})}),S.jsxs("div",{className:"compare-grid",children:[S.jsxs("section",{className:"insight-card frontier-card",children:[S.jsxs("div",{className:"card-head",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"card-title",children:[S.jsx(q_,{size:16})," 投资—覆盖前沿"]}),S.jsx("div",{className:"card-desc",children:"沿预算轴重新求解 · 预算越高覆盖率越高，但边际收益递减、回收期逐步拉长"})]}),S.jsxs("div",{className:"chart-legend",children:[S.jsxs("span",{children:[S.jsx("i",{className:"teal"}),"需求覆盖率"]}),S.jsxs("span",{children:[S.jsx("i",{className:"amber"}),"静态回收期"]})]})]}),S.jsx(GT,{frontier:t,currentBudget:s.budget})]}),S.jsxs("section",{className:"insight-card sensitivity-card",children:[S.jsx("div",{className:"card-head",children:S.jsxs("div",{children:[S.jsxs("div",{className:"card-title",children:[S.jsx(Ef,{size:16})," 敏感性分析 · 静态回收期（年）"]}),S.jsx("div",{className:"card-desc",children:"固定当前推荐站点组合，仅改变订单密度与单均服务收入"})]})}),S.jsx(WT,{sensitivity:i}),S.jsxs("div",{className:"sensitivity-note",children:[S.jsx(ry,{size:13})," 基准情景：需求 2,750 单/日、单均收入 11.5 元、单均变动成本 5.2 元、单站年固定运营成本 28 万元。"]})]})]}),S.jsxs("div",{className:"compare-bottom-grid",children:[S.jsxs("section",{className:"insight-card stations-table-card",children:[S.jsx("div",{className:"card-head",children:S.jsxs("div",{children:[S.jsxs("div",{className:"card-title",children:[S.jsx(ev,{size:16})," 推荐站点明细 ",S.jsxs("span",{className:"table-budget",children:["预算 ",s.budget," 万 · ",e.modeMeta.label]})]}),S.jsx("div",{className:"card-desc",children:"边际贡献 = 从当前网络中移除该站后，全网服务订单的减少量；用于解释“为什么是它”"})]})}),S.jsx("div",{className:"table-scroll",children:S.jsxs("table",{className:"stations-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{children:"#"}),S.jsx("th",{children:"站点名称"}),S.jsx("th",{children:"所属功能区"}),S.jsx("th",{children:"类型"}),S.jsx("th",{children:"投资 / 万"}),S.jsx("th",{children:"设计产能"}),S.jsx("th",{children:"预计服务"}),S.jsx("th",{children:"利用率"}),S.jsx("th",{children:"边际贡献"})]})}),S.jsx("tbody",{children:e.stations.map((c,d)=>{var h;return S.jsxs("tr",{children:[S.jsx("td",{className:"idx-cell",children:String(d+1).padStart(2,"0")}),S.jsx("td",{children:S.jsxs("div",{className:"tbl-station",children:[S.jsx("span",{className:"tbl-dot"}),S.jsx("b",{children:c.name})]})}),S.jsx("td",{children:(h=dr[c.districtId])==null?void 0:h.name}),S.jsx("td",{children:S.jsx("span",{className:"land-tag",children:c.land})}),S.jsx("td",{className:"num-cell",children:c.cost}),S.jsxs("td",{className:"num-cell",children:[c.capacity," 单/日"]}),S.jsxs("td",{className:"num-cell strong",children:[Math.round(c.served)," 单/日"]}),S.jsx("td",{children:S.jsxs("div",{className:"util-cell",children:[S.jsx("div",{children:S.jsx("i",{style:{width:`${Math.min(100,c.utilization*100)}%`}})}),S.jsxs("span",{children:[Math.round(c.utilization*100),"%"]})]})}),S.jsxs("td",{className:"num-cell",children:[Math.round(c.marginalRaw)," 单/日"]})]},c.id)})})]})})]}),S.jsxs("section",{className:"insight-card assumptions-card",children:[S.jsx("div",{className:"card-head",children:S.jsxs("div",{children:[S.jsxs("div",{className:"card-title",children:[S.jsx(uy,{size:16})," 模型口径与边界"]}),S.jsx("div",{className:"card-desc",children:"全部为演示模拟数据 · 可解释、可复核"})]})}),S.jsxs("div",{className:"assumption-list",children:[S.jsxs("div",{children:[S.jsx("span",{children:"需求面"}),S.jsx("b",{children:"8 个功能区 · 2,750 单/日"}),S.jsx("i",{children:"高斯核合成 · 701 个 1.25 km 网格"})]}),S.jsxs("div",{children:[S.jsx("span",{children:"供给面"}),S.jsx("b",{children:"27 个候选站点"}),S.jsx("i",{children:"单站投资 56–94 万 · 产能 135–265 单/日 · 半径 2.8–4.9 km"})]}),S.jsxs("div",{children:[S.jsx("span",{children:"财务口径"}),S.jsxs("b",{children:["单均贡献 ",(Nt.revenuePerOrder-Nt.variableCostPerOrder).toFixed(1)," 元"]}),S.jsxs("i",{children:["收入 ",Nt.revenuePerOrder," 元 − 变动成本 ",Nt.variableCostPerOrder," 元 · 单站年固定运营 ",Nt.fixedOpexPerStation," 万"]})]}),S.jsxs("div",{children:[S.jsx("span",{children:"优化算法"}),S.jsx("b",{children:"双起点贪心 + 局部搜索"}),S.jsx("i",{children:"预算约束内尝试增站、撤站、单点替换；容量约束下按距离优先分配订单"})]}),S.jsxs("div",{children:[S.jsx("span",{children:"不包含"}),S.jsx("b",{children:"未计融资、税费、折旧与空域审批"}),S.jsx("i",{children:"静态回收期仅用于方案横向比较，不代表真实收益承诺"})]})]}),S.jsxs("div",{className:"sim-watermark",children:[S.jsx(xs,{size:13})," 模拟情景 ",s.budget," 万 · 模式 ",e.modeMeta.label]})]})]})]})}const yh=cn.length,yf=Oc.cells,$T=yf.map(s=>cn.map((e,t)=>{const i=Math.hypot(s.x-e.x,s.z-e.z);return i<=e.radius?{idx:t,ratio:i/e.radius}:null}).filter(Boolean).sort((e,t)=>e.ratio-t.ratio));function YT(s){var e,t,i,o;return{campus:((e=s.weights)==null?void 0:e.campus)??1,commercial:((t=s.weights)==null?void 0:t.commercial)??1,residential:((i=s.weights)==null?void 0:i.residential)??1,logistics:((o=s.weights)==null?void 0:o.logistics)??1}}function Mf(s,e,t={}){const i=new Set(s),o=cn.map((se,re)=>i.has(se.id)?re:-1).filter(se=>se>=0),l=t.demandFactor??1,c=t.revenuePerOrder??Nt.revenuePerOrder,d=t.fixedOpexPerStation??Nt.fixedOpexPerStation,h=t.mode??e.mode??"balanced",p=new Float64Array(yh);let m=0;for(const se of o)p[se]=cn[se].capacity,m+=cn[se].cost;YT(e),e.districtBoosts;const v=new Float64Array(yh),_=new Float64Array(yh),M={},E=Object.fromEntries(Gc.map(se=>[se.id,0]));let T=0,x=0,g=0,b=0,A=0,w=0;for(let se=0;se<yf.length;se++){const re=yf[se],z=ST(re,e),ie=re.demand*l;if(T+=ie,x+=ie*z,o.length===0)continue;let Oe=ie;const te=$T[se];for(let me=0;me<te.length&&Oe>1e-9;me++){const ge=te[me].idx;if(!i.has(cn[ge].id))continue;const _e=Math.min(Oe,p[ge]);if(!(_e<=1e-9)){p[ge]-=_e,Oe-=_e,v[ge]+=_e,_[ge]+=_e*z,g+=_e,b+=_e*z,A+=ie,w+=ie*z,M[re.districtId]=(M[re.districtId]??0)+_e;for(const Ae of Gc)E[Ae.id]+=_e*re.mix[Ae.id]}}}const U=c-Nt.variableCostPerOrder,I=g*Nt.daysPerYear*U/1e4,O=o.length*d,F=I-O,P=T>0?g/T:0,R=x>0?b/x:0,H=A/T,J=w/x,$=m>0?F/m:0,ue=F>0&&m>0?m/F:null,pe=Bi[h]??Bi.balanced,ae=$/.5,fe=F/260;let V;return h==="coverage"?V=R:h==="roi"?V=.45*fe+.55*ae:V=pe.coverage*R+pe.profit*ae,{selectedIds:[...s],count:o.length,capex:m,remainingBudget:(e.budget??0)-m,annualContribution:I,annualFixedOpex:O,annualProfit:F,roi:$,payback:ue,servedRaw:g,servedWeighted:b,totalRaw:T,totalWeighted:x,coverage:P,weightedCoverage:R,geographicCoverage:H,weightedGeographicCoverage:J,stationRaw:v,stationWeighted:_,districtRaw:M,typeRaw:E,objective:V,mode:h,demandFactor:l,revenuePerOrder:c,marginPerOrder:U}}function qT(s){const e=new Set(s);let t=0;for(const i of cn)e.has(i.id)&&(t+=i.cost);return t}function _o(s,e={}){const t=Math.max(0,Number(s.budget)||0),i=s.mode??"balanced",o=new Map,l=g=>[...g].sort().join("|"),c=g=>{const b=l(g);return o.has(b)||o.set(b,Mf(g,s,{mode:i})),o.get(b)},d=g=>qT(g);function h(g){const b=[];let A=0,w=c(b);for(;;){let U=null,I=1e-9,O=-1/0;for(const F of cn){if(b.includes(F.id)||A+F.cost>t)continue;const R=c([...b,F.id]).objective-w.objective;if(R<=1e-9)continue;const H=R/F.cost;g?H>O+1e-12&&(U=F.id,I=R,O=H):(R>I+1e-12||Math.abs(R-I)<1e-12&&H>O)&&(U=F.id,I=R,O=H)}if(!U)break;b.push(U),A+=cn.find(F=>F.id===U).cost,w=c(b)}return b}function p(g){let b=[...g],A=d(b),w=c(b);const U=e.maxRounds??24;for(let I=0;I<U;I++){let O=null,F=w;const P=R=>{if(d(R)>t+1e-9)return;const J=c(R);J.objective>F.objective+1e-9&&(O=R,F=J)};for(const R of cn)b.includes(R.id)||A+R.cost>t||P([...b,R.id]);for(const R of b)P(b.filter(H=>H!==R));for(const R of b){const H=b.filter($=>$!==R),J=A-cn.find($=>$.id===R).cost;for(const $ of cn)b.includes($.id)||J+$.cost>t||P([...H,$.id])}if(!O)break;b=O,w=F,A=d(b)}return b}const m=e.fast?[h(!0),h(!1)]:[p(h(!0)),p(h(!1))];let v=m[0],_=c(v);for(const g of m.slice(1)){const b=c(g);b.objective>_.objective+1e-9&&(v=g,_=b)}const M=cn.filter(g=>v.includes(g.id)).map(g=>g.id),E=c(M),T=M.map(g=>{const b=cn.findIndex(U=>U.id===g),A=cn[b],w=c(M.filter(U=>U!==g));return{...A,served:E.stationRaw[b],weightedServed:E.stationWeighted[b],marginalRaw:Math.max(0,E.servedRaw-w.servedRaw),marginalWeighted:Math.max(0,E.servedWeighted-w.servedWeighted),marginalCoverage:Math.max(0,E.coverage-w.coverage),utilization:E.stationRaw[b]/A.capacity}}),x=cn.filter(g=>!M.includes(g.id)).map(g=>{const b=Mf([g.id],s,{mode:i});return{...g,standaloneCoverage:b.coverage,standaloneWeighted:b.weightedCoverage,standaloneProfit:b.annualProfit}});return{...E,selectedIds:M,stations:T,rejected:x,mode:i,budget:t,spent:E.capex,remainingBudget:t-E.capex,evaluationCount:o.size,modeMeta:Bi[i]??Bi.balanced}}function ZT(s,e=[250,300,350,400,450,500,550,600,650,700,750,800]){return e.map(t=>{const i=_o({...s,budget:t},{fast:!0});return{budget:t,spent:i.spent,count:i.count,coverage:i.coverage,weightedCoverage:i.weightedCoverage,annualProfit:i.annualProfit,payback:i.payback,roi:i.roi,selectedIds:i.selectedIds}})}function KT(s,e){const t=[.8,.9,1,1.1,1.2],i=[9.5,10.5,11.5,12.5,13.5],o=t.map(l=>i.map(c=>{const d=Mf(s.selectedIds,e,{demandFactor:l,revenuePerOrder:c,mode:s.mode});return{demandFactor:l,revenue:c,profit:d.annualProfit,payback:d.payback,coverage:d.coverage,served:d.servedRaw}}));return{demandFactors:t,revenues:i,cells:o}}const Qv="airgrid_ai_config_v1",JT=[{id:"ovh-mistral",label:"Mistral Small 3.2",endpoint:"https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",model:"Mistral-Small-3.2-24B-Instruct-2506",timeoutMs:8e3,extra:{max_tokens:260,temperature:.3}},{id:"ovh-llama",label:"Llama 3.3 70B",endpoint:"https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",model:"Meta-Llama-3_3-70B-Instruct",timeoutMs:8e3,extra:{max_tokens:260,temperature:.3}},{id:"kilo-nano",label:"Nemotron Nano @ Kilo",endpoint:"https://api.kilo.ai/api/gateway/chat/completions",model:"nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",timeoutMs:23e3,extra:{max_tokens:1600,temperature:.2}}];function ex(){try{const s=JSON.parse(localStorage.getItem(Qv)||"{}");return{provider:s.provider||"auto",endpoint:s.endpoint||"https://api.deepseek.com/v1/chat/completions",model:s.model||"deepseek-chat",apiKey:s.apiKey||""}}catch{return{provider:"auto",endpoint:"https://api.deepseek.com/v1/chat/completions",model:"deepseek-chat",apiKey:""}}}function QT(s){localStorage.setItem(Qv,JSON.stringify(s))}function eb(s,e){var t;return{scenario:"郑州低空经济基础设施选址（全部为模拟数据，非真实市场预测）",budgetWan:s.budget,spentWan:e.spent,remainingWan:e.remainingBudget,mode:(t=e.modeMeta)==null?void 0:t.label,stations:e.stations.map(i=>{var o;return{name:i.name,district:(o=dr[i.districtId])==null?void 0:o.name,costWan:i.cost,servedPerDay:Math.round(i.served),marginalRawPerDay:Math.round(i.marginalRaw),capacity:i.capacity,radiusKm:i.radius}}),servedOrdersPerDay:Math.round(e.servedRaw),totalDemandPerDay:2750,demandCoveragePct:Number((e.coverage*100).toFixed(1)),annualProfitWan:Number(e.annualProfit.toFixed(1)),paybackYears:e.payback?Number(e.payback.toFixed(2)):null,stationCount:e.count,budgetUtilizationPct:Number((e.spent/s.budget*100).toFixed(1)),annualizedRoiPct:Number((e.roi*100).toFixed(1)),contributionMarginPerOrderYuan:Number((Nt.revenuePerOrder-Nt.variableCostPerOrder).toFixed(1)),assumptions:{revenuePerOrderYuan:Nt.revenuePerOrder,variableCostPerOrderYuan:Nt.variableCostPerOrder,fixedOpexPerStationWanPerYear:Nt.fixedOpexPerStation}}}function tb(s){return String(s??"").replace(/^#+\s*/gm,"").replace(/\*\*/g,"").replace(/^["“]|["”]$/g,"").trim()}function nb(s){const e=new Set,t=o=>{typeof o!="number"||!Number.isFinite(o)||(e.add(Math.abs(o).toFixed(4)),e.add(Math.abs(Math.round(o*10)/10).toFixed(4)),e.add(Math.abs(Math.round(o*100)/100).toFixed(4)))},i=o=>{typeof o=="number"?t(o):Array.isArray(o)?o.forEach(i):o&&typeof o=="object"&&Object.values(o).forEach(i)};return i(s),e}function ib(s,e){const i=String(s).replace(/(\d),(?=\d{3}(\D|$))/g,"$1").match(/\d+(?:\.\d+)?/g)??[],o=nb(e),l=[];for(const c of i){const d=Number(c);if(!Number.isFinite(d))continue;[d,Math.round(d*10)/10,Math.round(d*100)/100].some(p=>o.has(Math.abs(p).toFixed(4)))||l.push(c)}return[...new Set(l)]}async function rb(s,e){var h,p,m,v,_,M;const t=ex();if(t.provider==="off"||!((h=e==null?void 0:e.stations)!=null&&h.length))return{text:null,reason:"off"};const i=eb(s,e),o=[{role:"system",content:"你是 AirGrid 的低空经济投资决策顾问。只能原样引用用户给出的事实包中的数字、单位与站点，严禁编造、估算、换算单位或新增任何数字、站点、政策结论（例如 116.4 万元不得写成 1.16 亿元）。订单量的单位是“单/日”不是“人次”；paybackYears 是“静态回收期”，不要称为回报率。用简体中文写一段 100 字以内的“深度解读”：先指出方案最值得强调的结构性判断（选址逻辑、预算取舍或回报特征），再提醒一条最关键的敏感性风险。不要使用 Markdown、标题、列表或“作为AI”等套话。"},{role:"user",content:`事实包（JSON）：
${JSON.stringify(i)}

请给出一段面向评委与投资决策者的深度解读，必须与本地计算结果一致。`}],l=t.provider==="custom"&&t.apiKey.trim(),c=l?[{id:"custom",label:t.model.trim()||"自定义 LLM",endpoint:t.endpoint.trim(),model:t.model.trim()||"deepseek-chat",extra:{max_tokens:420,temperature:.3},apiKey:t.apiKey.trim()}]:JT;let d="unavailable";for(const E of c){const T=new AbortController,x=setTimeout(()=>T.abort(),l?22e3:E.timeoutMs??9e3);try{const g={"Content-Type":"application/json"};E.apiKey&&(g.Authorization=`Bearer ${E.apiKey}`);const b=await fetch(E.endpoint,{method:"POST",headers:g,signal:T.signal,body:JSON.stringify({model:E.model,messages:o,...E.extra})});if(!b.ok){d=`http_${b.status}`;continue}const A=await b.json();let w=((v=(m=(p=A==null?void 0:A.choices)==null?void 0:p[0])==null?void 0:m.message)==null?void 0:v.content)??((M=(_=A==null?void 0:A.choices)==null?void 0:_[0])==null?void 0:M.text)??(A==null?void 0:A.text)??"";Array.isArray(w)&&(w=w.map(O=>(O==null?void 0:O.text)??"").join(""));const U=tb(w).replace(/(\d[\d,]*(?:\.\d+)?)\s*人次/g,"$1 单/日").replace(/回报率\s*(\d+(?:\.\d+)?)\s*年/g,"静态回收期 $1 年");if(!U){d="empty_content";continue}const I=ib(U,i);if(I.length){d=`numeric_guard:${I.slice(0,3).join(",")}`;continue}return{text:U,model:E.label,anonymous:!l,provider:E.id}}catch(g){d=(g==null?void 0:g.name)==="AbortError"?"timeout":"network"}finally{clearTimeout(x)}}return{text:null,reason:d}}const Wn=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),bi=(s,e=1)=>Number(s).toLocaleString("zh-CN",{minimumFractionDigits:e,maximumFractionDigits:e});function sb({prefs:s,plan:e,frontier:t,scenarios:i,sensitivity:o,mapImage:l,llmInsight:c,userPrompt:d,generatedAt:h=new Date}){const p=Wc({userText:d||"方案解读",prefs:s,plan:e,previous:null,parsed:null}),m=Zc(s),v=e.servedRaw*Nt.daysPerYear*Nt.revenuePerOrder/1e4,_=e.servedRaw*Nt.daysPerYear*Nt.variableCostPerOrder/1e4,M=["−20%","−10%","基准","+10%","+20%"],E=h.toLocaleString("zh-CN",{hour12:!1,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}),T=e.stations.map((w,U)=>{var I;return`
    <tr>
      <td class="mono">${String(U+1).padStart(2,"0")}</td>
      <td><b>${Wn(w.name)}</b><small>${Wn((I=dr[w.districtId])==null?void 0:I.name)} · ${Wn(w.land)}</small></td>
      <td class="num">${w.cost}</td>
      <td class="num">${w.capacity}</td>
      <td class="num">${Math.round(w.served)}</td>
      <td class="num">${Math.round(w.utilization*100)}%</td>
      <td class="num">${Math.round(w.marginalRaw)}</td>
    </tr>`}).join(""),x=i.map(w=>{var U;return`
    <tr class="${w.budget===s.budget?"highlight":""}">
      <td><b>${w.budget} 万元</b>${w.budget===s.budget?"<small>本次推荐</small>":""}</td>
      <td class="num">${w.count}</td><td class="num">${w.spent}</td><td class="num">${ur(w.coverage)}</td>
      <td class="num">${bi(w.annualProfit)}</td><td class="num">${((U=w.payback)==null?void 0:U.toFixed(2))??"—"} 年</td>
      <td>${w.stations.map(I=>Wn(I.name)).join("、")}</td>
    </tr>`}).join(""),g=`${o.revenues.map(w=>`<th>${w.toFixed(2)} 元/单</th>`).join("")}`,b=o.cells.map((w,U)=>`
    <tr><th>${M[U]}<small>${Math.round(2750*o.demandFactors[U]).toLocaleString()} 单/日</small></th>
      ${w.map((I,O)=>{const F=I.payback;return`<td class="sens ${F==null?"bad":F<=3.8?"great":F<=4.6?"good":F<=5.6?"mid":F<=7?"weak":"bad"}${U===2&&O===2?" base":""}">${F==null?"不可回本":F.toFixed(2)}</td>`}).join("")}
    </tr>`).join(""),A=l?`<div class="map-frame"><img src="${l}" alt="AirGrid 推荐方案 3D 沙盘截图"><div class="map-caption">图 1 · 推荐方案 3D 沙盘快照（示意建模，非测绘地图）</div></div>`:"";return`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AirGrid 可行性报告 · 郑州 ${s.budget} 万元低空物流基础设施方案</title>
<style>
  :root{--ink:#0e2230;--muted:#5a7380;--line:#d8e3e6;--teal:#0b9c92;--teal-d:#086c68;--amber:#b37a24;--bg:#f3f7f7;--navy:#07131f}
  *{box-sizing:border-box} html,body{margin:0;padding:0} body{font-family:"Noto Sans SC","Microsoft YaHei UI","Microsoft YaHei",sans-serif;color:var(--ink);background:#dce7e9;font-size:13px;line-height:1.65;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .toolbar{position:sticky;top:0;z-index:20;display:flex;gap:10px;justify-content:flex-end;align-items:center;padding:12px 24px;background:rgba(7,19,31,.94);backdrop-filter:blur(10px);color:#b8d6dd;font-size:12px}
  .toolbar span{margin-right:auto;letter-spacing:.04em}.toolbar button{border:1px solid #2b6971;background:#0f3d45;color:#dcfffa;border-radius:8px;padding:8px 14px;font:inherit;font-weight:600;cursor:pointer}.toolbar button.primary{background:#27d9c0;color:#05201f;border-color:#27d9c0}.toolbar button:hover{filter:brightness(1.1)}
  .page{width:210mm;min-height:297mm;margin:16px auto 40px;background:white;box-shadow:0 18px 50px rgba(7,25,35,.22);padding:0 0 28px;overflow:hidden}
  .cover{background:radial-gradient(1200px 420px at 85% 0%,rgba(41,225,199,.22),transparent 60%),linear-gradient(140deg,#06121e 0%,#0a1d2b 60%,#0b2a33 100%);color:#e9fbf8;padding:34px 40px 31px;position:relative;overflow:hidden}
  .cover:after{content:"";position:absolute;right:-70px;top:-90px;width:310px;height:310px;border-radius:50%;border:1px solid rgba(77,241,214,.24);box-shadow:0 0 0 34px rgba(77,241,214,.035),0 0 0 72px rgba(77,241,214,.025)}
  .brand{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.06em;font-size:13px}.brand-mark{width:27px;height:27px;border-radius:8px;background:linear-gradient(135deg,#49f3d9,#1c9cb4);display:grid;place-items:center;color:#062027;font-weight:900;font-size:15px;box-shadow:0 0 24px rgba(54,236,208,.4)}
  .cover h1{font-size:31px;line-height:1.28;margin:31px 0 10px;letter-spacing:-.02em;font-weight:800;max-width:610px}.cover h1 em{font-style:normal;color:#65f5dd}
  .cover-sub{color:#9ec5cc;font-size:13.5px;max-width:620px;margin:0 0 24px}
  .cover-meta{display:flex;gap:8px;flex-wrap:wrap}.pill{border:1px solid rgba(137,236,222,.28);background:rgba(11,47,55,.62);border-radius:999px;padding:5px 11px;font-size:11.5px;color:#c6eee8}.pill.warn{border-color:rgba(255,207,115,.4);color:#ffe2ae;background:rgba(92,62,17,.32)}
  .cover-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:rgba(130,221,214,.16);border:1px solid rgba(130,221,214,.18);border-radius:12px;overflow:hidden;margin-top:27px}
  .cover-metric{background:rgba(6,24,35,.76);padding:14px 16px 13px}.cover-metric span{display:block;color:#86b3bc;font-size:11px;letter-spacing:.04em;margin-bottom:4px}.cover-metric b{font-size:24px;font-weight:700;letter-spacing:-.02em;color:#f0fffc;font-family:Bahnschrift,"Segoe UI",sans-serif}.cover-metric small{font-size:11px;color:#8fc1c7;margin-left:4px;font-weight:400}
  .content{padding:28px 40px 0}
  .lead-row{display:grid;grid-template-columns:1.6fr 1fr;gap:18px;align-items:start;margin-bottom:20px}
  h2{font-size:16px;margin:24px 0 11px;letter-spacing:-.01em;display:flex;align-items:center;gap:8px}h2:before{content:"";width:4px;height:15px;border-radius:3px;background:var(--teal);display:inline-block}
  h3{font-size:12.5px;margin:0 0 6px;color:var(--teal-d);letter-spacing:.03em}
  p{margin:0 0 9px}.muted{color:var(--muted)}.lead-box{background:linear-gradient(135deg,#eff9f7,#f6fbfa);border:1px solid #cfe9e4;border-radius:11px;padding:15px 17px}
  .lead-box .lead-title{font-weight:700;font-size:14px;margin-bottom:5px;color:#073e40}.lead-box p{color:#244856;margin:0}
  .insight-box{border:1px solid #d9e6e9;border-radius:11px;padding:15px 16px;background:#fafcfc}.insight-box .k{font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#7e969f;font-weight:700;margin-bottom:6px}.insight-box p{margin:0;color:#2a4654;font-size:12.2px}
  .llm-box{border-left:3px solid #0b9c92;background:#effaf8;padding:10px 13px;border-radius:0 8px 8px 0;margin-top:10px;font-size:12px;color:#1e4a54}
  .map-frame{margin:8px 0 18px;border-radius:12px;overflow:hidden;border:1px solid #cddfe3;background:#07131f;box-shadow:0 8px 24px rgba(13,43,55,.12)}.map-frame img{display:block;width:100%;max-height:335px;object-fit:cover;object-position:center}.map-caption{padding:7px 12px;font-size:10.5px;color:#86aab2;background:#07131f}
  table{width:100%;border-collapse:collapse;font-size:11.6px;margin:6px 0 14px}th{font-weight:600;text-align:left;color:#5a7883;padding:8px 8px;border-bottom:1.5px solid #bbd3d8;background:#f3f9f9;white-space:nowrap}td{padding:8px 8px;border-bottom:1px solid #e6eef0;vertical-align:top}td small{display:block;color:#8097a0;font-size:10.5px;margin-top:1px}.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.mono{font-family:Consolas,monospace;color:#6b8d97}tr.highlight td{background:#effaf7}tr.highlight td:first-child{box-shadow:inset 3px 0 0 var(--teal)}
  .two-col{display:grid;grid-template-columns:1.06fr .94fr;gap:20px}.finance-table td:nth-child(2){text-align:right;font-variant-numeric:tabular-nums}.finance-table tr.total td{font-weight:700;border-top:2px solid #a8c7cd;border-bottom:none;color:#063f42;padding-top:10px}
  .note{font-size:11px;color:#69838d;line-height:1.6;margin:6px 0 0}.callout{background:#f7fbfb;border:1px solid #d8e8e8;border-radius:10px;padding:12px 14px;font-size:11.8px;color:#35515f}
  .risks{display:grid;grid-template-columns:repeat(2,1fr);gap:9px;margin-top:6px}.risk{border:1px solid #e1ebed;border-radius:9px;padding:10px 12px;background:#fbfdfd}.risk b{display:block;font-size:11.8px;margin-bottom:2px;color:#264956}.risk span{font-size:11px;color:#69838d}
  .sens{text-align:center;font-weight:700;border-radius:5px}.sens.great{background:#d9f5ee;color:#08635a}.sens.good{background:#e1f4f5;color:#1a6676}.sens.mid{background:#fff3d8;color:#8a5e14}.sens.weak{background:#ffe6d3;color:#914c1e}.sens.bad{background:#ffe1e3;color:#9e3641}.sens.base{outline:2px solid #d4a43f;outline-offset:-2px}
  .footer{margin:26px 40px 0;padding-top:12px;border-top:1px solid #d9e5e8;display:flex;justify-content:space-between;color:#7c939c;font-size:10.5px}
  .disclaimer{background:#fff8ec;border:1px solid #f2ddba;color:#7e5b24;border-radius:9px;padding:11px 14px;font-size:11.3px;line-height:1.65;margin-top:16px}
  @page{size:A4;margin:9mm} @media print{body{background:white}.toolbar{display:none!important}.page{width:auto;min-height:0;margin:0;box-shadow:none;border-radius:0}.cover{border-radius:0}.content{padding:22px 26px 0}.footer{margin:22px 26px 0}.map-frame img{max-height:290px}tr,.risk,.insight-card{break-inside:avoid}}
</style></head>
<body>
<div class="toolbar"><span>AIRGRID · 可行性研究报告预览（可直接打印或另存为 PDF）</span><button onclick="window.print()">打印 / 另存为 PDF</button><button class="primary" onclick="downloadReport()">下载 HTML 报告</button></div>
<div class="page">
  <header class="cover">
    <div class="brand"><span class="brand-mark">A</span> 云栖低空 AIRGRID <span style="opacity:.4;font-weight:400">|</span> <span style="font-weight:400;color:#9ac6ca">低空经济基础设施决策平台</span></div>
    <h1>郑州低空物流基础设施<br><em>选址与投资可行性报告</em></h1>
    <p class="cover-sub">基于 AI 意图理解、预算约束组合优化与 3D 城市数字孪生的规划决策建议 · ${Wn(p.title)}</p>
    <div class="cover-meta">
      <span class="pill warn">模拟数据 · 演示原型</span><span class="pill">情景编号 ${Wn(vf)}</span><span class="pill">预算 ${s.budget} 万元</span><span class="pill">${Wn(m.modeLabel)}</span><span class="pill">生成时间 ${Wn(E)}</span>
    </div>
    <div class="cover-metrics">
      <div class="cover-metric"><span>推荐起降站</span><b>${e.count}</b><small>座</small></div>
      <div class="cover-metric"><span>模拟需求覆盖率</span><b>${(e.coverage*100).toFixed(1)}</b><small>%</small></div>
      <div class="cover-metric"><span>年经营利润</span><b>${bi(e.annualProfit)}</b><small>万元</small></div>
      <div class="cover-metric"><span>静态回收期</span><b>${e.payback?e.payback.toFixed(2):"—"}</b><small>${e.payback?"年":""}</small></div>
    </div>
  </header>
  <div class="content">
    <div class="lead-row">
      <div class="lead-box"><div class="lead-title">执行摘要</div><p>${Wn(p.lead)}</p></div>
      <div class="insight-box"><div class="k">决策洞察 / KEY INSIGHT</div><p>${Wn(p.insight)}</p></div>
    </div>
    ${c?`<div class="llm-box"><b>AI 深度解读（LLM 基于求解事实包生成）：</b>${Wn(c)}</div>`:""}
    <h2>一、规划前提与需求判断</h2>
    <p>委托方拟在郑州投入 <b>${s.budget} 万元</b>建设低空物流服务网络。本次规划将郑州主城区与郑州航空港经济综合实验区抽象为 8 个功能区、701 个 1.25 km 需求网格，总模拟需求 <b>2,750 单/日</b>。偏好设置为：${Wn([...m.labels,...m.boosts,m.modeLabel].join(" · ")||m.modeLabel)}。模型在 27 个候选站点中选择预算约束内的组合，并按距离优先、站点容量受限的规则把需求映射为可服务订单。</p>
    ${A}
    <h2>二、推荐建设方案</h2>
    <table>
      <thead><tr><th>#</th><th>推荐站点</th><th class="num">投资 / 万元</th><th class="num">设计产能 / 单日</th><th class="num">预计服务 / 单日</th><th class="num">利用率</th><th class="num">边际贡献 / 单日</th></tr></thead>
      <tbody>${T}</tbody>
    </table>
    <p class="note">总投入 <b>${e.spent} 万元</b>，预算余量 <b>${e.remainingBudget} 万元</b>。站点“边际贡献”为从网络中移除该站后全网可服务订单的减少量，而非该站独立服务量；它用于识别网络中的关键节点。</p>
    <div class="two-col">
      <div>
        <h2>三、财务可行性测算</h2>
        <table class="finance-table">
          <tbody>
            <tr><td>年度低空配送服务收入（${bi(e.servedRaw,0)} 单/日 × 365 × ${Nt.revenuePerOrder} 元）</td><td>${bi(v)} 万元</td></tr>
            <tr><td>减：年度变动成本（${Nt.variableCostPerOrder} 元/单）</td><td>−${bi(_)} 万元</td></tr>
            <tr><td>年度贡献毛利</td><td>${bi(e.annualContribution)} 万元</td></tr>
            <tr><td>减：站点固定运营成本（${e.count} 站 × ${Nt.fixedOpexPerStation} 万元/年）</td><td>−${bi(e.annualFixedOpex)} 万元</td></tr>
            <tr class="total"><td>年度经营利润</td><td>${bi(e.annualProfit)} 万元</td></tr>
            <tr class="total"><td>静态回收期 / 年化经营回报率</td><td>${e.payback?e.payback.toFixed(2)+" 年":"—"} / ${ur(e.roi)}</td></tr>
          </tbody>
        </table>
        <p class="note">测算口径：静态回收期 = 建设投资 ÷ 年经营利润；年化经营回报率 = 年经营利润 ÷ 建设投资。未计融资成本、税费、折旧摊销、通胀及残值。全部参数为模拟假设。</p>
      </div>
      <div>
        <h2>四、投资结构建议</h2>
        <table class="finance-table">
          <tbody>
            <tr><td>建安与起降设施（${Math.round(Nt.constructionShare*100)}%）</td><td>${bi(e.spent*Nt.constructionShare,0)} 万元</td></tr>
            <tr><td>飞行器、充换电与通信监视（${Math.round(Nt.equipmentShare*100)}%）</td><td>${bi(e.spent*Nt.equipmentShare,0)} 万元</td></tr>
            <tr><td>运营准备金与不可预见费（${Math.round(Nt.reserveShare*100)}%）</td><td>${bi(e.spent*Nt.reserveShare,0)} 万元</td></tr>
            <tr class="total"><td>建议总投资</td><td>${e.spent} 万元</td></tr>
          </tbody>
        </table>
        <div class="callout"><b>资金安排：</b>预算余量 ${e.remainingBudget} 万元优先保留为运营准备金，不因“必须花完预算”而强行增加低效站点。若后续订单密度持续高于预期，再按边际收益逐站扩容。</div>
      </div>
    </div>
    <h2>五、预算情景对比</h2>
    <table>
      <thead><tr><th>预算情景</th><th class="num">站点数</th><th class="num">投入 / 万</th><th class="num">覆盖率</th><th class="num">年利润 / 万</th><th class="num">回收期</th><th>站点组合</th></tr></thead>
      <tbody>${x}</tbody>
    </table>
    <h2>六、敏感性分析：订单密度 × 单均收入</h2>
    <p class="muted" style="margin-bottom:6px">固定本次推荐站点组合不变，仅改变订单密度（相对基准）与单均服务收入。单元格为静态回收期（年）。</p>
    <table class="sens-table"><thead><tr><th>订单密度</th>${g}</tr></thead><tbody>${b}</tbody></table>
    <p class="note">解读：当订单密度下滑 20% 且单均收入同步走低时，回收期明显拉长甚至不可回本。建议在落地前以真实商户签约意向、校园/社区问卷和试运营数据校准需求与定价假设。</p>
    <h2>七、主要风险与落地边界</h2>
    <div class="risks">
      <div class="risk"><b>需求实现风险</b><span>模拟订单密度若不能兑现，实际单站利用率与利润将低于测算；建议分期建设、按实际签约滚动扩容。</span></div>
      <div class="risk"><b>价格与成本风险</b><span>单均收入、电池折旧、保险与运维成本均可能变化，应设置敏感性阈值与动态调价机制。</span></div>
      <div class="risk"><b>选址与建设风险</b><span>候选点位的屋顶产权、改造成本、供电与消防条件尚未尽调；单站投资为模拟综合包干值。</span></div>
      <div class="risk"><b>空域与合规风险</b><span>本报告不构成空域使用、飞行审批或运营许可结论。实际项目须另行完成空域、适航、运行合格审定等程序。</span></div>
    </div>
    <h2>八、方法与 AI 参与说明</h2>
    <p>① <b>意图解析：</b>AirGrid Copilot 将自然语言解析为预算、客群偏好权重、区域侧重与决策模式；网络可用时可调用兼容 LLM 增强解释，断网时由本地结构化语义引擎保证演示。② <b>优化求解：</b>确定性启发式组合优化（双起点贪心 + 增/撤/替换局部搜索），所有站点、覆盖率、利润、回收期均由本地求解器计算；LLM 不生成财务数字。③ <b>可视化与报告：</b>Three.js 实时渲染示意沙盘，报告由当前求解事实包自动填表生成。全部数据为本次演示构造，不代表任何真实企业或政府决策。</p>
    <div class="disclaimer"><b>重要声明：</b>本报告为「中源校客松 · 郑州航空工业管理学院」04 赛道参赛作品 AirGrid 的现场演示输出，使用自制模拟数据。报告中的需求预测、建设成本、收入、利润、回收期、站点组合与 3D 地图均为模型示意，不构成真实市场调研、测绘、投资建议或飞行审批结论。</div>
  </div>
  <div class="footer"><span>云栖低空 AirGrid · 低空经济基础设施决策平台</span><span>${Wn(vf)} · 模拟数据演示原型 · ${Wn(E)}</span></div>
</div>
<script>
function downloadReport(){
  var html = '<!doctype html>\\n' + document.documentElement.outerHTML;
  var blob = new Blob([html], {type:'text/html;charset=utf-8'});
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'AirGrid_郑州低空物流选址可行性报告_${s.budget}万_模拟.html';
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
<\/script>
</body></html>`}""+Math.random().toString(36).slice(2,8);function q0(s,e){return JSON.stringify([s.budget,s.mode,s.weights,s.districtBoosts,e.selectedIds])}function ob(){const{prefs:s,parsed:e}=Jv(Uc,Kv),t=_o(s),i=Wc({userText:Uc,prefs:s,plan:t,previous:null,parsed:e});return{prefs:s,plan:t,messages:[{id:"m-user-0",role:"user",text:Uc},{id:"m-ai-1",role:"assistant",narrative:i,latest:!0,llmInsight:"",llmModel:""}]}}function ab(){return S.jsx("div",{className:"brand-logo","aria-hidden":"true",children:S.jsxs("svg",{viewBox:"0 0 44 44",width:"38",height:"38",children:[S.jsx("defs",{children:S.jsxs("linearGradient",{id:"ag-logo-g",x1:"0",y1:"0",x2:"1",y2:"1",children:[S.jsx("stop",{offset:"0%",stopColor:"#7effe5"}),S.jsx("stop",{offset:"55%",stopColor:"#28d8c3"}),S.jsx("stop",{offset:"100%",stopColor:"#1c8fb0"})]})}),S.jsx("rect",{x:"1",y:"1",width:"42",height:"42",rx:"11",fill:"#0b2531",stroke:"rgba(92,241,217,.38)",strokeWidth:"1"}),S.jsx("path",{d:"M22 8.5 L33.8 34.5 H9.8 Z",fill:"none",stroke:"url(#ag-logo-g)",strokeWidth:"2.5",strokeLinejoin:"round"}),S.jsx("path",{d:"M16.2 26.2 H27.6",stroke:"#8dffeb",strokeWidth:"2",strokeLinecap:"round"}),S.jsx("circle",{cx:"22",cy:"19.5",r:"2.5",fill:"#a5fff0"}),S.jsx("path",{d:"M8 12.5 H15 M29 12.5 H36",stroke:"rgba(121,246,226,.4)",strokeWidth:"1.1",strokeLinecap:"round",strokeDasharray:"1.2 2.6"}),S.jsx("path",{d:"M22 34.5 V39",stroke:"rgba(121,246,226,.4)",strokeWidth:"1.1",strokeLinecap:"round",strokeDasharray:"1.2 2.2"})]})})}function lb(){const[s]=Qe.useState(ob),[e,t]=Qe.useState(s.prefs),[i,o]=Qe.useState(s.messages),[l,c]=Qe.useState("sandbox"),[d,h]=Qe.useState(null),[p,m]=Qe.useState(!1),[v,_]=Qe.useState("idle"),[M,E]=Qe.useState(null),[T,x]=Qe.useState(!1),[g,b]=Qe.useState({heat:!0,coverage:!0,candidates:!0,labels:!0,buildings:!0}),A=Qe.useRef(null),w=Qe.useRef(e),U=Qe.useRef(null),I=Qe.useRef(s.plan),O=Qe.useRef(s.prefs.budget),F=Qe.useRef(Uc),P=Qe.useRef(null),R=Qe.useRef(2),H=Qe.useRef(!1),J=Qe.useRef(0),$=Qe.useRef(!0),ue=Qe.useMemo(()=>_o(e),[e]),pe=Qe.useMemo(()=>ZT(e),[e]),ae=Qe.useMemo(()=>KT(ue,e),[ue,e]),fe=Qe.useMemo(()=>[300,500,800].map(Le=>Le===e.budget?ue:_o({...e,budget:Le})),[e,ue]);w.current=e,U.current=ue;const V=Qe.useRef(pe);V.current=pe;const se=Qe.useRef(ae);se.current=ae;const re=Qe.useRef(fe);re.current=fe,Qe.useEffect(()=>($.current=!0,()=>{$.current=!1}),[]);const z=Qe.useCallback(async(Le,at,W)=>{if(!$.current)return;P.current=null;const ye=++J.current;_("loading"),E(Le);const xe=await rb(at,W);!$.current||ye!==J.current||(E(null),xe.text?(P.current={sig:q0(at,W),text:xe.text},o(we=>we.map(be=>be.id===Le?{...be,llmInsight:xe.text,llmModel:xe.model,llmAnonymous:xe.anonymous}:be)),_("online")):(P.current=null,_("offline")))},[]);Qe.useEffect(()=>{const Le=window.setTimeout(()=>{z("m-ai-1",s.prefs,s.plan)},1100);return()=>window.clearTimeout(Le)},[]);const ie=(Le,at,W={})=>{const ye=`m-user-${++R.current}`,xe=`m-ai-${++R.current}`;return o(we=>[...we.map(be=>({...be,latest:!1})),{id:ye,role:"user",text:Le},{id:xe,role:"assistant",narrative:at,latest:!0,llmInsight:"",llmModel:"",...W}]),xe},Oe=Le=>{const at=String(Le??"").trim();!at||H.current||(H.current=!0,m(!0),window.setTimeout(()=>{const W=w.current,{prefs:ye,parsed:xe}=Jv(at,W);if(F.current=at,!xe.understood){const D=kT(at);ie(at,D),m(!1),H.current=!1,_("offline");return}const we=_o(ye),be=xe.explainOnly?null:I.current,Ze=Wc({userText:at,prefs:ye,plan:we,previous:be,parsed:xe});I.current=we,O.current=ye.budget,t(ye);const Ue=ie(at,Ze);m(!1),H.current=!1,z(Ue,ye,we)},460))},te=Le=>{P.current=null,t(at=>({...at,budget:Le}))},me=Le=>{if(H.current||Le===O.current)return;const at={...w.current,budget:Le},W=_o(at),ye=I.current,xe={parsed:{budgetChanged:!0,understood:!0,actions:[`预算 ${ye.budget} 万 → ${Le} 万`]}},we=`把预算调整到 ${Le} 万元`,be=Wc({userText:we,prefs:at,plan:W,previous:ye,parsed:xe});F.current=we,I.current=W,O.current=Le,t(at);const Ze=ie(we,be);z(Ze,at,W)},ge=Le=>{if(Le===w.current.mode||H.current)return;Oe({balanced:"改为均衡决策",coverage:"改成覆盖优先",roi:"改为回本优先"}[Le]??`改为${Bi[Le].label}`)},_e=()=>{var we,be,Ze;const Le=w.current,at=U.current;let W=null;try{W=((be=(we=A.current)==null?void 0:we.capture)==null?void 0:be.call(we))??null}catch{W=null}const ye=sb({prefs:Le,plan:at,frontier:V.current,scenarios:re.current,sensitivity:se.current,mapImage:W,llmInsight:((Ze=P.current)==null?void 0:Ze.sig)===q0(Le,at)?P.current.text:"",userPrompt:F.current,generatedAt:new Date}),xe=window.open("about:blank","_blank");if(xe)xe.document.open(),xe.document.write(ye),xe.document.close();else{const Ue=new Blob([ye],{type:"text/html;charset=utf-8"}),D=document.createElement("a");D.href=URL.createObjectURL(Ue),D.download=`AirGrid_郑州低空物流选址可行性报告_${Le.budget}万_模拟.html`,document.body.appendChild(D),D.click(),setTimeout(()=>{URL.revokeObjectURL(D.href),D.remove()},1200)}},Ae=d?jc[d]:null,Ve=Ae?ue.stations.find(Le=>Le.id===Ae.id):null,it=Ae?dr[Ae.districtId]:null;Zc(e);const St=[{key:"heat",label:"需求热力",icon:Ef},{key:"coverage",label:"服务覆盖",icon:cb},{key:"candidates",label:"候选站点",icon:Mh},{key:"labels",label:"站点标签",icon:Q0},{key:"buildings",label:"三维建筑",icon:ev}];return S.jsxs("div",{className:"app-shell",children:[S.jsxs("header",{className:"topbar",children:[S.jsxs("div",{className:"brand-area",children:[S.jsx(ab,{}),S.jsxs("div",{className:"brand-text",children:[S.jsxs("div",{className:"brand-name",children:["云栖低空 ",S.jsx("span",{children:"AIRGRID"})]}),S.jsxs("div",{className:"brand-tagline",children:["低空经济基础设施决策平台 ",S.jsx("i",{children:"·"})," 郑州"]})]})]}),S.jsxs("nav",{className:"top-tabs","aria-label":"主导航",children:[S.jsxs("button",{className:`top-tab${l==="sandbox"?" active":""}`,onClick:()=>c("sandbox"),children:[S.jsx(sy,{size:15})," 决策沙盘"]}),S.jsxs("button",{className:`top-tab${l==="compare"?" active":""}`,onClick:()=>c("compare"),children:[S.jsx(iy,{size:15})," 方案对比"]}),S.jsxs("button",{className:"top-tab report-tab",onClick:_e,children:[S.jsx(ny,{size:15})," 可行性报告"]})]}),S.jsxs("div",{className:"top-right",children:[S.jsxs("div",{className:"sim-badge",children:[S.jsx("span",{className:"sim-dot"})," DEMO · 模拟数据"]}),S.jsx("div",{className:"top-divider"}),S.jsxs("div",{className:"top-meta",children:[S.jsx("span",{className:"top-meta-k",children:"SCENARIO"}),S.jsx("span",{className:"top-meta-v",children:vf})]}),S.jsxs("button",{className:"export-btn",onClick:_e,children:[S.jsx(ty,{size:15})," 导出报告"]})]})]}),S.jsxs("main",{className:"main-area",children:[S.jsxs("div",{className:`sandbox-view${l==="sandbox"?" active":""}`,"aria-hidden":l!=="sandbox",children:[S.jsx(zT,{prefs:e,plan:ue,onBudgetChange:te,onBudgetCommit:me,onModeChange:ge,onQuickPrompt:Oe}),S.jsxs("section",{className:"map-stage",children:[S.jsx(bT,{ref:A,plan:ue,show:g,selectedId:d,onSelectStation:Le=>h(at=>at===Le?null:Le)}),S.jsx("div",{className:"map-vignette"}),S.jsxs("div",{className:"map-top-left",children:[S.jsxs("div",{className:"map-title-block",children:[S.jsxs("div",{className:"map-overline",children:[S.jsx(Q_,{size:13})," 郑州低空经济基础设施 · 数字孪生沙盘"]}),S.jsxs("div",{className:"map-main-title",children:["主城区—航空港 ",S.jsx("span",{children:"低空物流网络规划"})]})]}),S.jsx("div",{className:"layer-bar",role:"group","aria-label":"地图图层",children:St.map(Le=>{const at=Le.icon,W=g[Le.key];return S.jsxs("button",{className:`layer-chip${W?" on":""}`,onClick:()=>b(ye=>({...ye,[Le.key]:!ye[Le.key]})),title:`${W?"隐藏":"显示"}${Le.label}`,children:[S.jsx(at,{size:12}),Le.label,S.jsx("span",{className:`layer-toggle${W?" on":""}`,children:S.jsx("i",{})})]},Le.key)})})]}),S.jsxs("div",{className:"map-top-right",children:[S.jsxs("div",{className:"view-presets",children:[S.jsxs("button",{onClick:()=>{var Le;return(Le=A.current)==null?void 0:Le.resetView()},title:"重置为全景视角",children:[S.jsx(ay,{size:13})," 全景"]}),S.jsxs("button",{onClick:()=>{var Le;return(Le=A.current)==null?void 0:Le.focusOn(12.2,-5,25)},children:[S.jsx(Id,{size:13})," 龙子湖"]}),S.jsxs("button",{onClick:()=>{var Le;return(Le=A.current)==null?void 0:Le.focusOn(7,-2.4,25)},children:[S.jsx(Id,{size:13})," 郑东CBD"]}),S.jsxs("button",{onClick:()=>{var Le;return(Le=A.current)==null?void 0:Le.focusOn(21.2,22.1,25)},children:[S.jsx(Id,{size:13})," 航空港"]})]}),S.jsx("div",{className:"drag-hint",children:"拖拽旋转 · 滚轮缩放 · 点击站点查看详情"})]}),Ae&&S.jsxs("div",{className:"station-card",children:[S.jsx("button",{className:"station-card-close",onClick:()=>h(null),"aria-label":"关闭站点详情",children:S.jsx(rv,{size:14})}),S.jsxs("div",{className:"station-card-kicker",children:[S.jsxs("span",{className:`status-pill${Ve?" recommended":""}`,children:[S.jsx("i",{}),Ve?"当前推荐站点":"候选站点 · 未入选"]}),S.jsxs("span",{className:"station-card-code",children:["CAND-",String(Object.keys(jc).indexOf(Ae.id)+1).padStart(2,"0")]})]}),S.jsx("div",{className:"station-card-name",children:Ae.name}),S.jsxs("div",{className:"station-card-sub",children:[S.jsx(Mh,{size:12})," ",it==null?void 0:it.name," · ",Ae.land]}),S.jsxs("div",{className:"station-card-grid",children:[S.jsxs("div",{children:[S.jsx("span",{children:"单站投资"}),S.jsxs("b",{children:[Ae.cost," ",S.jsx("small",{children:"万元"})]})]}),S.jsxs("div",{children:[S.jsx("span",{children:"服务半径"}),S.jsxs("b",{children:[Ae.radius," ",S.jsx("small",{children:"km"})]})]}),S.jsxs("div",{children:[S.jsx("span",{children:"设计产能"}),S.jsxs("b",{children:[Ae.capacity," ",S.jsx("small",{children:"单/日"})]})]}),S.jsxs("div",{children:[S.jsx("span",{children:Ve?"预计服务":"独立覆盖需求"}),S.jsxs("b",{children:[Math.round(Ve?Ve.served:(Ae.standaloneCoverage??0)*100)," ",S.jsx("small",{children:Ve?"单/日":"%"})]})]})]}),Ve?S.jsxs("div",{className:"station-card-note",children:[S.jsx(J0,{size:13})," 产能利用率 ",Math.round(Ve.utilization*100),"% · 移除它全网约少服务 ",Math.round(Ve.marginalRaw)," 单/日"]}):S.jsx("div",{className:"station-card-note dim",children:"在当前预算与偏好下，该候选点的边际效用低于已选站点，未纳入推荐组合。"})]}),!Ae&&S.jsx("div",{className:"map-bottom-left",children:S.jsxs("div",{className:"map-legend",children:[S.jsxs("div",{className:"legend-title",children:["图例 ",S.jsx("span",{children:"LEGEND"})]}),S.jsxs("div",{className:"legend-row",children:[S.jsx("i",{className:"lg-heat"}),S.jsx("span",{children:"需求热度"}),S.jsx("div",{className:"heat-gradient"}),S.jsx("small",{children:"低 → 高"})]}),S.jsxs("div",{className:"legend-row",children:[S.jsx("i",{className:"lg-station"}),S.jsx("span",{children:"推荐站点"}),S.jsx("i",{className:"lg-candidate"}),S.jsx("span",{children:"候选站点"})]}),S.jsxs("div",{className:"legend-row",children:[S.jsx("i",{className:"lg-cover"}),S.jsx("span",{children:"服务覆盖半径"}),S.jsx("i",{className:"lg-corridor"}),S.jsx("span",{children:"低空物流走廊（示意）"})]})]})}),S.jsxs("div",{className:"map-bottom-right",children:[S.jsxs("div",{className:"scale-bar",children:[S.jsx("span",{}),S.jsx("small",{children:"0"}),S.jsx("span",{}),S.jsx("small",{children:"5 km（示意比例）"})]}),S.jsxs("div",{className:"map-coords",children:["SIMULATION GRID · ",ue.count," SITES · ",ur(ue.coverage)," 需求覆盖"]})]})]}),S.jsx(VT,{messages:i,processing:p,llmStatus:v,llmLoadingId:M,onSend:Oe,onQuickPrompt:Oe,onOpenSettings:()=>x(!0)})]}),l==="compare"&&S.jsx(XT,{prefs:e,plan:ue,frontier:pe,sensitivity:ae,scenarios:fe,onRunPrompt:Le=>{c("sandbox"),Oe(Le)}})]}),T&&S.jsx(ub,{current:ex(),onClose:()=>x(!1),onSave:Le=>{QT(Le),x(!1),_("idle")}})]})}function cb({size:s=14}){return S.jsxs("svg",{width:s,height:s,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",children:[S.jsx("circle",{cx:"12",cy:"12",r:"8.5",opacity:"0.55"}),S.jsx("circle",{cx:"12",cy:"12",r:"4.5"}),S.jsx("circle",{cx:"12",cy:"12",r:"1.2",fill:"currentColor",stroke:"none"}),S.jsx("path",{d:"M12 3.5V7M12 17v3.5M3.5 12H7M17 12h3.5",opacity:"0.6"})]})}function ub({current:s,onClose:e,onSave:t}){const[i,o]=Qe.useState(s.provider||"auto"),[l,c]=Qe.useState(s.endpoint||""),[d,h]=Qe.useState(s.model||""),[p,m]=Qe.useState(s.apiKey||""),[v,_]=Qe.useState(!1);return S.jsx("div",{className:"modal-mask",onMouseDown:M=>{M.target===M.currentTarget&&e()},children:S.jsxs("div",{className:"settings-modal",children:[S.jsxs("div",{className:"settings-head",children:[S.jsxs("div",{children:[S.jsx("div",{className:"section-kicker",children:"AI ENHANCEMENT · 可选增强"}),S.jsxs("h3",{children:[S.jsx(xs,{size:17})," LLM 深度解读设置"]})]}),S.jsx("button",{className:"icon-btn subtle",onClick:e,children:S.jsx(rv,{size:18})})]}),S.jsx("p",{className:"settings-desc",children:"AirGrid 的选址求解、指标计算与本地意图解析完全不依赖网络。配置云端 LLM 后，仅用于基于“求解事实包”生成更自然的深度解读；LLM 不参与计算站点、覆盖率或财务数字。"}),S.jsxs("div",{className:"settings-field",children:[S.jsx("label",{children:"解读引擎"}),S.jsx("div",{className:"provider-choice",children:[{id:"auto",name:"自动增强",desc:"尝试免费匿名 LLM，受速率限制时自动降级"},{id:"custom",name:"OpenAI 兼容接口",desc:"推荐：DeepSeek / 通义 / OpenRouter 等"},{id:"off",name:"仅离线",desc:"只用本地语义引擎，最稳定"}].map(M=>S.jsxs("button",{className:`provider-card${i===M.id?" active":""}`,onClick:()=>o(M.id),children:[S.jsx("span",{className:"radio-dot",children:i===M.id&&S.jsx("i",{})}),S.jsxs("div",{children:[S.jsx("b",{children:M.name}),S.jsx("small",{children:M.desc})]})]},M.id))})]}),i==="custom"&&S.jsxs(S.Fragment,{children:[S.jsxs("div",{className:"settings-field",children:[S.jsx("label",{children:"Chat Completions 地址"}),S.jsx("input",{value:l,onChange:M=>c(M.target.value),placeholder:"https://api.deepseek.com/v1/chat/completions"})]}),S.jsxs("div",{className:"settings-row",children:[S.jsxs("div",{className:"settings-field",children:[S.jsx("label",{children:"模型名称"}),S.jsx("input",{value:d,onChange:M=>h(M.target.value),placeholder:"deepseek-chat"})]}),S.jsxs("div",{className:"settings-field",children:[S.jsxs("label",{children:["API Key ",S.jsx("small",{children:"仅保存在本机浏览器"})]}),S.jsxs("div",{className:"key-input",children:[S.jsx("input",{type:v?"text":"password",value:p,onChange:M=>m(M.target.value),placeholder:"sk-...",autoComplete:"off"}),S.jsx("button",{onClick:()=>_(M=>!M),type:"button",children:v?S.jsx(ey,{size:15}):S.jsx(Q0,{size:15})})]})]})]})]}),i==="auto"&&S.jsxs("div",{className:"settings-info",children:[S.jsx(xs,{size:14})," 自动模式会轮询多个免密钥匿名 LLM 网关（OVHcloud AI Endpoints、Kilo 等），共享网络额度有限、速率较紧；全部受限或断网时，页面会自动回退到本地语义引擎，不影响任何核心计算。使用自定义接口时，API Key 只保存在本机浏览器，不写入代码仓库、不上传到 AirGrid。"]}),S.jsxs("div",{className:"settings-actions",children:[S.jsx("button",{className:"btn-ghost",onClick:e,children:"取消"}),S.jsxs("button",{className:"btn-primary",onClick:()=>t({provider:i,endpoint:l,model:d,apiKey:p}),children:[S.jsx(J0,{size:15})," 保存设置"]})]})]})})}G_.createRoot(document.getElementById("root")).render(S.jsx(lb,{}));
