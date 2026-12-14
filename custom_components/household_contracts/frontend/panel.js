/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var ge=globalThis,ve=ge.ShadowRoot&&(ge.ShadyCSS===void 0||ge.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Me=Symbol(),ht=new WeakMap,te=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==Me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(ve&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=ht.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&ht.set(e,i))}return i}toString(){return this.cssText}},mt=s=>new te(typeof s=="string"?s:s+"",void 0,Me),k=(s,...i)=>{let e=s.length===1?s[0]:i.reduce((t,n,r)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+s[r+1],s[0]);return new te(e,s,Me)},ft=(s,i)=>{if(ve)s.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),n=ge.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,s.appendChild(t)}},Le=ve?s=>s:s=>s instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return mt(e)})(s):s;var{is:$i,defineProperty:yi,getOwnPropertyDescriptor:_i,getOwnPropertyNames:xi,getOwnPropertySymbols:wi,getPrototypeOf:ki}=Object,be=globalThis,gt=be.trustedTypes,Ei=gt?gt.emptyScript:"",Si=be.reactiveElementPolyfillSupport,ie=(s,i)=>s,Fe={toAttribute(s,i){switch(i){case Boolean:s=s?Ei:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,i){let e=s;switch(i){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},bt=(s,i)=>!$i(s,i),vt={attribute:!0,type:String,converter:Fe,reflect:!1,useDefault:!1,hasChanged:bt};Symbol.metadata??=Symbol("metadata"),be.litPropertyMetadata??=new WeakMap;var P=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=vt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(i,t,e);n!==void 0&&yi(this.prototype,i,n)}}static getPropertyDescriptor(i,e,t){let{get:n,set:r}=_i(this.prototype,i)??{get(){return this[e]},set(o){this[e]=o}};return{get:n,set(o){let a=n?.call(this);r?.call(this,o),this.requestUpdate(i,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??vt}static _$Ei(){if(this.hasOwnProperty(ie("elementProperties")))return;let i=ki(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(ie("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ie("properties"))){let e=this.properties,t=[...xi(e),...wi(e)];for(let n of t)this.createProperty(n,e[n])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let n of t)e.unshift(Le(n))}else i!==void 0&&e.push(Le(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ft(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),n=this.constructor._$Eu(i,t);if(n!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:Fe).toAttribute(e,t.type);this._$Em=i,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(i,e){let t=this.constructor,n=t._$Eh.get(i);if(n!==void 0&&this._$Em!==n){let r=t.getPropertyOptions(n),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Fe;this._$Em=n;let a=o.fromAttribute(e,r.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(i,e,t,n=!1,r){if(i!==void 0){let o=this.constructor;if(n===!1&&(r=this[i]),t??=o.getPropertyOptions(i),!((t.hasChanged??bt)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(i)&&!this.hasAttribute(o._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:n,wrapped:r},o){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,o??e??this[i]),r!==!0||o!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),n===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,r]of t){let{wrapped:o}=r,a=this[n];o!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,r,a)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};P.elementStyles=[],P.shadowRootOptions={mode:"open"},P[ie("elementProperties")]=new Map,P[ie("finalized")]=new Map,Si?.({ReactiveElement:P}),(be.reactiveElementVersions??=[]).push("2.1.2");var ze=globalThis,$t=s=>s,$e=ze.trustedTypes,yt=$e?$e.createPolicy("lit-html",{createHTML:s=>s}):void 0,St="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,Ct="?"+T,Ci=`<${Ct}>`,U=document,re=()=>U.createComment(""),se=s=>s===null||typeof s!="object"&&typeof s!="function",Be=Array.isArray,Ii=s=>Be(s)||typeof s?.[Symbol.iterator]=="function",Oe=`[ 	
\f\r]`,ne=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_t=/-->/g,xt=/>/g,O=RegExp(`>|${Oe}(?:([^\\s"'>=/]+)(${Oe}*=${Oe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),wt=/'/g,kt=/"/g,It=/^(?:script|style|textarea|title)$/i,Ke=s=>(i,...e)=>({_$litType$:s,strings:i,values:e}),l=Ke(1),mn=Ke(2),fn=Ke(3),H=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Et=new WeakMap,N=U.createTreeWalker(U,129);function At(s,i){if(!Be(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return yt!==void 0?yt.createHTML(i):i}var Ai=(s,i)=>{let e=s.length-1,t=[],n,r=i===2?"<svg>":i===3?"<math>":"",o=ne;for(let a=0;a<e;a++){let d=s[a],c,p,m=-1,g=0;for(;g<d.length&&(o.lastIndex=g,p=o.exec(d),p!==null);)g=o.lastIndex,o===ne?p[1]==="!--"?o=_t:p[1]!==void 0?o=xt:p[2]!==void 0?(It.test(p[2])&&(n=RegExp("</"+p[2],"g")),o=O):p[3]!==void 0&&(o=O):o===O?p[0]===">"?(o=n??ne,m=-1):p[1]===void 0?m=-2:(m=o.lastIndex-p[2].length,c=p[1],o=p[3]===void 0?O:p[3]==='"'?kt:wt):o===kt||o===wt?o=O:o===_t||o===xt?o=ne:(o=O,n=void 0);let f=o===O&&s[a+1].startsWith("/>")?" ":"";r+=o===ne?d+Ci:m>=0?(t.push(c),d.slice(0,m)+St+d.slice(m)+T+f):d+T+(m===-2?a:f)}return[At(s,r+(s[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},oe=class s{constructor({strings:i,_$litType$:e},t){let n;this.parts=[];let r=0,o=0,a=i.length-1,d=this.parts,[c,p]=Ai(i,e);if(this.el=s.createElement(c,t),N.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(n=N.nextNode())!==null&&d.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let m of n.getAttributeNames())if(m.endsWith(St)){let g=p[o++],f=n.getAttribute(m).split(T),b=/([.?@])?(.*)/.exec(g);d.push({type:1,index:r,name:b[2],strings:f,ctor:b[1]==="."?Ue:b[1]==="?"?He:b[1]==="@"?qe:G}),n.removeAttribute(m)}else m.startsWith(T)&&(d.push({type:6,index:r}),n.removeAttribute(m));if(It.test(n.tagName)){let m=n.textContent.split(T),g=m.length-1;if(g>0){n.textContent=$e?$e.emptyScript:"";for(let f=0;f<g;f++)n.append(m[f],re()),N.nextNode(),d.push({type:2,index:++r});n.append(m[g],re())}}}else if(n.nodeType===8)if(n.data===Ct)d.push({type:2,index:r});else{let m=-1;for(;(m=n.data.indexOf(T,m+1))!==-1;)d.push({type:7,index:r}),m+=T.length-1}r++}}static createElement(i,e){let t=U.createElement("template");return t.innerHTML=i,t}};function Y(s,i,e=s,t){if(i===H)return i;let n=t!==void 0?e._$Co?.[t]:e._$Cl,r=se(i)?void 0:i._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(s),n._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(i=Y(s,n._$AS(s,i.values),n,t)),i}var Ne=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,n=(i?.creationScope??U).importNode(e,!0);N.currentNode=n;let r=N.nextNode(),o=0,a=0,d=t[0];for(;d!==void 0;){if(o===d.index){let c;d.type===2?c=new ae(r,r.nextSibling,this,i):d.type===1?c=new d.ctor(r,d.name,d.strings,this,i):d.type===6&&(c=new Ve(r,this,i)),this._$AV.push(c),d=t[++a]}o!==d?.index&&(r=N.nextNode(),o++)}return N.currentNode=U,n}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},ae=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,n){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=Y(this,i,e),se(i)?i===u||i==null||i===""?(this._$AH!==u&&this._$AR(),this._$AH=u):i!==this._$AH&&i!==H&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Ii(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==u&&se(this._$AH)?this._$AA.nextSibling.data=i:this.T(U.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,n=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=oe.createElement(At(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new Ne(n,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(i){let e=Et.get(i.strings);return e===void 0&&Et.set(i.strings,e=new oe(i)),e}k(i){Be(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let r of i)n===e.length?e.push(t=new s(this.O(re()),this.O(re()),this,this.options)):t=e[n],t._$AI(r),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=$t(i).nextSibling;$t(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,n,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=i,this.name=e,this._$AM=n,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=u}_$AI(i,e=this,t,n){let r=this.strings,o=!1;if(r===void 0)i=Y(this,i,e,0),o=!se(i)||i!==this._$AH&&i!==H,o&&(this._$AH=i);else{let a=i,d,c;for(i=r[0],d=0;d<r.length-1;d++)c=Y(this,a[t+d],e,d),c===H&&(c=this._$AH[d]),o||=!se(c)||c!==this._$AH[d],c===u?i=u:i!==u&&(i+=(c??"")+r[d+1]),this._$AH[d]=c}o&&!n&&this.j(i)}j(i){i===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},Ue=class extends G{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===u?void 0:i}},He=class extends G{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==u)}},qe=class extends G{constructor(i,e,t,n,r){super(i,e,t,n,r),this.type=5}_$AI(i,e=this){if((i=Y(this,i,e,0)??u)===H)return;let t=this._$AH,n=i===u&&t!==u||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,r=i!==u&&(t===u||n);n&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},Ve=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){Y(this,i)}};var Ri=ze.litHtmlPolyfillSupport;Ri?.(oe,ae),(ze.litHtmlVersions??=[]).push("3.3.3");var Rt=(s,i,e)=>{let t=e?.renderBefore??i,n=t._$litPart$;if(n===void 0){let r=e?.renderBefore??null;t._$litPart$=n=new ae(i.insertBefore(re(),r),r,void 0,e??{})}return n._$AI(s),n};var je=globalThis,x=class extends P{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Rt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}};x._$litElement$=!0,x.finalized=!0,je.litElementHydrateSupport?.({LitElement:x});var Pi=je.litElementPolyfillSupport;Pi?.({LitElement:x});(je.litElementVersions??=[]).push("4.2.2");var q="household_contracts";function ye(s){let i=s;return i?.translation_key??i?.code??"unknown_error"}function V(s){return s?.message??String(s)}function Pt(s){return s.callWS({type:`${q}/overview`})}function Dt(s,i){return s.callWS({type:`${q}/service`,service_id:i})}function Tt(s){return s.language?{language:s.language}:{}}function Mt(s,i,e){return s.callWS({type:`${q}/validate`,service_id:i,data:e,...Tt(s)})}function Lt(s,i,e,t){return s.callWS({type:`${q}/save`,service_id:i,data:e,revision:t,...Tt(s)})}function Ft(s,i){return s.connection.subscribeMessage(i,{type:`${q}/subscribe`})}function S(s,i){customElements.get(s)||customElements.define(s,i)}var Di="component.household_contracts.config_panel.";function Ot(s){return(i,e)=>(s?s(Di+i,e):"")||i}function Nt(s,i){return!!i&&s!==i}function We(s){return s?.locale?.language||s?.language||"en"}function v(s,i){if(!s)return"–";let e=new Date(`${s}T00:00:00Z`);return Number.isNaN(e.getTime())?s:new Intl.DateTimeFormat(i,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function z(s,i,e,t=2){if(s==null||s==="")return"–";let n=typeof s=="number"?s:Number(s);if(!Number.isFinite(n))return String(s);let r={minimumFractionDigits:Math.min(2,t),maximumFractionDigits:t};i&&(r.style="currency",r.currency=i);try{return new Intl.NumberFormat(e,r).format(n)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(n)}}function D(s,i){if(s==null||s==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(s);if(!e)return s;let t=new Intl.NumberFormat(i).formatToParts(1234.5),n=t.find(a=>a.type==="group")?.value??",",r=t.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,n);return`${e[1]?"−":""}${o}${e[3]?r+e[3]:""}`}function Ht(s,i){if(!i.dirty||!s||i.target&&i.target!=="_self")return!1;let e;try{e=new URL(s,i.origin)}catch{return!1}return e.origin!==i.origin?!1:Ut(e.pathname)!==Ut(i.currentPath)}function qt(s,i,e){return s&&i!==null&&i!==e}function Ut(s){return s.length>1&&s.endsWith("/")?s.slice(0,-1):s}var _e=class{constructor(i){this.saving=!1;this.queued=[];this.stale=!1;this.base=i}get revision(){return this.base}get isStale(){return this.stale}onMessage(i){return this.saving?(this.queued.push(i),this.stale):(i!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(i){let e=this.base;return this.saving=!1,this.base=i,this.queued.some(t=>t!==i&&t!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let i=this.queued;this.queued=[];for(let e of i)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var C=k`
  :host {
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
    font-size: 14px;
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
    font-size: 18px;
  }
  h3 {
    font-size: 15px;
  }
  a {
    color: var(--primary-color);
  }
  .muted {
    color: var(--secondary-text-color);
  }
  .error-text {
    color: var(--error-color);
  }
  .card {
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 12px;
    padding: 16px;
  }
  button,
  .button {
    font: inherit;
    border-radius: 18px;
    border: 1px solid var(--divider-color);
    background: transparent;
    color: var(--primary-color);
    padding: 6px 14px;
    min-height: 36px;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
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
  button.small {
    min-height: 28px;
    padding: 2px 10px;
    font-size: 13px;
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  button:focus-visible,
  a:focus-visible,
  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  input,
  select,
  textarea {
    font: inherit;
    color: var(--primary-text-color);
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 6px;
    padding: 6px 8px;
    min-height: 36px;
    width: 100%;
    color-scheme: light dark;
  }
  input[type="checkbox"] {
    width: auto;
    min-height: 0;
  }
  input[aria-invalid="true"],
  select[aria-invalid="true"] {
    border-color: var(--error-color);
  }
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
  .badge {
    display: inline-block;
    border-radius: 10px;
    padding: 1px 8px;
    font-size: 12px;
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
    gap: 8px;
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
`;var Xe=class extends x{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[C,k`
      dialog {
        background: var(--card-background-color);
        color: var(--primary-text-color);
        border: 1px solid var(--divider-color);
        border-radius: 16px;
        padding: 0;
        width: min(560px, calc(100vw - 16px));
        max-height: calc(100vh - 32px);
      }
      :host([wide]) dialog {
        width: min(860px, calc(100vw - 16px));
      }
      dialog::backdrop {
        background: rgba(0, 0, 0, 0.4);
      }
      .frame {
        display: flex;
        flex-direction: column;
        max-height: calc(100vh - 34px);
      }
      h2 {
        padding: 20px 24px 8px;
      }
      .content {
        padding: 8px 24px 16px;
        overflow: auto;
      }
    `]}render(){return l`<dialog aria-labelledby="heading" @cancel=${this.onCancel}>
      <div class="frame">
        <h2 id="heading">${this.heading}</h2>
        <div class="content"><slot></slot></div>
      </div>
    </dialog>`}updated(i){if(!i.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(i){i.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};S("household-contracts-dialog",Xe);var Vt=/^-?\d+(\.\d+)?$/;function K(s){if(!Vt.test(s))return null;let i=s.startsWith("-"),e=i?s.slice(1):s,[t,n=""]=e.split("."),r=BigInt(t+n);return{coef:i?-r:r,scale:n.length}}function le(s){let i=s.coef<0n,e=(i?-s.coef:s.coef).toString(),t=s.scale;for(;t>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),t-=1;t>0&&e==="0"&&(t=0),e=e.padStart(t+1,"0");let n=e.slice(0,e.length-t),r=e.slice(e.length-t);return(i&&e.replace(/0/g,"")!==""?"-":"")+(r?`${n}.${r}`:n)}function xe(s){let i=K(s);if(i===null)return 0;let e=le(i),t=e.indexOf(".");return t<0?0:e.length-t-1}function B(s){return 10n**BigInt(s)}function Ye(s,i,e){let t=s*B(e),n=i;n<0n&&(t=-t,n=-n);let r=t<0n,o=r?-t:t,a=o/n,c=o%n*2n;return(c>n||c===n&&a%2n===1n)&&(a+=1n),{coef:r?-a:a,scale:e}}function Ti(s,i){return s.scale<=i?s:Ye(s.coef,B(s.scale),i)}function zt(s,i,e=6){let t=K(s),n=K(i);if(t===null||n===null)return null;let r=B(2+n.scale)+n.coef,o=t.coef*r,a=B(t.scale+n.scale+2);return le(Ye(o,a,e))}function Bt(s,i,e=10){let t=K(s),n=K(i);if(t===null||n===null)return null;let r=B(2+n.scale)+n.coef;if(r===0n)return null;let o=t.coef*B(2+n.scale),a=r*B(t.scale);return le(Ye(o,a,e))}function j(s){let i=s.trim().replace(/\s+/g,"").replace("−","-");if(i===""||(i.match(/[.,]/g)??[]).length>1)return null;let t=i.replace(",","."),n=t.startsWith(".")?`0${t}`:t.replace(/^-\./,"-0.");if(!Vt.test(n))return null;let r=K(n);return r===null?null:le(r)}function we(s,i=6){let e=K(s);return e===null?s:le(Ti(e,i))}var Mi=/^(\d{4})-(\d{2})-(\d{2})$/;function Kt(s){if(typeof s!="string")return!1;let i=Mi.exec(s);return i?new Date(Date.UTC(+i[1],+i[2]-1,+i[3])).toISOString().slice(0,10)===s:!1}function Ge(s){let[i,e,t]=s.split("-").map(Number);return new Date(Date.UTC(i,e-1,t))}function jt(s){return s.toISOString().slice(0,10)}function M(s,i){let e=Ge(s);return e.setUTCDate(e.getUTCDate()+i),jt(e)}function de(s,i){let[e,t,n]=s.split("-").map(Number),r=e*12+(t-1)+i,o=Math.floor(r/12),a=r-o*12,d=new Date(Date.UTC(o,a+1,0)).getUTCDate();return jt(new Date(Date.UTC(o,a,Math.min(n,d))))}function ke(s,i){return Math.round((Ge(i).getTime()-Ge(s).getTime())/864e5)}function Wt(s=new Date){let i=s.getFullYear(),e=String(s.getMonth()+1).padStart(2,"0"),t=String(s.getDate()).padStart(2,"0");return`${i}-${e}-${t}`}function Je(...s){let i=null;for(let e of s)e&&(i===null||e>i)&&(i=e);return i}function Xt(...s){let i=null;for(let e of s)e&&(i===null||e<i)&&(i=e);return i}var Yt=["price_period","notice","bonus","advance"],J={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances"};function ue(s){return Yt.includes(s.kind)?`contract:${s.contract}/${s.kind}:${s.index}`:`${s.kind}:${s.index}`}function I(s){return JSON.parse(JSON.stringify(s))}function Ee(s){return Array.isArray(s)?`[${s.map(Ee).join(",")}]`:s!==null&&typeof s=="object"?`{${Object.entries(s).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${JSON.stringify(e)}:${Ee(t)}`).join(",")}}`:JSON.stringify(s)??"null"}function Ze(s,i){return s===null||i===null?!1:Ee(s)!==Ee(i)}function Gt(s){return{...s,price_periods:s.price_periods??[],notices:s.notices??[],bonuses:s.bonuses??[],advances:s.advances??[]}}function Jt(s){let i=I(s);return i.tax_periods=i.tax_periods??[],i.conversion_periods=i.conversion_periods??[],i.contracts=(i.contracts??[]).map(Gt),i}function Qe(s,i){let e=J[i.kind];if(Yt.includes(i.kind)){let t=s.contracts[i.contract??-1];if(!t)throw new RangeError(`no contract ${i.contract}`);return t[e]}return s[e]}function W(s,i){try{return Qe(s,i)[i.index]}catch{return}}function pe(s,i,e){let t=I(s),n=Qe(t,i),r=i.kind==="contract"?Gt(e):e,o=i.index;return o<0||o>=n.length?(n.push(I(r)),o=n.length-1):n[o]=I(r),{data:t,ref:{...i,index:o}}}function Zt(s,i){let e=W(s,i);if(!e)return{};if(i.kind==="contract"){let t=e;return{price_periods:t.price_periods.length,notices:t.notices.length,bonuses:t.bonuses.length,advances:t.advances.length}}if(i.kind==="price_period"){let t=e,n=s.contracts[i.contract??-1],r=t.period_id?n.notices.filter(o=>o.period_id===t.period_id).length:0;return{components:t.components.length,linked_notices:r}}return{}}function Qt(s,i){let e=I(s),t=Qe(e,i),[n]=t.splice(i.index,1);if(i.kind==="price_period"&&n){let r=n.period_id;if(r)for(let o of e.contracts[i.contract??-1].notices)o.period_id===r&&(o.period_id=null)}return e}function Li(s){return s.first_term_end?s.first_term_end:s.minimum_term&&s.start?M(de(s.start,s.minimum_term),-1):null}function R(s){return s.end?s.end:s.renewal==="none"?Li(s):null}function ei(s,i){let e=R(s);return!!(i&&e&&i>e)}function ti(s,i){let e=R(s);return!e||!i.valid_from?!1:(i.in_arrears?de(i.valid_from,-(i.interval_months??1)):i.valid_from)>e}var Fi=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function ii(s){return!R(s)}function Oi(s,i){let e=i??R(s);if(!e)throw new Error("end_required");let t={supplier:s.supplier,start:M(e,1),renewal:s.renewal,price_periods:[],notices:[],bonuses:[],advances:[]};for(let n of Fi){let r=s[n];r!=null&&(t[n]=I(r))}return t}function ni(s,i,e){let t=I(s),n=t.contracts[i];if(!n)throw new RangeError(`no contract ${i}`);if(!R(n)){if(!e)throw new Error("end_required");n.end=e}let r=Oi(n),o=pe(t,{kind:"contract",index:-1},r);return t=o.data,{data:t,ref:o.ref}}function Ni(s,i){return{valid_from:i,valid_to:null,components:s.components.map(t=>{let{gross:n,includes_tax:r,...o}=I(t);return t.includes_tax&&t.gross!==void 0?{...o,gross:t.gross,includes_tax:!0}:o}),source_ref:null}}function ri(s,i,e,t){let n=W(s,{kind:"price_period",contract:i,index:e});if(!n)throw new RangeError(`no price period ${e}`);return pe(s,{kind:"price_period",contract:i,index:-1},Ni(n,t))}function Se(s,i){if(!i)return null;let e=null;for(let t of s)t.valid_from<=i&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e?e.rate:null}function he(s,i){let e=s.taxed!==!1;if(s.includes_tax&&s.gross!==void 0)return e?{net:i===null?null:Bt(s.gross,i),gross:s.gross}:{net:s.gross,gross:s.gross};let t=s.net??null;return t===null?{net:null,gross:null}:e?{net:t,gross:i===null?null:zt(t,i,6)}:{net:t,gross:t}}function Ce(s,i,e){let t=he(s,e);return(i==="gross"?t.gross:t.net)??""}function si(s,i,e,t){let n=j(e);if(n===null)return null;let{net:r,gross:o,includes_tax:a,...d}=s;return j(Ce(s,i,t))===n?I(s):i==="gross"&&s.taxed!==!1?{...d,gross:n,includes_tax:!0}:{...d,net:n}}function et(s){let i=I(s);for(let e of i.contracts)for(let t of e.price_periods)t.components=t.components.map(n=>{let{gross:r,includes_tax:o,net:a,...d}=n;return o&&r!==void 0?{...d,gross:r,includes_tax:!0}:a===void 0?d:{...d,net:a}});return i}function tt(s){return s.contracts.map((i,e)=>({start:i.start??"",index:e})).sort((i,e)=>i.start<e.start?-1:i.start>e.start?1:i.index-e.index).map(i=>i.index)}function it(s,i){let e=tt(s);if(e.length===0)return null;let t=null;for(let n of e)s.contracts[n].start<=i&&(t=n);return t??e[0]}var Ui=200,nt=100,Hi=3650,rt=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],qi=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Vi=["indefinite","fixed","none"],ai=["days","weeks","months"],zi=["full","restricted","energy_only","fixed_price"],Bi=["energy_de","telecom_de","window","none"],Ki=["keep","switched","cancelled"],ji=["increase","decrease","terms"],oi=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Wi=["per_day","per_month","per_year"],Xi=[1,2,3,6,12],me=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check"],X={name:"source_ref",type:"text",max:Ui},Ie={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},X],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},X],contract:[{name:"supplier",type:"text",required:!0,max:nt},{name:"tariff",type:"text",max:nt},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:Vi},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:s=>s.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:s=>s.renewal==="fixed"},{name:"guarantee_type",type:"select",options:zi,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:Bi,empty:!0},{name:"special_window",type:"duration",visible:s=>s.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:Ki,empty:!0},{name:"lead_days",type:"lead_days"},X],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},X],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:ji},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},X],bonus:[{name:"label",type:"text",required:!0,max:nt},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},X],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:Xi},{name:"in_arrears",type:"boolean"},X]};function li(s,i={}){let e=i.day??"";switch(s){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null}}}function Yi(s,i){return s==null?"":String(s).replace(".",i)}function di(s,i,e="."){let t={},n=i;for(let r of Ie[s]){let o=n[r.name];switch(r.type){case"boolean":t[r.name]=o===!0;break;case"tristate":t[r.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":t[r.name]=Yi(o,e);break;case"duration":{let a=o;t[r.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};t[r.name]=Object.fromEntries(me.map(d=>[d,a[d]===void 0?"":String(a[d])]));break}case"components":break;default:t[r.name]=o==null?"":String(o)}}return t}function Gi(s,i){return s.visible?s.visible(i):!0}function ci(s,i,e){let t=I(i),n=[];for(let r of Ie[s]){if(r.type==="components")continue;if(!Gi(r,e)){t[r.name]=null;continue}let o=e[r.name];switch(r.type){case"text":{let a=String(o??"").trim();r.max!==void 0&&a.length>r.max&&n.push({field:r.name,code:"text_too_long"}),t[r.name]=a===""?null:a;break}case"date":{let a=String(o??"");a!==""&&!Kt(a)&&n.push({field:r.name,code:"invalid_value"}),t[r.name]=a===""?null:a;break}case"integer":{let a=String(o??"").trim();if(a===""){t[r.name]=null;break}let d=Number(a);Number.isInteger(d)?((r.min!==void 0&&d<r.min||r.max!==void 0&&d>r.max)&&n.push({field:r.name,code:"invalid_value"}),t[r.name]=d):(n.push({field:r.name,code:"invalid_value"}),t[r.name]=null);break}case"decimal":{let a=String(o??"").trim();if(a===""){t[r.name]=null;break}let d=j(a);d===null?(n.push({field:r.name,code:"invalid_value"}),t[r.name]=null):(xe(d)>6&&n.push({field:r.name,code:"too_many_decimals"}),t[r.name]=d);break}case"select":{let a=String(o??""),d=r.options?.find(c=>String(c)===a);t[r.name]=a===""?null:d??a;break}case"boolean":t[r.name]=o===!0;break;case"tristate":t[r.name]=o==="yes"?!0:o==="no"?!1:null;break;case"duration":{let a=o??{},d=String(a.number??"").trim();if(d===""){t[r.name]=null;break}let c=Number(d);(!Number.isInteger(c)||c<0)&&n.push({field:r.name,code:"invalid_value"});let p=i[r.name];t[r.name]={...p??{},number:Number.isInteger(c)?c:0,unit:a.unit||"months"};break}case"lead_days":{let a=o??{},d=i[r.name]??{},c={};for(let[p,m]of Object.entries(d))me.includes(p)||(c[p]=m);for(let p of me){let m=String(a[p]??"").trim();if(m==="")continue;let g=Number(m);if(!Number.isInteger(g)||g<0||g>Hi){n.push({field:r.name,code:"invalid_value"});continue}c[p]=g}t[r.name]=c;break}}r.required&&(t[r.name]===null||t[r.name]==="")&&(n.some(a=>a.field===r.name)||n.push({field:r.name,code:"required"}))}return{item:t,problems:n}}function Z(s){return s==="unit_price"?["per_unit"]:Wi}function Ae(s){return qi.has(s)?oi:oi.filter(i=>i!=="unit_price")}var ui="/config/integrations/integration/household_contracts",st=class extends x{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[C,k`
      :host {
        display: block;
      }
      .page {
        display: grid;
        gap: 20px;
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
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 12px;
      }
      a.card {
        display: grid;
        gap: 8px;
        color: inherit;
        text-decoration: none;
      }
      a.card:hover {
        border-color: var(--primary-color);
      }
      .name {
        display: flex;
        gap: 8px;
        align-items: baseline;
        justify-content: space-between;
      }
      dl {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 4px 12px;
        margin: 0;
        font-size: 13px;
      }
      dt {
        color: var(--secondary-text-color);
      }
      dd {
        margin: 0;
      }
      .badges {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Pt(this.hass),this.error=null}catch(e){this.error=V(e)}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${this.error}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.result.services??[],n=Zi(t);return l`<div class="page">
      <div class="head">
        <p class="muted" style="margin:0">${e("overview.intro")}</p>
        <a class="button" href=${Ji(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${t.length===0?l`<p>${e("overview.no_services")}</p>`:u}
      ${n.map(([r,o])=>l`<section aria-labelledby="cat-${r}">
          <h2 id="cat-${r}" style="margin-bottom:8px">${e(`category.${r}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let t=this.t,n=this.locale,r=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,d=e.gaps?.length??0,c=(e.issues??[]).filter(f=>f!=="period_gap"&&f!=="contract_gap").length,p=e.price,m=p?.unit??null,g=e.balance?.balance;return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${f=>this.open(f,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?l`<span class="badge">${t("overview.meter")}</span>`:u}
      </div>
      <div class="badges">
        ${e.readable===!1?l`<span class="badge error">${t("overview.unreadable")}</span>`:o?u:l`<span class="badge warning">${t("overview.no_contract")}</span>`}
        ${d>0?l`<span class="badge error">${t("overview.gaps",{count:d})}</span>`:u}
        ${c>0?l`<span class="badge error">${t("overview.issues",{count:c})}</span>`:u}
        ${e.open_deadlines?l`<span class="badge">${t("overview.open_deadlines",{count:e.open_deadlines})}</span>`:u}
      </div>
      <dl>
        ${o?l`<dt>${t("overview.contract")}</dt>
              <dd>${o.tariff?`${o.supplier} ${o.tariff}`:o.supplier}</dd>
              <dt>${t("overview.runs")}</dt>
              <dd>${v(o.start,n)} – ${o.end?v(o.end,n):t("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${t("overview.next_possible_end")}</dt><dd>${v(o.next_possible_end,n)}</dd>`:u}
              ${o.guarantee_until?l`<dt>${t("contract.guarantee")}</dt><dd>${t("common.until_date",{date:v(o.guarantee_until,n)})}</dd>`:u}`:u}
        ${a?l`<dt>${t("overview.next_deadline")}</dt>
              <dd>${v(a.date,n)}, ${t(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${t("deadline.overdue")}</span>`:u}</dd>`:u}
        ${typeof p?.gross_per_unit=="number"?l`<dt>${t("overview.price_unit")}</dt><dd>${z(p.gross_per_unit,r,n,4)}${m?` / ${m}`:""}</dd>`:u}
        ${typeof p?.fixed_per_year=="number"?l`<dt>${t("overview.price_year")}</dt><dd>${z(p.fixed_per_year,r,n)}</dd>`:u}
        ${typeof g=="number"?l`<dt>${t("overview.balance")}</dt><dd>${z(g,r,n)}</dd>`:u}
      </dl>
    </a>`}open(e,t){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(t.service_id)}`},bubbles:!0,composed:!0})))}};function Ji(s){return s?`${ui}#config_entry=${encodeURIComponent(s)}`:ui}function Zi(s){let i=new Map;for(let t of s){let n=i.get(t.category)??[];n.push(t),i.set(t.category,n)}let e=t=>{let n=rt.indexOf(t);return n<0?rt.length:n};return[...i.entries()].sort(([t],[n])=>e(t)-e(n)).map(([t,n])=>[t,n.sort((r,o)=>r.name.localeCompare(o.name))])}S("household-contracts-overview",st);var Qi=/^([^[\]]+)((?:\[\d+\])*)$/;function en(s){let i=[];for(let e of s.split(".")){if(e==="")continue;let t=Qi.exec(e);if(!t){i.push({name:e});continue}let n=[...t[2].matchAll(/\[(\d+)\]/g)].map(r=>Number(r[1]));if(n.length===0)i.push({name:t[1]});else{i.push({name:t[1],index:n[0]});for(let r of n.slice(1))i.push({name:"",index:r})}}return i}var Re=Object.fromEntries(Object.entries(J).map(([s,i])=>[i,s])),tn=new Set(["net","gross","includes_tax"]);function pi(s){if(s.length===0)return null;let[i,e]=s;if(i.name==="components"&&i.index!==void 0){if(!e)return`components[${i.index}]`;let t=tn.has(e.name)?"amount":e.name;return`components[${i.index}].${t}`}return i.name}function Pe(s){let i=en(s),[e,t]=i;if(!e||e.index===void 0||!(e.name in Re))return{ref:null,field:e?e.name:null};let n=Re[e.name];if(n==="contract"&&t&&t.index!==void 0&&t.name in Re){let r=Re[t.name];if(r!=="contract"&&r!=="tax_period"&&r!=="conversion_period")return{ref:{kind:r,contract:e.index,index:t.index},field:pi(i.slice(2))}}return n==="contract"||n==="tax_period"||n==="conversion_period"?{ref:{kind:n,index:e.index},field:pi(i.slice(1))}:{ref:null,field:e.name}}function hi(s){let i=new Map,e=[];for(let t of s){let{ref:n}=Pe(t.path??"");if(n===null){e.push(t);continue}let r=ue(n),o=i.get(r)??[];o.push(t),i.set(r,o)}return{byItem:i,general:e}}function mi(s){let i=new Map;for(let e of s){let{field:t}=Pe(e.path??""),n=i.get(t)??[];n.push(e),i.set(t,n)}return i}function ot(s,i,e=!1){let t=ue(i);if(s.byItem.has(t))return!0;if(!e||i.kind!=="contract")return!1;let n=`contract:${i.index}/`;for(let r of s.byItem.keys())if(r.startsWith(n))return!0;return!1}var nn=12;function gi(s,i,e){let t=tt(s),n=de(e,nn),r=t.map(h=>{let _=s.contracts[h],F=R(_);return{index:h,start:_.start,end:F??Je(n,_.start)??n,openEnded:!F,supplier:_.supplier??"",tariff:_.tariff??null,outcome:_.outcome??null,guarantee:_.guarantee_until??null}}),o=[];for(let h of r)o.push(h.start,h.end);let a=new Map;s.contracts.forEach((h,_)=>h.contract_key&&a.set(h.contract_key,_));let d=new Map;s.contracts.forEach((h,_)=>h.contract_id&&d.set(h.contract_id,_));let c=i.filter(h=>!!h.date);for(let h of c)o.push(h.date);let p=Xt(...o)??e,m=Je(...o,M(p,30))??M(e,30),g=Math.max(1,ke(p,m)+1),f=h=>fi(ke(p,h)/g*100),b=(h,_)=>fi((ke(h,_)+1)/g*100,.4),$=r.map(h=>({index:h.index,start:h.start,end:h.end,openEnded:h.openEnded,left:f(h.start),width:b(h.start,h.end),supplier:h.supplier,tariff:h.tariff,outcome:h.outcome})),A=[];for(let h=1;h<r.length;h+=1){let _=r[h-1];if(_.openEnded)continue;let F=M(_.end,1),Te=M(r[h].start,-1);F<=Te&&A.push({first:F,last:Te,left:f(F),width:b(F,Te)})}let L=[];for(let h of r)h.guarantee&&L.push({kind:"guarantee",date:h.guarantee,left:f(h.guarantee),contract:h.index});for(let h of c){let _=(h.contract_id&&d.get(h.contract_id))??(h.contract_key&&a.get(h.contract_key))??null;L.push({kind:h.kind,date:h.date,left:f(h.date),contract:typeof _=="number"?_:null,key:h.key,state:h.state})}let w=[],ee=Number(p.slice(0,4))+1,y=Number(m.slice(0,4)),fe=Math.max(1,Math.ceil((y-ee+1)/12));for(let h=ee;h<=y;h+=fe)w.push({label:String(h),left:f(`${h}-01-01`)});return{from:p,to:m,bars:$,gaps:A,marks:L,ticks:w,today:e>=p&&e<=m?f(e):null}}function fi(s,i=0){return Math.min(100,Math.max(i,Math.round(s*100)/100))}var De=class{constructor(i){this.timer=null;this.sequence=0;this.running=0;this.validate=i.validate,this.onResult=i.onResult,this.onError=i.onError??(()=>{}),this.delay=i.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(i){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(i)},this.delay)}async now(i){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let t=await this.validate(i);return e===this.sequence&&this.onResult(t),t}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(i){let e=this.sequence;this.running+=1;try{let t=await this.validate(i);e===this.sequence&&this.onResult(t)}catch(t){e===this.sequence&&this.onError(t)}finally{this.running-=1}}};var rn=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),sn=0,at=class extends x{constructor(){super();this.uid=`f${sn+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[C,k`
      form {
        display: grid;
        gap: 14px;
      }
      .field {
        display: grid;
        gap: 4px;
      }
      label,
      legend {
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      fieldset {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 8px 12px 12px;
        margin: 0;
      }
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .lead {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 8px;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
        color: var(--primary-text-color);
        font-size: 14px;
      }
      .messages {
        margin: 0;
        padding: 0;
        list-style: none;
        color: var(--error-color);
        font-size: 13px;
      }
      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .component {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 10px;
        margin-top: 10px;
      }
      .component:first-of-type {
        border-top: 0;
        margin-top: 0;
      }
      .component-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 8px;
        align-items: end;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 8px;
      }
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=di(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(t=>{let n=e===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:n,text:this.local(Ce(t,n,e)),edited:!1}})}}local(e){return e.replace(".",this.context.decimalSign)}rate(e){return Se(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:t}=ci(this.kind,this.item,this.values);if(this.kind==="price_period"){let n=this.rate(this.values),r=[];this.rows.forEach((o,a)=>{if(!o.edited){r.push(this.candidate(o,n));return}let d={...o.original,kind:o.kind,basis:o.basis,taxed:o.taxed,label:o.kind==="other_fixed"&&o.label.trim()?o.label.trim():null},c=j(o.text);if(c===null){t.push({field:`components[${a}].amount`,code:o.text.trim()?"invalid_value":"required"}),r.push(d);return}xe(c)>6&&t.push({field:`components[${a}].amount`,code:"too_many_decimals"}),r.push(this.candidate(o,n)??d)}),e.components=r}return{item:e,problems:t}}candidate(e,t){let n={...e.original,kind:e.kind,basis:e.basis,taxed:e.taxed,label:e.kind==="other_fixed"&&e.label.trim()?e.label.trim():null};return e.edited?si(n,e.mode,e.text,t):n}changed(){let{item:e,problems:t}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:t},bubbles:!0,composed:!0}))}setValue(e,t){this.values={...this.values,[e]:t},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:t,problems:n}=this.build();if(n.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return u;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${Ie[this.kind].map(t=>t.visible&&!t.visible(this.values)?u:this.renderField(t,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,t){return{server:this.findings.get(e)??[],own:t.filter(n=>n.field===e)}}renderMessages(e,t,n){return e.length===0&&t.length===0?u:l`<ul class="messages" id=${n??u} role="alert">
      ${t.map(r=>l`<li>${this.t(`problem.${r.code}`)}</li>`)}
      ${e.map(r=>l`<li>${r.message||r.code}</li>`)}
    </ul>`}renderField(e,t){let n=this.t,r=this.fieldId(e.name),o=n(`field.${e.label??e.name}`)+(e.required?" *":""),{server:a,own:d}=this.messagesFor(e.name,t),c=a.length>0||d.length>0?"true":"false",p=c==="true"?`${r}-msg`:u,m=this.values[e.name],g=rn.has(e.name)?l`<span class="hint">${n(`help.${e.name}`)}</span>`:u,f=this.renderMessages(a,d,`${r}-msg`);switch(e.type){case"components":return this.renderComponents(t);case"boolean":return l`<div class="field">
          <label class="check"
            ><input
              type="checkbox"
              id=${r}
              .checked=${m===!0}
              aria-invalid=${c}
              aria-describedby=${p}
              @change=${b=>this.setValue(e.name,b.target.checked)}
            />${n(`field.${e.name}`)}</label
          >
          ${e.name==="in_arrears"?l`<span class="hint">${n("help.in_arrears")}</span>`:u} ${f}
        </div>`;case"select":case"tristate":{let b=this.optionsFor(e);return l`<div class="field">
          <label for=${r}>${o}</label>
          <select
            id=${r}
            aria-invalid=${c}
            aria-describedby=${p}
            @change=${$=>this.setValue(e.name,$.target.value)}
          >
            ${b.map(([$,A])=>l`<option value=${$} ?selected=${String(m??"")===$}>${A}</option>`)}
          </select>
          ${g} ${f}
        </div>`}case"duration":{let b=m??{number:"",unit:"months"};return l`<fieldset aria-describedby=${p}>
          <legend>${o}</legend>
          <div class="row">
            <input
              type="number"
              min="0"
              step="1"
              inputmode="numeric"
              aria-label=${n("field.duration_number")}
              aria-invalid=${c}
              .value=${b.number??""}
              @input=${$=>this.setValue(e.name,{...b,number:$.target.value})}
            />
            <select
              aria-label=${n("field.duration_unit")}
              @change=${$=>this.setValue(e.name,{...b,unit:$.target.value})}
            >
              ${ai.map($=>l`<option value=${$} ?selected=${b.unit===$}>${n(`unit.${$}`)}</option>`)}
            </select>
          </div>
          ${g} ${f}
        </fieldset>`}case"lead_days":{let b=m??{};return l`<fieldset aria-describedby=${p}>
          <legend>${n("field.lead_days")}</legend>
          <span class="hint">${n("help.lead_days")}</span>
          <div class="lead">
            ${me.map($=>{let A=this.fieldId(`lead_${$}`);return l`<div class="field">
                <label for=${A}>${n(`deadline_kind.${$}`)}</label>
                <input
                  id=${A}
                  type="number"
                  min="0"
                  max="3650"
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${c}
                  .value=${b[$]??""}
                  @input=${L=>this.setValue(e.name,{...b,[$]:L.target.value})}
                />
              </div>`})}
          </div>
          ${f}
        </fieldset>`}default:{let b=e.type==="date"?"date":e.type==="integer"?"number":"text";return l`<div class="field">
          <label for=${r}>${o}</label>
          <input
            id=${r}
            type=${b}
            min=${e.type==="date"?"2000-01-01":e.type==="integer"&&e.min!==void 0?e.min:u}
            max=${e.type==="date"?"2099-12-31":e.type==="integer"&&e.max!==void 0?e.max:u}
            step=${e.type==="integer"?"1":u}
            maxlength=${e.type==="text"&&e.max?e.max:u}
            inputmode=${e.type==="decimal"?"decimal":e.type==="integer"?"numeric":u}
            ?required=${e.required}
            aria-required=${e.required?"true":"false"}
            aria-invalid=${c}
            aria-describedby=${p}
            .value=${String(m??"")}
            @input=${$=>this.setValue(e.name,$.target.value)}
          />
          ${g} ${f}
        </div>`}}}optionsFor(e){let t=this.t;if(e.type==="tristate")return[["",t("option.default")],["yes",t("option.yes")],["no",t("option.no")]];if(e.name==="period_id"){let r=this.context.periods??[];return[["",t("option.none")],...r.filter(o=>o.period_id).map(o=>[o.period_id,t("notice.period_option",{from:o.valid_from})])]}let n=(e.options??[]).map(r=>[String(r),t(`option.${e.name}.${r}`)]);if(e.empty){let r=e.name==="special_preset"?"option.category_default":"option.not_set";n.unshift(["",t(r)])}return n}setRow(e,t){let n=this.rows.slice();n[e]={...n[e],...t},this.rows=n,this.changed()}switchMode(e,t){let n=this.rows[e];if(n.mode===t)return;let r=this.rate(this.values),o=this.candidate(n,r),a=o?this.local(Ce(o,t,r)):n.text;this.setRow(e,{mode:t,text:a})}addComponent(){let t=Ae(this.context.category)[0];this.rows=[...this.rows,{original:{kind:t,basis:Z(t)[0],taxed:!0},kind:t,basis:Z(t)[0],taxed:!0,label:"",mode:"gross",text:"",edited:!0}],this.changed()}removeComponent(e){this.rows=this.rows.filter((t,n)=>n!==e),this.changed()}renderComponents(e){let t=this.t,n=this.rate(this.values),{server:r,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${t("field.components")}</legend>
      ${n===null?l`<p class="hint">${t("price.no_tax_rate")}</p>`:l`<p class="hint">${t("price.tax_rate",{rate:D(n,this.context.locale)})}</p>`}
      ${this.rows.map((a,d)=>{let c=`components[${d}]`,p=`${c}.amount`,m=this.messagesFor(p,e),g=["kind","basis","label","taxed"].flatMap(y=>this.findings.get(`${c}.${y}`)??[]),f=this.findings.get(c)??[],b=this.candidate(a,n),$=b?he(b,n):{net:null,gross:null},A=a.mode==="gross"?$.net:$.gross,L=a.mode==="gross"?t("price.net"):t("price.gross"),w={kind:this.fieldId(`${c}-kind`),basis:this.fieldId(`${c}-basis`),label:this.fieldId(`${c}-label`),amount:this.fieldId(`${c}-amount`),mode:this.fieldId(`${c}-mode`)},ee=m.server.length+m.own.length>0?"true":"false";return l`<div class="component" role="group" aria-label=${t("price.component_n",{n:d+1})}>
          <div class="component-grid">
            <div class="field">
              <label for=${w.kind}>${t("field.kind")}</label>
              <select
                id=${w.kind}
                @change=${y=>{let fe=y.target.value,h=Z(fe);this.setRow(d,{kind:fe,basis:h.includes(a.basis)?a.basis:h[0]})}}
              >
                ${Ae(this.context.category).concat(Ae(this.context.category).includes(a.kind)?[]:[a.kind]).map(y=>l`<option value=${y} ?selected=${a.kind===y}>${t(`option.component_kind.${y}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for=${w.basis}>${t("field.basis")}</label>
              <select id=${w.basis} @change=${y=>this.setRow(d,{basis:y.target.value})}>
                ${Z(a.kind).concat(Z(a.kind).includes(a.basis)?[]:[a.basis]).map(y=>l`<option value=${y} ?selected=${a.basis===y}>${t(`option.basis.${y}`)}</option>`)}
              </select>
            </div>
            ${a.kind==="other_fixed"?l`<div class="field">
                  <label for=${w.label}>${t("field.component_label")}</label>
                  <input
                    id=${w.label}
                    maxlength="100"
                    .value=${a.label}
                    @input=${y=>this.setRow(d,{label:y.target.value})}
                  />
                </div>`:u}
            <label class="check"
              ><input
                type="checkbox"
                .checked=${a.taxed}
                @change=${y=>this.setRow(d,{taxed:y.target.checked})}
              />${t("field.taxed")}</label
            >
          </div>
          <div class="component-grid">
            <div class="field">
              <label for=${w.mode}>${t("field.entry_mode")}</label>
              <select
                id=${w.mode}
                ?disabled=${!a.taxed}
                @change=${y=>this.switchMode(d,y.target.value)}
              >
                <option value="gross" ?selected=${a.mode==="gross"}>${t("price.includes_tax")}</option>
                <option value="net" ?selected=${a.mode==="net"}>${t("price.excludes_tax")}</option>
              </select>
            </div>
            <div class="field">
              <label for=${w.amount}>${t("field.amount")} *</label>
              <input
                id=${w.amount}
                inputmode="decimal"
                aria-invalid=${ee}
                aria-describedby=${ee==="true"?`${w.amount}-msg`:`${w.amount}-other`}
                .value=${a.text}
                @input=${y=>this.setRow(d,{text:y.target.value,edited:!0})}
              />
            </div>
            <div class="field">
              <span class="hint" id="${w.amount}-other" aria-live="polite"
                >${a.taxed?l`${L}: ${A===null?"–":D(we(A),this.context.locale)}`:t("price.untaxed")}</span
              >
              <button type="button" class="small danger" @click=${()=>this.removeComponent(d)}>
                ${t("action.remove_component")}
              </button>
            </div>
          </div>
          ${this.renderMessages([...f,...g,...m.server],m.own,`${w.amount}-msg`)}
        </div>`})}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(r,o)}
    </fieldset>`}};S("household-contracts-item-form",at);var lt=class extends x{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=i=>i,this.locale="en"}static{this.styles=[C,k`
      .scroll {
        overflow-x: auto;
      }
      .track {
        position: relative;
        min-width: 560px;
        height: 96px;
        margin: 4px 0;
      }
      .axis {
        position: absolute;
        inset: auto 0 0 0;
        height: 20px;
        border-top: 1px solid var(--divider-color);
      }
      .tick {
        position: absolute;
        top: 0;
        font-size: 11px;
        color: var(--secondary-text-color);
        border-left: 1px solid var(--divider-color);
        padding-left: 3px;
        height: 100%;
      }
      .bar {
        position: absolute;
        top: 22px;
        height: 36px;
        border-radius: 6px;
        border: 2px solid transparent;
        padding: 0 6px;
        min-height: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        display: block;
        text-align: start;
        font-size: 12px;
        color: var(--text-primary-color, var(--card-background-color));
        background: var(--primary-color);
      }
      .bar.keep {
        background: var(--success-color);
      }
      .bar.switched {
        background: var(--secondary-text-color);
      }
      .bar.cancelled {
        background: var(--warning-color);
      }
      .bar.open {
        border-right-style: dashed;
        border-right-color: var(--primary-text-color);
      }
      .bar[aria-pressed="true"] {
        border-color: var(--primary-text-color);
        box-shadow: 0 0 0 2px var(--card-background-color) inset;
      }
      .gap {
        position: absolute;
        top: 22px;
        height: 36px;
        border: 1px dashed var(--error-color);
        border-radius: 6px;
      }
      .mark {
        position: absolute;
        top: 62px;
        width: 0;
        height: 12px;
        border-left: 2px solid var(--secondary-text-color);
      }
      .mark.guarantee {
        border-left-color: var(--warning-color);
      }
      .mark.open-deadline {
        border-left-color: var(--error-color);
      }
      .today {
        position: absolute;
        top: 14px;
        bottom: 20px;
        border-left: 1px dotted var(--primary-text-color);
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .legend span::before {
        content: "";
        display: inline-block;
        width: 10px;
        height: 10px;
        margin-inline-end: 4px;
        vertical-align: -1px;
        border-radius: 2px;
        background: var(--swatch);
      }
    `]}render(){let i=this.timeline;if(!i||i.bars.length===0)return l`<p class="muted">${this.t("service.no_contracts")}</p>`;let e=this.t;return l`<div class="scroll" role="group" aria-label=${e("timeline.title")}>
        <div class="track">
          ${i.ticks.map(t=>l`<div class="tick" style="left:${t.left}%;top:76px;height:20px">${t.label}</div>`)}
          <div class="axis"></div>
          ${i.gaps.map(t=>l`<div
              class="gap"
              style="left:${t.left}%;width:${t.width}%"
              title=${e("timeline.gap",{first:v(t.first,this.locale),last:v(t.last,this.locale)})}
            ></div>`)}
          ${i.bars.map(t=>{let n=t.tariff?`${t.supplier} ${t.tariff}`:t.supplier,r=`${v(t.start,this.locale)} – ${t.openEnded?e("timeline.open_ended"):v(t.end,this.locale)}`;return l`<button
              class="bar ${t.outcome??""} ${t.openEnded?"open":""}"
              style="left:${t.left}%;width:${t.width}%"
              aria-pressed=${this.selected===t.index?"true":"false"}
              title="${n}, ${r}"
              aria-label="${n}, ${r}"
              @click=${()=>this.select(t.index)}
            >
              ${n}
            </button>`})}
          ${i.marks.map(t=>l`<div
              class="mark ${t.kind==="guarantee"?"guarantee":t.state==="open"?"open-deadline":""}"
              style="left:${t.left}%"
              title="${t.kind==="guarantee"?e("timeline.guarantee_end"):e(`deadline_kind.${t.kind}`)}: ${v(t.date,this.locale)}"
            ></div>`)}
          ${i.today!==null?l`<div class="today" style="left:${i.today}%" title=${e("timeline.today")}></div>`:u}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span style="--swatch: var(--primary-color)">${e("outcome.none")}</span>
        <span style="--swatch: var(--success-color)">${e("outcome.keep")}</span>
        <span style="--swatch: var(--secondary-text-color)">${e("outcome.switched")}</span>
        <span style="--swatch: var(--warning-color)">${e("outcome.cancelled")}</span>
        <span style="--swatch: var(--error-color)">${e("timeline.gap_legend")}</span>
      </div>`}select(i){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:i},bubbles:!0,composed:!0}))}};S("household-contracts-timeline",lt);var on={byItem:new Map,general:[]},ct=class extends x{constructor(){super();this.tracker=null;this.unsubscribe=null;this.subscribing=!1;this.loadedId=null;this.candidate=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.result=null,this.draft=null,this.original=null,this.validation=null,this.validating=!1,this.selected=null,this.dialog=null,this.stale=!1,this.saving=!1,this.message=null,this.loadError=null,this.validateError=null,this.validator=new De({validate:e=>(this.validating=!0,Mt(this.hass,this.serviceId,et(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e},onError:e=>{this.validating=!1,this.validateError=V(e)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},result:{state:!0},draft:{state:!0},original:{state:!0},validation:{state:!0},validating:{state:!0},selected:{state:!0},dialog:{state:!0},stale:{state:!0},saving:{state:!0},message:{state:!0},loadError:{state:!0},validateError:{state:!0}}}static{this.styles=[C,k`
      :host {
        display: block;
      }
      .page {
        display: grid;
        gap: 16px;
        padding: 16px;
        max-width: 1200px;
        margin: 0 auto;
      }
      :host([narrow]) .page {
        padding: 8px;
      }
      .head {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
        justify-content: space-between;
      }
      .title {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .status {
        font-size: 13px;
      }
      .banner {
        border: 1px solid var(--warning-color);
        border-radius: 12px;
        padding: 12px 16px;
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
        justify-content: space-between;
      }
      .banner.error {
        border-color: var(--error-color);
      }
      .findings ul {
        margin: 8px 0 0;
        padding-inline-start: 18px;
      }
      .findings li {
        margin: 4px 0;
      }
      .section {
        display: grid;
        gap: 8px;
      }
      .section-head {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        justify-content: space-between;
      }
      .table-wrap {
        overflow-x: auto;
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
      .components {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .contract-grid {
        display: grid;
        gap: 16px;
      }
      .preview ul {
        margin: 4px 0 12px;
        padding-inline-start: 18px;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 8px;
        padding-top: 12px;
      }
      .field {
        display: grid;
        gap: 4px;
      }
      label {
        font-size: 13px;
        color: var(--secondary-text-color);
      }
    `]}today(){return this.result?.today??Wt()}get dirty(){return Ze(this.original,this.draft)}connectedCallback(){super.connectedCallback(),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.validator.cancel();let e=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,e&&Promise.resolve(e()).catch(()=>{})}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.loadedId&&this.load(),e.has("hass")&&this.hass&&this.isConnected&&this.subscribe(),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(e){(e.has("draft")||e.has("original"))&&this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0}))}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.subscribing=!0;try{let e=await Ft(this.hass,t=>{t.service_id!==this.serviceId||!this.tracker||this.tracker.onMessage(t.revision)&&(this.stale=!0)});this.isConnected&&this.subscribing?this.unsubscribe=e:Promise.resolve(e()).catch(()=>{})}catch{}finally{this.subscribing=!1}}}async load(){let e=this.serviceId;this.loadedId=e,this.validator.cancel(),this.loadError=null,this.message=null;try{let t=await Dt(this.hass,e);if(e!==this.serviceId)return;this.result=t,this.original=Jt(t.data),this.draft=this.original,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.dialog=null,this.tracker=new _e(t.revision);let n=this.today();(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=it(this.draft,n))}catch(t){this.loadError=ye(t)==="not_found"||ye(t)==="unknown_service"?this.t("service.not_found"):V(t)}}setDraft(e){this.draft=e,this.candidate=null,this.message=null,Ze(this.original,e)?this.validator.schedule(e):(this.validator.cancel(),this.validation=null,this.validating=!1)}placed(){return this.validation?hi(this.validation.findings??[]):on}openItem(e,t=!1,n){if(!this.draft)return;let r=this.today(),o=n??W(this.draft,e),a=e;if(t){let d=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=n??li(e.kind,{day:e.kind==="contract"?r:d?.start??r});let c=e.contract!==void 0?this.draft.contracts[e.contract][J[e.kind]]:this.draft[J[e.kind]];a={...e,index:c.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:t})}onFormInput(e){let t=this.dialog;!this.draft||t?.type!=="item"||e.detail.problems.length>0||(this.candidate=pe(this.draft,t.ref,e.detail.item).data,this.validator.schedule(this.candidate))}onFormSubmit(e){let t=this.dialog;if(!this.draft||t?.type!=="item")return;let{data:n,ref:r}=pe(this.draft,t.ref,e.detail.item);this.dialog=null,r.kind==="contract"&&(this.selected=r.index),this.setDraft(n)}closeDialog(){let e=this.candidate!==null;this.dialog=null,this.candidate=null,e&&this.draft&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1))}confirmDelete(e){if(!this.draft)return;let t=Qt(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=t.contracts.length?it(t,this.today()):null),this.setDraft(t)}followUp(e,t){if(!this.draft)return;let{data:n,ref:r}=ni(this.draft,e,t);this.selected=r.index,this.setDraft(n),this.openItem(r)}startFollowUp(e){this.draft&&(ii(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,t){if(!this.draft||e.contract===void 0)return;let{data:n,ref:r}=ri(this.draft,e.contract,e.index,t);this.setDraft(n),this.openItem(r)}async preview(){if(this.draft){this.dialog={type:"preview",result:null};try{let e=await this.validator.now(this.draft);this.validating=!1,this.dialog?.type==="preview"&&(this.dialog={type:"preview",result:e})}catch(e){this.validating=!1,this.dialog?.type==="preview"&&(this.dialog={type:"preview",result:null,error:V(e)})}}}async save(){if(!(!this.draft||!this.tracker||this.saving)){this.saving=!0,this.tracker.startSave();try{let e=await Lt(this.hass,this.serviceId,et(this.draft),this.tracker.revision);if(!e.saved){this.tracker.failed()&&(this.stale=!0),this.validation=e,this.dialog={type:"preview",result:e};return}this.tracker.saved(e.revision),this.dialog=null;let t=this.tracker.isStale;await this.load(),t&&(this.stale=!0),this.message=this.t("service.saved")}catch(e){ye(e)==="stale"?(this.tracker.rejectedStale(),this.stale=!0,this.dialog=null):(this.tracker.failed()&&(this.stale=!0),this.dialog={type:"preview",result:null,error:V(e)},this.draft&&this.validator.schedule(this.draft))}finally{this.saving=!1}}}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.dialog=null,this.draft=this.original}render(){let e=this.t;if(this.loadError)return l`<div class="page"><div class="banner error" role="alert">${this.loadError}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.placed(),n=this.draft,r=this.selected!==null?n.contracts[this.selected]:void 0;return l`<div class="page">
      ${this.renderHead()} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${gi(n,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${o=>this.selected=o.detail.index}
        ></household-contracts-timeline>
      </section>
      ${r&&this.selected!==null?this.renderContract(r,this.selected,t):u}
      ${this.renderTaxPeriods(t)} ${this.renderConversionPeriods(t)} ${this.renderDeadlines()}
      ${this.renderDialog(t)}
    </div>`}renderHead(){let e=this.t,t=this.result,n=this.dirty,r=this.validation?.findings?.length??0,o="";this.saving?o=e("status.saving"):n&&this.validating?o=e("status.checking"):n&&r>0?o=l`<span class="error-text">${e("status.findings",{count:r})}</span>`:n?o=e("status.unsaved"):this.message&&(o=this.message);let a=t.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${a}</h1>
        <div class="actions">
          <span class="badge">${e(`category.${t.category??an(this.draft)}`)}</span>
          ${t.link?.url?l`<a href=${t.link.url}>${e("service.manage_link")}</a>`:u}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${o}</span>
        <button ?disabled=${!n||this.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${!n||this.saving||this.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,t=[];return this.stale&&t.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.validateError&&t.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${this.validateError}</div>`),t.length?l`${t}`:u}renderFindings(){let e=this.t,t=this.dirty?this.validation?.findings??[]:[];return t.length===0?u:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:t.length})}</h2>
      <ul>
        ${t.map(n=>{let{ref:r}=Pe(n.path??""),o=r?this.describeRef(r):e("findings.service");return l`<li>
            <span>${o}: ${n.message||n.code}</span>
            ${r&&this.draft&&W(this.draft,r)?l` <button class="small" @click=${()=>this.showRef(r)}>${e("action.show")}</button>`:u}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let t=this.t,n=this.draft,r=W(n,e),o=t(`kind.${e.kind}`);if(!r)return o;switch(e.kind){case"contract":return`${o} ${dt(r)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${o} ${t("common.from_date",{date:v(r.valid_from,this.locale)})}`;case"notice":return`${o} ${v(r.effective,this.locale)}`;case"bonus":return`${o} ${r.label}`}}rowClass(e,t,n=!1){return[ot(t,e)?"has-findings":"",n?"inactive":""].join(" ").trim()}rowActions(e,t=u){let n=this.t,r=this.describeRef(e);return l`<td class="actions-cell">
      <div class="actions">
        <button class="small" aria-label="${n("action.edit")}: ${r}" @click=${()=>this.openItem(e)}>${n("action.edit")}</button>
        ${t}
        <button class="small danger" aria-label="${n("action.delete")}: ${r}" @click=${()=>this.dialog={type:"delete",ref:e}}>
          ${n("action.delete")}
        </button>
      </div>
    </td>`}renderContract(e,t,n){let r=this.t,o={kind:"contract",index:t},a=this.locale,d=p=>p?`${p.number} ${r(p.number===1?`unit_one.${p.unit}`:`unit.${p.unit}`)}`:"–",c=e.first_term_end?v(e.first_term_end,a):e.minimum_term?e.minimum_term===1?r("contract.month_one"):r("contract.months",{count:e.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
      <div class="section-head">
        <div>
          <h2 id="contract-h">${dt(e)}</h2>
          <span class="muted">${e.contract_key??r("contract.new_key")}</span>
          ${ot(n,o)?l` <span class="badge error">${r("findings.badge")}</span>`:u}
          ${e.outcome?l` <span class="badge">${r(`outcome.${e.outcome}`)}</span>`:u}
        </div>
        <div class="actions">
          <button @click=${()=>this.openItem(o)}>${r("action.edit_contract")}</button>
          <button @click=${()=>this.startFollowUp(t)}>${r("action.follow_up")}</button>
          <button class="danger" @click=${()=>this.dialog={type:"delete",ref:o}}>${r("action.delete_contract")}</button>
        </div>
      </div>
      <dl class="terms">
        ${E(r("field.start"),v(e.start,a))}
        ${E(r("field.end"),e.end?v(e.end,a):r("contract.open_ended"))}
        ${E(r("field.renewal"),r(`option.renewal.${e.renewal}`))}
        ${E(r("contract.term"),c)}
        ${E(r("field.notice_period"),d(e.notice_period))}
        ${e.renewal==="indefinite"?E(r("field.renewal_notice"),d(e.renewal_notice)):u}
        ${e.renewal==="fixed"?E(r("field.renewal_months"),String(e.renewal_months??"–")):u}
        ${E(r("contract.guarantee"),e.guarantee_until?`${e.guarantee_type?r(`option.guarantee_type.${e.guarantee_type}`)+", ":""}${r("common.until_date",{date:v(e.guarantee_until,a)})}`:"–")}
        ${E(r("field.special_preset"),e.special_preset?r(`option.special_preset.${e.special_preset}`):r("option.category_default"))}
        ${e.source_ref?E(r("field.source_ref"),e.source_ref):u}
      </dl>
      ${this.renderPricePeriods(e,t,n)} ${this.renderNotices(e,t,n)}
      ${this.renderBonuses(e,t,n)} ${this.renderAdvances(e,t,n)}
      ${this.renderBilling(e,t)}
    </section>`}sectionHead(e,t,n,r){return l`<div class="section-head">
      <h3 id=${e}>${t}</h3>
      ${n?l`<button class="small" @click=${n}>${r??this.t("action.add")}</button>`:u}
    </div>`}renderPricePeriods(e,t,n){let r=this.t,o=this.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
      ${this.sectionHead("pp-h",r("section.price_periods"),()=>this.openItem({kind:"price_period",contract:t,index:-1},!0),r("action.add_price_period"))}
      ${e.price_periods.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr>
              <th>${r("field.valid_from")}</th><th>${r("field.valid_to")}</th><th>${r("field.components")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${Q(e.price_periods,a=>a.valid_from).map(a=>{let d=e.price_periods[a],c={kind:"price_period",contract:t,index:a},p=ei(e,d.valid_from),m=Se(o,d.valid_from);return l`<tr class=${this.rowClass(c,n,p)}>
                  <td>${v(d.valid_from,this.locale)} ${p?l`<span class="badge">${r("common.inactive")}</span>`:u}</td>
                  <td>${d.valid_to?v(d.valid_to,this.locale):"–"}</td>
                  <td><ul class="components">
                    ${d.components.map(g=>{let f=he(g,m),b=g.kind==="other_fixed"&&g.label?g.label:r(`option.component_kind.${g.kind}`);return l`<li>${b}, ${r(`option.basis.${g.basis}`)}:
                        ${r("price.gross")} ${f.gross===null?"–":D(f.gross,this.locale)} /
                        ${r("price.net")} ${f.net===null?"–":D(we(f.net),this.locale)}
                        ${g.taxed===!1?l`<span class="badge">${r("price.untaxed")}</span>`:u}</li>`})}
                  </ul></td>
                  ${this.rowActions(c,l`<button class="small" aria-label="${r("action.copy")}: ${this.describeRef(c)}" @click=${()=>this.dialog={type:"copy_period",ref:c}}>${r("action.copy")}</button>`)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderNotices(e,t,n){let r=this.t;return l`<div class="section" role="region" aria-labelledby="no-h">
      ${this.sectionHead("no-h",r("section.notices"),()=>this.openItem({kind:"notice",contract:t,index:-1},!0),r("action.add_notice"))}
      ${e.notices.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.received")}</th><th>${r("field.effective")}</th><th>${r("field.kind")}</th><th>${r("field.special_cancellation")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Q(e.notices,o=>o.effective).map(o=>{let a=e.notices[o],d={kind:"notice",contract:t,index:o},c=a.special_cancellation===!0?r("option.yes"):a.special_cancellation===!1?r("option.no"):r("option.default");return l`<tr class=${this.rowClass(d,n)}>
                  <td>${v(a.received,this.locale)}</td>
                  <td>${v(a.effective,this.locale)}</td>
                  <td>${r(`option.kind.${a.kind}`)}</td>
                  <td>${c}</td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBonuses(e,t,n){let r=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="bo-h">
      ${this.sectionHead("bo-h",r("section.bonuses"),()=>this.openItem({kind:"bonus",contract:t,index:-1},!0),r("action.add_bonus"))}
      ${e.bonuses.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.label")}</th><th class="num">${r("field.amount")}</th><th>${r("field.expected")}</th><th>${r("field.received")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Q(e.bonuses,a=>a.expected).map(a=>{let d=e.bonuses[a],c={kind:"bonus",contract:t,index:a};return l`<tr class=${this.rowClass(c,n)}>
                  <td>${d.label}</td>
                  <td class="num">${z(d.amount,o,this.locale,6)}</td>
                  <td>${v(d.expected,this.locale)}</td>
                  <td>${d.received?v(d.received,this.locale):l`<span class="badge warning">${r("bonus.pending")}</span>`}</td>
                  ${this.rowActions(c)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderAdvances(e,t,n){let r=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="ad-h">
      ${this.sectionHead("ad-h",r("section.advances"),()=>this.openItem({kind:"advance",contract:t,index:-1},!0),r("action.add_advance"))}
      ${e.advances.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.first_instalment")}</th><th class="num">${r("field.amount")}</th><th>${r("field.interval_months")}</th><th><span class="visually-hidden">${r("common.state")}</span></th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Q(e.advances,a=>a.valid_from).map(a=>{let d=e.advances[a],c={kind:"advance",contract:t,index:a},p=ti(e,d);return l`<tr class=${this.rowClass(c,n,p)}>
                  <td>${v(d.valid_from,this.locale)}</td>
                  <td class="num">${z(d.amount,o,this.locale,6)}</td>
                  <td>${r(`option.interval_months.${d.interval_months??1}`)}</td>
                  <td>
                    ${d.in_arrears?l`<span class="badge">${r("advance.in_arrears")}</span>`:u}
                    ${p?l`<span class="badge">${r("common.inactive")}</span>`:u}
                  </td>
                  ${this.rowActions(c)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBilling(e,t){let n=this.t;return l`<div class="section" role="region" aria-labelledby="bi-h">
      ${this.sectionHead("bi-h",n("section.billing"))}
      <dl class="terms">
        ${E(n("field.billing_first_end"),e.billing_first_end?v(e.billing_first_end,this.locale):n("billing.from_start"))}
        ${E(n("field.billing_months"),String(e.billing_months??12))}
        ${E(n("billing.last_day"),R(e)?v(R(e),this.locale):n("contract.open_ended"))}
      </dl>
      <div><button class="small" @click=${()=>this.openItem({kind:"contract",index:t})}>${n("action.edit_billing")}</button></div>
    </div>`}renderTaxPeriods(e){let t=this.t,n=this.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
      ${this.sectionHead("tax-h",t("section.tax_periods"),()=>this.openItem({kind:"tax_period",index:-1},!0),t("action.add_tax_period"))}
      ${n.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Q(n,r=>r.valid_from).map(r=>{let o=n[r],a={kind:"tax_period",index:r};return l`<tr class=${this.rowClass(a,e)}>
                  <td>${v(o.valid_from,this.locale)}</td>
                  <td class="num">${D(o.rate,this.locale)} %</td>
                  ${this.rowActions(a)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderConversionPeriods(e){let t=this.t,n=this.draft,r=n.conversion_periods??[],o=this.result?.gas_unit??n.gas_unit;return n.category!=="gas"||o!=="m³"&&r.length===0?u:l`<section class="card section" aria-labelledby="conv-h">
      ${this.sectionHead("conv-h",t("section.conversion_periods"),()=>this.openItem({kind:"conversion_period",index:-1},!0),t("action.add_conversion_period"))}
      ${r.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Q(r,a=>a.valid_from).map(a=>{let d=r[a],c={kind:"conversion_period",index:a};return l`<tr class=${this.rowClass(c,e)}>
                  <td>${v(d.valid_from,this.locale)}</td>
                  <td class="num">${D(d.calorific_value,this.locale)}</td>
                  <td class="num">${D(d.z_number,this.locale)}</td>
                  ${this.rowActions(c)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderDeadlines(){let e=this.t,t=this.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
      ${this.sectionHead("dl-h",e("section.deadlines"))}
      <p class="muted">${e("deadlines.read_only")}</p>
      ${this.dirty?l`<p class="muted">${e("deadlines.saved_state")}</p>`:u}
      ${t.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${e("deadline.date")}</th><th>${e("deadline.kind")}</th><th>${e("deadline.contract")}</th><th>${e("deadline.remind_on")}</th><th>${e("deadline.state")}</th></tr></thead>
            <tbody>
              ${t.map(n=>l`<tr class=${n.state&&n.state!=="open"?"inactive":""}>
                <td>${v(n.date,this.locale)} ${n.overdue&&vi(n)==="open"?l`<span class="badge error">${e("deadline.overdue")}</span>`:u}</td>
                <td>${e(`deadline_kind.${n.kind}`)}</td>
                <td>${n.contract_key??"–"}</td>
                <td>${n.remind_on?v(n.remind_on,this.locale):"–"}</td>
                <td>${e(`deadline_state.${vi(n)}`)}${n.decision?l`, ${e(`outcome.${n.decision}`)}`:u}</td>
              </tr>`)}
            </tbody></table></div>`}
    </section>`}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e){let t=this.draft,n=new Intl.NumberFormat(this.locale).formatToParts(1.5).find(r=>r.type==="decimal")?.value??".";return{category:t.category,taxPeriods:t.tax_periods,periods:e.contract!==void 0?t.contracts[e.contract]?.price_periods:void 0,locale:this.locale,decimalSign:n}}renderDialog(e){let t=this.dialog,n=this.t;if(!t||!this.draft)return u;switch(t.type){case"item":{let r=mi(e.byItem.get(ue(t.ref))??[]),o=n(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return l`<household-contracts-dialog
          open
          .heading=${o}
          ?wide=${t.ref.kind==="contract"||t.ref.kind==="price_period"}
          @hc-dialog-cancel=${this.closeDialog}
        >
          <household-contracts-item-form
            .kind=${t.ref.kind}
            .item=${t.item}
            .context=${this.formContext(t.ref)}
            .findings=${r}
            .t=${n}
            .submitLabel=${n("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted" style="margin:8px 0 0;font-size:12px">${n("dialog.draft_hint")}</p>
        </household-contracts-dialog>`}case"delete":{let r=Zt(this.draft,t.ref),o=Object.entries(r).filter(([,a])=>(a??0)>0).map(([a,d])=>n(`delete.with.${a}`,{count:d??0}));return l`<household-contracts-dialog open .heading=${n("delete.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${n("delete.question",{item:this.describeRef(t.ref)})}</p>
          ${o.length?l`<p>${n("delete.with_it")}</p><ul>${o.map(a=>l`<li>${a}</li>`)}</ul>`:u}
          <p class="muted">${n("dialog.draft_hint")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${n("action.cancel")}</button>
            <button class="primary" @click=${()=>this.confirmDelete(t.ref)}>${n("action.delete")}</button>
          </div>
        </household-contracts-dialog>`}case"follow_up":return this.renderDateDialog(n("follow_up.title"),n("follow_up.question",{contract:dt(this.draft.contracts[t.contract])}),n("follow_up.end"),this.draft.contracts[t.contract].start,r=>{this.dialog=null,this.followUp(t.contract,r)});case"copy_period":{let r=W(this.draft,t.ref);return this.renderDateDialog(n("copy.title"),n("copy.question",{date:v(r?.valid_from,this.locale)}),n("field.valid_from"),r?.valid_from??"",o=>{this.dialog=null,this.copyPeriod(t.ref,o)})}case"preview":return this.renderPreview(t.result,t.error);case"discard":return l`<household-contracts-dialog open .heading=${n("discard.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${n("discard.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${n("action.keep_editing")}</button>
            <button class="primary" @click=${this.discard}>${n("action.discard")}</button>
          </div>
        </household-contracts-dialog>`;case"reload":return l`<household-contracts-dialog open .heading=${n("reload.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${n("reload.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${n("action.cancel")}</button>
            <button class="primary" @click=${()=>this.load()}>${n("action.reload")}</button>
          </div>
        </household-contracts-dialog>`}}renderDateDialog(e,t,n,r,o){let a=this.t,d=c=>{c.preventDefault();let p=c.target.querySelector("input");if(!p.value){p.setAttribute("aria-invalid","true"),p.focus();return}o(p.value)};return l`<household-contracts-dialog open .heading=${e} @hc-dialog-cancel=${this.closeDialog}>
      <form @submit=${d} novalidate>
        <p>${t}</p>
        <div class="field">
          <label for="date-input">${n} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${r||"2000-01-01"} max="2099-12-31" />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${a("action.cancel")}</button>
          <button type="submit" class="primary">${a("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`}renderPreview(e,t){let n=this.t,r=this.locale,o=()=>{if(t)return l`<p class="error-text" role="alert">${t}</p>`;if(!e)return l`<p class="muted" role="status">${n("status.checking")}</p>`;let d=e.findings??[],c=e.changes??[],p=e.deadlines??{},m=e.gaps??[],g=(f,b)=>b&&b.length?l`<h3>${f}</h3><ul>${b.map($=>l`<li>${v($.date,r)}: ${$.title??n(`deadline_kind.${$.kind}`)}</li>`)}</ul>`:u;return l`
        ${d.length?l`<p class="error-text" role="alert">${n("preview.invalid",{count:d.length})}</p>
              <ul>${d.map(f=>l`<li>${f.message||f.code}</li>`)}</ul>`:u}
        <h3>${n("preview.changes")}</h3>
        ${c.length?l`<ul>${c.map(f=>l`<li>${n(`change.${f.change}`)}: ${n(`kind.${f.type}`)}
                ${f.type==="contract"?f.id:f.contract_key?`(${f.contract_key})`:f.type==="tax_period"||f.type==="conversion_period"?v(f.id,r):""}</li>`)}</ul>`:l`<p class="muted">${n("preview.no_changes")}</p>`}
        ${g(n("preview.deadlines_added"),p.added)}
        ${g(n("preview.deadlines_changed"),p.changed)}
        ${g(n("preview.deadlines_removed"),p.removed)}
        ${m.length?l`<h3>${n("preview.gaps")}</h3><ul>${m.map(f=>l`<li>${n(`gap.${f.kind}`)}: ${v(f.first,r)} – ${f.last?v(f.last,r):n("contract.open_ended")}</li>`)}</ul>`:u}
      `},a=!!e?.valid&&!t;return l`<household-contracts-dialog open wide .heading=${n("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${o()}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.saving}>${n("action.back")}</button>
        <button class="primary" ?disabled=${!a||this.saving||this.stale} @click=${this.save}>
          ${this.saving?n("status.saving"):n("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function dt(s){return s.tariff?`${s.supplier} ${s.tariff}`:s.supplier||"–"}function an(s){return s?.category??"other"}function vi(s){return s.state?s.state:s.completed?"completed":"open"}function E(s,i){return l`<div><dt>${s}</dt><dd>${i}</dd></div>`}function Q(s,i){return s.map((e,t)=>({key:i(e)??"",index:t})).sort((e,t)=>e.key<t.key?-1:e.key>t.key?1:e.index-t.index).map(e=>e.index)}S("household-contracts-service",ct);var ln="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",dn="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function bi(s){let i=(s??"").split("/").filter(Boolean)[0];return i?decodeURIComponent(i):null}var pt=class extends x{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0}}}static{this.styles=[C,k`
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
      header h1 {
        font-size: 20px;
        font-weight: 400;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .icon {
        border: 0;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        min-height: 0;
        padding: 8px;
        color: inherit;
        justify-content: center;
      }
      .icon svg {
        width: 24px;
        height: 24px;
        fill: currentColor;
      }
      .icon:focus-visible {
        outline-color: currentColor;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 12px;
      }
    `]}get t(){return Ot(this.localize)}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let t=this.hass.language??We(this.hass);Nt(this.loadedLanguage,t)&&(this.loadedLanguage=t,this.loadTranslations(t))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let t=await this.hass.loadBackendTranslation?.("config_panel",q);if(this.loadedLanguage!==e)return;this.localize=t??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=bi(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(qt(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),ut(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let t=this.pathOf(this.serviceId);if(e!==t&&this.dirty){this.pendingPath=e;return}ut(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=bi(e.slice(this.basePath().length))),ut(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!t)return;let n=t.getAttribute("href");if(!Ht(n,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:t.target}))return;e.preventDefault(),e.stopPropagation();let r=new URL(n,window.location.origin);this.pendingPath=r.pathname+r.search+r.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,t=We(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} title=${e("panel.menu")} @click=${this.toggleMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${ln}></path></svg>
            </button>`:u}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${dn}></path></svg>
            </button>`:u}
        <h1>${e("panel.title")}</h1>
      </header>
      <main @hc-navigate=${n=>this.go(n.detail.path)}>
        ${this.serviceId?l`<household-contracts-service
              .hass=${this.hass}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${t}
              .narrow=${this.narrow}
              @hc-dirty=${n=>this.dirty=n.detail.dirty}
            ></household-contracts-service>`:l`<household-contracts-overview .hass=${this.hass} .t=${e} .locale=${t} .basePath=${this.basePath()}></household-contracts-overview>`}
      </main>
      ${this.pendingPath?l`<household-contracts-dialog open .heading=${e("leave.title")} @hc-dialog-cancel=${()=>this.pendingPath=null}>
            <p>${e("leave.question")}</p>
            <div class="buttons">
              <button @click=${()=>this.pendingPath=null}>${e("action.keep_editing")}</button>
              <button class="primary" @click=${this.leave}>${e("action.leave")}</button>
            </div>
          </household-contracts-dialog>`:u}
    `}};function ut(s,i=!1){i?window.history.replaceState(window.history.state,"",s):window.history.pushState(null,"",s),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:i}}))}S("household-contracts-panel",pt);export{pt as HouseholdContractsPanel,ut as navigate,bi as serviceOf};
