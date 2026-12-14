/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var et=globalThis,tt=et.ShadowRoot&&(et.ShadyCSS===void 0||et.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Et=Symbol(),In=new WeakMap,Ae=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==Et)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(tt&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=In.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&In.set(e,n))}return n}toString(){return this.cssText}},Pn=i=>new Ae(typeof i=="string"?i:i+"",void 0,Et),T=(i,...n)=>{let e=i.length===1?i[0]:n.reduce((t,r,s)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[s+1],i[0]);return new Ae(e,i,Et)},An=(i,n)=>{if(tt)i.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),r=et.litNonce;r!==void 0&&t.setAttribute("nonce",r),t.textContent=e.cssText,i.appendChild(t)}},St=tt?i=>i:i=>i instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return Pn(e)})(i):i;var{is:Ir,defineProperty:Pr,getOwnPropertyDescriptor:Ar,getOwnPropertyNames:Fr,getOwnPropertySymbols:Br,getPrototypeOf:Lr}=Object,nt=globalThis,Fn=nt.trustedTypes,Or=Fn?Fn.emptyScript:"",Nr=nt.reactiveElementPolyfillSupport,Fe=(i,n)=>i,Ct={toAttribute(i,n){switch(n){case Boolean:i=i?Or:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,n){let e=i;switch(n){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Ln=(i,n)=>!Ir(i,n),Bn={attribute:!0,type:String,converter:Ct,reflect:!1,useDefault:!1,hasChanged:Ln};Symbol.metadata??=Symbol("metadata"),nt.litPropertyMetadata??=new WeakMap;var Z=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=Bn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),r=this.getPropertyDescriptor(n,t,e);r!==void 0&&Pr(this.prototype,n,r)}}static getPropertyDescriptor(n,e,t){let{get:r,set:s}=Ar(this.prototype,n)??{get(){return this[e]},set(o){this[e]=o}};return{get:r,set(o){let a=r?.call(this);s?.call(this,o),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Bn}static _$Ei(){if(this.hasOwnProperty(Fe("elementProperties")))return;let n=Lr(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Fe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Fe("properties"))){let e=this.properties,t=[...Fr(e),...Br(e)];for(let r of t)this.createProperty(r,e[r])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,r]of e)this.elementProperties.set(t,r)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let r=this._$Eu(e,t);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let r of t)e.unshift(St(r))}else n!==void 0&&e.push(St(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return An(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),r=this.constructor._$Eu(n,t);if(r!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:Ct).toAttribute(e,t.type);this._$Em=n,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(n,e){let t=this.constructor,r=t._$Eh.get(n);if(r!==void 0&&this._$Em!==r){let s=t.getPropertyOptions(r),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Ct;this._$Em=r;let a=o.fromAttribute(e,s.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(n,e,t,r=!1,s){if(n!==void 0){let o=this.constructor;if(r===!1&&(s=this[n]),t??=o.getPropertyOptions(n),!((t.hasChanged??Ln)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(n)&&!this.hasAttribute(o._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:r,wrapped:s},o){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,o??e??this[n]),s!==!0||o!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),r===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[r,s]of t){let{wrapped:o}=s,a=this[r];o!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,s,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Z.elementStyles=[],Z.shadowRootOptions={mode:"open"},Z[Fe("elementProperties")]=new Map,Z[Fe("finalized")]=new Map,Nr?.({ReactiveElement:Z}),(nt.reactiveElementVersions??=[]).push("2.1.2");var At=globalThis,On=i=>i,it=At.trustedTypes,Nn=it?it.createPolicy("lit-html",{createHTML:i=>i}):void 0,Vn="$lit$",re=`lit$${Math.random().toFixed(9).slice(2)}$`,Wn="?"+re,Ur=`<${Wn}>`,me=document,Le=()=>me.createComment(""),Oe=i=>i===null||typeof i!="object"&&typeof i!="function",Ft=Array.isArray,qr=i=>Ft(i)||typeof i?.[Symbol.iterator]=="function",Rt=`[ 	
\f\r]`,Be=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Un=/-->/g,qn=/>/g,pe=RegExp(`>|${Rt}(?:([^\\s"'>=/]+)(${Rt}*=${Rt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Hn=/'/g,Kn=/"/g,jn=/^(?:script|style|textarea|title)$/i,Bt=i=>(n,...e)=>({_$litType$:i,strings:n,values:e}),l=Bt(1),N=Bt(2),Js=Bt(3),fe=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),zn=new WeakMap,he=me.createTreeWalker(me,129);function Yn(i,n){if(!Ft(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Nn!==void 0?Nn.createHTML(n):n}var Hr=(i,n)=>{let e=i.length-1,t=[],r,s=n===2?"<svg>":n===3?"<math>":"",o=Be;for(let a=0;a<e;a++){let c=i[a],d,u,h=-1,g=0;for(;g<c.length&&(o.lastIndex=g,u=o.exec(c),u!==null);)g=o.lastIndex,o===Be?u[1]==="!--"?o=Un:u[1]!==void 0?o=qn:u[2]!==void 0?(jn.test(u[2])&&(r=RegExp("</"+u[2],"g")),o=pe):u[3]!==void 0&&(o=pe):o===pe?u[0]===">"?(o=r??Be,h=-1):u[1]===void 0?h=-2:(h=o.lastIndex-u[2].length,d=u[1],o=u[3]===void 0?pe:u[3]==='"'?Kn:Hn):o===Kn||o===Hn?o=pe:o===Un||o===qn?o=Be:(o=pe,r=void 0);let m=o===pe&&i[a+1].startsWith("/>")?" ":"";s+=o===Be?c+Ur:h>=0?(t.push(d),c.slice(0,h)+Vn+c.slice(h)+re+m):c+re+(h===-2?a:m)}return[Yn(i,s+(i[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},Ne=class i{constructor({strings:n,_$litType$:e},t){let r;this.parts=[];let s=0,o=0,a=n.length-1,c=this.parts,[d,u]=Hr(n,e);if(this.el=i.createElement(d,t),he.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(r=he.nextNode())!==null&&c.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let h of r.getAttributeNames())if(h.endsWith(Vn)){let g=u[o++],m=r.getAttribute(h).split(re),f=/([.?@])?(.*)/.exec(g);c.push({type:1,index:s,name:f[2],strings:m,ctor:f[1]==="."?Dt:f[1]==="?"?Mt:f[1]==="@"?It:we}),r.removeAttribute(h)}else h.startsWith(re)&&(c.push({type:6,index:s}),r.removeAttribute(h));if(jn.test(r.tagName)){let h=r.textContent.split(re),g=h.length-1;if(g>0){r.textContent=it?it.emptyScript:"";for(let m=0;m<g;m++)r.append(h[m],Le()),he.nextNode(),c.push({type:2,index:++s});r.append(h[g],Le())}}}else if(r.nodeType===8)if(r.data===Wn)c.push({type:2,index:s});else{let h=-1;for(;(h=r.data.indexOf(re,h+1))!==-1;)c.push({type:7,index:s}),h+=re.length-1}s++}}static createElement(n,e){let t=me.createElement("template");return t.innerHTML=n,t}};function xe(i,n,e=i,t){if(n===fe)return n;let r=t!==void 0?e._$Co?.[t]:e._$Cl,s=Oe(n)?void 0:n._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(i),r._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=r:e._$Cl=r),r!==void 0&&(n=xe(i,r._$AS(i,n.values),r,t)),n}var Tt=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,r=(n?.creationScope??me).importNode(e,!0);he.currentNode=r;let s=he.nextNode(),o=0,a=0,c=t[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new Ue(s,s.nextSibling,this,n):c.type===1?d=new c.ctor(s,c.name,c.strings,this,n):c.type===6&&(d=new Pt(s,this,n)),this._$AV.push(d),c=t[++a]}o!==c?.index&&(s=he.nextNode(),o++)}return he.currentNode=me,r}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},Ue=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,r){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=xe(this,n,e),Oe(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==fe&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):qr(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&Oe(this._$AH)?this._$AA.nextSibling.data=n:this.T(me.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,r=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=Ne.createElement(Yn(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===r)this._$AH.p(e);else{let s=new Tt(r,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(n){let e=zn.get(n.strings);return e===void 0&&zn.set(n.strings,e=new Ne(n)),e}k(n){Ft(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,r=0;for(let s of n)r===e.length?e.push(t=new i(this.O(Le()),this.O(Le()),this,this.options)):t=e[r],t._$AI(s),r++;r<e.length&&(this._$AR(t&&t._$AB.nextSibling,r),e.length=r)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=On(n).nextSibling;On(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},we=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,r,s){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=r,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=p}_$AI(n,e=this,t,r){let s=this.strings,o=!1;if(s===void 0)n=xe(this,n,e,0),o=!Oe(n)||n!==this._$AH&&n!==fe,o&&(this._$AH=n);else{let a=n,c,d;for(n=s[0],c=0;c<s.length-1;c++)d=xe(this,a[t+c],e,c),d===fe&&(d=this._$AH[c]),o||=!Oe(d)||d!==this._$AH[c],d===p?n=p:n!==p&&(n+=(d??"")+s[c+1]),this._$AH[c]=d}o&&!r&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Dt=class extends we{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},Mt=class extends we{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},It=class extends we{constructor(n,e,t,r,s){super(n,e,t,r,s),this.type=5}_$AI(n,e=this){if((n=xe(this,n,e,0)??p)===fe)return;let t=this._$AH,r=n===p&&t!==p||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,s=n!==p&&(t===p||r);r&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Pt=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){xe(this,n)}};var Kr=At.litHtmlPolyfillSupport;Kr?.(Ne,Ue),(At.litHtmlVersions??=[]).push("3.3.3");var Jn=(i,n,e)=>{let t=e?.renderBefore??n,r=t._$litPart$;if(r===void 0){let s=e?.renderBefore??null;t._$litPart$=r=new Ue(n.insertBefore(Le(),s),s,void 0,e??{})}return r._$AI(i),r};var Lt=globalThis,D=class extends Z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Jn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return fe}};D._$litElement$=!0,D.finalized=!0,Lt.litElementHydrateSupport?.({LitElement:D});var zr=Lt.litElementPolyfillSupport;zr?.({LitElement:D});(Lt.litElementVersions??=[]).push("4.2.2");var G="household_contracts";function Ot(i){let n=i?.code;return typeof n=="string"&&n!==""?n:"unknown_error"}var Vr=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function ke(i,n){return{codes:Object.fromEntries(n.map(e=>[e,`${i}.${e}`])),other:`${i}.other`}}function U(i,n,e={}){let t=Ot(i),r=e.codes?.[t];return r?n(r):Vr.includes(t)?n(`error.${t}`):n(e.other??"error.other",{message:Wr(i)})}function Wr(i){return i?.message??String(i)}function rt(i){return i.callWS({type:`${G}/overview`})}function Xn(i,n){return i.callWS({type:`${G}/service`,service_id:n})}function qe(i){return i.language?{language:i.language}:{}}function Gn(i,n,e){return i.callWS({type:`${G}/validate`,service_id:n,data:e,...qe(i)})}function Zn(i,n,e,t){return i.callWS({type:`${G}/save`,service_id:n,data:e,revision:t,...qe(i)})}function Qn(i,n){return i.callWS({type:`${G}/costs`,year:n,...qe(i)})}function ei(i,n,e,t){return i.callWS({type:`${G}/compare_offer`,service_id:n,offer:e,...t===null?{}:{consumption:t},...qe(i)})}function st(i,n,e,t){return i.callWS({type:`${G}/compare_bill`,service_id:n,contract_id:e,bill:t,...qe(i)})}function ti(i,n){return i.connection.subscribeMessage(n,{type:`${G}/subscribe`})}function A(i,n){customElements.get(i)||customElements.define(i,n)}var jr="component.household_contracts.config_panel.";function ni(i){return(n,e)=>(i?i(jr+n,e):"")||n}function ii(i,n){return!!n&&i!==n}function Nt(i){return i?.locale?.language||i?.language||"en"}function y(i,n){if(!i)return"–";let e=new Date(`${i}T00:00:00Z`);return Number.isNaN(e.getTime())?i:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function M(i,n,e,t=2){if(i==null||i==="")return"–";let r=typeof i=="number"?i:Number(i);if(!Number.isFinite(r))return String(i);let s={minimumFractionDigits:Math.min(2,t),maximumFractionDigits:t};n&&(s.style="currency",s.currency=n);try{return new Intl.NumberFormat(e,s).format(r)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(r)}}function V(i,n){if(i==null||i==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(i);if(!e)return i;let t=new Intl.NumberFormat(n).formatToParts(1234.5),r=t.find(a=>a.type==="group")?.value??",",s=t.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,r);return`${e[1]?"−":""}${o}${e[3]?s+e[3]:""}`}function He(i,n="short"){let e=new Intl.DateTimeFormat(i,{month:n,timeZone:"UTC"});return Array.from({length:12},(t,r)=>e.format(new Date(Date.UTC(2024,r,1))))}function Ee(i,n){return i===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(i/100)}function J(i,n,e){if(i===null)return"–";let t=M(Math.abs(i),n,e);return Math.abs(i)<.005?t:`${i>0?"+":"−"}${t}`}function ge(i,n,e){if(i===null)return"–";let t=Math.abs(i)>=100?0:2,r=new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(i);return n?`${r} ${n}`:r}function si(i,n){if(!n.dirty||!i||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(i,n.origin)}catch{return!1}return e.origin!==n.origin?!1:ri(e.pathname)!==ri(n.currentPath)}function oi(i,n,e){return i&&n!==null&&n!==e}function ri(i){return i.length>1&&i.endsWith("/")?i.slice(0,-1):i}var ot=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(t=>t!==n&&t!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var F=T`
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
`;function R(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)?i:null}function b(i){return typeof i=="number"&&Number.isFinite(i)?i:typeof i=="string"&&i.trim()!==""&&Number.isFinite(Number(i))?Number(i):null}function q(i){return b(i)??0}function w(i){return typeof i=="string"&&i!==""?i:null}var ai=["energy_water","telecommunication","insurance","other"],ci="electricity_feed_in",Yr=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Jr=new Set(["internet","mobile"]),Ht={contract:0,price:0,meter:0};function di(i){return Yr.has(i)?"energy_water":Jr.has(i)?"telecommunication":i==="insurance"?"insurance":"other"}function K(i,n,e=1){return i===null&&n===null?null:(i??0)+e*(n??0)}function Xr(i){return{contract:q(i.days_without_contract),price:q(i.days_without_price),meter:q(i.days_without_meter)}}function ui(i){return i.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),Ht)}function pi(i){return i.contract+i.price+i.meter>0}function ze(i,n,e=Ht){if(!i)return null;let t=b(i.fixed),r=b(i.consumption_costs),s=b(i.bonuses),o=b(i.total)??K(t,r),a=b(i.total_after_bonuses)??(o===null?null:o+(n?1:-1)*(s??0));return{fixed:t,consumptionCosts:r,bonuses:s,total:o,totalAfterBonuses:a,consumption:b(i.consumption),complete:typeof i.complete=="boolean"?i.complete:!pi(e),missing:e}}function hi(i,n,e,t,r){let s=b(e)??K(i.total,b(n?.total)),o=s===null||i.total===null?0:s-i.total;return{fixed:K(i.fixed,b(n?.fixed)),consumptionCosts:K(i.consumptionCosts,b(n?.consumption_costs)),bonuses:i.bonuses,total:s,totalAfterBonuses:b(t)??K(i.totalAfterBonuses,o),consumption:K(i.consumption,b(n?.consumption)),complete:r,missing:i.missing}}var Ve={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Ht};function Ke(i,n=[]){if(i.every(t=>t===null))return null;let e=Ve;return i.forEach((t,r)=>{let s=t??{...Ve,complete:!1},o=n[r]??1;e={fixed:K(e.fixed,s.fixed,o),consumptionCosts:K(e.consumptionCosts,s.consumptionCosts,o),bonuses:K(e.bonuses,s.bonuses),total:K(e.total,s.total,o),totalAfterBonuses:K(e.totalAfterBonuses,s.totalAfterBonuses,o),consumption:K(e.consumption,s.consumption,o),complete:e.complete&&s.complete,missing:ui([e.missing,s.missing])}}),e}function Ut(i,n=[]){return{expectedBonuses:i.reduce((e,t)=>e+t.expectedBonuses,0),year:Ke(i.map(e=>e.year),n)??Ve,soFar:Ke(i.map(e=>e.soFar),n),previous:Ke(i.map(e=>e.previous),n),previousSoFar:Ke(i.map(e=>e.previousSoFar),n)}}function qt(i){return typeof i=="number"?i:Number(String(i).slice(5,7))}function mi(i,n){let e=i.kind==="mixed"||i.kind==="projected"?i.kind:"actual",t=Xr(i),r={...ze(i,n,t)??Ve,complete:!pi(t)},s=typeof i.complete=="boolean"?i.complete:r.complete,o=i.projected??null;return{month:qt(i.month),kind:e,actual:r,figures:hi(r,o,i.expected_total,i.expected_total_after_bonuses,s),consumption:K(r.consumption,b(o?.consumption)),projection:o?.projection??null,previous:ze(i.previous,n)}}function Gr(i,n){let e=i.income??i.category===ci,t=(i.months??[]).map(u=>mi(u,e)).sort((u,h)=>u.month-h.month),r=ui(t.map(u=>u.actual.missing)),s=i.total??null,o=ze(s,e,r)??Ke(t.map(u=>u.actual))??Ve,a=n?hi(o,s?.projected,s?.expected_total,s?.expected_total_after_bonuses,o.complete):o,c=n?{...o,complete:t.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(i.bonuses_expected??[]).reduce((u,h)=>u+q(h.amount),0);return{id:i.service_id,name:i.name,category:i.category,group:e?"income":i.group??di(i.category),unit:i.unit??null,meter:i.meter??t.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:n?b(s?.bonuses_expected)??d:0,soFar:c,previous:ze(s?.previous,e),previousSoFar:n?ze(s?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:b(i.average_unit_price),incompleteMonths:b(i.incomplete_months)??b(s?.incomplete_months)??t.filter(u=>!u.figures.complete).length,months:t}}function fi(i){let n=!!i.current,e=(i.services??[]).map(g=>Gr(g,n)),t=(g,m)=>g.name.localeCompare(m.name),r=(g,m)=>({key:g,rows:m.sort(t),...Ut(m)}),s=g=>{let m=ai.indexOf(g);return m<0?ai.length:m},o=new Map;for(let g of e.filter(m=>!m.income))o.set(g.group,[...o.get(g.group)??[],g]);let a=[...o.entries()].sort(([g],[m])=>s(g)-s(m)).map(([g,m])=>r(g,m)),c=e.filter(g=>g.income),d=c.length?r("income",c):null,u=Ut(a),h=d?Ut([u,d],[1,-1]):u;return{year:i.year,today:i.today,currency:i.currency??void 0,current:n,firstYear:Math.min(b(i.first_year)??i.year,i.year),blocks:a,income:d,costs:u,net:h,services:e,errors:i.errors??[]}}function Ce(i,n){return i?n==="after"?i.totalAfterBonuses:i.total:null}function We(i,n,e){let t=Ce(i,e),r=Ce(n,e);if(t===null||r===null)return{previous:r,delta:null,percent:null,complete:!1};let s=t-r;return{previous:r,delta:s,percent:Math.abs(r)<.005?null:s/Math.abs(r)*100,complete:!!(i?.complete&&n?.complete)}}function gi(i,n){let e=[];for(let t=n;t>=Math.min(i,n);t-=1)e.push(t);return e}function Se(i,n,e){if(e===1){let t=n.lastIndexOf("."),r=`${n.slice(0,t)}_one${n.slice(t)}`,s=i(r,{count:e});if(s!==r)return s}return i(n,{count:e})}function se(i,n,e=0,t=!1){if(!n||n.complete)return"";let r=[];return t&&r.push(i("costs.missing.projection")),n.missing.contract&&r.push(Se(i,"costs.missing.contract",n.missing.contract)),n.missing.price&&r.push(Se(i,"costs.missing.price",n.missing.price)),n.missing.meter&&r.push(Se(i,"costs.missing.meter",n.missing.meter)),!r.length&&e&&r.push(Se(i,"costs.missing.months",e)),r.length||r.push(i("costs.missing.other")),`${i("costs.incomplete")}: ${r.join(", ")}`}function bi(i,n){let e=n?i.services.filter(r=>r.id===n):i.services,t=[];for(let r=1;r<=12;r+=1){let s=0,o=0,a=0,c=null,d=null,u="actual",h=!0;for(let g of e){let m=g.months.find(v=>v.month===r);if(!m)continue;(m.kind==="projected"||m.kind==="mixed"&&u==="actual")&&(u=m.kind),h&&=m.figures.complete,g.income?a+=m.figures.total??0:(s+=m.figures.fixed??0,o+=m.figures.consumptionCosts??0);let f=m.previous?.total;f!=null&&(g.income?d=(d??0)+f:c=(c??0)+f)}e.every(g=>g.income)&&d!==null&&(c=-d),t.push({month:r,fixed:s,consumption:o,income:a,previous:c,kind:u,complete:h})}return t}function Kt(i,n=4){if(!(i>0))return 1;let e=i/n,t=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(s=>s*t>=e)??10)*t}function vi(i,n=720,e=260){let o=n-64-8,a=e-12-24,c=Math.max(0,...i.map(_=>Math.max(_.fixed+_.consumption,_.previous??0))),d=Math.min(0,...i.map(_=>Math.min(-_.income,_.previous??0))),u=Kt(c-d||1),h=Math.max(u,Math.ceil(c/u-1e-9)*u),g=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,m=a/(h-g),f=_=>12+(h-_)*m,v=[];for(let _=Math.ceil(g/u-1e-9)*u;_<=h+u/2;_+=u)v.push({value:H(_)||0,y:H(f(_))});let k=o/12,x=Math.max(4,k*.6),S=i.map((_,L)=>{let $=H(64+L*k+(k-x)/2),C=f(Math.max(0,_.fixed)),E=f(Math.max(0,_.fixed)+Math.max(0,_.consumption));return{month:_.month,x:$,width:H(x),fixed:{y:H(C),height:H(f(0)-C)},consumption:{y:H(E),height:H(C-E)},income:{y:H(f(0)),height:H(f(-Math.max(0,_.income))-f(0))},hatched:_.kind!=="actual",mixed:_.kind==="mixed"}}),I=i.map((_,L)=>_.previous===null?null:{x:H(64+L*k+k/2),y:H(f(_.previous))});return{width:n,height:e,left:64,top:12,plotWidth:o,plotHeight:a,zero:H(f(0)),ticks:v,bars:S,line:I}}function H(i){return Math.round(i*100)/100}function at(i){let n="",e=!1;for(let t of i){if(!t){e=!1;continue}n+=`${e?"L":"M"}${t.x} ${t.y}`,e=!0}return n}var li=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function $i(i){return`household-costs-${i}.csv`}function yi(i,n){let e=new Intl.NumberFormat(n).formatToParts(1.5).find(a=>a.type==="decimal")?.value??".",t=e===","?";":",",r=a=>{if(a==null)return"";if(typeof a=="number")return Zr(a).replace(".",e);let c=String(a),d=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},s=[li.join(t)],o=[...i.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=a.income??a.category===ci,d=[...a.months??[]].sort((u,h)=>qt(u.month)-qt(h.month));for(let u of d){let h=mi(u,c),g=u.projected??null,m=String(h.month).padStart(2,"0"),f={year:i.year,month:`${i.year}-${m}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??di(a.category),kind:h.kind,complete:h.figures.complete?"yes":"no",days:b(u.days),days_without_contract:b(u.days_without_contract),days_without_price:b(u.days_without_price),days_without_meter:b(u.days_without_meter),fixed:h.actual.fixed,consumption_costs:h.actual.consumptionCosts,consumption:h.actual.consumption,unit:a.unit??null,bonuses:h.actual.bonuses,total:h.actual.total,total_after_bonuses:h.actual.totalAfterBonuses,projected_fixed:b(g?.fixed),projected_consumption_costs:b(g?.consumption_costs),projected_consumption:b(g?.consumption),projection:g?.projection??null,expected_total:h.kind==="actual"?null:h.figures.total,expected_total_after_bonuses:h.kind==="actual"?null:h.figures.totalAfterBonuses,previous_total:h.previous?.total??null,previous_total_after_bonuses:h.previous?.totalAfterBonuses??null,currency:i.currency??null};s.push(li.map(v=>r(f[v])).join(t))}}return`${s.join(`\r
`)}\r
`}function Zr(i){let n=i.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var _i=T`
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
`;function zt(i,n,e,t,r){return n.height<=0?p:N`<rect class=${t} x=${i} y=${n.y} width=${e} height=${n.height} mask=${r?"url(#hc-hatch)":p}></rect>`}function lt(i,n=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${i} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":p}></rect>
  </svg>`}function Qr(){return N`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function xi(i){let{months:n,t:e,locale:t,currency:r}=i,s=vi(n),o=He(t),a=He(t,"long"),c=f=>M(f,r,t),d=f=>M(f,r,t,0).replace(/[.,]00(?=\D*$)/,""),u=n.some(f=>f.previous!==null),h=n.some(f=>f.kind!=="actual"),g=s.left+s.plotWidth,m=s.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:i.title})}</figcaption>
    <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
      <defs>${Qr()}</defs>
      ${s.ticks.map(f=>N`<line class=${f.value===0?"axis":"grid"} x1=${s.left} x2=${g} y1=${f.y} y2=${f.y}></line>
          <text x=${s.left-6} y=${f.y+4} text-anchor="end">${d(f.value)}</text>`)}
      ${s.bars.map((f,v)=>N`<g>
          ${zt(f.x,f.fixed,f.width,"fixed",f.hatched)}
          ${zt(f.x,f.consumption,f.width,"consumption",f.hatched)}
          ${zt(f.x,f.income,f.width,"income",f.hatched)}
          ${n[v].complete?p:N`<circle class="incomplete" cx=${f.x+f.width/2} cy=${Math.min(f.consumption.y,f.fixed.y,s.zero)-6} r="3"></circle>`}
          <text x=${s.left+v*m+m/2} y=${s.height-6} text-anchor="middle">${o[v]}</text>
        </g>`)}
      ${u?N`<path class="previous" d=${at(s.line)}></path>
          ${s.line.map(f=>f?N`<circle class="previous-dot" cx=${f.x} cy=${f.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${lt("fixed")}${e("costs.column.fixed")}</li>
      <li>${lt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${i.hasIncome?l`<li>${lt("income")}${e("costs.income")}</li>`:p}
      ${h?l`<li>${lt("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17" style="stroke:var(--primary-text-color);stroke-width:2;stroke-dasharray:5 3;fill:none"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${n.some(f=>!f.complete)?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="3" style="fill:var(--warning-color, #ffa600)"></circle></svg>${e("costs.incomplete")}
          </li>`:p}
    </ul>
    <div class="visually-hidden">
    <table>
      <caption>${e("costs.chart.values",{name:i.title})}</caption>
      <thead>
        <tr>
          <th scope="col">${e("costs.column.month")}</th>
          <th scope="col">${e("costs.column.fixed")}</th>
          <th scope="col">${e("costs.column.consumption_costs")}</th>
          ${i.hasIncome?l`<th scope="col">${e("costs.income")}</th>`:p}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.map((f,v)=>l`<tr>
            <th scope="row">${a[v]}</th>
            <td>${c(f.fixed)}</td>
            <td>${c(f.consumption)}</td>
            ${i.hasIncome?l`<td>${c(f.income)}</td>`:p}
            <td>${c(f.previous)}</td>
            <td>${[e(`costs.kind.${f.kind}`),f.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var es=/^(\d{4})-(\d{2})-(\d{2})$/;function Q(i){if(typeof i!="string")return!1;let n=es.exec(i);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===i:!1}function Vt(i){let[n,e,t]=i.split("-").map(Number);return new Date(Date.UTC(n,e-1,t))}function wi(i){return i.toISOString().slice(0,10)}function O(i,n){let e=Vt(i);return e.setUTCDate(e.getUTCDate()+n),wi(e)}function be(i,n){let[e,t,r]=i.split("-").map(Number),s=e*12+(t-1)+n,o=Math.floor(s/12),a=s-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return wi(new Date(Date.UTC(o,a,Math.min(r,c))))}function ct(i,n){return Math.round((Vt(n).getTime()-Vt(i).getTime())/864e5)}function oe(i=new Date){let n=i.getFullYear(),e=String(i.getMonth()+1).padStart(2,"0"),t=String(i.getDate()).padStart(2,"0");return`${n}-${e}-${t}`}function Wt(...i){let n=null;for(let e of i)e&&(n===null||e>n)&&(n=e);return n}function ki(...i){let n=null;for(let e of i)e&&(n===null||e<n)&&(n=e);return n}var Ei=["fixed","consumption_costs","bonuses","total"],ts=new Set(["unreadable","meter_unreadable","calculation_failed"]);function jt(i,n,e){return i?n==="fixed"?i.fixed:n==="consumption_costs"?i.consumptionCosts:n==="bonuses"?i.bonuses:Ce(i,e):null}var Yt=class extends D{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.narrow=!1,this.currentYear=Number(oe().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[F,_i,T`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let t=++this.request;this.loading=!0;try{let r=await Qn(this.hass,e);if(t!==this.request)return;this.result=r,this.view=fi(r),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(s=>s.id===this.selected)&&(this.selected=null),this.error=null}catch(r){if(t!==this.request)return;this.error=r??new Error("unknown")}finally{t===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([yi(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),t=URL.createObjectURL(e),r=document.createElement("a");r.href=t,r.download=$i(this.result.year),r.style.display="none",this.renderRoot.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(t),0)}money(e){return M(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:p}render(){let e=this.t,t=this.view,r=gi(t?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
      <div class="toolbar">
        <label>
          ${e("costs.year")}
          <select @change=${this.selectYear} .value=${String(this.year)}>
            ${r.map(s=>l`<option value=${s} ?selected=${s===this.year}>${s}</option>`)}
          </select>
        </label>
        <label>
          ${e("costs.basis")}
          <select @change=${s=>this.basis=s.target.value}>
            <option value="before" ?selected=${this.basis==="before"}>${e("costs.basis_before")}</option>
            <option value="after" ?selected=${this.basis==="after"}>${e("costs.basis_after")}</option>
          </select>
        </label>
        <span class="spacer"></span>
        <button @click=${this.download} ?disabled=${!this.result||this.loading||!!this.error}>${e("costs.download")}</button>
      </div>
      ${this.loading?l`<p class="muted" role="status" style="margin:0">${e("common.loading")}</p>`:p}
      ${this.error?l`<div class="card error-text" role="alert">${U(this.error,e)}</div>`:p}
      ${t&&!this.error?this.renderYear(t):p}
    </div>`}renderYear(e){let t=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${t("costs.no_services")}</p>`;let r=e.services.find(s=>s.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p style="margin:0 0 4px">${t("costs.error.heading")}</p>
            <ul style="margin:0">
              ${e.errors.map(s=>{let o=ts.has(s.code)?s.code:"other";return l`<li>${t(`costs.error.${o}`,{name:s.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?l`<p class="muted" style="margin:0">
            ${t("costs.current_note",{date:y(e.today,this.locale)})}
          </p>`:p}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${t("costs.table_title",{year:e.year})}</h2>
        <div class="scroll">${this.renderTable(e)}</div>
      </section>
      ${r?this.renderMonths(e,r):p}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${r?t("costs.chart.service",{name:r.name}):t("costs.chart.household")}</h2>
          ${r?l`<button class="small" @click=${()=>this.selected=null}>${t("costs.chart.show_household")}</button>`:p}
        </div>
        ${xi({months:bi(e,r?.id??null),t,locale:this.locale,currency:e.currency,title:r?.name??t("costs.household"),hasIncome:r?r.income:!!e.income})}
      </section>
    `}renderTable(e){let t=this.t,r=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${t("costs.column.service")}</th>
          ${Ei.map(s=>l`<th class="num" scope="col">
              ${t(`costs.column.${s}`)}
              ${s==="total"&&r?l`<span class="sub">${t("costs.so_far")} / ${t("costs.expected_year_end")}</span>`:p}
            </th>`)}
          <th class="num" scope="col">${t("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${t("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(s=>this.renderBlock(e,s,t(`costs.group.${s.key}`),t("costs.subtotal",{name:t(`costs.group.${s.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,t("costs.income"),t("costs.income_total"),!0):p}
      <tfoot>
        ${e.income?this.renderTotalRow(e,t("costs.household_costs"),e.costs,""):p}
        ${e.income?this.renderTotalRow(e,t("costs.income"),e.income,"",!0):p}
        ${this.renderTotalRow(e,e.income?t("costs.household_net"):t("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,t,r,s,o=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${r}</th>
      </tr>
      ${t.rows.map(a=>this.renderServiceRow(e,a))}
      ${t.rows.length>1?this.renderTotalRow(e,s,t,"subtotal",o):p}
    </tbody>`}renderServiceRow(e,t){let r=this.t,s=this.selected===t.id,o=e.current?t.soFar?.consumption??null:t.consumption,a=t.averageUnitPrice;return l`<tr class=${s?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${s?"true":"false"} aria-controls="months" @click=${()=>this.toggle(t)}>
          ${t.name}
        </button>
        ${t.meter&&o!==null?l`<span class="sub">
              ${ge(o,t.unit,this.locale)}${e.current?` ${r("costs.so_far")}`:""}
              ${a!==null?l` · ${r("costs.average_price",{price:M(a,e.currency,this.locale,4),unit:t.unit??""})}`:p}
            </span>`:p}
        ${t.incompleteMonths?l`<span class="sub">${Se(r,"costs.months.incomplete",t.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,t,t.incompleteMonths,t.income)}
    </tr>`}renderTotalRow(e,t,r,s,o=!1){return l`<tr class=${s}>
      <th class="name" scope="row">${t}</th>
      ${this.renderFigures(e,r,0,o)}
    </tr>`}renderFigures(e,t,r,s){let o=this.t,a=this.basis,c=Ei.map(h=>{let g=h==="total"?this.mark(se(o,e.current?t.soFar:t.year,r)):p;if(!e.current)return l`<td class="num">${this.money(jt(t.year,h,a))}${g}</td>`;let m=h==="total"?this.mark(se(o,t.year,r)):p,f=h==="bonuses"?t.expectedBonuses||null:jt(t.year,h,a),v=f===null?h==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(h==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(f)})}${m}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(jt(t.soFar,h,a))}${g}</span>
        ${v}
      </td>`});if(!e.current){let h=We(t.year,t.previous,a);return l`${c}
        <td class="num">${this.money(h.previous)}${this.mark(se(o,t.previous))}</td>
        <td class="num">${this.renderDelta(h,s)}</td>`}let d=We(t.soFar,t.previousSoFar,a),u=We(t.year,t.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(se(o,t.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(se(o,t.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,s)}</span>
        <span class="line sub expected">${this.renderDelta(u,s)}</span>
      </td>`}renderDelta(e,t=!1){let r=this.t;if(e.delta===null)return l`–`;let s=t?-e.delta:e.delta,o=s>.005?"up":s<-.005?"down":"",a=Ee(e.percent,this.locale);return l`<span class=${o}>${J(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?p:this.mark(r("costs.comparison_incomplete"))}`}renderMonths(e,t){let r=this.t,s=He(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${r("costs.months_title",{name:t.name,year:e.year})}</h2>
        <button class="small" @click=${()=>this.selected=null}>${r("costs.close_months")}</button>
      </div>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="name" scope="col">${r("costs.column.month")}</th>
              <th class="num" scope="col">${r("costs.column.fixed")}</th>
              <th class="num" scope="col">${r("costs.column.consumption_costs")}</th>
              ${t.meter?l`<th class="num" scope="col">${r("costs.column.consumption")}</th>`:p}
              <th class="num" scope="col">${r("costs.column.bonuses")}</th>
              <th class="num" scope="col">${r("costs.column.total")}</th>
              <th class="num" scope="col">${r("costs.column.previous")} (${e.year-1})</th>
              <th class="num" scope="col">${r("costs.column.difference")}</th>
            </tr>
          </thead>
          <tbody>
            ${t.months.map(o=>this.renderMonth(t,o,s[o.month-1]))}
          </tbody>
        </table>
      </div>
    </section>`}renderMonth(e,t,r){let s=this.t,o=this.basis,a=t.figures,c=t.kind!=="actual",d=c?"num expected":"num",u=t.kind==="projected"&&(t.projection==="unavailable"||t.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${r}
        ${c?l`<span class="sub expected">${s(`costs.kind.${t.kind}`)}</span>`:p}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${d}>${ge(t.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(Ce(a,o))}${this.mark(se(s,a,0,u))}</td>
      <td class="num">${this.money(Ce(t.previous,o))}${this.mark(se(s,t.previous))}</td>
      <td class="num">${this.renderDelta(We(a,t.previous,o),e.income)}</td>
    </tr>`}};A("household-contracts-costs",Yt);var Jt=class extends D{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[F,T`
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
    </dialog>`}updated(n){if(!n.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(n){n.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};A("household-contracts-dialog",Jt);var Si=/^-?\d+(\.\d+)?$/;function W(i){if(!Si.test(i))return null;let n=i.startsWith("-"),e=n?i.slice(1):i,[t,r=""]=e.split("."),s=BigInt(t+r);return{coef:n?-s:s,scale:r.length}}function ae(i){let n=i.coef<0n,e=(n?-i.coef:i.coef).toString(),t=i.scale;for(;t>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),t-=1;t>0&&e==="0"&&(t=0),e=e.padStart(t+1,"0");let r=e.slice(0,e.length-t),s=e.slice(e.length-t);return(n&&e.replace(/0/g,"")!==""?"-":"")+(s?`${r}.${s}`:r)}function le(i){let n=W(i);if(n===null)return 0;let e=ae(n),t=e.indexOf(".");return t<0?0:e.length-t-1}function ee(i){return 10n**BigInt(i)}function Xt(i,n,e){let t=i*ee(e),r=n;r<0n&&(t=-t,r=-r);let s=t<0n,o=s?-t:t,a=o/r,d=o%r*2n;return(d>r||d===r&&a%2n===1n)&&(a+=1n),{coef:s?-a:a,scale:e}}function ns(i,n){return i.scale<=n?i:Xt(i.coef,ee(i.scale),n)}function Ci(i,n,e=6){let t=W(i),r=W(n);if(t===null||r===null)return null;let s=ee(2+r.scale)+r.coef,o=t.coef*s,a=ee(t.scale+r.scale+2);return ae(Xt(o,a,e))}function Ri(i,n,e=10){let t=W(i),r=W(n);if(t===null||r===null)return null;let s=ee(2+r.scale)+r.coef;if(s===0n)return null;let o=t.coef*ee(2+r.scale),a=s*ee(t.scale);return ae(Xt(o,a,e))}function z(i){let n=i.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let t=n.replace(",","."),r=t.startsWith(".")?`0${t}`:t.replace(/^-\./,"-0.");if(!Si.test(r))return null;let s=W(r);return s===null?null:ae(s)}function Ti(i,n){let e=W(i),t=W(n);if(e===null||t===null)return null;let r=Math.max(e.scale,t.scale),s=e.coef*ee(r-e.scale),o=t.coef*ee(r-t.scale);return s===o?0:s<o?-1:1}function ve(i,n=6){let e=W(i);return e===null?i:ae(ns(e,n))}var Di=["price_period","notice","bonus","advance","bill"],Re={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function je(i){return Di.includes(i.kind)?`contract:${i.contract}/${i.kind}:${i.index}`:`${i.kind}:${i.index}`}function B(i){return JSON.parse(JSON.stringify(i))}function dt(i){return Array.isArray(i)?`[${i.map(dt).join(",")}]`:i!==null&&typeof i=="object"?`{${Object.entries(i).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${JSON.stringify(e)}:${dt(t)}`).join(",")}}`:JSON.stringify(i)??"null"}function Gt(i,n){return i===null||n===null?!1:dt(i)!==dt(n)}function Mi(i){return{...i,price_periods:i.price_periods??[],notices:i.notices??[],bonuses:i.bonuses??[],advances:i.advances??[],bills:i.bills??[]}}function Ii(i){let n=B(i);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(Mi),n}function Zt(i,n){let e=Re[n.kind];if(Di.includes(n.kind)){let t=i.contracts[n.contract??-1];if(!t)throw new RangeError(`no contract ${n.contract}`);return t[e]}return i[e]}function $e(i,n){try{return Zt(i,n)[n.index]}catch{return}}function ce(i,n,e){let t=B(i),r=Zt(t,n),s=n.kind==="contract"?Mi(e):e,o=n.index;return o<0||o>=r.length?(r.push(B(s)),o=r.length-1):r[o]=B(s),{data:t,ref:{...n,index:o}}}function Pi(i,n){let e=$e(i,n);if(!e)return{};if(n.kind==="contract"){let t=e;return{price_periods:t.price_periods.length,notices:t.notices.length,bonuses:t.bonuses.length,advances:t.advances.length,bills:(t.bills??[]).length}}if(n.kind==="price_period"){let t=e,r=i.contracts[n.contract??-1],s=t.period_id?r.notices.filter(o=>o.period_id===t.period_id).length:0;return{components:t.components.length,linked_notices:s}}return{}}function Ai(i,n){let e=B(i),t=Zt(e,n),[r]=t.splice(n.index,1);if(n.kind==="price_period"&&r){let s=r.period_id;if(s)for(let o of e.contracts[n.contract??-1].notices)o.period_id===s&&(o.period_id=null)}return e}function is(i){return i.first_term_end?i.first_term_end:i.minimum_term&&i.start?O(be(i.start,i.minimum_term),-1):null}function j(i){return i.end?i.end:i.renewal==="none"?is(i):null}function Fi(i,n){let e=j(i);return!!(n&&e&&n>e)}function Bi(i,n){let e=j(i);return!e||!n.valid_from?!1:(n.in_arrears?be(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}var rs=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Li(i){return!j(i)}function ss(i,n){let e=n??j(i);if(!e)throw new Error("end_required");let t={supplier:i.supplier,start:O(e,1),renewal:i.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let r of rs){let s=i[r];s!=null&&(t[r]=B(s))}return t}function Oi(i,n,e){let t=B(i),r=t.contracts[n];if(!r)throw new RangeError(`no contract ${n}`);if(!j(r)){if(!e)throw new Error("end_required");r.end=e}let s=ss(r),o=ce(t,{kind:"contract",index:-1},s);return t=o.data,{data:t,ref:o.ref}}function os(i,n){return{valid_from:n,valid_to:null,components:i.components.map(t=>{let{gross:r,includes_tax:s,...o}=B(t);return t.includes_tax&&t.gross!==void 0?{...o,gross:t.gross,includes_tax:!0}:o}),source_ref:null}}function Ni(i,n,e,t){let r=$e(i,{kind:"price_period",contract:n,index:e});if(!r)throw new RangeError(`no price period ${e}`);return ce(i,{kind:"price_period",contract:n,index:-1},os(r,t))}function Te(i,n){if(!n)return null;let e=null;for(let t of i)t.valid_from<=n&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e?e.rate:null}function ye(i,n){let e=i.taxed!==!1;if(i.includes_tax&&i.gross!==void 0)return e?{net:n===null?null:Ri(i.gross,n),gross:i.gross}:{net:i.gross,gross:i.gross};let t=i.net??null;return t===null?{net:null,gross:null}:e?{net:t,gross:n===null?null:Ci(t,n,6)}:{net:t,gross:t}}function ut(i,n,e){let t=ye(i,e);return(n==="gross"?t.gross:t.net)??""}function Ui(i,n,e,t){let r=z(e);if(r===null)return null;let{net:s,gross:o,includes_tax:a,...c}=i;return z(ut(i,n,t))===r?B(i):n==="gross"&&i.taxed!==!1?{...c,gross:r,includes_tax:!0}:{...c,net:r}}function Qt(i){let n=B(i);for(let e of n.contracts)for(let t of e.price_periods)t.components=t.components.map(r=>{let{gross:s,includes_tax:o,net:a,...c}=r;return o&&s!==void 0?{...c,gross:s,includes_tax:!0}:a===void 0?c:{...c,net:a}});return n}function en(i){return i.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function tn(i,n){let e=en(i);if(e.length===0)return null;let t=null;for(let r of e)i.contracts[r].start<=n&&(t=r);return t??e[0]}var nn=200,Ye=100,as=3650,rn=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],Xe=new Set(["electricity","electricity_feed_in","gas","heat","water"]),sn=["indefinite","fixed","none"],pt=["days","weeks","months"],on=["full","restricted","energy_only","fixed_price"],ls=["energy_de","telecom_de","window","none"],cs=["keep","switched","cancelled"],ds=["increase","decrease","terms"],qi=["unit_price","base_fee","metering","grid_reduction","other_fixed"],us=["per_day","per_month","per_year"],ps=[1,2,3,6,12],Je=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"],_e={name:"source_ref",type:"text",max:nn},ht={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},_e],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},_e],contract:[{name:"supplier",type:"text",required:!0,max:Ye},{name:"tariff",type:"text",max:Ye},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:sn},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:i=>i.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:i=>i.renewal==="fixed"},{name:"guarantee_type",type:"select",options:on,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:ls,empty:!0},{name:"special_window",type:"duration",visible:i=>i.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:cs,empty:!0},{name:"lead_days",type:"lead_days"},_e],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},_e],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:ds},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},_e],bonus:[{name:"label",type:"text",required:!0,max:Ye},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},_e],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:ps},{name:"in_arrears",type:"boolean"},_e],bill:[]};function Hi(i,n={}){let e=n.day??"";switch(i){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function hs(i,n){return i==null?"":String(i).replace(".",n)}function Ki(i,n,e="."){let t={},r=n;for(let s of ht[i]){let o=r[s.name];switch(s.type){case"boolean":t[s.name]=o===!0;break;case"tristate":t[s.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":t[s.name]=hs(o,e);break;case"duration":{let a=o;t[s.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};t[s.name]=Object.fromEntries(Je.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:t[s.name]=o==null?"":String(o)}}return t}function ms(i,n){return i.visible?i.visible(n):!0}function zi(i,n,e){let t=B(n),r=[];for(let s of ht[i]){if(s.type==="components")continue;if(!ms(s,e)){t[s.name]=null;continue}let o=e[s.name];switch(s.type){case"text":{let a=String(o??"").trim();s.max!==void 0&&a.length>s.max&&r.push({field:s.name,code:"text_too_long"}),t[s.name]=a===""?null:a;break}case"date":{let a=String(o??"");a!==""&&!Q(a)&&r.push({field:s.name,code:"invalid_value"}),t[s.name]=a===""?null:a;break}case"integer":{let a=String(o??"").trim();if(a===""){t[s.name]=null;break}let c=Number(a);Number.isInteger(c)?((s.min!==void 0&&c<s.min||s.max!==void 0&&c>s.max)&&r.push({field:s.name,code:"invalid_value"}),t[s.name]=c):(r.push({field:s.name,code:"invalid_value"}),t[s.name]=null);break}case"decimal":{let a=String(o??"").trim();if(a===""){t[s.name]=null;break}let c=z(a);c===null?(r.push({field:s.name,code:"invalid_value"}),t[s.name]=null):(le(c)>6&&r.push({field:s.name,code:"too_many_decimals"}),t[s.name]=c);break}case"select":{let a=String(o??""),c=s.options?.find(d=>String(d)===a);t[s.name]=a===""?null:c??a;break}case"boolean":t[s.name]=o===!0;break;case"tristate":t[s.name]=o==="yes"?!0:o==="no"?!1:null;break;case"duration":{let a=o??{},c=String(a.number??"").trim();if(c===""){t[s.name]=null;break}let d=Number(c);(!Number.isInteger(d)||d<0)&&r.push({field:s.name,code:"invalid_value"});let u=n[s.name];t[s.name]={...u??{},number:Number.isInteger(d)?d:0,unit:a.unit||"months"};break}case"lead_days":{let a=o??{},c=n[s.name]??{},d={};for(let[u,h]of Object.entries(c))Je.includes(u)||(d[u]=h);for(let u of Je){let h=String(a[u]??"").trim();if(h==="")continue;let g=Number(h);if(!Number.isInteger(g)||g<0||g>as){r.push({field:s.name,code:"invalid_value"});continue}d[u]=g}t[s.name]=d;break}}s.required&&(t[s.name]===null||t[s.name]==="")&&(r.some(a=>a.field===s.name)||r.push({field:s.name,code:"required"}))}return{item:t,problems:r}}function X(i){return i==="unit_price"?["per_unit"]:us}function ne(i){return Xe.has(i)?qi:qi.filter(n=>n!=="unit_price")}var fs=/^([^[\]]+)((?:\[\d+\])*)$/;function an(i){let n=[];for(let e of i.split(".")){if(e==="")continue;let t=fs.exec(e);if(!t){n.push({name:e});continue}let r=[...t[2].matchAll(/\[(\d+)\]/g)].map(s=>Number(s[1]));if(r.length===0)n.push({name:t[1]});else{n.push({name:t[1],index:r[0]});for(let s of r.slice(1))n.push({name:"",index:s})}}return n}var mt=Object.fromEntries(Object.entries(Re).map(([i,n])=>[n,i])),gs=new Set(["net","gross","includes_tax"]);function Vi(i){if(i.length===0)return null;let[n,e]=i;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let t=gs.has(e.name)?"amount":e.name;return`components[${n.index}].${t}`}return n.name}function ft(i){let n=an(i),[e,t]=n;if(!e||e.index===void 0||!(e.name in mt))return{ref:null,field:e?e.name:null};let r=mt[e.name];if(r==="contract"&&t&&t.index!==void 0&&t.name in mt){let s=mt[t.name];if(s!=="contract"&&s!=="tax_period"&&s!=="conversion_period")return{ref:{kind:s,contract:e.index,index:t.index},field:Vi(n.slice(2))}}return r==="contract"||r==="tax_period"||r==="conversion_period"?{ref:{kind:r,index:e.index},field:Vi(n.slice(1))}:{ref:null,field:e.name}}function Wi(i){let n=new Map,e=[];for(let t of i){let{ref:r}=ft(t.path??"");if(r===null){e.push(t);continue}let s=je(r),o=n.get(s)??[];o.push(t),n.set(s,o)}return{byItem:n,general:e}}function ji(i){let n=new Map;for(let e of i){let{field:t}=ft(e.path??""),r=n.get(t)??[];r.push(e),n.set(t,r)}return n}function ln(i,n,e=!1){let t=je(n);if(i.byItem.has(t))return!0;if(!e||n.kind!=="contract")return!1;let r=`contract:${n.index}/`;for(let s of i.byItem.keys())if(s.startsWith(r))return!0;return!1}function bt(i){let n=R(i),e=n?b(n.balance):null;if(!n||e===null)return null;let t=n.warning==="shortfall"||n.warning==="surplus"?n.warning:null;return{balance:e,low:b(n.balance_low),high:b(n.balance_high),advances:b(n.advances),threshold:b(n.warning_threshold),drift:b(n.consumption_drift),warning:t,projection:w(n.projection),assumedPrices:n.assumed_prices===!0,periodStart:w(n.period_start),periodEnd:w(n.period_end)}}function bs(i,n){if(!i.start||i.start>n)return!1;let e=j(i);return!e||n<=e}function cn(i,n){let e=null;return i.contracts.forEach((t,r)=>{bs(t,n)&&(e===null||t.start>i.contracts[e].start)&&(e=r)}),e}function Yi(i){return(i.advances??[]).length>0||!!i.billing_first_end}function vs(i,n){return`${i}.bill_check.${n.replace(/-/g,"")}`}function Ji(i){let n=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(i.key??"");return n?`${n[1]}-${n[2]}-${n[3]}`:Q(i.effective)?i.effective:null}function Xi(i,n,e,t){let r=i.contracts[n];if(!r)return{periods:[],unmatched:[]};let s=r.bills??[],o=r.contract_id?e.filter(u=>u.contract_id===r.contract_id):[],a=new Set(o.map(u=>u.end)),c=o.map(u=>{let h=r.contract_key?vs(r.contract_key,u.end):null,g=h?t.find(f=>f.key===h):void 0,m=s.findIndex(f=>f.period_end===u.end);return{start:u.start,end:u.end,check:g?g.state??(g.completed?"completed":"open"):null,bill:m<0?null:m}}),d=s.map((u,h)=>({bill:u,i:h})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,h)=>u.bill.period_end<h.bill.period_end?1:u.bill.period_end>h.bill.period_end?-1:u.i-h.i).map(({i:u})=>u);return{periods:c,unmatched:d}}function Gi(i,n){let e=i.contracts.findIndex(t=>n.contract_id&&t.contract_id===n.contract_id||n.contract_key&&t.contract_key===n.contract_key);return e<0?null:e}var $s=["period_end","billed_from","billed_to","issued","new_advance_from"],Zi=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function vt(i){return Xe.has(i)}function dn(i){return i.category==="gas"&&i.gasUnit==="m³"}function De(i,n){return i==null?"":String(i).replace(".",n)}function un(i,n="."){let e=i.balance===null||i.balance===void 0?"":String(i.balance),t=e.startsWith("-");return{period_end:i.period_end??"",billed_from:i.billed_from??"",billed_to:i.billed_to??"",issued:i.issued??"",consumption:De(i.consumption,n),consumption_unit:i.consumption_unit==="kWh"?"kWh":"m3",total:De(i.total,n),credits:De(i.credits,n),advances:De(i.advances,n),balance:De(t?e.slice(1):e,n),direction:e===""?"":t?"back_payment":"refund",new_advance:De(i.new_advance,n),new_advance_from:i.new_advance_from??"",source_ref:i.source_ref??""}}function ie(i,n,e,t){if(t==null&&!(e in n)){delete i[e];return}i[e]=t??null}function Qi(i,n,e){let t=i,r=B(i),s=[],o=(v,k)=>{s.some(x=>x.field===v)||s.push({field:v,code:k})};for(let v of $s){let k=n[v].trim();k!==""&&!Q(k)&&o(v,"invalid_value"),v==="period_end"?r[v]=k:ie(r,t,v,k===""?null:k)}n.period_end.trim()===""&&o("period_end","required");let a=(v,k,x)=>{let S=k.trim();if(S==="")return null;let I=z(S);if(I===null)return o(v,"invalid_value"),null;le(I)>6&&o(v,"too_many_decimals");let _=I.startsWith("-"),L=/^-?0*(\.0*)?$/.test(I);return(x==="min0"&&_&&!L||x==="positive"&&(_||L))&&o(v,"invalid_value"),I},d=vt(e.category)?a("consumption",n.consumption,"min0"):null;ie(r,t,"consumption",Me(t.consumption,d)),dn(e)&&d!==null?ie(r,t,"consumption_unit",n.consumption_unit==="kWh"?"kWh":t.consumption_unit?"m3":null):ie(r,t,"consumption_unit",null);let u=a("total",n.total,"min0");r.total=Me(t.total,u)??"",n.total.trim()===""&&o("total","required"),ie(r,t,"credits",Me(t.credits,a("credits",n.credits,"min0"))),ie(r,t,"advances",Me(t.advances,a("advances",n.advances,"min0")));let h=a("balance",n.balance,"min0");h!==null&&n.direction===""&&o("balance","direction_required");let g=h!==null&&/^0*(\.0*)?$/.test(h),m=h===null?null:n.direction==="back_payment"&&!g?`-${h}`:h;ie(r,t,"balance",Me(t.balance,m)),ie(r,t,"new_advance",Me(t.new_advance,a("new_advance",n.new_advance,"positive")));let f=n.source_ref.trim();return f.length>nn&&o("source_ref","text_too_long"),ie(r,t,"source_ref",f===""?null:f),{bill:r,problems:s}}function Me(i,n){return n===null||typeof i!="string"&&typeof i!="number"?n:Ti(String(i),n)===0?String(i):n}function er(i){return i===null?null:i==="consumption_unit"?"consumption":Zi.includes(i)&&i!=="bill_id"?i:null}function tr(i){let n=new Map;for(let e of i){let t=an(e.path??""),r=t[0]?.name==="bill"?t.slice(1):t,s=er(r[0]?.name??null),o=n.get(s)??[];o.push(e),n.set(s,o)}return n}function nr(i){let n=new Map;for(let[e,t]of i){let r=er(e);n.set(r,[...n.get(r)??[],...t])}return n}function pn(i){let n={},e=i;for(let t of Zi){let r=e[t];r!=null&&r!==""&&(n[t]=r)}return n}function ir(i,n,e,t){let r=pn(i),s=JSON.stringify(r),o=!!e&&n.length===0&&s!==t;return{key:s,request:o?r:null}}function gt(i){let n=R(i);if(!n)return null;let e=b(n.amount);return e===null?null:{amount:e,percent:b(n.percent)}}function $t(i){let n=R(i)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=R(n.period),t=R(n.range),r=R(n.own)??{},s=R(n.bill)??{},o=R(n.deviation)??{},a=w(s.consumption_unit);return{valid:!0,today:w(n.today),currency:w(n.currency)??void 0,unit:w(n.unit),period:e?{start:w(e.start),end:w(e.end),matched:e.matched!==!1}:null,range:t&&(w(t.first)||w(t.last))?{first:w(t.first),last:w(t.last),billedDates:t.billed_dates===!0}:null,own:{consumption:b(r.consumption),consumptionKwh:b(r.consumption_kwh),costs:b(r.costs),costsAtBilled:b(r.costs_at_billed_consumption),scale:b(r.scale),scaleRefused:r.scale_refused===!0,advances:b(r.advances),instalments:b(r.instalments),credits:b(r.credits),balance:b(r.balance),balanceAtBilled:b(r.balance_at_billed_consumption),days:b(r.days),daysWithoutPrice:b(r.days_without_price)??0,daysWithoutMeter:b(r.days_without_meter)??0,complete:r.complete!==!1},bill:{consumption:b(s.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:b(s.consumption_in_unit),total:b(s.total),credits:b(s.credits),advances:b(s.advances),balance:b(s.balance),balanceDerived:s.balance_derived===!0},deviation:{consumption:gt(o.consumption),total:gt(o.total),advances:gt(o.advances),balance:gt(o.balance),consumptionEffect:b(o.consumption_effect),priceEffect:b(o.price_effect)}}}function rr(i,n){let e=[];return(vt(n)||i.bill.consumption!==null||i.own.consumption!==null)&&e.push({key:"consumption",bill:i.bill.consumptionInUnit??(i.bill.consumptionUnit?null:i.bill.consumption),own:i.own.consumption,deviation:i.deviation.consumption,quantity:!0}),e.push({key:"total",bill:i.bill.total,own:i.own.costs,deviation:i.deviation.total,quantity:!1}),i.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:i.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:i.bill.credits,own:i.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:i.bill.advances,own:i.own.advances,deviation:i.deviation.advances,quantity:!1}),e.push({key:"balance",bill:i.bill.balance,own:i.own.balanceAtBilled??i.own.balance,deviation:i.deviation.balance,quantity:!1}),e}function sr(i){let n=[];return(i.period===null||!i.period.matched)&&n.push({key:"unmatched"}),i.range===null&&n.push({key:"no_range"}),i.own.daysWithoutPrice>0&&n.push({key:i.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:i.own.daysWithoutPrice}}),i.own.daysWithoutMeter>0&&n.push({key:i.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:i.own.daysWithoutMeter}}),!i.own.complete&&i.own.daysWithoutPrice===0&&i.own.daysWithoutMeter===0&&i.range!==null&&n.push({key:"incomplete"}),i.bill.balanceDerived&&n.push({key:"balance_derived"}),i.own.scaleRefused&&n.push({key:"scale_refused"}),n}function ys(i,n){let e=i==null?null:W(String(i)),t=n==null?null:W(String(n));return e!==null&&t!==null&&ae(e)===ae(t)}function _s(i,n){let e=null;for(let t of i.advances??[])t.valid_from&&t.valid_from<=n&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e}function xs(i,n){if(!n?.valid_from||!Q(n.valid_from))return i;let e=Number(n.valid_from.slice(8,10)),[t,r]=i.split("-").map(Number),s=new Date(Date.UTC(t,r,0)).getUTCDate();return`${i.slice(0,8)}${String(Math.min(e,s)).padStart(2,"0")}`}function hn(i,n,e){let t=e.new_advance,r=e.new_advance_from;if(!t||!r||!Q(r))return{state:"none",contract:null,advance:null};let s=cn(i,r);if(s===null)return{state:"no_contract",contract:null,advance:null};let o=i.contracts[n],a=o?_s(o,e.period_end):null,c={valid_from:xs(r,a),amount:String(t),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},d=r.slice(0,7);return{state:(i.contracts[s].advances??[]).some(h=>h.valid_from?.slice(0,7)===d&&ys(h.amount,t))?"taken":"ready",contract:s,advance:c}}function mn(i){if(i==null||i==="")return"";let n=typeof i=="number"?i:Number(i);return Number.isFinite(n)?n<0?"back_payment":"refund":""}function Ie(i,n){return i===""?null:n==="electricity_feed_in"?i==="refund"?"further_payment":"repayment":i}var or="/config/integrations/integration/household_contracts",fn=class extends D{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[F,T`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await rt(this.hass),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${U(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.result.services??[],r=ks(t);return l`<div class="page">
      <div class="head">
        <p class="muted" style="margin:0">${e("overview.intro")}</p>
        <a class="button" href=${ws(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${t.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${r.map(([s,o])=>l`<section aria-labelledby="cat-${s}">
          <h2 id="cat-${s}" style="margin-bottom:8px">${e(`category.${s}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let t=this.t,r=this.locale,s=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(m=>m!=="period_gap"&&m!=="contract_gap").length,u=e.price,h=u?.unit??null,g=bt(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${m=>this.open(m,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?l`<span class="badge">${t("overview.meter")}</span>`:p}
      </div>
      <div class="badges">
        ${e.readable===!1?l`<span class="badge error">${t("overview.unreadable")}</span>`:o?p:l`<span class="badge warning">${t("overview.no_contract")}</span>`}
        ${c>0?l`<span class="badge error">${t("overview.gaps",{count:c})}</span>`:p}
        ${d>0?l`<span class="badge error">${t("overview.issues",{count:d})}</span>`:p}
        ${e.open_deadlines?l`<span class="badge">${t("overview.open_deadlines",{count:e.open_deadlines})}</span>`:p}
      </div>
      <dl>
        ${o?l`<dt>${t("overview.contract")}</dt>
              <dd>${o.tariff?`${o.supplier} ${o.tariff}`:o.supplier}</dd>
              <dt>${t("overview.runs")}</dt>
              <dd>${y(o.start,r)} – ${o.end?y(o.end,r):t("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${t("overview.next_possible_end")}</dt><dd>${y(o.next_possible_end,r)}</dd>`:p}
              ${o.guarantee_until?l`<dt>${t("contract.guarantee")}</dt><dd>${t("common.until_date",{date:y(o.guarantee_until,r)})}</dd>`:p}`:p}
        ${a?l`<dt>${t("overview.next_deadline")}</dt>
              <dd>${y(a.date,r)}, ${t(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${t("deadline.overdue")}</span>`:p}</dd>`:p}
        ${typeof u?.gross_per_unit=="number"?l`<dt>${t("overview.price_unit")}</dt><dd>${M(u.gross_per_unit,s,r,4)}${h?` / ${h}`:""}</dd>`:p}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${t("overview.price_year")}</dt><dd>${M(u.fixed_per_year,s,r)}</dd>`:p}
        ${g?l`<dt>${t("overview.balance")}</dt>
              <dd>
                ${M(g.balance,s,r)}
                ${g.low!==null&&g.high!==null?l`<br /><span class="muted">${t("billing.balance.between",{low:M(g.low,s,r),high:M(g.high,s,r)})}</span>`:p}
                ${g.warning?l`<br /><span class="badge warning">${t(`billing.warning.${g.warning}`)}</span>`:p}
              </dd>`:p}
      </dl>
    </a>`}open(e,t){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(t.service_id)}`},bubbles:!0,composed:!0})))}};function ws(i){return i?`${or}#config_entry=${encodeURIComponent(i)}`:or}function ks(i){let n=new Map;for(let t of i){let r=n.get(t.category)??[];r.push(t),n.set(t.category,r)}let e=t=>{let r=rn.indexOf(t);return r<0?rn.length:r};return[...n.entries()].sort(([t],[r])=>e(t)-e(r)).map(([t,r])=>[t,r.sort((s,o)=>s.name.localeCompare(o.name))])}A("household-contracts-overview",fn);var Es=["electricity","gas","heat","internet","mobile","insurance","other"],Ss=36,de=60,vn=10,Cs=["previous_year","average","typed","fixed_only","unavailable"];function ur(i){return!!(i&&Es.includes(i))}function $n(i,n){return i==="gas"?n||"kWh":i==="electricity"||i==="heat"?"kWh":null}function _t(i){return Xe.has(i)}function yn(i){return{kind:i,basis:i==="base_fee"?"per_month":X(i)[0],taxed:!0,label:"",mode:"gross",text:""}}function _n(i){return{supplier:"",tariff:"",start:"",components:(ne(i).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(yn),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function Ze(i,n,e,t,r){let s=i.trim();if(s==="")return null;let o=Number(s);return!/^\d+$/.test(s)||!Number.isInteger(o)||o<e||o>t?(r.push({field:n,code:"invalid_value"}),null):o}function gn(i,n,e,t=!1){let r=z(i);return r===null?(e.push({field:n,code:i.trim()?"invalid_value":"required"}),null):(le(r)>6?e.push({field:n,code:"too_many_decimals"}):t&&!(Number(r)>0)&&e.push({field:n,code:"invalid_value"}),r)}function yt(i,n,e,t){let r=i.trim();return r.length>Ye&&e.push({field:n,code:"text_too_long"}),t&&r===""&&e.push({field:n,code:"required"}),r===""?null:r}function ar(i,n,e){let t=Ze(i.number,n,0,1200,e);return t===null?null:{number:t,unit:i.unit||"months"}}function xt(i,n){let e=[],t={};t.supplier=yt(i.supplier,"supplier",e,!0);let r=yt(i.tariff,"tariff",e,!1);r&&(t.tariff=r),i.start&&(Q(i.start)?t.start=i.start:e.push({field:"start",code:"invalid_value"})),i.components.length===0&&e.push({field:"components",code:"required"});let s=ne(n);t.components=i.components.map((u,h)=>{let g=`components[${h}]`;s.includes(u.kind)||e.push({field:g,code:"invalid_value"});let m={kind:u.kind,basis:u.basis,taxed:u.taxed};if(u.kind==="other_fixed"){let v=yt(u.label,`${g}.label`,e,!1);v&&(m.label=v)}let f=gn(u.text,`${g}.amount`,e);return f!==null&&(u.mode==="gross"&&u.taxed?(m.gross=f,m.includes_tax=!0):m.net=f),m});let o=Ze(i.minimum_term,"minimum_term",0,de,e);o!==null&&(t.minimum_term=o);let a=ar(i.notice_period,"notice_period",e);if(a&&(t.notice_period=a),t.renewal=i.renewal||"indefinite",t.renewal==="indefinite"){let u=ar(i.renewal_notice,"renewal_notice",e);u&&(t.renewal_notice=u)}if(t.renewal==="fixed"){let u=Ze(i.renewal_months,"renewal_months",1,1200,e);u!==null&&(t.renewal_months=u)}i.guarantee_type&&(t.guarantee_type=i.guarantee_type);let c=Ze(i.guarantee_months,"guarantee_months",0,de,e);c!==null&&(t.guarantee_months=c),i.bonuses.length>vn&&e.push({field:"bonuses",code:"invalid_value"}),t.bonuses=i.bonuses.map((u,h)=>{let g=`bonuses[${h}]`,m={label:yt(u.label,`${g}.label`,e,!0),amount:gn(u.amount,`${g}.amount`,e,!0)},f=Ze(u.after_months,`${g}.after_months`,0,de,e);return f===null&&u.after_months.trim()===""&&e.push({field:`${g}.after_months`,code:"required"}),m.after_months=f,m});let d=null;if(i.consumption.trim()!==""){let u=gn(i.consumption,"consumption",e,!0);u!==null&&Number(u)>0&&(d=Number(u))}return{offer:t,consumption:d,problems:e}}function Rs(i){let n=(i??"").split(".").filter(Boolean);n[0]==="offer"&&n.shift();let[e,t]=n;if(!e||e==="offer")return null;let r=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(r){let s=`${r[1]}[${r[2]}]`;return t?r[1]==="components"?["net","gross","includes_tax","amount"].includes(t)?`${s}.amount`:s:`${s}.${t}`:s}return e.replace(/\[\d+\]$/,"")}function pr(i){let n=new Map;for(let e of i){let t=Rs(e.path),r=n.get(t)??[];r.push(e),n.set(t,r)}return n}function lr(i,n){let e=R(i.first_year)??i;return{fixed:b(e.fixed),consumptionCosts:b(e.consumption_costs),total:b(e.total),termTotal:b(i.term_total)??n,guaranteeUntil:w(i.guarantee_until),daysBeyondGuarantee:q(i.days_beyond_guarantee),daysWithoutPrice:q(i.days_without_price)}}function Ts(i){let n=R(i);return n?b(n.average):b(i)}function cr(i){if(i==null)return null;let n=b(i);if(n!==null)return{month:n,last:null};let e=R(i),t=b(e?.month);return e&&t!==null?{month:t,last:w(e.last)??w(e.date)}:null}function Ds(i,n){let e=R(i)??{},t=Array.isArray(e.bonuses)?e.bonuses.reduce((r,s)=>r+(b(R(s)?.amount??s)??0),0):q(e.bonuses);return{month:b(e.month)??n+1,first:w(e.first),last:w(e.last),current:b(R(e.current)?.total??e.current),offer:b(R(e.offer)?.total??e.offer),bonuses:t,cumulative:b(e.cumulative??e.cumulative_saving)}}function dr(i,n,e){let t=i.filter(s=>s.month<=n);if(t.length<n)return null;let r=0;for(let s of t){let o=e(s);if(o===null)return null;r+=o}return r}function hr(i){let n=R(i)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=Array.isArray(n.months)?n.months.map(Ds):[],t=Math.max(12,b(n.term_months)??12),r=R(n.basis)??{},s=R(n.current),o=R(n.offer)??{},a=R(n.switch)??{},c=R(a.special_cancellation),d=s?{...lr(s,dr(e,t,g=>g.current)),contractKey:w(s.contract_key),supplier:w(s.supplier)??"",tariff:w(s.tariff),assumedPrices:s.assumed_prices===!0,assumedDays:q(s.assumed_days)}:null,u={...lr(o,dr(e,t,g=>g.offer)),bonuses:(Array.isArray(o.bonuses)?o.bonuses:[]).map(g=>{let m=R(g)??{};return{label:w(m.label)??"",amount:b(m.amount)??0,expected:w(m.expected)}})},h=R(n.first_year)??{};return{valid:!0,today:w(n.today),currency:w(n.currency)??void 0,unit:w(n.unit),start:w(n.start)??"",firstYear:{first:w(h.first),last:w(h.last)},termMonths:t,horizonMonths:b(n.horizon_months)??Math.max(Ss,t),basis:{source:w(r.source)??"unavailable",consumption:b(r.consumption),basisDays:Ts(r.basis_days),scale:b(r.scale)},current:d,offer:u,savingPerYear:b(n.saving_per_year),bonusesInTerm:q(n.bonuses_in_term),savingOverTerm:b(n.saving_over_term),breakEven:cr(n.break_even),advantageEnds:cr(n.advantage_ends),complete:n.complete!==!1,months:e,switchDates:{currentEnd:w(a.current_end),lastCancelDay:w(a.last_cancel_day),earliestStart:w(a.earliest_start),gapDays:q(a.gap_days),overlapDays:q(a.overlap_days),specialCancellation:c?{key:w(c.key)??"",date:w(c.date)}:null,offerFirstEnd:w(a.offer_first_end),offerFirstCancelBy:w(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:R(n.contract)?n.contract:null}}function mr(i){return i===null?"none":i>=.005?"better":i<=-.005?"worse":"even"}function fr(i){return{current:i.current?.termTotal??null,offer:i.offer.termTotal===null?null:i.offer.termTotal-i.bonusesInTerm}}function gr(i,n){let e=[],t=_t(n);if(i.current||e.push({key:"offer.mark.no_current",level:"info"}),!i.complete){let r=!1;i.current&&i.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:i.current.daysWithoutPrice,level:"warning"}),r=!0),i.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:i.offer.daysWithoutPrice,level:"warning"}),r=!0),t&&(i.basis.source==="fixed_only"||i.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),r=!0),r||e.push({key:"offer.mark.incomplete",level:"warning"})}if(i.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:i.current.assumedDays,level:"info"}),t)for(let[r,s]of[["current",i.current],["offer",i.offer]])!s||s.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${s.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${r}`,count:s.daysBeyondGuarantee,date:s.guaranteeUntil,level:"info"});return e}function br(i,n){let e=Cs.includes(i.basis.source)?i.basis.source:"unavailable";return e==="fixed_only"?_t(n)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function vr(i){let n=i.switchDates,e=[];return i.current?(n.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:n.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),n.currentEnd&&e.push({key:"offer.switch.current_end",date:n.currentEnd})):e.push({key:"offer.switch.no_current"}),n.earliestStart&&e.push({key:"offer.switch.earliest_start",date:n.earliestStart}),e.push({key:"offer.switch.start",date:i.start}),n.gapDays>0&&e.push({key:"offer.switch.gap",count:n.gapDays}),n.overlapDays>0&&e.push({key:"offer.switch.overlap",count:n.overlapDays}),n.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:n.specialCancellation.date}),n.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:n.offerFirstCancelBy}),n.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:n.offerFirstEnd}),!n.offerFirstCancelBy&&!n.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function Ge(i){return Math.round(i*10)/10}function $r(i,n=720,e=240){let o=n-64-12,a=e-12-24,c=i.months,d=c.map(E=>E.cumulative).filter(E=>E!==null),u=Math.max(0,...d),h=Math.min(0,...d),g=Kt(u-h||1),m=Math.max(u>0?g:0,Math.ceil(u/g-1e-9)*g),f=Math.min(h<0?-g:0,Math.floor(h/g+1e-9)*g),v=m-f||g,k=a/v,x=E=>12+(m-E)*k,S=[];for(let E=f;E<=m+g/2;E+=g)S.push({value:Ge(E)||0,y:Ge(x(E))});let I=Math.max(1,c.length),_=o/I,L=E=>Ge(64+E*_+_/2),$=E=>c.findIndex(Y=>Y.month===E),C=i.breakEven?$(i.breakEven.month):-1;return{width:n,height:e,left:64,top:12,plotWidth:o,plotHeight:a,zero:Ge(x(0)),ticks:S,points:c.map((E,Y)=>E.cumulative===null?null:{x:L(Y),y:Ge(x(E.cumulative))}),bonuses:c.flatMap((E,Y)=>E.bonuses>0?[{x:L(Y),month:E.month}]:[]),labels:c.flatMap((E,Y)=>E.month===1||E.month%6===0?[{x:L(Y),month:E.month}]:[]),breakEven:C>=0?{x:L(C),month:c[C].month}:null}}var Ms=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function bn(i){if(Array.isArray(i))return i.map(bn);let n=R(i);return n?Object.fromEntries(Object.entries(n).filter(([e])=>!Ms.includes(e)).map(([e,t])=>[e,bn(t)])):i}function wt(i,n){if(!n)return null;let e=i.contracts.findIndex(t=>t.contract_key===n);return e>=0?e:null}function yr(i,n){let e=wt(i,n);return e!==null&&!i.contracts[e].end}function _r(i){return O(i,-1)}function xr(i,n,e,t){let r=i,s=wt(i,e);return s!==null&&t&&!i.contracts[s].end&&(r=B(i),r.contracts[s].end=t),ce(r,{kind:"contract",index:-1},bn(B(n)))}function wr(i){return be(i,de)}var Is=12;function Er(i,n,e){let t=en(i),r=be(e,Is),s=t.map($=>{let C=i.contracts[$],E=j(C);return{index:$,start:C.start,end:E??Wt(r,C.start)??r,openEnded:!E,supplier:C.supplier??"",tariff:C.tariff??null,outcome:C.outcome??null,guarantee:C.guarantee_until??null}}),o=[];for(let $ of s)o.push($.start,$.end);let a=new Map;i.contracts.forEach(($,C)=>$.contract_key&&a.set($.contract_key,C));let c=new Map;i.contracts.forEach(($,C)=>$.contract_id&&c.set($.contract_id,C));let d=n.filter($=>!!$.date);for(let $ of d)o.push($.date);let u=ki(...o)??e,h=Wt(...o,O(u,30))??O(e,30),g=Math.max(1,ct(u,h)+1),m=$=>kr(ct(u,$)/g*100),f=($,C)=>kr((ct($,C)+1)/g*100,.4),v=s.map($=>({index:$.index,start:$.start,end:$.end,openEnded:$.openEnded,left:m($.start),width:f($.start,$.end),supplier:$.supplier,tariff:$.tariff,outcome:$.outcome})),k=[];for(let $=1;$<s.length;$+=1){let C=s[$-1];if(C.openEnded)continue;let E=O(C.end,1),Y=O(s[$].start,-1);E<=Y&&k.push({first:E,last:Y,left:m(E),width:f(E,Y)})}let x=[];for(let $ of s)$.guarantee&&x.push({kind:"guarantee",date:$.guarantee,left:m($.guarantee),contract:$.index});for(let $ of d){let C=($.contract_id&&c.get($.contract_id))??($.contract_key&&a.get($.contract_key))??null;x.push({kind:$.kind,date:$.date,left:m($.date),contract:typeof C=="number"?C:null,key:$.key,state:$.state})}let S=[],I=Number(u.slice(0,4))+1,_=Number(h.slice(0,4)),L=Math.max(1,Math.ceil((_-I+1)/12));for(let $=I;$<=_;$+=L)S.push({label:String($),left:m(`${$}-01-01`)});return{from:u,to:h,bars:v,gaps:k,marks:x,ticks:S,today:e>=u&&e<=h?m(e):null}}function kr(i,n=0){return Math.min(100,Math.max(n,Math.round(i*100)/100))}var ue=class{constructor(n){this.timer=null;this.sequence=0;this.running=0;this.validate=n.validate,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let t=await this.validate(n);return e===this.sequence&&this.onResult(t),t}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let t=await this.validate(n);e===this.sequence&&this.onResult(t)}catch(t){e===this.sequence&&this.onError(t)}finally{this.running-=1}}};var kn=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],Sr=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),Ps=0,Rr=T`
  .field {
    display: grid;
    gap: 4px;
    align-content: start;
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
    display: grid;
    gap: 8px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 12px;
  }
  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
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
  .table-wrap {
    overflow-x: auto;
  }
  .marks {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .effects {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 4px 12px;
    margin: 0;
    font-size: 14px;
  }
  .effects dt {
    color: var(--secondary-text-color);
  }
  .effects dd {
    margin: 0;
    font-variant-numeric: tabular-nums;
  }
  .outdated {
    opacity: 0.55;
  }
`,xn=class extends D{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=n=>n,this.locale="en"}static{this.styles=[F,Rr,T`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(n){return n===null?"–":M(n,this.view?.currency??this.currency,this.locale)}signed(n){return J(n,this.view?.currency??this.currency,this.locale)}quantity(n,e,t=!1){if(n===null)return"–";let r=ge(Math.abs(n),e,this.locale);return!t||Math.abs(n)<1e-9?n<0?`−${r}`:r:`${n>0?"+":"−"}${r}`}deviation(n,e,t){if(!n||n.amount===null)return"–";let r=e?this.quantity(n.amount,t,!0):this.signed(n.amount);return n.percent===null?r:`${r} (${Ee(n.percent,this.locale)})`}render(){let n=this.view,e=this.t;if(!n)return p;let t=n.unit,r=rr(n,this.category),s=sr(n),o=this.locale,a=()=>{if(n.bill.consumptionUnit==="kWh"){let c=this.quantity(n.bill.consumption,"kWh");return n.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(n.bill.consumptionInUnit,t)}`}return this.quantity(n.bill.consumption,t)};return l`
      ${n.range?l`<p class="hint" style="margin:0">
            ${e(n.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:y(n.range.first,o),last:y(n.range.last,o)})}
            ${n.own.instalments!==null?l` · ${e("billing.compare.instalments",{count:n.own.instalments})}`:p}
          </p>`:p}
      ${s.length?l`<div class="marks">${s.map(c=>l`<span class="badge warning">${e(`billing.mark.${c.key}`,c.values)}</span>`)}</div>`:p}
      <div class="table-wrap">
        <table>
          <caption class="visually-hidden">${e("billing.compare.title")}</caption>
          <thead>
            <tr>
              <th scope="col"><span class="visually-hidden">${e("billing.compare.figure")}</span></th>
              <th scope="col" class="num">${e("billing.compare.bill")}</th>
              <th scope="col" class="num">${e("billing.compare.own")}</th>
              <th scope="col" class="num">${e("billing.compare.deviation")}</th>
            </tr>
          </thead>
          <tbody>
            ${r.map(c=>{let d=c.key==="consumption"?a():c.key==="balance"?this.signed(c.bill):c.key==="costs_at_billed_consumption"?"":this.money(c.bill),u=c.quantity?n.bill.consumptionUnit==="kWh"&&n.own.consumptionKwh!==null?`${this.quantity(c.own,t)} = ${this.quantity(n.own.consumptionKwh,"kWh")}`:this.quantity(c.own,t):c.key==="balance"?this.signed(c.own):this.money(c.own);return l`<tr>
                <th scope="row">${e(`billing.row.${c.key}`)}${c.key==="balance"&&n.bill.balanceDerived?l` <span class="badge">${e("billing.mark.derived_short")}</span>`:p}</th>
                <td class="num">${d}</td>
                <td class="num">${u}</td>
                <td class="num">${c.key==="costs_at_billed_consumption"||c.key==="credits"?"":this.deviation(c.deviation,c.quantity,t)}</td>
              </tr>`})}
          </tbody>
        </table>
      </div>
      <dl class="effects">
        <dt>${e("billing.compare.consumption_effect")}</dt>
        <dd>${this.signed(n.deviation.consumptionEffect)}</dd>
        <dt>${e("billing.compare.price_effect")}</dt>
        <dd>${this.signed(n.deviation.priceEffect)}</dd>
      </dl>
      <p class="hint" style="margin:0">${e("billing.compare.note")}</p>
    `}},wn=class extends D{constructor(){super();this.inputKey="";this.answeredKey="";this.requested=null;this.initialized=!1;this.uid=`b${Ps+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.form=un({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new ue({validate:e=>(this.requested=e,this.pending=!0,st(this.hass,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.answeredKey=this.requested?.key??"",this.error=U(e,this.t,ke("billing.error",kn))}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},form:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[F,Rr,T`
      form {
        display: grid;
        gap: 14px;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 8px;
      }
      section {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 12px;
      }
      h3 {
        margin: 0;
        font-size: 15px;
      }
    `]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=un(this.item,this.decimalSign))}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return Qi(this.item,this.form,this.context)}change(e,t){this.form={...this.form,...e},this.touched.has(t)||(this.touched=new Set([...this.touched,t]));let{bill:r,problems:s}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:r,problems:s},bubbles:!0,composed:!0})),this.schedule(r,s)}schedule(e,t){let{key:r,request:s}=ir(e,t,this.contractId,this.answeredKey);if(this.inputKey=r,s===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:r,bill:s})}onResult(e){this.pending=!1,this.error=null;let t=$t(e),r=this.requested?.key??"";if(this.answeredKey=r,!t.valid){this.compareFindings=tr(t.findings);return}this.compareFindings=new Map,this.result=t,this.resultKey=r}submit(e){e.preventDefault(),this.submitted=!0;let{bill:t,problems:r}=this.build();if(r.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(t=>this.touched.has(t.field)||t.code!=="required")}serverFindings(){let e=nr(this.findings);for(let[t,r]of this.compareFindings)e.set(t,[...e.get(t)??[],...r]);return e}messages(e,t,r){let s=t.filter(a=>a.field===e),o=Cr(r.get(e)??[]);return!s.length&&!o.length?p:l`<ul class="messages" id="${this.uid}-${e}-msg" role="alert">
      ${s.map(a=>l`<li>${this.t(a.code==="direction_required"?"billing.problem.direction_required":`problem.${a.code}`)}</li>`)}
      ${o.map(a=>l`<li>${a.message||a.code}</li>`)}
    </ul>`}invalid(e,t,r){return t.some(s=>s.field===e)||(r.get(e)?.length??0)>0}input(e,t,r,s,o={}){let a=this.t,c=`${this.uid}-${e}`,d=this.invalid(e,r,s),u=Sr.has(e)?l`<span class="hint" id="${c}-help">${a(`billing.help.${e}`)}</span>`:p,h=[d?`${c}-msg`:"",Sr.has(e)?`${c}-help`:""].filter(Boolean).join(" ");return l`<div class="field">
      <label for=${c}>${o.label??a(`billing.field.${e}`)}${o.required?" *":""}</label>
      <input
        id=${c}
        type=${t==="date"?"date":"text"}
        inputmode=${t==="decimal"?"decimal":p}
        min=${t==="date"?o.min??"2000-01-01":p}
        max=${t==="date"?o.max??"2099-12-31":p}
        maxlength=${e==="source_ref"?"200":p}
        ?required=${o.required}
        aria-required=${o.required?"true":"false"}
        aria-invalid=${d?"true":"false"}
        aria-describedby=${h||p}
        .value=${String(this.form[e]??"")}
        @input=${g=>this.change({[e]:g.target.value},e)}
      />
      ${u} ${this.messages(e,r,s)}
    </div>`}render(){let e=this.t,t=this.problems(),r=this.serverFindings(),s=this.context.category,o=s==="electricity_feed_in",a=O(this.today??oe(),-1),c=Cr(r.get(null)??[]),d=dn(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,h=`${this.uid}-balance`,g=`${this.uid}-direction`,m=this.invalid("balance",t,r);return l`<form @submit=${this.submit} novalidate>
      ${c.length?l`<ul class="messages" role="alert">${c.map(f=>l`<li>${f.message||f.code}</li>`)}</ul>`:p}
      <p class="hint" style="margin:0">${e("billing.form.intro")}</p>
      <div class="grid">
        ${this.input("period_end","date",t,r,{required:!0,max:a})}
        ${this.input("issued","date",t,r)}
        ${this.input("billed_from","date",t,r,{max:a})}
        ${this.input("billed_to","date",t,r,{max:a})}
      </div>
      ${vt(s)?l`<div class="grid">
            ${this.input("consumption","decimal",t,r,{label:u?e("billing.field.consumption_in",{unit:u}):e("billing.field.consumption")})}
            ${d?l`<div class="field">
                  <label for="${this.uid}-unit">${e("billing.field.consumption_unit")}</label>
                  <select
                    id="${this.uid}-unit"
                    aria-describedby="${this.uid}-unit-help"
                    @change=${f=>this.change({consumption_unit:f.target.value==="kWh"?"kWh":"m3"},"consumption")}
                  >
                    <option value="m3" ?selected=${this.form.consumption_unit!=="kWh"}>m³</option>
                    <option value="kWh" ?selected=${this.form.consumption_unit==="kWh"}>kWh</option>
                  </select>
                  <span class="hint" id="${this.uid}-unit-help">${e("billing.help.consumption_unit")}</span>
                </div>`:p}
          </div>`:p}
      <div class="grid">
        ${this.input("total","decimal",t,r,{required:!0,label:e(o?"billing.field.total_feed_in":"billing.field.total")})}
        ${this.input("credits","decimal",t,r)}
        ${this.input("advances","decimal",t,r,{label:e(o?"billing.field.advances_feed_in":"billing.field.advances")})}
      </div>
      <fieldset aria-describedby="${this.uid}-balance-help${m?` ${this.uid}-balance-msg`:""}">
        <legend>${e("billing.field.balance")}</legend>
        <div class="row">
          <div class="field">
            <label for=${h}>${e("billing.field.balance_amount")}</label>
            <input
              id=${h}
              inputmode="decimal"
              aria-invalid=${m?"true":"false"}
              .value=${this.form.balance}
              @input=${f=>this.change({balance:f.target.value},"balance")}
            />
          </div>
          <div class="field">
            <label for=${g}>${e("billing.field.direction")}</label>
            <select
              id=${g}
              aria-invalid=${t.some(f=>f.code==="direction_required")?"true":"false"}
              @change=${f=>this.change({direction:f.target.value},"balance")}
            >
              <option value="" ?selected=${this.form.direction===""}>${e("option.not_set")}</option>
              <option value="refund" ?selected=${this.form.direction==="refund"}>${e(`billing.direction.${Ie("refund",s)}`)}</option>
              <option value="back_payment" ?selected=${this.form.direction==="back_payment"}>
                ${e(`billing.direction.${Ie("back_payment",s)}`)}
              </option>
            </select>
          </div>
        </div>
        <span class="hint" id="${this.uid}-balance-help">${e(o?"billing.help.balance_feed_in":"billing.help.balance")}</span>
        ${this.messages("balance",t,r)}
      </fieldset>
      <div class="grid">
        ${this.input("new_advance","decimal",t,r)}
        ${this.input("new_advance_from","date",t,r)}
      </div>
      ${this.input("source_ref","text",t,r,{label:e("field.source_ref")})}
      <span class="hint" style="margin-top:-10px">${e("help.source_ref")}</span>
      ${this.renderComparison()}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${e("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||e("action.apply")}</button>
      </div>
    </form>`}renderComparison(){let e=this.t,t="";return this.contractId?this.pending?t=e("billing.status.comparing"):this.result&&this.resultKey!==this.inputKey?t=e("billing.status.outdated"):!this.result&&!this.error&&(t=e("billing.status.waiting")):t=e("billing.status.contract_unsaved"),l`<section aria-labelledby="${this.uid}-cmp">
      <h3 id="${this.uid}-cmp">${e("billing.compare.title")}</h3>
      <p class="hint" role="status" aria-live="polite" style="margin:0">${t}</p>
      ${this.error?l`<p class="error-text" role="alert" style="margin:0">${this.error}</p>`:p}
      ${this.result?l`<household-contracts-bill-comparison
            class=${this.resultKey!==this.inputKey?"outdated":""}
            .view=${this.result}
            .category=${this.context.category}
            .t=${e}
            .locale=${this.locale}
            .currency=${this.currency}
          ></household-contracts-bill-comparison>`:p}
    </section>`}};function Cr(i){let n=new Set;return i.filter(e=>{let t=`${e.code}|${e.message??""}`;return n.has(t)?!1:(n.add(t),!0)})}A("household-contracts-bill-comparison",xn);A("household-contracts-bill-form",wn);var As=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),Fs=0,En=class extends D{constructor(){super();this.uid=`f${Fs+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[F,T`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=Ki(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(t=>{let r=e===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:r,text:this.local(ut(t,r,e)),edited:!1}})}}local(e){return e.replace(".",this.context.decimalSign)}rate(e){return Te(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:t}=zi(this.kind,this.item,this.values);if(this.kind==="price_period"){let r=this.rate(this.values),s=[];this.rows.forEach((o,a)=>{if(!o.edited){s.push(this.candidate(o,r));return}let c={...o.original,kind:o.kind,basis:o.basis,taxed:o.taxed,label:o.kind==="other_fixed"&&o.label.trim()?o.label.trim():null},d=z(o.text);if(d===null){t.push({field:`components[${a}].amount`,code:o.text.trim()?"invalid_value":"required"}),s.push(c);return}le(d)>6&&t.push({field:`components[${a}].amount`,code:"too_many_decimals"}),s.push(this.candidate(o,r)??c)}),e.components=s}return{item:e,problems:t}}candidate(e,t){let r={...e.original,kind:e.kind,basis:e.basis,taxed:e.taxed,label:e.kind==="other_fixed"&&e.label.trim()?e.label.trim():null};return e.edited?Ui(r,e.mode,e.text,t):r}changed(){let{item:e,problems:t}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:t},bubbles:!0,composed:!0}))}setValue(e,t){this.values={...this.values,[e]:t},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:t,problems:r}=this.build();if(r.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${ht[this.kind].map(t=>t.visible&&!t.visible(this.values)?p:this.renderField(t,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,t){return{server:this.findings.get(e)??[],own:t.filter(r=>r.field===e)}}renderMessages(e,t,r){return e.length===0&&t.length===0?p:l`<ul class="messages" id=${r??p} role="alert">
      ${t.map(s=>l`<li>${this.t(`problem.${s.code}`)}</li>`)}
      ${e.map(s=>l`<li>${s.message||s.code}</li>`)}
    </ul>`}renderField(e,t){let r=this.t,s=this.fieldId(e.name),o=r(`field.${e.label??e.name}`)+(e.required?" *":""),{server:a,own:c}=this.messagesFor(e.name,t),d=a.length>0||c.length>0?"true":"false",u=d==="true"?`${s}-msg`:p,h=this.values[e.name],g=As.has(e.name)?l`<span class="hint">${r(`help.${e.name}`)}</span>`:p,m=this.renderMessages(a,c,`${s}-msg`);switch(e.type){case"components":return this.renderComponents(t);case"boolean":return l`<div class="field">
          <label class="check"
            ><input
              type="checkbox"
              id=${s}
              .checked=${h===!0}
              aria-invalid=${d}
              aria-describedby=${u}
              @change=${f=>this.setValue(e.name,f.target.checked)}
            />${r(`field.${e.name}`)}</label
          >
          ${e.name==="in_arrears"?l`<span class="hint">${r("help.in_arrears")}</span>`:p} ${m}
        </div>`;case"select":case"tristate":{let f=this.optionsFor(e);return l`<div class="field">
          <label for=${s}>${o}</label>
          <select
            id=${s}
            aria-invalid=${d}
            aria-describedby=${u}
            @change=${v=>this.setValue(e.name,v.target.value)}
          >
            ${f.map(([v,k])=>l`<option value=${v} ?selected=${String(h??"")===v}>${k}</option>`)}
          </select>
          ${g} ${m}
        </div>`}case"duration":{let f=h??{number:"",unit:"months"};return l`<fieldset aria-describedby=${u}>
          <legend>${o}</legend>
          <div class="row">
            <input
              type="number"
              min="0"
              step="1"
              inputmode="numeric"
              aria-label=${r("field.duration_number")}
              aria-invalid=${d}
              .value=${f.number??""}
              @input=${v=>this.setValue(e.name,{...f,number:v.target.value})}
            />
            <select
              aria-label=${r("field.duration_unit")}
              @change=${v=>this.setValue(e.name,{...f,unit:v.target.value})}
            >
              ${pt.map(v=>l`<option value=${v} ?selected=${f.unit===v}>${r(`unit.${v}`)}</option>`)}
            </select>
          </div>
          ${g} ${m}
        </fieldset>`}case"lead_days":{let f=h??{};return l`<fieldset aria-describedby=${u}>
          <legend>${r("field.lead_days")}</legend>
          <span class="hint">${r("help.lead_days")}</span>
          <div class="lead">
            ${Je.map(v=>{let k=this.fieldId(`lead_${v}`);return l`<div class="field">
                <label for=${k}>${r(`deadline_kind.${v}`)}</label>
                <input
                  id=${k}
                  type="number"
                  min="0"
                  max="3650"
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${d}
                  .value=${f[v]??""}
                  @input=${x=>this.setValue(e.name,{...f,[v]:x.target.value})}
                />
              </div>`})}
          </div>
          ${m}
        </fieldset>`}default:{let f=e.type==="date"?"date":e.type==="integer"?"number":"text";return l`<div class="field">
          <label for=${s}>${o}</label>
          <input
            id=${s}
            type=${f}
            min=${e.type==="date"?"2000-01-01":e.type==="integer"&&e.min!==void 0?e.min:p}
            max=${e.type==="date"?"2099-12-31":e.type==="integer"&&e.max!==void 0?e.max:p}
            step=${e.type==="integer"?"1":p}
            maxlength=${e.type==="text"&&e.max?e.max:p}
            inputmode=${e.type==="decimal"?"decimal":e.type==="integer"?"numeric":p}
            ?required=${e.required}
            aria-required=${e.required?"true":"false"}
            aria-invalid=${d}
            aria-describedby=${u}
            .value=${String(h??"")}
            @input=${v=>this.setValue(e.name,v.target.value)}
          />
          ${g} ${m}
        </div>`}}}optionsFor(e){let t=this.t;if(e.type==="tristate")return[["",t("option.default")],["yes",t("option.yes")],["no",t("option.no")]];if(e.name==="period_id"){let s=this.context.periods??[];return[["",t("option.none")],...s.filter(o=>o.period_id).map(o=>[o.period_id,t("notice.period_option",{from:o.valid_from})])]}let r=(e.options??[]).map(s=>[String(s),t(`option.${e.name}.${s}`)]);if(e.empty){let s=e.name==="special_preset"?"option.category_default":"option.not_set";r.unshift(["",t(s)])}return r}setRow(e,t){let r=this.rows.slice();r[e]={...r[e],...t},this.rows=r,this.changed()}switchMode(e,t){let r=this.rows[e];if(r.mode===t)return;let s=this.rate(this.values),o=this.candidate(r,s),a=o?this.local(ut(o,t,s)):r.text;this.setRow(e,{mode:t,text:a})}addComponent(){let t=ne(this.context.category)[0];this.rows=[...this.rows,{original:{kind:t,basis:X(t)[0],taxed:!0},kind:t,basis:X(t)[0],taxed:!0,label:"",mode:"gross",text:"",edited:!0}],this.changed()}removeComponent(e){this.rows=this.rows.filter((t,r)=>r!==e),this.changed()}renderComponents(e){let t=this.t,r=this.rate(this.values),{server:s,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${t("field.components")}</legend>
      ${r===null?l`<p class="hint">${t("price.no_tax_rate")}</p>`:l`<p class="hint">${t("price.tax_rate",{rate:V(r,this.context.locale)})}</p>`}
      ${this.rows.map((a,c)=>{let d=`components[${c}]`,u=`${d}.amount`,h=this.messagesFor(u,e),g=["kind","basis","label","taxed"].flatMap(_=>this.findings.get(`${d}.${_}`)??[]),m=this.findings.get(d)??[],f=this.candidate(a,r),v=f?ye(f,r):{net:null,gross:null},k=a.mode==="gross"?v.net:v.gross,x=a.mode==="gross"?t("price.net"):t("price.gross"),S={kind:this.fieldId(`${d}-kind`),basis:this.fieldId(`${d}-basis`),label:this.fieldId(`${d}-label`),amount:this.fieldId(`${d}-amount`),mode:this.fieldId(`${d}-mode`)},I=h.server.length+h.own.length>0?"true":"false";return l`<div class="component" role="group" aria-label=${t("price.component_n",{n:c+1})}>
          <div class="component-grid">
            <div class="field">
              <label for=${S.kind}>${t("field.kind")}</label>
              <select
                id=${S.kind}
                @change=${_=>{let L=_.target.value,$=X(L);this.setRow(c,{kind:L,basis:$.includes(a.basis)?a.basis:$[0]})}}
              >
                ${ne(this.context.category).concat(ne(this.context.category).includes(a.kind)?[]:[a.kind]).map(_=>l`<option value=${_} ?selected=${a.kind===_}>${t(`option.component_kind.${_}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for=${S.basis}>${t("field.basis")}</label>
              <select id=${S.basis} @change=${_=>this.setRow(c,{basis:_.target.value})}>
                ${X(a.kind).concat(X(a.kind).includes(a.basis)?[]:[a.basis]).map(_=>l`<option value=${_} ?selected=${a.basis===_}>${t(`option.basis.${_}`)}</option>`)}
              </select>
            </div>
            ${a.kind==="other_fixed"?l`<div class="field">
                  <label for=${S.label}>${t("field.component_label")}</label>
                  <input
                    id=${S.label}
                    maxlength="100"
                    .value=${a.label}
                    @input=${_=>this.setRow(c,{label:_.target.value})}
                  />
                </div>`:p}
            <label class="check"
              ><input
                type="checkbox"
                .checked=${a.taxed}
                @change=${_=>this.setRow(c,{taxed:_.target.checked})}
              />${t("field.taxed")}</label
            >
          </div>
          <div class="component-grid">
            <div class="field">
              <label for=${S.mode}>${t("field.entry_mode")}</label>
              <select
                id=${S.mode}
                ?disabled=${!a.taxed}
                @change=${_=>this.switchMode(c,_.target.value)}
              >
                <option value="gross" ?selected=${a.mode==="gross"}>${t("price.includes_tax")}</option>
                <option value="net" ?selected=${a.mode==="net"}>${t("price.excludes_tax")}</option>
              </select>
            </div>
            <div class="field">
              <label for=${S.amount}>${t("field.amount")} *</label>
              <input
                id=${S.amount}
                inputmode="decimal"
                aria-invalid=${I}
                aria-describedby=${I==="true"?`${S.amount}-msg`:`${S.amount}-other`}
                .value=${a.text}
                @input=${_=>this.setRow(c,{text:_.target.value,edited:!0})}
              />
            </div>
            <div class="field">
              <span class="hint" id="${S.amount}-other" aria-live="polite"
                >${a.taxed?l`${x}: ${k===null?"–":V(ve(k),this.context.locale)}`:t("price.untaxed")}</span
              >
              <button type="button" class="small danger" @click=${()=>this.removeComponent(c)}>
                ${t("action.remove_component")}
              </button>
            </div>
          </div>
          ${this.renderMessages([...m,...g,...h.server],h.own,`${S.amount}-msg`)}
        </div>`})}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(s,o)}
    </fieldset>`}};A("household-contracts-item-form",En);var Bs=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],Ls=0,Sn=class extends D{constructor(){super();this.inputKey="";this.answeredKey="";this.uid=`o${Ls+=1}`;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=_n("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new ue({validate:e=>(this.requested=e,this.pending=!0,ei(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=U(e,this.t,ke("offer.error",Bs))}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=_n(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[F,T`
      :host {
        display: grid;
        gap: 16px;
      }
      .section {
        display: grid;
        gap: 12px;
      }
      .section-head {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        justify-content: space-between;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 12px;
        align-items: start;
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
        display: grid;
        gap: 10px;
        min-width: 0;
      }
      .pair {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
        align-items: start;
        border-top: 1px solid var(--divider-color);
        padding-top: 10px;
      }
      .row:first-of-type {
        border-top: 0;
        padding-top: 0;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
        color: var(--primary-text-color);
        font-size: 14px;
        min-height: 36px;
      }
      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .messages {
        margin: 0;
        padding: 0;
        list-style: none;
        color: var(--error-color);
        font-size: 13px;
      }
      .outdated {
        opacity: 0.55;
      }
      .table-wrap {
        overflow-x: auto;
      }
      .marks {
        margin: 0;
        padding: 0;
        list-style: none;
        display: grid;
        gap: 4px;
      }
      .marks li {
        border-inline-start: 3px solid var(--info-color, var(--primary-color));
        padding: 2px 8px;
      }
      .marks li.warning {
        border-inline-start-color: var(--warning-color);
      }
      .terms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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
      .saving {
        font-size: 20px;
        font-weight: 500;
      }
      .better {
        color: var(--success-color);
      }
      .worse {
        color: var(--error-color);
      }
      .note {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin: 0;
      }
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
      }
      .chart .axis {
        stroke: var(--secondary-text-color);
      }
      .chart .line {
        fill: none;
        stroke: var(--primary-color);
        stroke-width: 2;
      }
      .chart .bonus {
        stroke: var(--accent-color, #ff9800);
        stroke-dasharray: 3 3;
      }
      .chart .bonus-dot {
        fill: var(--accent-color, #ff9800);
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
    `]}todayDate(){return this.today??oe()}change(e,t){this.form={...this.form,...e},this.touched.has(t)||(this.touched=new Set([...this.touched,t])),this.schedule()}schedule(){let{offer:e,consumption:t,problems:r}=xt(this.form,this.category),s=JSON.stringify([e,t]);if(this.inputKey=s,r.length>0){this.comparer.cancel(),this.pending=!1;return}if(s===this.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:s,offer:e,consumption:t})}onResult(e){this.pending=!1,this.error=null;let t=hr(e),r=this.requested?.key??"";if(this.answeredKey=r,!t.valid){this.findings=pr(t.findings);return}this.findings=new Map,this.result=t,this.resultKey=r}setComponent(e,t){let r=this.form.components.slice();r[e]={...r[e],...t},this.change({components:r},`components[${e}].amount`)}setBonus(e,t,r){let s=this.form.bonuses.slice();s[e]={...s[e],...t},this.change({bonuses:s},`bonuses[${e}].${r}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||O(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let t={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:t,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return xt(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}messages(e,t){let r=t.filter(o=>o.field===e),s=this.findings.get(e)??[];return!r.length&&!s.length?p:l`<ul class="messages" id="${this.uid}-${e}-msg" role="alert">
      ${r.map(o=>l`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${s.map(o=>l`<li>${o.message||o.code}</li>`)}
    </ul>`}invalid(e,t){return t.some(r=>r.field===e)||(this.findings.get(e)?.length??0)>0}input(e,t,r,s,o,a={}){let c=`${this.uid}-${e}`,d=this.invalid(e,o);return l`<div class="field">
      <label for=${c}>${t}${a.required?" *":""}</label>
      <input
        id=${c}
        type=${a.type??"text"}
        min=${a.min??p}
        max=${a.max??p}
        step=${a.numeric?"1":p}
        maxlength=${a.type===void 0&&!a.decimal&&!a.numeric?"100":p}
        inputmode=${a.decimal?"decimal":a.numeric?"numeric":p}
        aria-required=${a.required?"true":"false"}
        aria-invalid=${d?"true":"false"}
        aria-describedby=${d?`${c}-msg`:p}
        .value=${r}
        @input=${u=>s(u.target.value)}
      />
      ${a.help?l`<span class="hint">${a.help}</span>`:p} ${this.messages(e,o)}
    </div>`}durationField(e,t){let r=this.t,s=this.form[e],o=this.invalid(e,t);return l`<fieldset>
      <legend>${r(`field.${e}`)}</legend>
      <div class="pair">
        <input
          type="number"
          min="0"
          step="1"
          inputmode="numeric"
          aria-label=${r("field.duration_number")}
          aria-invalid=${o?"true":"false"}
          .value=${s.number}
          @input=${a=>this.change({[e]:{...s,number:a.target.value}},e)}
        />
        <select
          aria-label=${r("field.duration_unit")}
          @change=${a=>this.change({[e]:{...s,unit:a.target.value}},e)}
        >
          ${pt.map(a=>l`<option value=${a} ?selected=${s.unit===a}>${r(`unit.${a}`)}</option>`)}
        </select>
      </div>
      ${this.messages(e,t)}
    </fieldset>`}renderForm(e){let t=this.t,r=this.form,s=this.todayDate(),o=_t(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <div class="grid">
        ${this.input("supplier",t("field.supplier"),r.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",t("field.tariff"),r.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",t("field.start"),r.start,d=>this.change({start:d},"start"),e,{type:"date",min:O(s,1),max:wr(s),help:a?t("offer.help.start",{date:y(a,this.locale)}):t("offer.help.start_unknown")})}
        ${o?this.input("consumption",t("offer.field.consumption",{unit:this.unit??""}),r.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:t(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):p}
      </div>
      ${this.renderComponents(e)}
      <div class="grid">
        ${this.input("minimum_term",t("offer.field.minimum_term"),r.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(de),numeric:!0,help:t("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${t("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${sn.map(d=>l`<option value=${d} ?selected=${r.renewal===d}>${t(`option.renewal.${d}`)}</option>`)}
          </select>
          ${this.messages("renewal",e)}
        </div>
        ${this.durationField("notice_period",e)}
        ${r.renewal==="indefinite"?this.durationField("renewal_notice",e):p}
        ${r.renewal==="fixed"?this.input("renewal_months",t("field.renewal_months"),r.renewal_months,d=>this.change({renewal_months:d},"renewal_months"),e,{type:"number",min:"1",numeric:!0}):p}
        <div class="field">
          <label for="${this.uid}-gt">${t("field.guarantee_type")}</label>
          <select id="${this.uid}-gt" @change=${d=>this.change({guarantee_type:d.target.value},"guarantee_type")}>
            <option value="" ?selected=${r.guarantee_type===""}>${t("option.not_set")}</option>
            ${on.map(d=>l`<option value=${d} ?selected=${r.guarantee_type===d}>${t(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",t("offer.field.guarantee_months"),r.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(de),numeric:!0})}
      </div>
      ${this.renderBonuses(e)}
    </form>`}renderComponents(e){let t=this.t,r=this.rateDay(),s=Te(this.taxPeriods,r),o=ne(this.category);return l`<fieldset>
      <legend>${t("field.components")} *</legend>
      <span class="hint"
        >${s===null?t("offer.help.no_tax_rate",{date:y(r,this.locale)}):t("offer.help.tax_rate",{date:y(r,this.locale),rate:V(s,this.locale)})}</span
      >
      ${this.form.components.map((a,c)=>{let d=`components[${c}]`,u=`${this.uid}-c${c}`,h=`${d}.amount`,g=z(a.text),m=g===null?null:a.mode==="gross"&&a.taxed?{kind:a.kind,basis:a.basis,taxed:!0,gross:g,includes_tax:!0}:{kind:a.kind,basis:a.basis,taxed:a.taxed,net:g},f=m?ye(m,s):{net:null,gross:null},v=a.mode==="gross"?f.net:f.gross,k=this.invalid(h,e);return l`<div class="row" role="group" aria-label=${t("price.component_n",{n:c+1})}>
          <div class="field">
            <label for="${u}-kind">${t("field.kind")}</label>
            <select
              id="${u}-kind"
              @change=${x=>{let S=x.target.value,I=X(S);this.setComponent(c,{kind:S,basis:I.includes(a.basis)?a.basis:I[0]})}}
            >
              ${o.map(x=>l`<option value=${x} ?selected=${a.kind===x}>${t(`option.component_kind.${x}`)}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="${u}-basis">${t("field.basis")}</label>
            <select id="${u}-basis" @change=${x=>this.setComponent(c,{basis:x.target.value})}>
              ${X(a.kind).map(x=>l`<option value=${x} ?selected=${a.basis===x}>${t(`option.basis.${x}`)}</option>`)}
            </select>
          </div>
          ${a.kind==="other_fixed"?l`<div class="field">
                <label for="${u}-label">${t("field.component_label")}</label>
                <input id="${u}-label" maxlength="100" .value=${a.label} @input=${x=>this.setComponent(c,{label:x.target.value})} />
              </div>`:p}
          <div class="field">
            <label for="${u}-mode">${t("field.entry_mode")}</label>
            <select
              id="${u}-mode"
              ?disabled=${!a.taxed}
              @change=${x=>{let S=x.target.value,I=v===null?a.text:ve(v).replace(".",this.decimalSign());this.setComponent(c,{mode:S,text:I})}}
            >
              <option value="gross" ?selected=${a.mode==="gross"}>${t("price.includes_tax")}</option>
              <option value="net" ?selected=${a.mode==="net"}>${t("price.excludes_tax")}</option>
            </select>
          </div>
          <div class="field">
            <label for="${u}-amount">${t("field.amount")} *</label>
            <input
              id="${u}-amount"
              inputmode="decimal"
              aria-required="true"
              aria-invalid=${k?"true":"false"}
              aria-describedby=${k?`${this.uid}-${h}-msg`:`${u}-other`}
              .value=${a.text}
              @input=${x=>this.setComponent(c,{text:x.target.value})}
            />
            <span class="hint" id="${u}-other"
              >${a.taxed?l`${a.mode==="gross"?t("price.net"):t("price.gross")}:
                  ${v===null?"–":V(ve(v),this.locale)}`:t("price.untaxed")}</span
            >
          </div>
          <div class="field">
            <label class="check"
              ><input
                type="checkbox"
                .checked=${a.taxed}
                @change=${x=>this.setComponent(c,{taxed:x.target.checked})}
              />${t("field.taxed")}</label
            >
            <button type="button" class="small danger" @click=${()=>this.change({components:this.form.components.filter((x,S)=>S!==c)},"components")}>
              ${t("action.remove_component")}
            </button>
          </div>
          ${this.messages(d,e)} ${this.messages(`${d}.label`,e)} ${this.messages(h,e)}
        </div>`})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,yn(o[0])]},"components")}>
          ${t("action.add_component")}
        </button>
      </div>
      ${this.messages("components",e)}
    </fieldset>`}renderBonuses(e){let t=this.t,r=this.form.bonuses;return l`<fieldset>
      <legend>${t("section.bonuses")}</legend>
      <span class="hint">${t("offer.help.bonuses")}</span>
      ${r.map((s,o)=>{let a=`bonuses[${o}]`;return l`<div class="row" role="group" aria-label=${t("offer.bonus_n",{n:o+1})}>
          ${this.input(`${a}.label`,t("field.label"),s.label,c=>this.setBonus(o,{label:c},"label"),e,{required:!0})}
          ${this.input(`${a}.amount`,t("field.amount"),s.amount,c=>this.setBonus(o,{amount:c},"amount"),e,{required:!0,decimal:!0})}
          ${this.input(`${a}.after_months`,t("offer.field.after_months"),s.after_months,c=>this.setBonus(o,{after_months:c},"after_months"),e,{type:"number",min:"0",max:String(de),numeric:!0,required:!0})}
          <div class="field">
            <button type="button" class="small danger" @click=${()=>this.change({bonuses:r.filter((c,d)=>d!==o)},"bonuses")}>
              ${t("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(a,e)}
        </div>`})}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${r.length>=vn}
          @click=${()=>this.change({bonuses:[...r,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${t("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </fieldset>`}decimalSign(){return new Intl.NumberFormat(this.locale).formatToParts(1.5).find(e=>e.type==="decimal")?.value??"."}status(e){let t=this.t;return this.pending?t("offer.status.computing"):xt(this.form,this.category).problems.length>0?e.length>0?t("offer.status.findings"):t("offer.status.incomplete_form"):this.findings.size>0?t("offer.status.findings"):this.result&&this.resultKey!==this.inputKey?t("offer.status.outdated"):""}money(e){return M(e,this.result?.currency??this.currency,this.locale)}monthRef(e,t){let r=this.t;return e?e.last?r("offer.result.month_ref",{month:e.month,date:y(e.last,this.locale)}):r("offer.result.month_only",{month:e.month}):r("offer.result.none_within",{count:t})}renderResult(e){let t=this.t,r=this.locale,s=gr(e,this.category),o=fr(e),a=e.current,c=m=>l`<td class="num">${this.money(m)}</td>`,d=(m,f,v,k=!1)=>l`<tr>
        <th scope="row">${k?l`<strong>${t(m)}</strong>`:t(m)}</th>
        ${a?c(f):l`<td class="num">–</td>`} ${c(v)}
      </tr>`,u=m=>mr(m),h=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],g=e.currency??this.currency;return l`<div class="section ${this.resultKey!==this.inputKey?"outdated":""}">
      ${s.length?l`<ul class="marks">
            ${s.map(m=>l`<li class=${m.level}>${t(m.key,{count:m.count??0,date:m.date?y(m.date,r):"–"})}</li>`)}
          </ul>`:p}
      ${a?l`<dl class="terms">
            ${h.map(([m,f,v])=>{let k=u(f);return l`<div>
                <dt>${t(m,v)}</dt>
                <dd class="saving ${k}">${J(f,g,r)}</dd>
                <dd class="hint">${k==="none"?"–":t(`offer.result.${k}`)}</dd>
              </div>`})}
            <div>
              <dt>${t("offer.result.break_even")}</dt>
              <dd>${this.monthRef(e.breakEven,e.horizonMonths)}</dd>
            </div>
            <div>
              <dt>${t("offer.result.advantage_ends")}</dt>
              <dd>${this.monthRef(e.advantageEnds,e.horizonMonths)}</dd>
            </div>
          </dl>`:p}
      <div class="table-wrap">
        <table>
          <caption class="hint" style="text-align:start;padding-bottom:4px">
            ${t("offer.result.first_year",{first:y(e.firstYear.first,r),last:y(e.firstYear.last,r)})}
            · ${t("offer.result.term",{count:e.termMonths})}
          </caption>
          <thead>
            <tr>
              <th scope="col"><span class="visually-hidden">${t("offer.column.item")}</span></th>
              <th scope="col" class="num">
                ${t("offer.column.current")}${a?l`<br /><span class="hint">${Tr(a.supplier,a.tariff)}</span>`:p}
              </th>
              <th scope="col" class="num">${t("offer.column.offer")}<br /><span class="hint">${Tr(this.form.supplier.trim(),this.form.tariff.trim()||null)}</span></th>
            </tr>
          </thead>
          <tbody>
            ${d("offer.row.fixed",a?.fixed??null,e.offer.fixed)}
            ${d("offer.row.consumption_costs",a?.consumptionCosts??null,e.offer.consumptionCosts)}
            ${d("offer.row.total",a?.total??null,e.offer.total,!0)}
            <tr>
              <th scope="row">${t("offer.row.bonuses")}</th>
              <td class="num">–</td>
              <td class="num">${this.money(e.bonusesInTerm)}</td>
            </tr>
            ${d("offer.row.term_costs",o.current,o.offer,!0)}
          </tbody>
        </table>
      </div>
      <p>
        <strong>${t("offer.basis.label")}:</strong>
        ${t(br(e,this.category),{count:e.basis.basisDays??0,consumption:ge(e.basis.consumption,e.unit??this.unit,r)})}
      </p>
      ${this.renderSwitch(e)} ${this.renderChart(e)}
      <p class="note">${t("offer.note")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||this.resultKey!==this.inputKey} @click=${this.take}>${t("offer.action.take")}</button>
        <span class="hint">${t("offer.help.take")}</span>
      </div>
    </div>`}renderSwitch(e){let t=this.t,r=vr(e),s=r.filter(a=>a.date===void 0&&a.count===void 0),o=r.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
      <h3>${t("offer.switch.title")}</h3>
      <dl class="terms">
        ${o.map(a=>l`<div>
            <dt>${t(a.key)}</dt>
            <dd>${a.count!==void 0?t("offer.switch.days",{count:a.count}):y(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${s.map(a=>l`<p style="margin:0">${t(a.key)}</p>`)}
      <p class="note">${t("offer.switch.note")}</p>
    </div>`}renderChart(e){if(!e.current||e.months.length===0)return p;let t=this.t,r=$r(e),s=e.currency??this.currency,o=d=>M(d,s,this.locale,0).replace(/[.,]00(?=\D*$)/,""),a=r.left+r.plotWidth,c=r.top+r.plotHeight;return l`<figure class="chart">
      <figcaption><h3>${t("offer.chart.title")}</h3></figcaption>
      <svg viewBox="0 0 ${r.width} ${r.height}" aria-hidden="true" focusable="false">
        ${r.ticks.map(d=>N`<line class=${d.value===0?"axis":"grid"} x1=${r.left} x2=${a} y1=${d.y} y2=${d.y}></line>
            <text x=${r.left-6} y=${d.y+4} text-anchor="end">${o(d.value)}</text>`)}
        ${r.bonuses.map(d=>N`<line class="bonus" x1=${d.x} x2=${d.x} y1=${r.top} y2=${c}></line>`)}
        <path class="line" d=${at(r.points)}></path>
        ${r.bonuses.map(d=>{let u=r.points[e.months.findIndex(h=>h.month===d.month)];return u?N`<circle class="bonus-dot" cx=${u.x} cy=${u.y} r="3.5"></circle>`:p})}
        ${r.labels.map(d=>N`<text x=${d.x} y=${r.height-6} text-anchor="middle">${d.month}</text>`)}
      </svg>
      <ul class="legend">
        <li>
          <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6H17" style="stroke:var(--primary-color);stroke-width:2;fill:none"></path></svg>${t("offer.chart.line")}
        </li>
        ${r.bonuses.length?l`<li>
              <svg viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="3.5" style="fill:var(--accent-color, #ff9800)"></circle></svg>${t("offer.chart.bonus")}
            </li>`:p}
        <li>${t("offer.chart.axis")}</li>
      </ul>
      <div class="visually-hidden">
        <table>
        <caption>${t("offer.chart.values")}</caption>
        <thead>
          <tr>
            <th scope="col">${t("offer.chart.month")}</th>
            <th scope="col">${t("offer.column.current")}</th>
            <th scope="col">${t("offer.column.offer")}</th>
            <th scope="col">${t("section.bonuses")}</th>
            <th scope="col">${t("offer.chart.cumulative")}</th>
          </tr>
        </thead>
        <tbody>
          ${e.months.map(d=>l`<tr>
              <th scope="row">${d.last?t("offer.result.month_ref",{month:d.month,date:y(d.last,this.locale)}):d.month}</th>
              <td>${this.money(d.current)}</td>
              <td>${this.money(d.offer)}</td>
              <td>${d.bonuses?this.money(d.bonuses):"–"}</td>
              <td>${J(d.cumulative,s,this.locale)}</td>
            </tr>`)}
        </tbody>
        </table>
      </div>
    </figure>`}render(){let e=this.t,t=this.problems(),r=this.status(t);return l`<section class="card section" aria-labelledby="${this.uid}-h">
        <div class="section-head">
          <h2 id="${this.uid}-h">${e("offer.title")}</h2>
          <button @click=${this.back}>${e("action.back")}</button>
        </div>
        <p class="muted" style="margin:0">${e("offer.intro")}</p>
        ${this.renderForm(t)}
      </section>
      <section class="card section" aria-labelledby="${this.uid}-r">
        <div class="section-head">
          <h2 id="${this.uid}-r">${e("offer.result.title")}</h2>
          <span class="muted" role="status" aria-live="polite">${r}</span>
        </div>
        ${this.error?l`<p class="error-text" role="alert">${this.error}</p>`:p}
        ${this.result?this.renderResult(this.result):l`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};function Tr(i,n){return[i,n].filter(Boolean).join(" ")||"–"}A("household-contracts-offer",Sn);var Cn=class extends D{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=n=>n,this.locale="en"}static{this.styles=[F,T`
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
          ${n.bars.map(t=>{let r=t.tariff?`${t.supplier} ${t.tariff}`:t.supplier,s=`${y(t.start,this.locale)} – ${t.openEnded?e("timeline.open_ended"):y(t.end,this.locale)}`;return l`<button
              class="bar ${t.outcome??""} ${t.openEnded?"open":""}"
              style="left:${t.left}%;width:${t.width}%"
              aria-pressed=${this.selected===t.index?"true":"false"}
              title="${r}, ${s}"
              aria-label="${r}, ${s}"
              @click=${()=>this.select(t.index)}
            >
              ${r}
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
      </div>`}select(n){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:n},bubbles:!0,composed:!0}))}};A("household-contracts-timeline",Cn);var Os={byItem:new Map,general:[]},Ns=3e4,Us=3e5,qs={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},Tn=class extends D{constructor(){super();this.tracker=null;this.unsubscribe=null;this.subscribing=!1;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.loadedId=null;this.loadSequence=0;this.previewSequence=0;this.candidate=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.result=null,this.draft=null,this.original=null,this.validation=null,this.validating=!1,this.selected=null,this.dialog=null,this.stale=!1,this.saving=!1,this.message=null,this.loadError=null,this.validateError=null,this.view="sections",this.balance=null,this.validator=new ue({validate:e=>(this.validating=!0,Gn(this.hass,this.serviceId,Qt(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown")}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},result:{state:!0},draft:{state:!0},original:{state:!0},validation:{state:!0},validating:{state:!0},selected:{state:!0},dialog:{state:!0},stale:{state:!0},saving:{state:!0},message:{state:!0},loadError:{state:!0},validateError:{state:!0},view:{state:!0},balance:{state:!0}}}static{this.styles=[F,T`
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
      .subsection {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 8px;
      }
      h4 {
        margin: 0;
        font-size: 14px;
        font-weight: 500;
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
    `]}today(){return this.result?.today??oe()}get dirty(){return Gt(this.original,this.draft)}connectedCallback(){super.connectedCallback(),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.validator.cancel();let e=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,e&&Promise.resolve(e()).catch(()=>{})}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.loadedId&&(this.reset(),this.load()),e.has("hass")&&this.hass&&this.isConnected&&this.retryTimer===null&&this.subscribe(),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(e){(e.has("draft")||e.has("original"))&&this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0}))}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let e=await ti(this.hass,t=>{t.service_id!==this.serviceId||!this.tracker||this.tracker.onMessage(t.revision)&&(this.stale=!0)});this.isConnected&&this.subscribing?(this.unsubscribe=e,this.subscribeFailures=0):Promise.resolve(e()).catch(()=>{})}catch{this.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let e=Math.min(Ns*2**this.subscribeFailures,Us);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.isConnected&&this.hass&&this.subscribe()},e)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let e=this.hass?.connection;!e||e===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),e.addEventListener?.("ready",this.onReady),this.readyConnection=e)}reset(){this.validator.cancel(),this.view="sections",this.result=null,this.draft=null,this.original=null,this.validation=null,this.validating=!1,this.validateError=null,this.selected=null,this.dialog=null,this.stale=!1,this.message=null,this.balance=null,this.tracker=null,this.candidate=null}async load(){let e=this.serviceId,t=++this.loadSequence;this.loadedId=e,this.validator.cancel(),this.loadError=null,this.message=null;try{let[r,s]=await Promise.all([Xn(this.hass,e),rt(this.hass).catch(()=>null)]);if(t!==this.loadSequence)return;this.result=r,this.balance=bt(s?.services?.find(a=>a.service_id===e)?.balance),this.original=Ii(r.data),this.draft=this.original,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.dialog=null,this.tracker=new ot(r.revision);let o=this.today();(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=tn(this.draft,o))}catch(r){if(t!==this.loadSequence)return;this.loadError=r??new Error("unknown")}}setDraft(e){this.draft=e,this.candidate=null,this.message=null,Gt(this.original,e)?this.validator.schedule(e):(this.validator.cancel(),this.validation=null,this.validating=!1)}placed(){return this.validation?Wi(this.validation.findings??[]):Os}openItem(e,t=!1,r){if(!this.draft)return;let s=this.today(),o=r??$e(this.draft,e),a=e;if(t){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=r??Hi(e.kind,{day:e.kind==="contract"?s:c?.start??s});let d=e.contract!==void 0?this.draft.contracts[e.contract][Re[e.kind]]:this.draft[Re[e.kind]];a={...e,index:d.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:t})}onFormInput(e){let t=this.dialog;!this.draft||t?.type!=="item"||e.detail.problems.length>0||(this.candidate=ce(this.draft,t.ref,e.detail.item).data,this.validator.schedule(this.candidate))}onFormSubmit(e){let t=this.dialog;if(!this.draft||t?.type!=="item")return;let{data:r,ref:s}=ce(this.draft,t.ref,e.detail.item);this.dialog=null,s.kind==="contract"&&(this.selected=s.index),this.setDraft(r)}closeDialog(){let e=this.candidate!==null;this.dialog=null,this.candidate=null,e&&this.draft&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1))}confirmDelete(e){if(!this.draft)return;let t=Ai(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=t.contracts.length?tn(t,this.today()):null),this.setDraft(t)}followUp(e,t){if(!this.draft)return;let{data:r,ref:s}=Oi(this.draft,e,t);this.selected=s.index,this.setDraft(r),this.openItem(s)}startFollowUp(e){this.draft&&(Li(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,t){if(!this.draft||e.contract===void 0)return;let{data:r,ref:s}=Ni(this.draft,e.contract,e.index,t);this.setDraft(r),this.openItem(s)}onOfferTake(e){if(!this.draft)return;let t=e.detail,r=wt(this.draft,t.contractKey);r!==null&&yr(this.draft,t.contractKey)?this.dialog={type:"offer_end",contract:r,take:t}:this.takeOffer(t)}takeOffer(e,t){if(!this.draft)return;let{data:r,ref:s}=xr(this.draft,e.contract,e.contractKey,t);this.view="sections",this.selected=s.index,this.setDraft(r),this.openItem(s)}async preview(){if(!this.draft)return;let e=++this.previewSequence;this.dialog={type:"preview",result:null};let t=()=>e===this.previewSequence&&this.dialog?.type==="preview";try{let r=await this.validator.now(this.draft);this.validating=!1,t()&&(this.dialog={type:"preview",result:r})}catch(r){this.validating=!1,t()&&(this.dialog={type:"preview",result:null,error:r??new Error("unknown")})}}async save(){if(!(!this.draft||!this.tracker||this.saving)){this.saving=!0,this.tracker.startSave();try{let e=await Zn(this.hass,this.serviceId,Qt(this.draft),this.tracker.revision);if(!e.saved){this.tracker.failed()&&(this.stale=!0),this.validation=e,this.dialog={type:"preview",result:e};return}this.tracker.saved(e.revision),this.dialog=null;let t=this.tracker.isStale;await this.load(),t&&(this.stale=!0),this.message=this.t("service.saved")}catch(e){Ot(e)==="stale"?(this.tracker.rejectedStale(),this.stale=!0,this.dialog=null):(this.tracker.failed()&&(this.stale=!0),this.dialog={type:"preview",result:null,error:e??new Error("unknown")},this.draft&&this.validator.schedule(this.draft))}finally{this.saving=!1}}}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.dialog=null,this.draft=this.original}render(){let e=this.t;if(this.loadError)return l`<div class="page"><div class="banner error" role="alert">${U(this.loadError,e,qs)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.placed(),r=this.draft,s=this.selected!==null?r.contracts[this.selected]:void 0;if(this.view==="offer"){let o=this.result;return l`<div class="page">
        ${this.renderHead()} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${r.category}
          .unit=${$n(r.category,o.gas_unit)}
          .meter=${!!o.meter}
          .taxPeriods=${r.tax_periods}
          .today=${o.today}
          .currency=${this.currency()}
          .t=${e}
          .locale=${this.locale}
          @hc-offer-back=${()=>this.view="sections"}
          @hc-offer-take=${this.onOfferTake}
        ></household-contracts-offer>
        ${this.renderDialog(t)}
      </div>`}return l`<div class="page">
      ${this.renderHead()} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${Er(r,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${o=>this.selected=o.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?this.renderContract(s,this.selected,t):p}
      ${this.renderTaxPeriods(t)} ${this.renderConversionPeriods(t)} ${this.renderDeadlines()}
      ${this.renderDialog(t)}
    </div>`}renderHead(){let e=this.t,t=this.result,r=this.dirty,s=this.validation?.findings?.length??0,o="";this.saving?o=e("status.saving"):r&&this.validating?o=e("status.checking"):r&&s>0?o=l`<span class="error-text">${e("status.findings",{count:s})}</span>`:r?o=e("status.unsaved"):this.message&&(o=this.message);let a=t.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${a}</h1>
        <div class="actions">
          <span class="badge">${e(`category.${t.category??Hs(this.draft)}`)}</span>
          ${t.link?.url?l`<a href=${t.link.url}>${e("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${o}</span>
        ${this.view==="sections"&&ur(t.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${e("offer.action.open")}</button>`:p}
        <button ?disabled=${!r||this.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${!r||this.saving||this.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,t=[];return this.stale&&t.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.validateError&&t.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${U(this.validateError,e)}</div>`),t.length?l`${t}`:p}renderFindings(){let e=this.t,t=this.dirty?this.validation?.findings??[]:[];return t.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:t.length})}</h2>
      <ul>
        ${t.map(r=>{let{ref:s}=ft(r.path??""),o=s?this.describeRef(s):e("findings.service");return l`<li>
            <span>${o}: ${r.message||r.code}</span>
            ${s&&this.draft&&$e(this.draft,s)?l` <button class="small" @click=${()=>this.showRef(s)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let t=this.t,r=this.draft,s=$e(r,e),o=t(`kind.${e.kind}`);if(!s)return o;switch(e.kind){case"contract":return`${o} ${kt(s)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${o} ${t("common.from_date",{date:y(s.valid_from,this.locale)})}`;case"notice":return`${o} ${y(s.effective,this.locale)}`;case"bonus":return`${o} ${s.label}`;case"bill":return`${o} ${y(s.period_end,this.locale)}`}}rowClass(e,t,r=!1){return[ln(t,e)?"has-findings":"",r?"inactive":""].join(" ").trim()}rowActions(e,t=p){let r=this.t,s=this.describeRef(e);return l`<td class="actions-cell">
      <div class="actions">
        <button class="small" aria-label="${r("action.edit")}: ${s}" @click=${()=>this.openItem(e)}>${r("action.edit")}</button>
        ${t}
        <button class="small danger" aria-label="${r("action.delete")}: ${s}" @click=${()=>this.dialog={type:"delete",ref:e}}>
          ${r("action.delete")}
        </button>
      </div>
    </td>`}renderContract(e,t,r){let s=this.t,o={kind:"contract",index:t},a=this.locale,c=u=>u?`${u.number} ${s(u.number===1?`unit_one.${u.unit}`:`unit.${u.unit}`)}`:"–",d=e.first_term_end?y(e.first_term_end,a):e.minimum_term?e.minimum_term===1?s("contract.month_one"):s("contract.months",{count:e.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
      <div class="section-head">
        <div>
          <h2 id="contract-h">${kt(e)}</h2>
          <span class="muted">${e.contract_key??s("contract.new_key")}</span>
          ${ln(r,o)?l` <span class="badge error">${s("findings.badge")}</span>`:p}
          ${e.outcome?l` <span class="badge">${s(`outcome.${e.outcome}`)}</span>`:p}
        </div>
        <div class="actions">
          <button @click=${()=>this.openItem(o)}>${s("action.edit_contract")}</button>
          <button @click=${()=>this.startFollowUp(t)}>${s("action.follow_up")}</button>
          <button class="danger" @click=${()=>this.dialog={type:"delete",ref:o}}>${s("action.delete_contract")}</button>
        </div>
      </div>
      <dl class="terms">
        ${P(s("field.start"),y(e.start,a))}
        ${P(s("field.end"),e.end?y(e.end,a):s("contract.open_ended"))}
        ${P(s("field.renewal"),s(`option.renewal.${e.renewal}`))}
        ${P(s("contract.term"),d)}
        ${P(s("field.notice_period"),c(e.notice_period))}
        ${e.renewal==="indefinite"?P(s("field.renewal_notice"),c(e.renewal_notice)):p}
        ${e.renewal==="fixed"?P(s("field.renewal_months"),String(e.renewal_months??"–")):p}
        ${P(s("contract.guarantee"),e.guarantee_until?`${e.guarantee_type?s(`option.guarantee_type.${e.guarantee_type}`)+", ":""}${s("common.until_date",{date:y(e.guarantee_until,a)})}`:"–")}
        ${P(s("field.special_preset"),e.special_preset?s(`option.special_preset.${e.special_preset}`):s("option.category_default"))}
        ${e.source_ref?P(s("field.source_ref"),e.source_ref):p}
      </dl>
      ${this.renderPricePeriods(e,t,r)} ${this.renderNotices(e,t,r)}
      ${this.renderBonuses(e,t,r)} ${this.renderAdvances(e,t,r)}
      ${this.renderBilling(e,t,r)}
    </section>`}sectionHead(e,t,r,s){return l`<div class="section-head">
      <h3 id=${e}>${t}</h3>
      ${r?l`<button class="small" @click=${r}>${s??this.t("action.add")}</button>`:p}
    </div>`}renderPricePeriods(e,t,r){let s=this.t,o=this.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
      ${this.sectionHead("pp-h",s("section.price_periods"),()=>this.openItem({kind:"price_period",contract:t,index:-1},!0),s("action.add_price_period"))}
      ${e.price_periods.length===0?l`<p class="muted">${s("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr>
              <th>${s("field.valid_from")}</th><th>${s("field.valid_to")}</th><th>${s("field.components")}</th><th><span class="visually-hidden">${s("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${Pe(e.price_periods,a=>a.valid_from).map(a=>{let c=e.price_periods[a],d={kind:"price_period",contract:t,index:a},u=Fi(e,c.valid_from),h=Te(o,c.valid_from);return l`<tr class=${this.rowClass(d,r,u)}>
                  <td>${y(c.valid_from,this.locale)} ${u?l`<span class="badge">${s("common.inactive")}</span>`:p}</td>
                  <td>${c.valid_to?y(c.valid_to,this.locale):"–"}</td>
                  <td><ul class="components">
                    ${c.components.map(g=>{let m=ye(g,h),f=g.kind==="other_fixed"&&g.label?g.label:s(`option.component_kind.${g.kind}`);return l`<li>${f}, ${s(`option.basis.${g.basis}`)}:
                        ${s("price.gross")} ${m.gross===null?"–":V(m.gross,this.locale)} /
                        ${s("price.net")} ${m.net===null?"–":V(ve(m.net),this.locale)}
                        ${g.taxed===!1?l`<span class="badge">${s("price.untaxed")}</span>`:p}</li>`})}
                  </ul></td>
                  ${this.rowActions(d,l`<button class="small" aria-label="${s("action.copy")}: ${this.describeRef(d)}" @click=${()=>this.dialog={type:"copy_period",ref:d}}>${s("action.copy")}</button>`)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderNotices(e,t,r){let s=this.t;return l`<div class="section" role="region" aria-labelledby="no-h">
      ${this.sectionHead("no-h",s("section.notices"),()=>this.openItem({kind:"notice",contract:t,index:-1},!0),s("action.add_notice"))}
      ${e.notices.length===0?l`<p class="muted">${s("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${s("field.received")}</th><th>${s("field.effective")}</th><th>${s("field.kind")}</th><th>${s("field.special_cancellation")}</th><th><span class="visually-hidden">${s("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Pe(e.notices,o=>o.effective).map(o=>{let a=e.notices[o],c={kind:"notice",contract:t,index:o},d=a.special_cancellation===!0?s("option.yes"):a.special_cancellation===!1?s("option.no"):s("option.default");return l`<tr class=${this.rowClass(c,r)}>
                  <td>${y(a.received,this.locale)}</td>
                  <td>${y(a.effective,this.locale)}</td>
                  <td>${s(`option.kind.${a.kind}`)}</td>
                  <td>${d}</td>
                  ${this.rowActions(c)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBonuses(e,t,r){let s=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="bo-h">
      ${this.sectionHead("bo-h",s("section.bonuses"),()=>this.openItem({kind:"bonus",contract:t,index:-1},!0),s("action.add_bonus"))}
      ${e.bonuses.length===0?l`<p class="muted">${s("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${s("field.label")}</th><th class="num">${s("field.amount")}</th><th>${s("field.expected")}</th><th>${s("field.received")}</th><th><span class="visually-hidden">${s("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Pe(e.bonuses,a=>a.expected).map(a=>{let c=e.bonuses[a],d={kind:"bonus",contract:t,index:a};return l`<tr class=${this.rowClass(d,r)}>
                  <td>${c.label}</td>
                  <td class="num">${M(c.amount,o,this.locale,6)}</td>
                  <td>${y(c.expected,this.locale)}</td>
                  <td>${c.received?y(c.received,this.locale):l`<span class="badge warning">${s("bonus.pending")}</span>`}</td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderAdvances(e,t,r){let s=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="ad-h">
      ${this.sectionHead("ad-h",s("section.advances"),()=>this.openItem({kind:"advance",contract:t,index:-1},!0),s("action.add_advance"))}
      ${e.advances.length===0?l`<p class="muted">${s("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${s("field.first_instalment")}</th><th class="num">${s("field.amount")}</th><th>${s("field.interval_months")}</th><th><span class="visually-hidden">${s("common.state")}</span></th><th><span class="visually-hidden">${s("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Pe(e.advances,a=>a.valid_from).map(a=>{let c=e.advances[a],d={kind:"advance",contract:t,index:a},u=Bi(e,c);return l`<tr class=${this.rowClass(d,r,u)}>
                  <td>${y(c.valid_from,this.locale)}</td>
                  <td class="num">${M(c.amount,o,this.locale,6)}</td>
                  <td>${s(`option.interval_months.${c.interval_months??1}`)}</td>
                  <td>
                    ${c.in_arrears?l`<span class="badge">${s("advance.in_arrears")}</span>`:p}
                    ${u?l`<span class="badge">${s("common.inactive")}</span>`:p}
                  </td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBilling(e,t,r){let s=this.t,o=this.draft?cn(this.draft,this.today())===t:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
      ${this.sectionHead("bi-h",s("section.billing"))}
      <dl class="terms">
        ${P(s("field.billing_first_end"),e.billing_first_end?y(e.billing_first_end,this.locale):s("billing.from_start"))}
        ${P(s("field.billing_months"),String(e.billing_months??12))}
        ${P(s("billing.last_day"),j(e)?y(j(e),this.locale):s("contract.open_ended"))}
      </dl>
      <div><button class="small" @click=${()=>this.openItem({kind:"contract",index:t})}>${s("action.edit_billing")}</button></div>
      ${o&&this.balance?this.renderBalance(this.balance):p}
      ${this.renderBills(e,t,r)}
    </div>`}renderBalance(e){let t=this.t,r=this.locale,s=this.currency(),o=this.draft?.category??"other",a=Ie(mn(e.balance),o);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
      <div class="section-head">
        <h4 id="bal-h">${t("billing.balance.title")}</h4>
        ${e.warning?l`<span class="badge warning">${t(`billing.warning.${e.warning}`)}</span>`:p}
      </div>
      <dl class="terms">
        ${P(t("billing.balance.expected"),`${J(e.balance,s,r)}${a?` (${t(`billing.direction.${a}`)})`:""}`)}
        ${P(t("billing.balance.range"),e.low!==null&&e.high!==null?t("billing.balance.between",{low:J(e.low,s,r),high:J(e.high,s,r)}):t("billing.balance.no_range"))}
        ${P(t("billing.balance.period"),`${y(e.periodStart,r)} – ${y(e.periodEnd,r)}`)}
        ${P(t("billing.balance.advances"),M(e.advances,s,r))}
        ${P(t("billing.balance.threshold"),e.threshold===null?t("billing.balance.warning_off"):M(e.threshold,s,r))}
        ${P(t("billing.balance.drift"),e.drift===null?t("billing.balance.no_drift"):Ee(e.drift,r)||"0 %")}
        ${P(t("billing.balance.projection"),`${t(`billing.projection.${e.projection??"unavailable"}`)}${e.assumedPrices?`, ${t("billing.projection.assumed_prices")}`:""}`)}
      </dl>
      <p class="muted" style="margin:0;font-size:13px">${t("billing.balance.note")}</p>
    </div>`}renderBills(e,t,r){let s=this.t,o=this.draft,a=e.bills??[];if(!Yi(e)&&a.length===0)return p;let c=Xi(o,t,this.result?.billing_periods??[],this.result?.deadlines??[]),d=this.locale,u=this.currency(),h=(m="")=>this.openItem({kind:"bill",contract:t,index:-1},!0,{period_end:m,total:""}),g=m=>{let f=a[m],v=Ie(mn(f.balance),o.category);return l`<td class="num">${M(f.total,u,d,6)}</td>
        <td class="num">${f.balance===null||f.balance===void 0||f.balance===""?"–":l`${M(String(f.balance).replace(/^-/,""),u,d,6)}${v?l`<br /><span class="muted">${s(`billing.direction.${v}`)}</span>`:p}`}</td>
        ${this.billActions(t,m)}`};return l`<div class="subsection" role="group" aria-labelledby="bills-h">
      <div class="section-head">
        <h4 id="bills-h">${s("billing.bills.title")}</h4>
        <button class="small" @click=${()=>h()}>${s("billing.action.record")}</button>
      </div>
      ${c.periods.length===0&&c.unmatched.length===0?l`<p class="muted" style="margin:0">${s("billing.bills.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr>
              <th>${s("billing.bills.period")}</th><th>${s("billing.bills.check")}</th>
              <th class="num">${s("billing.bills.total")}</th><th class="num">${s("billing.bills.balance")}</th>
              <th><span class="visually-hidden">${s("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${c.periods.map(m=>{let f=m.bill===null?null:{kind:"bill",contract:t,index:m.bill};return l`<tr class=${f?this.rowClass(f,r):""}>
                  <td>${y(m.start,d)} – ${y(m.end,d)}</td>
                  <td>${m.check?s(`deadline_state.${m.check}`):"–"}</td>
                  ${m.bill===null?l`<td colspan="2" class="muted">${s("billing.bills.no_bill")}</td>
                        <td class="actions-cell"><div class="actions">
                          <button class="small" aria-label="${s("billing.action.record")}: ${y(m.end,d)}" @click=${()=>h(m.end)}>${s("billing.action.record")}</button>
                        </div></td>`:g(m.bill)}
                </tr>`})}
              ${c.unmatched.map(m=>l`<tr class=${this.rowClass({kind:"bill",contract:t,index:m},r)}>
                <td>${s("billing.bills.ending",{date:y(a[m].period_end,d)})} <span class="badge warning">${s("billing.bills.unmatched")}</span></td>
                <td>–</td>
                ${g(m)}
              </tr>`)}
            </tbody></table></div>`}
      ${c.unmatched.length?l`<p class="muted" style="margin:0;font-size:13px">${s("billing.bills.unmatched_hint")}</p>`:p}
    </div>`}billActions(e,t){let r=this.t,s=this.draft,o=s.contracts[e],a=(o.bills??[])[t],c={kind:"bill",contract:e,index:t},d=this.describeRef(c),u=hn(s,e,a),h=l`<button
      class="small"
      ?disabled=${!o.contract_id}
      title=${o.contract_id?p:r("billing.status.contract_unsaved")}
      aria-label="${r("billing.action.compare")}: ${d}"
      @click=${()=>this.compare(e,t)}
    >${r("billing.action.compare")}</button>`,g=u.state==="none"?p:l`<button
              class="small"
              ?disabled=${u.state!=="ready"}
              title=${u.state==="no_contract"?r("billing.take.no_contract"):p}
              aria-label="${r("billing.action.take")}: ${d}"
              @click=${()=>this.takeNewAdvance(e,t)}
            >${r("billing.action.take")}</button>
            ${u.state==="taken"?l`<span class="badge success">${r("billing.take.taken")}</span>`:p}
            ${u.state==="no_contract"?l`<span class="badge">${r("billing.take.no_contract_short")}</span>`:p}`;return this.rowActions(c,l`${h}${g}`)}takeNewAdvance(e,t){if(!this.draft)return;let r=(this.draft.contracts[e].bills??[])[t];if(!r)return;let s=hn(this.draft,e,r);if(s.state!=="ready"||s.contract===null||!s.advance)return;let{data:o,ref:a}=ce(this.draft,{kind:"advance",contract:s.contract,index:-1},s.advance);this.selected=s.contract,this.setDraft(o),this.openItem(a)}async compare(e,t){if(!this.draft)return;let r=this.draft.contracts[e],s=(r.bills??[])[t];if(!r.contract_id||!s)return;this.dialog={type:"compare",contract:e,index:t,result:null};let o=()=>this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===t;try{let a=$t(await st(this.hass,this.serviceId,r.contract_id,pn(s)));if(!o())return;this.dialog=a.valid?{type:"compare",contract:e,index:t,result:a}:{type:"compare",contract:e,index:t,result:null,findings:a.findings}}catch(a){if(!o())return;this.dialog={type:"compare",contract:e,index:t,result:null,error:a??new Error("unknown")}}}renderTaxPeriods(e){let t=this.t,r=this.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
      ${this.sectionHead("tax-h",t("section.tax_periods"),()=>this.openItem({kind:"tax_period",index:-1},!0),t("action.add_tax_period"))}
      ${r.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Pe(r,s=>s.valid_from).map(s=>{let o=r[s],a={kind:"tax_period",index:s};return l`<tr class=${this.rowClass(a,e)}>
                  <td>${y(o.valid_from,this.locale)}</td>
                  <td class="num">${V(o.rate,this.locale)} %</td>
                  ${this.rowActions(a)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderConversionPeriods(e){let t=this.t,r=this.draft,s=r.conversion_periods??[],o=this.result?.gas_unit??r.gas_unit;return r.category!=="gas"||o!=="m³"&&s.length===0?p:l`<section class="card section" aria-labelledby="conv-h">
      ${this.sectionHead("conv-h",t("section.conversion_periods"),()=>this.openItem({kind:"conversion_period",index:-1},!0),t("action.add_conversion_period"))}
      ${s.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Pe(s,a=>a.valid_from).map(a=>{let c=s[a],d={kind:"conversion_period",index:a};return l`<tr class=${this.rowClass(d,e)}>
                  <td>${y(c.valid_from,this.locale)}</td>
                  <td class="num">${V(c.calorific_value,this.locale)}</td>
                  <td class="num">${V(c.z_number,this.locale)}</td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderDeadlines(){let e=this.t,t=this.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
      ${this.sectionHead("dl-h",e("section.deadlines"))}
      <p class="muted">${e("deadlines.read_only")}</p>
      ${this.dirty?l`<p class="muted">${e("deadlines.saved_state")}</p>`:p}
      ${t.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${e("deadline.date")}</th><th>${e("deadline.kind")}</th><th>${e("deadline.contract")}</th><th>${e("deadline.remind_on")}</th><th>${e("deadline.state")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
            <tbody>
              ${t.map(r=>l`<tr class=${r.state&&r.state!=="open"?"inactive":""}>
                <td>${y(r.date,this.locale)} ${r.overdue&&Rn(r)==="open"?l`<span class="badge error">${e("deadline.overdue")}</span>`:p}</td>
                <td>${e(`deadline_kind.${r.kind}`)}${Dr(r)?l` <span class="badge warning">${e(`billing.warning.${Dr(r)}`)}</span>`:p}</td>
                <td>${r.contract_key??"–"}</td>
                <td>${r.remind_on?y(r.remind_on,this.locale):"–"}</td>
                <td>${e(`deadline_state.${Rn(r)}`)}${r.decision?l`, ${e(`outcome.${r.decision}`)}`:p}</td>
                <td class="actions-cell">${this.recordFromCheck(r)}</td>
              </tr>`)}
            </tbody></table></div>`}
    </section>`}recordFromCheck(e){if(e.kind!=="bill_check"||Rn(e)!=="open"||!this.draft)return p;let t=Gi(this.draft,e),r=Ji(e);if(t===null||!r||(this.draft.contracts[t].bills??[]).some(o=>o.period_end===r))return p;let s=this.t;return l`<button
      class="small"
      aria-label="${s("billing.action.record")}: ${y(r,this.locale)}"
      @click=${()=>{this.selected=t,this.openItem({kind:"bill",contract:t,index:-1},!0,{period_end:r,total:""})}}
    >${s("billing.action.record")}</button>`}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e){let t=this.draft,r=new Intl.NumberFormat(this.locale).formatToParts(1.5).find(s=>s.type==="decimal")?.value??".";return{category:t.category,taxPeriods:t.tax_periods,periods:e.contract!==void 0?t.contracts[e.contract]?.price_periods:void 0,locale:this.locale,decimalSign:r}}renderDialog(e){let t=this.dialog,r=this.t;if(!t||!this.draft)return p;switch(t.type){case"item":{let s=ji(e.byItem.get(je(t.ref))??[]),o=r(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return t.ref.kind==="bill"?this.renderBillForm(t.ref,t.item,o,s):l`<household-contracts-dialog
          open
          .heading=${o}
          ?wide=${t.ref.kind==="contract"||t.ref.kind==="price_period"}
          @hc-dialog-cancel=${this.closeDialog}
        >
          <household-contracts-item-form
            .kind=${t.ref.kind}
            .item=${t.item}
            .context=${this.formContext(t.ref)}
            .findings=${s}
            .t=${r}
            .submitLabel=${r("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted" style="margin:8px 0 0;font-size:12px">${r("dialog.draft_hint")}</p>
        </household-contracts-dialog>`}case"delete":{let s=Pi(this.draft,t.ref),o=Object.entries(s).filter(([,a])=>(a??0)>0).map(([a,c])=>r(`delete.with.${a}`,{count:c??0}));return l`<household-contracts-dialog open .heading=${r("delete.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${r("delete.question",{item:this.describeRef(t.ref)})}</p>
          ${o.length?l`<p>${r("delete.with_it")}</p><ul>${o.map(a=>l`<li>${a}</li>`)}</ul>`:p}
          <p class="muted">${r("dialog.draft_hint")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${r("action.cancel")}</button>
            <button class="primary" @click=${()=>this.confirmDelete(t.ref)}>${r("action.delete")}</button>
          </div>
        </household-contracts-dialog>`}case"follow_up":return this.renderDateDialog(r("follow_up.title"),r("follow_up.question",{contract:kt(this.draft.contracts[t.contract])}),r("follow_up.end"),this.draft.contracts[t.contract].start,s=>{this.dialog=null,this.followUp(t.contract,s)});case"copy_period":{let s=$e(this.draft,t.ref);return this.renderDateDialog(r("copy.title"),r("copy.question",{date:y(s?.valid_from,this.locale)}),r("field.valid_from"),s?.valid_from??"",o=>{this.dialog=null,this.copyPeriod(t.ref,o)})}case"offer_end":return this.renderDateDialog(r("offer.end.title"),r("offer.end.question",{contract:kt(this.draft.contracts[t.contract])}),r("follow_up.end"),this.draft.contracts[t.contract].start,s=>{this.dialog=null,this.takeOffer(t.take,s)},_r(t.take.start));case"compare":return this.renderCompare(t);case"preview":return this.renderPreview(t.result,t.error);case"discard":return l`<household-contracts-dialog open .heading=${r("discard.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${r("discard.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${r("action.keep_editing")}</button>
            <button class="primary" @click=${this.discard}>${r("action.discard")}</button>
          </div>
        </household-contracts-dialog>`;case"reload":return l`<household-contracts-dialog open .heading=${r("reload.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${r("reload.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${r("action.cancel")}</button>
            <button class="primary" @click=${()=>this.load()}>${r("action.reload")}</button>
          </div>
        </household-contracts-dialog>`}}renderBillForm(e,t,r,s){let o=this.t,a=this.draft,c=this.result,d=a.contracts[e.contract??-1];return l`<household-contracts-dialog open wide .heading=${r} @hc-dialog-cancel=${this.closeDialog}>
      <household-contracts-bill-form
        .hass=${this.hass}
        .serviceId=${this.serviceId}
        .contractId=${d?.contract_id??null}
        .item=${t}
        .context=${{category:a.category,gasUnit:c.gas_unit??null}}
        .findings=${s}
        .t=${o}
        .locale=${this.locale}
        .decimalSign=${this.formContext(e).decimalSign}
        .currency=${this.currency()}
        .unit=${$n(a.category,c.gas_unit)}
        .today=${this.today()}
        .submitLabel=${o("action.apply")}
        @hc-form-input=${this.onFormInput}
        @hc-form-submit=${this.onFormSubmit}
        @hc-form-cancel=${this.closeDialog}
      ></household-contracts-bill-form>
      <p class="muted" style="margin:8px 0 0;font-size:12px">${o("dialog.draft_hint")}</p>
    </household-contracts-dialog>`}renderCompare(e){let t=this.t,r=this.draft,s={kind:"bill",contract:e.contract,index:e.index},o=()=>e.error?l`<p class="error-text" role="alert">${U(e.error,t,ke("billing.error",kn))}</p>`:e.findings?l`<p class="error-text" role="alert">${t("billing.compare.invalid")}</p>
          <ul>${e.findings.map(a=>l`<li>${a.message||a.code}</li>`)}</ul>`:e.result?l`<household-contracts-bill-comparison
        .view=${e.result}
        .category=${r.category}
        .t=${t}
        .locale=${this.locale}
        .currency=${this.currency()}
      ></household-contracts-bill-comparison>`:l`<p class="muted" role="status">${t("billing.status.comparing")}</p>`;return l`<household-contracts-dialog open wide .heading=${t("billing.compare.heading",{bill:this.describeRef(s)})} @hc-dialog-cancel=${this.closeDialog}>
      ${o()}
      <div class="buttons">
        <button class="primary" @click=${this.closeDialog}>${t("billing.action.close")}</button>
      </div>
    </household-contracts-dialog>`}renderDateDialog(e,t,r,s,o,a=""){let c=this.t,d=u=>{u.preventDefault();let h=u.target.querySelector("input");if(!h.value){h.setAttribute("aria-invalid","true"),h.focus();return}o(h.value)};return l`<household-contracts-dialog open .heading=${e} @hc-dialog-cancel=${this.closeDialog}>
      <form @submit=${d} novalidate>
        <p>${t}</p>
        <div class="field">
          <label for="date-input">${r} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${s||"2000-01-01"} max="2099-12-31" .value=${a} />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${c("action.cancel")}</button>
          <button type="submit" class="primary">${c("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`}renderPreview(e,t){let r=this.t,s=this.locale,o=()=>{if(t)return l`<p class="error-text" role="alert">${U(t,r)}</p>`;if(!e)return l`<p class="muted" role="status">${r("status.checking")}</p>`;let c=e.findings??[],d=e.changes??[],u=e.deadlines??{},h=e.gaps??[],g=(m,f)=>f&&f.length?l`<h3>${m}</h3><ul>${f.map(v=>l`<li>${y(v.date,s)}: ${v.title??r(`deadline_kind.${v.kind}`)}</li>`)}</ul>`:p;return l`
        ${c.length?l`<p class="error-text" role="alert">${r("preview.invalid",{count:c.length})}</p>
              <ul>${c.map(m=>l`<li>${m.message||m.code}</li>`)}</ul>`:p}
        <h3>${r("preview.changes")}</h3>
        ${d.length?l`<ul>${d.map(m=>l`<li>${r(`change.${m.change}`)}: ${r(`kind.${m.type}`)}
                ${m.type==="contract"?m.id:m.contract_key?`(${m.contract_key})`:m.type==="tax_period"||m.type==="conversion_period"?y(m.id,s):""}</li>`)}</ul>`:l`<p class="muted">${r("preview.no_changes")}</p>`}
        ${g(r("preview.deadlines_added"),u.added)}
        ${g(r("preview.deadlines_changed"),u.changed)}
        ${g(r("preview.deadlines_removed"),u.removed)}
        ${h.length?l`<h3>${r("preview.gaps")}</h3><ul>${h.map(m=>l`<li>${r(`gap.${m.kind}`)}: ${y(m.first,s)} – ${m.last?y(m.last,s):r("contract.open_ended")}</li>`)}</ul>`:p}
      `},a=!!e?.valid&&!t;return l`<household-contracts-dialog open wide .heading=${r("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${o()}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.saving}>${r("action.back")}</button>
        <button class="primary" ?disabled=${!a||this.saving||this.stale} @click=${this.save}>
          ${this.saving?r("status.saving"):r("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function kt(i){return i.tariff?`${i.supplier} ${i.tariff}`:i.supplier||"–"}function Hs(i){return i?.category??"other"}function Dr(i){let n=i.balance_direction;return i.kind==="advance_check"&&(n==="shortfall"||n==="surplus")?n:null}function Rn(i){return i.state?i.state:i.completed?"completed":"open"}function P(i,n){return l`<div><dt>${i}</dt><dd>${n}</dd></div>`}function Pe(i,n){return i.map((e,t)=>({key:n(e)??"",index:t})).sort((e,t)=>e.key<t.key?-1:e.key>t.key?1:e.index-t.index).map(e=>e.index)}A("household-contracts-service",Tn);var Qe=["contracts","costs"],Ks="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",zs="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function Mr(i){let n=(i??"").split("/").filter(Boolean)[0];if(!n)return null;try{return decodeURIComponent(n)}catch{return null}}var Mn=class extends D{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[F,T`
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
    `]}get t(){return ni(this.localize)}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let t=this.hass.language??Nt(this.hass);ii(this.loadedLanguage,t)&&(this.loadedLanguage=t,this.loadTranslations(t))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let t=await this.hass.loadBackendTranslation?.("config_panel",G);if(this.loadedLanguage!==e)return;this.localize=t??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=Mr(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(oi(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),Dn(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let t=this.pathOf(this.serviceId);if(e!==t&&this.dirty){this.pendingPath=e;return}Dn(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=Mr(e.slice(this.basePath().length))),Dn(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!t)return;let r=t.getAttribute("href");if(!si(r,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:t.target}))return;e.preventDefault(),e.stopPropagation();let s=new URL(r,window.location.origin);this.pendingPath=s.pathname+s.search+s.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let t=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!t)return;e.preventDefault();let r=(Qe.indexOf(this.tab)+t+Qe.length)%Qe.length;this.tab=Qe[r],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let t=this.t;return l`<div role="tablist" aria-label=${t("panel.title")} @keydown=${this.onTabKey}>
        ${Qe.map(r=>l`<button
            role="tab"
            id="tab-${r}"
            aria-selected=${this.tab===r?"true":"false"}
            aria-controls="tabpanel"
            tabindex=${this.tab===r?"0":"-1"}
            @click=${()=>this.tab=r}
          >
            ${t(`tab.${r}`)}
          </button>`)}
      </div>
      <div role="tabpanel" id="tabpanel" aria-labelledby="tab-${this.tab}">
        ${this.tab==="costs"?l`<household-contracts-costs .hass=${this.hass} .t=${t} .locale=${e} .narrow=${this.narrow}></household-contracts-costs>`:l`<household-contracts-overview .hass=${this.hass} .t=${t} .locale=${e} .basePath=${this.basePath()}></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,t=Nt(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} title=${e("panel.menu")} @click=${this.toggleMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${Ks}></path></svg>
            </button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${zs}></path></svg>
            </button>`:p}
        <h1>${e("panel.title")}</h1>
      </header>
      <main @hc-navigate=${r=>this.go(r.detail.path)}>
        ${this.serviceId?l`<household-contracts-service
              .hass=${this.hass}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${t}
              .narrow=${this.narrow}
              @hc-dirty=${r=>this.dirty=r.detail.dirty}
            ></household-contracts-service>`:this.renderStart(t)}
      </main>
      ${this.pendingPath?l`<household-contracts-dialog open .heading=${e("leave.title")} @hc-dialog-cancel=${()=>this.pendingPath=null}>
            <p>${e("leave.question")}</p>
            <div class="buttons">
              <button @click=${()=>this.pendingPath=null}>${e("action.keep_editing")}</button>
              <button class="primary" @click=${this.leave}>${e("action.leave")}</button>
            </div>
          </household-contracts-dialog>`:p}
    `}};function Dn(i,n=!1){n?window.history.replaceState(window.history.state,"",i):window.history.pushState(null,"",i),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}A("household-contracts-panel",Mn);export{Mn as HouseholdContractsPanel,Qe as TABS,Dn as navigate,Mr as serviceOf};
