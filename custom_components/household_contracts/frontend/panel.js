/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var Ie=globalThis,Te=Ie.ShadowRoot&&(Ie.ShadyCSS===void 0||Ie.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ge=Symbol(),Ft=new WeakMap,de=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==Ge)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(Te&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=Ft.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&Ft.set(e,n))}return n}toString(){return this.cssText}},Lt=s=>new de(typeof s=="string"?s:s+"",void 0,Ge),k=(s,...n)=>{let e=s.length===1?s[0]:n.reduce((t,i,r)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[r+1],s[0]);return new de(e,s,Ge)},Ot=(s,n)=>{if(Te)s.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),i=Ie.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,s.appendChild(t)}},Xe=Te?s=>s:s=>s instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return Lt(e)})(s):s;var{is:ii,defineProperty:si,getOwnPropertyDescriptor:ri,getOwnPropertyNames:oi,getOwnPropertySymbols:ai,getPrototypeOf:li}=Object,Pe=globalThis,Nt=Pe.trustedTypes,ci=Nt?Nt.emptyScript:"",di=Pe.reactiveElementPolyfillSupport,ue=(s,n)=>s,Ze={toAttribute(s,n){switch(n){case Boolean:s=s?ci:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,n){let e=s;switch(n){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Bt=(s,n)=>!ii(s,n),Ut={attribute:!0,type:String,converter:Ze,reflect:!1,useDefault:!1,hasChanged:Bt};Symbol.metadata??=Symbol("metadata"),Pe.litPropertyMetadata??=new WeakMap;var L=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=Ut){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(n,t,e);i!==void 0&&si(this.prototype,n,i)}}static getPropertyDescriptor(n,e,t){let{get:i,set:r}=ri(this.prototype,n)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let a=i?.call(this);r?.call(this,o),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Ut}static _$Ei(){if(this.hasOwnProperty(ue("elementProperties")))return;let n=li(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(ue("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ue("properties"))){let e=this.properties,t=[...oi(e),...ai(e)];for(let i of t)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let i of t)e.unshift(Xe(i))}else n!==void 0&&e.push(Xe(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ot(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,t);if(i!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:Ze).toAttribute(e,t.type);this._$Em=n,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(n,e){let t=this.constructor,i=t._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let r=t.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ze;this._$Em=i;let a=o.fromAttribute(e,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,t,i=!1,r){if(n!==void 0){let o=this.constructor;if(i===!1&&(r=this[n]),t??=o.getPropertyOptions(n),!((t.hasChanged??Bt)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(n)&&!this.hasAttribute(o._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:i,wrapped:r},o){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,o??e??this[n]),r!==!0||o!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,r]of t){let{wrapped:o}=r,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};L.elementStyles=[],L.shadowRootOptions={mode:"open"},L[ue("elementProperties")]=new Map,L[ue("finalized")]=new Map,di?.({ReactiveElement:L}),(Pe.reactiveElementVersions??=[]).push("2.1.2");var rt=globalThis,Ht=s=>s,Me=rt.trustedTypes,Vt=Me?Me.createPolicy("lit-html",{createHTML:s=>s}):void 0,jt="$lit$",B=`lit$${Math.random().toFixed(9).slice(2)}$`,Jt="?"+B,ui=`<${Jt}>`,j=document,he=()=>j.createComment(""),me=s=>s===null||typeof s!="object"&&typeof s!="function",ot=Array.isArray,pi=s=>ot(s)||typeof s?.[Symbol.iterator]=="function",Qe=`[ 	
\f\r]`,pe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qt=/-->/g,zt=/>/g,Y=RegExp(`>|${Qe}(?:([^\\s"'>=/]+)(${Qe}*=${Qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Kt=/'/g,Yt=/"/g,Gt=/^(?:script|style|textarea|title)$/i,at=s=>(n,...e)=>({_$litType$:s,strings:n,values:e}),l=at(1),H=at(2),os=at(3),J=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Wt=new WeakMap,W=j.createTreeWalker(j,129);function Xt(s,n){if(!ot(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vt!==void 0?Vt.createHTML(n):n}var hi=(s,n)=>{let e=s.length-1,t=[],i,r=n===2?"<svg>":n===3?"<math>":"",o=pe;for(let a=0;a<e;a++){let c=s[a],d,p,f=-1,g=0;for(;g<c.length&&(o.lastIndex=g,p=o.exec(c),p!==null);)g=o.lastIndex,o===pe?p[1]==="!--"?o=qt:p[1]!==void 0?o=zt:p[2]!==void 0?(Gt.test(p[2])&&(i=RegExp("</"+p[2],"g")),o=Y):p[3]!==void 0&&(o=Y):o===Y?p[0]===">"?(o=i??pe,f=-1):p[1]===void 0?f=-2:(f=o.lastIndex-p[2].length,d=p[1],o=p[3]===void 0?Y:p[3]==='"'?Yt:Kt):o===Yt||o===Kt?o=Y:o===qt||o===zt?o=pe:(o=Y,i=void 0);let m=o===Y&&s[a+1].startsWith("/>")?" ":"";r+=o===pe?c+ui:f>=0?(t.push(d),c.slice(0,f)+jt+c.slice(f)+B+m):c+B+(f===-2?a:m)}return[Xt(s,r+(s[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},fe=class s{constructor({strings:n,_$litType$:e},t){let i;this.parts=[];let r=0,o=0,a=n.length-1,c=this.parts,[d,p]=hi(n,e);if(this.el=s.createElement(d,t),W.currentNode=this.el.content,e===2||e===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(i=W.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let f of i.getAttributeNames())if(f.endsWith(jt)){let g=p[o++],m=i.getAttribute(f).split(B),h=/([.?@])?(.*)/.exec(g);c.push({type:1,index:r,name:h[2],strings:m,ctor:h[1]==="."?tt:h[1]==="?"?nt:h[1]==="@"?it:ie}),i.removeAttribute(f)}else f.startsWith(B)&&(c.push({type:6,index:r}),i.removeAttribute(f));if(Gt.test(i.tagName)){let f=i.textContent.split(B),g=f.length-1;if(g>0){i.textContent=Me?Me.emptyScript:"";for(let m=0;m<g;m++)i.append(f[m],he()),W.nextNode(),c.push({type:2,index:++r});i.append(f[g],he())}}}else if(i.nodeType===8)if(i.data===Jt)c.push({type:2,index:r});else{let f=-1;for(;(f=i.data.indexOf(B,f+1))!==-1;)c.push({type:7,index:r}),f+=B.length-1}r++}}static createElement(n,e){let t=j.createElement("template");return t.innerHTML=n,t}};function ne(s,n,e=s,t){if(n===J)return n;let i=t!==void 0?e._$Co?.[t]:e._$Cl,r=me(n)?void 0:n._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(s),i._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(n=ne(s,i._$AS(s,n.values),i,t)),n}var et=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,i=(n?.creationScope??j).importNode(e,!0);W.currentNode=i;let r=W.nextNode(),o=0,a=0,c=t[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new ge(r,r.nextSibling,this,n):c.type===1?d=new c.ctor(r,c.name,c.strings,this,n):c.type===6&&(d=new st(r,this,n)),this._$AV.push(d),c=t[++a]}o!==c?.index&&(r=W.nextNode(),o++)}return W.currentNode=j,i}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},ge=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,i){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=ne(this,n,e),me(n)?n===u||n==null||n===""?(this._$AH!==u&&this._$AR(),this._$AH=u):n!==this._$AH&&n!==J&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):pi(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==u&&me(this._$AH)?this._$AA.nextSibling.data=n:this.T(j.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,i=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=fe.createElement(Xt(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new et(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(n){let e=Wt.get(n.strings);return e===void 0&&Wt.set(n.strings,e=new fe(n)),e}k(n){ot(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let r of n)i===e.length?e.push(t=new s(this.O(he()),this.O(he()),this,this.options)):t=e[i],t._$AI(r),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=Ht(n).nextSibling;Ht(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},ie=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,i,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=u}_$AI(n,e=this,t,i){let r=this.strings,o=!1;if(r===void 0)n=ne(this,n,e,0),o=!me(n)||n!==this._$AH&&n!==J,o&&(this._$AH=n);else{let a=n,c,d;for(n=r[0],c=0;c<r.length-1;c++)d=ne(this,a[t+c],e,c),d===J&&(d=this._$AH[c]),o||=!me(d)||d!==this._$AH[c],d===u?n=u:n!==u&&(n+=(d??"")+r[c+1]),this._$AH[c]=d}o&&!i&&this.j(n)}j(n){n===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},tt=class extends ie{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===u?void 0:n}},nt=class extends ie{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==u)}},it=class extends ie{constructor(n,e,t,i,r){super(n,e,t,i,r),this.type=5}_$AI(n,e=this){if((n=ne(this,n,e,0)??u)===J)return;let t=this._$AH,i=n===u&&t!==u||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,r=n!==u&&(t===u||i);i&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},st=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){ne(this,n)}};var mi=rt.litHtmlPolyfillSupport;mi?.(fe,ge),(rt.litHtmlVersions??=[]).push("3.3.3");var Zt=(s,n,e)=>{let t=e?.renderBefore??n,i=t._$litPart$;if(i===void 0){let r=e?.renderBefore??null;t._$litPart$=i=new ge(n.insertBefore(he(),r),r,void 0,e??{})}return i._$AI(s),i};var lt=globalThis,_=class extends L{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Zt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return J}};_._$litElement$=!0,_.finalized=!0,lt.litElementHydrateSupport?.({LitElement:_});var fi=lt.litElementPolyfillSupport;fi?.({LitElement:_});(lt.litElementVersions??=[]).push("4.2.2");var V="household_contracts";function De(s){let n=s;return n?.translation_key??n?.code??"unknown_error"}function O(s){return s?.message??String(s)}function Qt(s){return s.callWS({type:`${V}/overview`})}function en(s,n){return s.callWS({type:`${V}/service`,service_id:n})}function ct(s){return s.language?{language:s.language}:{}}function tn(s,n,e){return s.callWS({type:`${V}/validate`,service_id:n,data:e,...ct(s)})}function nn(s,n,e,t){return s.callWS({type:`${V}/save`,service_id:n,data:e,revision:t,...ct(s)})}function sn(s,n){return s.callWS({type:`${V}/costs`,year:n,...ct(s)})}function rn(s,n){return s.connection.subscribeMessage(n,{type:`${V}/subscribe`})}function E(s,n){customElements.get(s)||customElements.define(s,n)}var gi="component.household_contracts.config_panel.";function on(s){return(n,e)=>(s?s(gi+n,e):"")||n}function an(s,n){return!!n&&s!==n}function dt(s){return s?.locale?.language||s?.language||"en"}function y(s,n){if(!s)return"–";let e=new Date(`${s}T00:00:00Z`);return Number.isNaN(e.getTime())?s:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function R(s,n,e,t=2){if(s==null||s==="")return"–";let i=typeof s=="number"?s:Number(s);if(!Number.isFinite(i))return String(s);let r={minimumFractionDigits:Math.min(2,t),maximumFractionDigits:t};n&&(r.style="currency",r.currency=n);try{return new Intl.NumberFormat(e,r).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(i)}}function N(s,n){if(s==null||s==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(s);if(!e)return s;let t=new Intl.NumberFormat(n).formatToParts(1234.5),i=t.find(a=>a.type==="group")?.value??",",r=t.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${o}${e[3]?r+e[3]:""}`}function ve(s,n="short"){let e=new Intl.DateTimeFormat(s,{month:n,timeZone:"UTC"});return Array.from({length:12},(t,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function ln(s,n){return s===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(s/100)}function cn(s,n,e){if(s===null)return"–";let t=R(Math.abs(s),n,e);return Math.abs(s)<.005?t:`${s>0?"+":"−"}${t}`}function ut(s,n,e){if(s===null)return"–";let t=Math.abs(s)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(s);return n?`${i} ${n}`:i}function un(s,n){if(!n.dirty||!s||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(s,n.origin)}catch{return!1}return e.origin!==n.origin?!1:dn(e.pathname)!==dn(n.currentPath)}function pn(s,n,e){return s&&n!==null&&n!==e}function dn(s){return s.length>1&&s.endsWith("/")?s.slice(0,-1):s}var Fe=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(t=>t!==n&&t!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var A=k`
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
`;var hn=["energy_water","telecommunication","insurance","other"],vi="electricity_feed_in",bi=new Set(["electricity","electricity_feed_in","gas","heat","water"]),$i=new Set(["internet","mobile"]),yi={contract:0,price:0,meter:0};function S(s){return typeof s=="number"&&Number.isFinite(s)?s:null}function be(s){return S(s)??0}function fn(s){return bi.has(s)?"energy_water":$i.has(s)?"telecommunication":s==="insurance"?"insurance":"other"}function se(s){if(!s)return null;let n=S(s.fixed),e=S(s.consumption_costs),t=S(s.bonuses),i=S(s.total)??(n===null&&e===null?null:(n??0)+(e??0)),r=S(s.total_after_bonuses)??(i===null?null:i-(t??0)),o={contract:be(s.days_without_contract),price:be(s.days_without_price),meter:be(s.days_without_meter)},a=typeof s.complete=="boolean"?s.complete:o.contract+o.price+o.meter===0&&be(s.incomplete_months)===0;return{fixed:n,consumptionCosts:e,bonuses:t,total:i,totalAfterBonuses:r,consumption:S(s.consumption),complete:a,missing:o}}var ye={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:yi};function G(s,n,e=1){return s===null&&n===null?null:(s??0)+e*(n??0)}function $e(s,n=[]){if(s.every(t=>t===null))return null;let e=ye;return s.forEach((t,i)=>{let r=t??{...ye,complete:!1},o=n[i]??1;e={fixed:G(e.fixed,r.fixed,o),consumptionCosts:G(e.consumptionCosts,r.consumptionCosts,o),bonuses:G(e.bonuses,r.bonuses,o),total:G(e.total,r.total,o),totalAfterBonuses:G(e.totalAfterBonuses,r.totalAfterBonuses,o),consumption:G(e.consumption,r.consumption,o),complete:e.complete&&r.complete,missing:{contract:e.missing.contract+r.missing.contract,price:e.missing.price+r.missing.price,meter:e.missing.meter+r.missing.meter}}}),e}function pt(s,n=[]){return{expectedBonuses:s.reduce((e,t,i)=>e+(n[i]??1)*t.expectedBonuses,0),year:$e(s.map(e=>e.year),n)??ye,soFar:$e(s.map(e=>e.soFar),n),previous:$e(s.map(e=>e.previous),n),previousSoFar:$e(s.map(e=>e.previousSoFar),n)}}function gn(s){let n=s.kind==="mixed"||s.kind==="projected"?s.kind:"actual";return{month:s.month,kind:n,figures:se(s)??ye,consumption:S(s.consumption),projection:s.projection??null,previous:se(s.previous)}}function xi(s,n){let e=(s.months??[]).map(gn).sort((a,c)=>a.month-c.month),t=s.income??s.category===vi,i={...se(s.totals)??$e(e.map(a=>a.figures))??ye},r=S(s.incomplete_months)??S(s.totals?.incomplete_months)??e.filter(a=>!a.figures.complete).length,o=S(s.expected_total);return n&&o!==null&&(i.total=o,i.totalAfterBonuses=o-(i.bonuses??0)),{id:s.service_id,name:s.name,category:s.category,group:t?"income":s.group??fn(s.category),unit:s.unit??null,meter:s.meter??e.some(a=>a.consumption!==null),income:t,year:i,soFar:n?se(s.so_far):null,previous:se(s.previous),previousSoFar:n?se(s.previous_so_far):null,consumption:i.consumption??_i(e.map(a=>a.consumption)),averageUnitPrice:S(s.average_unit_price),incompleteMonths:r,expectedBonuses:(s.expected_bonuses??[]).reduce((a,c)=>a+be(c.amount),0),months:e}}function _i(s){return s.reduce((n,e)=>G(n,e),null)}function vn(s){let n=!!s.current,e=(s.services??[]).map(g=>xi(g,n)),t=(g,m)=>g.name.localeCompare(m.name),i=(g,m)=>({key:g,rows:m.sort(t),...pt(m)}),r=g=>{let m=hn.indexOf(g);return m<0?hn.length:m},o=new Map;for(let g of e.filter(m=>!m.income))o.set(g.group,[...o.get(g.group)??[],g]);let a=[...o.entries()].sort(([g],[m])=>r(g)-r(m)).map(([g,m])=>i(g,m)),c=e.filter(g=>g.income),d=c.length?i("income",c):null,p=pt(a),f=d?pt([p,d],[1,-1]):p;return{year:s.year,today:s.today,currency:s.currency??void 0,current:n,firstYear:Math.min(S(s.first_year)??s.year,s.year),blocks:a,income:d,costs:p,net:f,services:e}}function oe(s,n){return s?n==="after"?s.totalAfterBonuses:s.total:null}function xe(s,n,e){let t=oe(s,e),i=oe(n,e);if(t===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let r=t-i;return{previous:i,delta:r,percent:Math.abs(i)<.005?null:r/Math.abs(i)*100,complete:!!(s?.complete&&n?.complete)}}function bn(s,n){let e=[];for(let t=n;t>=Math.min(s,n);t-=1)e.push(t);return e}function re(s,n,e){if(e===1){let t=n.lastIndexOf("."),i=`${n.slice(0,t)}_one${n.slice(t)}`,r=s(i,{count:e});if(r!==i)return r}return s(n,{count:e})}function q(s,n,e=0,t=!1){if(!n||n.complete)return"";let i=[];return t&&i.push(s("costs.missing.projection")),n.missing.contract&&i.push(re(s,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(re(s,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(re(s,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(re(s,"costs.missing.months",e)),i.length||i.push(s("costs.missing.other")),`${s("costs.incomplete")}: ${i.join(", ")}`}function $n(s,n){let e=n?s.services.filter(i=>i.id===n):s.services,t=[];for(let i=1;i<=12;i+=1){let r=0,o=0,a=0,c=null,d=null,p="actual",f=!0;for(let g of e){let m=g.months.find($=>$.month===i);if(!m)continue;(m.kind==="projected"||m.kind==="mixed"&&p==="actual")&&(p=m.kind),f&&=m.figures.complete,g.income?a+=m.figures.total??0:(r+=m.figures.fixed??0,o+=m.figures.consumptionCosts??0);let h=m.previous?.total;h!=null&&(g.income?d=(d??0)+h:c=(c??0)+h)}e.every(g=>g.income)&&d!==null&&(c=-d),t.push({month:i,fixed:r,consumption:o,income:a,previous:c,kind:p,complete:f})}return t}function wi(s,n=4){if(!(s>0))return 1;let e=s/n,t=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(r=>r*t>=e)??10)*t}function yn(s,n=720,e=260){let o=n-64-8,a=e-12-24,c=Math.max(0,...s.map(b=>Math.max(b.fixed+b.consumption,b.previous??0))),d=Math.min(0,...s.map(b=>Math.min(-b.income,b.previous??0))),p=wi(c-d||1),f=Math.max(p,Math.ceil(c/p-1e-9)*p),g=d<0?Math.max(Math.floor(d/p+1e-9)*p,d-p/4):0,m=a/(f-g),h=b=>12+(f-b)*m,$=[];for(let b=Math.ceil(g/p-1e-9)*p;b<=f+p/2;b+=p)$.push({value:I(b)||0,y:I(h(b))});let C=o/12,M=Math.max(4,C*.6),w=s.map((b,U)=>{let v=I(64+U*C+(C-M)/2),x=h(Math.max(0,b.fixed)),D=h(Math.max(0,b.fixed)+Math.max(0,b.consumption));return{month:b.month,x:v,width:I(M),fixed:{y:I(x),height:I(h(0)-x)},consumption:{y:I(D),height:I(x-D)},income:{y:I(h(0)),height:I(h(-Math.max(0,b.income))-h(0))},hatched:b.kind!=="actual",mixed:b.kind==="mixed"}}),K=s.map((b,U)=>b.previous===null?null:{x:I(64+U*C+C/2),y:I(h(b.previous))});return{width:n,height:e,left:64,top:12,plotWidth:o,plotHeight:a,zero:I(h(0)),ticks:$,bars:w,line:K}}function I(s){return Math.round(s*100)/100}function xn(s){let n="",e=!1;for(let t of s){if(!t){e=!1;continue}n+=`${e?"L":"M"}${t.x} ${t.y}`,e=!0}return n}var mn=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","bonuses","total","total_after_bonuses","consumption","unit","previous_total","currency"];function _n(s){return`household-costs-${s}.csv`}function wn(s,n){let e=new Intl.NumberFormat(n).formatToParts(1.5).find(a=>a.type==="decimal")?.value??".",t=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return ki(a).replace(".",e);let c=String(a),d=/^[=+@]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},r=[mn.join(t)],o=[...s.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=[...a.months??[]].sort((d,p)=>d.month-p.month);for(let d of c){let p=gn(d),f={year:s.year,month:`${s.year}-${String(d.month).padStart(2,"0")}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??fn(a.category),kind:p.kind,complete:p.figures.complete?"yes":"no",days:S(d.days),days_without_contract:S(d.days_without_contract),days_without_price:S(d.days_without_price),days_without_meter:S(d.days_without_meter),fixed:p.figures.fixed,consumption_costs:p.figures.consumptionCosts,bonuses:p.figures.bonuses,total:p.figures.total,total_after_bonuses:p.figures.totalAfterBonuses,consumption:p.consumption,unit:a.unit??null,previous_total:p.previous?.total??null,currency:s.currency??null};r.push(mn.map(g=>i(f[g])).join(t))}}return`${r.join(`\r
`)}\r
`}function ki(s){let n=s.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var kn=k`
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
`;function ht(s,n,e,t,i){return n.height<=0?u:H`<rect class=${t} x=${s} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":u}></rect>`}function Le(s,n=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${s} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":u}></rect>
  </svg>`}function Si(){return H`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function Sn(s){let{months:n,t:e,locale:t,currency:i}=s,r=yn(n),o=ve(t),a=ve(t,"long"),c=h=>R(h,i,t),d=h=>R(h,i,t,0).replace(/[.,]00(?=\D*$)/,""),p=n.some(h=>h.previous!==null),f=n.some(h=>h.kind!=="actual"),g=r.left+r.plotWidth,m=r.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:s.title})}</figcaption>
    <svg viewBox="0 0 ${r.width} ${r.height}" aria-hidden="true" focusable="false">
      <defs>${Si()}</defs>
      ${r.ticks.map(h=>H`<line class=${h.value===0?"axis":"grid"} x1=${r.left} x2=${g} y1=${h.y} y2=${h.y}></line>
          <text x=${r.left-6} y=${h.y+4} text-anchor="end">${d(h.value)}</text>`)}
      ${r.bars.map((h,$)=>H`<g>
          ${ht(h.x,h.fixed,h.width,"fixed",h.hatched)}
          ${ht(h.x,h.consumption,h.width,"consumption",h.hatched)}
          ${ht(h.x,h.income,h.width,"income",h.hatched)}
          ${n[$].complete?u:H`<circle class="incomplete" cx=${h.x+h.width/2} cy=${Math.min(h.consumption.y,h.fixed.y,r.zero)-6} r="3"></circle>`}
          <text x=${r.left+$*m+m/2} y=${r.height-6} text-anchor="middle">${o[$]}</text>
        </g>`)}
      ${p?H`<path class="previous" d=${xn(r.line)}></path>
          ${r.line.map(h=>h?H`<circle class="previous-dot" cx=${h.x} cy=${h.y} r="2.5"></circle>`:u)}`:u}
    </svg>
    <ul class="legend">
      <li>${Le("fixed")}${e("costs.column.fixed")}</li>
      <li>${Le("consumption")}${e("costs.column.consumption_costs")}</li>
      ${s.hasIncome?l`<li>${Le("income")}${e("costs.income")}</li>`:u}
      ${f?l`<li>${Le("consumption",!0)}${e("costs.chart.projected")}</li>`:u}
      ${p?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17" style="stroke:var(--primary-text-color);stroke-width:2;stroke-dasharray:5 3;fill:none"></path></svg>${e("costs.column.previous")}
          </li>`:u}
      ${n.some(h=>!h.complete)?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="3" style="fill:var(--warning-color, #ffa600)"></circle></svg>${e("costs.incomplete")}
          </li>`:u}
    </ul>
    <table class="visually-hidden">
      <caption>${e("costs.chart.values",{name:s.title})}</caption>
      <thead>
        <tr>
          <th scope="col">${e("costs.column.month")}</th>
          <th scope="col">${e("costs.column.fixed")}</th>
          <th scope="col">${e("costs.column.consumption_costs")}</th>
          ${s.hasIncome?l`<th scope="col">${e("costs.income")}</th>`:u}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.map((h,$)=>l`<tr>
            <th scope="row">${a[$]}</th>
            <td>${c(h.fixed)}</td>
            <td>${c(h.consumption)}</td>
            ${s.hasIncome?l`<td>${c(h.income)}</td>`:u}
            <td>${c(h.previous)}</td>
            <td>${[e(`costs.kind.${h.kind}`),h.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
  </figure>`}var Ci=/^(\d{4})-(\d{2})-(\d{2})$/;function Cn(s){if(typeof s!="string")return!1;let n=Ci.exec(s);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===s:!1}function mt(s){let[n,e,t]=s.split("-").map(Number);return new Date(Date.UTC(n,e-1,t))}function En(s){return s.toISOString().slice(0,10)}function z(s,n){let e=mt(s);return e.setUTCDate(e.getUTCDate()+n),En(e)}function _e(s,n){let[e,t,i]=s.split("-").map(Number),r=e*12+(t-1)+n,o=Math.floor(r/12),a=r-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return En(new Date(Date.UTC(o,a,Math.min(i,c))))}function Oe(s,n){return Math.round((mt(n).getTime()-mt(s).getTime())/864e5)}function Ne(s=new Date){let n=s.getFullYear(),e=String(s.getMonth()+1).padStart(2,"0"),t=String(s.getDate()).padStart(2,"0");return`${n}-${e}-${t}`}function ft(...s){let n=null;for(let e of s)e&&(n===null||e>n)&&(n=e);return n}function Rn(...s){let n=null;for(let e of s)e&&(n===null||e<n)&&(n=e);return n}var An=["fixed","consumption_costs","bonuses","total"];function gt(s,n,e){return s?n==="fixed"?s.fixed:n==="consumption_costs"?s.consumptionCosts:n==="bonuses"?s.bonuses:oe(s,e):null}var vt=class extends _{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.narrow=!1,this.currentYear=Number(Ne().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[A,kn,k`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let t=++this.request;this.loading=!0;try{let i=await sn(this.hass,e);if(t!==this.request)return;this.result=i,this.view=vn(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(r=>r.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(t!==this.request)return;this.error=O(i)}finally{t===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result)return;let e=new Blob([wn(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=_n(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),0)}money(e){return R(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:u}render(){let e=this.t,t=this.view,i=bn(t?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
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
      ${this.loading?l`<p class="muted" role="status" style="margin:0">${e("common.loading")}</p>`:u}
      ${this.error?l`<div class="card error-text" role="alert">${this.error}</div>`:u}
      ${t&&!this.error?this.renderYear(t):u}
    </div>`}renderYear(e){let t=this.t;if(!e.services.length)return l`<p>${t("costs.no_services")}</p>`;let i=e.services.find(r=>r.id===this.selected)??null;return l`
      ${e.current?l`<p class="muted" style="margin:0">
            ${t("costs.current_note",{date:y(e.today,this.locale)})}
          </p>`:u}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${t("costs.table_title",{year:e.year})}</h2>
        <div class="scroll">${this.renderTable(e)}</div>
      </section>
      ${i?this.renderMonths(e,i):u}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?t("costs.chart.service",{name:i.name}):t("costs.chart.household")}</h2>
          ${i?l`<button class="small" @click=${()=>this.selected=null}>${t("costs.chart.show_household")}</button>`:u}
        </div>
        ${Sn({months:$n(e,i?.id??null),t,locale:this.locale,currency:e.currency,title:i?.name??t("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let t=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${t("costs.column.service")}</th>
          ${An.map(r=>l`<th class="num" scope="col">
              ${t(`costs.column.${r}`)}
              ${r==="total"&&i?l`<span class="sub">${t("costs.so_far")} / ${t("costs.expected_year_end")}</span>`:u}
            </th>`)}
          <th class="num" scope="col">${t("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${t("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(r=>this.renderBlock(e,r,t(`costs.group.${r.key}`),t("costs.subtotal",{name:t(`costs.group.${r.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,t("costs.income"),t("costs.income_total"),!0):u}
      <tfoot>
        ${e.income?this.renderTotalRow(e,t("costs.household_costs"),e.costs,""):u}
        ${e.income?this.renderTotalRow(e,t("costs.income"),e.income,"",!0):u}
        ${this.renderTotalRow(e,e.income?t("costs.household_net"):t("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,t,i,r,o=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${t.rows.map(a=>this.renderServiceRow(e,a))}
      ${t.rows.length>1?this.renderTotalRow(e,r,t,"subtotal",o):u}
    </tbody>`}renderServiceRow(e,t){let i=this.t,r=this.selected===t.id,o=e.current?t.soFar?.consumption??null:t.consumption,a=t.averageUnitPrice;return l`<tr class=${r?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${r?"true":"false"} aria-controls="months" @click=${()=>this.toggle(t)}>
          ${t.name}
        </button>
        ${t.meter&&o!==null?l`<span class="sub">
              ${ut(o,t.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:R(a,e.currency,this.locale,4),unit:t.unit??""})}`:u}
            </span>`:u}
        ${t.incompleteMonths?l`<span class="sub">${re(i,"costs.months.incomplete",t.incompleteMonths)}</span>`:u}
      </th>
      ${this.renderFigures(e,t,t.incompleteMonths,t.income)}
    </tr>`}renderTotalRow(e,t,i,r,o=!1){return l`<tr class=${r}>
      <th class="name" scope="row">${t}</th>
      ${this.renderFigures(e,i,0,o)}
    </tr>`}renderFigures(e,t,i,r){let o=this.t,a=this.basis,c=An.map(f=>{let g=f==="total"?this.mark(q(o,e.current?t.soFar:t.year,i)):u;if(!e.current)return l`<td class="num">${this.money(gt(t.year,f,a))}${g}</td>`;let m=f==="total"?this.mark(q(o,t.year,i)):u,h=f==="bonuses"?t.expectedBonuses||null:gt(t.year,f,a),$=h===null?f==="bonuses"?u:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(f==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(h)})}${m}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(gt(t.soFar,f,a))}${g}</span>
        ${$}
      </td>`});if(!e.current){let f=xe(t.year,t.previous,a);return l`${c}
        <td class="num">${this.money(f.previous)}${this.mark(q(o,t.previous))}</td>
        <td class="num">${this.renderDelta(f,r)}</td>`}let d=xe(t.soFar,t.previousSoFar,a),p=xe(t.year,t.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(q(o,t.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(p.previous)})}${this.mark(q(o,t.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,r)}</span>
        <span class="line sub expected">${this.renderDelta(p,r)}</span>
      </td>`}renderDelta(e,t=!1){let i=this.t;if(e.delta===null)return l`–`;let r=t?-e.delta:e.delta,o=r>.005?"up":r<-.005?"down":"",a=ln(e.percent,this.locale);return l`<span class=${o}>${cn(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?u:this.mark(i("costs.comparison_incomplete"))}`}renderMonths(e,t){let i=this.t,r=ve(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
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
              ${t.meter?l`<th class="num" scope="col">${i("costs.column.consumption")}</th>`:u}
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
    </section>`}renderMonth(e,t,i){let r=this.t,o=this.basis,a=t.figures,c=t.kind!=="actual",d=c?"num expected":"num",p=t.kind==="projected"&&(t.projection==="unavailable"||t.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${i}
        ${c?l`<span class="sub expected">${r(`costs.kind.${t.kind}`)}</span>`:u}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${d}>${ut(t.consumption,e.unit,this.locale)}</td>`:u}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(oe(a,o))}${this.mark(q(r,a,0,p))}</td>
      <td class="num">${this.money(oe(t.previous,o))}${this.mark(q(r,t.previous))}</td>
      <td class="num">${this.renderDelta(xe(a,t.previous,o),e.income)}</td>
    </tr>`}};E("household-contracts-costs",vt);var bt=class extends _{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[A,k`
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
    </dialog>`}updated(n){if(!n.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(n){n.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};E("household-contracts-dialog",bt);var In=/^-?\d+(\.\d+)?$/;function Z(s){if(!In.test(s))return null;let n=s.startsWith("-"),e=n?s.slice(1):s,[t,i=""]=e.split("."),r=BigInt(t+i);return{coef:n?-r:r,scale:i.length}}function we(s){let n=s.coef<0n,e=(n?-s.coef:s.coef).toString(),t=s.scale;for(;t>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),t-=1;t>0&&e==="0"&&(t=0),e=e.padStart(t+1,"0");let i=e.slice(0,e.length-t),r=e.slice(e.length-t);return(n&&e.replace(/0/g,"")!==""?"-":"")+(r?`${i}.${r}`:i)}function Ue(s){let n=Z(s);if(n===null)return 0;let e=we(n),t=e.indexOf(".");return t<0?0:e.length-t-1}function X(s){return 10n**BigInt(s)}function $t(s,n,e){let t=s*X(e),i=n;i<0n&&(t=-t,i=-i);let r=t<0n,o=r?-t:t,a=o/i,d=o%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:r?-a:a,scale:e}}function Ei(s,n){return s.scale<=n?s:$t(s.coef,X(s.scale),n)}function Tn(s,n,e=6){let t=Z(s),i=Z(n);if(t===null||i===null)return null;let r=X(2+i.scale)+i.coef,o=t.coef*r,a=X(t.scale+i.scale+2);return we($t(o,a,e))}function Pn(s,n,e=10){let t=Z(s),i=Z(n);if(t===null||i===null)return null;let r=X(2+i.scale)+i.coef;if(r===0n)return null;let o=t.coef*X(2+i.scale),a=r*X(t.scale);return we($t(o,a,e))}function Q(s){let n=s.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let t=n.replace(",","."),i=t.startsWith(".")?`0${t}`:t.replace(/^-\./,"-0.");if(!In.test(i))return null;let r=Z(i);return r===null?null:we(r)}function Be(s,n=6){let e=Z(s);return e===null?s:we(Ei(e,n))}var Mn=["price_period","notice","bonus","advance"],ae={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances"};function Se(s){return Mn.includes(s.kind)?`contract:${s.contract}/${s.kind}:${s.index}`:`${s.kind}:${s.index}`}function P(s){return JSON.parse(JSON.stringify(s))}function He(s){return Array.isArray(s)?`[${s.map(He).join(",")}]`:s!==null&&typeof s=="object"?`{${Object.entries(s).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${JSON.stringify(e)}:${He(t)}`).join(",")}}`:JSON.stringify(s)??"null"}function yt(s,n){return s===null||n===null?!1:He(s)!==He(n)}function Dn(s){return{...s,price_periods:s.price_periods??[],notices:s.notices??[],bonuses:s.bonuses??[],advances:s.advances??[]}}function Fn(s){let n=P(s);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(Dn),n}function xt(s,n){let e=ae[n.kind];if(Mn.includes(n.kind)){let t=s.contracts[n.contract??-1];if(!t)throw new RangeError(`no contract ${n.contract}`);return t[e]}return s[e]}function ee(s,n){try{return xt(s,n)[n.index]}catch{return}}function Ce(s,n,e){let t=P(s),i=xt(t,n),r=n.kind==="contract"?Dn(e):e,o=n.index;return o<0||o>=i.length?(i.push(P(r)),o=i.length-1):i[o]=P(r),{data:t,ref:{...n,index:o}}}function Ln(s,n){let e=ee(s,n);if(!e)return{};if(n.kind==="contract"){let t=e;return{price_periods:t.price_periods.length,notices:t.notices.length,bonuses:t.bonuses.length,advances:t.advances.length}}if(n.kind==="price_period"){let t=e,i=s.contracts[n.contract??-1],r=t.period_id?i.notices.filter(o=>o.period_id===t.period_id).length:0;return{components:t.components.length,linked_notices:r}}return{}}function On(s,n){let e=P(s),t=xt(e,n),[i]=t.splice(n.index,1);if(n.kind==="price_period"&&i){let r=i.period_id;if(r)for(let o of e.contracts[n.contract??-1].notices)o.period_id===r&&(o.period_id=null)}return e}function Ri(s){return s.first_term_end?s.first_term_end:s.minimum_term&&s.start?z(_e(s.start,s.minimum_term),-1):null}function F(s){return s.end?s.end:s.renewal==="none"?Ri(s):null}function Nn(s,n){let e=F(s);return!!(n&&e&&n>e)}function Un(s,n){let e=F(s);return!e||!n.valid_from?!1:(n.in_arrears?_e(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}var Ai=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Bn(s){return!F(s)}function Ii(s,n){let e=n??F(s);if(!e)throw new Error("end_required");let t={supplier:s.supplier,start:z(e,1),renewal:s.renewal,price_periods:[],notices:[],bonuses:[],advances:[]};for(let i of Ai){let r=s[i];r!=null&&(t[i]=P(r))}return t}function Hn(s,n,e){let t=P(s),i=t.contracts[n];if(!i)throw new RangeError(`no contract ${n}`);if(!F(i)){if(!e)throw new Error("end_required");i.end=e}let r=Ii(i),o=Ce(t,{kind:"contract",index:-1},r);return t=o.data,{data:t,ref:o.ref}}function Ti(s,n){return{valid_from:n,valid_to:null,components:s.components.map(t=>{let{gross:i,includes_tax:r,...o}=P(t);return t.includes_tax&&t.gross!==void 0?{...o,gross:t.gross,includes_tax:!0}:o}),source_ref:null}}function Vn(s,n,e,t){let i=ee(s,{kind:"price_period",contract:n,index:e});if(!i)throw new RangeError(`no price period ${e}`);return Ce(s,{kind:"price_period",contract:n,index:-1},Ti(i,t))}function Ve(s,n){if(!n)return null;let e=null;for(let t of s)t.valid_from<=n&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e?e.rate:null}function Ee(s,n){let e=s.taxed!==!1;if(s.includes_tax&&s.gross!==void 0)return e?{net:n===null?null:Pn(s.gross,n),gross:s.gross}:{net:s.gross,gross:s.gross};let t=s.net??null;return t===null?{net:null,gross:null}:e?{net:t,gross:n===null?null:Tn(t,n,6)}:{net:t,gross:t}}function qe(s,n,e){let t=Ee(s,e);return(n==="gross"?t.gross:t.net)??""}function qn(s,n,e,t){let i=Q(e);if(i===null)return null;let{net:r,gross:o,includes_tax:a,...c}=s;return Q(qe(s,n,t))===i?P(s):n==="gross"&&s.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function _t(s){let n=P(s);for(let e of n.contracts)for(let t of e.price_periods)t.components=t.components.map(i=>{let{gross:r,includes_tax:o,net:a,...c}=i;return o&&r!==void 0?{...c,gross:r,includes_tax:!0}:a===void 0?c:{...c,net:a}});return n}function wt(s){return s.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function kt(s,n){let e=wt(s);if(e.length===0)return null;let t=null;for(let i of e)s.contracts[i].start<=n&&(t=i);return t??e[0]}var Pi=200,St=100,Mi=3650,Ct=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],Di=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Fi=["indefinite","fixed","none"],Kn=["days","weeks","months"],Li=["full","restricted","energy_only","fixed_price"],Oi=["energy_de","telecom_de","window","none"],Ni=["keep","switched","cancelled"],Ui=["increase","decrease","terms"],zn=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Bi=["per_day","per_month","per_year"],Hi=[1,2,3,6,12],Re=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check"],te={name:"source_ref",type:"text",max:Pi},ze={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},te],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},te],contract:[{name:"supplier",type:"text",required:!0,max:St},{name:"tariff",type:"text",max:St},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:Fi},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:s=>s.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:s=>s.renewal==="fixed"},{name:"guarantee_type",type:"select",options:Li,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:Oi,empty:!0},{name:"special_window",type:"duration",visible:s=>s.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:Ni,empty:!0},{name:"lead_days",type:"lead_days"},te],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},te],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:Ui},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},te],bonus:[{name:"label",type:"text",required:!0,max:St},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},te],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:Hi},{name:"in_arrears",type:"boolean"},te]};function Yn(s,n={}){let e=n.day??"";switch(s){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null}}}function Vi(s,n){return s==null?"":String(s).replace(".",n)}function Wn(s,n,e="."){let t={},i=n;for(let r of ze[s]){let o=i[r.name];switch(r.type){case"boolean":t[r.name]=o===!0;break;case"tristate":t[r.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":t[r.name]=Vi(o,e);break;case"duration":{let a=o;t[r.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};t[r.name]=Object.fromEntries(Re.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:t[r.name]=o==null?"":String(o)}}return t}function qi(s,n){return s.visible?s.visible(n):!0}function jn(s,n,e){let t=P(n),i=[];for(let r of ze[s]){if(r.type==="components")continue;if(!qi(r,e)){t[r.name]=null;continue}let o=e[r.name];switch(r.type){case"text":{let a=String(o??"").trim();r.max!==void 0&&a.length>r.max&&i.push({field:r.name,code:"text_too_long"}),t[r.name]=a===""?null:a;break}case"date":{let a=String(o??"");a!==""&&!Cn(a)&&i.push({field:r.name,code:"invalid_value"}),t[r.name]=a===""?null:a;break}case"integer":{let a=String(o??"").trim();if(a===""){t[r.name]=null;break}let c=Number(a);Number.isInteger(c)?((r.min!==void 0&&c<r.min||r.max!==void 0&&c>r.max)&&i.push({field:r.name,code:"invalid_value"}),t[r.name]=c):(i.push({field:r.name,code:"invalid_value"}),t[r.name]=null);break}case"decimal":{let a=String(o??"").trim();if(a===""){t[r.name]=null;break}let c=Q(a);c===null?(i.push({field:r.name,code:"invalid_value"}),t[r.name]=null):(Ue(c)>6&&i.push({field:r.name,code:"too_many_decimals"}),t[r.name]=c);break}case"select":{let a=String(o??""),c=r.options?.find(d=>String(d)===a);t[r.name]=a===""?null:c??a;break}case"boolean":t[r.name]=o===!0;break;case"tristate":t[r.name]=o==="yes"?!0:o==="no"?!1:null;break;case"duration":{let a=o??{},c=String(a.number??"").trim();if(c===""){t[r.name]=null;break}let d=Number(c);(!Number.isInteger(d)||d<0)&&i.push({field:r.name,code:"invalid_value"});let p=n[r.name];t[r.name]={...p??{},number:Number.isInteger(d)?d:0,unit:a.unit||"months"};break}case"lead_days":{let a=o??{},c=n[r.name]??{},d={};for(let[p,f]of Object.entries(c))Re.includes(p)||(d[p]=f);for(let p of Re){let f=String(a[p]??"").trim();if(f==="")continue;let g=Number(f);if(!Number.isInteger(g)||g<0||g>Mi){i.push({field:r.name,code:"invalid_value"});continue}d[p]=g}t[r.name]=d;break}}r.required&&(t[r.name]===null||t[r.name]==="")&&(i.some(a=>a.field===r.name)||i.push({field:r.name,code:"required"}))}return{item:t,problems:i}}function le(s){return s==="unit_price"?["per_unit"]:Bi}function Ke(s){return Di.has(s)?zn:zn.filter(n=>n!=="unit_price")}var Jn="/config/integrations/integration/household_contracts",Et=class extends _{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[A,k`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Qt(this.hass),this.error=null}catch(e){this.error=O(e)}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${this.error}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.result.services??[],i=Ki(t);return l`<div class="page">
      <div class="head">
        <p class="muted" style="margin:0">${e("overview.intro")}</p>
        <a class="button" href=${zi(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${t.length===0?l`<p>${e("overview.no_services")}</p>`:u}
      ${i.map(([r,o])=>l`<section aria-labelledby="cat-${r}">
          <h2 id="cat-${r}" style="margin-bottom:8px">${e(`category.${r}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let t=this.t,i=this.locale,r=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(m=>m!=="period_gap"&&m!=="contract_gap").length,p=e.price,f=p?.unit??null,g=e.balance?.balance;return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${m=>this.open(m,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?l`<span class="badge">${t("overview.meter")}</span>`:u}
      </div>
      <div class="badges">
        ${e.readable===!1?l`<span class="badge error">${t("overview.unreadable")}</span>`:o?u:l`<span class="badge warning">${t("overview.no_contract")}</span>`}
        ${c>0?l`<span class="badge error">${t("overview.gaps",{count:c})}</span>`:u}
        ${d>0?l`<span class="badge error">${t("overview.issues",{count:d})}</span>`:u}
        ${e.open_deadlines?l`<span class="badge">${t("overview.open_deadlines",{count:e.open_deadlines})}</span>`:u}
      </div>
      <dl>
        ${o?l`<dt>${t("overview.contract")}</dt>
              <dd>${o.tariff?`${o.supplier} ${o.tariff}`:o.supplier}</dd>
              <dt>${t("overview.runs")}</dt>
              <dd>${y(o.start,i)} – ${o.end?y(o.end,i):t("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${t("overview.next_possible_end")}</dt><dd>${y(o.next_possible_end,i)}</dd>`:u}
              ${o.guarantee_until?l`<dt>${t("contract.guarantee")}</dt><dd>${t("common.until_date",{date:y(o.guarantee_until,i)})}</dd>`:u}`:u}
        ${a?l`<dt>${t("overview.next_deadline")}</dt>
              <dd>${y(a.date,i)}, ${t(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${t("deadline.overdue")}</span>`:u}</dd>`:u}
        ${typeof p?.gross_per_unit=="number"?l`<dt>${t("overview.price_unit")}</dt><dd>${R(p.gross_per_unit,r,i,4)}${f?` / ${f}`:""}</dd>`:u}
        ${typeof p?.fixed_per_year=="number"?l`<dt>${t("overview.price_year")}</dt><dd>${R(p.fixed_per_year,r,i)}</dd>`:u}
        ${typeof g=="number"?l`<dt>${t("overview.balance")}</dt><dd>${R(g,r,i)}</dd>`:u}
      </dl>
    </a>`}open(e,t){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(t.service_id)}`},bubbles:!0,composed:!0})))}};function zi(s){return s?`${Jn}#config_entry=${encodeURIComponent(s)}`:Jn}function Ki(s){let n=new Map;for(let t of s){let i=n.get(t.category)??[];i.push(t),n.set(t.category,i)}let e=t=>{let i=Ct.indexOf(t);return i<0?Ct.length:i};return[...n.entries()].sort(([t],[i])=>e(t)-e(i)).map(([t,i])=>[t,i.sort((r,o)=>r.name.localeCompare(o.name))])}E("household-contracts-overview",Et);var Yi=/^([^[\]]+)((?:\[\d+\])*)$/;function Wi(s){let n=[];for(let e of s.split(".")){if(e==="")continue;let t=Yi.exec(e);if(!t){n.push({name:e});continue}let i=[...t[2].matchAll(/\[(\d+)\]/g)].map(r=>Number(r[1]));if(i.length===0)n.push({name:t[1]});else{n.push({name:t[1],index:i[0]});for(let r of i.slice(1))n.push({name:"",index:r})}}return n}var Ye=Object.fromEntries(Object.entries(ae).map(([s,n])=>[n,s])),ji=new Set(["net","gross","includes_tax"]);function Gn(s){if(s.length===0)return null;let[n,e]=s;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let t=ji.has(e.name)?"amount":e.name;return`components[${n.index}].${t}`}return n.name}function We(s){let n=Wi(s),[e,t]=n;if(!e||e.index===void 0||!(e.name in Ye))return{ref:null,field:e?e.name:null};let i=Ye[e.name];if(i==="contract"&&t&&t.index!==void 0&&t.name in Ye){let r=Ye[t.name];if(r!=="contract"&&r!=="tax_period"&&r!=="conversion_period")return{ref:{kind:r,contract:e.index,index:t.index},field:Gn(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Gn(n.slice(1))}:{ref:null,field:e.name}}function Xn(s){let n=new Map,e=[];for(let t of s){let{ref:i}=We(t.path??"");if(i===null){e.push(t);continue}let r=Se(i),o=n.get(r)??[];o.push(t),n.set(r,o)}return{byItem:n,general:e}}function Zn(s){let n=new Map;for(let e of s){let{field:t}=We(e.path??""),i=n.get(t)??[];i.push(e),n.set(t,i)}return n}function Rt(s,n,e=!1){let t=Se(n);if(s.byItem.has(t))return!0;if(!e||n.kind!=="contract")return!1;let i=`contract:${n.index}/`;for(let r of s.byItem.keys())if(r.startsWith(i))return!0;return!1}var Ji=12;function ei(s,n,e){let t=wt(s),i=_e(e,Ji),r=t.map(v=>{let x=s.contracts[v],D=F(x);return{index:v,start:x.start,end:D??ft(i,x.start)??i,openEnded:!D,supplier:x.supplier??"",tariff:x.tariff??null,outcome:x.outcome??null,guarantee:x.guarantee_until??null}}),o=[];for(let v of r)o.push(v.start,v.end);let a=new Map;s.contracts.forEach((v,x)=>v.contract_key&&a.set(v.contract_key,x));let c=new Map;s.contracts.forEach((v,x)=>v.contract_id&&c.set(v.contract_id,x));let d=n.filter(v=>!!v.date);for(let v of d)o.push(v.date);let p=Rn(...o)??e,f=ft(...o,z(p,30))??z(e,30),g=Math.max(1,Oe(p,f)+1),m=v=>Qn(Oe(p,v)/g*100),h=(v,x)=>Qn((Oe(v,x)+1)/g*100,.4),$=r.map(v=>({index:v.index,start:v.start,end:v.end,openEnded:v.openEnded,left:m(v.start),width:h(v.start,v.end),supplier:v.supplier,tariff:v.tariff,outcome:v.outcome})),C=[];for(let v=1;v<r.length;v+=1){let x=r[v-1];if(x.openEnded)continue;let D=z(x.end,1),Je=z(r[v].start,-1);D<=Je&&C.push({first:D,last:Je,left:m(D),width:h(D,Je)})}let M=[];for(let v of r)v.guarantee&&M.push({kind:"guarantee",date:v.guarantee,left:m(v.guarantee),contract:v.index});for(let v of d){let x=(v.contract_id&&c.get(v.contract_id))??(v.contract_key&&a.get(v.contract_key))??null;M.push({kind:v.kind,date:v.date,left:m(v.date),contract:typeof x=="number"?x:null,key:v.key,state:v.state})}let w=[],K=Number(p.slice(0,4))+1,b=Number(f.slice(0,4)),U=Math.max(1,Math.ceil((b-K+1)/12));for(let v=K;v<=b;v+=U)w.push({label:String(v),left:m(`${v}-01-01`)});return{from:p,to:f,bars:$,gaps:C,marks:M,ticks:w,today:e>=p&&e<=f?m(e):null}}function Qn(s,n=0){return Math.min(100,Math.max(n,Math.round(s*100)/100))}var je=class{constructor(n){this.timer=null;this.sequence=0;this.running=0;this.validate=n.validate,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let t=await this.validate(n);return e===this.sequence&&this.onResult(t),t}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let t=await this.validate(n);e===this.sequence&&this.onResult(t)}catch(t){e===this.sequence&&this.onError(t)}finally{this.running-=1}}};var Gi=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),Xi=0,At=class extends _{constructor(){super();this.uid=`f${Xi+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[A,k`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=Wn(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(t=>{let i=e===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:i,text:this.local(qe(t,i,e)),edited:!1}})}}local(e){return e.replace(".",this.context.decimalSign)}rate(e){return Ve(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:t}=jn(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),r=[];this.rows.forEach((o,a)=>{if(!o.edited){r.push(this.candidate(o,i));return}let c={...o.original,kind:o.kind,basis:o.basis,taxed:o.taxed,label:o.kind==="other_fixed"&&o.label.trim()?o.label.trim():null},d=Q(o.text);if(d===null){t.push({field:`components[${a}].amount`,code:o.text.trim()?"invalid_value":"required"}),r.push(c);return}Ue(d)>6&&t.push({field:`components[${a}].amount`,code:"too_many_decimals"}),r.push(this.candidate(o,i)??c)}),e.components=r}return{item:e,problems:t}}candidate(e,t){let i={...e.original,kind:e.kind,basis:e.basis,taxed:e.taxed,label:e.kind==="other_fixed"&&e.label.trim()?e.label.trim():null};return e.edited?qn(i,e.mode,e.text,t):i}changed(){let{item:e,problems:t}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:t},bubbles:!0,composed:!0}))}setValue(e,t){this.values={...this.values,[e]:t},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:t,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return u;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${ze[this.kind].map(t=>t.visible&&!t.visible(this.values)?u:this.renderField(t,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,t){return{server:this.findings.get(e)??[],own:t.filter(i=>i.field===e)}}renderMessages(e,t,i){return e.length===0&&t.length===0?u:l`<ul class="messages" id=${i??u} role="alert">
      ${t.map(r=>l`<li>${this.t(`problem.${r.code}`)}</li>`)}
      ${e.map(r=>l`<li>${r.message||r.code}</li>`)}
    </ul>`}renderField(e,t){let i=this.t,r=this.fieldId(e.name),o=i(`field.${e.label??e.name}`)+(e.required?" *":""),{server:a,own:c}=this.messagesFor(e.name,t),d=a.length>0||c.length>0?"true":"false",p=d==="true"?`${r}-msg`:u,f=this.values[e.name],g=Gi.has(e.name)?l`<span class="hint">${i(`help.${e.name}`)}</span>`:u,m=this.renderMessages(a,c,`${r}-msg`);switch(e.type){case"components":return this.renderComponents(t);case"boolean":return l`<div class="field">
          <label class="check"
            ><input
              type="checkbox"
              id=${r}
              .checked=${f===!0}
              aria-invalid=${d}
              aria-describedby=${p}
              @change=${h=>this.setValue(e.name,h.target.checked)}
            />${i(`field.${e.name}`)}</label
          >
          ${e.name==="in_arrears"?l`<span class="hint">${i("help.in_arrears")}</span>`:u} ${m}
        </div>`;case"select":case"tristate":{let h=this.optionsFor(e);return l`<div class="field">
          <label for=${r}>${o}</label>
          <select
            id=${r}
            aria-invalid=${d}
            aria-describedby=${p}
            @change=${$=>this.setValue(e.name,$.target.value)}
          >
            ${h.map(([$,C])=>l`<option value=${$} ?selected=${String(f??"")===$}>${C}</option>`)}
          </select>
          ${g} ${m}
        </div>`}case"duration":{let h=f??{number:"",unit:"months"};return l`<fieldset aria-describedby=${p}>
          <legend>${o}</legend>
          <div class="row">
            <input
              type="number"
              min="0"
              step="1"
              inputmode="numeric"
              aria-label=${i("field.duration_number")}
              aria-invalid=${d}
              .value=${h.number??""}
              @input=${$=>this.setValue(e.name,{...h,number:$.target.value})}
            />
            <select
              aria-label=${i("field.duration_unit")}
              @change=${$=>this.setValue(e.name,{...h,unit:$.target.value})}
            >
              ${Kn.map($=>l`<option value=${$} ?selected=${h.unit===$}>${i(`unit.${$}`)}</option>`)}
            </select>
          </div>
          ${g} ${m}
        </fieldset>`}case"lead_days":{let h=f??{};return l`<fieldset aria-describedby=${p}>
          <legend>${i("field.lead_days")}</legend>
          <span class="hint">${i("help.lead_days")}</span>
          <div class="lead">
            ${Re.map($=>{let C=this.fieldId(`lead_${$}`);return l`<div class="field">
                <label for=${C}>${i(`deadline_kind.${$}`)}</label>
                <input
                  id=${C}
                  type="number"
                  min="0"
                  max="3650"
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${d}
                  .value=${h[$]??""}
                  @input=${M=>this.setValue(e.name,{...h,[$]:M.target.value})}
                />
              </div>`})}
          </div>
          ${m}
        </fieldset>`}default:{let h=e.type==="date"?"date":e.type==="integer"?"number":"text";return l`<div class="field">
          <label for=${r}>${o}</label>
          <input
            id=${r}
            type=${h}
            min=${e.type==="date"?"2000-01-01":e.type==="integer"&&e.min!==void 0?e.min:u}
            max=${e.type==="date"?"2099-12-31":e.type==="integer"&&e.max!==void 0?e.max:u}
            step=${e.type==="integer"?"1":u}
            maxlength=${e.type==="text"&&e.max?e.max:u}
            inputmode=${e.type==="decimal"?"decimal":e.type==="integer"?"numeric":u}
            ?required=${e.required}
            aria-required=${e.required?"true":"false"}
            aria-invalid=${d}
            aria-describedby=${p}
            .value=${String(f??"")}
            @input=${$=>this.setValue(e.name,$.target.value)}
          />
          ${g} ${m}
        </div>`}}}optionsFor(e){let t=this.t;if(e.type==="tristate")return[["",t("option.default")],["yes",t("option.yes")],["no",t("option.no")]];if(e.name==="period_id"){let r=this.context.periods??[];return[["",t("option.none")],...r.filter(o=>o.period_id).map(o=>[o.period_id,t("notice.period_option",{from:o.valid_from})])]}let i=(e.options??[]).map(r=>[String(r),t(`option.${e.name}.${r}`)]);if(e.empty){let r=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",t(r)])}return i}setRow(e,t){let i=this.rows.slice();i[e]={...i[e],...t},this.rows=i,this.changed()}switchMode(e,t){let i=this.rows[e];if(i.mode===t)return;let r=this.rate(this.values),o=this.candidate(i,r),a=o?this.local(qe(o,t,r)):i.text;this.setRow(e,{mode:t,text:a})}addComponent(){let t=Ke(this.context.category)[0];this.rows=[...this.rows,{original:{kind:t,basis:le(t)[0],taxed:!0},kind:t,basis:le(t)[0],taxed:!0,label:"",mode:"gross",text:"",edited:!0}],this.changed()}removeComponent(e){this.rows=this.rows.filter((t,i)=>i!==e),this.changed()}renderComponents(e){let t=this.t,i=this.rate(this.values),{server:r,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${t("field.components")}</legend>
      ${i===null?l`<p class="hint">${t("price.no_tax_rate")}</p>`:l`<p class="hint">${t("price.tax_rate",{rate:N(i,this.context.locale)})}</p>`}
      ${this.rows.map((a,c)=>{let d=`components[${c}]`,p=`${d}.amount`,f=this.messagesFor(p,e),g=["kind","basis","label","taxed"].flatMap(b=>this.findings.get(`${d}.${b}`)??[]),m=this.findings.get(d)??[],h=this.candidate(a,i),$=h?Ee(h,i):{net:null,gross:null},C=a.mode==="gross"?$.net:$.gross,M=a.mode==="gross"?t("price.net"):t("price.gross"),w={kind:this.fieldId(`${d}-kind`),basis:this.fieldId(`${d}-basis`),label:this.fieldId(`${d}-label`),amount:this.fieldId(`${d}-amount`),mode:this.fieldId(`${d}-mode`)},K=f.server.length+f.own.length>0?"true":"false";return l`<div class="component" role="group" aria-label=${t("price.component_n",{n:c+1})}>
          <div class="component-grid">
            <div class="field">
              <label for=${w.kind}>${t("field.kind")}</label>
              <select
                id=${w.kind}
                @change=${b=>{let U=b.target.value,v=le(U);this.setRow(c,{kind:U,basis:v.includes(a.basis)?a.basis:v[0]})}}
              >
                ${Ke(this.context.category).concat(Ke(this.context.category).includes(a.kind)?[]:[a.kind]).map(b=>l`<option value=${b} ?selected=${a.kind===b}>${t(`option.component_kind.${b}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for=${w.basis}>${t("field.basis")}</label>
              <select id=${w.basis} @change=${b=>this.setRow(c,{basis:b.target.value})}>
                ${le(a.kind).concat(le(a.kind).includes(a.basis)?[]:[a.basis]).map(b=>l`<option value=${b} ?selected=${a.basis===b}>${t(`option.basis.${b}`)}</option>`)}
              </select>
            </div>
            ${a.kind==="other_fixed"?l`<div class="field">
                  <label for=${w.label}>${t("field.component_label")}</label>
                  <input
                    id=${w.label}
                    maxlength="100"
                    .value=${a.label}
                    @input=${b=>this.setRow(c,{label:b.target.value})}
                  />
                </div>`:u}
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
              <label for=${w.mode}>${t("field.entry_mode")}</label>
              <select
                id=${w.mode}
                ?disabled=${!a.taxed}
                @change=${b=>this.switchMode(c,b.target.value)}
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
                aria-invalid=${K}
                aria-describedby=${K==="true"?`${w.amount}-msg`:`${w.amount}-other`}
                .value=${a.text}
                @input=${b=>this.setRow(c,{text:b.target.value,edited:!0})}
              />
            </div>
            <div class="field">
              <span class="hint" id="${w.amount}-other" aria-live="polite"
                >${a.taxed?l`${M}: ${C===null?"–":N(Be(C),this.context.locale)}`:t("price.untaxed")}</span
              >
              <button type="button" class="small danger" @click=${()=>this.removeComponent(c)}>
                ${t("action.remove_component")}
              </button>
            </div>
          </div>
          ${this.renderMessages([...m,...g,...f.server],f.own,`${w.amount}-msg`)}
        </div>`})}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(r,o)}
    </fieldset>`}};E("household-contracts-item-form",At);var It=class extends _{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=n=>n,this.locale="en"}static{this.styles=[A,k`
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
          ${n.today!==null?l`<div class="today" style="left:${n.today}%" title=${e("timeline.today")}></div>`:u}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span style="--swatch: var(--primary-color)">${e("outcome.none")}</span>
        <span style="--swatch: var(--success-color)">${e("outcome.keep")}</span>
        <span style="--swatch: var(--secondary-text-color)">${e("outcome.switched")}</span>
        <span style="--swatch: var(--warning-color)">${e("outcome.cancelled")}</span>
        <span style="--swatch: var(--error-color)">${e("timeline.gap_legend")}</span>
      </div>`}select(n){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:n},bubbles:!0,composed:!0}))}};E("household-contracts-timeline",It);var Zi={byItem:new Map,general:[]},Pt=class extends _{constructor(){super();this.tracker=null;this.unsubscribe=null;this.subscribing=!1;this.loadedId=null;this.candidate=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.result=null,this.draft=null,this.original=null,this.validation=null,this.validating=!1,this.selected=null,this.dialog=null,this.stale=!1,this.saving=!1,this.message=null,this.loadError=null,this.validateError=null,this.validator=new je({validate:e=>(this.validating=!0,tn(this.hass,this.serviceId,_t(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e},onError:e=>{this.validating=!1,this.validateError=O(e)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},result:{state:!0},draft:{state:!0},original:{state:!0},validation:{state:!0},validating:{state:!0},selected:{state:!0},dialog:{state:!0},stale:{state:!0},saving:{state:!0},message:{state:!0},loadError:{state:!0},validateError:{state:!0}}}static{this.styles=[A,k`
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
    `]}today(){return this.result?.today??Ne()}get dirty(){return yt(this.original,this.draft)}connectedCallback(){super.connectedCallback(),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.validator.cancel();let e=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,e&&Promise.resolve(e()).catch(()=>{})}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.loadedId&&this.load(),e.has("hass")&&this.hass&&this.isConnected&&this.subscribe(),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(e){(e.has("draft")||e.has("original"))&&this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0}))}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.subscribing=!0;try{let e=await rn(this.hass,t=>{t.service_id!==this.serviceId||!this.tracker||this.tracker.onMessage(t.revision)&&(this.stale=!0)});this.isConnected&&this.subscribing?this.unsubscribe=e:Promise.resolve(e()).catch(()=>{})}catch{}finally{this.subscribing=!1}}}async load(){let e=this.serviceId;this.loadedId=e,this.validator.cancel(),this.loadError=null,this.message=null;try{let t=await en(this.hass,e);if(e!==this.serviceId)return;this.result=t,this.original=Fn(t.data),this.draft=this.original,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.dialog=null,this.tracker=new Fe(t.revision);let i=this.today();(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=kt(this.draft,i))}catch(t){this.loadError=De(t)==="not_found"||De(t)==="unknown_service"?this.t("service.not_found"):O(t)}}setDraft(e){this.draft=e,this.candidate=null,this.message=null,yt(this.original,e)?this.validator.schedule(e):(this.validator.cancel(),this.validation=null,this.validating=!1)}placed(){return this.validation?Xn(this.validation.findings??[]):Zi}openItem(e,t=!1,i){if(!this.draft)return;let r=this.today(),o=i??ee(this.draft,e),a=e;if(t){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=i??Yn(e.kind,{day:e.kind==="contract"?r:c?.start??r});let d=e.contract!==void 0?this.draft.contracts[e.contract][ae[e.kind]]:this.draft[ae[e.kind]];a={...e,index:d.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:t})}onFormInput(e){let t=this.dialog;!this.draft||t?.type!=="item"||e.detail.problems.length>0||(this.candidate=Ce(this.draft,t.ref,e.detail.item).data,this.validator.schedule(this.candidate))}onFormSubmit(e){let t=this.dialog;if(!this.draft||t?.type!=="item")return;let{data:i,ref:r}=Ce(this.draft,t.ref,e.detail.item);this.dialog=null,r.kind==="contract"&&(this.selected=r.index),this.setDraft(i)}closeDialog(){let e=this.candidate!==null;this.dialog=null,this.candidate=null,e&&this.draft&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1))}confirmDelete(e){if(!this.draft)return;let t=On(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=t.contracts.length?kt(t,this.today()):null),this.setDraft(t)}followUp(e,t){if(!this.draft)return;let{data:i,ref:r}=Hn(this.draft,e,t);this.selected=r.index,this.setDraft(i),this.openItem(r)}startFollowUp(e){this.draft&&(Bn(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,t){if(!this.draft||e.contract===void 0)return;let{data:i,ref:r}=Vn(this.draft,e.contract,e.index,t);this.setDraft(i),this.openItem(r)}async preview(){if(this.draft){this.dialog={type:"preview",result:null};try{let e=await this.validator.now(this.draft);this.validating=!1,this.dialog?.type==="preview"&&(this.dialog={type:"preview",result:e})}catch(e){this.validating=!1,this.dialog?.type==="preview"&&(this.dialog={type:"preview",result:null,error:O(e)})}}}async save(){if(!(!this.draft||!this.tracker||this.saving)){this.saving=!0,this.tracker.startSave();try{let e=await nn(this.hass,this.serviceId,_t(this.draft),this.tracker.revision);if(!e.saved){this.tracker.failed()&&(this.stale=!0),this.validation=e,this.dialog={type:"preview",result:e};return}this.tracker.saved(e.revision),this.dialog=null;let t=this.tracker.isStale;await this.load(),t&&(this.stale=!0),this.message=this.t("service.saved")}catch(e){De(e)==="stale"?(this.tracker.rejectedStale(),this.stale=!0,this.dialog=null):(this.tracker.failed()&&(this.stale=!0),this.dialog={type:"preview",result:null,error:O(e)},this.draft&&this.validator.schedule(this.draft))}finally{this.saving=!1}}}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.dialog=null,this.draft=this.original}render(){let e=this.t;if(this.loadError)return l`<div class="page"><div class="banner error" role="alert">${this.loadError}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.placed(),i=this.draft,r=this.selected!==null?i.contracts[this.selected]:void 0;return l`<div class="page">
      ${this.renderHead()} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${ei(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${o=>this.selected=o.detail.index}
        ></household-contracts-timeline>
      </section>
      ${r&&this.selected!==null?this.renderContract(r,this.selected,t):u}
      ${this.renderTaxPeriods(t)} ${this.renderConversionPeriods(t)} ${this.renderDeadlines()}
      ${this.renderDialog(t)}
    </div>`}renderHead(){let e=this.t,t=this.result,i=this.dirty,r=this.validation?.findings?.length??0,o="";this.saving?o=e("status.saving"):i&&this.validating?o=e("status.checking"):i&&r>0?o=l`<span class="error-text">${e("status.findings",{count:r})}</span>`:i?o=e("status.unsaved"):this.message&&(o=this.message);let a=t.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${a}</h1>
        <div class="actions">
          <span class="badge">${e(`category.${t.category??Qi(this.draft)}`)}</span>
          ${t.link?.url?l`<a href=${t.link.url}>${e("service.manage_link")}</a>`:u}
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
      </div>`),this.validateError&&t.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${this.validateError}</div>`),t.length?l`${t}`:u}renderFindings(){let e=this.t,t=this.dirty?this.validation?.findings??[]:[];return t.length===0?u:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:t.length})}</h2>
      <ul>
        ${t.map(i=>{let{ref:r}=We(i.path??""),o=r?this.describeRef(r):e("findings.service");return l`<li>
            <span>${o}: ${i.message||i.code}</span>
            ${r&&this.draft&&ee(this.draft,r)?l` <button class="small" @click=${()=>this.showRef(r)}>${e("action.show")}</button>`:u}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let t=this.t,i=this.draft,r=ee(i,e),o=t(`kind.${e.kind}`);if(!r)return o;switch(e.kind){case"contract":return`${o} ${Tt(r)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${o} ${t("common.from_date",{date:y(r.valid_from,this.locale)})}`;case"notice":return`${o} ${y(r.effective,this.locale)}`;case"bonus":return`${o} ${r.label}`}}rowClass(e,t,i=!1){return[Rt(t,e)?"has-findings":"",i?"inactive":""].join(" ").trim()}rowActions(e,t=u){let i=this.t,r=this.describeRef(e);return l`<td class="actions-cell">
      <div class="actions">
        <button class="small" aria-label="${i("action.edit")}: ${r}" @click=${()=>this.openItem(e)}>${i("action.edit")}</button>
        ${t}
        <button class="small danger" aria-label="${i("action.delete")}: ${r}" @click=${()=>this.dialog={type:"delete",ref:e}}>
          ${i("action.delete")}
        </button>
      </div>
    </td>`}renderContract(e,t,i){let r=this.t,o={kind:"contract",index:t},a=this.locale,c=p=>p?`${p.number} ${r(p.number===1?`unit_one.${p.unit}`:`unit.${p.unit}`)}`:"–",d=e.first_term_end?y(e.first_term_end,a):e.minimum_term?e.minimum_term===1?r("contract.month_one"):r("contract.months",{count:e.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
      <div class="section-head">
        <div>
          <h2 id="contract-h">${Tt(e)}</h2>
          <span class="muted">${e.contract_key??r("contract.new_key")}</span>
          ${Rt(i,o)?l` <span class="badge error">${r("findings.badge")}</span>`:u}
          ${e.outcome?l` <span class="badge">${r(`outcome.${e.outcome}`)}</span>`:u}
        </div>
        <div class="actions">
          <button @click=${()=>this.openItem(o)}>${r("action.edit_contract")}</button>
          <button @click=${()=>this.startFollowUp(t)}>${r("action.follow_up")}</button>
          <button class="danger" @click=${()=>this.dialog={type:"delete",ref:o}}>${r("action.delete_contract")}</button>
        </div>
      </div>
      <dl class="terms">
        ${T(r("field.start"),y(e.start,a))}
        ${T(r("field.end"),e.end?y(e.end,a):r("contract.open_ended"))}
        ${T(r("field.renewal"),r(`option.renewal.${e.renewal}`))}
        ${T(r("contract.term"),d)}
        ${T(r("field.notice_period"),c(e.notice_period))}
        ${e.renewal==="indefinite"?T(r("field.renewal_notice"),c(e.renewal_notice)):u}
        ${e.renewal==="fixed"?T(r("field.renewal_months"),String(e.renewal_months??"–")):u}
        ${T(r("contract.guarantee"),e.guarantee_until?`${e.guarantee_type?r(`option.guarantee_type.${e.guarantee_type}`)+", ":""}${r("common.until_date",{date:y(e.guarantee_until,a)})}`:"–")}
        ${T(r("field.special_preset"),e.special_preset?r(`option.special_preset.${e.special_preset}`):r("option.category_default"))}
        ${e.source_ref?T(r("field.source_ref"),e.source_ref):u}
      </dl>
      ${this.renderPricePeriods(e,t,i)} ${this.renderNotices(e,t,i)}
      ${this.renderBonuses(e,t,i)} ${this.renderAdvances(e,t,i)}
      ${this.renderBilling(e,t)}
    </section>`}sectionHead(e,t,i,r){return l`<div class="section-head">
      <h3 id=${e}>${t}</h3>
      ${i?l`<button class="small" @click=${i}>${r??this.t("action.add")}</button>`:u}
    </div>`}renderPricePeriods(e,t,i){let r=this.t,o=this.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
      ${this.sectionHead("pp-h",r("section.price_periods"),()=>this.openItem({kind:"price_period",contract:t,index:-1},!0),r("action.add_price_period"))}
      ${e.price_periods.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr>
              <th>${r("field.valid_from")}</th><th>${r("field.valid_to")}</th><th>${r("field.components")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${ce(e.price_periods,a=>a.valid_from).map(a=>{let c=e.price_periods[a],d={kind:"price_period",contract:t,index:a},p=Nn(e,c.valid_from),f=Ve(o,c.valid_from);return l`<tr class=${this.rowClass(d,i,p)}>
                  <td>${y(c.valid_from,this.locale)} ${p?l`<span class="badge">${r("common.inactive")}</span>`:u}</td>
                  <td>${c.valid_to?y(c.valid_to,this.locale):"–"}</td>
                  <td><ul class="components">
                    ${c.components.map(g=>{let m=Ee(g,f),h=g.kind==="other_fixed"&&g.label?g.label:r(`option.component_kind.${g.kind}`);return l`<li>${h}, ${r(`option.basis.${g.basis}`)}:
                        ${r("price.gross")} ${m.gross===null?"–":N(m.gross,this.locale)} /
                        ${r("price.net")} ${m.net===null?"–":N(Be(m.net),this.locale)}
                        ${g.taxed===!1?l`<span class="badge">${r("price.untaxed")}</span>`:u}</li>`})}
                  </ul></td>
                  ${this.rowActions(d,l`<button class="small" aria-label="${r("action.copy")}: ${this.describeRef(d)}" @click=${()=>this.dialog={type:"copy_period",ref:d}}>${r("action.copy")}</button>`)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderNotices(e,t,i){let r=this.t;return l`<div class="section" role="region" aria-labelledby="no-h">
      ${this.sectionHead("no-h",r("section.notices"),()=>this.openItem({kind:"notice",contract:t,index:-1},!0),r("action.add_notice"))}
      ${e.notices.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.received")}</th><th>${r("field.effective")}</th><th>${r("field.kind")}</th><th>${r("field.special_cancellation")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${ce(e.notices,o=>o.effective).map(o=>{let a=e.notices[o],c={kind:"notice",contract:t,index:o},d=a.special_cancellation===!0?r("option.yes"):a.special_cancellation===!1?r("option.no"):r("option.default");return l`<tr class=${this.rowClass(c,i)}>
                  <td>${y(a.received,this.locale)}</td>
                  <td>${y(a.effective,this.locale)}</td>
                  <td>${r(`option.kind.${a.kind}`)}</td>
                  <td>${d}</td>
                  ${this.rowActions(c)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBonuses(e,t,i){let r=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="bo-h">
      ${this.sectionHead("bo-h",r("section.bonuses"),()=>this.openItem({kind:"bonus",contract:t,index:-1},!0),r("action.add_bonus"))}
      ${e.bonuses.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.label")}</th><th class="num">${r("field.amount")}</th><th>${r("field.expected")}</th><th>${r("field.received")}</th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${ce(e.bonuses,a=>a.expected).map(a=>{let c=e.bonuses[a],d={kind:"bonus",contract:t,index:a};return l`<tr class=${this.rowClass(d,i)}>
                  <td>${c.label}</td>
                  <td class="num">${R(c.amount,o,this.locale,6)}</td>
                  <td>${y(c.expected,this.locale)}</td>
                  <td>${c.received?y(c.received,this.locale):l`<span class="badge warning">${r("bonus.pending")}</span>`}</td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderAdvances(e,t,i){let r=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="ad-h">
      ${this.sectionHead("ad-h",r("section.advances"),()=>this.openItem({kind:"advance",contract:t,index:-1},!0),r("action.add_advance"))}
      ${e.advances.length===0?l`<p class="muted">${r("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${r("field.first_instalment")}</th><th class="num">${r("field.amount")}</th><th>${r("field.interval_months")}</th><th><span class="visually-hidden">${r("common.state")}</span></th><th><span class="visually-hidden">${r("common.actions")}</span></th></tr></thead>
            <tbody>
              ${ce(e.advances,a=>a.valid_from).map(a=>{let c=e.advances[a],d={kind:"advance",contract:t,index:a},p=Un(e,c);return l`<tr class=${this.rowClass(d,i,p)}>
                  <td>${y(c.valid_from,this.locale)}</td>
                  <td class="num">${R(c.amount,o,this.locale,6)}</td>
                  <td>${r(`option.interval_months.${c.interval_months??1}`)}</td>
                  <td>
                    ${c.in_arrears?l`<span class="badge">${r("advance.in_arrears")}</span>`:u}
                    ${p?l`<span class="badge">${r("common.inactive")}</span>`:u}
                  </td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBilling(e,t){let i=this.t;return l`<div class="section" role="region" aria-labelledby="bi-h">
      ${this.sectionHead("bi-h",i("section.billing"))}
      <dl class="terms">
        ${T(i("field.billing_first_end"),e.billing_first_end?y(e.billing_first_end,this.locale):i("billing.from_start"))}
        ${T(i("field.billing_months"),String(e.billing_months??12))}
        ${T(i("billing.last_day"),F(e)?y(F(e),this.locale):i("contract.open_ended"))}
      </dl>
      <div><button class="small" @click=${()=>this.openItem({kind:"contract",index:t})}>${i("action.edit_billing")}</button></div>
    </div>`}renderTaxPeriods(e){let t=this.t,i=this.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
      ${this.sectionHead("tax-h",t("section.tax_periods"),()=>this.openItem({kind:"tax_period",index:-1},!0),t("action.add_tax_period"))}
      ${i.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${ce(i,r=>r.valid_from).map(r=>{let o=i[r],a={kind:"tax_period",index:r};return l`<tr class=${this.rowClass(a,e)}>
                  <td>${y(o.valid_from,this.locale)}</td>
                  <td class="num">${N(o.rate,this.locale)} %</td>
                  ${this.rowActions(a)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderConversionPeriods(e){let t=this.t,i=this.draft,r=i.conversion_periods??[],o=this.result?.gas_unit??i.gas_unit;return i.category!=="gas"||o!=="m³"&&r.length===0?u:l`<section class="card section" aria-labelledby="conv-h">
      ${this.sectionHead("conv-h",t("section.conversion_periods"),()=>this.openItem({kind:"conversion_period",index:-1},!0),t("action.add_conversion_period"))}
      ${r.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${ce(r,a=>a.valid_from).map(a=>{let c=r[a],d={kind:"conversion_period",index:a};return l`<tr class=${this.rowClass(d,e)}>
                  <td>${y(c.valid_from,this.locale)}</td>
                  <td class="num">${N(c.calorific_value,this.locale)}</td>
                  <td class="num">${N(c.z_number,this.locale)}</td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderDeadlines(){let e=this.t,t=this.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
      ${this.sectionHead("dl-h",e("section.deadlines"))}
      <p class="muted">${e("deadlines.read_only")}</p>
      ${this.dirty?l`<p class="muted">${e("deadlines.saved_state")}</p>`:u}
      ${t.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${e("deadline.date")}</th><th>${e("deadline.kind")}</th><th>${e("deadline.contract")}</th><th>${e("deadline.remind_on")}</th><th>${e("deadline.state")}</th></tr></thead>
            <tbody>
              ${t.map(i=>l`<tr class=${i.state&&i.state!=="open"?"inactive":""}>
                <td>${y(i.date,this.locale)} ${i.overdue&&ti(i)==="open"?l`<span class="badge error">${e("deadline.overdue")}</span>`:u}</td>
                <td>${e(`deadline_kind.${i.kind}`)}</td>
                <td>${i.contract_key??"–"}</td>
                <td>${i.remind_on?y(i.remind_on,this.locale):"–"}</td>
                <td>${e(`deadline_state.${ti(i)}`)}${i.decision?l`, ${e(`outcome.${i.decision}`)}`:u}</td>
              </tr>`)}
            </tbody></table></div>`}
    </section>`}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e){let t=this.draft,i=new Intl.NumberFormat(this.locale).formatToParts(1.5).find(r=>r.type==="decimal")?.value??".";return{category:t.category,taxPeriods:t.tax_periods,periods:e.contract!==void 0?t.contracts[e.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i}}renderDialog(e){let t=this.dialog,i=this.t;if(!t||!this.draft)return u;switch(t.type){case"item":{let r=Zn(e.byItem.get(Se(t.ref))??[]),o=i(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return l`<household-contracts-dialog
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
        </household-contracts-dialog>`}case"delete":{let r=Ln(this.draft,t.ref),o=Object.entries(r).filter(([,a])=>(a??0)>0).map(([a,c])=>i(`delete.with.${a}`,{count:c??0}));return l`<household-contracts-dialog open .heading=${i("delete.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${i("delete.question",{item:this.describeRef(t.ref)})}</p>
          ${o.length?l`<p>${i("delete.with_it")}</p><ul>${o.map(a=>l`<li>${a}</li>`)}</ul>`:u}
          <p class="muted">${i("dialog.draft_hint")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${i("action.cancel")}</button>
            <button class="primary" @click=${()=>this.confirmDelete(t.ref)}>${i("action.delete")}</button>
          </div>
        </household-contracts-dialog>`}case"follow_up":return this.renderDateDialog(i("follow_up.title"),i("follow_up.question",{contract:Tt(this.draft.contracts[t.contract])}),i("follow_up.end"),this.draft.contracts[t.contract].start,r=>{this.dialog=null,this.followUp(t.contract,r)});case"copy_period":{let r=ee(this.draft,t.ref);return this.renderDateDialog(i("copy.title"),i("copy.question",{date:y(r?.valid_from,this.locale)}),i("field.valid_from"),r?.valid_from??"",o=>{this.dialog=null,this.copyPeriod(t.ref,o)})}case"preview":return this.renderPreview(t.result,t.error);case"discard":return l`<household-contracts-dialog open .heading=${i("discard.title")} @hc-dialog-cancel=${this.closeDialog}>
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
        </household-contracts-dialog>`}}renderDateDialog(e,t,i,r,o){let a=this.t,c=d=>{d.preventDefault();let p=d.target.querySelector("input");if(!p.value){p.setAttribute("aria-invalid","true"),p.focus();return}o(p.value)};return l`<household-contracts-dialog open .heading=${e} @hc-dialog-cancel=${this.closeDialog}>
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
    </household-contracts-dialog>`}renderPreview(e,t){let i=this.t,r=this.locale,o=()=>{if(t)return l`<p class="error-text" role="alert">${t}</p>`;if(!e)return l`<p class="muted" role="status">${i("status.checking")}</p>`;let c=e.findings??[],d=e.changes??[],p=e.deadlines??{},f=e.gaps??[],g=(m,h)=>h&&h.length?l`<h3>${m}</h3><ul>${h.map($=>l`<li>${y($.date,r)}: ${$.title??i(`deadline_kind.${$.kind}`)}</li>`)}</ul>`:u;return l`
        ${c.length?l`<p class="error-text" role="alert">${i("preview.invalid",{count:c.length})}</p>
              <ul>${c.map(m=>l`<li>${m.message||m.code}</li>`)}</ul>`:u}
        <h3>${i("preview.changes")}</h3>
        ${d.length?l`<ul>${d.map(m=>l`<li>${i(`change.${m.change}`)}: ${i(`kind.${m.type}`)}
                ${m.type==="contract"?m.id:m.contract_key?`(${m.contract_key})`:m.type==="tax_period"||m.type==="conversion_period"?y(m.id,r):""}</li>`)}</ul>`:l`<p class="muted">${i("preview.no_changes")}</p>`}
        ${g(i("preview.deadlines_added"),p.added)}
        ${g(i("preview.deadlines_changed"),p.changed)}
        ${g(i("preview.deadlines_removed"),p.removed)}
        ${f.length?l`<h3>${i("preview.gaps")}</h3><ul>${f.map(m=>l`<li>${i(`gap.${m.kind}`)}: ${y(m.first,r)} – ${m.last?y(m.last,r):i("contract.open_ended")}</li>`)}</ul>`:u}
      `},a=!!e?.valid&&!t;return l`<household-contracts-dialog open wide .heading=${i("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${o()}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.saving}>${i("action.back")}</button>
        <button class="primary" ?disabled=${!a||this.saving||this.stale} @click=${this.save}>
          ${this.saving?i("status.saving"):i("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function Tt(s){return s.tariff?`${s.supplier} ${s.tariff}`:s.supplier||"–"}function Qi(s){return s?.category??"other"}function ti(s){return s.state?s.state:s.completed?"completed":"open"}function T(s,n){return l`<div><dt>${s}</dt><dd>${n}</dd></div>`}function ce(s,n){return s.map((e,t)=>({key:n(e)??"",index:t})).sort((e,t)=>e.key<t.key?-1:e.key>t.key?1:e.index-t.index).map(e=>e.index)}E("household-contracts-service",Pt);var Ae=["contracts","costs"],es="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",ts="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function ni(s){let n=(s??"").split("/").filter(Boolean)[0];return n?decodeURIComponent(n):null}var Dt=class extends _{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[A,k`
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
    `]}get t(){return on(this.localize)}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let t=this.hass.language??dt(this.hass);an(this.loadedLanguage,t)&&(this.loadedLanguage=t,this.loadTranslations(t))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let t=await this.hass.loadBackendTranslation?.("config_panel",V);if(this.loadedLanguage!==e)return;this.localize=t??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=ni(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(pn(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),Mt(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let t=this.pathOf(this.serviceId);if(e!==t&&this.dirty){this.pendingPath=e;return}Mt(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=ni(e.slice(this.basePath().length))),Mt(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!t)return;let i=t.getAttribute("href");if(!un(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:t.target}))return;e.preventDefault(),e.stopPropagation();let r=new URL(i,window.location.origin);this.pendingPath=r.pathname+r.search+r.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let t=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!t)return;e.preventDefault();let i=(Ae.indexOf(this.tab)+t+Ae.length)%Ae.length;this.tab=Ae[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let t=this.t;return l`<div role="tablist" aria-label=${t("panel.title")} @keydown=${this.onTabKey}>
        ${Ae.map(i=>l`<button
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
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${es}></path></svg>
            </button>`:u}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${ts}></path></svg>
            </button>`:u}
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
          </household-contracts-dialog>`:u}
    `}};function Mt(s,n=!1){n?window.history.replaceState(window.history.state,"",s):window.history.pushState(null,"",s),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}E("household-contracts-panel",Dt);export{Dt as HouseholdContractsPanel,Ae as TABS,Mt as navigate,ni as serviceOf};
