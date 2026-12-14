/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var Ae=globalThis,Te=Ae.ShadowRoot&&(Ae.ShadyCSS===void 0||Ae.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ge=Symbol(),Ot=new WeakMap,ce=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==Ge)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(Te&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=Ot.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&Ot.set(e,n))}return n}toString(){return this.cssText}},Nt=s=>new ce(typeof s=="string"?s:s+"",void 0,Ge),S=(s,...n)=>{let e=s.length===1?s[0]:n.reduce((t,i,r)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[r+1],s[0]);return new ce(e,s,Ge)},Ut=(s,n)=>{if(Te)s.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),i=Ae.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,s.appendChild(t)}},Xe=Te?s=>s:s=>s instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return Nt(e)})(s):s;var{is:cs,defineProperty:ds,getOwnPropertyDescriptor:us,getOwnPropertyNames:ps,getOwnPropertySymbols:hs,getPrototypeOf:ms}=Object,Ie=globalThis,Bt=Ie.trustedTypes,fs=Bt?Bt.emptyScript:"",gs=Ie.reactiveElementPolyfillSupport,de=(s,n)=>s,Ze={toAttribute(s,n){switch(n){case Boolean:s=s?fs:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,n){let e=s;switch(n){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Vt=(s,n)=>!cs(s,n),Ht={attribute:!0,type:String,converter:Ze,reflect:!1,useDefault:!1,hasChanged:Vt};Symbol.metadata??=Symbol("metadata"),Ie.litPropertyMetadata??=new WeakMap;var O=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=Ht){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(n,t,e);i!==void 0&&ds(this.prototype,n,i)}}static getPropertyDescriptor(n,e,t){let{get:i,set:r}=us(this.prototype,n)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let a=i?.call(this);r?.call(this,o),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Ht}static _$Ei(){if(this.hasOwnProperty(de("elementProperties")))return;let n=ms(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(de("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(de("properties"))){let e=this.properties,t=[...ps(e),...hs(e)];for(let i of t)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let i of t)e.unshift(Xe(i))}else n!==void 0&&e.push(Xe(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ut(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,t);if(i!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:Ze).toAttribute(e,t.type);this._$Em=n,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(n,e){let t=this.constructor,i=t._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let r=t.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ze;this._$Em=i;let a=o.fromAttribute(e,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,t,i=!1,r){if(n!==void 0){let o=this.constructor;if(i===!1&&(r=this[n]),t??=o.getPropertyOptions(n),!((t.hasChanged??Vt)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(n)&&!this.hasAttribute(o._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:i,wrapped:r},o){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,o??e??this[n]),r!==!0||o!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,r]of t){let{wrapped:o}=r,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};O.elementStyles=[],O.shadowRootOptions={mode:"open"},O[de("elementProperties")]=new Map,O[de("finalized")]=new Map,gs?.({ReactiveElement:O}),(Ie.reactiveElementVersions??=[]).push("2.1.2");var rt=globalThis,qt=s=>s,Me=rt.trustedTypes,zt=Me?Me.createPolicy("lit-html",{createHTML:s=>s}):void 0,Gt="$lit$",H=`lit$${Math.random().toFixed(9).slice(2)}$`,Xt="?"+H,vs=`<${Xt}>`,W=document,pe=()=>W.createComment(""),he=s=>s===null||typeof s!="object"&&typeof s!="function",ot=Array.isArray,bs=s=>ot(s)||typeof s?.[Symbol.iterator]=="function",Qe=`[ 	
\f\r]`,ue=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Kt=/-->/g,jt=/>/g,Y=RegExp(`>|${Qe}(?:([^\\s"'>=/]+)(${Qe}*=${Qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Yt=/'/g,Jt=/"/g,Zt=/^(?:script|style|textarea|title)$/i,at=s=>(n,...e)=>({_$litType$:s,strings:n,values:e}),l=at(1),V=at(2),ui=at(3),G=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Wt=new WeakMap,J=W.createTreeWalker(W,129);function Qt(s,n){if(!ot(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return zt!==void 0?zt.createHTML(n):n}var $s=(s,n)=>{let e=s.length-1,t=[],i,r=n===2?"<svg>":n===3?"<math>":"",o=ue;for(let a=0;a<e;a++){let c=s[a],u,d,h=-1,g=0;for(;g<c.length&&(o.lastIndex=g,d=o.exec(c),d!==null);)g=o.lastIndex,o===ue?d[1]==="!--"?o=Kt:d[1]!==void 0?o=jt:d[2]!==void 0?(Zt.test(d[2])&&(i=RegExp("</"+d[2],"g")),o=Y):d[3]!==void 0&&(o=Y):o===Y?d[0]===">"?(o=i??ue,h=-1):d[1]===void 0?h=-2:(h=o.lastIndex-d[2].length,u=d[1],o=d[3]===void 0?Y:d[3]==='"'?Jt:Yt):o===Jt||o===Yt?o=Y:o===Kt||o===jt?o=ue:(o=Y,i=void 0);let f=o===Y&&s[a+1].startsWith("/>")?" ":"";r+=o===ue?c+vs:h>=0?(t.push(u),c.slice(0,h)+Gt+c.slice(h)+H+f):c+H+(h===-2?a:f)}return[Qt(s,r+(s[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},me=class s{constructor({strings:n,_$litType$:e},t){let i;this.parts=[];let r=0,o=0,a=n.length-1,c=this.parts,[u,d]=$s(n,e);if(this.el=s.createElement(u,t),J.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=J.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Gt)){let g=d[o++],f=i.getAttribute(h).split(H),m=/([.?@])?(.*)/.exec(g);c.push({type:1,index:r,name:m[2],strings:f,ctor:m[1]==="."?tt:m[1]==="?"?nt:m[1]==="@"?st:se}),i.removeAttribute(h)}else h.startsWith(H)&&(c.push({type:6,index:r}),i.removeAttribute(h));if(Zt.test(i.tagName)){let h=i.textContent.split(H),g=h.length-1;if(g>0){i.textContent=Me?Me.emptyScript:"";for(let f=0;f<g;f++)i.append(h[f],pe()),J.nextNode(),c.push({type:2,index:++r});i.append(h[g],pe())}}}else if(i.nodeType===8)if(i.data===Xt)c.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf(H,h+1))!==-1;)c.push({type:7,index:r}),h+=H.length-1}r++}}static createElement(n,e){let t=W.createElement("template");return t.innerHTML=n,t}};function ne(s,n,e=s,t){if(n===G)return n;let i=t!==void 0?e._$Co?.[t]:e._$Cl,r=he(n)?void 0:n._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(s),i._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(n=ne(s,i._$AS(s,n.values),i,t)),n}var et=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,i=(n?.creationScope??W).importNode(e,!0);J.currentNode=i;let r=J.nextNode(),o=0,a=0,c=t[0];for(;c!==void 0;){if(o===c.index){let u;c.type===2?u=new fe(r,r.nextSibling,this,n):c.type===1?u=new c.ctor(r,c.name,c.strings,this,n):c.type===6&&(u=new it(r,this,n)),this._$AV.push(u),c=t[++a]}o!==c?.index&&(r=J.nextNode(),o++)}return J.currentNode=W,i}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},fe=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=ne(this,n,e),he(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==G&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):bs(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&he(this._$AH)?this._$AA.nextSibling.data=n:this.T(W.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,i=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=me.createElement(Qt(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new et(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(n){let e=Wt.get(n.strings);return e===void 0&&Wt.set(n.strings,e=new me(n)),e}k(n){ot(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let r of n)i===e.length?e.push(t=new s(this.O(pe()),this.O(pe()),this,this.options)):t=e[i],t._$AI(r),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=qt(n).nextSibling;qt(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},se=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,i,r){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=p}_$AI(n,e=this,t,i){let r=this.strings,o=!1;if(r===void 0)n=ne(this,n,e,0),o=!he(n)||n!==this._$AH&&n!==G,o&&(this._$AH=n);else{let a=n,c,u;for(n=r[0],c=0;c<r.length-1;c++)u=ne(this,a[t+c],e,c),u===G&&(u=this._$AH[c]),o||=!he(u)||u!==this._$AH[c],u===p?n=p:n!==p&&(n+=(u??"")+r[c+1]),this._$AH[c]=u}o&&!i&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},tt=class extends se{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},nt=class extends se{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},st=class extends se{constructor(n,e,t,i,r){super(n,e,t,i,r),this.type=5}_$AI(n,e=this){if((n=ne(this,n,e,0)??p)===G)return;let t=this._$AH,i=n===p&&t!==p||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,r=n!==p&&(t===p||i);i&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},it=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){ne(this,n)}};var ys=rt.litHtmlPolyfillSupport;ys?.(me,fe),(rt.litHtmlVersions??=[]).push("3.3.3");var en=(s,n,e)=>{let t=e?.renderBefore??n,i=t._$litPart$;if(i===void 0){let r=e?.renderBefore??null;t._$litPart$=i=new fe(n.insertBefore(pe(),r),r,void 0,e??{})}return i._$AI(s),i};var lt=globalThis,w=class extends O{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=en(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}};w._$litElement$=!0,w.finalized=!0,lt.litElementHydrateSupport?.({LitElement:w});var xs=lt.litElementPolyfillSupport;xs?.({LitElement:w});(lt.litElementVersions??=[]).push("4.2.2");var q="household_contracts";function Pe(s){let n=s;return n?.translation_key??n?.code??"unknown_error"}function N(s){return s?.message??String(s)}function tn(s){return s.callWS({type:`${q}/overview`})}function nn(s,n){return s.callWS({type:`${q}/service`,service_id:n})}function ct(s){return s.language?{language:s.language}:{}}function sn(s,n,e){return s.callWS({type:`${q}/validate`,service_id:n,data:e,...ct(s)})}function rn(s,n,e,t){return s.callWS({type:`${q}/save`,service_id:n,data:e,revision:t,...ct(s)})}function on(s,n){return s.callWS({type:`${q}/costs`,year:n,...ct(s)})}function an(s,n){return s.connection.subscribeMessage(n,{type:`${q}/subscribe`})}function E(s,n){customElements.get(s)||customElements.define(s,n)}var _s="component.household_contracts.config_panel.";function ln(s){return(n,e)=>(s?s(_s+n,e):"")||n}function cn(s,n){return!!n&&s!==n}function dt(s){return s?.locale?.language||s?.language||"en"}function y(s,n){if(!s)return"–";let e=new Date(`${s}T00:00:00Z`);return Number.isNaN(e.getTime())?s:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function R(s,n,e,t=2){if(s==null||s==="")return"–";let i=typeof s=="number"?s:Number(s);if(!Number.isFinite(i))return String(s);let r={minimumFractionDigits:Math.min(2,t),maximumFractionDigits:t};n&&(r.style="currency",r.currency=n);try{return new Intl.NumberFormat(e,r).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(i)}}function U(s,n){if(s==null||s==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(s);if(!e)return s;let t=new Intl.NumberFormat(n).formatToParts(1234.5),i=t.find(a=>a.type==="group")?.value??",",r=t.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${o}${e[3]?r+e[3]:""}`}function ge(s,n="short"){let e=new Intl.DateTimeFormat(s,{month:n,timeZone:"UTC"});return Array.from({length:12},(t,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function dn(s,n){return s===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(s/100)}function un(s,n,e){if(s===null)return"–";let t=R(Math.abs(s),n,e);return Math.abs(s)<.005?t:`${s>0?"+":"−"}${t}`}function ut(s,n,e){if(s===null)return"–";let t=Math.abs(s)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(s);return n?`${i} ${n}`:i}function hn(s,n){if(!n.dirty||!s||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(s,n.origin)}catch{return!1}return e.origin!==n.origin?!1:pn(e.pathname)!==pn(n.currentPath)}function mn(s,n,e){return s&&n!==null&&n!==e}function pn(s){return s.length>1&&s.endsWith("/")?s.slice(0,-1):s}var De=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(t=>t!==n&&t!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var A=S`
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
`;var fn=["energy_water","telecommunication","insurance","other"],vn="electricity_feed_in",ws=new Set(["electricity","electricity_feed_in","gas","heat","water"]),ks=new Set(["internet","mobile"]),mt={contract:0,price:0,meter:0};function x(s){return typeof s=="number"&&Number.isFinite(s)?s:null}function Fe(s){return x(s)??0}function bn(s){return ws.has(s)?"energy_water":ks.has(s)?"telecommunication":s==="insurance"?"insurance":"other"}function I(s,n,e=1){return s===null&&n===null?null:(s??0)+e*(n??0)}function Ss(s){return{contract:Fe(s.days_without_contract),price:Fe(s.days_without_price),meter:Fe(s.days_without_meter)}}function $n(s){return s.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),mt)}function yn(s){return s.contract+s.price+s.meter>0}function be(s,n,e=mt){if(!s)return null;let t=x(s.fixed),i=x(s.consumption_costs),r=x(s.bonuses),o=x(s.total)??I(t,i),a=x(s.total_after_bonuses)??(o===null?null:o+(n?1:-1)*(r??0));return{fixed:t,consumptionCosts:i,bonuses:r,total:o,totalAfterBonuses:a,consumption:x(s.consumption),complete:typeof s.complete=="boolean"?s.complete:!yn(e),missing:e}}function xn(s,n,e,t,i){let r=x(e)??I(s.total,x(n?.total)),o=r===null||s.total===null?0:r-s.total;return{fixed:I(s.fixed,x(n?.fixed)),consumptionCosts:I(s.consumptionCosts,x(n?.consumption_costs)),bonuses:s.bonuses,total:r,totalAfterBonuses:x(t)??I(s.totalAfterBonuses,o),consumption:I(s.consumption,x(n?.consumption)),complete:i,missing:s.missing}}var $e={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:mt};function ve(s,n=[]){if(s.every(t=>t===null))return null;let e=$e;return s.forEach((t,i)=>{let r=t??{...$e,complete:!1},o=n[i]??1;e={fixed:I(e.fixed,r.fixed,o),consumptionCosts:I(e.consumptionCosts,r.consumptionCosts,o),bonuses:I(e.bonuses,r.bonuses),total:I(e.total,r.total,o),totalAfterBonuses:I(e.totalAfterBonuses,r.totalAfterBonuses,o),consumption:I(e.consumption,r.consumption,o),complete:e.complete&&r.complete,missing:$n([e.missing,r.missing])}}),e}function pt(s,n=[]){return{expectedBonuses:s.reduce((e,t)=>e+t.expectedBonuses,0),year:ve(s.map(e=>e.year),n)??$e,soFar:ve(s.map(e=>e.soFar),n),previous:ve(s.map(e=>e.previous),n),previousSoFar:ve(s.map(e=>e.previousSoFar),n)}}function ht(s){return typeof s=="number"?s:Number(String(s).slice(5,7))}function _n(s,n){let e=s.kind==="mixed"||s.kind==="projected"?s.kind:"actual",t=Ss(s),i={...be(s,n,t)??$e,complete:!yn(t)},r=typeof s.complete=="boolean"?s.complete:i.complete,o=s.projected??null;return{month:ht(s.month),kind:e,actual:i,figures:xn(i,o,s.expected_total,s.expected_total_after_bonuses,r),consumption:I(i.consumption,x(o?.consumption)),projection:o?.projection??null,previous:be(s.previous,n)}}function Cs(s,n){let e=s.income??s.category===vn,t=(s.months??[]).map(d=>_n(d,e)).sort((d,h)=>d.month-h.month),i=$n(t.map(d=>d.actual.missing)),r=s.total??null,o=be(r,e,i)??ve(t.map(d=>d.actual))??$e,a=n?xn(o,r?.projected,r?.expected_total,r?.expected_total_after_bonuses,o.complete):o,c=n?{...o,complete:t.every(d=>d.kind==="projected"||d.actual.complete)}:null,u=(s.bonuses_expected??[]).reduce((d,h)=>d+Fe(h.amount),0);return{id:s.service_id,name:s.name,category:s.category,group:e?"income":s.group??bn(s.category),unit:s.unit??null,meter:s.meter??t.some(d=>d.consumption!==null),income:e,year:a,expectedBonuses:n?x(r?.bonuses_expected)??u:0,soFar:c,previous:be(r?.previous,e),previousSoFar:n?be(r?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:x(s.average_unit_price),incompleteMonths:x(s.incomplete_months)??x(r?.incomplete_months)??t.filter(d=>!d.figures.complete).length,months:t}}function wn(s){let n=!!s.current,e=(s.services??[]).map(g=>Cs(g,n)),t=(g,f)=>g.name.localeCompare(f.name),i=(g,f)=>({key:g,rows:f.sort(t),...pt(f)}),r=g=>{let f=fn.indexOf(g);return f<0?fn.length:f},o=new Map;for(let g of e.filter(f=>!f.income))o.set(g.group,[...o.get(g.group)??[],g]);let a=[...o.entries()].sort(([g],[f])=>r(g)-r(f)).map(([g,f])=>i(g,f)),c=e.filter(g=>g.income),u=c.length?i("income",c):null,d=pt(a),h=u?pt([d,u],[1,-1]):d;return{year:s.year,today:s.today,currency:s.currency??void 0,current:n,firstYear:Math.min(x(s.first_year)??s.year,s.year),blocks:a,income:u,costs:d,net:h,services:e,errors:s.errors??[]}}function re(s,n){return s?n==="after"?s.totalAfterBonuses:s.total:null}function ye(s,n,e){let t=re(s,e),i=re(n,e);if(t===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let r=t-i;return{previous:i,delta:r,percent:Math.abs(i)<.005?null:r/Math.abs(i)*100,complete:!!(s?.complete&&n?.complete)}}function kn(s,n){let e=[];for(let t=n;t>=Math.min(s,n);t-=1)e.push(t);return e}function ie(s,n,e){if(e===1){let t=n.lastIndexOf("."),i=`${n.slice(0,t)}_one${n.slice(t)}`,r=s(i,{count:e});if(r!==i)return r}return s(n,{count:e})}function z(s,n,e=0,t=!1){if(!n||n.complete)return"";let i=[];return t&&i.push(s("costs.missing.projection")),n.missing.contract&&i.push(ie(s,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(ie(s,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(ie(s,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(ie(s,"costs.missing.months",e)),i.length||i.push(s("costs.missing.other")),`${s("costs.incomplete")}: ${i.join(", ")}`}function Sn(s,n){let e=n?s.services.filter(i=>i.id===n):s.services,t=[];for(let i=1;i<=12;i+=1){let r=0,o=0,a=0,c=null,u=null,d="actual",h=!0;for(let g of e){let f=g.months.find($=>$.month===i);if(!f)continue;(f.kind==="projected"||f.kind==="mixed"&&d==="actual")&&(d=f.kind),h&&=f.figures.complete,g.income?a+=f.figures.total??0:(r+=f.figures.fixed??0,o+=f.figures.consumptionCosts??0);let m=f.previous?.total;m!=null&&(g.income?u=(u??0)+m:c=(c??0)+m)}e.every(g=>g.income)&&u!==null&&(c=-u),t.push({month:i,fixed:r,consumption:o,income:a,previous:c,kind:d,complete:h})}return t}function Es(s,n=4){if(!(s>0))return 1;let e=s/n,t=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(r=>r*t>=e)??10)*t}function Cn(s,n=720,e=260){let o=n-64-8,a=e-12-24,c=Math.max(0,...s.map(b=>Math.max(b.fixed+b.consumption,b.previous??0))),u=Math.min(0,...s.map(b=>Math.min(-b.income,b.previous??0))),d=Es(c-u||1),h=Math.max(d,Math.ceil(c/d-1e-9)*d),g=u<0?Math.max(Math.floor(u/d+1e-9)*d,u-d/4):0,f=a/(h-g),m=b=>12+(h-b)*f,$=[];for(let b=Math.ceil(g/d-1e-9)*d;b<=h+d/2;b+=d)$.push({value:T(b)||0,y:T(m(b))});let C=o/12,D=Math.max(4,C*.6),k=s.map((b,B)=>{let v=T(64+B*C+(C-D)/2),_=m(Math.max(0,b.fixed)),F=m(Math.max(0,b.fixed)+Math.max(0,b.consumption));return{month:b.month,x:v,width:T(D),fixed:{y:T(_),height:T(m(0)-_)},consumption:{y:T(F),height:T(_-F)},income:{y:T(m(0)),height:T(m(-Math.max(0,b.income))-m(0))},hatched:b.kind!=="actual",mixed:b.kind==="mixed"}}),j=s.map((b,B)=>b.previous===null?null:{x:T(64+B*C+C/2),y:T(m(b.previous))});return{width:n,height:e,left:64,top:12,plotWidth:o,plotHeight:a,zero:T(m(0)),ticks:$,bars:k,line:j}}function T(s){return Math.round(s*100)/100}function En(s){let n="",e=!1;for(let t of s){if(!t){e=!1;continue}n+=`${e?"L":"M"}${t.x} ${t.y}`,e=!0}return n}var gn=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function Rn(s){return`household-costs-${s}.csv`}function An(s,n){let e=new Intl.NumberFormat(n).formatToParts(1.5).find(a=>a.type==="decimal")?.value??".",t=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return Rs(a).replace(".",e);let c=String(a),u=/^[=+@]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(u)?`"${u.replace(/"/g,'""')}"`:u},r=[gn.join(t)],o=[...s.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=a.income??a.category===vn,u=[...a.months??[]].sort((d,h)=>ht(d.month)-ht(h.month));for(let d of u){let h=_n(d,c),g=d.projected??null,f=String(h.month).padStart(2,"0"),m={year:s.year,month:`${s.year}-${f}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??bn(a.category),kind:h.kind,complete:h.figures.complete?"yes":"no",days:x(d.days),days_without_contract:x(d.days_without_contract),days_without_price:x(d.days_without_price),days_without_meter:x(d.days_without_meter),fixed:h.actual.fixed,consumption_costs:h.actual.consumptionCosts,consumption:h.actual.consumption,unit:a.unit??null,bonuses:h.actual.bonuses,total:h.actual.total,total_after_bonuses:h.actual.totalAfterBonuses,projected_fixed:x(g?.fixed),projected_consumption_costs:x(g?.consumption_costs),projected_consumption:x(g?.consumption),projection:g?.projection??null,expected_total:h.kind==="actual"?null:h.figures.total,expected_total_after_bonuses:h.kind==="actual"?null:h.figures.totalAfterBonuses,previous_total:h.previous?.total??null,previous_total_after_bonuses:h.previous?.totalAfterBonuses??null,currency:s.currency??null};r.push(gn.map($=>i(m[$])).join(t))}}return`${r.join(`\r
`)}\r
`}function Rs(s){let n=s.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var Tn=S`
  figure {
    margin: 0;
  }
  .chart svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  .chart text {
    fill: var(--secondary-text-color);
    font-size: 11px;
  }
  .chart .grid {
    stroke: var(--divider-color);
    stroke-width: 1;
  }
  .chart .axis {
    stroke: var(--secondary-text-color);
    stroke-width: 1;
  }
  .chart .fixed {
    fill: var(--hc-cost-fixed-color, var(--accent-color, #ff9800));
  }
  .chart .consumption {
    fill: var(--hc-cost-consumption-color, var(--primary-color, #03a9f4));
  }
  .chart .income {
    fill: var(--hc-cost-income-color, var(--success-color, #43a047));
  }
  .chart .previous {
    fill: none;
    stroke: var(--primary-text-color);
    stroke-width: 2;
    stroke-dasharray: 5 3;
  }
  .chart .previous-dot {
    fill: var(--primary-text-color);
  }
  .chart .incomplete {
    fill: var(--warning-color, #ffa600);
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
`;function ft(s,n,e,t,i){return n.height<=0?p:V`<rect class=${t} x=${s} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function Le(s,n=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${s} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":p}></rect>
  </svg>`}function As(){return V`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function In(s){let{months:n,t:e,locale:t,currency:i}=s,r=Cn(n),o=ge(t),a=ge(t,"long"),c=m=>R(m,i,t),u=m=>R(m,i,t,0).replace(/[.,]00(?=\D*$)/,""),d=n.some(m=>m.previous!==null),h=n.some(m=>m.kind!=="actual"),g=r.left+r.plotWidth,f=r.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:s.title})}</figcaption>
    <svg viewBox="0 0 ${r.width} ${r.height}" aria-hidden="true" focusable="false">
      <defs>${As()}</defs>
      ${r.ticks.map(m=>V`<line class=${m.value===0?"axis":"grid"} x1=${r.left} x2=${g} y1=${m.y} y2=${m.y}></line>
          <text x=${r.left-6} y=${m.y+4} text-anchor="end">${u(m.value)}</text>`)}
      ${r.bars.map((m,$)=>V`<g>
          ${ft(m.x,m.fixed,m.width,"fixed",m.hatched)}
          ${ft(m.x,m.consumption,m.width,"consumption",m.hatched)}
          ${ft(m.x,m.income,m.width,"income",m.hatched)}
          ${n[$].complete?p:V`<circle class="incomplete" cx=${m.x+m.width/2} cy=${Math.min(m.consumption.y,m.fixed.y,r.zero)-6} r="3"></circle>`}
          <text x=${r.left+$*f+f/2} y=${r.height-6} text-anchor="middle">${o[$]}</text>
        </g>`)}
      ${d?V`<path class="previous" d=${En(r.line)}></path>
          ${r.line.map(m=>m?V`<circle class="previous-dot" cx=${m.x} cy=${m.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${Le("fixed")}${e("costs.column.fixed")}</li>
      <li>${Le("consumption")}${e("costs.column.consumption_costs")}</li>
      ${s.hasIncome?l`<li>${Le("income")}${e("costs.income")}</li>`:p}
      ${h?l`<li>${Le("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${d?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17" style="stroke:var(--primary-text-color);stroke-width:2;stroke-dasharray:5 3;fill:none"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${n.some(m=>!m.complete)?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="3" style="fill:var(--warning-color, #ffa600)"></circle></svg>${e("costs.incomplete")}
          </li>`:p}
    </ul>
    <table class="visually-hidden">
      <caption>${e("costs.chart.values",{name:s.title})}</caption>
      <thead>
        <tr>
          <th scope="col">${e("costs.column.month")}</th>
          <th scope="col">${e("costs.column.fixed")}</th>
          <th scope="col">${e("costs.column.consumption_costs")}</th>
          ${s.hasIncome?l`<th scope="col">${e("costs.income")}</th>`:p}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.map((m,$)=>l`<tr>
            <th scope="row">${a[$]}</th>
            <td>${c(m.fixed)}</td>
            <td>${c(m.consumption)}</td>
            ${s.hasIncome?l`<td>${c(m.income)}</td>`:p}
            <td>${c(m.previous)}</td>
            <td>${[e(`costs.kind.${m.kind}`),m.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
  </figure>`}var Ts=/^(\d{4})-(\d{2})-(\d{2})$/;function Mn(s){if(typeof s!="string")return!1;let n=Ts.exec(s);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===s:!1}function gt(s){let[n,e,t]=s.split("-").map(Number);return new Date(Date.UTC(n,e-1,t))}function Pn(s){return s.toISOString().slice(0,10)}function K(s,n){let e=gt(s);return e.setUTCDate(e.getUTCDate()+n),Pn(e)}function xe(s,n){let[e,t,i]=s.split("-").map(Number),r=e*12+(t-1)+n,o=Math.floor(r/12),a=r-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return Pn(new Date(Date.UTC(o,a,Math.min(i,c))))}function Oe(s,n){return Math.round((gt(n).getTime()-gt(s).getTime())/864e5)}function Ne(s=new Date){let n=s.getFullYear(),e=String(s.getMonth()+1).padStart(2,"0"),t=String(s.getDate()).padStart(2,"0");return`${n}-${e}-${t}`}function vt(...s){let n=null;for(let e of s)e&&(n===null||e>n)&&(n=e);return n}function Dn(...s){let n=null;for(let e of s)e&&(n===null||e<n)&&(n=e);return n}var Fn=["fixed","consumption_costs","bonuses","total"],Is=new Set(["unreadable","meter_unreadable","calculation_failed"]);function bt(s,n,e){return s?n==="fixed"?s.fixed:n==="consumption_costs"?s.consumptionCosts:n==="bonuses"?s.bonuses:re(s,e):null}var $t=class extends w{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.narrow=!1,this.currentYear=Number(Ne().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[A,Tn,S`
      :host {
        display: block;
      }
      .page {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
        padding: 16px;
        max-width: 1200px;
        margin: 0 auto;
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
      .scroll {
        overflow-x: auto;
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
      .expected {
        font-style: italic;
      }
      .mark {
        color: var(--warning-color);
        font-weight: 700;
        margin-inline-start: 2px;
        cursor: help;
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
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: baseline;
        justify-content: space-between;
      }
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let t=++this.request;this.loading=!0;try{let i=await on(this.hass,e);if(t!==this.request)return;this.result=i,this.view=wn(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(r=>r.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(t!==this.request)return;this.error=N(i)}finally{t===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result)return;let e=new Blob([An(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=Rn(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),0)}money(e){return R(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:p}render(){let e=this.t,t=this.view,i=kn(t?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
      <div class="toolbar">
        <label>
          ${e("costs.year")}
          <select @change=${this.selectYear} .value=${String(this.year)}>
            ${i.map(r=>l`<option value=${r} ?selected=${r===this.year}>${r}</option>`)}
          </select>
        </label>
        <label>
          ${e("costs.basis")}
          <select @change=${r=>this.basis=r.target.value}>
            <option value="before" ?selected=${this.basis==="before"}>${e("costs.basis_before")}</option>
            <option value="after" ?selected=${this.basis==="after"}>${e("costs.basis_after")}</option>
          </select>
        </label>
        <span class="spacer"></span>
        <button @click=${this.download} ?disabled=${!this.result||this.loading}>${e("costs.download")}</button>
      </div>
      ${this.loading?l`<p class="muted" role="status" style="margin:0">${e("common.loading")}</p>`:p}
      ${this.error?l`<div class="card error-text" role="alert">${this.error}</div>`:p}
      ${t&&!this.error?this.renderYear(t):p}
    </div>`}renderYear(e){let t=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${t("costs.no_services")}</p>`;let i=e.services.find(r=>r.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p style="margin:0 0 4px">${t("costs.error.heading")}</p>
            <ul style="margin:0">
              ${e.errors.map(r=>{let o=Is.has(r.code)?r.code:"other";return l`<li>${t(`costs.error.${o}`,{name:r.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?l`<p class="muted" style="margin:0">
            ${t("costs.current_note",{date:y(e.today,this.locale)})}
          </p>`:p}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${t("costs.table_title",{year:e.year})}</h2>
        <div class="scroll">${this.renderTable(e)}</div>
      </section>
      ${i?this.renderMonths(e,i):p}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?t("costs.chart.service",{name:i.name}):t("costs.chart.household")}</h2>
          ${i?l`<button class="small" @click=${()=>this.selected=null}>${t("costs.chart.show_household")}</button>`:p}
        </div>
        ${In({months:Sn(e,i?.id??null),t,locale:this.locale,currency:e.currency,title:i?.name??t("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let t=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${t("costs.column.service")}</th>
          ${Fn.map(r=>l`<th class="num" scope="col">
              ${t(`costs.column.${r}`)}
              ${r==="total"&&i?l`<span class="sub">${t("costs.so_far")} / ${t("costs.expected_year_end")}</span>`:p}
            </th>`)}
          <th class="num" scope="col">${t("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${t("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(r=>this.renderBlock(e,r,t(`costs.group.${r.key}`),t("costs.subtotal",{name:t(`costs.group.${r.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,t("costs.income"),t("costs.income_total"),!0):p}
      <tfoot>
        ${e.income?this.renderTotalRow(e,t("costs.household_costs"),e.costs,""):p}
        ${e.income?this.renderTotalRow(e,t("costs.income"),e.income,"",!0):p}
        ${this.renderTotalRow(e,e.income?t("costs.household_net"):t("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,t,i,r,o=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${t.rows.map(a=>this.renderServiceRow(e,a))}
      ${t.rows.length>1?this.renderTotalRow(e,r,t,"subtotal",o):p}
    </tbody>`}renderServiceRow(e,t){let i=this.t,r=this.selected===t.id,o=e.current?t.soFar?.consumption??null:t.consumption,a=t.averageUnitPrice;return l`<tr class=${r?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${r?"true":"false"} aria-controls="months" @click=${()=>this.toggle(t)}>
          ${t.name}
        </button>
        ${t.meter&&o!==null?l`<span class="sub">
              ${ut(o,t.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:R(a,e.currency,this.locale,4),unit:t.unit??""})}`:p}
            </span>`:p}
        ${t.incompleteMonths?l`<span class="sub">${ie(i,"costs.months.incomplete",t.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,t,t.incompleteMonths,t.income)}
    </tr>`}renderTotalRow(e,t,i,r,o=!1){return l`<tr class=${r}>
      <th class="name" scope="row">${t}</th>
      ${this.renderFigures(e,i,0,o)}
    </tr>`}renderFigures(e,t,i,r){let o=this.t,a=this.basis,c=Fn.map(h=>{let g=h==="total"?this.mark(z(o,e.current?t.soFar:t.year,i)):p;if(!e.current)return l`<td class="num">${this.money(bt(t.year,h,a))}${g}</td>`;let f=h==="total"?this.mark(z(o,t.year,i)):p,m=h==="bonuses"?t.expectedBonuses||null:bt(t.year,h,a),$=m===null?h==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(h==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(m)})}${f}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(bt(t.soFar,h,a))}${g}</span>
        ${$}
      </td>`});if(!e.current){let h=ye(t.year,t.previous,a);return l`${c}
        <td class="num">${this.money(h.previous)}${this.mark(z(o,t.previous))}</td>
        <td class="num">${this.renderDelta(h,r)}</td>`}let u=ye(t.soFar,t.previousSoFar,a),d=ye(t.year,t.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(u.previous)}${this.mark(z(o,t.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(d.previous)})}${this.mark(z(o,t.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(u,r)}</span>
        <span class="line sub expected">${this.renderDelta(d,r)}</span>
      </td>`}renderDelta(e,t=!1){let i=this.t;if(e.delta===null)return l`–`;let r=t?-e.delta:e.delta,o=r>.005?"up":r<-.005?"down":"",a=dn(e.percent,this.locale);return l`<span class=${o}>${un(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?p:this.mark(i("costs.comparison_incomplete"))}`}renderMonths(e,t){let i=this.t,r=ge(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${i("costs.months_title",{name:t.name,year:e.year})}</h2>
        <button class="small" @click=${()=>this.selected=null}>${i("costs.close_months")}</button>
      </div>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="name" scope="col">${i("costs.column.month")}</th>
              <th class="num" scope="col">${i("costs.column.fixed")}</th>
              <th class="num" scope="col">${i("costs.column.consumption_costs")}</th>
              ${t.meter?l`<th class="num" scope="col">${i("costs.column.consumption")}</th>`:p}
              <th class="num" scope="col">${i("costs.column.bonuses")}</th>
              <th class="num" scope="col">${i("costs.column.total")}</th>
              <th class="num" scope="col">${i("costs.column.previous")} (${e.year-1})</th>
              <th class="num" scope="col">${i("costs.column.difference")}</th>
            </tr>
          </thead>
          <tbody>
            ${t.months.map(o=>this.renderMonth(t,o,r[o.month-1]))}
          </tbody>
        </table>
      </div>
    </section>`}renderMonth(e,t,i){let r=this.t,o=this.basis,a=t.figures,c=t.kind!=="actual",u=c?"num expected":"num",d=t.kind==="projected"&&(t.projection==="unavailable"||t.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${i}
        ${c?l`<span class="sub expected">${r(`costs.kind.${t.kind}`)}</span>`:p}
      </th>
      <td class=${u}>${this.money(a.fixed)}</td>
      <td class=${u}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${u}>${ut(t.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${u}>${this.money(a.bonuses)}</td>
      <td class=${u}>${this.money(re(a,o))}${this.mark(z(r,a,0,d))}</td>
      <td class="num">${this.money(re(t.previous,o))}${this.mark(z(r,t.previous))}</td>
      <td class="num">${this.renderDelta(ye(a,t.previous,o),e.income)}</td>
    </tr>`}};E("household-contracts-costs",$t);var yt=class extends w{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[A,S`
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
    </dialog>`}updated(n){if(!n.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(n){n.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};E("household-contracts-dialog",yt);var Ln=/^-?\d+(\.\d+)?$/;function Z(s){if(!Ln.test(s))return null;let n=s.startsWith("-"),e=n?s.slice(1):s,[t,i=""]=e.split("."),r=BigInt(t+i);return{coef:n?-r:r,scale:i.length}}function _e(s){let n=s.coef<0n,e=(n?-s.coef:s.coef).toString(),t=s.scale;for(;t>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),t-=1;t>0&&e==="0"&&(t=0),e=e.padStart(t+1,"0");let i=e.slice(0,e.length-t),r=e.slice(e.length-t);return(n&&e.replace(/0/g,"")!==""?"-":"")+(r?`${i}.${r}`:i)}function Ue(s){let n=Z(s);if(n===null)return 0;let e=_e(n),t=e.indexOf(".");return t<0?0:e.length-t-1}function X(s){return 10n**BigInt(s)}function xt(s,n,e){let t=s*X(e),i=n;i<0n&&(t=-t,i=-i);let r=t<0n,o=r?-t:t,a=o/i,u=o%i*2n;return(u>i||u===i&&a%2n===1n)&&(a+=1n),{coef:r?-a:a,scale:e}}function Ms(s,n){return s.scale<=n?s:xt(s.coef,X(s.scale),n)}function On(s,n,e=6){let t=Z(s),i=Z(n);if(t===null||i===null)return null;let r=X(2+i.scale)+i.coef,o=t.coef*r,a=X(t.scale+i.scale+2);return _e(xt(o,a,e))}function Nn(s,n,e=10){let t=Z(s),i=Z(n);if(t===null||i===null)return null;let r=X(2+i.scale)+i.coef;if(r===0n)return null;let o=t.coef*X(2+i.scale),a=r*X(t.scale);return _e(xt(o,a,e))}function Q(s){let n=s.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let t=n.replace(",","."),i=t.startsWith(".")?`0${t}`:t.replace(/^-\./,"-0.");if(!Ln.test(i))return null;let r=Z(i);return r===null?null:_e(r)}function Be(s,n=6){let e=Z(s);return e===null?s:_e(Ms(e,n))}var Un=["price_period","notice","bonus","advance"],oe={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances"};function ke(s){return Un.includes(s.kind)?`contract:${s.contract}/${s.kind}:${s.index}`:`${s.kind}:${s.index}`}function P(s){return JSON.parse(JSON.stringify(s))}function He(s){return Array.isArray(s)?`[${s.map(He).join(",")}]`:s!==null&&typeof s=="object"?`{${Object.entries(s).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${JSON.stringify(e)}:${He(t)}`).join(",")}}`:JSON.stringify(s)??"null"}function _t(s,n){return s===null||n===null?!1:He(s)!==He(n)}function Bn(s){return{...s,price_periods:s.price_periods??[],notices:s.notices??[],bonuses:s.bonuses??[],advances:s.advances??[]}}function Hn(s){let n=P(s);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(Bn),n}function wt(s,n){let e=oe[n.kind];if(Un.includes(n.kind)){let t=s.contracts[n.contract??-1];if(!t)throw new RangeError(`no contract ${n.contract}`);return t[e]}return s[e]}function ee(s,n){try{return wt(s,n)[n.index]}catch{return}}function Se(s,n,e){let t=P(s),i=wt(t,n),r=n.kind==="contract"?Bn(e):e,o=n.index;return o<0||o>=i.length?(i.push(P(r)),o=i.length-1):i[o]=P(r),{data:t,ref:{...n,index:o}}}function Vn(s,n){let e=ee(s,n);if(!e)return{};if(n.kind==="contract"){let t=e;return{price_periods:t.price_periods.length,notices:t.notices.length,bonuses:t.bonuses.length,advances:t.advances.length}}if(n.kind==="price_period"){let t=e,i=s.contracts[n.contract??-1],r=t.period_id?i.notices.filter(o=>o.period_id===t.period_id).length:0;return{components:t.components.length,linked_notices:r}}return{}}function qn(s,n){let e=P(s),t=wt(e,n),[i]=t.splice(n.index,1);if(n.kind==="price_period"&&i){let r=i.period_id;if(r)for(let o of e.contracts[n.contract??-1].notices)o.period_id===r&&(o.period_id=null)}return e}function Ps(s){return s.first_term_end?s.first_term_end:s.minimum_term&&s.start?K(xe(s.start,s.minimum_term),-1):null}function L(s){return s.end?s.end:s.renewal==="none"?Ps(s):null}function zn(s,n){let e=L(s);return!!(n&&e&&n>e)}function Kn(s,n){let e=L(s);return!e||!n.valid_from?!1:(n.in_arrears?xe(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}var Ds=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function jn(s){return!L(s)}function Fs(s,n){let e=n??L(s);if(!e)throw new Error("end_required");let t={supplier:s.supplier,start:K(e,1),renewal:s.renewal,price_periods:[],notices:[],bonuses:[],advances:[]};for(let i of Ds){let r=s[i];r!=null&&(t[i]=P(r))}return t}function Yn(s,n,e){let t=P(s),i=t.contracts[n];if(!i)throw new RangeError(`no contract ${n}`);if(!L(i)){if(!e)throw new Error("end_required");i.end=e}let r=Fs(i),o=Se(t,{kind:"contract",index:-1},r);return t=o.data,{data:t,ref:o.ref}}function Ls(s,n){return{valid_from:n,valid_to:null,components:s.components.map(t=>{let{gross:i,includes_tax:r,...o}=P(t);return t.includes_tax&&t.gross!==void 0?{...o,gross:t.gross,includes_tax:!0}:o}),source_ref:null}}function Jn(s,n,e,t){let i=ee(s,{kind:"price_period",contract:n,index:e});if(!i)throw new RangeError(`no price period ${e}`);return Se(s,{kind:"price_period",contract:n,index:-1},Ls(i,t))}function Ve(s,n){if(!n)return null;let e=null;for(let t of s)t.valid_from<=n&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e?e.rate:null}function Ce(s,n){let e=s.taxed!==!1;if(s.includes_tax&&s.gross!==void 0)return e?{net:n===null?null:Nn(s.gross,n),gross:s.gross}:{net:s.gross,gross:s.gross};let t=s.net??null;return t===null?{net:null,gross:null}:e?{net:t,gross:n===null?null:On(t,n,6)}:{net:t,gross:t}}function qe(s,n,e){let t=Ce(s,e);return(n==="gross"?t.gross:t.net)??""}function Wn(s,n,e,t){let i=Q(e);if(i===null)return null;let{net:r,gross:o,includes_tax:a,...c}=s;return Q(qe(s,n,t))===i?P(s):n==="gross"&&s.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function kt(s){let n=P(s);for(let e of n.contracts)for(let t of e.price_periods)t.components=t.components.map(i=>{let{gross:r,includes_tax:o,net:a,...c}=i;return o&&r!==void 0?{...c,gross:r,includes_tax:!0}:a===void 0?c:{...c,net:a}});return n}function St(s){return s.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function Ct(s,n){let e=St(s);if(e.length===0)return null;let t=null;for(let i of e)s.contracts[i].start<=n&&(t=i);return t??e[0]}var Os=200,Et=100,Ns=3650,Rt=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],Us=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Bs=["indefinite","fixed","none"],Xn=["days","weeks","months"],Hs=["full","restricted","energy_only","fixed_price"],Vs=["energy_de","telecom_de","window","none"],qs=["keep","switched","cancelled"],zs=["increase","decrease","terms"],Gn=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Ks=["per_day","per_month","per_year"],js=[1,2,3,6,12],Ee=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check"],te={name:"source_ref",type:"text",max:Os},ze={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},te],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},te],contract:[{name:"supplier",type:"text",required:!0,max:Et},{name:"tariff",type:"text",max:Et},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:Bs},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:s=>s.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:s=>s.renewal==="fixed"},{name:"guarantee_type",type:"select",options:Hs,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:Vs,empty:!0},{name:"special_window",type:"duration",visible:s=>s.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:qs,empty:!0},{name:"lead_days",type:"lead_days"},te],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},te],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:zs},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},te],bonus:[{name:"label",type:"text",required:!0,max:Et},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},te],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:js},{name:"in_arrears",type:"boolean"},te]};function Zn(s,n={}){let e=n.day??"";switch(s){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null}}}function Ys(s,n){return s==null?"":String(s).replace(".",n)}function Qn(s,n,e="."){let t={},i=n;for(let r of ze[s]){let o=i[r.name];switch(r.type){case"boolean":t[r.name]=o===!0;break;case"tristate":t[r.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":t[r.name]=Ys(o,e);break;case"duration":{let a=o;t[r.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};t[r.name]=Object.fromEntries(Ee.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:t[r.name]=o==null?"":String(o)}}return t}function Js(s,n){return s.visible?s.visible(n):!0}function es(s,n,e){let t=P(n),i=[];for(let r of ze[s]){if(r.type==="components")continue;if(!Js(r,e)){t[r.name]=null;continue}let o=e[r.name];switch(r.type){case"text":{let a=String(o??"").trim();r.max!==void 0&&a.length>r.max&&i.push({field:r.name,code:"text_too_long"}),t[r.name]=a===""?null:a;break}case"date":{let a=String(o??"");a!==""&&!Mn(a)&&i.push({field:r.name,code:"invalid_value"}),t[r.name]=a===""?null:a;break}case"integer":{let a=String(o??"").trim();if(a===""){t[r.name]=null;break}let c=Number(a);Number.isInteger(c)?((r.min!==void 0&&c<r.min||r.max!==void 0&&c>r.max)&&i.push({field:r.name,code:"invalid_value"}),t[r.name]=c):(i.push({field:r.name,code:"invalid_value"}),t[r.name]=null);break}case"decimal":{let a=String(o??"").trim();if(a===""){t[r.name]=null;break}let c=Q(a);c===null?(i.push({field:r.name,code:"invalid_value"}),t[r.name]=null):(Ue(c)>6&&i.push({field:r.name,code:"too_many_decimals"}),t[r.name]=c);break}case"select":{let a=String(o??""),c=r.options?.find(u=>String(u)===a);t[r.name]=a===""?null:c??a;break}case"boolean":t[r.name]=o===!0;break;case"tristate":t[r.name]=o==="yes"?!0:o==="no"?!1:null;break;case"duration":{let a=o??{},c=String(a.number??"").trim();if(c===""){t[r.name]=null;break}let u=Number(c);(!Number.isInteger(u)||u<0)&&i.push({field:r.name,code:"invalid_value"});let d=n[r.name];t[r.name]={...d??{},number:Number.isInteger(u)?u:0,unit:a.unit||"months"};break}case"lead_days":{let a=o??{},c=n[r.name]??{},u={};for(let[d,h]of Object.entries(c))Ee.includes(d)||(u[d]=h);for(let d of Ee){let h=String(a[d]??"").trim();if(h==="")continue;let g=Number(h);if(!Number.isInteger(g)||g<0||g>Ns){i.push({field:r.name,code:"invalid_value"});continue}u[d]=g}t[r.name]=u;break}}r.required&&(t[r.name]===null||t[r.name]==="")&&(i.some(a=>a.field===r.name)||i.push({field:r.name,code:"required"}))}return{item:t,problems:i}}function ae(s){return s==="unit_price"?["per_unit"]:Ks}function Ke(s){return Us.has(s)?Gn:Gn.filter(n=>n!=="unit_price")}var ts="/config/integrations/integration/household_contracts",At=class extends w{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[A,S`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await tn(this.hass),this.error=null}catch(e){this.error=N(e)}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${this.error}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.result.services??[],i=Gs(t);return l`<div class="page">
      <div class="head">
        <p class="muted" style="margin:0">${e("overview.intro")}</p>
        <a class="button" href=${Ws(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${t.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${i.map(([r,o])=>l`<section aria-labelledby="cat-${r}">
          <h2 id="cat-${r}" style="margin-bottom:8px">${e(`category.${r}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let t=this.t,i=this.locale,r=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,u=(e.issues??[]).filter(f=>f!=="period_gap"&&f!=="contract_gap").length,d=e.price,h=d?.unit??null,g=e.balance?.balance;return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${f=>this.open(f,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?l`<span class="badge">${t("overview.meter")}</span>`:p}
      </div>
      <div class="badges">
        ${e.readable===!1?l`<span class="badge error">${t("overview.unreadable")}</span>`:o?p:l`<span class="badge warning">${t("overview.no_contract")}</span>`}
        ${c>0?l`<span class="badge error">${t("overview.gaps",{count:c})}</span>`:p}
        ${u>0?l`<span class="badge error">${t("overview.issues",{count:u})}</span>`:p}
        ${e.open_deadlines?l`<span class="badge">${t("overview.open_deadlines",{count:e.open_deadlines})}</span>`:p}
      </div>
      <dl>
        ${o?l`<dt>${t("overview.contract")}</dt>
              <dd>${o.tariff?`${o.supplier} ${o.tariff}`:o.supplier}</dd>
              <dt>${t("overview.runs")}</dt>
              <dd>${y(o.start,i)} – ${o.end?y(o.end,i):t("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${t("overview.next_possible_end")}</dt><dd>${y(o.next_possible_end,i)}</dd>`:p}
              ${o.guarantee_until?l`<dt>${t("contract.guarantee")}</dt><dd>${t("common.until_date",{date:y(o.guarantee_until,i)})}</dd>`:p}`:p}
        ${a?l`<dt>${t("overview.next_deadline")}</dt>
              <dd>${y(a.date,i)}, ${t(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${t("deadline.overdue")}</span>`:p}</dd>`:p}
        ${typeof d?.gross_per_unit=="number"?l`<dt>${t("overview.price_unit")}</dt><dd>${R(d.gross_per_unit,r,i,4)}${h?` / ${h}`:""}</dd>`:p}
        ${typeof d?.fixed_per_year=="number"?l`<dt>${t("overview.price_year")}</dt><dd>${R(d.fixed_per_year,r,i)}</dd>`:p}
        ${typeof g=="number"?l`<dt>${t("overview.balance")}</dt><dd>${R(g,r,i)}</dd>`:p}
      </dl>
    </a>`}open(e,t){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(t.service_id)}`},bubbles:!0,composed:!0})))}};function Ws(s){return s?`${ts}#config_entry=${encodeURIComponent(s)}`:ts}function Gs(s){let n=new Map;for(let t of s){let i=n.get(t.category)??[];i.push(t),n.set(t.category,i)}let e=t=>{let i=Rt.indexOf(t);return i<0?Rt.length:i};return[...n.entries()].sort(([t],[i])=>e(t)-e(i)).map(([t,i])=>[t,i.sort((r,o)=>r.name.localeCompare(o.name))])}E("household-contracts-overview",At);var Xs=/^([^[\]]+)((?:\[\d+\])*)$/;function Zs(s){let n=[];for(let e of s.split(".")){if(e==="")continue;let t=Xs.exec(e);if(!t){n.push({name:e});continue}let i=[...t[2].matchAll(/\[(\d+)\]/g)].map(r=>Number(r[1]));if(i.length===0)n.push({name:t[1]});else{n.push({name:t[1],index:i[0]});for(let r of i.slice(1))n.push({name:"",index:r})}}return n}var je=Object.fromEntries(Object.entries(oe).map(([s,n])=>[n,s])),Qs=new Set(["net","gross","includes_tax"]);function ns(s){if(s.length===0)return null;let[n,e]=s;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let t=Qs.has(e.name)?"amount":e.name;return`components[${n.index}].${t}`}return n.name}function Ye(s){let n=Zs(s),[e,t]=n;if(!e||e.index===void 0||!(e.name in je))return{ref:null,field:e?e.name:null};let i=je[e.name];if(i==="contract"&&t&&t.index!==void 0&&t.name in je){let r=je[t.name];if(r!=="contract"&&r!=="tax_period"&&r!=="conversion_period")return{ref:{kind:r,contract:e.index,index:t.index},field:ns(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:ns(n.slice(1))}:{ref:null,field:e.name}}function ss(s){let n=new Map,e=[];for(let t of s){let{ref:i}=Ye(t.path??"");if(i===null){e.push(t);continue}let r=ke(i),o=n.get(r)??[];o.push(t),n.set(r,o)}return{byItem:n,general:e}}function is(s){let n=new Map;for(let e of s){let{field:t}=Ye(e.path??""),i=n.get(t)??[];i.push(e),n.set(t,i)}return n}function Tt(s,n,e=!1){let t=ke(n);if(s.byItem.has(t))return!0;if(!e||n.kind!=="contract")return!1;let i=`contract:${n.index}/`;for(let r of s.byItem.keys())if(r.startsWith(i))return!0;return!1}var ei=12;function os(s,n,e){let t=St(s),i=xe(e,ei),r=t.map(v=>{let _=s.contracts[v],F=L(_);return{index:v,start:_.start,end:F??vt(i,_.start)??i,openEnded:!F,supplier:_.supplier??"",tariff:_.tariff??null,outcome:_.outcome??null,guarantee:_.guarantee_until??null}}),o=[];for(let v of r)o.push(v.start,v.end);let a=new Map;s.contracts.forEach((v,_)=>v.contract_key&&a.set(v.contract_key,_));let c=new Map;s.contracts.forEach((v,_)=>v.contract_id&&c.set(v.contract_id,_));let u=n.filter(v=>!!v.date);for(let v of u)o.push(v.date);let d=Dn(...o)??e,h=vt(...o,K(d,30))??K(e,30),g=Math.max(1,Oe(d,h)+1),f=v=>rs(Oe(d,v)/g*100),m=(v,_)=>rs((Oe(v,_)+1)/g*100,.4),$=r.map(v=>({index:v.index,start:v.start,end:v.end,openEnded:v.openEnded,left:f(v.start),width:m(v.start,v.end),supplier:v.supplier,tariff:v.tariff,outcome:v.outcome})),C=[];for(let v=1;v<r.length;v+=1){let _=r[v-1];if(_.openEnded)continue;let F=K(_.end,1),We=K(r[v].start,-1);F<=We&&C.push({first:F,last:We,left:f(F),width:m(F,We)})}let D=[];for(let v of r)v.guarantee&&D.push({kind:"guarantee",date:v.guarantee,left:f(v.guarantee),contract:v.index});for(let v of u){let _=(v.contract_id&&c.get(v.contract_id))??(v.contract_key&&a.get(v.contract_key))??null;D.push({kind:v.kind,date:v.date,left:f(v.date),contract:typeof _=="number"?_:null,key:v.key,state:v.state})}let k=[],j=Number(d.slice(0,4))+1,b=Number(h.slice(0,4)),B=Math.max(1,Math.ceil((b-j+1)/12));for(let v=j;v<=b;v+=B)k.push({label:String(v),left:f(`${v}-01-01`)});return{from:d,to:h,bars:$,gaps:C,marks:D,ticks:k,today:e>=d&&e<=h?f(e):null}}function rs(s,n=0){return Math.min(100,Math.max(n,Math.round(s*100)/100))}var Je=class{constructor(n){this.timer=null;this.sequence=0;this.running=0;this.validate=n.validate,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let t=await this.validate(n);return e===this.sequence&&this.onResult(t),t}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let t=await this.validate(n);e===this.sequence&&this.onResult(t)}catch(t){e===this.sequence&&this.onError(t)}finally{this.running-=1}}};var ti=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),ni=0,It=class extends w{constructor(){super();this.uid=`f${ni+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[A,S`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=Qn(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(t=>{let i=e===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:i,text:this.local(qe(t,i,e)),edited:!1}})}}local(e){return e.replace(".",this.context.decimalSign)}rate(e){return Ve(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:t}=es(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),r=[];this.rows.forEach((o,a)=>{if(!o.edited){r.push(this.candidate(o,i));return}let c={...o.original,kind:o.kind,basis:o.basis,taxed:o.taxed,label:o.kind==="other_fixed"&&o.label.trim()?o.label.trim():null},u=Q(o.text);if(u===null){t.push({field:`components[${a}].amount`,code:o.text.trim()?"invalid_value":"required"}),r.push(c);return}Ue(u)>6&&t.push({field:`components[${a}].amount`,code:"too_many_decimals"}),r.push(this.candidate(o,i)??c)}),e.components=r}return{item:e,problems:t}}candidate(e,t){let i={...e.original,kind:e.kind,basis:e.basis,taxed:e.taxed,label:e.kind==="other_fixed"&&e.label.trim()?e.label.trim():null};return e.edited?Wn(i,e.mode,e.text,t):i}changed(){let{item:e,problems:t}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:t},bubbles:!0,composed:!0}))}setValue(e,t){this.values={...this.values,[e]:t},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:t,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${ze[this.kind].map(t=>t.visible&&!t.visible(this.values)?p:this.renderField(t,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,t){return{server:this.findings.get(e)??[],own:t.filter(i=>i.field===e)}}renderMessages(e,t,i){return e.length===0&&t.length===0?p:l`<ul class="messages" id=${i??p} role="alert">
      ${t.map(r=>l`<li>${this.t(`problem.${r.code}`)}</li>`)}
      ${e.map(r=>l`<li>${r.message||r.code}</li>`)}
    </ul>`}renderField(e,t){let i=this.t,r=this.fieldId(e.name),o=i(`field.${e.label??e.name}`)+(e.required?" *":""),{server:a,own:c}=this.messagesFor(e.name,t),u=a.length>0||c.length>0?"true":"false",d=u==="true"?`${r}-msg`:p,h=this.values[e.name],g=ti.has(e.name)?l`<span class="hint">${i(`help.${e.name}`)}</span>`:p,f=this.renderMessages(a,c,`${r}-msg`);switch(e.type){case"components":return this.renderComponents(t);case"boolean":return l`<div class="field">
          <label class="check"
            ><input
              type="checkbox"
              id=${r}
              .checked=${h===!0}
              aria-invalid=${u}
              aria-describedby=${d}
              @change=${m=>this.setValue(e.name,m.target.checked)}
            />${i(`field.${e.name}`)}</label
          >
          ${e.name==="in_arrears"?l`<span class="hint">${i("help.in_arrears")}</span>`:p} ${f}
        </div>`;case"select":case"tristate":{let m=this.optionsFor(e);return l`<div class="field">
          <label for=${r}>${o}</label>
          <select
            id=${r}
            aria-invalid=${u}
            aria-describedby=${d}
            @change=${$=>this.setValue(e.name,$.target.value)}
          >
            ${m.map(([$,C])=>l`<option value=${$} ?selected=${String(h??"")===$}>${C}</option>`)}
          </select>
          ${g} ${f}
        </div>`}case"duration":{let m=h??{number:"",unit:"months"};return l`<fieldset aria-describedby=${d}>
          <legend>${o}</legend>
          <div class="row">
            <input
              type="number"
              min="0"
              step="1"
              inputmode="numeric"
              aria-label=${i("field.duration_number")}
              aria-invalid=${u}
              .value=${m.number??""}
              @input=${$=>this.setValue(e.name,{...m,number:$.target.value})}
            />
            <select
              aria-label=${i("field.duration_unit")}
              @change=${$=>this.setValue(e.name,{...m,unit:$.target.value})}
            >
              ${Xn.map($=>l`<option value=${$} ?selected=${m.unit===$}>${i(`unit.${$}`)}</option>`)}
            </select>
          </div>
          ${g} ${f}
        </fieldset>`}case"lead_days":{let m=h??{};return l`<fieldset aria-describedby=${d}>
          <legend>${i("field.lead_days")}</legend>
          <span class="hint">${i("help.lead_days")}</span>
          <div class="lead">
            ${Ee.map($=>{let C=this.fieldId(`lead_${$}`);return l`<div class="field">
                <label for=${C}>${i(`deadline_kind.${$}`)}</label>
                <input
                  id=${C}
                  type="number"
                  min="0"
                  max="3650"
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${u}
                  .value=${m[$]??""}
                  @input=${D=>this.setValue(e.name,{...m,[$]:D.target.value})}
                />
              </div>`})}
          </div>
          ${f}
        </fieldset>`}default:{let m=e.type==="date"?"date":e.type==="integer"?"number":"text";return l`<div class="field">
          <label for=${r}>${o}</label>
          <input
            id=${r}
            type=${m}
            min=${e.type==="date"?"2000-01-01":e.type==="integer"&&e.min!==void 0?e.min:p}
            max=${e.type==="date"?"2099-12-31":e.type==="integer"&&e.max!==void 0?e.max:p}
            step=${e.type==="integer"?"1":p}
            maxlength=${e.type==="text"&&e.max?e.max:p}
            inputmode=${e.type==="decimal"?"decimal":e.type==="integer"?"numeric":p}
            ?required=${e.required}
            aria-required=${e.required?"true":"false"}
            aria-invalid=${u}
            aria-describedby=${d}
            .value=${String(h??"")}
            @input=${$=>this.setValue(e.name,$.target.value)}
          />
          ${g} ${f}
        </div>`}}}optionsFor(e){let t=this.t;if(e.type==="tristate")return[["",t("option.default")],["yes",t("option.yes")],["no",t("option.no")]];if(e.name==="period_id"){let r=this.context.periods??[];return[["",t("option.none")],...r.filter(o=>o.period_id).map(o=>[o.period_id,t("notice.period_option",{from:o.valid_from})])]}let i=(e.options??[]).map(r=>[String(r),t(`option.${e.name}.${r}`)]);if(e.empty){let r=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",t(r)])}return i}setRow(e,t){let i=this.rows.slice();i[e]={...i[e],...t},this.rows=i,this.changed()}switchMode(e,t){let i=this.rows[e];if(i.mode===t)return;let r=this.rate(this.values),o=this.candidate(i,r),a=o?this.local(qe(o,t,r)):i.text;this.setRow(e,{mode:t,text:a})}addComponent(){let t=Ke(this.context.category)[0];this.rows=[...this.rows,{original:{kind:t,basis:ae(t)[0],taxed:!0},kind:t,basis:ae(t)[0],taxed:!0,label:"",mode:"gross",text:"",edited:!0}],this.changed()}removeComponent(e){this.rows=this.rows.filter((t,i)=>i!==e),this.changed()}renderComponents(e){let t=this.t,i=this.rate(this.values),{server:r,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${t("field.components")}</legend>
      ${i===null?l`<p class="hint">${t("price.no_tax_rate")}</p>`:l`<p class="hint">${t("price.tax_rate",{rate:U(i,this.context.locale)})}</p>`}
      ${this.rows.map((a,c)=>{let u=`components[${c}]`,d=`${u}.amount`,h=this.messagesFor(d,e),g=["kind","basis","label","taxed"].flatMap(b=>this.findings.get(`${u}.${b}`)??[]),f=this.findings.get(u)??[],m=this.candidate(a,i),$=m?Ce(m,i):{net:null,gross:null},C=a.mode==="gross"?$.net:$.gross,D=a.mode==="gross"?t("price.net"):t("price.gross"),k={kind:this.fieldId(`${u}-kind`),basis:this.fieldId(`${u}-basis`),label:this.fieldId(`${u}-label`),amount:this.fieldId(`${u}-amount`),mode:this.fieldId(`${u}-mode`)},j=h.server.length+h.own.length>0?"true":"false";return l`<div class="component" role="group" aria-label=${t("price.component_n",{n:c+1})}>
          <div class="component-grid">
            <div class="field">
              <label for=${k.kind}>${t("field.kind")}</label>
              <select
                id=${k.kind}
                @change=${b=>{let B=b.target.value,v=ae(B);this.setRow(c,{kind:B,basis:v.includes(a.basis)?a.basis:v[0]})}}
              >
                ${Ke(this.context.category).concat(Ke(this.context.category).includes(a.kind)?[]:[a.kind]).map(b=>l`<option value=${b} ?selected=${a.kind===b}>${t(`option.component_kind.${b}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for=${k.basis}>${t("field.basis")}</label>
              <select id=${k.basis} @change=${b=>this.setRow(c,{basis:b.target.value})}>
                ${ae(a.kind).concat(ae(a.kind).includes(a.basis)?[]:[a.basis]).map(b=>l`<option value=${b} ?selected=${a.basis===b}>${t(`option.basis.${b}`)}</option>`)}
              </select>
            </div>
            ${a.kind==="other_fixed"?l`<div class="field">
                  <label for=${k.label}>${t("field.component_label")}</label>
                  <input
                    id=${k.label}
                    maxlength="100"
                    .value=${a.label}
                    @input=${b=>this.setRow(c,{label:b.target.value})}
                  />
                </div>`:p}
            <label class="check"
              ><input
                type="checkbox"
                .checked=${a.taxed}
                @change=${b=>this.setRow(c,{taxed:b.target.checked})}
              />${t("field.taxed")}</label
            >
          </div>
          <div class="component-grid">
            <div class="field">
              <label for=${k.mode}>${t("field.entry_mode")}</label>
              <select
                id=${k.mode}
                ?disabled=${!a.taxed}
                @change=${b=>this.switchMode(c,b.target.value)}
              >
                <option value="gross" ?selected=${a.mode==="gross"}>${t("price.includes_tax")}</option>
                <option value="net" ?selected=${a.mode==="net"}>${t("price.excludes_tax")}</option>
              </select>
            </div>
            <div class="field">
              <label for=${k.amount}>${t("field.amount")} *</label>
              <input
                id=${k.amount}
                inputmode="decimal"
                aria-invalid=${j}
                aria-describedby=${j==="true"?`${k.amount}-msg`:`${k.amount}-other`}
                .value=${a.text}
                @input=${b=>this.setRow(c,{text:b.target.value,edited:!0})}
              />
            </div>
            <div class="field">
              <span class="hint" id="${k.amount}-other" aria-live="polite"
                >${a.taxed?l`${D}: ${C===null?"–":U(Be(C),this.context.locale)}`:t("price.untaxed")}</span
              >
              <button type="button" class="small danger" @click=${()=>this.removeComponent(c)}>
                ${t("action.remove_component")}
              </button>
            </div>
          </div>
          ${this.renderMessages([...f,...g,...h.server],h.own,`${k.amount}-msg`)}
        </div>`})}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(r,o)}
    </fieldset>`}};E("household-contracts-item-form",It);var Mt=class extends w{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=n=>n,this.locale="en"}static{this.styles=[A,S`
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
    `]}render(){let n=this.timeline;if(!n||n.bars.length===0)return l`<p class="muted">${this.t("service.no_contracts")}</p>`;let e=this.t;return l`<div class="scroll" role="group" aria-label=${e("timeline.title")}>
        <div class="track">
          ${n.ticks.map(t=>l`<div class="tick" style="left:${t.left}%;top:76px;height:20px">${t.label}</div>`)}
          <div class="axis"></div>
          ${n.gaps.map(t=>l`<div
              class="gap"
              style="left:${t.left}%;width:${t.width}%"
              title=${e("timeline.gap",{first:y(t.first,this.locale),last:y(t.last,this.locale)})}
            ></div>`)}
          ${n.bars.map(t=>{let i=t.tariff?`${t.supplier} ${t.tariff}`:t.supplier,r=`${y(t.start,this.locale)} – ${t.openEnded?e("timeline.open_ended"):y(t.end,this.locale)}`;return l`<button
              class="bar ${t.outcome??""} ${t.openEnded?"open":""}"
              style="left:${t.left}%;width:${t.width}%"
              aria-pressed=${this.selected===t.index?"true":"false"}
              title="${i}, ${r}"
              aria-label="${i}, ${r}"
              @click=${()=>this.select(t.index)}
            >
              ${i}
            </button>`})}
          ${n.marks.map(t=>l`<div
              class="mark ${t.kind==="guarantee"?"guarantee":t.state==="open"?"open-deadline":""}"
              style="left:${t.left}%"
              title="${t.kind==="guarantee"?e("timeline.guarantee_end"):e(`deadline_kind.${t.kind}`)}: ${y(t.date,this.locale)}"
            ></div>`)}
          ${n.today!==null?l`<div class="today" style="left:${n.today}%" title=${e("timeline.today")}></div>`:p}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span style="--swatch: var(--primary-color)">${e("outcome.none")}</span>
        <span style="--swatch: var(--success-color)">${e("outcome.keep")}</span>
        <span style="--swatch: var(--secondary-text-color)">${e("outcome.switched")}</span>
        <span style="--swatch: var(--warning-color)">${e("outcome.cancelled")}</span>
        <span style="--swatch: var(--error-color)">${e("timeline.gap_legend")}</span>
      </div>`}select(n){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:n},bubbles:!0,composed:!0}))}};E("household-contracts-timeline",Mt);var si={byItem:new Map,general:[]},Dt=class extends w{constructor(){super();this.tracker=null;this.unsubscribe=null;this.subscribing=!1;this.loadedId=null;this.candidate=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.result=null,this.draft=null,this.original=null,this.validation=null,this.validating=!1,this.selected=null,this.dialog=null,this.stale=!1,this.saving=!1,this.message=null,this.loadError=null,this.validateError=null,this.validator=new Je({validate:e=>(this.validating=!0,sn(this.hass,this.serviceId,kt(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e},onError:e=>{this.validating=!1,this.validateError=N(e)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},result:{state:!0},draft:{state:!0},original:{state:!0},validation:{state:!0},validating:{state:!0},selected:{state:!0},dialog:{state:!0},stale:{state:!0},saving:{state:!0},message:{state:!0},loadError:{state:!0},validateError:{state:!0}}}static{this.styles=[A,S`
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
    `]}today(){return this.result?.today??Ne()}get dirty(){return _t(this.original,this.draft)}connectedCallback(){super.connectedCallback(),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.validator.cancel();let e=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,e&&Promise.resolve(e()).catch(()=>{})}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.loadedId&&this.load(),e.has("hass")&&this.hass&&this.isConnected&&this.subscribe(),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(e){(e.has("draft")||e.has("original"))&&this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0}))}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.subscribing=!0;try{let e=await an(this.hass,t=>{t.service_id!==this.serviceId||!this.tracker||this.tracker.onMessage(t.revision)&&(this.stale=!0)});this.isConnected&&this.subscribing?this.unsubscribe=e:Promise.resolve(e()).catch(()=>{})}catch{}finally{this.subscribing=!1}}}async load(){let e=this.serviceId;this.loadedId=e,this.validator.cancel(),this.loadError=null,this.message=null;try{let t=await nn(this.hass,e);if(e!==this.serviceId)return;this.result=t,this.original=Hn(t.data),this.draft=this.original,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.dialog=null,this.tracker=new De(t.revision);let i=this.today();(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=Ct(this.draft,i))}catch(t){this.loadError=Pe(t)==="not_found"||Pe(t)==="unknown_service"?this.t("service.not_found"):N(t)}}setDraft(e){this.draft=e,this.candidate=null,this.message=null,_t(this.original,e)?this.validator.schedule(e):(this.validator.cancel(),this.validation=null,this.validating=!1)}placed(){return this.validation?ss(this.validation.findings??[]):si}openItem(e,t=!1,i){if(!this.draft)return;let r=this.today(),o=i??ee(this.draft,e),a=e;if(t){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=i??Zn(e.kind,{day:e.kind==="contract"?r:c?.start??r});let u=e.contract!==void 0?this.draft.contracts[e.contract][oe[e.kind]]:this.draft[oe[e.kind]];a={...e,index:u.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:t})}onFormInput(e){let t=this.dialog;!this.draft||t?.type!=="item"||e.detail.problems.length>0||(this.candidate=Se(this.draft,t.ref,e.detail.item).data,this.validator.schedule(this.candidate))}onFormSubmit(e){let t=this.dialog;if(!this.draft||t?.type!=="item")return;let{data:i,ref:r}=Se(this.draft,t.ref,e.detail.item);this.dialog=null,r.kind==="contract"&&(this.selected=r.index),this.setDraft(i)}closeDialog(){let e=this.candidate!==null;this.dialog=null,this.candidate=null,e&&this.draft&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1))}confirmDelete(e){if(!this.draft)return;let t=qn(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=t.contracts.length?Ct(t,this.today()):null),this.setDraft(t)}followUp(e,t){if(!this.draft)return;let{data:i,ref:r}=Yn(this.draft,e,t);this.selected=r.index,this.setDraft(i),this.openItem(r)}startFollowUp(e){this.draft&&(jn(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,t){if(!this.draft||e.contract===void 0)return;let{data:i,ref:r}=Jn(this.draft,e.contract,e.index,t);this.setDraft(i),this.openItem(r)}async preview(){if(this.draft){this.dialog={type:"preview",result:null};try{let e=await this.validator.now(this.draft);this.validating=!1,this.dialog?.type==="preview"&&(this.dialog={type:"preview",result:e})}catch(e){this.validating=!1,this.dialog?.type==="preview"&&(this.dialog={type:"preview",result:null,error:N(e)})}}}async save(){if(!(!this.draft||!this.tracker||this.saving)){this.saving=!0,this.tracker.startSave();try{let e=await rn(this.hass,this.serviceId,kt(this.draft),this.tracker.revision);if(!e.saved){this.tracker.failed()&&(this.stale=!0),this.validation=e,this.dialog={type:"preview",result:e};return}this.tracker.saved(e.revision),this.dialog=null;let t=this.tracker.isStale;await this.load(),t&&(this.stale=!0),this.message=this.t("service.saved")}catch(e){Pe(e)==="stale"?(this.tracker.rejectedStale(),this.stale=!0,this.dialog=null):(this.tracker.failed()&&(this.stale=!0),this.dialog={type:"preview",result:null,error:N(e)},this.draft&&this.validator.schedule(this.draft))}finally{this.saving=!1}}}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.dialog=null,this.draft=this.original}render(){let e=this.t;if(this.loadError)return l`<div class="page"><div class="banner error" role="alert">${this.loadError}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.placed(),i=this.draft,r=this.selected!==null?i.contracts[this.selected]:void 0;return l`<div class="page">
      ${this.renderHead()} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${os(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${o=>this.selected=o.detail.index}
        ></household-contracts-timeline>
      </section>
      ${r&&this.selected!==null?this.renderContract(r,this.selected,t):p}
      ${this.renderTaxPeriods(t)} ${this.renderConversionPeriods(t)} ${this.renderDeadlines()}
      ${this.renderDialog(t)}
    </div>`}renderHead(){let e=this.t,t=this.result,i=this.dirty,r=this.validation?.findings?.length??0,o="";this.saving?o=e("status.saving"):i&&this.validating?o=e("status.checking"):i&&r>0?o=l`<span class="error-text">${e("status.findings",{count:r})}</span>`:i?o=e("status.unsaved"):this.message&&(o=this.message);let a=t.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${a}</h1>
        <div class="actions">
          <span class="badge">${e(`category.${t.category??ii(this.draft)}`)}</span>
          ${t.link?.url?l`<a href=${t.link.url}>${e("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${o}</span>
        <button ?disabled=${!i||this.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${!i||this.saving||this.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,t=[];return this.stale&&t.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.validateError&&t.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${this.validateError}</div>`),t.length?l`${t}`:p}renderFindings(){let e=this.t,t=this.dirty?this.validation?.findings??[]:[];return t.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:t.length})}</h2>
      <ul>
        ${t.map(i=>{let{ref:r}=Ye(i.path??""),o=r?this.describeRef(r):e("findings.service");return l`<li>
            <span>${o}: ${i.message||i.code}</span>
            ${r&&this.draft&&ee(this.draft,r)?l` <button class="small" @click=${()=>this.showRef(r)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let t=this.t,i=this.draft,r=ee(i,e),o=t(`kind.${e.kind}`);if(!r)return o;switch(e.kind){case"contract":return`${o} ${Pt(r)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${o} ${t("common.from_date",{date:y(r.valid_from,this.locale)})}`;case"notice":return`${o} ${y(r.effective,this.locale)}`;case"bonus":return`${o} ${r.label}`}}rowClass(e,t,i=!1){return[Tt(t,e)?"has-findings":"",i?"inactive":""].join(" ").trim()}rowActions(e,t=p){let i=this.t,r=this.describeRef(e);return l`<td class="actions-cell">
      <div class="actions">
        <button class="small" aria-label="${i("action.edit")}: ${r}" @click=${()=>this.openItem(e)}>${i("action.edit")}</button>
        ${t}
        <button class="small danger" aria-label="${i("action.delete")}: ${r}" @click=${()=>this.dialog={type:"delete",ref:e}}>
          ${i("action.delete")}
        </button>
      </div>
    </td>`}renderContract(e,t,i){let r=this.t,o={kind:"contract",index:t},a=this.locale,c=d=>d?`${d.number} ${r(d.number===1?`unit_one.${d.unit}`:`unit.${d.unit}`)}`:"–",u=e.first_term_end?y(e.first_term_end,a):e.minimum_term?e.minimum_term===1?r("contract.month_one"):r("contract.months",{count:e.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
      <div class="section-head">
        <div>
          <h2 id="contract-h">${Pt(e)}</h2>
          <span class="muted">${e.contract_key??r("contract.new_key")}</span>
          ${Tt(i,o)?l` <span class="badge error">${r("findings.badge")}</span>`:p}
          ${e.outcome?l` <span class="badge">${r(`outcome.${e.outcome}`)}</span>`:p}
        </div>
        <div class="actions">
          <button @click=${()=>this.openItem(o)}>${r("action.edit_contract")}</button>
          <button @click=${()=>this.startFollowUp(t)}>${r("action.follow_up")}</button>
          <button class="danger" @click=${()=>this.dialog={type:"delete",ref:o}}>${r("action.delete_contract")}</button>
        </div>
      </div>
      <dl class="terms">
        ${M(r("field.start"),y(e.start,a))}
        ${M(r("field.end"),e.end?y(e.end,a):r("contract.open_ended"))}
        ${M(r("field.renewal"),r(`option.renewal.${e.renewal}`))}
        ${M(r("contract.term"),u)}
        ${M(r("field.notice_period"),c(e.notice_period))}
        ${e.renewal==="indefinite"?M(r("field.renewal_notice"),c(e.renewal_notice)):p}
        ${e.renewal==="fixed"?M(r("field.renewal_months"),String(e.renewal_months??"–")):p}
        ${M(r("contract.guarantee"),e.guarantee_until?`${e.guarantee_type?r(`option.guarantee_type.${e.guarantee_type}`)+", ":""}${r("common.until_date",{date:y(e.guarantee_until,a)})}`:"–")}
        ${M(r("field.special_preset"),e.special_preset?r(`option.special_preset.${e.special_preset}`):r("option.category_default"))}
        ${e.source_ref?M(r("field.source_ref"),e.source_ref):p}
      </dl>
      ${this.renderPricePeriods(e,t,i)} ${this.renderNotices(e,t,i)}
      ${this.renderBonuses(e,t,i)} ${this.renderAdvances(e,t,i)}
      ${this.renderBilling(e,t)}
    </section>`}sectionHead(e,t,i,r){return l`<div class="section-head">
      <h3 id=${e}>${t}</h3>
      ${i?l`<button class="small" @click=${i}>${r??this.t("action.add")}</button>`:p}
    </div>`}renderPricePeriods(e,t,i){let r=this.t,o=this.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
      ${this.sectionHead("pp-h",r("section.price_periods"),()=>this.openItem({kind:"price_period",contract:t,index:-1},!0),r("action.add_price_period"))}
      ${e.price_periods.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr>
              <th>${r("field.valid_from")}</th><th>${r("field.valid_to")}</th><th>${r("field.components")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${le(e.price_periods,a=>a.valid_from).map(a=>{let c=e.price_periods[a],u={kind:"price_period",contract:t,index:a},d=zn(e,c.valid_from),h=Ve(o,c.valid_from);return l`<tr class=${this.rowClass(u,i,d)}>
                  <td>${y(c.valid_from,this.locale)} ${d?l`<span class="badge">${r("common.inactive")}</span>`:p}</td>
                  <td>${c.valid_to?y(c.valid_to,this.locale):"–"}</td>
                  <td><ul class="components">
                    ${c.components.map(g=>{let f=Ce(g,h),m=g.kind==="other_fixed"&&g.label?g.label:r(`option.component_kind.${g.kind}`);return l`<li>${m}, ${r(`option.basis.${g.basis}`)}:
                        ${r("price.gross")} ${f.gross===null?"–":U(f.gross,this.locale)} /
                        ${r("price.net")} ${f.net===null?"–":U(Be(f.net),this.locale)}
                        ${g.taxed===!1?l`<span class="badge">${r("price.untaxed")}</span>`:p}</li>`})}
                  </ul></td>
                  ${this.rowActions(u,l`<button class="small" aria-label="${r("action.copy")}: ${this.describeRef(u)}" @click=${()=>this.dialog={type:"copy_period",ref:u}}>${r("action.copy")}</button>`)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderNotices(e,t,i){let r=this.t;return l`<div class="section" role="region" aria-labelledby="no-h">
      ${this.sectionHead("no-h",r("section.notices"),()=>this.openItem({kind:"notice",contract:t,index:-1},!0),r("action.add_notice"))}
      ${e.notices.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.received")}</th><th>${r("field.effective")}</th><th>${r("field.kind")}</th><th>${r("field.special_cancellation")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${le(e.notices,o=>o.effective).map(o=>{let a=e.notices[o],c={kind:"notice",contract:t,index:o},u=a.special_cancellation===!0?r("option.yes"):a.special_cancellation===!1?r("option.no"):r("option.default");return l`<tr class=${this.rowClass(c,i)}>
                  <td>${y(a.received,this.locale)}</td>
                  <td>${y(a.effective,this.locale)}</td>
                  <td>${r(`option.kind.${a.kind}`)}</td>
                  <td>${u}</td>
                  ${this.rowActions(c)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBonuses(e,t,i){let r=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="bo-h">
      ${this.sectionHead("bo-h",r("section.bonuses"),()=>this.openItem({kind:"bonus",contract:t,index:-1},!0),r("action.add_bonus"))}
      ${e.bonuses.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.label")}</th><th class="num">${r("field.amount")}</th><th>${r("field.expected")}</th><th>${r("field.received")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${le(e.bonuses,a=>a.expected).map(a=>{let c=e.bonuses[a],u={kind:"bonus",contract:t,index:a};return l`<tr class=${this.rowClass(u,i)}>
                  <td>${c.label}</td>
                  <td class="num">${R(c.amount,o,this.locale,6)}</td>
                  <td>${y(c.expected,this.locale)}</td>
                  <td>${c.received?y(c.received,this.locale):l`<span class="badge warning">${r("bonus.pending")}</span>`}</td>
                  ${this.rowActions(u)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderAdvances(e,t,i){let r=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="ad-h">
      ${this.sectionHead("ad-h",r("section.advances"),()=>this.openItem({kind:"advance",contract:t,index:-1},!0),r("action.add_advance"))}
      ${e.advances.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.first_instalment")}</th><th class="num">${r("field.amount")}</th><th>${r("field.interval_months")}</th><th><span class="visually-hidden">${r("common.state")}</span></th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${le(e.advances,a=>a.valid_from).map(a=>{let c=e.advances[a],u={kind:"advance",contract:t,index:a},d=Kn(e,c);return l`<tr class=${this.rowClass(u,i,d)}>
                  <td>${y(c.valid_from,this.locale)}</td>
                  <td class="num">${R(c.amount,o,this.locale,6)}</td>
                  <td>${r(`option.interval_months.${c.interval_months??1}`)}</td>
                  <td>
                    ${c.in_arrears?l`<span class="badge">${r("advance.in_arrears")}</span>`:p}
                    ${d?l`<span class="badge">${r("common.inactive")}</span>`:p}
                  </td>
                  ${this.rowActions(u)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBilling(e,t){let i=this.t;return l`<div class="section" role="region" aria-labelledby="bi-h">
      ${this.sectionHead("bi-h",i("section.billing"))}
      <dl class="terms">
        ${M(i("field.billing_first_end"),e.billing_first_end?y(e.billing_first_end,this.locale):i("billing.from_start"))}
        ${M(i("field.billing_months"),String(e.billing_months??12))}
        ${M(i("billing.last_day"),L(e)?y(L(e),this.locale):i("contract.open_ended"))}
      </dl>
      <div><button class="small" @click=${()=>this.openItem({kind:"contract",index:t})}>${i("action.edit_billing")}</button></div>
    </div>`}renderTaxPeriods(e){let t=this.t,i=this.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
      ${this.sectionHead("tax-h",t("section.tax_periods"),()=>this.openItem({kind:"tax_period",index:-1},!0),t("action.add_tax_period"))}
      ${i.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${le(i,r=>r.valid_from).map(r=>{let o=i[r],a={kind:"tax_period",index:r};return l`<tr class=${this.rowClass(a,e)}>
                  <td>${y(o.valid_from,this.locale)}</td>
                  <td class="num">${U(o.rate,this.locale)} %</td>
                  ${this.rowActions(a)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderConversionPeriods(e){let t=this.t,i=this.draft,r=i.conversion_periods??[],o=this.result?.gas_unit??i.gas_unit;return i.category!=="gas"||o!=="m³"&&r.length===0?p:l`<section class="card section" aria-labelledby="conv-h">
      ${this.sectionHead("conv-h",t("section.conversion_periods"),()=>this.openItem({kind:"conversion_period",index:-1},!0),t("action.add_conversion_period"))}
      ${r.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${le(r,a=>a.valid_from).map(a=>{let c=r[a],u={kind:"conversion_period",index:a};return l`<tr class=${this.rowClass(u,e)}>
                  <td>${y(c.valid_from,this.locale)}</td>
                  <td class="num">${U(c.calorific_value,this.locale)}</td>
                  <td class="num">${U(c.z_number,this.locale)}</td>
                  ${this.rowActions(u)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderDeadlines(){let e=this.t,t=this.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
      ${this.sectionHead("dl-h",e("section.deadlines"))}
      <p class="muted">${e("deadlines.read_only")}</p>
      ${this.dirty?l`<p class="muted">${e("deadlines.saved_state")}</p>`:p}
      ${t.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${e("deadline.date")}</th><th>${e("deadline.kind")}</th><th>${e("deadline.contract")}</th><th>${e("deadline.remind_on")}</th><th>${e("deadline.state")}</th></tr></thead>
            <tbody>
              ${t.map(i=>l`<tr class=${i.state&&i.state!=="open"?"inactive":""}>
                <td>${y(i.date,this.locale)} ${i.overdue&&as(i)==="open"?l`<span class="badge error">${e("deadline.overdue")}</span>`:p}</td>
                <td>${e(`deadline_kind.${i.kind}`)}</td>
                <td>${i.contract_key??"–"}</td>
                <td>${i.remind_on?y(i.remind_on,this.locale):"–"}</td>
                <td>${e(`deadline_state.${as(i)}`)}${i.decision?l`, ${e(`outcome.${i.decision}`)}`:p}</td>
              </tr>`)}
            </tbody></table></div>`}
    </section>`}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e){let t=this.draft,i=new Intl.NumberFormat(this.locale).formatToParts(1.5).find(r=>r.type==="decimal")?.value??".";return{category:t.category,taxPeriods:t.tax_periods,periods:e.contract!==void 0?t.contracts[e.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i}}renderDialog(e){let t=this.dialog,i=this.t;if(!t||!this.draft)return p;switch(t.type){case"item":{let r=is(e.byItem.get(ke(t.ref))??[]),o=i(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return l`<household-contracts-dialog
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
            .t=${i}
            .submitLabel=${i("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted" style="margin:8px 0 0;font-size:12px">${i("dialog.draft_hint")}</p>
        </household-contracts-dialog>`}case"delete":{let r=Vn(this.draft,t.ref),o=Object.entries(r).filter(([,a])=>(a??0)>0).map(([a,c])=>i(`delete.with.${a}`,{count:c??0}));return l`<household-contracts-dialog open .heading=${i("delete.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${i("delete.question",{item:this.describeRef(t.ref)})}</p>
          ${o.length?l`<p>${i("delete.with_it")}</p><ul>${o.map(a=>l`<li>${a}</li>`)}</ul>`:p}
          <p class="muted">${i("dialog.draft_hint")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${i("action.cancel")}</button>
            <button class="primary" @click=${()=>this.confirmDelete(t.ref)}>${i("action.delete")}</button>
          </div>
        </household-contracts-dialog>`}case"follow_up":return this.renderDateDialog(i("follow_up.title"),i("follow_up.question",{contract:Pt(this.draft.contracts[t.contract])}),i("follow_up.end"),this.draft.contracts[t.contract].start,r=>{this.dialog=null,this.followUp(t.contract,r)});case"copy_period":{let r=ee(this.draft,t.ref);return this.renderDateDialog(i("copy.title"),i("copy.question",{date:y(r?.valid_from,this.locale)}),i("field.valid_from"),r?.valid_from??"",o=>{this.dialog=null,this.copyPeriod(t.ref,o)})}case"preview":return this.renderPreview(t.result,t.error);case"discard":return l`<household-contracts-dialog open .heading=${i("discard.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${i("discard.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${i("action.keep_editing")}</button>
            <button class="primary" @click=${this.discard}>${i("action.discard")}</button>
          </div>
        </household-contracts-dialog>`;case"reload":return l`<household-contracts-dialog open .heading=${i("reload.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${i("reload.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${i("action.cancel")}</button>
            <button class="primary" @click=${()=>this.load()}>${i("action.reload")}</button>
          </div>
        </household-contracts-dialog>`}}renderDateDialog(e,t,i,r,o){let a=this.t,c=u=>{u.preventDefault();let d=u.target.querySelector("input");if(!d.value){d.setAttribute("aria-invalid","true"),d.focus();return}o(d.value)};return l`<household-contracts-dialog open .heading=${e} @hc-dialog-cancel=${this.closeDialog}>
      <form @submit=${c} novalidate>
        <p>${t}</p>
        <div class="field">
          <label for="date-input">${i} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${r||"2000-01-01"} max="2099-12-31" />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${a("action.cancel")}</button>
          <button type="submit" class="primary">${a("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`}renderPreview(e,t){let i=this.t,r=this.locale,o=()=>{if(t)return l`<p class="error-text" role="alert">${t}</p>`;if(!e)return l`<p class="muted" role="status">${i("status.checking")}</p>`;let c=e.findings??[],u=e.changes??[],d=e.deadlines??{},h=e.gaps??[],g=(f,m)=>m&&m.length?l`<h3>${f}</h3><ul>${m.map($=>l`<li>${y($.date,r)}: ${$.title??i(`deadline_kind.${$.kind}`)}</li>`)}</ul>`:p;return l`
        ${c.length?l`<p class="error-text" role="alert">${i("preview.invalid",{count:c.length})}</p>
              <ul>${c.map(f=>l`<li>${f.message||f.code}</li>`)}</ul>`:p}
        <h3>${i("preview.changes")}</h3>
        ${u.length?l`<ul>${u.map(f=>l`<li>${i(`change.${f.change}`)}: ${i(`kind.${f.type}`)}
                ${f.type==="contract"?f.id:f.contract_key?`(${f.contract_key})`:f.type==="tax_period"||f.type==="conversion_period"?y(f.id,r):""}</li>`)}</ul>`:l`<p class="muted">${i("preview.no_changes")}</p>`}
        ${g(i("preview.deadlines_added"),d.added)}
        ${g(i("preview.deadlines_changed"),d.changed)}
        ${g(i("preview.deadlines_removed"),d.removed)}
        ${h.length?l`<h3>${i("preview.gaps")}</h3><ul>${h.map(f=>l`<li>${i(`gap.${f.kind}`)}: ${y(f.first,r)} – ${f.last?y(f.last,r):i("contract.open_ended")}</li>`)}</ul>`:p}
      `},a=!!e?.valid&&!t;return l`<household-contracts-dialog open wide .heading=${i("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${o()}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.saving}>${i("action.back")}</button>
        <button class="primary" ?disabled=${!a||this.saving||this.stale} @click=${this.save}>
          ${this.saving?i("status.saving"):i("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function Pt(s){return s.tariff?`${s.supplier} ${s.tariff}`:s.supplier||"–"}function ii(s){return s?.category??"other"}function as(s){return s.state?s.state:s.completed?"completed":"open"}function M(s,n){return l`<div><dt>${s}</dt><dd>${n}</dd></div>`}function le(s,n){return s.map((e,t)=>({key:n(e)??"",index:t})).sort((e,t)=>e.key<t.key?-1:e.key>t.key?1:e.index-t.index).map(e=>e.index)}E("household-contracts-service",Dt);var Re=["contracts","costs"],ri="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",oi="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function ls(s){let n=(s??"").split("/").filter(Boolean)[0];return n?decodeURIComponent(n):null}var Lt=class extends w{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[A,S`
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
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 12px;
      }
    `]}get t(){return ln(this.localize)}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let t=this.hass.language??dt(this.hass);cn(this.loadedLanguage,t)&&(this.loadedLanguage=t,this.loadTranslations(t))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let t=await this.hass.loadBackendTranslation?.("config_panel",q);if(this.loadedLanguage!==e)return;this.localize=t??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=ls(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(mn(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),Ft(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let t=this.pathOf(this.serviceId);if(e!==t&&this.dirty){this.pendingPath=e;return}Ft(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=ls(e.slice(this.basePath().length))),Ft(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!t)return;let i=t.getAttribute("href");if(!hn(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:t.target}))return;e.preventDefault(),e.stopPropagation();let r=new URL(i,window.location.origin);this.pendingPath=r.pathname+r.search+r.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let t=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!t)return;e.preventDefault();let i=(Re.indexOf(this.tab)+t+Re.length)%Re.length;this.tab=Re[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let t=this.t;return l`<div role="tablist" aria-label=${t("panel.title")} @keydown=${this.onTabKey}>
        ${Re.map(i=>l`<button
            role="tab"
            id="tab-${i}"
            aria-selected=${this.tab===i?"true":"false"}
            aria-controls="tabpanel"
            tabindex=${this.tab===i?"0":"-1"}
            @click=${()=>this.tab=i}
          >
            ${t(`tab.${i}`)}
          </button>`)}
      </div>
      <div role="tabpanel" id="tabpanel" aria-labelledby="tab-${this.tab}">
        ${this.tab==="costs"?l`<household-contracts-costs .hass=${this.hass} .t=${t} .locale=${e} .narrow=${this.narrow}></household-contracts-costs>`:l`<household-contracts-overview .hass=${this.hass} .t=${t} .locale=${e} .basePath=${this.basePath()}></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,t=dt(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} title=${e("panel.menu")} @click=${this.toggleMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${ri}></path></svg>
            </button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${oi}></path></svg>
            </button>`:p}
        <h1>${e("panel.title")}</h1>
      </header>
      <main @hc-navigate=${i=>this.go(i.detail.path)}>
        ${this.serviceId?l`<household-contracts-service
              .hass=${this.hass}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${t}
              .narrow=${this.narrow}
              @hc-dirty=${i=>this.dirty=i.detail.dirty}
            ></household-contracts-service>`:this.renderStart(t)}
      </main>
      ${this.pendingPath?l`<household-contracts-dialog open .heading=${e("leave.title")} @hc-dialog-cancel=${()=>this.pendingPath=null}>
            <p>${e("leave.question")}</p>
            <div class="buttons">
              <button @click=${()=>this.pendingPath=null}>${e("action.keep_editing")}</button>
              <button class="primary" @click=${this.leave}>${e("action.leave")}</button>
            </div>
          </household-contracts-dialog>`:p}
    `}};function Ft(s,n=!1){n?window.history.replaceState(window.history.state,"",s):window.history.pushState(null,"",s),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}E("household-contracts-panel",Lt);export{Lt as HouseholdContractsPanel,Re as TABS,Ft as navigate,ls as serviceOf};
