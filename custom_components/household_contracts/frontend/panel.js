/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var Vt=globalThis,Wt=Vt.ShadowRoot&&(Vt.ShadyCSS===void 0||Vt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Vn=Symbol(),ni=new WeakMap,ht=class{constructor(n,e,r){if(this._$cssResult$=!0,r!==Vn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(Wt&&n===void 0){let r=e!==void 0&&e.length===1;r&&(n=ni.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),r&&ni.set(e,n))}return n}toString(){return this.cssText}},zt=t=>new ht(typeof t=="string"?t:t+"",void 0,Vn),$=(t,...n)=>{let e=t.length===1?t[0]:n.reduce((r,i,o)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new ht(e,t,Vn)},ri=(t,n)=>{if(Wt)t.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let r=document.createElement("style"),i=Vt.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,t.appendChild(r)}},Wn=Wt?t=>t:t=>t instanceof CSSStyleSheet?(n=>{let e="";for(let r of n.cssRules)e+=r.cssText;return zt(e)})(t):t;var{is:la,defineProperty:ca,getOwnPropertyDescriptor:da,getOwnPropertyNames:ua,getOwnPropertySymbols:pa,getPrototypeOf:ma}=Object,Kt=globalThis,ii=Kt.trustedTypes,ha=ii?ii.emptyScript:"",fa=Kt.reactiveElementPolyfillSupport,ft=(t,n)=>t,zn={toAttribute(t,n){switch(n){case Boolean:t=t?ha:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,n){let e=t;switch(n){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},si=(t,n)=>!la(t,n),oi={attribute:!0,type:String,converter:zn,reflect:!1,useDefault:!1,hasChanged:si};Symbol.metadata??=Symbol("metadata"),Kt.litPropertyMetadata??=new WeakMap;var ce=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=oi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(n,r,e);i!==void 0&&ca(this.prototype,n,i)}}static getPropertyDescriptor(n,e,r){let{get:i,set:o}=da(this.prototype,n)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);o?.call(this,s),this.requestUpdate(n,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??oi}static _$Ei(){if(this.hasOwnProperty(ft("elementProperties")))return;let n=ma(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(ft("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ft("properties"))){let e=this.properties,r=[...ua(e),...pa(e)];for(let i of r)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let r=new Set(n.flat(1/0).reverse());for(let i of r)e.unshift(Wn(i))}else n!==void 0&&e.push(Wn(n));return e}static _$Eu(n,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(n.set(r,this[r]),delete this[r]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ri(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,r){this._$AK(n,r)}_$ET(n,e){let r=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,r);if(i!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:zn).toAttribute(e,r.type);this._$Em=n,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(n,e){let r=this.constructor,i=r._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let o=r.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:zn;this._$Em=i;let a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,r,i=!1,o){if(n!==void 0){let s=this.constructor;if(i===!1&&(o=this[n]),r??=s.getPropertyOptions(n),!((r.hasChanged??si)(o,e)||r.useDefault&&r.reflect&&o===this._$Ej?.get(n)&&!this.hasAttribute(s._$Eu(n,r))))return;this.C(n,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:r,reflect:i,wrapped:o},s){r&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,s??e??this[n]),o!==!0||s!==void 0)||(this._$AL.has(n)||(this.hasUpdated||r||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,o]of r){let{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw n=!1,this._$EM(),r}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};ce.elementStyles=[],ce.shadowRootOptions={mode:"open"},ce[ft("elementProperties")]=new Map,ce[ft("finalized")]=new Map,fa?.({ReactiveElement:ce}),(Kt.reactiveElementVersions??=[]).push("2.1.2");var jn=globalThis,ai=t=>t,jt=jn.trustedTypes,li=jt?jt.createPolicy("lit-html",{createHTML:t=>t}):void 0,Gn="$lit$",de=`lit$${Math.random().toFixed(9).slice(2)}$`,Yn="?"+de,ga=`<${Yn}>`,Oe=document,bt=()=>Oe.createComment(""),vt=t=>t===null||typeof t!="object"&&typeof t!="function",Jn=Array.isArray,hi=t=>Jn(t)||typeof t?.[Symbol.iterator]=="function",Kn=`[ 	
\f\r]`,gt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ci=/-->/g,di=/>/g,Fe=RegExp(`>|${Kn}(?:([^\\s"'>=/]+)(${Kn}*=${Kn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ui=/'/g,pi=/"/g,fi=/^(?:script|style|textarea|title)$/i,Xn=t=>(n,...e)=>({_$litType$:t,strings:n,values:e}),c=Xn(1),pe=Xn(2),pc=Xn(3),ue=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),mi=new WeakMap,Le=Oe.createTreeWalker(Oe,129);function gi(t,n){if(!Jn(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return li!==void 0?li.createHTML(n):n}var bi=(t,n)=>{let e=t.length-1,r=[],i,o=n===2?"<svg>":n===3?"<math>":"",s=gt;for(let a=0;a<e;a++){let l=t[a],u,d,p=-1,h=0;for(;h<l.length&&(s.lastIndex=h,d=s.exec(l),d!==null);)h=s.lastIndex,s===gt?d[1]==="!--"?s=ci:d[1]!==void 0?s=di:d[2]!==void 0?(fi.test(d[2])&&(i=RegExp("</"+d[2],"g")),s=Fe):d[3]!==void 0&&(s=Fe):s===Fe?d[0]===">"?(s=i??gt,p=-1):d[1]===void 0?p=-2:(p=s.lastIndex-d[2].length,u=d[1],s=d[3]===void 0?Fe:d[3]==='"'?pi:ui):s===pi||s===ui?s=Fe:s===ci||s===di?s=gt:(s=Fe,i=void 0);let f=s===Fe&&t[a+1].startsWith("/>")?" ":"";o+=s===gt?l+ga:p>=0?(r.push(u),l.slice(0,p)+Gn+l.slice(p)+de+f):l+de+(p===-2?a:f)}return[gi(t,o+(t[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),r]},yt=class t{constructor({strings:n,_$litType$:e},r){let i;this.parts=[];let o=0,s=0,a=n.length-1,l=this.parts,[u,d]=bi(n,e);if(this.el=t.createElement(u,r),Le.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=Le.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(Gn)){let h=d[s++],f=i.getAttribute(p).split(de),b=/([.?@])?(.*)/.exec(h);l.push({type:1,index:o,name:b[2],strings:f,ctor:b[1]==="."?Yt:b[1]==="?"?Jt:b[1]==="@"?Xt:Be}),i.removeAttribute(p)}else p.startsWith(de)&&(l.push({type:6,index:o}),i.removeAttribute(p));if(fi.test(i.tagName)){let p=i.textContent.split(de),h=p.length-1;if(h>0){i.textContent=jt?jt.emptyScript:"";for(let f=0;f<h;f++)i.append(p[f],bt()),Le.nextNode(),l.push({type:2,index:++o});i.append(p[h],bt())}}}else if(i.nodeType===8)if(i.data===Yn)l.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(de,p+1))!==-1;)l.push({type:7,index:o}),p+=de.length-1}o++}}static createElement(n,e){let r=Oe.createElement("template");return r.innerHTML=n,r}};function Ne(t,n,e=t,r){if(n===ue)return n;let i=r!==void 0?e._$Co?.[r]:e._$Cl,o=vt(n)?void 0:n._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(t),i._$AT(t,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(n=Ne(t,i._$AS(t,n.values),i,r)),n}var Gt=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:r}=this._$AD,i=(n?.creationScope??Oe).importNode(e,!0);Le.currentNode=i;let o=Le.nextNode(),s=0,a=0,l=r[0];for(;l!==void 0;){if(s===l.index){let u;l.type===2?u=new Ye(o,o.nextSibling,this,n):l.type===1?u=new l.ctor(o,l.name,l.strings,this,n):l.type===6&&(u=new Zt(o,this,n)),this._$AV.push(u),l=r[++a]}s!==l?.index&&(o=Le.nextNode(),s++)}return Le.currentNode=Oe,i}p(n){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(n,r,e),e+=r.strings.length-2):r._$AI(n[e])),e++}},Ye=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,r,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=Ne(this,n,e),vt(n)?n===m||n==null||n===""?(this._$AH!==m&&this._$AR(),this._$AH=m):n!==this._$AH&&n!==ue&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):hi(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==m&&vt(this._$AH)?this._$AA.nextSibling.data=n:this.T(Oe.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:r}=n,i=typeof r=="number"?this._$AC(n):(r.el===void 0&&(r.el=yt.createElement(gi(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new Gt(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(n){let e=mi.get(n.strings);return e===void 0&&mi.set(n.strings,e=new yt(n)),e}k(n){Jn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let o of n)i===e.length?e.push(r=new t(this.O(bt()),this.O(bt()),this,this.options)):r=e[i],r._$AI(o),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let r=ai(n).nextSibling;ai(n).remove(),n=r}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},Be=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,r,i,o){this.type=1,this._$AH=m,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=m}_$AI(n,e=this,r,i){let o=this.strings,s=!1;if(o===void 0)n=Ne(this,n,e,0),s=!vt(n)||n!==this._$AH&&n!==ue,s&&(this._$AH=n);else{let a=n,l,u;for(n=o[0],l=0;l<o.length-1;l++)u=Ne(this,a[r+l],e,l),u===ue&&(u=this._$AH[l]),s||=!vt(u)||u!==this._$AH[l],u===m?n=m:n!==m&&(n+=(u??"")+o[l+1]),this._$AH[l]=u}s&&!i&&this.j(n)}j(n){n===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Yt=class extends Be{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===m?void 0:n}},Jt=class extends Be{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==m)}},Xt=class extends Be{constructor(n,e,r,i,o){super(n,e,r,i,o),this.type=5}_$AI(n,e=this){if((n=Ne(this,n,e,0)??m)===ue)return;let r=this._$AH,i=n===m&&r!==m||n.capture!==r.capture||n.once!==r.once||n.passive!==r.passive,o=n!==m&&(r===m||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Zt=class{constructor(n,e,r){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(n){Ne(this,n)}},vi={M:Gn,P:de,A:Yn,C:1,L:bi,R:Gt,D:hi,V:Ne,I:Ye,H:Be,N:Jt,U:Xt,B:Yt,F:Zt},ba=jn.litHtmlPolyfillSupport;ba?.(yt,Ye),(jn.litHtmlVersions??=[]).push("3.3.3");var yi=(t,n,e)=>{let r=e?.renderBefore??n,i=r._$litPart$;if(i===void 0){let o=e?.renderBefore??null;r._$litPart$=i=new Ye(n.insertBefore(bt(),o),o,void 0,e??{})}return i._$AI(t),i};var Zn=globalThis,w=class extends ce{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=yi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ue}};w._$litElement$=!0,w.finalized=!0,Zn.litElementHydrateSupport?.({LitElement:w});var va=Zn.litElementPolyfillSupport;va?.({LitElement:w});(Zn.litElementVersions??=[]).push("4.2.2");function xi(t){let n=t();return{callWS:e=>t().callWS(e),connection:n.connection,language:n.language}}var me="household_contracts";function Qn(t){let n=t?.code;return typeof n=="string"&&n!==""?n:"unknown_error"}var ya=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function $i(t,n){return{codes:Object.fromEntries(n.map(e=>[e,`${t}.${e}`])),other:`${t}.other`}}function B(t,n,e={}){let r=Qn(t),i=e.codes?.[r];return i?n(i):ya.includes(r)?n(`error.${r}`):n(e.other??"error.other",{message:xa(t)})}function xa(t){return t?.message??String(t)}function Qt(t){return t.callWS({type:`${me}/overview`})}function _i(t,n){return t.callWS({type:`${me}/service`,service_id:n})}function en(t){return t.language?{language:t.language}:{}}function wi(t,n,e){return t.callWS({type:`${me}/validate`,service_id:n,data:e,...en(t)})}function ki(t,n,e,r){return t.callWS({type:`${me}/save`,service_id:n,data:e,revision:r,...en(t)})}function Ci(t,n){return t.callWS({type:`${me}/costs`,year:n,...en(t)})}function tn(t,n,e,r){return t.callWS({type:`${me}/compare_bill`,service_id:n,contract_id:e,bill:r,...en(t)})}function Si(t,n){return t.connection.subscribeMessage(n,{type:`${me}/subscribe`})}function C(t,n){customElements.get(t)||customElements.define(t,n)}var $a="component.household_contracts.config_panel.";function Ti(t){return(n,e)=>(t?t($a+n,e):"")||n}function Ri(t,n){return!!n&&t!==n}function Ue(t,n,e){if(e===1){let r=n.lastIndexOf("."),i=`${n.slice(0,r)}_one${n.slice(r)}`,o=t(i,{count:e});if(o!==i)return o}return t(n,{count:e})}var Je="2000-01-01",Xe="2099-12-31";var er=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],_a=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Ii=new Set(["internet","mobile"]),nn=["indefinite","fixed","none"],rn=["days","weeks","months"],on=["full","restricted","energy_only","fixed_price"],sn=["energy_de","telecom_de","window","none"],Ai=["keep","switched","cancelled"],an=["increase","decrease","terms"],Ei=["unit_price","base_fee","metering","grid_reduction","other_fixed"],wa=["per_day","per_month","per_year"],Ze=[1,2,3,6,12];function Z(t){return _a.has(t)}function Mi(t,n){return t==="gas"?n||"kWh":t==="electricity"||t==="heat"?"kWh":null}function qe(t){return t==="unit_price"?["per_unit"]:wa}function Qe(t){return Z(t)?Ei:Ei.filter(n=>n!=="unit_price")}function tr(t){return t?.locale?.language||t?.language||"en"}function y(t,n){if(!t)return"–";let e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function _(t,n,e,r=2){if(t==null||t==="")return"–";let i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return String(t);let o={minimumFractionDigits:Math.min(2,r),maximumFractionDigits:r};n&&(o.style="currency",o.currency=n);try{return new Intl.NumberFormat(e,o).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(i)}}function xt(t){return new Intl.NumberFormat(t).formatToParts(1.5).find(n=>n.type==="decimal")?.value??"."}function Di(t,n,e){return _(t,n,e,0).replace(/[.,]00(?=\D*$)/,"")}function ln(t,n){return[t,n].filter(Boolean).join(" ")||"–"}function H(t,n){if(t==null||t==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!e)return t;let r=new Intl.NumberFormat(n).formatToParts(1234.5),i=r.find(a=>a.type==="group")?.value??",",o=r.find(a=>a.type==="decimal")?.value??".",s=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${s}${e[3]?o+e[3]:""}`}function $t(t,n="short"){let e=new Intl.DateTimeFormat(t,{month:n,timeZone:"UTC"});return Array.from({length:12},(r,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function Se(t,n){return t===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(t/100)}function Te(t,n,e){if(t===null)return"–";let r=_(Math.abs(t),n,e);return Math.abs(t)<.005?r:`${t>0?"+":"−"}${r}`}function he(t,n,e){if(t===null)return"–";let r=Math.abs(t)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(t);return n?`${i} ${n}`:i}function Fi(t,n){if(!n.dirty||!t||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(t,n.origin)}catch{return!1}return e.origin!==n.origin?!1:Pi(e.pathname)!==Pi(n.currentPath)}function Li(t,n,e){return t&&n!==null&&n!==e}function Pi(t){return t.length>1&&t.endsWith("/")?t.slice(0,-1):t}var dn=`(max-width: ${599.98}px)`;function cn(){return typeof matchMedia=="function"&&matchMedia(dn).matches}var V=class{constructor(n){this.narrow=cn();this.query=null;this.onChange=()=>{let n=cn();n!==this.narrow&&(this.narrow=n,this.host.requestUpdate())};this.host=n,n.addController(this)}hostConnected(){typeof matchMedia=="function"&&(this.query=matchMedia(dn),this.query.addEventListener("change",this.onChange),window.addEventListener("resize",this.onChange),this.onChange())}hostDisconnected(){this.query?.removeEventListener("change",this.onChange),window.removeEventListener("resize",this.onChange),this.query=null}};var T=$`
  :host {
    --hc-touch-min: ${40}px;
    --hc-radius: var(--ha-card-border-radius, 12px);
    --hc-field-radius: var(--ha-border-radius-sm, 4px);
    --hc-font-s: var(--ha-font-size-s, 12px);
    --hc-font-m: var(--ha-font-size-m, 14px);
    --hc-font-l: var(--ha-font-size-l, 16px);
    --hc-font-xl: var(--ha-font-size-xl, 20px);
    --hc-space: var(--ha-space-2, 8px);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
    font-size: var(--hc-font-m);
  }
  @media ${zt(dn)} {
    :host {
      --hc-touch-min: ${44}px;
    }
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  h1,
  h2,
  h3 {
    font-weight: 500;
    margin: 0;
  }
  h2 {
    font-size: var(--ha-font-size-l, 18px);
  }
  h3 {
    font-size: var(--hc-font-m);
  }
  a {
    color: var(--primary-color);
  }
  .muted {
    color: var(--secondary-text-color);
  }
  /* A collapsible: no native marker, a chevron at the end that turns while open (CFG-27). */
  details > summary {
    list-style: none;
    cursor: pointer;
  }
  details > summary::-webkit-details-marker {
    display: none;
  }
  .chevron {
    color: var(--secondary-text-color);
    transition: transform 0.15s;
  }
  details[open] > summary > .chevron {
    transform: rotate(180deg);
  }
  @media (prefers-reduced-motion: reduce) {
    .chevron {
      transition: none;
    }
  }
  .error-text {
    color: var(--error-color);
  }
  .card {
    background: var(--ha-card-background, var(--card-background-color));
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color));
    border-radius: var(--hc-radius);
    box-shadow: var(--ha-card-box-shadow, none);
    padding: calc(2 * var(--hc-space));
  }
  button,
  .button {
    font: inherit;
    border-radius: var(--ha-button-border-radius, 18px);
    border: 1px solid var(--divider-color);
    background: transparent;
    color: var(--primary-color);
    padding: 6px 16px;
    min-height: var(--hc-touch-min);
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  button.primary {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-primary-color, var(--card-background-color));
  }
  button.danger {
    color: var(--error-color);
  }
  /* A destructive primary action, such as Delete or Discard (CFG-25). */
  button.primary.danger {
    background: var(--error-color);
    border-color: var(--error-color);
    color: var(--text-primary-color, var(--card-background-color));
  }
  /* A smaller text, never a smaller target (PAR-28). */
  button.small {
    padding: 2px 12px;
    font-size: var(--ha-font-size-s, 13px);
  }
  /* An icon button: a round hit area of at least 44 px (CFG-26). */
  button.icon {
    border: 0;
    border-radius: 50%;
    min-width: ${44}px;
    min-height: ${44}px;
    width: ${44}px;
    height: ${44}px;
    padding: 10px;
    color: inherit;
  }
  button.icon:hover {
    background: var(--secondary-background-color);
  }
  .svg-icon {
    width: 24px;
    height: 24px;
    fill: currentColor;
    flex: none;
  }
  button:disabled,
  button[aria-disabled="true"] {
    opacity: 0.5;
    cursor: default;
  }
  button:focus-visible,
  a:focus-visible,
  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible,
  summary:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  input,
  select,
  textarea {
    font: inherit;
    color: var(--primary-text-color);
    background: var(--input-fill-color, var(--card-background-color));
    border: 1px solid var(--input-outlined-idle-border-color, var(--divider-color));
    border-radius: var(--hc-field-radius);
    padding: 8px 12px;
    min-height: var(--hc-touch-min);
    width: 100%;
    color-scheme: light dark;
  }
  input:hover,
  select:hover {
    border-color: var(--input-outlined-hover-border-color, var(--secondary-text-color));
  }
  input[type="checkbox"],
  input[type="radio"] {
    width: auto;
    min-height: 0;
  }
  input[aria-invalid="true"],
  select[aria-invalid="true"] {
    border-color: var(--error-color);
  }
  .badge {
    display: inline-block;
    border-radius: 10px;
    padding: 1px 8px;
    font-size: var(--hc-font-s);
    border: 1px solid var(--divider-color);
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .badge.warning {
    border-color: var(--warning-color);
    color: var(--warning-color);
  }
  .badge.error {
    border-color: var(--error-color);
    color: var(--error-color);
  }
  .badge.success {
    border-color: var(--success-color);
    color: var(--success-color);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--hc-space);
    align-items: center;
  }
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  /* The buttons at the end of a dialog or form. */
  .buttons {
    display: flex;
    justify-content: flex-end;
    gap: var(--hc-space);
    padding-top: 12px;
  }
  .flush {
    margin: 0;
  }
  /* A result that no longer matches the input while a new one is computed. */
  .outdated {
    opacity: 0.55;
  }
  /* A short explanation under a section, smaller than the text. */
  .fine-print {
    margin: 0;
    font-size: var(--ha-font-size-s, 13px);
  }
  /* What a form says above its footer: stale notice, findings elsewhere, deadline effect (CFG-12). */
  .form-notes {
    display: grid;
    gap: 8px;
    margin-top: 12px;
  }
  .form-notes .banner {
    margin: 0;
    padding: 8px 12px;
    border-radius: var(--hc-radius, 8px);
    background: var(--hc-warning-bg, rgba(255, 152, 0, 0.12));
  }
  .form-notes .effects ul {
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--hc-font-s);
  }
  .form-notes .effects:empty {
    display: none;
  }
  [hidden] {
    display: none !important;
  }
`;function W(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function v(t){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):null}function wt(t){return v(t)??0}function E(t){return typeof t=="string"&&t!==""?t:null}function Oi(t){let n=E(t);return n&&n.startsWith("/")&&!n.startsWith("//")&&!n.startsWith("/\\")?n:null}function Ni(t,n=4){if(!(t>0))return 1;let e=t/n,r=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(o=>o*r>=e)??10)*r}function Bi(t){let n="",e=!1;for(let r of t){if(!r){e=!1;continue}n+=`${e?"L":"M"}${r.x} ${r.y}`,e=!0}return n}var Ui=["energy_water","telecommunication","insurance","other"],or="electricity_feed_in",sr={contract:0,price:0,meter:0};function ar(t){return Z(t)?"energy_water":Ii.has(t)?"telecommunication":t==="insurance"?"insurance":"other"}function I(t,n,e=1){return t===null&&n===null?null:(t??0)+e*(n??0)}function Ra(t){return{contract:wt(t.days_without_contract),price:wt(t.days_without_price),meter:wt(t.days_without_meter)}}function qi(t){return t.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),sr)}function Hi(t){return t.contract+t.price+t.meter>0}function Ct(t,n,e=sr){if(!t)return null;let r=v(t.fixed),i=v(t.credits),o=v(t.consumption_costs),s=v(t.bonuses),a=v(t.total)??I(I(r,i,-1),o),l=v(t.total_after_bonuses)??(a===null?null:a+(n?1:-1)*(s??0));return{fixed:r,credits:i,consumptionCosts:o,bonuses:s,total:a,totalAfterBonuses:l,consumption:v(t.consumption),complete:typeof t.complete=="boolean"?t.complete:!Hi(e),missing:e}}function Vi(t,n,e,r,i){let o=v(e)??I(t.total,v(n?.total)),s=o===null||t.total===null?0:o-t.total;return{fixed:I(t.fixed,v(n?.fixed)),credits:I(t.credits,v(n?.credits)),consumptionCosts:I(t.consumptionCosts,v(n?.consumption_costs)),bonuses:t.bonuses,total:o,totalAfterBonuses:v(r)??I(t.totalAfterBonuses,s),consumption:I(t.consumption,v(n?.consumption)),complete:i,missing:t.missing}}var St={fixed:null,credits:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:sr};function kt(t,n=[]){if(t.every(r=>r===null))return null;let e=St;return t.forEach((r,i)=>{let o=r??{...St,complete:!1},s=n[i]??1;e={fixed:I(e.fixed,o.fixed,s),credits:I(e.credits,o.credits,s),consumptionCosts:I(e.consumptionCosts,o.consumptionCosts,s),bonuses:I(e.bonuses,o.bonuses),total:I(e.total,o.total,s),totalAfterBonuses:I(e.totalAfterBonuses,o.totalAfterBonuses,s),consumption:I(e.consumption,o.consumption,s),complete:e.complete&&o.complete,missing:qi([e.missing,o.missing])}}),e}function rr(t,n=[]){return{expectedBonuses:t.reduce((e,r)=>e+r.expectedBonuses,0),year:kt(t.map(e=>e.year),n)??St,soFar:kt(t.map(e=>e.soFar),n),previous:kt(t.map(e=>e.previous),n),previousSoFar:kt(t.map(e=>e.previousSoFar),n)}}function un(t){return typeof t=="number"?t:Number(String(t).slice(5,7))}function lr(t,n){let e=t.kind==="mixed"||t.kind==="projected"?t.kind:"actual",r=Ra(t),i={...Ct(t,n,r)??St,complete:!Hi(r)},o=typeof t.complete=="boolean"?t.complete:i.complete,s=t.projected??null;return{month:un(t.month),kind:e,actual:i,figures:Vi(i,s,t.expected_total,t.expected_total_after_bonuses,o),consumption:I(i.consumption,v(s?.consumption)),projection:s?.projection??null,previous:Ct(t.previous,n)}}function Ea(t,n){let e=t.income??t.category===or,r=(t.months??[]).map(d=>lr(d,e)).sort((d,p)=>d.month-p.month),i=qi(r.map(d=>d.actual.missing)),o=t.total??null,s=Ct(o,e,i)??kt(r.map(d=>d.actual))??St,a=n?Vi(s,o?.projected,o?.expected_total,o?.expected_total_after_bonuses,s.complete):s,l=n?{...s,complete:r.every(d=>d.kind==="projected"||d.actual.complete)}:null,u=(t.bonuses_expected??[]).reduce((d,p)=>d+wt(p.amount),0);return{id:t.service_id,name:t.name,category:t.category,group:e?"income":t.group??ar(t.category),unit:t.unit??null,meter:t.meter??r.some(d=>d.consumption!==null),income:e,year:a,expectedBonuses:n?v(o?.bonuses_expected)??u:0,soFar:l,previous:Ct(o?.previous,e),previousSoFar:n?Ct(o?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:v(t.average_unit_price),incompleteMonths:v(t.incomplete_months)??v(o?.incomplete_months)??r.filter(d=>!d.figures.complete).length,months:r}}function Wi(t){let n=!!t.current,e=(t.services??[]).map(h=>Ea(h,n)),r=(h,f)=>h.name.localeCompare(f.name),i=(h,f)=>({key:h,rows:f.sort(r),...rr(f)}),o=h=>{let f=Ui.indexOf(h);return f<0?Ui.length:f},s=new Map;for(let h of e.filter(f=>!f.income))s.set(h.group,[...s.get(h.group)??[],h]);let a=[...s.entries()].sort(([h],[f])=>o(h)-o(f)).map(([h,f])=>i(h,f)),l=e.filter(h=>h.income),u=l.length?i("income",l):null,d=rr(a),p=u?rr([d,u],[1,-1]):d;return{year:t.year,today:t.today,currency:t.currency??void 0,current:n,firstYear:Math.min(v(t.first_year)??t.year,t.year),blocks:a,income:u,costs:d,net:p,services:e,errors:t.errors??[]}}function z(t,n){return t?n==="after"?t.totalAfterBonuses:t.total:null}function fe(t,n,e){let r=z(t,e),i=z(n,e);if(r===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let o=r-i;return{previous:i,delta:o,percent:Math.abs(i)<.005?null:o/Math.abs(i)*100,complete:!!(t?.complete&&n?.complete)}}function zi(t,n){let e=[];for(let r=n;r>=Math.min(t,n);r-=1)e.push(r);return e}function A(t,n,e=0,r=!1){if(!n||n.complete)return"";let i=[];return r&&i.push(t("costs.missing.projection")),n.missing.contract&&i.push(Ue(t,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(Ue(t,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(Ue(t,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(Ue(t,"costs.missing.months",e)),i.length||i.push(t("costs.missing.other")),`${t("costs.incomplete")}: ${i.join(", ")}`}function Ki(t,n){let e=n?t.services.filter(i=>i.id===n):t.services,r=[];for(let i=1;i<=12;i+=1){let o=0,s=0,a=0,l=null,u=null,d="actual",p=!0;for(let h of e){let f=h.months.find(g=>g.month===i);if(!f)continue;(f.kind==="projected"||f.kind==="mixed"&&d==="actual")&&(d=f.kind),p&&=f.figures.complete,h.income?a+=f.figures.total??0:(o+=(f.figures.fixed??0)-(f.figures.credits??0),s+=f.figures.consumptionCosts??0);let b=f.previous?.total;b!=null&&(h.income?u=(u??0)+b:l=(l??0)+b)}e.every(h=>h.income)&&u!==null&&(l=-u),r.push({month:i,fixed:o,consumption:s,income:a,previous:l,kind:d,complete:p})}return r}function ji(t,n=720,e=260){let r=64,i=12,o=24,s=n-r-8,a=e-i-o,l=Math.max(0,...t.map(k=>Math.max(k.fixed+k.consumption,k.previous??0))),u=Math.min(0,...t.map(k=>Math.min(-k.income,k.previous??0))),d=Ni(l-u||1),p=Math.max(d,Math.ceil(l/d-1e-9)*d),h=u<0?Math.max(Math.floor(u/d+1e-9)*d,u-d/4):0,f=a/(p-h),b=k=>i+(p-k)*f,g=[];for(let k=Math.ceil(h/d-1e-9)*d;k<=p+d/2;k+=d)g.push({value:U(k)||0,y:U(b(k))});let x=s/12,L=Math.max(4,x*.6),Ht=t.map((k,je)=>{let Hn=U(r+je*x+(x-L)/2),Ge=b(Math.max(0,k.fixed)),mt=b(Math.max(0,k.fixed)+Math.max(0,k.consumption));return{month:k.month,x:Hn,width:U(L),fixed:{y:U(Ge),height:U(b(0)-Ge)},consumption:{y:U(mt),height:U(Ge-mt)},income:{y:U(b(0)),height:U(b(-Math.max(0,k.income))-b(0))},hatched:k.kind!=="actual",mixed:k.kind==="mixed"}}),qn=t.map((k,je)=>k.previous===null?null:{x:U(r+je*x+x/2),y:U(b(k.previous))});return{width:n,height:e,left:r,top:i,plotWidth:s,plotHeight:a,zero:U(b(0)),ticks:g,bars:Ht,line:qn}}function U(t){return Math.round(t*100)/100}var Ia=320,Aa=280;var pn=class{constructor(n){this.measuredWidth=null;this.observer=null;this.observed=null;this.host=n,n.addController(this)}get width(){let n=this.measuredWidth??(cn()?Ia:720);return Math.max(Aa,n)}measured(n){let e=Math.round(n);!(e>0)||e===this.measuredWidth||(this.measuredWidth=e,this.host.requestUpdate())}hostUpdated(){let n=this.host.renderRoot.querySelector("figure.chart");n!==this.observed&&(this.observer?.disconnect(),this.observed=n,!(!n||typeof ResizeObserver!="function")&&(this.observer??=new ResizeObserver(e=>{let r=e[e.length-1];r&&this.measured(r.contentRect.width)}),this.observer.observe(n)))}hostDisconnected(){this.observer?.disconnect(),this.observer=null,this.observed=null}};function Gi(t){return t>=36?1:t>=24?2:3}var Yi=$`
  .chart .fixed {
    /* Not the theme's accent colour: many themes set it equal to the primary
       colour, and the two stacked parts of a bar would look the same (D-158). */
    fill: var(--hc-cost-fixed-color, color-mix(in srgb, var(--primary-color, #03a9f4) 40%, var(--card-background-color, #fff)));
  }
  .chart .consumption {
    fill: var(--hc-cost-consumption-color, var(--primary-color, #03a9f4));
  }
  .chart .income {
    fill: var(--hc-cost-income-color, var(--success-color, #43a047));
  }
  .chart .previous,
  .legend .previous {
    fill: none;
    stroke: var(--primary-text-color);
    stroke-width: 2;
    stroke-dasharray: 5 3;
  }
  .chart .previous-dot {
    fill: var(--primary-text-color);
  }
  .chart .incomplete,
  .legend .incomplete {
    fill: var(--warning-color, #ffa600);
  }
`;function cr(t,n,e,r,i){return n.height<=0?m:pe`<rect class=${r} x=${t} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":m}></rect>`}function mn(t,n=!1){return c`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${t} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":m}></rect>
  </svg>`}function Ma(){return pe`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function Ji(t){let{months:n,t:e,locale:r,currency:i}=t,o=ji(n,t.width),s=$t(r),a=$t(r,"long"),l=g=>_(g,i,r),u=g=>Di(g,i,r),d=n.some(g=>g.previous!==null),p=n.some(g=>g.kind!=="actual"),h=o.left+o.plotWidth,f=o.plotWidth/12,b=Gi(f);return c`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:t.title})}</figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      <defs>${Ma()}</defs>
      ${o.ticks.map(g=>pe`<line class=${g.value===0?"axis":"grid"} x1=${o.left} x2=${h} y1=${g.y} y2=${g.y}></line>
          <text x=${o.left-6} y=${g.y+4} text-anchor="end">${u(g.value)}</text>`)}
      ${o.bars.map((g,x)=>pe`<g>
          ${cr(g.x,g.fixed,g.width,"fixed",g.hatched)}
          ${cr(g.x,g.consumption,g.width,"consumption",g.hatched)}
          ${cr(g.x,g.income,g.width,"income",g.hatched)}
          ${n[x].complete?m:pe`<circle class="incomplete" cx=${g.x+g.width/2} cy=${Math.min(g.consumption.y,g.fixed.y,o.zero)-6} r="3"></circle>`}
          ${x%b===0?pe`<text x=${o.left+x*f+f/2} y=${o.height-6} text-anchor="middle">${s[x]}</text>`:m}
        </g>`)}
      ${d?pe`<path class="previous" d=${Bi(o.line)}></path>
          ${o.line.map(g=>g?pe`<circle class="previous-dot" cx=${g.x} cy=${g.y} r="2.5"></circle>`:m)}`:m}
    </svg>
    <ul class="legend">
      <li>${mn("fixed")}${e("costs.column.fixed")}</li>
      <li>${mn("consumption")}${e("costs.column.consumption_costs")}</li>
      ${t.hasIncome?c`<li>${mn("income")}${e("costs.income")}</li>`:m}
      ${p?c`<li>${mn("consumption",!0)}${e("costs.chart.projected")}</li>`:m}
      ${d?c`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${e("costs.column.previous")}
          </li>`:m}
      ${n.some(g=>!g.complete)?c`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle class="incomplete" cx="9" cy="6" r="3"></circle></svg>${e("costs.incomplete")}
          </li>`:m}
    </ul>
    <div class="visually-hidden">
    <table>
      <caption>${e("costs.chart.values",{name:t.title})}</caption>
      <thead>
        <tr>
          <th scope="col">${e("costs.column.month")}</th>
          <th scope="col">${e("costs.column.fixed")}</th>
          <th scope="col">${e("costs.column.consumption_costs")}</th>
          ${t.hasIncome?c`<th scope="col">${e("costs.income")}</th>`:m}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.map((g,x)=>c`<tr>
            <th scope="row">${a[x]}</th>
            <td>${l(g.fixed)}</td>
            <td>${l(g.consumption)}</td>
            ${t.hasIncome?c`<td>${l(g.income)}</td>`:m}
            <td>${l(g.previous)}</td>
            <td>${[e(`costs.kind.${g.kind}`),g.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var Xi=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","credits","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_credits","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function Zi(t){return`household-costs-${t}.csv`}function Qi(t,n){let e=xt(n),r=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return Da(a).replace(".",e);let l=String(a),u=/^[=+\-@\t\r]/.test(l)?`'${l}`:l;return/[",;\r\n]/.test(u)?`"${u.replace(/"/g,'""')}"`:u},o=[Xi.join(r)],s=[...t.services??[]].sort((a,l)=>a.name.localeCompare(l.name));for(let a of s){let l=a.income??a.category===or,u=[...a.months??[]].sort((d,p)=>un(d.month)-un(p.month));for(let d of u){let p=lr(d,l),h=d.projected??null,f=String(p.month).padStart(2,"0"),b={year:t.year,month:`${t.year}-${f}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??ar(a.category),kind:p.kind,complete:p.figures.complete?"yes":"no",days:v(d.days),days_without_contract:v(d.days_without_contract),days_without_price:v(d.days_without_price),days_without_meter:v(d.days_without_meter),fixed:p.actual.fixed,credits:p.actual.credits,consumption_costs:p.actual.consumptionCosts,consumption:p.actual.consumption,unit:a.unit??null,bonuses:p.actual.bonuses,total:p.actual.total,total_after_bonuses:p.actual.totalAfterBonuses,projected_fixed:v(h?.fixed),projected_credits:v(h?.credits),projected_consumption_costs:v(h?.consumption_costs),projected_consumption:v(h?.consumption),projection:h?.projection??null,expected_total:p.kind==="actual"?null:p.figures.total,expected_total_after_bonuses:p.kind==="actual"?null:p.figures.totalAfterBonuses,previous_total:p.previous?.total??null,previous_total_after_bonuses:p.previous?.totalAfterBonuses??null,currency:t.currency??null};o.push(Xi.map(g=>i(b[g])).join(r))}}return`${o.join(`\r
`)}\r
`}function Da(t){let n=t.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var Pa=/^(\d{4})-(\d{2})-(\d{2})$/;function Tt(t){if(typeof t!="string")return!1;let n=Pa.exec(t);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===t:!1}function dr(t){let[n,e,r]=t.split("-").map(Number);return new Date(Date.UTC(n,e-1,r))}function eo(t){return t.toISOString().slice(0,10)}function ge(t,n){let e=dr(t);return e.setUTCDate(e.getUTCDate()+n),eo(e)}function Rt(t,n){let[e,r,i]=t.split("-").map(Number),o=e*12+(r-1)+n,s=Math.floor(o/12),a=o-s*12,l=new Date(Date.UTC(s,a+1,0)).getUTCDate();return eo(new Date(Date.UTC(s,a,Math.min(i,l))))}function to(t,n){return Math.round((dr(n).getTime()-dr(t).getTime())/864e5)}function et(t=new Date){let n=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${n}-${e}-${r}`}var no=/^-?\d+(\.\d+)?$/;function M(t){if(!no.test(t))return null;let n=t.startsWith("-"),e=n?t.slice(1):t,[r,i=""]=e.split("."),o=BigInt(r+i);return{coef:n?-o:o,scale:i.length}}function K(t){let n=t.coef<0n,e=(n?-t.coef:t.coef).toString(),r=t.scale;for(;r>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),r-=1;r>0&&e==="0"&&(r=0),e=e.padStart(r+1,"0");let i=e.slice(0,e.length-r),o=e.slice(e.length-r);return(n&&e.replace(/0/g,"")!==""?"-":"")+(o?`${i}.${o}`:i)}function hn(t){let n=M(t);if(n===null)return 0;let e=K(n),r=e.indexOf(".");return r<0?0:e.length-r-1}function Q(t){return 10n**BigInt(t)}function ur(t,n,e){let r=t*Q(e),i=n;i<0n&&(r=-r,i=-i);let o=r<0n,s=o?-r:r,a=s/i,u=s%i*2n;return(u>i||u===i&&a%2n===1n)&&(a+=1n),{coef:o?-a:a,scale:e}}function ro(t,n){return t.scale<=n?t:ur(t.coef,Q(t.scale),n)}function io(t,n,e=6){let r=M(t),i=M(n);if(r===null||i===null)return null;let o=Q(2+i.scale)+i.coef,s=r.coef*o,a=Q(r.scale+i.scale+2);return K(ur(s,a,e))}function oo(t,n,e=10){let r=M(t),i=M(n);if(r===null||i===null)return null;let o=Q(2+i.scale)+i.coef;if(o===0n)return null;let s=r.coef*Q(2+i.scale),a=o*Q(r.scale);return K(ur(s,a,e))}function be(t){let n=t.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let r=n.replace(",","."),i=r.startsWith(".")?`0${r}`:r.replace(/^-\./,"-0.");if(!no.test(i))return null;let o=M(i);return o===null?null:K(o)}function fn(t,n){let e=M(t),r=M(n);if(e===null||r===null)return null;let i=Math.max(e.scale,r.scale),o=e.coef*Q(i-e.scale),s=r.coef*Q(i-r.scale);return o===s?0:o<s?-1:1}function ve(t,n=6){let e=M(t);return e===null?t:K(ro(e,n))}var pr=2;function so(t,n=pr){let e=M(t);if(e===null)return t;let r=e.scale>=n?ro(e,n):{coef:e.coef*Q(n-e.scale),scale:n},i=r.coef<0n,o=(i?-r.coef:r.coef).toString().padStart(n+1,"0"),s=o.slice(0,o.length-n),a=o.slice(o.length-n);return(i?"-":"")+(n>0?`${s}.${a}`:s)}var mr=new Set(["electricity","electricity_feed_in","gas","heat"]),ee=4;function nt(t){return t==="water"?"m³":mr.has(t)?"kWh":null}function te(t,n){return n==="unit_price"&&mr.has(t)}function Re(t){return t!=="unit_price"}function Ee(t){return so(t,pr)}function ye(t){let n=M(t);return n===null?null:n.scale>=2?K({coef:n.coef,scale:n.scale-2}):K({coef:n.coef*10n**BigInt(2-n.scale),scale:0})}function gn(t){let n=M(t);return n===null?null:K({coef:n.coef,scale:n.scale+2})}function ao(t,n,e){return new Intl.NumberFormat(n,{minimumFractionDigits:2,maximumFractionDigits:e}).format(t)}function bn(t,n,e,r){if(t===null)return"–";let i=nt(n);if(mr.has(n)){let s=ye(t);return s===null?"–":`${ao(Number(s),r,ee)} ct/${i}`}let o=_(t,e,r,4);return i?`${o}/${i}`:o}function hr(t,n,e,r){let i=n==="kWh"?ye(String(t)):null;return i===null?_(t,e,r,4):`${ao(Number(i),r,ee)} ct`}var lo=$`
  figure {
    margin: 0;
  }
  .chart svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  /* Charts are laid out at their real width, so this is the size shown (CFG-33). */
  .chart text {
    fill: var(--secondary-text-color);
    font-size: 12px;
  }
  .chart .grid {
    stroke: var(--divider-color);
    stroke-width: 1;
  }
  .chart .axis {
    stroke: var(--secondary-text-color);
    stroke-width: 1;
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin: 8px 0 0;
    padding: 0;
    list-style: none;
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .legend li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .legend svg {
    width: 18px;
    height: 12px;
  }
`;var rt=$`
  .page {
    display: grid;
    gap: 16px;
    padding: 16px;
    max-width: 1200px;
    margin: 0 auto;
  }
  .head {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
  }
  .section-head {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    justify-content: space-between;
  }
  .terms {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 8px 16px;
    margin: 0;
  }
  .terms dt {
    color: var(--secondary-text-color);
    font-size: 12px;
  }
  .terms dd {
    margin: 0;
  }
  /* A wide table or track that scrolls sideways on a narrow screen. */
  .scroll {
    overflow-x: auto;
  }
`;var it=$`
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th,
  td {
    text-align: start;
    padding: 6px 8px;
    border-bottom: 1px solid var(--divider-color);
    vertical-align: top;
  }
  th {
    color: var(--secondary-text-color);
    font-weight: 500;
    font-size: 13px;
  }
  td.num,
  th.num {
    text-align: end;
    font-variant-numeric: tabular-nums;
  }
  tr.inactive td {
    color: var(--secondary-text-color);
  }
  tr.has-findings td:first-child {
    box-shadow: inset 3px 0 0 var(--error-color);
  }
  td.actions-cell {
    width: 1%;
    padding-block: 0;
    vertical-align: middle;
    text-align: end;
  }
  .table-wrap {
    overflow-x: auto;
  }
  ul.cards {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .list-card {
    display: flex;
    align-items: center;
    gap: 4px;
    border: 1px solid var(--divider-color);
    border-radius: var(--hc-field-radius, 8px);
    padding-inline-end: 4px;
  }
  .list-card.has-findings {
    box-shadow: inset 3px 0 0 var(--error-color);
  }
  .card-main {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 2px;
    justify-items: start;
    padding: 8px 12px;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    min-height: var(--hc-touch-min, 44px);
  }
  button.card-main {
    border-radius: var(--hc-field-radius, 8px);
  }
  .card-primary {
    font-weight: 500;
    overflow-wrap: anywhere;
  }
  .card-secondary {
    color: var(--secondary-text-color);
    font-size: var(--hc-font-s, 12px);
    overflow-wrap: anywhere;
  }
  .list-card.inactive .card-primary {
    color: var(--secondary-text-color);
  }
`;var co=["fixed","consumption_costs","bonuses","total"],Fa=new Set(["unreadable","meter_unreadable","calculation_failed"]);function fr(t){return[t.year,t.soFar].some(n=>Math.abs(n?.credits??0)>.005)}function Et(t){return t?.credits===null||t?.credits===void 0?null:-t.credits}function gr(t,n,e){return t?n==="fixed"?t.fixed:n==="consumption_costs"?t.consumptionCosts:n==="bonuses"?t.bonuses:z(t,e):null}var br=class extends w{constructor(){super();this.request=0;this.viewport=new V(this);this.chartWidth=new pn(this);this.t=e=>e,this.locale="en",this.currentYear=Number(et().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[T,it,rt,lo,Yi,$`
      :host {
        display: block;
      }
      .page {
        grid-template-columns: minmax(0, 1fr);
      }
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: end;
      }
      .toolbar label {
        display: grid;
        gap: 4px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .toolbar select {
        width: auto;
        min-width: 120px;
      }
      .toolbar .spacer {
        flex: 1;
      }
      table {
        min-width: 720px;
      }
      td,
      th {
        white-space: nowrap;
      }
      td.name,
      th.name {
        white-space: normal;
        min-width: 160px;
      }
      tbody th[colspan] {
        padding-top: 16px;
        color: var(--primary-text-color);
        font-size: 14px;
      }
      tr.subtotal td,
      tr.subtotal th {
        font-weight: 500;
      }
      tfoot td,
      tfoot th {
        font-weight: 500;
        border-bottom: 0;
        border-top: 2px solid var(--divider-color);
        color: var(--primary-text-color);
      }
      tfoot tr + tr td,
      tfoot tr + tr th {
        border-top: 0;
      }
      tr.selected td,
      tr.selected th {
        background: var(--secondary-background-color);
      }
      /* The credits sub-line belongs to the row above it (F-104). */
      tr.with-credits > * {
        border-bottom: 0;
      }
      tr.credits td,
      tr.credits th {
        padding-top: 0;
        font-size: 12px;
        font-weight: 400;
        color: var(--secondary-text-color);
      }
      tr.credits th.name {
        padding-inline-start: 16px;
      }
      button.link {
        border: 0;
        padding: 0;
        min-height: 0;
        border-radius: 0;
        text-align: start;
        color: var(--primary-color);
        font-weight: 500;
      }
      .line {
        display: block;
      }
      .sub {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      details.mark {
        display: inline;
      }
      details.mark > summary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 24px;
        min-height: 24px;
        vertical-align: middle;
        list-style: none;
        cursor: pointer;
        color: var(--warning-color);
        font-weight: 700;
        border-radius: 4px;
      }
      details.mark > summary::-webkit-details-marker {
        display: none;
      }
      details.mark > summary:focus-visible {
        outline: 2px solid var(--primary-color);
      }
      .mark-note {
        display: block;
        max-width: 240px;
        margin-inline-start: auto;
        white-space: normal;
        text-align: start;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .up {
        color: var(--error-color);
      }
      .down {
        color: var(--success-color);
      }
      h2 {
        margin-bottom: 8px;
      }
      .head {
        gap: 8px;
        align-items: baseline;
      }
      .error-heading {
        margin: 0 0 4px;
      }
      .cost-cards {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .cost-cards h3 {
        margin: 8px 0 0;
        font-size: 14px;
        font-weight: 500;
      }
      .cost-card {
        display: grid;
        gap: 4px;
        border: 1px solid var(--divider-color);
        border-radius: var(--hc-field-radius, 8px);
        padding: 8px 12px;
      }
      .cost-card.selected {
        background: var(--secondary-background-color);
      }
      .cost-card.total {
        border-width: 2px;
      }
      .cost-card .card-main {
        padding: 0;
        min-height: var(--hc-touch-min, 44px);
      }
      .figures {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 2px 12px;
        margin: 0;
      }
      .figures dt {
        color: var(--secondary-text-color);
      }
      .figures dd {
        margin: 0;
        text-align: end;
        font-variant-numeric: tabular-nums;
      }
      .notes {
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: var(--hc-font-s, 12px);
        color: var(--secondary-text-color);
      }
      .notes li::before {
        content: "! ";
        color: var(--warning-color);
        font-weight: 700;
      }
    `]}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let r=++this.request;this.loading=!0;try{let i=await Ci(this.ws,e);if(r!==this.request)return;this.result=i,this.view=Wi(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(o=>o.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(r!==this.request)return;this.error=i??new Error("unknown")}finally{r===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([Qi(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),r=URL.createObjectURL(e),i=document.createElement("a");i.href=r,i.download=Zi(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),0)}money(e){return _(e,this.view?.currency??this.currency,this.locale)}approx(e){return e===null?"–":`≈ ${this.money(e)}`}mark(e){return e?c`<details class="mark"><summary aria-label=${e}>!</summary><span class="mark-note">${e}</span></details>`:m}render(){let e=this.t,r=this.view,i=zi(r?.firstYear??this.year,Math.max(this.currentYear,this.year));return c`<div class="page">
      <div class="toolbar">
        <label>
          ${e("costs.year")}
          <select @change=${this.selectYear} .value=${String(this.year)}>
            ${i.map(o=>c`<option value=${o} ?selected=${o===this.year}>${o}</option>`)}
          </select>
        </label>
        <label>
          ${e("costs.basis")}
          <select @change=${o=>this.basis=o.target.value}>
            <option value="before" ?selected=${this.basis==="before"}>${e("costs.basis_before")}</option>
            <option value="after" ?selected=${this.basis==="after"}>${e("costs.basis_after")}</option>
          </select>
        </label>
        <span class="spacer"></span>
        <button @click=${this.download} ?disabled=${!this.result||this.loading||!!this.error}>${e("costs.download")}</button>
      </div>
      ${this.loading?c`<p class="muted flush" role="status">${e("common.loading")}</p>`:m}
      ${this.error?c`<div class="card error-text" role="alert">${B(this.error,e)}</div>`:m}
      ${r&&!this.error?this.renderYear(r):m}
    </div>`}renderYear(e){let r=this.t;if(!e.services.length&&!e.errors.length)return c`<p>${r("costs.no_services")}</p>`;let i=e.services.find(o=>o.id===this.selected)??null;return c`
      ${e.errors.length?c`<div class="card" role="alert">
            <p class="error-heading">${r("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(o=>{let s=Fa.has(o.code)?o.code:"other";return c`<li>${r(`costs.error.${s}`,{name:o.name})}</li>`})}
            </ul>
          </div>`:m}
      ${e.current?c`<p class="muted flush">
            ${r("costs.current_note",{date:y(e.today,this.locale)})}
          </p>`:m}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${r("costs.table_title",{year:e.year})}</h2>
        ${this.viewport.narrow?this.renderCards(e):c`<div class="scroll">${this.renderTable(e)}</div>`}
      </section>
      ${i?this.renderMonths(e,i):m}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?r("costs.chart.service",{name:i.name}):r("costs.chart.household")}</h2>
          ${i?c`<button class="small" @click=${()=>this.selected=null}>${r("costs.chart.show_household")}</button>`:m}
        </div>
        ${Ji({months:Ki(e,i?.id??null),t:r,locale:this.locale,currency:e.currency,title:i?.name??r("costs.household"),hasIncome:i?i.income:!!e.income,width:this.chartWidth.width})}
      </section>
    `}renderTable(e){let r=this.t,i=e.current;return c`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${r("costs.column.service")}</th>
          ${co.map(o=>c`<th class="num" scope="col">
              ${r(`costs.column.${o}`)}
              ${o==="total"&&i?c`<span class="sub">${r("costs.so_far")} / ${r("costs.expected_year_end")}</span>`:m}
            </th>`)}
          <th class="num" scope="col">${r("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${r("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(o=>this.renderBlock(e,o,r(`costs.group.${o.key}`),r("costs.subtotal",{name:r(`costs.group.${o.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,r("costs.income"),r("costs.income_total"),!0):m}
      <tfoot>
        ${e.income?this.renderTotalRow(e,r("costs.household_costs"),e.costs,""):m}
        ${e.income?this.renderTotalRow(e,r("costs.income"),e.income,"",!0):m}
        ${this.renderTotalRow(e,e.income?r("costs.household_net"):r("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,r,i,o,s=!1){return c`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${r.rows.map(a=>this.renderServiceRow(e,a))}
      ${r.rows.length>1?this.renderTotalRow(e,o,r,"subtotal",s):m}
    </tbody>`}renderCreditsRow(e,r,i){if(!fr(r))return m;let o=this.t,s=e.current?c`<span class="line">${this.money(Et(r.soFar))}</span>
          <span class="line expected">${o("costs.expected_amount",{amount:this.approx(Et(r.year))})}</span>`:this.money(Et(r.year));return c`<tr class="credits ${i}">
      <th class="name" scope="row">${o("costs.credits")}</th>
      <td class="num">${s}</td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
    </tr>`}renderServiceRow(e,r){let i=this.t,o=this.selected===r.id,s=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice,l=fr(r);return c`<tr class="${o?"selected":""} ${l?"with-credits":""}">
      <th class="name" scope="row">
        <button class="link" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
          ${r.name}
        </button>
        ${r.meter&&s!==null?c`<span class="sub">
              ${he(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?c` · ${i("costs.average_price",{price:hr(a,r.unit,e.currency,this.locale),unit:r.unit??""})}`:m}
            </span>`:m}
        ${r.incompleteMonths?c`<span class="sub">${Ue(i,"costs.months.incomplete",r.incompleteMonths)}</span>`:m}
      </th>
      ${this.renderFigures(e,r,r.incompleteMonths,r.income)}
    </tr>
    ${l?this.renderCreditsRow(e,r,o?"selected":""):m}`}renderTotalRow(e,r,i,o,s=!1){let a=fr(i);return c`<tr class="${o} ${a?"with-credits":""}">
        <th class="name" scope="row">${r}</th>
        ${this.renderFigures(e,i,0,s)}
      </tr>
      ${a?this.renderCreditsRow(e,i,o):m}`}renderFigures(e,r,i,o){let s=this.t,a=this.basis,l=co.map(p=>{let h=p==="total"?this.mark(A(s,e.current?r.soFar:r.year,i)):m;if(!e.current)return c`<td class="num">${this.money(gr(r.year,p,a))}${h}</td>`;let f=p==="total"?this.mark(A(s,r.year,i)):m,b=p==="bonuses"?r.expectedBonuses||null:gr(r.year,p,a),g=b===null?p==="bonuses"?m:c`<span class="line sub expected">–</span>`:c`<span class="line sub expected"
              >${s(p==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:p==="bonuses"?this.money(b):this.approx(b)})}${f}</span
            >`;return c`<td class="num">
        <span class="line">${this.money(gr(r.soFar,p,a))}${h}</span>
        ${g}
      </td>`});if(!e.current){let p=fe(r.year,r.previous,a);return c`${l}
        <td class="num">${this.money(p.previous)}${this.mark(A(s,r.previous))}</td>
        <td class="num">${this.renderDelta(p,o)}</td>`}let u=fe(r.soFar,r.previousSoFar,a),d=fe(r.year,r.previous,a);return c`${l}
      <td class="num">
        <span class="line">${this.money(u.previous)}${this.mark(A(s,r.previousSoFar))}</span>
        <span class="line sub">${s("costs.whole_year",{amount:this.money(d.previous)})}${this.mark(A(s,r.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(u,o)}</span>
        <span class="line sub expected">≈ ${this.renderDelta(d,o)}</span>
      </td>`}renderDelta(e,r=!1,i=!0){let o=this.t;if(e.delta===null)return c`–`;let s=r?-e.delta:e.delta,a=s>.005?"up":s<-.005?"down":"",l=Se(e.percent,this.locale);return c`<span class=${a}>${Te(e.delta,this.view?.currency,this.locale)}${l?` (${l})`:""}</span>${e.complete||!i?m:this.mark(o("costs.comparison_incomplete"))}`}renderCards(e){let r=this.t,i=(o,s,a,l=!1)=>c`
      <li><h3>${s}</h3></li>
      ${o.rows.map(u=>this.renderServiceCard(e,u))}
      ${o.rows.length>1?this.renderTotalCard(e,a,o,l):m}`;return c`<ul class="cost-cards">
      ${e.blocks.map(o=>i(o,r(`costs.group.${o.key}`),r("costs.subtotal",{name:r(`costs.group.${o.key}`)})))}
      ${e.income?i(e.income,r("costs.income"),r("costs.income_total"),!0):m}
      ${e.income?this.renderTotalCard(e,r("costs.household_costs"),e.costs,!1,"total"):m}
      ${e.income?this.renderTotalCard(e,r("costs.income"),e.income,!0,"total"):m}
      ${this.renderTotalCard(e,e.income?r("costs.household_net"):r("costs.household_total"),e.net,!1,"total")}
    </ul>`}renderServiceCard(e,r){let i=this.t,o=this.selected===r.id,s=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice,l=r.meter&&s!==null?`${he(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}${a!==null?` · ${i("costs.average_price",{price:hr(a,r.unit,e.currency,this.locale),unit:r.unit??""})}`:""}`:"";return c`<li class="cost-card ${o?"selected":""}">
      <button type="button" class="card-main" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
        <span class="card-primary">${r.name}</span>
        ${l?c`<span class="card-secondary">${l}</span>`:m}
      </button>
      ${this.renderCardFigures(e,r,r.incompleteMonths,r.income)}
    </li>`}renderTotalCard(e,r,i,o,s=""){return c`<li class="cost-card ${s}">
      <span class="card-primary">${r}</span>
      ${this.renderCardFigures(e,i,0,o)}
    </li>`}renderCardFigures(e,r,i,o){let s=this.t,a=this.basis,l=new Set,u=b=>b&&l.add(b),d=(b,g)=>c`<dt>${b}</dt><dd>${g}</dd>`,p=`${s("costs.column.previous")} (${e.year-1})`,h;if(e.current){let b=fe(r.soFar,r.previousSoFar,a),g=fe(r.year,r.previous,a);u(A(s,r.soFar,i)),u(A(s,r.year,i)),u(A(s,r.previousSoFar)),u(A(s,r.previous)),(!b.complete&&b.delta!==null||!g.complete&&g.delta!==null)&&u(s("costs.comparison_incomplete"));let x=z(r.year,a);h=c`${d(`${s("costs.column.total")} ${s("costs.so_far")}`,this.money(z(r.soFar,a)))}
        ${d(s("costs.expected_year_end"),c`<span class="expected">${this.approx(x)}</span>`)}
        ${d(p,c`${this.money(b.previous)}<span class="sub">${s("costs.whole_year",{amount:this.money(g.previous)})}</span>`)}
        ${d(s("costs.column.difference"),c`${this.renderDelta(b,o,!1)}<span class="sub expected">≈ ${this.renderDelta(g,o,!1)}</span>`)}`}else{let b=fe(r.year,r.previous,a);u(A(s,r.year,i)),u(A(s,r.previous)),!b.complete&&b.delta!==null&&u(s("costs.comparison_incomplete")),h=c`${d(s("costs.column.total"),this.money(z(r.year,a)))}
        ${d(p,this.money(b.previous))}
        ${d(s("costs.column.difference"),this.renderDelta(b,o,!1))}`}let f=e.current?r.expectedBonuses:0;return c`<dl class="figures">${h}
        ${f?d(s("costs.column.bonuses"),s("costs.expected_bonuses",{amount:this.money(f)})):m}</dl>
      ${l.size?c`<ul class="notes">${[...l].map(b=>c`<li>${b}</li>`)}</ul>`:m}`}renderMonthCard(e,r,i){let o=this.t,s=this.basis,a=r.figures,l=r.kind!=="actual",u=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete,d=fe(a,r.previous,s),p=[A(o,a,0,u),A(o,r.previous),!d.complete&&d.delta!==null?o("costs.comparison_incomplete"):""].filter(Boolean),h=[`${o("costs.column.fixed")} ${this.money(a.fixed)}`,...Math.abs(a.credits??0)>.005?[`${o("costs.credits")} ${this.money(Et(a))}`]:[],`${o("costs.column.consumption_costs")} ${this.money(a.consumptionCosts)}`,...e.meter?[`${o("costs.column.consumption")} ${he(r.consumption,e.unit,this.locale)}`]:[],...a.bonuses?[`${o("costs.column.bonuses")} ${this.money(a.bonuses)}`]:[]];return c`<li class="cost-card">
      <span class="card-primary ${l?"expected":""}">${i}${l?` (${o(`costs.kind.${r.kind}`)})`:""} · ${l?this.approx(z(a,s)):this.money(z(a,s))}</span>
      <span class="card-secondary">${h.join(" · ")}</span>
      <dl class="figures">
        <dt>${o("costs.column.previous")}</dt><dd>${this.money(z(r.previous,s))}</dd>
        <dt>${o("costs.column.difference")}</dt><dd>${this.renderDelta(d,e.income,!1)}</dd>
      </dl>
      ${p.length?c`<ul class="notes">${p.map(f=>c`<li>${f}</li>`)}</ul>`:m}
    </li>`}renderMonths(e,r){let i=this.t,o=$t(this.locale,"long");return c`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${i("costs.months_title",{name:r.name,year:e.year})}</h2>
        <button class="small" @click=${()=>this.selected=null}>${i("costs.close_months")}</button>
      </div>
      ${this.viewport.narrow?c`<ul class="cost-cards">${r.months.map(s=>this.renderMonthCard(r,s,o[s.month-1]))}</ul>`:c`<div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="name" scope="col">${i("costs.column.month")}</th>
              <th class="num" scope="col">${i("costs.column.fixed")}</th>
              <th class="num" scope="col">${i("costs.column.consumption_costs")}</th>
              ${r.meter?c`<th class="num" scope="col">${i("costs.column.consumption")}</th>`:m}
              <th class="num" scope="col">${i("costs.column.bonuses")}</th>
              <th class="num" scope="col">${i("costs.column.total")}</th>
              <th class="num" scope="col">${i("costs.column.previous")} (${e.year-1})</th>
              <th class="num" scope="col">${i("costs.column.difference")}</th>
            </tr>
          </thead>
          <tbody>
            ${r.months.map(s=>this.renderMonth(r,s,o[s.month-1]))}
          </tbody>
        </table>
      </div>`}
    </section>`}renderMonth(e,r,i){let o=this.t,s=this.basis,a=r.figures,l=r.kind!=="actual",u=l?"num expected":"num",d=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete,p=h=>l?this.approx(h):this.money(h);return c`<tr>
      <th class="name" scope="row">
        ${i}
        ${l?c`<span class="sub expected">${o(`costs.kind.${r.kind}`)}</span>`:m}
      </th>
      <td class=${u}>
        ${p(a.fixed)}
        ${Math.abs(a.credits??0)>.005?c`<span class="sub">${o("costs.credits")} ${p(Et(a))}</span>`:m}
      </td>
      <td class=${u}>${p(a.consumptionCosts)}</td>
      ${e.meter?c`<td class=${u}>${l?"≈ ":""}${he(r.consumption,e.unit,this.locale)}</td>`:m}
      <td class=${u}>${p(a.bonuses)}</td>
      <td class=${u}>${p(z(a,s))}${this.mark(A(o,a,0,d))}</td>
      <td class="num">${this.money(z(r.previous,s))}${this.mark(A(o,r.previous))}</td>
      <td class="num">${this.renderDelta(fe(a,r.previous,s),e.income)}</td>
    </tr>`}};C("household-contracts-costs",br);var uo="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",po="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",mo="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",ho="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",fo="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",go="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",bo="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",ot="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";function D(t){return c`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${t}></path></svg>`}var La=560,Oa=860,vr=class extends w{constructor(){super();this.viewport=new V(this);this.heading="",this.open=!1,this.wide=!1,this.compact=!1,this.t=e=>e}static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0},compact:{type:Boolean,reflect:!0},t:{attribute:!1}}}static{this.styles=[T,$`
      dialog {
        background: var(--ha-dialog-surface-background, var(--card-background-color));
        color: var(--primary-text-color);
        border: 0;
        border-radius: var(--ha-dialog-border-radius, 24px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 0;
        width: min(${La}px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100vh - 32px);
        max-height: calc(100dvh - 32px);
        overflow: hidden;
      }
      /* Only the window is widened: ":host([wide]) dialog" would outrank
         "dialog.full" and leave a wide dialog short of the screen's edge. */
      :host([wide]) dialog.window {
        width: min(${Oa}px, calc(100vw - 32px));
      }
      dialog::backdrop {
        background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
      }
      .frame {
        display: flex;
        flex-direction: column;
        max-height: inherit;
      }
      header {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 8px 8px 8px 24px;
        border-bottom: 1px solid var(--divider-color);
        flex: none;
      }
      h2 {
        flex: 1;
        min-width: 0;
        font-size: var(--hc-font-xl);
        font-weight: 400;
        overflow-wrap: anywhere;
      }
      .body {
        flex: 1 1 auto;
        min-height: 0;
        overflow: auto;
        overscroll-behavior: contain;
        padding: 16px 24px;
      }
      footer {
        flex: none;
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: center;
        gap: var(--hc-space);
        padding: 12px 24px;
        border-top: 1px solid var(--divider-color);
      }
      /* Below PAR-27: the whole screen, inside the safe area, 16 px padding (CFG-25). */
      dialog.full {
        width: 100vw;
        height: 100vh;
        height: 100dvh;
        max-height: none;
        margin: 0;
        border-radius: 0;
      }
      dialog.full .frame {
        height: 100%;
        padding: env(safe-area-inset-top, 0) env(safe-area-inset-right, 0) env(safe-area-inset-bottom, 0)
          env(safe-area-inset-left, 0);
      }
      dialog.full header {
        padding: 4px 4px 4px 16px;
      }
      dialog.full .body,
      dialog.full footer {
        padding-inline: 16px;
      }
      /* On a phone both actions share one row, the primary one on the right,
         and a long label wraps instead of pushing the other button up (D-157). */
      dialog.full footer {
        flex-wrap: nowrap;
      }
      dialog.full footer ::slotted(button) {
        flex: 1 1 0;
        min-width: 0;
        white-space: normal;
      }
    `]}get fullScreen(){return this.viewport.narrow&&!this.compact}render(){return c`<dialog class=${this.fullScreen?"full":"window"} aria-labelledby="heading" @cancel=${this.onCancel}>
      <div class="frame">
        <header>
          <h2 id="heading">${this.heading}</h2>
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${D(mo)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>
    </dialog>`}updated(e){if(!e.has("open"))return;let r=this.renderRoot.querySelector("dialog");r&&(this.open&&!r.open&&r.showModal(),!this.open&&r.open&&r.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(e){e.preventDefault(),this.cancel()}cancel(){this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};C("household-contracts-dialog",vr);function It(t){return c`<household-contracts-dialog open compact .heading=${t.heading} .t=${t.t??(n=>n)} @hc-dialog-cancel=${t.onCancel}>
    ${t.body}
    <button slot="footer" type="button" @click=${t.onCancel}>${t.cancel}</button>
    <button slot="footer" type="button" class=${t.danger?"primary danger":"primary"} @click=${t.onConfirm}>${t.confirm}</button>
  </household-contracts-dialog>`}function Ie(t,n,e){return It({heading:t("discard_form.title"),body:c`<p class="flush">${t("discard_form.question")}</p>`,cancel:t("action.keep_editing"),confirm:t("discard_form.confirm"),danger:!0,t,onCancel:n,onConfirm:e})}var At=8,Na=0,yr=class extends w{constructor(){super();this.uid=`m${Na+=1}`;this.focusOnOpen="first";this.onOutside=e=>{e.composedPath().includes(this)||this.close(!1)};this.onViewport=()=>this.close(!1);this.items=[],this.label="",this.text="",this.open=!1}static{this.properties={items:{attribute:!1},label:{type:String},text:{type:String},open:{state:!0}}}static{this.styles=[T,$`
      :host {
        display: inline-block;
      }
      .trigger.primary {
        width: 100%;
      }
      .popup {
        position: fixed;
        inset: auto;
        margin: 0;
        z-index: 8;
        display: grid;
        min-width: 200px;
        max-width: min(320px, calc(100vw - ${2*At}px));
        padding: 4px 0;
        border: 1px solid var(--divider-color);
        border-radius: var(--ha-border-radius-sm, 4px);
        background: var(--card-background-color);
        color: var(--primary-text-color);
        box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgba(0, 0, 0, 0.24));
        overflow: auto;
      }
      [role="menuitem"] {
        display: grid;
        justify-items: start;
        gap: 2px;
        width: 100%;
        border: 0;
        border-radius: 0;
        padding: 8px 16px;
        color: var(--primary-text-color);
        text-align: start;
      }
      [role="menuitem"]:hover:not([aria-disabled="true"]),
      [role="menuitem"]:focus-visible {
        background: var(--secondary-background-color);
        outline: none;
      }
      [role="menuitem"].danger {
        color: var(--error-color);
      }
      [role="menuitem"][aria-disabled="true"] {
        opacity: 1;
      }
      [role="menuitem"][aria-disabled="true"] .item-label {
        color: var(--disabled-text-color, var(--secondary-text-color));
      }
      .reason {
        font-size: var(--hc-font-s, 12px);
        color: var(--secondary-text-color);
        white-space: normal;
      }
    `]}render(){let e=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;return c`<button
        type="button"
        class=${this.text?"primary trigger":"icon trigger"}
        aria-label=${this.text?m:this.label}
        aria-haspopup="menu"
        aria-expanded=${this.open?"true":"false"}
        aria-controls="${this.uid}-menu"
        @click=${this.toggle}
        @keydown=${this.onTriggerKey}
      >${this.text||D(ho)}</button>
      <div
        id="${this.uid}-menu"
        class="popup"
        role="menu"
        aria-label=${this.label}
        popover=${e?"manual":m}
        ?hidden=${!this.open}
        @keydown=${this.onMenuKey}
      >
        ${this.items.map((r,i)=>{let o=r.disabled&&r.reason?`${this.uid}-r${i}`:null;return c`<button
            type="button"
            role="menuitem"
            class=${r.danger?"danger":""}
            tabindex="-1"
            aria-disabled=${r.disabled?"true":"false"}
            aria-describedby=${o??m}
            @click=${()=>this.choose(r)}
          >
            <span class="item-label">${r.label}</span>
            ${o?c`<span class="reason" id=${o}>${r.reason}</span>`:m}
          </button>`})}
      </div>`}updated(e){if(!e.has("open"))return;let r=this.popup();if(r)if(this.open){r.showPopover&&!r.matches(":popover-open")&&r.showPopover(),this.place(r);let i=this.menuItems();(this.focusOnOpen==="last"?i[i.length-1]:i[0])?.focus(),window.addEventListener("pointerdown",this.onOutside,!0),window.addEventListener("resize",this.onViewport),window.addEventListener("scroll",this.onViewport,!0)}else r.hidePopover&&r.matches(":popover-open")&&r.hidePopover(),this.unlisten()}disconnectedCallback(){this.unlisten(),super.disconnectedCallback()}unlisten(){window.removeEventListener("pointerdown",this.onOutside,!0),window.removeEventListener("resize",this.onViewport),window.removeEventListener("scroll",this.onViewport,!0)}popup(){return this.renderRoot.querySelector(".popup")}trigger(){return this.renderRoot.querySelector(".trigger")}menuItems(){return[...this.renderRoot.querySelectorAll('[role="menuitem"]')]}place(e){let r=this.trigger()?.getBoundingClientRect();if(!r)return;let i=e.offsetWidth,o=e.offsetHeight,s=Math.max(At,Math.min(r.right-i,window.innerWidth-i-At)),a=r.bottom+4,l=a+o>window.innerHeight-At?Math.max(At,r.top-o-4):a;e.style.left=`${Math.round(s)}px`,e.style.top=`${Math.round(l)}px`}toggle(){this.open?this.close(!0):this.show("first")}show(e){this.focusOnOpen=e,this.open=!0}close(e){this.open&&(this.open=!1,e&&this.trigger()?.focus())}choose(e){e.disabled||(this.close(!0),e.run())}onTriggerKey(e){(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.show(e.key==="ArrowUp"?"last":"first"))}onMenuKey(e){let r=this.menuItems(),i=r.indexOf(this.renderRoot.querySelector('[role="menuitem"]:focus')),o=-1;switch(e.key){case"ArrowDown":o=(i+1)%r.length;break;case"ArrowUp":o=(i-1+r.length)%r.length;break;case"Home":o=0;break;case"End":o=r.length-1;break;case"Escape":e.preventDefault(),e.stopPropagation(),this.close(!0);return;case"Tab":this.close(!1);return;default:return}e.preventDefault(),r[o]?.focus()}};C("household-contracts-menu",yr);function vo(t){if(t==null||t==="")return"";let n=typeof t=="number"?t:Number(t);return Number.isFinite(n)?n<0?"back_payment":"refund":""}function Mt(t,n){return t===""?null:n==="electricity_feed_in"?t==="refund"?"further_payment":"repayment":t}function xr(t,n,e,r,i,o){let s=Mt(vo(t),n);if(s===null)return"–";let a=Math.abs(Number(t)),l=_(a,r,i,o);return a<.005?l:e("billing.balance.directed",{amount:l,direction:e(`billing.direction.${s}`)})}function vn(t){let n=W(t),e=n?v(n.balance):null;if(!n||e===null)return null;let r=n.warning==="shortfall"||n.warning==="surplus"?n.warning:null;return{balance:e,low:v(n.balance_low),high:v(n.balance_high),advances:v(n.advances),threshold:v(n.warning_threshold),drift:v(n.consumption_drift),warning:r,projection:E(n.projection),assumedPrices:n.assumed_prices===!0,periodStart:E(n.period_start),periodEnd:E(n.period_end)}}function Dt(t){let n=W(t),e=n?v(n.amount):null;return!n||e===null?null:{amount:e,basis:typeof n.basis=="string"?n.basis:"unavailable",consumptionPerYear:v(n.consumption_per_year),unit:typeof n.unit=="string"&&n.unit!==""?n.unit:null,incomplete:n.incomplete===!0,income:n.income===!0}}function yn(t,n){return t.basis==="fixed_only"&&Z(n)}function xo(t){return t.kind==="unreadable"||t.kind==="gaps"||t.kind==="issues"||t.kind==="warning"}function $o(t){if(t.readable===!1)return{kind:"unreadable"};if(!t.contract)return{kind:"no_contract"};let n=t.gaps?.length??0;if(n>0)return{kind:"gaps",count:n};let e=(t.issues??[]).filter(i=>i!=="period_gap"&&i!=="contract_gap").length;if(e>0)return{kind:"issues",count:e};let r=vn(t.balance);return r?.warning?{kind:"warning",direction:r.warning,amount:Math.abs(r.balance)}:t.next_deadline&&t.next_deadline.date?{kind:"deadline",deadline:t.next_deadline}:{kind:"none"}}function yo(t){let n=er.indexOf(t);return n<0?er.length:n}function _o(t){let n=[...t].sort((o,s)=>yo(o.category)-yo(s.category)||o.name.localeCompare(s.name)),e=new Map;for(let o of n)e.set(o.category,(e.get(o.category)??0)+1);let r=[],i=null;for(let o of n)o.category!==i&&(e.get(o.category)??0)>=2&&r.push({type:"heading",category:o.category}),i=o.category,r.push({type:"service",service:o});return r}function wo(t){let n=0,e=0;for(let r of t){let i=Dt(r.monthly_cost);i&&(e+=1,n+=i.income?-i.amount:i.amount)}return e<2?null:{amount:n,without:t.length-e}}var ko="/config/integrations/integration/household_contracts",Ba=1040,$r=class extends w{constructor(){super();this.loading=!1;this.viewport=new V(this);this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[T,rt,$`
      :host {
        display: block;
      }
      .page {
        max-width: ${Ba}px;
        gap: 12px;
      }
      .head {
        justify-content: flex-end;
      }
      .list {
        padding: 0;
        overflow: hidden;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li + li {
        border-top: 1px solid var(--divider-color);
      }
      .heading {
        padding: 12px 16px 4px;
        font-size: var(--hc-font-s, 12px);
        font-weight: 500;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      a.row {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 2fr) 24px;
        gap: 4px 16px;
        align-items: center;
        min-height: 56px;
        max-height: 72px;
        padding: 8px 16px;
        color: inherit;
        text-decoration: none;
        box-sizing: border-box;
      }
      a.row:hover {
        background: var(--secondary-background-color);
      }
      .name {
        display: grid;
        min-width: 0;
      }
      .name strong {
        font-weight: 500;
      }
      .secondary,
      .none {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 13px);
      }
      .name > *,
      .next-text,
      .next-part {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .cost {
        text-align: end;
        white-space: nowrap;
      }
      .cost .secondary {
        display: block;
      }
      .next {
        display: flex;
        gap: 6px;
        align-items: center;
        min-width: 0;
      }
      /* A flex item keeps its text's width unless allowed to shrink; only
         then does the ellipsis show instead of a cut (T-CFG-25). */
      .next-text {
        min-width: 0;
      }
      /* A deadline wraps between date and kind when the cell is narrow, so
         the kind stays readable; each part ends in an ellipsis if needed. */
      .next-text.deadline {
        display: flex;
        flex-wrap: wrap;
        column-gap: 0.3em;
        white-space: normal;
      }
      .next-part {
        max-width: 100%;
      }
      .next.problem {
        color: var(--warning-color);
      }
      .next.unreadable {
        color: var(--error-color);
      }
      .next .svg-icon {
        width: 18px;
        height: 18px;
      }
      .chevron {
        color: var(--secondary-text-color);
      }
      .total {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 2fr) 24px;
        gap: 4px 16px;
        padding: 12px 16px;
        font-weight: 500;
        border-top: 1px solid var(--divider-color);
      }
      .total .amount {
        text-align: end;
        white-space: nowrap;
      }
      /* Below PAR-27: a card of three lines per service, the total last (CFG-09). */
      .narrow .list {
        background: none;
        border: 0;
        box-shadow: none;
        overflow: visible;
      }
      .narrow li + li {
        border-top: 0;
      }
      .narrow ul {
        display: grid;
        gap: 8px;
      }
      .narrow a.row,
      .narrow .total {
        grid-template-columns: minmax(0, 1fr) auto;
        max-height: none;
        border: 1px solid var(--divider-color);
        border-radius: var(--hc-radius, 12px);
        background: var(--ha-card-background, var(--card-background-color));
      }
      .narrow .total {
        margin-top: 8px;
      }
      .narrow .name {
        display: contents;
      }
      .narrow .name strong {
        grid-row: 1;
        grid-column: 1;
      }
      .narrow .cost {
        grid-row: 1;
        grid-column: 2;
      }
      .narrow .name .secondary {
        grid-row: 2;
        grid-column: 1 / -1;
      }
      .narrow .next {
        grid-row: 3;
        grid-column: 1 / -1;
      }
      .narrow .chevron {
        display: none;
      }
    `]}connectedCallback(){super.connectedCallback(),this.ws&&!this.result&&this.load()}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Qt(this.ws),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}get shownCurrency(){return this.result?.currency??this.currency}perMonth(e){return _(e,this.shownCurrency,this.locale,0)}render(){let e=this.t;if(this.error)return c`<div class="page"><div class="card error-text" role="alert">${B(this.error,e)}</div></div>`;if(!this.result)return c`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.result.services??[],i=wo(r);return c`<div class="page ${this.viewport.narrow?"narrow":""}">
      <div class="head">
        <a class="button small" href=${Ua(this.result.entry_id)}>${e("overview.add")}</a>
      </div>
      ${r.length===0?c`<p>${e("overview.no_services")}</p>`:c`<div class="card list">
            <ul>
              ${_o(r).map(o=>o.type==="heading"?c`<li class="heading" id="cat-${o.category}">${e(`category.${o.category}`)}</li>`:c`<li>${this.renderRow(o.service)}</li>`)}
            </ul>
            ${i?this.renderTotal(i.amount,i.without):m}
          </div>`}
    </div>`}costText(e){let r=this.t,i=Dt(e.monthly_cost);if(!i)return{main:"–",note:null};let o=this.perMonth(i.amount);return{main:r(i.income?"overview.cost_income":"overview.cost",{amount:o}),note:yn(i,e.category)?r("overview.fixed_only"):null}}nextText(e){let r=this.t;switch(e.kind){case"unreadable":return r("overview.unreadable");case"no_contract":return r("overview.no_contract");case"gaps":return r("overview.gaps",{count:e.count});case"issues":return r("overview.issues",{count:e.count});case"warning":return r(`overview.warning.${e.direction}`,{amount:_(e.amount,this.shownCurrency,this.locale,0)});case"deadline":return`${y(e.deadline.date,this.locale)} ${r(`deadline_kind.${e.deadline.kind}`)}`;case"none":return"–"}}renderNext(e,r){return e.kind!=="deadline"?c`<span class="next-text">${r}</span>`:c`<span class="next-text deadline"
      ><span class="next-part">${y(e.deadline.date,this.locale)}</span>
      <span class="next-part">${this.t(`deadline_kind.${e.deadline.kind}`)}</span></span
    >`}renderRow(e){let r=this.t,i=e.contract,o=this.costText(e),s=$o(e),a=this.nextText(s),l=xo(s),u=o.note?`${o.main}, ${o.note}`:o.main;return c`<a
      class="row"
      href="${this.basePath}/${encodeURIComponent(e.service_id)}"
      aria-label=${r("overview.row_label",{name:e.name,cost:u,next:a})}
      data-next=${s.kind}
      @click=${d=>this.open(d,e)}
    >
      <span class="name">
        <strong>${e.name}</strong>
        <span class="secondary">${i?ln(i.supplier,i.tariff):"–"}</span>
      </span>
      <span class="cost">${o.main} ${o.note?c`<span class="secondary">${o.note}</span>`:m}</span>
      <span class="next ${l?"problem":s.kind==="none"?"none":""} ${s.kind==="unreadable"?"unreadable":""}"
        >${l?D(ot):m}${this.renderNext(s,a)}</span
      >
      <span class="chevron">${D(bo)}</span>
    </a>`}renderTotal(e,r){let i=this.t;return c`<div class="total" role="status">
      <span>${i("overview.total")}</span>
      <span class="amount">${i("overview.cost",{amount:this.perMonth(e)})}</span>
      <span class="secondary">${r===0?"":i(r===1?"overview.without_one":"overview.without",{count:r})}</span>
    </div>`}open(e,r){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(r.service_id)}`},bubbles:!0,composed:!0})))}};function Ua(t){return t?`${ko}#config_entry=${encodeURIComponent(t)}`:ko}C("household-contracts-overview",$r);function qa(t){return t.first_term_end?t.first_term_end:t.minimum_term&&t.start?ge(Rt(t.start,t.minimum_term),-1):null}function He(t){return t.end?t.end:t.renewal==="none"?qa(t):null}function Co(t,n){let e=He(t);return!e||!n.valid_from?!1:(n.in_arrears?Rt(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}function O(t,n){if(!n)return null;let e=null;for(let r of t)r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e?e.rate:null}function q(t,n){let e=t.taxed!==!1;if(t.includes_tax&&t.gross!==void 0)return e?{net:n===null?null:oo(t.gross,n),gross:t.gross}:{net:t.gross,gross:t.gross};let r=t.net??null;return r===null?{net:null,gross:null}:e?{net:r,gross:n===null?null:io(r,n,6)}:{net:r,gross:r}}function _r(t,n){if(!t.start||t.start>n)return!1;let e=He(t);return!e||n<=e}function Ve(t,n){let e=null;return t.contracts.forEach((r,i)=>{_r(r,n)&&(e===null||r.start>t.contracts[e].start)&&(e=i)}),e}var Pt=["price_period","notice","bonus","advance","bill"],kr={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function xn(t){return Pt.includes(t.kind)?`contract:${t.contract}/${t.kind}:${t.index}`:`${t.kind}:${t.index}`}function R(t){return JSON.parse(JSON.stringify(t))}function G(t){return Array.isArray(t)?`[${t.map(G).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[r])=>e<r?-1:e>r?1:0).map(([e,r])=>`${JSON.stringify(e)}:${G(r)}`).join(",")}}`:JSON.stringify(t)??"null"}function Cr(t,n){return t===null||n===null?!1:G(t)!==G(n)}function So(t){return{...t,price_periods:t.price_periods??[],notices:t.notices??[],bonuses:t.bonuses??[],advances:t.advances??[],bills:t.bills??[]}}function To(t){let n=R(t);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(So),n}function Sr(t,n){let e=kr[n.kind];if(Pt.includes(n.kind)){let r=t.contracts[n.contract??-1];if(!r)throw new RangeError(`no contract ${n.contract}`);return r[e]}return t[e]}function We(t,n){try{return Sr(t,n)[n.index]}catch{return}}function xe(t,n,e){let r=R(t),i=Sr(r,n),o=n.kind==="contract"?So(e):e,s=n.index;return s<0||s>=i.length?(i.push(R(o)),s=i.length-1):i[s]=R(o),{data:r,ref:{...n,index:s}}}function Ro(t,n){let e=We(t,n);if(!e)return{};if(n.kind==="contract"){let r=e;return{price_periods:r.price_periods.length,notices:r.notices.length,bonuses:r.bonuses.length,advances:r.advances.length,bills:(r.bills??[]).length}}if(n.kind==="price_period"){let r=e,i=t.contracts[n.contract??-1],o=r.period_id?i.notices.filter(s=>s.period_id===r.period_id).length:0;return{components:r.components.length,linked_notices:o}}return{}}function Eo(t,n){let e=R(t),r=Sr(e,n),[i]=r.splice(n.index,1);if(n.kind==="price_period"&&i){let o=i.period_id;if(o)for(let s of e.contracts[n.contract??-1].notices)s.period_id===o&&(s.period_id=null)}return e}function Tr(t,n,e){let r=q(t,e);return(n==="gross"?r.gross:r.net)??""}function Rr(t,n,e,r){let i=be(e);if(i===null)return null;let{net:o,gross:s,includes_tax:a,...l}=t;return be(Tr(t,n,r))===i?R(t):n==="gross"&&t.taxed!==!1?{...l,gross:i,includes_tax:!0}:{...l,net:i}}function Er(t){let n=R(t);Va(n);for(let e of n.contracts)for(let r of e.price_periods)r.components=r.components.map(i=>{let{gross:o,includes_tax:s,net:a,...l}=i;return s&&o!==void 0?{...l,gross:o,includes_tax:!0}:a===void 0?l:{...l,net:a}});return n}var Ha=["source_ref","lead_days"];function wr(t){for(let n of Ha)delete t[n]}function Va(t){[...t.tax_periods??[],...t.conversion_periods??[]].forEach(wr);for(let n of t.contracts??[]){wr(n);for(let e of[n.price_periods,n.notices,n.bonuses,n.advances,n.bills??[]])(e??[]).forEach(wr)}}var Wa={contract:"contract_id",price_period:"period_id",notice:"notice_id",bonus:"bonus_id",advance:"advance_id",bill:"bill_id"};function Ir(t,n){let e=Wa[t],r=e&&n?n[e]:void 0;return typeof r=="string"&&r?r:void 0}function Ar(t,n){let e={kind:n.kind,isNew:!1,index:n.index};Pt.includes(n.kind)&&(e.contract=n.contract,e.contractId=Ir("contract",t.contracts[n.contract??-1]));let r=n.index>=0?We(t,n):void 0;return r?(e.id=Ir(n.kind,r),e.id||(e.value=G(r)),e):(e.isNew=!0,e)}function za(t,n,e){if(n==="contract")return t.contracts;if(n==="tax_period")return t.tax_periods;if(n==="conversion_period")return t.conversion_periods??[];let r=t.contracts[e??-1];if(!r)return;let i={price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"}[n];return r[i??""]??[]}function $n(t,n){let e;if(Pt.includes(n.kind)&&(e=n.contractId?t.contracts.findIndex(s=>s.contract_id===n.contractId):n.contract,e===void 0||e<0||!t.contracts[e]))return null;let r=za(t,n.kind,e);if(!r)return null;let i=s=>e===void 0?{kind:n.kind,index:s}:{kind:n.kind,contract:e,index:s};if(n.isNew)return i(r.length);if(n.id){let s=r.findIndex(a=>Ir(n.kind,a)===n.id);return s<0?null:i(s)}let o=r.findIndex(s=>G(s)===n.value);return o>=0?i(o):n.index<r.length?i(n.index):null}var Ka=/^([^[\]]+)((?:\[\d+\])*)$/;function Mr(t){let n=[];for(let e of t.split(".")){if(e==="")continue;let r=Ka.exec(e);if(!r){n.push({name:e});continue}let i=[...r[2].matchAll(/\[(\d+)\]/g)].map(o=>Number(o[1]));if(i.length===0)n.push({name:r[1]});else{n.push({name:r[1],index:i[0]});for(let o of i.slice(1))n.push({name:"",index:o})}}return n}var _n=Object.fromEntries(Object.entries(kr).map(([t,n])=>[n,t])),ja=new Set(["net","gross","includes_tax"]);function Io(t){if(t.length===0)return null;let[n,e]=t;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let r=ja.has(e.name)?"amount":e.name;return`components[${n.index}].${r}`}return n.name}function Ao(t){let n=Mr(t),[e,r]=n;if(!e||e.index===void 0||!(e.name in _n))return{ref:null,field:e?e.name:null};let i=_n[e.name];if(i==="contract"&&r&&r.index!==void 0&&r.name in _n){let o=_n[r.name];if(o!=="contract"&&o!=="tax_period"&&o!=="conversion_period")return{ref:{kind:o,contract:e.index,index:r.index},field:Io(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Io(n.slice(1))}:{ref:null,field:e.name}}function Mo(t){let n=new Map,e=[];for(let r of t){let{ref:i}=Ao(r.path??"");if(i===null){e.push(r);continue}let o=xn(i),s=n.get(o)??[];s.push(r),n.set(o,s)}return{byItem:n,general:e}}function Do(t){let n=new Map;for(let e of t){let{field:r}=Ao(e.path??""),i=n.get(r)??[];i.push(e),n.set(r,i)}return n}var wn=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(r=>r!==n&&r!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var st=class{constructor(n){this.timer=null;this.sequence=0;this.answered="";this.running=0;this.request=n.request,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500,this.keyOf=n.keyOf??null}get answeredKey(){return this.answered}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let r=await this.request(n);return e===this.sequence&&this.answer(n,r),r}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let r=await this.request(n);e===this.sequence&&this.answer(n,r)}catch(r){e===this.sequence&&this.onError(r)}finally{this.running-=1}}answer(n,e){this.keyOf&&(this.answered=this.keyOf(n)),this.onResult(e)}};var Ga=3e4,Ya=3e5,kn=class{constructor(n){this.result=null;this.data=null;this.overview=null;this.balance=null;this.loadError=null;this.loadedId=null;this.validation=null;this.validating=!1;this.validateError=null;this.saving=!1;this.tracker=null;this.loadSequence=0;this.checkedKey="";this.unsubscribe=null;this.subscribing=!1;this.seenWs=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=n,n.addController(this),this.validator=new st({request:e=>(this.validating=!0,this.changed(),wi(this.host.ws,this.host.serviceId,Er(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()},keyOf:e=>G(e)})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??et()}hostConnected(){this.host.ws&&this.subscribe()}hostUpdate(){this.host.ws!==this.seenWs&&this.host.ws&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenWs=this.host.ws}hostDisconnected(){this.validator.cancel();let n=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,n&&Promise.resolve(n()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.data=null,this.overview=null,this.balance=null,this.tracker=null,this.clearCheck(),this.changed()}async load(){let n=this.host.serviceId,e=++this.loadSequence;this.loadedId=n,this.loadError=null,this.changed();try{let[r,i]=await Promise.all([_i(this.host.ws,n),Qt(this.host.ws).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=r,this.overview=i?.services?.find(o=>o.service_id===n)??null,this.balance=vn(this.overview?.balance),this.data=To(r.data),this.tracker=new wn(r.revision),this.changed(),!0)}catch(r){return e!==this.loadSequence||(this.loadError=r??new Error("unknown"),this.changed()),!1}}check(n){if(n===null||!Cr(this.data,n)){this.clearCheck(),this.changed();return}let e=G(n);e===this.checkedKey&&(this.validating||this.validation)||(this.checkedKey=e,this.validator.schedule(n))}clearCheck(){this.validator.cancel(),this.checkedKey="",this.validation=null,this.validating=!1,this.validateError=null}async save(n){if(!this.tracker||this.saving)return{kind:"skipped"};if(!Cr(this.data,n))return{kind:"unchanged"};let e=G(n),r=this.validator.answeredKey===e?this.validation?.deadlines??null:null,i=this.tracker;this.validator.cancel(),this.saving=!0,this.changed(),i.startSave();try{let o=await ki(this.host.ws,this.host.serviceId,Er(n),i.revision);if(!o.saved){let a=i.failed();return this.validation=o,this.validating=!1,this.checkedKey=e,a&&this.reloadChanged(),{kind:"invalid",result:o}}let s=i.saved(o.revision);return this.clearCheck(),await this.load(),s&&this.host.serviceChanged?.(),{kind:"saved",effects:r}}catch(o){return Qn(o)==="stale"?(i.rejectedStale(),await this.reloadChanged(),{kind:"stale"}):(i.failed()&&this.reloadChanged(),{kind:"failed",error:o??new Error("unknown")})}finally{this.saving=!1,this.changed()}}async reloadChanged(){await this.load()&&this.host.serviceChanged?.()}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let n=await Si(this.host.ws,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.reloadChanged()});this.host.isConnected&&this.subscribing?(this.unsubscribe=n,this.subscribeFailures=0):Promise.resolve(n()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let n=Math.min(Ga*2**this.subscribeFailures,Ya);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.ws&&this.subscribe()},n)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let n=this.host.ws?.connection;!n||n===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),n.addEventListener?.("ready",this.onReady),this.readyConnection=n)}};function Po(t,n){let e=t.trim();return{value:e===""?null:e,problem:n!==void 0&&e.length>n?"text_too_long":null}}function Cn(t){let n=t.trim();return n===""?{value:null,problem:null}:{value:n,problem:Tt(n)?null:"invalid_value"}}function Dr(t,n=0,e=Number.MAX_SAFE_INTEGER){let r=t.trim();if(r==="")return{value:null,problem:null};if(!/^\d+$/.test(r))return{value:null,problem:"invalid_value"};let i=Number(r);return{value:i,problem:i<n||i>e?"invalid_value":null}}function $e(t,n){return t==null?"":String(t).replace(".",n)}function N(t,n="any"){if(t.trim()==="")return{value:null,problem:null};let e=be(t.trim());if(e===null)return{value:null,problem:"invalid_value"};if(hn(e)>6)return{value:e,problem:"too_many_decimals"};let r=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return n==="min0"&&r&&!i||n==="positive"&&(r||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Za=["months","date"],Sn={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100}],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0}],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"term_mode",label:"initial_term",type:"segmented",options:Za,formOnly:!0},{name:"minimum_term",type:"integer",min:1,max:1200,visible:t=>t.term_mode!=="date"},{name:"first_term_end",type:"date",visible:t=>t.term_mode!=="months"},{name:"notice_period",type:"duration"},{name:"guarantee_until",type:"date"},{name:"end",group:"more",type:"date"},{name:"renewal",group:"more",type:"select",required:!0,options:nn},{name:"renewal_notice",group:"more",type:"duration",visible:t=>t.renewal==="indefinite"},{name:"renewal_months",group:"more",type:"integer",min:1,max:1200,visible:t=>t.renewal==="fixed"},{name:"guarantee_type",group:"more",type:"select",options:on,empty:!0},{name:"special_preset",group:"more",type:"select",options:sn,empty:!0},{name:"special_window",group:"more",type:"duration",visible:t=>t.special_preset==="window"},{name:"billing_first_end",group:"more",type:"date"},{name:"billing_months",group:"more",type:"integer",min:1,max:12},{name:"outcome",group:"more",type:"select",options:Ai,empty:!0,visible:t=>!!t.end||!!t.outcome}],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"}],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:an},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0}],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"}],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:Ze},{name:"in_arrears",type:"boolean"}],bill:[]};function Lo(t,n={}){let e=n.day??"";switch(t){case"tax_period":return{valid_from:e,rate:""};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:""};case"contract":return{supplier:"",start:e,renewal:"indefinite",notice_period:{number:1,unit:"months"},renewal_notice:{number:1,unit:"months"},billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[]};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null};case"bonus":return{label:"",amount:"",expected:e,received:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1};case"bill":return{period_end:"",total:""}}}function Oo(t,n,e="."){let r={},i=n;for(let o of Sn[t]){let s=i[o.name];if(o.name==="term_mode"){let a=!!i.minimum_term,l=!!i.first_term_end;r.term_mode=a&&l?"":l?"date":"months";continue}switch(o.type){case"boolean":r[o.name]=s===!0;break;case"tristate":r[o.name]=s===!0?"yes":s===!1?"no":"";break;case"decimal":r[o.name]=$e(s,e);break;case"duration":{let a=s;r[o.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"components":break;default:r[o.name]=s==null?"":String(s)}}return r}function Qa(t,n){return t.visible?t.visible(n):!0}function No(t,n,e){let r=R(n),i=[],o=(s,a)=>(a.problem&&i.push({field:s,code:a.problem}),a.value);for(let s of Sn[t]){if(s.type==="components"||s.formOnly)continue;if(!Qa(s,e)){r[s.name]=null;continue}let a=e[s.name];switch(s.type){case"text":r[s.name]=o(s.name,Po(String(a??""),s.max));break;case"date":r[s.name]=o(s.name,Cn(String(a??"")));break;case"integer":r[s.name]=o(s.name,Dr(String(a??""),s.min,s.max));break;case"decimal":r[s.name]=o(s.name,N(String(a??"")));break;case"select":{let l=String(a??""),u=s.options?.find(d=>String(d)===l);r[s.name]=l===""?null:u??l;break}case"boolean":r[s.name]=a===!0;break;case"tristate":r[s.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let l=a??{},u=o(s.name,Dr(String(l.number??"")));if(u===null&&String(l.number??"").trim()===""){r[s.name]=null;break}let d=n[s.name];r[s.name]={...d??{},number:u??0,unit:l.unit||"months"};break}}s.required&&(r[s.name]===null||r[s.name]==="")&&(i.some(l=>l.field===s.name)||i.push({field:s.name,code:"required"}))}return{item:r,problems:i}}function Bo(t){return(t.advances??[]).length>0||!!t.billing_first_end}var el=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],Rn=$i("billing.error",el);function tl(t,n){return`${t}.bill_check.${n.replace(/-/g,"")}`}function Uo(t,n,e,r){let i=t.contracts[n];if(!i)return{periods:[],unmatched:[]};let o=i.bills??[],s=i.contract_id?e.filter(d=>d.contract_id===i.contract_id):[],a=new Set(s.map(d=>d.end)),l=s.map(d=>{let p=i.contract_key?tl(i.contract_key,d.end):null,h=p?r.find(b=>b.key===p):void 0,f=o.findIndex(b=>b.period_end===d.end);return{start:d.start,end:d.end,check:h?h.state??(h.completed?"completed":"open"):null,bill:f<0?null:f}}),u=o.map((d,p)=>({bill:d,i:p})).filter(({bill:d})=>!a.has(d.period_end)).sort((d,p)=>d.bill.period_end<p.bill.period_end?1:d.bill.period_end>p.bill.period_end?-1:d.i-p.i).map(({i:d})=>d);return{periods:l,unmatched:u}}function qo(t,n){let e=t.contracts.findIndex(r=>n.contract_id&&r.contract_id===n.contract_id||n.contract_key&&r.contract_key===n.contract_key);return e<0?null:e}var nl=["period_end","billed_from","billed_to","issued","new_advance_from"],Ho=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from"];function Lr(t){return t.category==="gas"&&t.gasUnit==="m³"}function Or(t,n="."){let e=t.balance===null||t.balance===void 0?"":String(t.balance),r=e.startsWith("-");return{period_end:t.period_end??"",billed_from:t.billed_from??"",billed_to:t.billed_to??"",issued:t.issued??"",consumption:$e(t.consumption,n),consumption_unit:t.consumption_unit==="kWh"?"kWh":"m3",total:$e(t.total,n),credits:$e(t.credits,n),advances:$e(t.advances,n),balance:$e(r?e.slice(1):e,n),direction:e===""?"":r?"back_payment":"refund",new_advance:$e(t.new_advance,n),new_advance_from:t.new_advance_from??""}}function Ae(t,n,e,r){if(r==null&&!(e in n)){delete t[e];return}t[e]=r??null}function Vo(t,n,e){let r=t,i=R(t),o=[],s=(g,x)=>{o.some(L=>L.field===g)||o.push({field:g,code:x})},a=(g,x)=>(x.problem&&s(g,x.problem),x.value);for(let g of nl){let x=a(g,Cn(n[g]));g==="period_end"?i[g]=x??"":Ae(i,r,g,x)}n.period_end.trim()===""&&s("period_end","required");let l=(g,x,L)=>a(g,N(x,L)),d=Z(e.category)?l("consumption",n.consumption,"min0"):null;Ae(i,r,"consumption",at(r.consumption,d)),Lr(e)&&d!==null?Ae(i,r,"consumption_unit",n.consumption_unit==="kWh"?"kWh":r.consumption_unit?"m3":null):Ae(i,r,"consumption_unit",null);let p=l("total",n.total,"min0");i.total=at(r.total,p)??"",n.total.trim()===""&&s("total","required"),Ae(i,r,"credits",at(r.credits,l("credits",n.credits,"min0"))),Ae(i,r,"advances",at(r.advances,l("advances",n.advances,"min0")));let h=l("balance",n.balance,"min0");h!==null&&n.direction===""&&s("balance","direction_required");let f=h!==null&&/^0*(\.0*)?$/.test(h),b=h===null?null:n.direction==="back_payment"&&!f?`-${h}`:h;return Ae(i,r,"balance",at(r.balance,b)),Ae(i,r,"new_advance",at(r.new_advance,l("new_advance",n.new_advance,"positive"))),{bill:i,problems:o}}function at(t,n){return n===null||typeof t!="string"&&typeof t!="number"?n:fn(String(t),n)===0?String(t):n}function Wo(t){return t===null?null:t==="consumption_unit"?"consumption":Ho.includes(t)&&t!=="bill_id"?t:null}function zo(t){let n=new Map;for(let e of t){let r=Mr(e.path??""),i=r[0]?.name==="bill"?r.slice(1):r,o=Wo(i[0]?.name??null),s=n.get(o)??[];s.push(e),n.set(o,s)}return n}function Ko(t){let n=new Map;for(let[e,r]of t){let i=Wo(e);n.set(i,[...n.get(i)??[],...r])}return n}function Nr(t){let n={},e=t;for(let r of Ho){let i=e[r];i!=null&&i!==""&&(n[r]=i)}return n}function jo(t,n,e,r){let i=Nr(t),o=JSON.stringify(i),s=!!e&&n.length===0&&o!==r;return{key:o,request:s?i:null}}function Tn(t){let n=W(t);if(!n)return null;let e=v(n.amount);return e===null?null:{amount:e,percent:v(n.percent)}}function En(t){let n=W(t)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=W(n.period),r=W(n.range),i=W(n.own)??{},o=W(n.bill)??{},s=W(n.deviation)??{},a=E(o.consumption_unit);return{valid:!0,today:E(n.today),currency:E(n.currency)??void 0,unit:E(n.unit),period:e?{start:E(e.start),end:E(e.end),matched:e.matched!==!1}:null,range:r&&(E(r.first)||E(r.last))?{first:E(r.first),last:E(r.last),billedDates:r.billed_dates===!0}:null,own:{consumption:v(i.consumption),consumptionKwh:v(i.consumption_kwh),costs:v(i.costs),costsAtBilled:v(i.costs_at_billed_consumption),scale:v(i.scale),scaleRefused:i.scale_refused===!0,advances:v(i.advances),instalments:v(i.instalments),credits:v(i.credits),balance:v(i.balance),balanceAtBilled:v(i.balance_at_billed_consumption),days:v(i.days),daysWithoutPrice:v(i.days_without_price)??0,daysWithoutMeter:v(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:v(o.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:v(o.consumption_in_unit),total:v(o.total),credits:v(o.credits),advances:v(o.advances),balance:v(o.balance),balanceDerived:o.balance_derived===!0},deviation:{consumption:Tn(s.consumption),total:Tn(s.total),advances:Tn(s.advances),balance:Tn(s.balance),consumptionEffect:v(s.consumption_effect),priceEffect:v(s.price_effect)}}}function Go(t,n){let e=[];return(Z(n)||t.bill.consumption!==null||t.own.consumption!==null)&&e.push({key:"consumption",bill:t.bill.consumptionInUnit??(t.bill.consumptionUnit?null:t.bill.consumption),own:t.own.consumption,deviation:t.deviation.consumption,quantity:!0}),e.push({key:"total",bill:t.bill.total,own:t.own.costs,deviation:t.deviation.total,quantity:!1}),t.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:t.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:t.bill.credits,own:t.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:t.bill.advances,own:t.own.advances,deviation:t.deviation.advances,quantity:!1}),e.push({key:"balance",bill:t.bill.balance,own:t.own.balanceAtBilled??t.own.balance,deviation:t.deviation.balance,quantity:!1}),e}function Yo(t){let n=[];return(t.period===null||!t.period.matched)&&n.push({key:"unmatched"}),t.range===null&&n.push({key:"no_range"}),t.own.daysWithoutPrice>0&&n.push({key:t.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:t.own.daysWithoutPrice}}),t.own.daysWithoutMeter>0&&n.push({key:t.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:t.own.daysWithoutMeter}}),!t.own.complete&&t.own.daysWithoutPrice===0&&t.own.daysWithoutMeter===0&&t.range!==null&&n.push({key:"incomplete"}),t.bill.balanceDerived&&n.push({key:"balance_derived"}),t.own.scaleRefused&&n.push({key:"scale_refused"}),n}function rl(t,n){let e=t==null?null:M(String(t)),r=n==null?null:M(String(n));return e!==null&&r!==null&&K(e)===K(r)}function lt(t,n){let e=null;for(let r of t.advances??[])r.valid_from&&r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function In(t,n){if(!n?.valid_from||!Tt(n.valid_from))return t;let e=Number(n.valid_from.slice(8,10)),[r,i]=t.split("-").map(Number),o=new Date(Date.UTC(r,i,0)).getUTCDate();return`${t.slice(0,8)}${String(Math.min(e,o)).padStart(2,"0")}`}function ct(t,n,e){let r=e.new_advance,i=e.new_advance_from;if(!r||!i||!Tt(i))return{state:"none",contract:null,advance:null};let o=Ve(t,i);if(o===null)return{state:"no_contract",contract:null,advance:null};let s=t.contracts[n],a=s?lt(s,e.period_end):null,l={valid_from:In(i,a),amount:String(r),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1},u=i.slice(0,7);return{state:(t.contracts[o].advances??[]).some(p=>p.valid_from?.slice(0,7)===u&&rl(p.amount,r))?"taken":"ready",contract:o,advance:l}}function Jo(t,n,e,r){if(!t)return null;if(!t.range)return n("billing.compare.no_own");let i=(l,u)=>l.percent===null?u:`${u} (${Se(l.percent,e)})`,o=[],s=t.deviation.balance;s&&s.amount!==null&&o.push(n("billing.compare.line_balance",{amount:i(s,Te(s.amount,t.currency??r,e))}));let a=t.deviation.consumption;if(a&&a.amount!==null){let l=a.amount,u=he(Math.abs(l),t.unit,e),d=Math.abs(l)<1e-9?u:`${l>0?"+":"−"}${u}`;o.push(n("billing.compare.line_consumption",{amount:i(a,d)}))}return o.length?o.join(" · "):n("billing.compare.line_none")}function Xo(t){return t.contractSaved?t.pending?"comparing":t.shown&&!t.current?"outdated":!t.shown&&!t.failed?"waiting":null:"contract_unsaved"}function Zo(t,n,e){let r=(t.contracts[n]?.bills??[])[e];if(!r)return null;let i=ct(t,n,r);return i.state!=="ready"||i.contract===null||!i.advance?null:{advance:i.advance,contract:i.contract}}function Qo(t,n,e){let r=t.contracts[n];return!!(r?.contract_id&&(r.bills??[])[e])}async function es(t,n,e,r,i){let o=e.contracts[r],s=(o.bills??[])[i];try{let a=En(await tn(t,n,o.contract_id,Nr(s)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function ts(t,n){let e=t.t,r=t.data,i=r.contracts[n.ref.contract??-1];return c`<household-contracts-bill-form
    .ws=${n.ws}
    .serviceId=${n.serviceId}
    .contractId=${i?.contract_id??null}
    .item=${n.item}
    .context=${{category:r.category,gasUnit:n.gasUnit}}
    .findings=${n.findings}
    .t=${e}
    .locale=${t.locale}
    .decimalSign=${n.decimalSign}
    .currency=${t.currency}
    .unit=${Mi(r.category,n.gasUnit)}
    .today=${t.today}
    .heading=${n.heading}
    .submitLabel=${e("action.save")}
    .notes=${n.notes??m}
    .busy=${n.busy??!1}
    .take=${n.take??!1}
    @hc-form-input=${n.onInput}
    @hc-form-submit=${n.onSubmit}
    @hc-form-cancel=${n.onClose}
  ></household-contracts-bill-form>`}function ns(t,n,e,r,i){let o=t.t,s={kind:"bill",contract:n,index:e},a=()=>r.error?c`<p class="error-text" role="alert">${B(r.error,o,Rn)}</p>`:r.findings?c`<p class="error-text" role="alert">${o("billing.compare.invalid")}</p>
        <ul>${r.findings.map(l=>c`<li>${l.message||l.code}</li>`)}</ul>`:r.result?c`<household-contracts-bill-comparison
      .view=${r.result}
      .category=${t.data.category}
      .t=${o}
      .locale=${t.locale}
      .currency=${t.currency}
    ></household-contracts-bill-comparison>`:c`<p class="muted" role="status">${o("billing.status.comparing")}</p>`;return c`<household-contracts-dialog open wide .heading=${o("billing.compare.heading",{bill:t.describe(s)})} .t=${o} @hc-dialog-cancel=${i}>
    ${a()}
    <button slot="footer" class="primary" @click=${i}>${o("billing.action.close")}</button>
  </household-contracts-dialog>`}function P(){return c`<svg class="svg-icon chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${go}></path></svg>`}function ne(t){return t?"true":"false"}function F(t){let n=t.currentTarget;Array.from(n?.children??[]).find(r=>r.tagName==="SUMMARY")?.setAttribute("aria-expanded",ne(!!n?.open))}function we(t,n,e){return n.length===0&&e.length===0?m:c`<ul class="messages" id=${t??m} role="alert">
    ${n.map(r=>c`<li>${r}</li>`)} ${e.map(r=>c`<li>${r.message||r.code}</li>`)}
  </ul>`}function dt(t){return t.own.length>0||t.found.length>0}function Lt(t){let n=[dt(t)?`${t.id}-msg`:"",t.help?`${t.id}-help`:""].filter(Boolean);return n.length?n.join(" "):m}function Ot(t){return t.help?t.helpVisible?c`<span class="hint" id="${t.id}-help">${t.help}</span>`:c`<span class="hint" id="${t.id}-help" hidden>${t.help}</span>`:m}function il(t){let n=t.currentTarget,r=n.getRootNode().getElementById(n.getAttribute("aria-controls")??"");if(!r)return;let i=r.hidden;r.hidden=!i,n.setAttribute("aria-expanded",i?"true":"false")}function ze(t){return!t.help||t.helpVisible?m:c`<button
    type="button"
    class="icon info"
    aria-label=${t.helpLabel??"?"}
    aria-expanded="false"
    aria-controls="${t.id}-help"
    @click=${il}
  >${D(fo)}</button>`}function Ke(t,n,e){return{button:ze({id:t,help:n,helpLabel:e}),text:c`<p class="hint flush" id="${t}-help" hidden>${n}</p>`}}function rs(t){return c`<div class="label-row">
    <label for=${t.id}>${t.label}${t.required?" *":""}</label>${ze(t)}
  </div>`}function S(t){let n=dt(t),e=t.type==="integer"&&t.numberInput!==!1;return c`<div class="field">
    ${rs(t)}
    <input
      id=${t.id}
      type=${t.type==="date"?"date":e?"number":"text"}
      min=${t.min??m}
      max=${t.max??m}
      step=${e?"1":m}
      maxlength=${t.maxlength??m}
      inputmode=${t.type==="decimal"?"decimal":t.type==="integer"?"numeric":m}
      ?required=${t.required}
      aria-required=${t.required?"true":"false"}
      aria-invalid=${n?"true":"false"}
      aria-describedby=${Lt(t)}
      .value=${t.value}
      @input=${r=>t.onInput(r.target.value)}
    />
    ${Ot(t)} ${we(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Y(t){return c`<div class="field">
    ${rs(t)}
    <select
      id=${t.id}
      aria-invalid=${dt(t)?"true":"false"}
      aria-describedby=${Lt(t)}
      @change=${n=>t.onChange(n.target.value)}
    >
      ${t.options.map(([n,e])=>c`<option value=${n} ?selected=${t.value===n}>${e}</option>`)}
    </select>
    ${Ot(t)} ${we(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Nt(t){let n=dt(t),e={number:t.number,unit:t.unit};return c`<fieldset aria-describedby=${Lt(t)}>
    <legend><span class="label-row">${t.label}${t.required?" *":""}${ze(t)}</span></legend>
    <div class="pair">
      <input
        id=${t.id}
        type="number"
        min="0"
        step="1"
        inputmode="numeric"
        aria-label=${t.numberLabel}
        aria-invalid=${n?"true":"false"}
        .value=${t.number}
        @input=${r=>t.onChange({...e,number:r.target.value})}
      />
      <select aria-label=${t.unitLabel} @change=${r=>t.onChange({...e,unit:r.target.value})}>
        ${t.units.map(([r,i])=>c`<option value=${r} ?selected=${t.unit===r}>${i}</option>`)}
      </select>
    </div>
    ${Ot(t)} ${we(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function Me(t){return c`<div class="field">
    <div class="label-row"><label class="check"
      ><input
        type="checkbox"
        id=${t.id}
        .checked=${t.checked}
        aria-invalid=${dt(t)?"true":"false"}
        aria-describedby=${Lt(t)}
        @change=${n=>t.onChange(n.target.checked)}
      />${t.label}</label
    >${ze(t)}</div>
    ${Ot(t)} ${we(`${t.id}-msg`,t.own,t.found)}
  </div>`}function J(t){let n=t.invalid??dt(t);return c`<fieldset class="segmented-field" aria-describedby=${Lt(t)}>
    <legend class=${t.hideLegend?"visually-hidden":""}>
      <span class="label-row">${t.label}${t.required?" *":""}${t.hideLegend?m:ze(t)}</span>
    </legend>
    <div class="segmented">
      ${t.options.map(([e,r],i)=>c`<label class="segment">
          <input
            type="radio"
            id=${i===0?t.id:`${t.id}-${i}`}
            name=${t.id}
            value=${e}
            ?disabled=${t.disabled}
            aria-invalid=${n?"true":"false"}
            .checked=${t.value===e}
            @change=${()=>t.onChange(e)}
          /><span>${r}</span>
        </label>`)}
    </div>
    ${Ot(t)} ${we(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function re(t){return c`<details
    class="group ${t.problem?"has-problem":""}"
    data-group=${t.id}
    ?open=${t.open}
    @toggle=${n=>{F(n);let e=n.currentTarget.open;e!==t.open&&t.onToggle(e)}}
  >
    <summary aria-expanded=${ne(t.open)}>
      <span class="group-text"
        ><span class="group-title">${t.title}</span><span class="group-summary">${t.summary}</span></span
      >${P()}
    </summary>
    <div class="group-body">${t.content}</div>
  </details>`}var _e=class{constructor(n=[]){this.open=new Map;this.withProblem=new Set;for(let e of n)this.open.set(e,!0)}isOpen(n,e=!1){return e&&!this.withProblem.has(n)?(this.withProblem.add(n),this.open.set(n,!0)):e||this.withProblem.delete(n),this.open.get(n)??!1}set(n,e){this.open.set(n,e)}};function ie(t,n,e=[]){let r=t.t;return[{label:r("action.edit"),run:()=>t.open(n)},...e,{label:r("action.delete"),run:()=>t.remove(n),danger:!0}]}function oe(t,n){return`${t.t("common.actions")}: ${t.describe(n)}`}function De(t,n){return t.length?c`<household-contracts-menu .items=${t} label=${n}></household-contracts-menu>`:m}function se(t,n,e){return t.narrow?sl(e):ol(t,n,e)}function ol(t,n,e){return c`<div class="table-wrap"><table>
    <thead><tr>
      ${n.map(r=>c`<th class=${r.num?"num":""}>${r.hidden?c`<span class="visually-hidden">${r.label}</span>`:r.label}</th>`)}
      <th><span class="visually-hidden">${t.t("common.actions")}</span></th>
    </tr></thead>
    <tbody>
      ${e.map(r=>c`<tr class=${r.cls}>
        ${r.cells.map((i,o)=>{let a=o===r.cells.length-1&&r.span?r.span:1;return c`<td class=${n[o]?.num?"num":""} colspan=${a>1?a:m}>${i}</td>`})}
        <td class="actions-cell">${De(r.actions,r.actionsLabel)}</td>
      </tr>`)}
    </tbody>
  </table></div>`}function sl(t){return c`<ul class="cards">
    ${t.map(n=>{let e=c`<span class="card-primary">${n.primary}</span>
        ${n.secondary?c`<span class="card-secondary">${n.secondary}</span>`:m}`;return c`<li class="list-card ${n.cls}">
        ${n.open?c`<button type="button" class="card-main" @click=${n.open}>${e}</button>`:c`<div class="card-main">${e}</div>`}
        ${De(n.actions,n.actionsLabel)}
      </li>`})}
  </ul>`}function is(t,n){let e=t.t,r=t.locale,i=t.currency,o=t.data.category,s=b=>xr(b,o,e,i,r,0),a=`${y(n.periodStart,r)} – ${y(n.periodEnd,r)}`,l=_(Math.abs(n.balance),i,r,0),u=n.warning?e(`billing.balance.warning_line.${n.warning}`,{amount:l}):e("billing.balance.line",{period:a,amount:s(n.balance)}),d=`${e(`billing.projection.${n.projection??"unavailable"}`)}${n.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`,p=n.low!==null&&n.high!==null?e("billing.balance.range_line",{low:s(n.low),high:s(n.high),basis:d}):d,h=[n.advances!==null?`${e("billing.balance.advances")}: ${_(n.advances,i,r)}`:null,n.drift!==null?`${e("billing.balance.drift")}: ${Se(n.drift,r)||"0 %"}`:null].filter(b=>b!==null),f=Ke("balance-note",e("billing.balance.note"),e("action.help"));return c`<section class="card balance" aria-label=${e("billing.balance.title")}>
    <details @toggle=${F}>
      <summary aria-expanded="false">
        <span class="summary-text">
          ${n.warning?c`<span class="warning-text">${D(ot)}</span>`:m}
          <span class="balance-line">${u}</span>
        </span>
        ${P()}
      </summary>
      <p class="flush">${p}</p>
      ${n.warning?m:c`<p class="muted flush">${a}</p>`}
      ${h.length?c`<p class="muted flush">${h.join(" · ")}</p>`:m}
    </details>
    ${n.warning?c`<button class="small balance-task" @click=${()=>t.task("advance")}>${e("task.advance")}</button>`:m}
    ${f.button} ${f.text}
  </section>`}function os(t,n,e){let r=t.t,i=t.data,o=n.bills??[];if(!Bo(n)&&o.length===0)return m;let s=Uo(i,e,t.result?.billing_periods??[],t.result?.deadlines??[]),a=t.locale,l=t.currency,u=(f="")=>t.open({kind:"bill",contract:e,index:-1},!0,{period_end:f,total:""}),d=(f,b,g,x)=>{let L=o[f],Ht={kind:"bill",contract:e,index:f},qn=!(L.balance===null||L.balance===void 0||L.balance===""),k=xr(L.balance,i.category,r,l,a,6),je=_(L.total,l,a,6),{items:Hn,badge:Ge}=al(t,e,f),mt=x?c`<span class="badge warning">${r("billing.bills.unmatched")}</span>`:m;return{key:`b${f}`,cls:"",cells:[c`${b} ${mt}`,c`${g} ${Ge}`,je,k],primary:`${b} · ${je}`,secondary:c`${g}${qn?` · ${r("billing.bills.balance")} ${k}`:""} ${mt} ${Ge}`,open:()=>t.open(Ht),actions:Hn,actionsLabel:oe(t,Ht)}},p=[...s.periods.map(f=>{let b=`${y(f.start,a)} – ${y(f.end,a)}`,g=f.check?r(`deadline_state.${f.check}`):"–";if(f.bill!==null)return d(f.bill,b,g,!1);let x=c`<span class="muted">${r("billing.bills.no_bill")}</span>`;return{key:`p${f.end}`,cls:"",cells:[b,g,x],span:2,primary:b,secondary:c`${g} · ${x}`,actions:[{label:r("billing.action.record"),run:()=>u(f.end)}],actionsLabel:`${r("common.actions")}: ${b}`}}),...s.unmatched.map(f=>d(f,r("billing.bills.ending",{date:y(o[f].period_end,a)}),"–",!0))];if(p.length===0)return m;let h=`bills-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${h}>
    <h4 id=${h}>${r("billing.bills.title")}</h4>
    ${se(t,[{label:r("billing.bills.period")},{label:r("billing.bills.check")},{label:r("billing.bills.total"),num:!0},{label:r("billing.bills.balance"),num:!0}],p)}
    ${s.unmatched.length?ll(t,e):m}
  </div>`}function al(t,n,e){let r=t.t,i=t.data,o=i.contracts[n],s=(o.bills??[])[e],a={kind:"bill",contract:n,index:e},l=ct(i,n,s),u=[{label:r("billing.action.compare"),run:()=>t.compare(n,e),disabled:!o.contract_id,reason:o.contract_id?void 0:r("billing.status.contract_unsaved")}];l.state!=="none"&&u.push({label:r("billing.action.take"),run:()=>t.takeAdvance(n,e),disabled:l.state!=="ready",reason:l.state==="no_contract"?r("billing.take.no_contract"):l.state==="taken"?r("billing.take.taken"):void 0});let d=l.state==="taken"?c`<span class="badge success">${r("billing.take.taken")}</span>`:l.state==="no_contract"?c`<span class="badge">${r("billing.take.no_contract_short")}</span>`:m;return{items:ie(t,a,u),badge:d}}function ll(t,n){let e=Ke(`unmatched-${n}`,t.t("billing.bills.unmatched_hint"),t.t("action.help"));return c`<div class="unmatched-note">${e.button} ${e.text}</div>`}var cl={per_day:365/12,per_month:1,per_year:1/12};function ke(t,n){let e=null;for(let r of t.price_periods??[])r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function Br(t,n,e,r){return r&&r<e?!0:n.some(i=>i>t&&i<=e)}function An(t,n){return t.kind==="other_fixed"&&t.label?t.label:n(`option.component_kind.${t.kind}`)}function Mn(t,n,e,r,i,o){let s=q(t,n).gross;return t.kind==="unit_price"?bn(s,e,i,o):s===null?"–":`${_(s,i,o,2)}${r(`per.${t.basis}`)}`}function ss(t,n){let e=t.components.find(r=>r.kind==="unit_price");return e?q(e,n).gross:null}function as(t,n){let e=t.components.filter(o=>o.kind!=="unit_price");if(e.length===0)return null;let r=null,i=null;for(let o of e){let s=q(o,n).gross,a=cl[o.basis??""];if(s===null||a===void 0)return null;let l=Number(s)*a;l<0?i=(i??0)-l:r=(r??0)+l}return{costs:r,credits:i}}function X(t){return ln(t.supplier,t.tariff)}function ls(t){return t.state?t.state:t.completed?"completed":"open"}function ae(t,n){return t.map((e,r)=>({key:n(e)??"",index:r})).sort((e,r)=>e.key<r.key?-1:e.key>r.key?1:e.index-r.index).map(e=>e.index)}function Dn(t,n,e){return c`<div class="entry-lists">
    ${dl(t,n,e)} ${ul(t,n,e)} ${pl(t,n,e)}
    ${ml(t,n,e)} ${os(t,n,e)}
  </div>`}function Pn(t,n){return c`<h4 id=${t}>${n}</h4>`}function Ur(t){return c`<span class="badge">${t.t("common.ended")}</span>`}function dl(t,n,e){let r=t.t,i=t.locale,o=n.price_periods;if(o.length===0)return m;let s=o.map(u=>u.valid_from),a=ae(o,u=>u.valid_from).reverse().map(u=>{let d=o[u],p={kind:"price_period",contract:e,index:u},h=Br(d.valid_from,s,t.today,d.valid_to),f=O(t.data.tax_periods,d.valid_from),b=d.components.map(x=>`${An(x,r)} ${Mn(x,f,t.data.category,r,t.currency,i)}`),g=r("common.from_date",{date:y(d.valid_from,i)});return{key:String(u),cls:h?"inactive":"",cells:[c`${g} ${h?Ur(t):m}`,b.join(" · ")],primary:c`${g} ${h?Ur(t):m}`,secondary:b.join(" · "),open:()=>t.open(p),actions:ie(t,p),actionsLabel:oe(t,p)}}),l=`pp-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${l}>
    ${Pn(l,r("section.price_periods"))}
    ${se(t,[{label:r("field.valid_from")},{label:r("field.components")}],a)}
  </div>`}function ul(t,n,e){let r=t.t,i=t.locale;if(n.notices.length===0)return m;let o=ae(n.notices,a=>a.effective).reverse().map(a=>{let l=n.notices[a],u={kind:"notice",contract:e,index:a},d=r(`option.kind.${l.kind}`),p=r("notice.letter",{date:y(l.received,i)}),h=r("common.from_date",{date:y(l.effective,i)});return{key:String(a),cls:"",cells:[h,d,p],primary:`${d} ${h}`,secondary:p,open:()=>t.open(u),actions:ie(t,u),actionsLabel:oe(t,u)}}),s=`no-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${s}>
    ${Pn(s,r("section.notices"))}
    ${se(t,[{label:r("field.effective")},{label:r("field.kind")},{label:r("field.received")}],o)}
  </div>`}function pl(t,n,e){let r=t.t,i=t.locale;if(n.bonuses.length===0)return m;let o=ae(n.bonuses,a=>a.expected).map(a=>{let l=n.bonuses[a],u={kind:"bonus",contract:e,index:a},d=_(l.amount,t.currency,i,2),p=l.received?r("bonus.received_on",{date:y(l.received,i)}):r("bonus.expected_on",{date:y(l.expected,i)});return{key:String(a),cls:"",cells:[l.label,d,p],primary:`${l.label} · ${d}`,secondary:p,open:()=>t.open(u),actions:ie(t,u),actionsLabel:oe(t,u)}}),s=`bo-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${s}>
    ${Pn(s,r("section.bonuses"))}
    ${se(t,[{label:r("field.label")},{label:r("field.amount"),num:!0},{label:r("common.state")}],o)}
  </div>`}function ml(t,n,e){let r=t.t,i=t.locale;if(n.advances.length===0)return m;let o=n.advances.map(l=>l.valid_from),s=ae(n.advances,l=>l.valid_from).reverse().map(l=>{let u=n.advances[l],d={kind:"advance",contract:e,index:l},p=Co(n,u)||Br(u.valid_from,o,t.today),h=_(u.amount,t.currency,i,2),f=r(`option.interval_months.${u.interval_months??1}`),b=r("common.from_date",{date:y(u.valid_from,i)}),g=c`${u.in_arrears?c`<span class="badge">${r("advance.in_arrears")}</span>`:m}
        ${p?Ur(t):m}`;return{key:String(l),cls:p?"inactive":"",cells:[c`${b} ${g}`,h,f],primary:c`${b} · ${h}`,secondary:c`${f} ${g}`,open:()=>t.open(d),actions:ie(t,d),actionsLabel:oe(t,d)}}),a=`ad-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${a}>
    ${Pn(a,r("section.advances"))}
    ${se(t,[{label:r("field.first_instalment")},{label:r("field.amount"),num:!0},{label:r("field.interval_months")}],s)}
  </div>`}var hl={price_guarantee_end:"price_change",special_cancel_by:"new_contract",cancel_by:"new_contract",term_end:"new_contract",bill_check:"bill",advance_check:"advance",bonus_check:"bonus_received"},fl=new Set(["cancel_by","term_end"]);function cs(t,n){return t.overdue||t.due||t.date&&t.date<n?!0:!!(t.remind_on&&t.remind_on<=n)}function gl(t,n){let e=t.filter(r=>ls(r)==="open"&&r.date).sort((r,i)=>(r.date??"")<(i.date??"")?-1:(r.date??"")>(i.date??"")?1:0);return{now:e.filter(r=>cs(r,n)),later:e.filter(r=>!cs(r,n))}}function bl(t,n,e,r){let i=to(n,t);return i<0?i===-1?e("next.overdue_since_one"):e("next.overdue_since",{count:-i}):new Intl.RelativeTimeFormat(r,{numeric:"auto"}).format(i,"day")}function ds(t,n,e){let r=t.t,i=n.date,o=i<t.today||n.overdue===!0,s=r(`deadline_kind.${n.kind}`),a=hl[n.kind],l={deadline:n},u=fl.has(n.kind)?De([{label:r("task.cancelled"),run:()=>t.task("cancelled",l)}],`${r("common.actions")}: ${s}`):m;return c`<li class=${e?"now":"later"} data-kind=${n.kind}>
    <span class="when">
      ${e?c`<span class="mark">${D(ot)} ${r(o?"next.overdue":"next.now")}</span>`:m}
      <span class="date">${y(i,t.locale)}</span>
    </span>
    <span class="what"
      ><span class="kind">${s}</span><span class="sep muted" aria-hidden="true"> · </span
      ><span class="relative muted">${bl(i,t.today,r,t.locale)}</span></span
    >
    <span class="row-actions">
      ${a?c`<button class="small" @click=${()=>t.task(a,l)}>${r(a==="bill"?"task.bill_record":`task.${a}`)}</button>`:m}
      ${u}
    </span>
  </li>`}function qr(t){let n=t.t,{now:e,later:r}=gl(t.result?.deadlines??[],t.today);if(e.length+r.length===0)return m;let i=Ke("next-note",n("next.note"),n("action.help"));return c`<div class="next" role="region" aria-labelledby="next-h">
    <div class="section-head">
      <h3 id="next-h">${n("next.title")}</h3>
      ${i.button}
    </div>
    ${i.text}
    <ul class="next-list">
      ${e.map(o=>ds(t,o,!0))} ${r.map(o=>ds(t,o,!1))}
    </ul>
  </div>`}var us=["price_change","bill","advance","new_contract"];function vl(t,n){return t?`${t.number} ${n(t.number===1?`unit_one.${t.unit}`:`unit.${t.unit}`)}`:"–"}function yl(t,n){let e=t.t,r=n.end?e("current.until",{date:y(n.end,t.locale)}):e("current.open_ended");return c`<p class="line1"><strong>${X(n)}</strong>
    <span>${e("current.since",{date:y(n.start,t.locale)})}, ${r}</span></p>`}function xl(t,n){let e=t.t,r=t.locale,i=[],o=ke(n,t.today);if(o){let l=O(t.data.tax_periods,o.valid_from),u=ss(o,l);u!==null&&i.push(bn(u,t.data.category,t.currency,r));let d=as(o,l);d&&d.costs!==null&&i.push(e("current.fixed",{amount:_(d.costs,t.currency,r,2)})),d&&d.credits!==null&&i.push(e("current.credits",{amount:_(d.credits,t.currency,r,2)}))}let s=lt(n,t.today);if(s){let l=s.interval_months??1,u=_(s.amount,t.currency,r,2);i.push(l===1?e("current.advance",{amount:u}):e("current.advance_every",{amount:u,count:l}))}let a=Dt(t.overview?.monthly_cost);if(a){let l=_(a.amount,t.currency,r,0);i.push(`${e(a.income?"overview.cost_income":"overview.cost",{amount:l})}${yn(a,t.data.category)?` (${e("overview.fixed_only")})`:""}`)}return i}function $l(t,n){let e=t.t;if(n.end)return e("current.ends",{date:y(n.end,t.locale)});let r=t.overview?.contract,o=r&&(!n.contract_key||r.contract_key===n.contract_key)?r?.next_possible_end??null:null,s=[];if(n.renewal==="none")o&&s.push(e("current.ends",{date:y(o,t.locale)}));else if(n.notice_period){let a=vl(n.notice_period,e);s.push(o?e("current.cancellable",{notice:a,date:y(o,t.locale)}):e("current.cancellable_notice",{notice:a}))}return n.renewal==="fixed"&&n.renewal_months&&s.push(n.renewal_months===1?e("current.renews_one"):e("current.renews",{count:n.renewal_months})),s.length?s.join(" · "):null}function _l(t,n){let e=ke(n,t.today);if(!e||e.components.length===0)return m;let r=t.t,i=O(t.data.tax_periods,e.valid_from);return c`<details class="price-detail" @toggle=${F}>
    <summary aria-expanded="false"><span class="summary-text">${r("current.price_detail")}</span>${P()}</summary>
    <ul class="components">
      ${e.components.map(o=>c`<li>
          <span>${An(o,r)}</span>
          <span class="num">${Mn(o,i,t.data.category,r,t.currency,t.locale)}</span>
        </li>`)}
    </ul>
    <p class="muted flush">${r("common.from_date",{date:y(e.valid_from,t.locale)})}</p>
  </details>`}function wl(t,n,e){let r=t.t,i=ke(n,t.today),o=i?n.price_periods.indexOf(i):-1;return De([{label:r("action.edit_contract"),run:()=>t.open({kind:"contract",index:e})},{label:r("action.correct_price"),run:()=>t.open({kind:"price_period",contract:e,index:o}),disabled:o<0},{label:r("action.add_bonus"),run:()=>t.open({kind:"bonus",contract:e,index:-1},!0)},{label:r("action.delete_contract"),run:()=>t.remove({kind:"contract",index:e}),danger:!0}],`${r("common.actions")}: ${X(n)}`)}function ps(t,n){let e=us.map(r=>({label:t.t(`task.${r}`),run:()=>t.task(r,{contract:n})}));return c`<div class="capture">
    <household-contracts-menu .text=${t.t("task.capture")} .items=${e}></household-contracts-menu>
  </div>`}function kl(t,n){return t.narrow?m:c`<div class="tasks">
    ${us.map(e=>c`<button data-task=${e} @click=${()=>t.task(e,{contract:n})}>${t.t(`task.${e}`)}</button>`)}
  </div>`}function ms(t,n,e){let r=t.t,i=xl(t,n),o=$l(t,n);return c`<section class="card current" aria-labelledby="current-h">
    <div class="section-head">
      <h2 id="current-h">${r("current.title")}</h2>
      ${wl(t,n,e)}
    </div>
    ${yl(t,n)}
    ${i.length?c`<p class="line2">${i.join(" · ")}</p>`:m}
    ${_l(t,n)}
    ${o?c`<p class="line3">${o}</p>`:m}
    ${kl(t,e)} ${qr(t)}
    <details class="entries" @toggle=${F}>
      <summary aria-expanded="false"><span class="summary-text">${r("current.entries")}</span>${P()}</summary>
      ${Dn(t,n,e)}
    </details>
  </section>`}function hs(t,n){let e=t.t,r=O(t.data.tax_periods,t.today);return c`<section class="card empty" aria-labelledby="empty-h">
    <h2 id="empty-h">${e("current.empty")}</h2>
    <button class="primary" @click=${()=>t.task("new_contract")}>${e("task.first_contract")}</button>
    <p class="muted">
      ${r===null?e("advanced.no_rate"):e("advanced.rate",{rate:H(r,t.locale)})}
      <button class="link" @click=${n}>${e("action.change")}</button>
    </p>
    ${qr(t)}
  </section>`}var Cl=new Set(["electricity","gas","heat"]),Sl=new Set(["electricity","gas","heat","water"]);function bs(t){let n=(e,r)=>({kind:e,basis:r,taxed:!0,label:null,text:""});return Sl.has(t)?[n("unit_price","per_unit"),n("base_fee","per_month")]:t==="electricity_feed_in"?[n("unit_price","per_unit")]:t==="insurance"?[n("base_fee","per_year")]:[n("base_fee","per_month")]}function Fn(t){return{kind:t,basis:qe(t)[0],taxed:!0,label:null,text:""}}function Tl(t,n,e,r){if(t===null)return"";if(Re(e))return Ee(t).replace(".",r);let i=te(n,e)?ye(t):t;return i===null?"":ve(i).replace(".",r)}function vs(t,n,e,r,i=!1){return t.components.map(o=>{let s=Tl(q(o,e).gross,n,o.kind,r);return{kind:o.kind,basis:o.basis,taxed:o.taxed!==!1,label:o.label??null,text:i?"":s,old:o,oldText:s}})}function ut(t,n){if(t.text.trim()==="")return{euros:null,problem:"required"};let e=N(t.text);return e.problem==="invalid_value"||e.value===null?{euros:null,problem:"invalid_value"}:te(n,t.kind)?(e.value.includes(".")?e.value.length-e.value.indexOf(".")-1:0)>ee?{euros:null,problem:"too_many_decimals"}:{euros:gn(e.value),problem:null}:e.problem?{euros:null,problem:e.problem}:{euros:e.value,problem:null}}function ys(t,n,e=!1){let r=[],i=[];return t.forEach((o,s)=>{let a={kind:o.kind,basis:o.basis,taxed:o.taxed,label:o.kind==="other_fixed"?o.label:null};if(o.old&&o.oldText!==void 0&&o.text===o.oldText&&!e){r.push({...R(o.old),...a,...Rl(o.old)});return}let{euros:l,problem:u}=ut(o,n);if(u||l===null){i.push({index:s,code:u??"invalid_value"});return}r.push(e||!o.taxed?{...a,net:l}:{...a,gross:l,includes_tax:!0})}),{components:r,problems:i}}function Rl(t){let n={};return t.net!==void 0&&(n.net=t.net),t.gross!==void 0&&(n.gross=t.gross),t.includes_tax!==void 0&&(n.includes_tax=t.includes_tax),n}function xs(t,n,e){let r=!1,i=!1;for(let o of t){if(!o.old||o.text===o.oldText)continue;let s=q(o.old,e).gross,{euros:a}=ut(o,n);if(s===null||a===null)continue;let l=fn(a,s);if(l===null)continue;let u=Number(s)<0?-1:1;l*u>0&&(r=!0),l*u<0&&(i=!0)}return r&&!i?"increase":i&&!r?"decrease":""}function $s(t,n,e,r){let i=ke(t.contracts[n],e);return i?vs(i,t.category,O(t.tax_periods,i.valid_from),r):bs(t.category)}function _s(t,n,e,r){if(!t.contracts[n]||!e.effective||!e.received||!e.kind)return null;let{components:o,problems:s}=ys(e.rows,t.category,e.net);if(s.length)return null;let a=!e.reshaped&&!e.net&&e.rows.every(d=>d.old&&d.text===d.oldText),l={received:e.received,effective:e.effective,kind:e.kind,special_cancellation:e.special===""?null:e.special==="yes",period_id:null},u=t;if(!(e.kind==="terms"&&a)){let d={period_id:r,valid_from:e.effective,valid_to:null,components:o};u=xe(u,{kind:"price_period",contract:n,index:-1},d).data,l.period_id=r}return xe(u,{kind:"notice",contract:n,index:-1},l).data}function El(t,n){if(!n?.valid_from)return t;let e=n.interval_months??1,r=In(t,n);for(let i=0;r<=t&&i<24;i+=1)r=In(Rt(r,e),n);return r}function ws(t,n){let e=t?lt(t,n):null;return{amount:"",from:El(n,e),interval:e?.interval_months??1,inArrears:e?.in_arrears??!1}}function ks(t,n,e){let r=N(e.amount,"min0");if(!t.contracts[n]||!e.from||r.value===null||r.problem)return null;let i={valid_from:e.from,amount:r.value,interval_months:e.interval,in_arrears:e.inArrears};return xe(t,{kind:"advance",contract:n,index:-1},i).data}function Cs(t,n,e,r,i){let o=xe(t,{kind:"bill",contract:n,index:e},r).data;if(!i)return o;let s=ct(o,n,r);return s.state!=="ready"||s.contract===null||!s.advance?o:xe(o,{kind:"advance",contract:s.contract,index:-1},s.advance).data}var Il=["renewal","renewal_notice","renewal_months","special_preset","special_window","billing_months"];function fs(t){let n=Number(t.number);return t.number.trim()&&Number.isInteger(n)&&n>0?{number:n,unit:t.unit}:null}function gs(t,n){let e=t??n;return{number:String(e.number),unit:e.unit}}function Ln(t,n){return Ve(t,n)}function Al(t,n){let e=null;for(let r of t.contracts)r.start<=n&&(e===null||r.start>e.start)&&(e=r);return e}function Ss(t,n,e,r){let i=Ln(t,n),o=i!==null?t.contracts[i]:null,s=o??Al(t,n),a=o?o.end??He(o)??e??"":"",l=s?ke(s,n)??s.price_periods.at(-1)??null:null,u=l?O(t.tax_periods,l.valid_from):null,d=o?lt(o,n):null,p=a?ge(a,1):n;return{predecessorEnd:a,supplier:"",tariff:"",start:p,termMode:"months",term:"",notice:gs(s?.notice_period,{number:1,unit:"months"}),guaranteeUntil:"",net:!1,rows:l?vs(l,t.category,u,r,!0):bs(t.category),advanceAmount:"",advanceFrom:p,advanceInterval:d?.interval_months??1,renewal:s?.renewal??"indefinite",renewalNotice:gs(s?.renewal_notice,{number:1,unit:"months"}),renewalMonths:s?.renewal_months?String(s.renewal_months):"",guaranteeType:s?.guarantee_type??(Cl.has(t.category)?"restricted":""),specialPreset:s?.special_preset??"",billingMonths:String(s?.billing_months??12)}}function Ts(t,n,e){if(!e.supplier.trim()||!e.start)return null;let{components:r,problems:i}=ys(e.rows,t.category,e.net);if(i.length)return null;let o=R(t),s=Ln(t,n);if(s!==null){if(!e.predecessorEnd)return null;let d=o.contracts[s];d.end=e.predecessorEnd,d.outcome||(d.outcome="switched")}let a=s!==null?t.contracts[s]:null,l={supplier:e.supplier.trim(),tariff:e.tariff.trim()||null,start:e.start,renewal:e.renewal||"indefinite",notice_period:fs(e.notice),guarantee_until:e.guaranteeUntil||null,guarantee_type:e.guaranteeUntil&&e.guaranteeType?e.guaranteeType:null,price_periods:[{valid_from:e.start,valid_to:null,components:r}],notices:[],bonuses:[],advances:[],bills:[]};for(let d of Il){let p=a?.[d];p!=null&&(l[d]=R(p))}e.termMode==="date"?l.first_term_end=e.term||null:l.minimum_term=e.term.trim()?Number(e.term):null,l.renewal_notice=e.renewal==="indefinite"?fs(e.renewalNotice):null,l.renewal_months=e.renewal==="fixed"&&e.renewalMonths.trim()?Number(e.renewalMonths):null,l.special_preset=e.specialPreset||null,e.billingMonths.trim()&&(l.billing_months=Number(e.billingMonths));let u=N(e.advanceAmount,"min0");if(u.value!==null&&!u.problem)l.advances.push({valid_from:e.advanceFrom||e.start,amount:u.value,interval_months:e.advanceInterval,in_arrears:!1});else if(u.problem)return null;return xe(o,{kind:"contract",index:-1},l).data}function Rs(t,n,e){if(!t.contracts[n]||!e)return null;let r=R(t);return r.contracts[n].end=e,r.contracts[n].outcome||(r.contracts[n].outcome="cancelled"),r}function Es(t,n){let e=t.bonuses.map((r,i)=>({bonus:r,index:i})).filter(({bonus:r})=>!r.received);return(e.find(({bonus:r})=>r.expected===n)??e[0])?.index??-1}function Is(t,n,e,r){if(!t.contracts[n]?.bonuses[e]||!r)return null;let i=R(t);return i.contracts[n].bonuses[e].received=r,i}function Hr(t,n){return t(`deadline_kind.${n}`)}function As(t,n,e,r){if(!t)return[];let i=[],o=s=>typeof s.annual_cost_change=="number"?` · ${n("effect.annual",{amount:Te(s.annual_cost_change,r,e)})}`:"";for(let s of t.added??[])s.date&&i.push(n("effect.added",{kind:Hr(n,s.kind),date:y(s.date,e)})+o(s));for(let s of t.changed??[]){let a=s.previous?.date??null;!s.date||!a||a===s.date||i.push(n("effect.moved",{kind:Hr(n,s.kind),date:y(s.date,e),previous:y(a,e)})+o(s))}for(let s of t.removed??[])s.date&&i.push(n("effect.removed",{kind:Hr(n,s.kind),date:y(s.date,e)}));return i}function Ms(t,n,e,r){let i=As(t.validation?.deadlines,n,e,r),o=[];t.saveError&&o.push(B(t.saveError,n)),t.validateError&&o.push(`${n("status.validate_failed")}: ${B(t.validateError,n)}`);for(let s of t.general)o.push(s.message||s.code);return c`<div class="form-notes">
    ${t.stale?c`<p class="banner" role="alert">${n("form.stale")}</p>`:m}
    ${o.length?c`<ul class="messages" role="alert">${o.map(s=>c`<li>${s}</li>`)}</ul>`:m}
    <div class="effects" role="status" aria-live="polite">
      ${i.length?c`<ul>${i.map(s=>c`<li>${s}</li>`)}</ul>`:t.validating?c`<span class="muted">${n("status.checking")}</span>`:m}
    </div>
  </div>`}function Ds(t,n,e,r){return[n("service.saved"),...As(t,n,e,r)].join(" ")}var Ps=["more"],Ml=" · ";function Dl(t,n){return n.trim()==="1"?t("contract.month_one"):t("contract.months",{count:n.trim()})}function Fs(t,n,e,r){let i=u=>String(n[u]??"").trim(),o=[];i("end")&&o.push(e("summary.ends",{date:y(i("end"),r)})),i("renewal")&&o.push(e(`option.renewal.${i("renewal")}`));let s=i("billing_months"),a=s===""||s==="12"?e("summary.yearly"):e("summary.billing_every",{period:Dl(e,s)}),l=i("billing_first_end")?e("summary.first_end",{date:y(i("billing_first_end"),r)}):e("summary.from_start");return o.push(`${a}, ${l}`),o.join(Ml)}function Pl(t,n){return n!==null&&t.cents?ye(n):n}function Ls(t,n=qe(t)[0],e=""){return{kind:t,basis:n,taxed:!0,label:"",mode:"gross",text:"",edited:!0,open:!0,cents:te(e,t)}}function Os(t,n,e,r=""){let i=n===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross",o=te(r,t.kind);return{cents:o,original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:i,text:Ns(t,i,n,o).replace(".",e),edited:!1}}function Ns(t,n,e,r=!1){let i=Tr(t,n,e);return i===""?i:r?ye(i)??i:Re(t.kind)?Ee(i):i}function Bs(t,n){if(t.edited===!1)return!0;if(!t.original||t.kind!==t.original.kind)return!1;let e=Ns(t.original,t.mode,n,t.cents);return e!==""&&be(t.text)===be(e)}function Vr(t){return{...t.original,kind:t.kind,basis:t.basis,taxed:t.taxed,label:t.kind==="other_fixed"&&t.label.trim()?t.label.trim():null}}function Bt(t,n){let e=Vr(t);if(Bs(t,n))return e;if(!t.cents)return Rr(e,t.mode,t.text,n);let r=be(t.text),i=r===null?null:gn(r);return i===null?null:Rr(e,t.mode,i,n)}function Wr(t,n){let e=Bt(t,n);if(!e)return null;let r=q(e,n);return Pl(t,t.mode==="gross"?r.net:r.gross)}function Us(t,n,e,r){if(t.mode===n)return t;let i=Wr(t,e);if(i===null)return{...t,mode:n};let o=!t.cents&&Re(t.kind)&&Bs(t,e)?Ee(i):ve(i,t.cents?ee:void 0);return{...t,mode:n,text:o.replace(".",r)}}function qs(t){if(t.text.trim()==="")return"required";let n=N(t.text);return t.cents&&!n.problem&&n.value!==null&&hn(n.value)>ee?"too_many_decimals":n.problem}function Hs(t,n){let e=Qe(t);return e.includes(n)?e:[...e,n]}function Vs(t,n){let e=qe(t);return e.includes(n)?e:[...e,n]}function Fl(t,n,e,r,i){let o=t.kind==="other_fixed"&&t.label.trim()?t.label.trim():e(`option.component_kind.${t.kind}`),s=Bt(t,n),a="–";if(s){let u=q(s,n),d=t.mode==="net"||!t.taxed?u.net:u.gross,p=t.cents&&d!==null?ye(d):null;p!==null?a=`${H(ve(p,ee),r)} ct`:d!==null&&Re(t.kind)?a=_(Ee(d),i,r,2):d!==null&&(a=_(ve(d),i,r,6))}let l=t.taxed?e(t.mode==="gross"?"price.gross":"price.net"):e("price.untaxed");return[o,e(`option.basis.${t.basis}`),`${a} ${l}`].join(" · ")}function Ll(t,n){return t.cents?ve(n,ee):Re(t.kind)?Ee(n):ve(n)}function Ws(t){let n=t.t;return c`<div class="components-list">
    ${t.rows.map((e,r)=>{let i=t.idOf(r),o=t.messagesOf(r),s=o.amountInvalid||o.own.length>0||o.found.length>0,a=!!e.open||s,l=Wr(e,t.rate),u=d=>t.onChange(r,d);return c`<details
        class="component ${s?"has-problem":""}"
        ?open=${a}
        @toggle=${d=>{F(d);let p=d.currentTarget.open;p!==a&&u({open:p})}}
      >
        <summary aria-expanded=${ne(a)}>
          <span class="component-line">${Fl(e,t.rate,n,t.locale,t.currency)}</span>${P()}
        </summary>
        <div class="component-body" role="group" aria-label=${n("price.component_n",{n:r+1})}>
          <div class="component-grid">
            <div class="field">
              <label for="${i}-kind">${n("field.kind")}</label>
              <select
                id="${i}-kind"
                @change=${d=>{let p=d.target.value,h=qe(p);u({kind:p,basis:h.includes(e.basis)?e.basis:h[0],cents:te(t.category,p)})}}
              >
                ${Hs(t.category,e.kind).map(d=>c`<option value=${d} ?selected=${e.kind===d}>${n(`option.component_kind.${d}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for="${i}-basis">${n("field.basis")}</label>
              <select id="${i}-basis" @change=${d=>u({basis:d.target.value})}>
                ${Vs(e.kind,e.basis).map(d=>c`<option value=${d} ?selected=${e.basis===d}>${n(`option.basis.${d}`)}</option>`)}
              </select>
            </div>
          </div>
          <div class="amount-row">
            <div class="field">
              <label for="${i}-amount">${e.cents?`${n("field.amount")} (ct/${nt(t.category)})`:n("field.amount")} *</label>
              <input
                id="${i}-amount"
                inputmode="decimal"
                aria-required="true"
                aria-invalid=${o.amountInvalid?"true":"false"}
                aria-describedby=${o.amountInvalid?`${i}-amount-msg`:`${i}-amount-other`}
                .value=${e.text}
                @input=${d=>u({text:d.target.value,edited:!0})}
              />
            </div>
          </div>
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?c`${e.mode==="gross"?n("price.net"):n("price.gross")}:
                ${l===null?"–":H(Ll(e,l),t.locale)}`:n("price.untaxed")}</span
          >
          <details class="more" ?open=${e.kind==="other_fixed"} @toggle=${F}>
            <summary aria-expanded=${ne(e.kind==="other_fixed")}>${n("group.more")}${P()}</summary>
            <div>
              ${J({id:`${i}-mode`,label:n("field.entry_mode"),own:[],found:[],value:e.taxed?e.mode:"",disabled:!e.taxed,options:[["gross",n("price.gross_short")],["net",n("price.net_short")]],onChange:d=>t.onMode(r,d)})}
              <label class="check"
                ><input
                  type="checkbox"
                  id="${i}-taxed"
                  .checked=${e.taxed}
                  @change=${d=>u({taxed:d.target.checked})}
                />${n("field.taxed")}</label
              >
              ${e.kind==="other_fixed"?c`<div class="field">
                    <label for="${i}-label">${n("field.component_label")}</label>
                    <input
                      id="${i}-label"
                      maxlength=${100}
                      .value=${e.label}
                      @input=${d=>u({label:d.target.value})}
                    />
                  </div>`:m}
            </div>
          </details>
          <div class="actions">
            <button type="button" class="small danger" @click=${()=>t.onRemove(r)}>${n("action.remove_component")}</button>
          </div>
          ${we(`${i}-amount-msg`,o.own,o.found)}
        </div>
      </details>`})}
  </div>`}var le=$`
  form {
    display: grid;
    gap: 16px;
  }
  .field {
    display: grid;
    gap: 4px;
    align-content: start;
    min-width: 0;
  }
  label,
  legend {
    font-size: var(--ha-font-size-s, 13px);
    color: var(--secondary-text-color);
  }
  /* The label and its info button on one line; the button's 44 px hit area
     reaches into the space around it instead of making the line taller. */
  .label-row {
    display: flex;
    align-items: center;
    gap: 2px;
    min-height: 20px;
  }
  button.info {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    margin: -12px -10px -12px -6px;
    padding: 12px;
    color: var(--secondary-text-color);
  }
  button.info[aria-expanded="true"] {
    color: var(--primary-color);
  }
  fieldset {
    border: 1px solid var(--divider-color);
    border-radius: var(--hc-field-radius, 4px);
    padding: 8px 12px 12px;
    margin: 0;
    min-width: 0;
  }
  /* Two controls side by side, such as a number and its unit: the unit
     select as wide as its longest option ("Wochen", "months"), the number
     taking the rest; where both do not fit, the select moves below the
     number instead of being cut (T-CFG-25). */
  .pair {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .pair > input {
    flex: 1 1 4.5em;
    width: auto;
    min-width: 0;
  }
  .pair > select {
    flex: 0 0 auto;
    width: auto;
    max-width: 100%;
  }
  /* Fields side by side where there is room, one column on a phone. */
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
    gap: 12px 16px;
    align-items: start;
  }
  .check {
    display: flex;
    gap: 8px;
    align-items: center;
    min-height: var(--hc-touch-min, 40px);
    color: var(--primary-text-color);
    font-size: var(--hc-font-m, 14px);
  }
  .hint {
    font-size: var(--hc-font-s, 12px);
    color: var(--secondary-text-color);
  }
  .messages {
    margin: 0;
    padding: 0;
    list-style: none;
    color: var(--error-color);
    font-size: var(--ha-font-size-s, 13px);
  }

  /* The segmented toggle: radio buttons drawn as joined segments (CFG-26). */
  fieldset.segmented-field {
    border: 0;
    padding: 0;
    display: grid;
    gap: 4px;
  }
  fieldset.segmented-field > legend {
    padding: 0;
    margin-bottom: 4px;
  }
  .segmented {
    display: inline-flex;
    width: fit-content;
    max-width: 100%;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-button-border-radius, 18px);
    overflow: hidden;
  }
  .segment {
    position: relative;
    display: flex;
    color: var(--primary-text-color);
    font-size: var(--hc-font-m, 14px);
  }
  .segment + .segment {
    border-inline-start: 1px solid var(--divider-color);
  }
  .segment input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }
  .segment span {
    display: flex;
    align-items: center;
    min-height: var(--hc-touch-min, 40px);
    padding: 0 16px;
    white-space: nowrap;
  }
  .segment input:checked + span {
    background: var(--primary-color);
    color: var(--text-primary-color, var(--card-background-color));
  }
  .segment input:focus-visible + span {
    outline: 2px solid var(--primary-color);
    outline-offset: -3px;
  }
  .segment input:disabled + span {
    opacity: 0.5;
  }
  .segment input[aria-invalid="true"] + span {
    color: var(--error-color);
  }

  /* A collapsible group with its summary line (CFG-27). */
  details.group {
    border: 1px solid var(--divider-color);
    border-radius: var(--hc-field-radius, 4px);
  }
  details.group.has-problem {
    border-color: var(--error-color);
  }
  details.group > summary {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: var(--hc-touch-min, 40px);
    padding: 6px 8px 6px 12px;
  }
  .group-text {
    flex: 1;
    min-width: 0;
    display: grid;
  }
  .group-title {
    font-weight: 500;
  }
  .group-summary {
    font-size: var(--hc-font-s, 12px);
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  details[open] > summary .group-summary {
    display: none;
  }
  .group-body {
    display: grid;
    gap: 16px;
    padding: 4px 12px 12px;
  }

  /* A price component: one line, tapped open to its editor (CFG-27). */
  .components-list {
    display: grid;
    gap: 8px;
  }
  details.component {
    border: 1px solid var(--divider-color);
    border-radius: var(--hc-field-radius, 4px);
  }
  details.component.has-problem {
    border-color: var(--error-color);
  }
  details.component > summary {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: var(--hc-touch-min, 40px);
    padding: 6px 8px 6px 12px;
  }
  .component-line {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .component-body {
    display: grid;
    gap: 12px;
    padding: 4px 12px 12px;
  }
  .component-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));
    gap: 8px 12px;
    align-items: end;
  }
  .amount-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
    align-items: end;
  }
  .amount-row > .field {
    flex: 1 1 140px;
  }
  details.more > summary {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: var(--hc-touch-min, 40px);
    color: var(--primary-color);
  }
  details.more > div {
    display: grid;
    gap: 8px;
  }
  .buttons {
    padding-top: 8px;
  }
`;var Ol=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_months","billing_first_end","billing_months","outcome","special_cancellation"]),Nl=0,zr=class extends w{constructor(){super();this.uid=`f${Nl+=1}`;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new _e;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel="",this.heading="",this.wide=!1,this.openGroups=[],this.asking=!1,this.notes=m,this.busy=!1}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},wide:{attribute:!1},openGroups:{attribute:!1},notes:{attribute:!1},busy:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0},asking:{state:!0}}}static{this.styles=[T,le,$`
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .grid > .wide-field {
        grid-column: 1 / -1;
      }
      fieldset.components {
        display: grid;
        gap: 8px;
      }
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)){if(this.initialized=!0,this.groups=new _e(this.openGroups),this.values=Oo(this.kind,this.item,this.context.decimalSign),this.kind==="price_period"){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(r=>Os(r,e,this.context.decimalSign,this.context.category))}this.opened=this.snapshot()}}snapshot(){return JSON.stringify([this.values,this.rows.map(e=>[e.kind,e.basis,e.taxed,e.label,e.mode,e.text])])}get dirty(){return this.initialized&&this.snapshot()!==this.opened}rate(e){return O(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:r}=No(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),o=[];this.rows.forEach((s,a)=>{let l=s.edited===!1?null:qs(s);l&&r.push({field:`components[${a}].amount`,code:l}),o.push(Bt(s,i)??Vr(s))}),e.components=o}return{item:e,problems:r}}changed(){let{item:e,problems:r}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:r},bubbles:!0,composed:!0}));let i=this.dirty;i!==this.reportedDirty&&(this.reportedDirty=i,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:i},bubbles:!0,composed:!0})))}setValue(e,r){this.values={...this.values,[e]:r},this.changed()}submit(e){if(e.preventDefault(),this.busy)return;this.submitted=!0;let{item:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return m;let e=this.t,r=this.submitted?this.build().problems:[],i=`${this.uid}-form`;return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} ?wide=${this.wide} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${i} @submit=${this.submit} novalidate>
          ${this.renderMessages(this.findings.get(null)??[],[])} ${this.renderFields(r)}
        </form>
        ${this.notes}
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${i} class="primary" ?disabled=${this.busy}>
          ${this.busy?e("status.saving"):this.submitLabel||e("action.save")}
        </button>
      </household-contracts-dialog>
      ${this.asking?Ie(e,()=>this.asking=!1,()=>this.cancel()):m}`}renderFields(e){let r=this.t,i=Sn[this.kind].filter(u=>!u.visible||u.visible(this.values)),o=[],s=[],a=()=>{s.length&&o.push(c`<div class="grid">${s}</div>`),s=[]};for(let u of i.filter(d=>!d.group))u.type==="components"?(a(),o.push(this.renderField(u,e))):s.push(this.renderField(u,e));a();let l=Ps.filter(u=>i.some(d=>d.group===u)).map(u=>{let d=i.filter(h=>h.group===u),p=d.some(h=>this.hasMessages(h.name,e));return re({id:u,title:r(`group.${u}`),summary:Fs(u,this.values,r,this.context.locale),open:this.groups.isOpen(u,p),problem:p,onToggle:h=>{this.groups.set(u,h),this.requestUpdate()},content:c`<div class="grid">${d.map(h=>this.renderField(h,e))}</div>`})});return c`${o}${l}`}hasMessages(e,r){if(r.some(i=>i.field===e))return!0;for(let[i,o]of this.findings)if(o.length&&i!==null&&(i===e||i.startsWith(`${e}.`)||i.startsWith(`${e}[`)))return!0;return!1}messagesFor(e,r){return{server:this.findings.get(e)??[],own:r.filter(i=>i.field===e)}}renderMessages(e,r,i){return e.length===0&&r.length===0?m:c`<ul class="messages" id=${i??m} role="alert">
      ${r.map(o=>c`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${e.map(o=>c`<li>${o.message||o.code}</li>`)}
    </ul>`}renderField(e,r){let i=this.t,{server:o,own:s}=this.messagesFor(e.name,r),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:s.map(u=>i(`problem.${u.code}`)),found:o,help:Ol.has(e.name)?i(`help.${e.name}`):void 0,helpLabel:i("action.help")},l=this.values[e.name];switch(e.type){case"components":return this.renderComponents(r);case"boolean":return Me({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:l===!0,onChange:u=>this.setValue(e.name,u)});case"segmented":return J({...a,value:String(l??""),options:this.optionsFor(e),onChange:u=>this.setValue(e.name,u)});case"select":case"tristate":return Y({...a,value:String(l??""),options:this.optionsFor(e),onChange:u=>this.setValue(e.name,u)});case"duration":{let u=l??{number:"",unit:"months"};return Nt({...a,number:u.number??"",unit:u.unit,units:rn.map(d=>[d,i(`unit.${d}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:d=>this.setValue(e.name,{...u,...d})})}default:return S({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(l??""),min:e.type==="date"?Je:e.type==="integer"?e.min:void 0,max:e.type==="date"?Xe:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:u=>this.setValue(e.name,u)})}}optionsFor(e){let r=this.t;if(e.type==="tristate")return[["",r("option.default")],["yes",r("option.yes")],["no",r("option.no")]];if(e.name==="period_id"){let o=this.context.periods??[];return[["",r("option.none")],...o.filter(s=>s.period_id).map(s=>[s.period_id,r("notice.period_option",{from:s.valid_from})])]}let i=(e.options??[]).map(o=>[String(o),r(`option.${e.name}.${o}`)]);if(e.empty){let o=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",r(o)])}return i}setRow(e,r){let i=this.rows.slice();i[e]={...i[e],...r},this.rows=i,Object.keys(r).some(o=>o!=="open")&&this.changed()}switchMode(e,r){this.setRow(e,Us(this.rows[e],r,this.rate(this.values),this.context.decimalSign))}addComponent(){let e=Qe(this.context.category)[0];this.rows=[...this.rows,Ls(e,void 0,this.context.category)],this.changed()}removeComponent(e){this.rows=this.rows.filter((r,i)=>i!==e),this.changed()}rowMessages(e,r){let i=`components[${e}]`,o=this.messagesFor(`${i}.amount`,r),s=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:o.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...s,...o.server],amountInvalid:o.own.length+o.server.length>0}}renderComponents(e){let r=this.t,i=this.rate(this.values),{server:o,own:s}=this.messagesFor("components",e);return c`<fieldset class="components">
      <legend>${r("field.components")}</legend>
      ${i===null?c`<p class="hint">${r("price.no_tax_rate")}</p>`:c`<p class="hint">${r("price.tax_rate",{rate:H(i,this.context.locale)})}</p>`}
      ${Ws({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,currency:this.context.currency,t:r,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,l)=>this.setRow(a,l),onMode:(a,l)=>this.switchMode(a,l),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${r("action.add_component")}</button>
      </div>
      ${this.renderMessages(o,s)}
    </fieldset>`}};C("household-contracts-item-form",zr);var Bl=$`
  .marks {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .figure-list {
    display: grid;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .figure-list h3 {
    margin: 0 0 2px;
    font-size: 14px;
  }
  .figure-list dl,
  .effects {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 4px 12px;
    margin: 0;
    font-size: 14px;
  }
  .figure-list dt,
  .effects dt {
    color: var(--secondary-text-color);
  }
  .effects dd {
    margin: 0;
    font-variant-numeric: tabular-nums;
  }
`,Ul=0,Kr=class extends w{constructor(){super();this.viewport=new V(this);this.uid=`bc${Ul+=1}`;this.view=null,this.category="other",this.t=e=>e,this.locale="en"}static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}static{this.styles=[T,it,le,Bl,$`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(e){return e===null?"–":_(e,this.view?.currency??this.currency,this.locale)}signed(e){return Te(e,this.view?.currency??this.currency,this.locale)}quantity(e,r,i=!1){if(e===null)return"–";let o=he(Math.abs(e),r,this.locale);return!i||Math.abs(e)<1e-9?e<0?`−${o}`:o:`${e>0?"+":"−"}${o}`}deviation(e,r,i){if(!e||e.amount===null)return"–";let o=r?this.quantity(e.amount,i,!0):this.signed(e.amount);return e.percent===null?o:`${o} (${Se(e.percent,this.locale)})`}render(){let e=this.view,r=this.t;if(!e)return m;let i=e.unit,o=Go(e,this.category),s=Yo(e),a=this.locale,l=()=>{if(e.bill.consumptionUnit==="kWh"){let p=this.quantity(e.bill.consumption,"kWh");return e.bill.consumptionInUnit===null?p:`${p} = ${this.quantity(e.bill.consumptionInUnit,i)}`}return this.quantity(e.bill.consumption,i)},u=Ke(`${this.uid}-note`,r("billing.compare.note"),r("action.help")),d=o.map(p=>{let h=p.key==="consumption"?l():p.key==="balance"?this.signed(p.bill):p.key==="costs_at_billed_consumption"?"":this.money(p.bill),f=p.quantity?e.bill.consumptionUnit==="kWh"&&e.own.consumptionKwh!==null?`${this.quantity(p.own,i)} = ${this.quantity(e.own.consumptionKwh,"kWh")}`:this.quantity(p.own,i):p.key==="balance"?this.signed(p.own):this.money(p.own),b=p.key==="costs_at_billed_consumption"||p.key==="credits"?"":this.deviation(p.deviation,p.quantity,i),g=c`${r(`billing.row.${p.key}`)}${p.key==="balance"&&e.bill.balanceDerived?c` <span class="badge">${r("billing.mark.derived_short")}</span>`:m}`;return{key:p.key,label:g,bill:h,own:f,deviation:b}});return c`
      ${e.range?c`<p class="hint flush">
            ${r(e.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:y(e.range.first,a),last:y(e.range.last,a)})}
            ${e.own.instalments!==null?c` · ${r("billing.compare.instalments",{count:e.own.instalments})}`:m}
          </p>`:m}
      ${s.length?c`<div class="marks">${s.map(p=>c`<span class="badge warning">${r(`billing.mark.${p.key}`,p.values)}</span>`)}</div>`:m}
      ${this.viewport.narrow?this.renderList(d):this.renderTable(d)}
      <dl class="effects">
        <dt>${r("billing.compare.consumption_effect")}</dt>
        <dd>${this.signed(e.deviation.consumptionEffect)}</dd>
        <dt>${r("billing.compare.price_effect")}</dt>
        <dd>${this.signed(e.deviation.priceEffect)}</dd>
      </dl>
      ${u.button} ${u.text}
    `}renderTable(e){let r=this.t;return c`<div class="table-wrap">
      <table>
        <caption class="visually-hidden">${r("billing.compare.title")}</caption>
        <thead>
          <tr>
            <th scope="col"><span class="visually-hidden">${r("billing.compare.figure")}</span></th>
            <th scope="col" class="num">${r("billing.compare.bill")}</th>
            <th scope="col" class="num">${r("billing.compare.own")}</th>
            <th scope="col" class="num">${r("billing.compare.deviation")}</th>
          </tr>
        </thead>
        <tbody>
          ${e.map(i=>c`<tr>
              <th scope="row">${i.label}</th>
              <td class="num">${i.bill}</td>
              <td class="num">${i.own}</td>
              <td class="num">${i.deviation}</td>
            </tr>`)}
        </tbody>
      </table>
    </div>`}renderList(e){let r=this.t,i=(o,s)=>s?c`<dt>${o}</dt><dd>${s}</dd>`:m;return c`<ul class="figure-list" aria-label=${r("billing.compare.title")}>
      ${e.map(o=>c`<li>
          <h3>${o.label}</h3>
          <dl>
            ${i(r("billing.compare.bill"),o.bill)} ${i(r("billing.compare.own"),o.own)}
            ${i(r("billing.compare.deviation"),o.deviation)}
          </dl>
        </li>`)}
    </ul>`}};C("household-contracts-bill-comparison",Kr);var ql=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),Hl=new Set(["total","credits"]),Vl=0,Wl=$`
  .field {
    align-content: start;
  }
  fieldset {
    display: grid;
    gap: 8px;
  }
  /* The comparison's one line at the end of the form (CFG-29). */
  .compare-line {
    border: 1px solid var(--divider-color);
    border-radius: var(--hc-field-radius, 4px);
    padding: 8px 12px;
  }
  .compare-line > summary {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: var(--hc-touch-min, 40px);
  }
  div.compare-line {
    flex-wrap: wrap;
    display: flex;
    gap: 4px 8px;
    align-items: baseline;
  }
  .compare-label {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    align-items: baseline;
  }
  .compare-title {
    font-weight: 500;
  }
  .compare-text {
    flex: 1;
    min-width: 0;
  }
  details.compare-line[open] > household-contracts-bill-comparison {
    margin-top: 8px;
  }
`,jr=class extends w{constructor(){super();this.inputKey="";this.requested=null;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new _e;this.uid=`b${Vl+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.notes=m,this.busy=!1,this.take=!0,this.heading="",this.asking=!1,this.form=Or({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new st({request:e=>(this.requested=e,this.pending=!0,tn(this.ws,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=B(e,this.t,Rn)},keyOf:e=>e.key})}static{this.properties={ws:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},notes:{attribute:!1},busy:{attribute:!1},take:{attribute:!1},form:{state:!0},asking:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[T,le,Wl]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=Or(this.item,this.decimalSign),this.opened=JSON.stringify(this.form))}get dirty(){return this.initialized&&JSON.stringify(this.form)!==this.opened}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}offersTake(){return String(this.form.new_advance??"").trim()!==""&&String(this.form.new_advance_from??"").trim()!==""}takes(){return this.offersTake()&&this.take}setTake(e){this.take=e;let{bill:r,problems:i}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:r,problems:i,take:this.takes()},bubbles:!0,composed:!0}))}build(){return Vo(this.item,this.form,this.context)}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r]));let{bill:i,problems:o}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:o,take:this.takes()},bubbles:!0,composed:!0})),this.schedule(i,o);let s=this.dirty;s!==this.reportedDirty&&(this.reportedDirty=s,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:s},bubbles:!0,composed:!0})))}schedule(e,r){let{key:i,request:o}=jo(e,r,this.contractId,this.comparer.answeredKey);if(this.inputKey=i,o===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:o})}onResult(e){this.pending=!1,this.error=null;let r=En(e),i=this.requested?.key??"";if(!r.valid){this.compareFindings=zo(r.findings);return}this.compareFindings=new Map,this.result=r,this.resultKey=i}submit(e){if(e.preventDefault(),this.busy)return;this.submitted=!0;let{bill:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r,take:this.takes()},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(r=>this.touched.has(r.field)||r.code!=="required")}serverFindings(){let e=Ko(this.findings);for(let[r,i]of this.compareFindings)e.set(r,[...e.get(r)??[],...i]);return e}state(e,r,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:r.filter(o=>o.field===e).map(o=>this.t(o.code==="direction_required"?"billing.problem.direction_required":`problem.${o.code}`)),found:Ks(i.get(e)??[]),help:ql.has(e)?this.t(`billing.help.${e}`):void 0,helpVisible:Hl.has(e),helpLabel:this.t("action.help")}}messages(e,r,i){let o=this.state(e,r,i);return we(`${o.id}-msg`,o.own,o.found)}invalid(e,r,i){return r.some(o=>o.field===e)||(i.get(e)?.length??0)>0}input(e,r,i,o,s={}){let a=this.state(e,i,o);return S({...a,label:s.label??a.label,required:s.required,type:r,value:String(this.form[e]??""),min:r==="date"?s.min??Je:void 0,max:r==="date"?s.max??Xe:void 0,onInput:l=>this.change({[e]:l},e)})}render(){let e=this.t,r=this.problems(),i=this.serverFindings(),o=this.context.category,s=o==="electricity_feed_in",a=ge(this.today??et(),-1),l=Ks(i.get(null)??[]),u=Lr(this.context),d=u&&this.form.consumption_unit==="kWh"?"kWh":this.unit,p=`${this.uid}-form`,h=zs.some(f=>this.invalid(f,r,i));return c`<household-contracts-dialog open wide .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
      <form id=${p} @submit=${this.submit} novalidate>
        ${l.length?c`<ul class="messages" role="alert">${l.map(f=>c`<li>${f.message||f.code}</li>`)}</ul>`:m}
        <div class="grid">
          ${this.input("period_end","date",r,i,{required:!0,max:a})}
          ${this.input("total","decimal",r,i,{required:!0,label:e(s?"billing.field.total_feed_in":"billing.field.total")})}
        </div>
        ${this.renderBalance(r,i,s)}
        ${Z(o)?c`<div class="grid">
              ${this.input("consumption","decimal",r,i,{label:d?e("billing.field.consumption_in",{unit:d}):e("billing.field.consumption")})}
              ${u?J({id:`${this.uid}-unit`,label:e("billing.field.consumption_unit"),own:[],found:[],help:e("billing.help.consumption_unit"),helpVisible:!0,value:this.form.consumption_unit==="kWh"?"kWh":"m3",options:[["m3","m³"],["kWh","kWh"]],onChange:f=>this.change({consumption_unit:f==="kWh"?"kWh":"m3"},"consumption")}):m}
            </div>`:m}
        ${re({id:"details",title:e("billing.group.details"),summary:this.detailsSummary(s),open:this.groups.isOpen("details",h),problem:h,onToggle:f=>{this.groups.set("details",f),this.requestUpdate()},content:c`<div class="grid">
              ${this.input("billed_from","date",r,i,{max:a})}
              ${this.input("billed_to","date",r,i,{max:a})}
              ${this.input("issued","date",r,i)}
              ${this.input("credits","decimal",r,i)}
              ${this.input("advances","decimal",r,i,{label:e(s?"billing.field.advances_feed_in":"billing.field.advances")})}
            </div>`})}
        <div class="grid">
          ${this.input("new_advance","decimal",r,i)}
          ${this.input("new_advance_from","date",r,i,{label:e("task.from")})}
        </div>
        ${this.offersTake()?Me({id:`${this.uid}-take`,label:e("billing.field.take"),own:[],found:[],checked:this.take,onChange:f=>this.setTake(f)}):m}
        ${this.renderComparison()}
      </form>
      ${this.notes}
      <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
      <button slot="footer" type="submit" form=${p} class="primary" ?disabled=${this.busy}>
        ${this.busy?e("status.saving"):this.submitLabel||e("action.save")}
      </button>
    </household-contracts-dialog>
    ${this.asking?Ie(e,()=>this.asking=!1,()=>this.cancel()):m}`}renderBalance(e,r,i){let o=this.t,s=this.context.category,a=this.state("balance",e,r),l=`${this.uid}-balance`,u=this.invalid("balance",e,r),d={...a,help:o(i?"billing.help.balance_feed_in":"billing.help.balance")};return c`<fieldset aria-describedby="${this.uid}-balance-help${u?` ${this.uid}-balance-msg`:""}">
      <legend><span class="label-row">${o("billing.field.balance")}${ze(d)}</span></legend>
      <div class="amount-row">
        <div class="field">
          <label for=${l}>${o("billing.field.balance_amount")}</label>
          <input
            id=${l}
            inputmode="decimal"
            aria-invalid=${u?"true":"false"}
            .value=${this.form.balance}
            @input=${p=>this.change({balance:p.target.value},"balance")}
          />
        </div>
        ${J({id:`${this.uid}-direction`,label:o("billing.field.direction"),own:[],found:[],invalid:e.some(p=>p.code==="direction_required"),value:this.form.direction,options:[["refund",o(`billing.direction.${Mt("refund",s)}`)],["back_payment",o(`billing.direction.${Mt("back_payment",s)}`)]],onChange:p=>this.change({direction:p},"balance")})}
      </div>
      <span class="hint" id="${this.uid}-balance-help" hidden>${d.help}</span>
      ${this.messages("balance",e,r)}
    </fieldset>`}detailsSummary(e){let r=this.t,i=s=>r(s==="advances"&&e?"billing.field.advances_feed_in":`billing.field.${s}`),o=zs.filter(s=>String(this.form[s]??"").trim()!=="").map(i);return o.length?o.join(" · "):r("summary.none")}renderComparison(){let e=this.t,r=Xo({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=!!this.result&&this.resultKey!==this.inputKey,o=Jo(this.result,e,this.locale,this.currency),s=r?e(`billing.status.${r}`):"",a=c`<span class="compare-title">${e("billing.compare.short")}</span>
      <span class="compare-text">${o??s}</span>
      ${o&&s?c`<span class="hint">${s}</span>`:m}`;return this.result?c`<details class="compare-line ${i?"outdated":""}" @toggle=${F}>
      <summary aria-expanded=${ne(!1)}>
        <span class="compare-label" role="status" aria-live="polite">${a}</span>${P()}
      </summary>
      ${this.error?c`<p class="error-text flush" role="alert">${this.error}</p>`:m}
      <household-contracts-bill-comparison
        class=${i?"outdated":""}
        .view=${this.result}
        .category=${this.context.category}
        .t=${e}
        .locale=${this.locale}
        .currency=${this.currency}
      ></household-contracts-bill-comparison>
    </details>`:c`<div class="compare-line" role="status" aria-live="polite">
        ${a} ${this.error?c`<span class="error-text" role="alert">${this.error}</span>`:m}
      </div>`}},zs=["billed_from","billed_to","issued","credits","advances"];function Ks(t){let n=new Set;return t.filter(e=>{let r=`${e.code}|${e.message??""}`;return n.has(r)?!1:(n.add(r),!0)})}C("household-contracts-bill-form",jr);var zl=0,Gr=class extends w{constructor(){super();this.uid=`d${zl+=1}`;this.reportedDirty=!1;this.heading="",this.question="",this.label="",this.min="",this.value="",this.t=e=>e,this.notes=m,this.busy=!1,this.typed=null,this.invalid=!1,this.asking=!1}static{this.properties={heading:{attribute:!1},question:{attribute:!1},label:{attribute:!1},min:{attribute:!1},value:{attribute:!1},t:{attribute:!1},notes:{attribute:!1},busy:{attribute:!1},typed:{state:!0},invalid:{state:!0},asking:{state:!0}}}static{this.styles=[T,le]}get dirty(){return this.typed!==null&&this.typed!==this.value}onInput(e){this.typed=e.target.value,this.invalid=!1,this.dispatchEvent(new CustomEvent("hc-date-input",{detail:{value:this.typed},bubbles:!0,composed:!0}));let r=this.dirty;r!==this.reportedDirty&&(this.reportedDirty=r,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:r},bubbles:!0,composed:!0})))}submit(e){if(e.preventDefault(),this.busy)return;let r=this.typed??this.value;if(!r){this.invalid=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus());return}this.dispatchEvent(new CustomEvent("hc-date-submit",{detail:{value:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=`${this.uid}-form`,i=`${this.uid}-date`;return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${r} @submit=${this.submit} novalidate>
          <p class="flush">${this.question}</p>
          <div class="field">
            <label for=${i}>${this.label} *</label>
            <input
              id=${i}
              type="date"
              required
              aria-required="true"
              aria-invalid=${this.invalid?"true":"false"}
              min=${this.min||Je}
              max=${Xe}
              .value=${this.typed??this.value}
              @input=${this.onInput}
            />
          </div>
        </form>
        ${this.notes}
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${r} class="primary" ?disabled=${this.busy}>
          ${this.busy?e("status.saving"):e("action.save")}
        </button>
      </household-contracts-dialog>
      ${this.asking?Ie(e,()=>this.asking=!1,()=>this.cancel()):m}`}};C("household-contracts-date-dialog",Gr);function Ut(t,n){return t?new Intl.NumberFormat(n,{style:"currency",currency:t}).formatToParts(0).find(r=>r.type==="currency")?.value??t:""}function Kl(t,n,e,r,i){let o=Ut(r,i);return te(n,t.kind)?`ct/${nt(n)}`:t.kind==="unit_price"?`${o}/${nt(n)??""}`:`${o}${e(`per.${t.basis}`)}`}function js(t,n){return t.kind==="other_fixed"&&t.label?t.label:n(`option.component_kind.${t.kind}`)}function On(t){let n=t.t;return c`<div class="rows">
    ${t.rows.map((e,r)=>{let i=Kl(e,t.category,n,t.currency,t.locale),o=t.idOf(r);return S({id:o,label:`${js(e,n)} (${i}${t.net?`, ${n("price.net_short")}`:""})`,required:!0,own:t.problems.filter(s=>s.field===`rows[${r}]`).map(s=>n(`problem.${s.code}`)),found:[],help:t.previous&&e.oldText?n("task.previous",{amount:`${e.oldText} ${i}`}):void 0,helpVisible:!0,type:"decimal",value:e.text,onInput:s=>t.onText(r,s)})})}
  </div>`}function Nn(t){let{view:n}=t,e=n.t,r=Qe(n.category),i=`${t.uid}-add-kind`;return c`${Me({id:`${t.uid}-net`,label:e("task.net_entry"),own:[],found:[],checked:n.net,onChange:t.onNet})}
    <ul class="more-list" aria-label=${e("field.components")}>
      ${n.rows.map((o,s)=>c`<li>
          <span>${js(o,e)}</span>
          <button type="button" class="small danger" @click=${()=>t.onRemove(s)}>${e("action.remove_component")}</button>
        </li>`)}
    </ul>
    <div class="field">
      <label for=${i}>${e("action.add_component")}</label>
      <div class="actions">
        <select id=${i}>
          ${r.map(o=>c`<option value=${o}>${e(`option.component_kind.${o}`)}</option>`)}
        </select>
        <button
          type="button"
          class="small"
          @click=${o=>{let s=o.currentTarget.parentElement?.querySelector("select");t.onAdd(s?.value??r[0])}}
        >${e("action.add")}</button>
      </div>
    </div>`}var jl=0,Ce=class extends w{constructor(){super();this.uid=`task${jl+=1}`;this.groups=new _e;this.opened="";this.reportedDirty=!1;this.initialized=!1;this.contract=null,this.t=e=>e,this.locale="en",this.decimalSign=".",this.heading="",this.notes=m,this.busy=!1,this.submitted=!1,this.asking=!1}static{this.properties={data:{attribute:!1},contract:{attribute:!1},today:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1},decimalSign:{attribute:!1},heading:{attribute:!1},notes:{attribute:!1},busy:{attribute:!1},input:{state:!0},submitted:{state:!0},asking:{state:!0}}}static{this.styles=[T,le,$`
      .rows {
        display: grid;
        gap: 8px;
      }
      .more-list {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .more-list li {
        display: flex;
        gap: 8px;
        align-items: center;
        justify-content: space-between;
      }
    `]}wide(){return!1}willUpdate(e){super.willUpdate(e),!(this.initialized||!this.data)&&(this.initialized=!0,this.input=this.initial(),this.opened=JSON.stringify(this.input))}get dirty(){return this.initialized&&JSON.stringify(this.input)!==this.opened}set(e){this.input={...this.input,...e},this.report()}report(){let e=this.problems(this.input);this.dispatchEvent(new CustomEvent("hc-task-input",{detail:{input:this.input,problems:e},bubbles:!0,composed:!0}));let r=this.dirty;r!==this.reportedDirty&&(this.reportedDirty=r,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:r},bubbles:!0,composed:!0})))}field(e,r,i,o=!1){return{id:`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`,label:r,required:o,own:i.filter(s=>s.field===e).map(s=>this.t(`problem.${s.code}`)),found:[],helpLabel:this.t("action.help")}}submit(e){if(e.preventDefault(),!this.busy){if(this.submitted=!0,this.problems(this.input).length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-task-submit",{detail:{input:this.input},bubbles:!0,composed:!0}))}}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.input)return m;let e=this.t,r=`${this.uid}-form`,i=this.submitted?this.problems(this.input):[];return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} ?wide=${this.wide()} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${r} @submit=${this.submit} novalidate>${this.renderFields(i)}</form>
        ${this.notes}
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${r} class="primary" ?disabled=${this.busy}>
          ${this.busy?e("status.saving"):e("action.save")}
        </button>
      </household-contracts-dialog>
      ${this.asking?Ie(e,()=>this.asking=!1,()=>this.cancel()):m}`}};var Yr=class extends Ce{initial(){return ws(this.data.contracts[this.contract??-1],this.today)}problems(n){let e=[];if(!n.amount.trim())e.push({field:"amount",code:"required"});else{let r=N(n.amount,"min0");r.problem&&e.push({field:"amount",code:r.problem})}return n.from||e.push({field:"from",code:"required"}),e}renderFields(n){let e=this.t,r=this.input,i=Ut(this.currency,this.locale);return c`<div class="grid">
        ${S({...this.field("amount",`${e("field.amount")} (${i})`,n,!0),type:"decimal",value:r.amount,onInput:o=>this.set({amount:o})})}
        ${S({...this.field("from",e("task.from"),n,!0),type:"date",value:r.from,onInput:o=>this.set({from:o})})}
      </div>
      ${re({id:"more",title:e("group.more"),summary:e(`option.interval_months.${r.interval}`),open:this.groups.isOpen("more",!1),onToggle:o=>{this.groups.set("more",o),this.requestUpdate()},content:c`${Y({...this.field("interval",e("field.interval_months"),n),value:String(r.interval),options:Ze.map(o=>[String(o),e(`option.interval_months.${o}`)]),onChange:o=>this.set({interval:Number(o)})})}
          ${Me({...this.field("in_arrears",e("field.in_arrears"),n),checked:r.inArrears,onChange:o=>this.set({inArrears:o})})}`})}`}};C("household-contracts-advance-task",Yr);var Jr=class extends Ce{static{this.properties={...Ce.properties,nextPossibleEnd:{attribute:!1}}}constructor(){super(),this.nextPossibleEnd=null}wide(){return!0}predecessor(){return Ln(this.data,this.today)}initial(){return{...Ss(this.data,this.today,this.nextPossibleEnd,this.decimalSign),startChosen:!1,advanceFromChosen:!1}}problems(n){let e=[];if(this.predecessor()!==null&&!n.predecessorEnd&&e.push({field:"predecessor_end",code:"required"}),n.supplier.trim()||e.push({field:"supplier",code:"required"}),n.start||e.push({field:"start",code:"required"}),n.termMode==="months"&&n.term.trim()&&!/^\d+$/.test(n.term.trim())&&e.push({field:"term",code:"invalid_value"}),n.rows.forEach((r,i)=>{let{problem:o}=ut(r,this.data.category);o&&e.push({field:`rows[${i}]`,code:o})}),n.advanceAmount.trim()){let r=N(n.advanceAmount,"min0");r.problem&&e.push({field:"advance_amount",code:r.problem})}return e}setDates(n){let e={...this.input,...n};n.predecessorEnd!==void 0&&!e.startChosen&&e.predecessorEnd&&(e.start=ge(e.predecessorEnd,1)),e.advanceFromChosen||(e.advanceFrom=e.start),this.set(e)}sameSupplier(){let n=this.predecessor(),e=n!==null?this.data.contracts[n]:this.data.contracts.at(-1);e&&this.set({supplier:e.supplier,tariff:e.tariff??""})}setRows(n){this.set({rows:n})}renderFields(n){let e=this.t,r=this.input,i=this.predecessor(),o=rn.map(l=>[l,e(`unit.${l}`)]),s={rows:r.rows,category:this.data.category,t:e,locale:this.locale,currency:this.currency,idOf:l=>`${this.uid}-row${l}`,problems:n,previous:!1,net:r.net,onText:(l,u)=>{let d=r.rows.slice();d[l]={...d[l],text:u},this.setRows(d)}},a=this.field("term",e("field.initial_term"),n);return c`${i!==null?S({...this.field("predecessor_end",e("task.predecessor_end"),n,!0),type:"date",value:r.predecessorEnd,onInput:l=>this.setDates({predecessorEnd:l})}):m}
      <div class="grid">
        ${S({...this.field("supplier",e("field.supplier"),n,!0),type:"text",value:r.supplier,onInput:l=>this.set({supplier:l})})}
        ${S({...this.field("tariff",e("field.tariff"),n),type:"text",value:r.tariff,onInput:l=>this.set({tariff:l})})}
      </div>
      ${this.data.contracts.length?c`<div><button type="button" class="link small" @click=${()=>this.sameSupplier()}>${e("task.same_supplier")}</button></div>`:m}
      <div class="grid">
        ${S({...this.field("start",e("field.start"),n,!0),type:"date",value:r.start,onInput:l=>this.setDates({start:l,startChosen:!0})})}
        ${S({...this.field("guarantee_until",e("field.guarantee_until"),n),type:"date",value:r.guaranteeUntil,onInput:l=>this.set({guaranteeUntil:l})})}
      </div>
      <div class="grid">
        <div>
          ${J({...a,id:`${a.id}-mode`,value:r.termMode,options:[["months",e("option.term_mode.months")],["date",e("option.term_mode.date")]],onChange:l=>this.set({termMode:l==="date"?"date":"months",term:""})})}
          ${S({...a,label:r.termMode==="date"?e("option.term_mode.date"):e("option.term_mode.months"),type:r.termMode==="date"?"date":"integer",numberInput:!1,value:r.term,onInput:l=>this.set({term:l})})}
        </div>
        ${Nt({...this.field("notice",e("field.notice_period"),n),number:r.notice.number,unit:r.notice.unit,units:o,numberLabel:e("field.duration_number"),unitLabel:e("field.duration_unit"),onChange:l=>this.set({notice:{...r.notice,...l}})})}
      </div>
      <fieldset class="rows">
        <legend>${e("field.components")}</legend>
        ${On(s)}
      </fieldset>
      <div class="grid">
        ${S({...this.field("advance_amount",`${e("task.advance_amount")} (${Ut(this.currency,this.locale)})`,n),type:"decimal",value:r.advanceAmount,onInput:l=>this.set({advanceAmount:l})})}
        ${S({...this.field("advance_from",e("field.first_instalment"),n),type:"date",value:r.advanceFrom,onInput:l=>this.set({advanceFrom:l,advanceFromChosen:!0})})}
        ${Y({...this.field("advance_interval",e("field.interval_months"),n),value:String(r.advanceInterval),options:Ze.map(l=>[String(l),e(`option.interval_months.${l}`)]),onChange:l=>this.set({advanceInterval:Number(l)})})}
      </div>
      ${re({id:"more",title:e("group.more"),summary:e(`option.renewal.${r.renewal}`),open:this.groups.isOpen("more",!1),onToggle:l=>{this.groups.set("more",l),this.requestUpdate()},content:c`<div class="grid">
            ${Y({...this.field("renewal",e("field.renewal"),n),value:r.renewal,options:nn.map(l=>[l,e(`option.renewal.${l}`)]),onChange:l=>this.set({renewal:l})})}
            ${r.renewal==="indefinite"?Nt({...this.field("renewal_notice",e("field.renewal_notice"),n),number:r.renewalNotice.number,unit:r.renewalNotice.unit,units:o,numberLabel:e("field.duration_number"),unitLabel:e("field.duration_unit"),onChange:l=>this.set({renewalNotice:{...r.renewalNotice,...l}})}):m}
            ${r.renewal==="fixed"?S({...this.field("renewal_months",e("field.renewal_months"),n),type:"integer",numberInput:!1,value:r.renewalMonths,onInput:l=>this.set({renewalMonths:l})}):m}
            ${Y({...this.field("guarantee_type",e("field.guarantee_type"),n),value:r.guaranteeType,options:[["",e("option.not_set")],...on.map(l=>[l,e(`option.guarantee_type.${l}`)])],onChange:l=>this.set({guaranteeType:l})})}
            ${Y({...this.field("special_preset",e("field.special_preset"),n),value:r.specialPreset,options:[["",e("option.category_default")],...sn.map(l=>[l,e(`option.special_preset.${l}`)])],onChange:l=>this.set({specialPreset:l})})}
            ${S({...this.field("billing_months",e("field.billing_months"),n),type:"integer",numberInput:!1,value:r.billingMonths,onInput:l=>this.set({billingMonths:l})})}
          </div>
          ${Nn({view:s,uid:this.uid,onNet:l=>this.set({net:l}),onRemove:l=>this.setRows(r.rows.filter((u,d)=>d!==l)),onAdd:l=>this.setRows([...r.rows,Fn(l)])})}`})}
`}};C("household-contracts-new-contract",Jr);var Xr=class extends Ce{rate(){let n=this.data.contracts[this.contract??-1],e=n?ke(n,this.today):null;return e?O(this.data.tax_periods,e.valid_from):null}wide(){return!0}initial(){return{received:this.today,effective:"",kind:"",kindChosen:!1,special:"",net:!1,rows:this.contract===null?[]:$s(this.data,this.contract,this.today,this.decimalSign),reshaped:!1}}problems(n){let e=[];return n.received||e.push({field:"received",code:"required"}),n.effective||e.push({field:"effective",code:"required"}),n.kind||e.push({field:"kind",code:"required"}),n.rows.forEach((r,i)=>{let{problem:o}=ut(r,this.data.category);o&&e.push({field:`rows[${i}]`,code:o})}),e}setRows(n,e=this.input.reshaped){let r=this.input.kindChosen?this.input.kind:xs(n,this.data.category,this.rate());this.set({rows:n,reshaped:e,kind:r})}renderFields(n){let e=this.t,r=this.input,i={rows:r.rows,category:this.data.category,t:e,locale:this.locale,currency:this.currency,idOf:s=>`${this.uid}-row${s}`,problems:n,previous:!0,net:r.net,onText:(s,a)=>{let l=r.rows.slice();l[s]={...l[s],text:a},this.setRows(l)}},o=this.field("kind",e("field.kind"),n,!0);return c`<div class="grid">
        ${S({...this.field("received",e("task.letter_of"),n,!0),type:"date",value:r.received,onInput:s=>this.set({received:s})})}
        ${S({...this.field("effective",e("task.new_prices_from"),n,!0),type:"date",value:r.effective,onInput:s=>this.set({effective:s})})}
      </div>
      ${On(i)}
      ${J({...o,value:r.kind,invalid:o.own.length>0,options:an.map(s=>[s,e(`task.kind.${s}`)]),onChange:s=>this.set({kind:s,kindChosen:!0})})}
      ${re({id:"more",title:e("group.more"),summary:r.special?e(`option.${r.special}`):e("option.default"),open:this.groups.isOpen("more",!1),onToggle:s=>{this.groups.set("more",s),this.requestUpdate()},content:c`${Y({...this.field("special",e("field.special_cancellation"),n),value:r.special,options:[["",e("option.default")],["yes",e("option.yes")],["no",e("option.no")]],onChange:s=>this.set({special:s})})}
          ${Nn({view:i,uid:this.uid,onNet:s=>this.set({net:s}),onRemove:s=>this.setRows(r.rows.filter((a,l)=>l!==s),!0),onAdd:s=>this.setRows([...r.rows,Fn(s)],!0)})}`})}`}};C("household-contracts-price-change",Xr);function Gs(t,n,e){let r=e.t;switch(t.type){case"item":{let i=e.ref;if(!i)return m;let o=r(t.isNew?`dialog.add.${i.kind}`:`dialog.edit.${i.kind}`);return i.kind==="bill"?ts(n,{ws:e.ws,serviceId:e.serviceId,gasUnit:e.gasUnit,decimalSign:e.formContext(i).decimalSign,ref:i,item:t.item,heading:o,findings:e.findings,notes:e.notes,busy:e.saving,take:t.isNew,onInput:s=>e.formInput(s),onSubmit:s=>e.formSubmit(s),onClose:e.close}):c`<household-contracts-item-form
        .kind=${i.kind}
        .item=${t.item}
        .context=${e.formContext(i)}
        .findings=${e.findings}
        .t=${r}
        .heading=${o}
        .openGroups=${t.groups??[]}
        .wide=${i.kind==="contract"||i.kind==="price_period"}
        .submitLabel=${r("action.save")}
        .notes=${e.notes}
        .busy=${e.saving}
        @hc-form-input=${e.formInput}
        @hc-form-submit=${e.formSubmit}
        @hc-form-cancel=${e.close}
      ></household-contracts-item-form>`}case"delete":{let i=e.ref;if(!i)return m;let o=Ro(e.data,i),s=Object.entries(o).filter(([,a])=>(a??0)>0).map(([a,l])=>r(`delete.with.${a}`,{count:l??0}));return It({heading:r("delete.title"),body:c`<p>${r("delete.question",{item:e.describe(i)})}</p>
          ${s.length?c`<p>${r("delete.with_it")}</p><ul>${s.map(a=>c`<li>${a}</li>`)}</ul>`:m}
          ${e.notes}`,cancel:r("action.cancel"),confirm:e.saving?r("status.saving"):r("action.delete"),danger:!0,t:r,onCancel:e.close,onConfirm:e.confirmDelete})}case"compare":return ns(n,t.contract,t.index,t,e.close);case"task":return Gl(t,n,e)}}function Gl(t,n,e){let r=e.t,i=e.taskContract,o=i!==null?e.data.contracts[i]:void 0,s=t.task==="new_contract"&&!o&&i===null?r("task.first_contract"):r(`task.${t.task}`);if(t.task==="cancelled"||t.task==="bonus_received"){if(!o)return m;let l=t.task==="cancelled",u=t.bonus!==void 0?o.bonuses[t.bonus]:void 0;return c`<household-contracts-date-dialog
      .heading=${s}
      .question=${l?X(o):u?.label??""}
      .label=${r(l?"task.cancelled_end":"task.received_on")}
      .min=${o.start}
      .value=${t.value??""}
      .t=${r}
      .notes=${e.notes}
      .busy=${e.saving}
      @hc-form-cancel=${e.close}
    ></household-contracts-date-dialog>`}let a={data:e.data,contract:i,today:n.today,t:r,locale:n.locale,currency:n.currency,decimalSign:e.decimalSign,heading:s,notes:e.notes,busy:e.saving};switch(t.task){case"price_change":return c`<household-contracts-price-change .data=${a.data} .contract=${a.contract} .today=${a.today} .t=${r} .locale=${a.locale} .currency=${a.currency} .decimalSign=${a.decimalSign} .heading=${s} .notes=${a.notes} .busy=${a.busy} @hc-form-cancel=${e.close}></household-contracts-price-change>`;case"advance":return c`<household-contracts-advance-task .data=${a.data} .contract=${a.contract} .today=${a.today} .t=${r} .locale=${a.locale} .currency=${a.currency} .decimalSign=${a.decimalSign} .heading=${s} .notes=${a.notes} .busy=${a.busy} @hc-form-cancel=${e.close}></household-contracts-advance-task>`;case"new_contract":return c`<household-contracts-new-contract .data=${a.data} .contract=${a.contract} .today=${a.today} .t=${r} .locale=${a.locale} .currency=${a.currency} .decimalSign=${a.decimalSign} .heading=${s} .notes=${a.notes} .busy=${a.busy} .nextPossibleEnd=${e.nextPossibleEnd} @hc-form-cancel=${e.close}></household-contracts-new-contract>`;default:return m}}var Ys={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Js=t=>(...n)=>({_$litDirective$:t,values:n}),Bn=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,r){this._$Ct=n,this._$AM=e,this._$Ci=r}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:Yl}=vi,Xs=t=>t;var Zs=()=>document.createComment(""),pt=(t,n,e)=>{let r=t._$AA.parentNode,i=n===void 0?t._$AB:n._$AA;if(e===void 0){let o=r.insertBefore(Zs(),i),s=r.insertBefore(Zs(),i);e=new Yl(o,s,t,t.options)}else{let o=e._$AB.nextSibling,s=e._$AM,a=s!==t;if(a){let l;e._$AQ?.(t),e._$AM=t,e._$AP!==void 0&&(l=t._$AU)!==s._$AU&&e._$AP(l)}if(o!==i||a){let l=e._$AA;for(;l!==o;){let u=Xs(l).nextSibling;Xs(r).insertBefore(l,i),l=u}}}return e},Pe=(t,n,e=t)=>(t._$AI(n,e),t),Jl={},Qs=(t,n=Jl)=>t._$AH=n,ea=t=>t._$AH,Un=t=>{t._$AR(),t._$AA.remove()};var ta=(t,n,e)=>{let r=new Map;for(let i=n;i<=e;i++)r.set(t[i],i);return r},Zr=Js(class extends Bn{constructor(t){if(super(t),t.type!==Ys.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,n,e){let r;e===void 0?e=n:n!==void 0&&(r=n);let i=[],o=[],s=0;for(let a of t)i[s]=r?r(a,s):s,o[s]=e(a,s),s++;return{values:o,keys:i}}render(t,n,e){return this.dt(t,n,e).values}update(t,[n,e,r]){let i=ea(t),{values:o,keys:s}=this.dt(n,e,r);if(!Array.isArray(i))return this.ut=s,o;let a=this.ut??=[],l=[],u,d,p=0,h=i.length-1,f=0,b=o.length-1;for(;p<=h&&f<=b;)if(i[p]===null)p++;else if(i[h]===null)h--;else if(a[p]===s[f])l[f]=Pe(i[p],o[f]),p++,f++;else if(a[h]===s[b])l[b]=Pe(i[h],o[b]),h--,b--;else if(a[p]===s[b])l[b]=Pe(i[p],o[b]),pt(t,l[b+1],i[p]),p++,b--;else if(a[h]===s[f])l[f]=Pe(i[h],o[f]),pt(t,i[p],i[h]),h--,f++;else if(u===void 0&&(u=ta(s,f,b),d=ta(a,p,h)),u.has(a[p]))if(u.has(a[h])){let g=d.get(s[f]),x=g!==void 0?i[g]:null;if(x===null){let L=pt(t,i[p]);Pe(L,o[f]),l[f]=L}else l[f]=Pe(x,o[f]),pt(t,i[p],x),i[g]=null;f++}else Un(i[h]),h--;else Un(i[p]),p++;for(;f<=b;){let g=pt(t,l[b+1]);Pe(g,o[f]),l[f++]=g}for(;p<=h;){let g=i[p++];g!==null&&Un(g)}return this.ut=s,Qs(t,l),ue}});function Xl(t){return ae(t.data.contracts,n=>n.start).filter(n=>t.data.contracts[n].start>t.today)}function Zl(t){return ae(t.data.contracts,n=>n.start).reverse().filter(n=>{let e=t.data.contracts[n];return e.start<=t.today&&!_r(e,t.today)})}function Ql(t,n,e){let r=t.t;return De([{label:r("action.edit_contract"),run:()=>t.open({kind:"contract",index:e})},{label:r("action.delete_contract"),run:()=>t.remove({kind:"contract",index:e}),danger:!0}],`${r("common.actions")}: ${X(n)}`)}function ec(t,n){let e=t.t,r=n.price_periods.length,i=(n.bills??[]).length;return[r===1?e("history.price_periods_one"):e("history.price_periods",{count:r}),i===1?e("history.bills_one"):e("history.bills",{count:i})].join(" · ")}function na(t,n,e){let r=t.data.contracts[n];return c`<details class="contract-row" @toggle=${F}>
    <summary aria-expanded="false">
      <span class="summary-text"><span class="row-title">${e}</span> <span class="muted">${ec(t,r)}</span></span>
      ${P()}
    </summary>
    <div class="row-body">
      <div class="row-head">${Ql(t,r,n)}</div>
      ${Dn(t,r,n)}
    </div>
  </details>`}function ra(t){let n=Xl(t);if(n.length===0)return m;let e=t.t;return c`<section class="card future" aria-label=${e("history.future")}>
    ${Zr(n,r=>t.data.contracts[r].contract_id??`i${r}`,r=>{let i=t.data.contracts[r];return na(t,r,e("history.from",{date:y(i.start,t.locale),contract:X(i)}))})}
  </section>`}function ia(t){let n=Zl(t);if(n.length===0)return m;let e=t.t,r=t.locale;return c`<section class="card history" aria-labelledby="history-h">
    <details @toggle=${F}>
      <summary aria-expanded="false">
        <h2 id="history-h">${e("history.title")}</h2>
        <span class="muted">${n.length===1?e("history.summary_one"):e("history.summary",{count:n.length})}</span>
        ${P()}
      </summary>
      ${Zr(n,i=>t.data.contracts[i].contract_id??`i${i}`,i=>{let o=t.data.contracts[i],s=He(o),a=`${y(o.start,r)} – ${s?y(s,r):"…"}`,l=o.outcome?` · ${e(`outcome.${o.outcome}`)}`:"";return na(t,i,`${a} · ${X(o)}${l}`)})}
    </details>
  </section>`}function tc(t){let n=t.t,e=t.data.tax_periods??[],r=ae(e,i=>i.valid_from).reverse().map(i=>{let o=e[i],s={kind:"tax_period",index:i},a=`${H(o.rate,t.locale)} %`,l=n("common.from_date",{date:y(o.valid_from,t.locale)});return{key:String(i),cls:"",cells:[l,a],primary:`${l} · ${a}`,open:()=>t.open(s),actions:ie(t,s),actionsLabel:oe(t,s)}});return c`<div class="entry-list" role="region" aria-labelledby="tax-h">
    <div class="section-head">
      <h3 id="tax-h">${n("section.tax_periods")}</h3>
      <button class="small" @click=${()=>t.open({kind:"tax_period",index:-1},!0)}>${n("action.add")}</button>
    </div>
    ${r.length===0?c`<p class="muted">${n("common.none")}</p>`:se(t,[{label:n("field.valid_from")},{label:n("field.rate"),num:!0}],r)}
  </div>`}function nc(t){let n=t.t,e=t.data,r=e.conversion_periods??[];if(e.category!=="gas"||t.result?.gas_unit!=="m³"&&r.length===0)return m;let i=ae(r,o=>o.valid_from).reverse().map(o=>{let s=r[o],a={kind:"conversion_period",index:o},l=H(s.calorific_value,t.locale),u=H(s.z_number,t.locale);return{key:String(o),cls:"",cells:[y(s.valid_from,t.locale),l,u],primary:n("common.from_date",{date:y(s.valid_from,t.locale)}),secondary:`${n("field.calorific_value")} ${l} · ${n("field.z_number")} ${u}`,open:()=>t.open(a),actions:ie(t,a),actionsLabel:oe(t,a)}});return c`<div class="entry-list" role="region" aria-labelledby="conv-h">
    <div class="section-head">
      <h3 id="conv-h">${n("section.conversion_periods")}</h3>
      <button class="small" @click=${()=>t.open({kind:"conversion_period",index:-1},!0)}>${n("action.add")}</button>
    </div>
    ${i.length===0?c`<p class="muted">${n("common.none")}</p>`:se(t,[{label:n("field.valid_from")},{label:n("field.calorific_value"),num:!0},{label:n("field.z_number"),num:!0}],i)}
  </div>`}function oa(t,n,e){let r=t.t,i=O(t.data.tax_periods,t.today);return c`<section class="card advanced" aria-labelledby="advanced-h">
    <details
      id="advanced"
      .open=${n}
      @toggle=${o=>{F(o),e(o.target.open)}}
    >
      <summary aria-expanded=${ne(n)}>
        <h2 id="advanced-h">${r("advanced.title")}</h2>
        <span class="muted">${i===null?r("advanced.no_rate"):r("advanced.rate",{rate:H(i,t.locale)})}</span>
        ${P()}
      </summary>
      ${tc(t)} ${nc(t)}
    </details>
  </section>`}var sa=$`
  :host {
    display: block;
  }
  .page {
    max-width: 1040px;
  }
  :host([narrow]) .page {
    padding: 8px;
  }
  .banner {
    border: 1px solid var(--warning-color);
    border-radius: 12px;
    padding: 12px 16px;
  }
  .banner.error {
    border-color: var(--error-color);
  }
  /* The announced "Gespeichert" line; empty, it takes no room. */
  .saved-message {
    margin: 0;
    color: var(--success-color, var(--primary-text-color));
  }
  .saved-message:empty {
    display: none;
  }
  h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 500;
  }
  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
  }
  h4 {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
  }
  .current {
    display: grid;
    gap: 8px;
  }
  .current p {
    margin: 0;
  }
  .line1 {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    align-items: baseline;
  }
  .line1 strong {
    font-size: 16px;
  }
  .line1 span,
  .line3 {
    color: var(--secondary-text-color);
  }
  .line2 {
    font-size: 15px;
  }
  .components {
    display: grid;
    gap: 4px;
    margin: 8px 0 4px;
    padding: 0;
    list-style: none;
  }
  .components li {
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }
  .tasks {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 4px;
  }
  /* A summary: its text wraps, the chevron stays at the end of the first line (CFG-27). */
  details > summary {
    min-height: var(--hc-touch-min);
    display: flex;
    gap: 4px 12px;
    align-items: center;
  }
  details > summary > .muted,
  details > summary > .summary-text {
    flex: 1;
    min-width: 0;
  }
  .summary-text {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 12px;
    align-items: center;
  }
  details > summary > h2 {
    flex: none;
  }
  .entries,
  .price-detail {
    border-top: 1px solid var(--divider-color);
    padding-top: 4px;
  }
  .entry-lists {
    display: grid;
    gap: 12px;
    padding-top: 8px;
  }
  .entry-list {
    display: grid;
    gap: 4px;
  }
  .next {
    display: grid;
    gap: 4px;
    border-top: 1px solid var(--divider-color);
    padding-top: 8px;
  }
  .next-list {
    display: grid;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .next-list li {
    display: grid;
    grid-template-columns: minmax(120px, auto) 1fr auto;
    gap: 4px 12px;
    align-items: center;
    padding: 4px 0;
  }
  :host([narrow]) .next-list li {
    grid-template-columns: 1fr auto;
  }
  :host([narrow]) .next-list .when {
    grid-column: 1 / -1;
  }
  .next-list li.later {
    color: var(--secondary-text-color);
  }
  .next-list .mark {
    color: var(--warning-color);
    font-weight: 500;
    margin-inline-end: 8px;
  }
  .next-list .mark svg {
    width: 16px;
    height: 16px;
    vertical-align: text-bottom;
    fill: currentColor;
  }
  /* Kind · relative time as one line of text that wraps like text (CFG-35). */
  .next-list .what {
    overflow-wrap: anywhere;
  }
  .next-list .row-actions {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  /* The balance line, its task button and the info button on the first line; the info button never wraps (CFG-20). */
  .balance {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    gap: 4px 8px;
    align-items: start;
  }
  .balance > details {
    grid-column: 1;
    display: grid;
    gap: 4px;
    min-width: 0;
  }
  .balance > .balance-task {
    grid-column: 2;
    grid-row: 1;
    align-self: center;
  }
  .balance > button.info {
    grid-column: 3;
    grid-row: 1;
  }
  .balance > .hint {
    grid-column: 1 / -1;
  }
  :host([narrow]) .balance > .balance-task {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-self: start;
  }
  .warning-text {
    color: var(--warning-color);
  }
  .warning-text svg {
    width: 18px;
    height: 18px;
    fill: currentColor;
  }
  .contract-row {
    border-top: 1px solid var(--divider-color);
  }
  .contract-row .row-body {
    display: grid;
    gap: 8px;
    padding: 4px 0 12px;
  }
  .contract-row .row-head {
    display: flex;
    justify-content: flex-end;
  }
  .empty {
    display: grid;
    justify-items: center;
    gap: 12px;
    text-align: center;
    padding: 32px 16px;
  }
  .empty p {
    margin: 0;
  }
  button.link {
    border: 0;
    background: none;
    min-height: 0;
    padding: 0 4px;
    text-decoration: underline;
  }
  /* CFG-39: below PAR-27 one sticky "Erfassen" button at the bottom of the page. */
  .capture {
    position: sticky;
    bottom: 0;
    z-index: 2;
    display: flex;
    justify-content: center;
    padding: 8px 0 calc(8px + env(safe-area-inset-bottom, 0px));
    background: linear-gradient(to bottom, transparent, var(--primary-background-color) 40%);
  }
  .capture household-contracts-menu {
    width: 100%;
    max-width: 480px;
  }
`;var rc={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},ic=["price_periods","notices","bonuses","advances","bills","deadline_states"];function oc(t,n){let e={...n};for(let r of ic)r in t&&(e[r]=t[r]);return e}function sc(){return globalThis.crypto?.randomUUID?.()??`p${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`}function ac(){let t=document.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}var Qr=class extends w{constructor(){super();this.data=new kn(this);this.viewport=new V(this);this.reported=null;this.reportedHead="";this.input=null;this.taskInput=null;this.billTake=!1;this.opener=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.dialog=null,this.message=null,this.formDirty=!1,this.formStale=!1,this.saveError=null,this.advancedOpen=!1}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},dialog:{state:!0},message:{state:!0},formDirty:{state:!0},formStale:{state:!0},saveError:{state:!0},advancedOpen:{state:!0}}}static{this.styles=[T,it,rt,sa]}get stored(){return this.data.data}today(){return this.data.today()}get unsaved(){return this.formDirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let e=this.unsaved;e!==this.reported&&(this.reported=e,this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:e},bubbles:!0,composed:!0}))),this.reportHead()}reportHead(){let e=this.data.result;if(!e)return;let r=this.t,i=Oi(e.link?.url),o={title:e.name??this.serviceId,actions:i?["rename","meter","delete"].map(a=>({label:r(`service.head.${a}`),href:i})):[]},s=JSON.stringify(o);s!==this.reportedHead&&(this.reportedHead=s,this.dispatchEvent(new CustomEvent("hc-page-head",{detail:o,bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.dialog=null,this.input=null,this.formDirty=!1,this.formStale=!1,this.saveError=null,this.message=null,this.advancedOpen=!1,this.reportedHead=""}async load(){await this.data.load()}openDialog(e){this.opener=ac(),this.message=null,this.input=null,this.taskInput=null,this.billTake=!1,this.formStale=!1,this.saveError=null,this.data.clearCheck(),this.dialog=e}closeDialog(){this.dialog=null,this.input=null,this.taskInput=null,this.formDirty=!1,this.formStale=!1,this.saveError=null,this.data.clearCheck(),this.restoreFocus()}restoreFocus(){let e=this.opener;this.opener=null,this.updateComplete.then(()=>{e?.isConnected&&e.focus()})}openItem(e,r=!1,i,o=[]){let s=this.stored;if(!s)return;let a=i??We(s,e);if(r){let u=e.contract!==void 0?s.contracts[e.contract]:void 0;a=i??Lo(e.kind,{day:e.kind==="contract"?this.today():u?.start??this.today()})}if(!a)return;let l=Ar(s,r?{...e,index:-1}:e);this.openDialog({type:"item",anchor:l,item:a,isNew:r,groups:o})}askDelete(e){let r=this.stored;!r||!We(r,e)||(this.openDialog({type:"delete",anchor:Ar(r,e)}),this.data.check(this.candidate()))}startTask(e,r={}){let i=this.stored;if(!i)return;let o=this.today(),s=r.contract??(r.deadline?qo(i,r.deadline):null)??Ve(i,o),a=s!==null?i.contracts[s]:void 0;if(e==="bill"){if(s===null)return;this.openItem({kind:"bill",contract:s,index:-1},!0,{period_end:this.openBillingPeriod(s),total:""});return}if(e!=="new_contract"&&s===null)return;let l={type:"task",task:e,contract:s,contractId:a?.contract_id,periodId:sc()};if(e==="cancelled"&&(l.value=a?.end??this.nextPossibleEnd(s)??""),e==="bonus_received"&&a){let u=Es(a,r.deadline?.date);if(u<0)return;l.bonus=u,l.bonusId=a.bonuses[u].bonus_id,l.value=o}this.openDialog(l),l.value&&this.data.check(this.candidate())}openBillingPeriod(e){let r=this.stored?.contracts[e]?.contract_id;return(this.data.result?.billing_periods??[]).filter(o=>o.contract_id===r&&!o.bill_id).map(o=>o.end).sort().at(-1)??""}nextPossibleEnd(e){let r=this.data.overview?.contract,i=e!==null?this.stored?.contracts[e]:void 0;return!r||!i||i.contract_key&&r.contract_key!==i.contract_key?null:r.next_possible_end??null}taskContract(e,r){if(r.contract===null)return null;if(!r.contractId)return e.contracts[r.contract]?r.contract:null;let i=e.contracts.findIndex(o=>o.contract_id===r.contractId);return i<0?null:i}taskCandidate(e,r){let i=this.taskContract(e,r),o=this.taskInput;if(r.task==="new_contract")return o?Ts(e,this.today(),o):null;if(i===null)return null;switch(r.task){case"price_change":return o?_s(e,i,o,r.periodId):null;case"advance":return o?ks(e,i,o):null;case"cancelled":return Rs(e,i,o??r.value??"");case"bonus_received":{let s=e.contracts[i].bonuses,a=r.bonusId?s.findIndex(l=>l.bonus_id===r.bonusId):r.bonus??-1;return a<0?null:Is(e,i,a,o??r.value??"")}default:return null}}candidate(){let e=this.stored,r=this.dialog;if(!e||!r)return null;if(r.type==="item"){let i=$n(e,r.anchor);if(!i)return null;let o=this.input??r.item;return i.kind==="contract"&&!r.anchor.isNew&&(o=oc(e.contracts[i.index],o)),i.kind==="bill"&&i.contract!==void 0?Cs(e,i.contract,i.index,o,this.billTake):xe(e,i,o).data}if(r.type==="delete"){let i=$n(e,r.anchor);return i?Eo(e,i):null}return r.type==="task"?this.taskCandidate(e,r):null}anchoredRef(){let e=this.stored,r=this.dialog;return!e||!r||r.type!=="item"&&r.type!=="delete"?null:$n(e,r.anchor)}onFormInput(e){this.dialog?.type==="item"&&(this.input=e.detail.item,this.billTake=e.detail.take??!1,this.saveError=null,this.data.check(e.detail.problems.length>0?null:this.candidate()))}onFormSubmit(e){this.dialog?.type==="item"&&(this.input=e.detail.item,this.billTake=e.detail.take??!1,this.commit())}onTaskInput(e){this.dialog?.type==="task"&&(this.taskInput=e.detail.input??e.detail.value??null,this.saveError=null,this.data.check((e.detail.problems?.length??0)>0?null:this.candidate()))}onTaskSubmit(e){this.dialog?.type==="task"&&(this.taskInput=e.detail.input??e.detail.value??null,this.commit())}onFormDirty(e){this.formDirty=e.detail.dirty}async commit(){let e=this.candidate();if(!e){this.dialog?.type!=="task"&&this.gone();return}this.saveError=null;let r=await this.data.save(e);switch(r.kind){case"saved":this.closeDialog(),this.message=Ds(r.effects,this.t,this.locale,this.shownCurrency());return;case"unchanged":this.closeDialog();return;case"invalid":return;case"stale":this.formStale=!0;return;case"failed":this.saveError=r.error;return;case"skipped":return}}gone(){this.closeDialog(),this.message=this.t("form.gone")}serviceChanged(){let e=this.dialog;if(!e||e.type==="compare")return;let r=this.stored;if(e.type==="task"?e.task!=="new_contract"&&this.taskContract(r,e)===null:this.anchoredRef()===null){this.gone();return}this.formStale=!0,(e.type==="task"?this.taskInput!==null||e.value:this.input!==null||e.type==="delete")&&this.data.check(this.candidate())}takeNewAdvance(e,r){let i=this.stored?Zo(this.stored,e,r):null;i&&this.openItem({kind:"advance",contract:i.contract,index:-1},!0,i.advance)}async compare(e,r){let i=this.stored;if(!i||!Qo(i,e,r))return;this.openDialog({type:"compare",contract:e,index:r,result:null});let o=await es(this.ws,this.serviceId,i,e,r);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===r&&(this.dialog={type:"compare",contract:e,index:r,...o})}shownCurrency(){return this.data.result?.currency??this.currency}describeRef(e){let r=this.t,i=r(`kind.${e.kind}`),o=this.stored?We(this.stored,e):void 0;if(!o)return i;switch(e.kind){case"contract":return`${i} ${X(o)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${r("common.from_date",{date:y(o.valid_from,this.locale)})}`;case"notice":return`${i} ${y(o.effective,this.locale)}`;case"bonus":return`${i} ${o.label}`;case"bill":return`${i} ${y(o.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.shownCurrency(),data:e,result:this.data.result,overview:this.data.overview,balance:this.data.balance,narrow:this.viewport.narrow,open:(r,i,o,s)=>this.openItem(r,i,o,s),remove:r=>this.askDelete(r),task:(r,i)=>this.startTask(r,i),describe:r=>this.describeRef(r),compare:(r,i)=>{this.compare(r,i)},takeAdvance:(r,i)=>this.takeNewAdvance(r,i)}}showAdvanced(){this.advancedOpen=!0,this.updateComplete.then(()=>{let e=this.renderRoot.querySelector("#advanced summary");e?.scrollIntoView?.({block:"start"}),e?.focus()})}render(){let e=this.t;if(this.data.loadError)return c`<div class="page"><div class="banner error" role="alert">${B(this.data.loadError,e,rc)}</div></div>`;let r=this.stored;if(!this.data.result||!r)return c`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let i=this.sectionContext(r),o=Ve(r,i.today);return c`<div
      class="page"
      @hc-form-dirty=${this.onFormDirty}
      @hc-task-input=${this.onTaskInput}
      @hc-task-submit=${this.onTaskSubmit}
      @hc-date-input=${this.onTaskInput}
      @hc-date-submit=${this.onTaskSubmit}
    >
      <p class="saved-message" role="status" aria-live="polite">${this.message??""}</p>
      ${ra(i)}
      ${o!==null?ms(i,r.contracts[o],o):hs(i,()=>this.showAdvanced())}
      ${o!==null&&i.balance?is(i,i.balance):m}
      ${ia(i)} ${oa(i,this.advancedOpen,s=>this.advancedOpen=s)}
      ${o!==null&&i.narrow?ps(i,o):m}
      ${this.renderDialog(i)}
    </div>`}splitFindings(e){let r=this.data.validation?.findings??[],i=Mo(r),o=e?xn(e):null,s=o!==null&&this.dialog?.type==="item"?i.byItem.get(o)??[]:[],a=r.filter(l=>!s.includes(l));return{own:Do(s),general:a}}formContext(e,r){return{category:e.category,taxPeriods:e.tax_periods,periods:r.contract!==void 0?e.contracts[r.contract]?.price_periods:void 0,locale:this.locale,decimalSign:xt(this.locale),currency:this.shownCurrency()}}renderDialog(e){let r=this.stored;if(!this.dialog||!r)return m;let i=this.anchoredRef(),{own:o,general:s}=this.splitFindings(i),a={validation:this.data.validation,validating:this.data.validating,validateError:this.data.validateError,stale:this.formStale,saveError:this.saveError,general:s};return Gs(this.dialog,e,{t:this.t,ws:this.ws,serviceId:this.serviceId,gasUnit:this.data.result?.gas_unit??null,data:r,ref:i,findings:o,notes:Ms(a,this.t,this.locale,this.shownCurrency()),saving:this.data.saving,formContext:l=>this.formContext(r,l),describe:l=>this.describeRef(l),close:()=>this.closeDialog(),formInput:l=>this.onFormInput(l),formSubmit:l=>this.onFormSubmit(l),confirmDelete:()=>{this.commit()},taskContract:this.dialog.type==="task"?this.taskContract(r,this.dialog):null,nextPossibleEnd:this.dialog.type==="task"?this.nextPossibleEnd(this.taskContract(r,this.dialog)):null,decimalSign:xt(this.locale)})}};C("household-contracts-service",Qr);var qt=["contracts","costs"];function aa(t){let n=(t??"").split("/").filter(Boolean)[0];if(!n)return null;try{return decodeURIComponent(n)}catch{return null}}var ti=class extends w{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.ws=null;this.locale="en";this.currency=void 0;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.head=null,this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0},head:{state:!0}}}static{this.styles=[T,$`
      :host {
        display: block;
        min-height: 100vh;
        background: var(--primary-background-color);
      }
      header {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 8px;
        height: var(--header-height, 56px);
        padding: 0 12px;
        background: var(--app-header-background-color);
        color: var(--app-header-text-color);
        border-bottom: 1px solid var(--divider-color);
      }
      header .head-menu {
        margin-left: auto;
      }
      header h1 {
        font-size: 20px;
        font-weight: 400;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .icon:focus-visible {
        outline-color: currentColor;
      }
      [role="tablist"] {
        display: flex;
        gap: 4px;
        padding: 0 16px;
        border-bottom: 1px solid var(--divider-color);
        background: var(--app-header-background-color);
      }
      [role="tab"] {
        border: 0;
        border-radius: 0;
        border-bottom: 2px solid transparent;
        min-height: 44px;
        padding: 0 16px;
        color: var(--app-header-text-color, var(--primary-text-color));
        opacity: 0.8;
      }
      [role="tab"][aria-selected="true"] {
        border-bottom-color: var(--app-header-text-color, var(--primary-color));
        opacity: 1;
        font-weight: 500;
      }
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=Ti(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}shouldUpdate(e){return e.has("hass")?this.readContext()||e.size>1:!0}readContext(){let e=this.hass;if(!e)return!1;let r=e.language??tr(e);Ri(this.loadedLanguage,r)&&(this.loadedLanguage=r,this.loadTranslations(r));let i=!1;(!this.ws||this.ws.connection!==e.connection||this.ws.language!==e.language)&&(this.ws=xi(()=>this.hass),i=!0);let o=tr(e);o!==this.locale&&(this.locale=o,i=!0);let s=e.config?.currency;return s!==this.currency&&(this.currency=s,i=!0),i}willUpdate(e){e.has("route")&&this.applyRoute(),e.has("serviceId")&&(this.head=null)}async loadTranslations(e){try{let r=await this.hass.loadBackendTranslation?.("config_panel",me);if(this.loadedLanguage!==e)return;this.localize=r??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=aa(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(Li(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),ei(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let r=this.pathOf(this.serviceId);if(e!==r&&this.dirty){this.pendingPath=e;return}ei(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=aa(e.slice(this.basePath().length))),ei(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.composedPath().find(s=>s instanceof HTMLAnchorElement&&s.hasAttribute("href"));if(!r)return;let i=r.getAttribute("href");if(!Fi(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:r.target}))return;e.preventDefault(),e.stopPropagation();let o=new URL(i,window.location.origin);this.pendingPath=o.pathname+o.search+o.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let r=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!r)return;e.preventDefault();let i=(qt.indexOf(this.tab)+r+qt.length)%qt.length;this.tab=qt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let r=this.t;return c`<div role="tablist" aria-label=${r("panel.title")} @keydown=${this.onTabKey}>
        ${qt.map(i=>c`<button
            role="tab"
            id="tab-${i}"
            aria-selected=${this.tab===i?"true":"false"}
            aria-controls="tabpanel"
            tabindex=${this.tab===i?"0":"-1"}
            @click=${()=>this.tab=i}
          >
            ${r(`tab.${i}`)}
          </button>`)}
      </div>
      <div role="tabpanel" id="tabpanel" aria-labelledby="tab-${this.tab}">
        ${this.tab==="costs"?c`<household-contracts-costs .ws=${this.ws} .currency=${this.currency} .t=${r} .locale=${e}></household-contracts-costs>`:c`<household-contracts-overview
              .ws=${this.ws}
              .currency=${this.currency}
              .t=${r}
              .locale=${e}
              .basePath=${this.basePath()}
            ></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=this.locale;return c`
      <header>
        ${this.narrow?c`<button class="icon" aria-label=${e("panel.menu")} @click=${this.toggleMenu}>${D(uo)}</button>`:m}
        ${this.serviceId?c`<button class="icon" aria-label=${e("panel.back")} @click=${()=>this.go(this.basePath())}>${D(po)}</button>`:m}
        <h1>${this.serviceId&&this.head?this.head.title:e("panel.title")}</h1>
        ${this.serviceId&&this.head?.actions.length?c`<household-contracts-menu
              class="head-menu"
              label=${`${e("common.actions")}: ${this.head.title}`}
              .items=${this.head.actions.map(i=>({label:i.label,run:()=>this.go(i.href)}))}
            ></household-contracts-menu>`:m}
      </header>
      <main @hc-navigate=${i=>this.go(i.detail.path)}>
        ${this.serviceId?c`<household-contracts-service
              .ws=${this.ws}
              .currency=${this.currency}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${r}
              .narrow=${this.narrow}
              @hc-dirty=${i=>this.dirty=i.detail.dirty}
              @hc-page-head=${i=>this.head=i.detail}
            ></household-contracts-service>`:this.renderStart(r)}
      </main>
      ${this.pendingPath?It({heading:e("leave.title"),body:c`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),danger:!0,t:e,onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):m}
    `}};function ei(t,n=!1){n?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}C("household-contracts-panel",ti);export{ti as HouseholdContractsPanel,qt as TABS,ei as navigate,aa as serviceOf};
