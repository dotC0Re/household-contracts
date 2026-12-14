/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var Ye=globalThis,We=Ye.ShadowRoot&&(Ye.ShadyCSS===void 0||Ye.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ft=Symbol(),cn=new WeakMap,Ee=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==ft)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(We&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=cn.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&cn.set(e,n))}return n}toString(){return this.cssText}},dn=r=>new Ee(typeof r=="string"?r:r+"",void 0,ft),T=(r,...n)=>{let e=r.length===1?r[0]:n.reduce((t,s,i)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+r[i+1],r[0]);return new Ee(e,r,ft)},un=(r,n)=>{if(We)r.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),s=Ye.litNonce;s!==void 0&&t.setAttribute("nonce",s),t.textContent=e.cssText,r.appendChild(t)}},gt=We?r=>r:r=>r instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return dn(e)})(r):r;var{is:Gr,defineProperty:Xr,getOwnPropertyDescriptor:Zr,getOwnPropertyNames:Qr,getOwnPropertySymbols:es,getPrototypeOf:ts}=Object,Je=globalThis,pn=Je.trustedTypes,ns=pn?pn.emptyScript:"",rs=Je.reactiveElementPolyfillSupport,Ce=(r,n)=>r,bt={toAttribute(r,n){switch(n){case Boolean:r=r?ns:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,n){let e=r;switch(n){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},mn=(r,n)=>!Gr(r,n),hn={attribute:!0,type:String,converter:bt,reflect:!1,useDefault:!1,hasChanged:mn};Symbol.metadata??=Symbol("metadata"),Je.litPropertyMetadata??=new WeakMap;var J=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=hn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),s=this.getPropertyDescriptor(n,t,e);s!==void 0&&Xr(this.prototype,n,s)}}static getPropertyDescriptor(n,e,t){let{get:s,set:i}=Zr(this.prototype,n)??{get(){return this[e]},set(o){this[e]=o}};return{get:s,set(o){let a=s?.call(this);i?.call(this,o),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??hn}static _$Ei(){if(this.hasOwnProperty(Ce("elementProperties")))return;let n=ts(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Ce("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ce("properties"))){let e=this.properties,t=[...Qr(e),...es(e)];for(let s of t)this.createProperty(s,e[s])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let s=this._$Eu(e,t);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let s of t)e.unshift(gt(s))}else n!==void 0&&e.push(gt(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return un(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),s=this.constructor._$Eu(n,t);if(s!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:bt).toAttribute(e,t.type);this._$Em=n,i==null?this.removeAttribute(s):this.setAttribute(s,i),this._$Em=null}}_$AK(n,e){let t=this.constructor,s=t._$Eh.get(n);if(s!==void 0&&this._$Em!==s){let i=t.getPropertyOptions(s),o=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:bt;this._$Em=s;let a=o.fromAttribute(e,i.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(n,e,t,s=!1,i){if(n!==void 0){let o=this.constructor;if(s===!1&&(i=this[n]),t??=o.getPropertyOptions(n),!((t.hasChanged??mn)(i,e)||t.useDefault&&t.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(o._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:s,wrapped:i},o){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,o??e??this[n]),i!==!0||o!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),s===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[s,i]of t){let{wrapped:o}=i,a=this[s];o!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,i,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};J.elementStyles=[],J.shadowRootOptions={mode:"open"},J[Ce("elementProperties")]=new Map,J[Ce("finalized")]=new Map,rs?.({ReactiveElement:J}),(Je.reactiveElementVersions??=[]).push("2.1.2");var kt=globalThis,fn=r=>r,Ge=kt.trustedTypes,gn=Ge?Ge.createPolicy("lit-html",{createHTML:r=>r}):void 0,_n="$lit$",Z=`lit$${Math.random().toFixed(9).slice(2)}$`,wn="?"+Z,ss=`<${wn}>`,re=document,Te=()=>re.createComment(""),Me=r=>r===null||typeof r!="object"&&typeof r!="function",St=Array.isArray,is=r=>St(r)||typeof r?.[Symbol.iterator]=="function",vt=`[ 	
\f\r]`,Re=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,bn=/-->/g,vn=/>/g,te=RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$n=/'/g,yn=/"/g,kn=/^(?:script|style|textarea|title)$/i,Et=r=>(n,...e)=>({_$litType$:r,strings:n,values:e}),l=Et(1),N=Et(2),ri=Et(3),se=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),xn=new WeakMap,ne=re.createTreeWalker(re,129);function Sn(r,n){if(!St(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return gn!==void 0?gn.createHTML(n):n}var os=(r,n)=>{let e=r.length-1,t=[],s,i=n===2?"<svg>":n===3?"<math>":"",o=Re;for(let a=0;a<e;a++){let c=r[a],d,u,h=-1,g=0;for(;g<c.length&&(o.lastIndex=g,u=o.exec(c),u!==null);)g=o.lastIndex,o===Re?u[1]==="!--"?o=bn:u[1]!==void 0?o=vn:u[2]!==void 0?(kn.test(u[2])&&(s=RegExp("</"+u[2],"g")),o=te):u[3]!==void 0&&(o=te):o===te?u[0]===">"?(o=s??Re,h=-1):u[1]===void 0?h=-2:(h=o.lastIndex-u[2].length,d=u[1],o=u[3]===void 0?te:u[3]==='"'?yn:$n):o===yn||o===$n?o=te:o===bn||o===vn?o=Re:(o=te,s=void 0);let m=o===te&&r[a+1].startsWith("/>")?" ":"";i+=o===Re?c+ss:h>=0?(t.push(d),c.slice(0,h)+_n+c.slice(h)+Z+m):c+Z+(h===-2?a:m)}return[Sn(r,i+(r[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},Pe=class r{constructor({strings:n,_$litType$:e},t){let s;this.parts=[];let i=0,o=0,a=n.length-1,c=this.parts,[d,u]=os(n,e);if(this.el=r.createElement(d,t),ne.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=ne.nextNode())!==null&&c.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(_n)){let g=u[o++],m=s.getAttribute(h).split(Z),f=/([.?@])?(.*)/.exec(g);c.push({type:1,index:i,name:f[2],strings:m,ctor:f[1]==="."?yt:f[1]==="?"?xt:f[1]==="@"?_t:ge}),s.removeAttribute(h)}else h.startsWith(Z)&&(c.push({type:6,index:i}),s.removeAttribute(h));if(kn.test(s.tagName)){let h=s.textContent.split(Z),g=h.length-1;if(g>0){s.textContent=Ge?Ge.emptyScript:"";for(let m=0;m<g;m++)s.append(h[m],Te()),ne.nextNode(),c.push({type:2,index:++i});s.append(h[g],Te())}}}else if(s.nodeType===8)if(s.data===wn)c.push({type:2,index:i});else{let h=-1;for(;(h=s.data.indexOf(Z,h+1))!==-1;)c.push({type:7,index:i}),h+=Z.length-1}i++}}static createElement(n,e){let t=re.createElement("template");return t.innerHTML=n,t}};function fe(r,n,e=r,t){if(n===se)return n;let s=t!==void 0?e._$Co?.[t]:e._$Cl,i=Me(n)?void 0:n._$litDirective$;return s?.constructor!==i&&(s?._$AO?.(!1),i===void 0?s=void 0:(s=new i(r),s._$AT(r,e,t)),t!==void 0?(e._$Co??=[])[t]=s:e._$Cl=s),s!==void 0&&(n=fe(r,s._$AS(r,n.values),s,t)),n}var $t=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,s=(n?.creationScope??re).importNode(e,!0);ne.currentNode=s;let i=ne.nextNode(),o=0,a=0,c=t[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new Ae(i,i.nextSibling,this,n):c.type===1?d=new c.ctor(i,c.name,c.strings,this,n):c.type===6&&(d=new wt(i,this,n)),this._$AV.push(d),c=t[++a]}o!==c?.index&&(i=ne.nextNode(),o++)}return ne.currentNode=re,s}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},Ae=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,s){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=fe(this,n,e),Me(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==se&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):is(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&Me(this._$AH)?this._$AA.nextSibling.data=n:this.T(re.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,s=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=Pe.createElement(Sn(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===s)this._$AH.p(e);else{let i=new $t(s,this),o=i.u(this.options);i.p(e),this.T(o),this._$AH=i}}_$AC(n){let e=xn.get(n.strings);return e===void 0&&xn.set(n.strings,e=new Pe(n)),e}k(n){St(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,s=0;for(let i of n)s===e.length?e.push(t=new r(this.O(Te()),this.O(Te()),this,this.options)):t=e[s],t._$AI(i),s++;s<e.length&&(this._$AR(t&&t._$AB.nextSibling,s),e.length=s)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=fn(n).nextSibling;fn(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},ge=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,s,i){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=s,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=p}_$AI(n,e=this,t,s){let i=this.strings,o=!1;if(i===void 0)n=fe(this,n,e,0),o=!Me(n)||n!==this._$AH&&n!==se,o&&(this._$AH=n);else{let a=n,c,d;for(n=i[0],c=0;c<i.length-1;c++)d=fe(this,a[t+c],e,c),d===se&&(d=this._$AH[c]),o||=!Me(d)||d!==this._$AH[c],d===p?n=p:n!==p&&(n+=(d??"")+i[c+1]),this._$AH[c]=d}o&&!s&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},yt=class extends ge{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},xt=class extends ge{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},_t=class extends ge{constructor(n,e,t,s,i){super(n,e,t,s,i),this.type=5}_$AI(n,e=this){if((n=fe(this,n,e,0)??p)===se)return;let t=this._$AH,s=n===p&&t!==p||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,i=n!==p&&(t===p||s);s&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},wt=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){fe(this,n)}};var as=kt.litHtmlPolyfillSupport;as?.(Pe,Ae),(kt.litHtmlVersions??=[]).push("3.3.3");var En=(r,n,e)=>{let t=e?.renderBefore??n,s=t._$litPart$;if(s===void 0){let i=e?.renderBefore??null;t._$litPart$=s=new Ae(n.insertBefore(Te(),i),i,void 0,e??{})}return s._$AI(r),s};var Ct=globalThis,R=class extends J{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=En(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return se}};R._$litElement$=!0,R.finalized=!0,Ct.litElementHydrateSupport?.({LitElement:R});var ls=Ct.litElementPolyfillSupport;ls?.({LitElement:R});(Ct.litElementVersions??=[]).push("4.2.2");var G="household_contracts";function be(r){let n=r;return n?.translation_key??n?.code??"unknown_error"}function V(r){return r?.message??String(r)}function Cn(r){return r.callWS({type:`${G}/overview`})}function Rn(r,n){return r.callWS({type:`${G}/service`,service_id:n})}function Xe(r){return r.language?{language:r.language}:{}}function Tn(r,n,e){return r.callWS({type:`${G}/validate`,service_id:n,data:e,...Xe(r)})}function Mn(r,n,e,t){return r.callWS({type:`${G}/save`,service_id:n,data:e,revision:t,...Xe(r)})}function Pn(r,n){return r.callWS({type:`${G}/costs`,year:n,...Xe(r)})}function An(r,n,e,t){return r.callWS({type:`${G}/compare_offer`,service_id:n,offer:e,...t===null?{}:{consumption:t},...Xe(r)})}function In(r,n){return r.connection.subscribeMessage(n,{type:`${G}/subscribe`})}function I(r,n){customElements.get(r)||customElements.define(r,n)}var cs="component.household_contracts.config_panel.";function Dn(r){return(n,e)=>(r?r(cs+n,e):"")||n}function Fn(r,n){return!!n&&r!==n}function Rt(r){return r?.locale?.language||r?.language||"en"}function y(r,n){if(!r)return"–";let e=new Date(`${r}T00:00:00Z`);return Number.isNaN(e.getTime())?r:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function P(r,n,e,t=2){if(r==null||r==="")return"–";let s=typeof r=="number"?r:Number(r);if(!Number.isFinite(s))return String(r);let i={minimumFractionDigits:Math.min(2,t),maximumFractionDigits:t};n&&(i.style="currency",i.currency=n);try{return new Intl.NumberFormat(e,i).format(s)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(s)}}function z(r,n){if(r==null||r==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(r);if(!e)return r;let t=new Intl.NumberFormat(n).formatToParts(1234.5),s=t.find(a=>a.type==="group")?.value??",",i=t.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,s);return`${e[1]?"−":""}${o}${e[3]?i+e[3]:""}`}function Ie(r,n="short"){let e=new Intl.DateTimeFormat(r,{month:n,timeZone:"UTC"});return Array.from({length:12},(t,s)=>e.format(new Date(Date.UTC(2024,s,1))))}function On(r,n){return r===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(r/100)}function De(r,n,e){if(r===null)return"–";let t=P(Math.abs(r),n,e);return Math.abs(r)<.005?t:`${r>0?"+":"−"}${t}`}function Fe(r,n,e){if(r===null)return"–";let t=Math.abs(r)>=100?0:2,s=new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(r);return n?`${s} ${n}`:s}function Nn(r,n){if(!n.dirty||!r||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(r,n.origin)}catch{return!1}return e.origin!==n.origin?!1:Ln(e.pathname)!==Ln(n.currentPath)}function Bn(r,n,e){return r&&n!==null&&n!==e}function Ln(r){return r.length>1&&r.endsWith("/")?r.slice(0,-1):r}var Ze=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(t=>t!==n&&t!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var D=T`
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
`;var Un=["energy_water","telecommunication","insurance","other"],qn="electricity_feed_in",ds=new Set(["electricity","electricity_feed_in","gas","heat","water"]),us=new Set(["internet","mobile"]),Pt={contract:0,price:0,meter:0};function E(r){return typeof r=="number"&&Number.isFinite(r)?r:null}function Qe(r){return E(r)??0}function zn(r){return ds.has(r)?"energy_water":us.has(r)?"telecommunication":r==="insurance"?"insurance":"other"}function U(r,n,e=1){return r===null&&n===null?null:(r??0)+e*(n??0)}function ps(r){return{contract:Qe(r.days_without_contract),price:Qe(r.days_without_price),meter:Qe(r.days_without_meter)}}function Kn(r){return r.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),Pt)}function Vn(r){return r.contract+r.price+r.meter>0}function Le(r,n,e=Pt){if(!r)return null;let t=E(r.fixed),s=E(r.consumption_costs),i=E(r.bonuses),o=E(r.total)??U(t,s),a=E(r.total_after_bonuses)??(o===null?null:o+(n?1:-1)*(i??0));return{fixed:t,consumptionCosts:s,bonuses:i,total:o,totalAfterBonuses:a,consumption:E(r.consumption),complete:typeof r.complete=="boolean"?r.complete:!Vn(e),missing:e}}function jn(r,n,e,t,s){let i=E(e)??U(r.total,E(n?.total)),o=i===null||r.total===null?0:i-r.total;return{fixed:U(r.fixed,E(n?.fixed)),consumptionCosts:U(r.consumptionCosts,E(n?.consumption_costs)),bonuses:r.bonuses,total:i,totalAfterBonuses:E(t)??U(r.totalAfterBonuses,o),consumption:U(r.consumption,E(n?.consumption)),complete:s,missing:r.missing}}var Ne={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Pt};function Oe(r,n=[]){if(r.every(t=>t===null))return null;let e=Ne;return r.forEach((t,s)=>{let i=t??{...Ne,complete:!1},o=n[s]??1;e={fixed:U(e.fixed,i.fixed,o),consumptionCosts:U(e.consumptionCosts,i.consumptionCosts,o),bonuses:U(e.bonuses,i.bonuses),total:U(e.total,i.total,o),totalAfterBonuses:U(e.totalAfterBonuses,i.totalAfterBonuses,o),consumption:U(e.consumption,i.consumption,o),complete:e.complete&&i.complete,missing:Kn([e.missing,i.missing])}}),e}function Tt(r,n=[]){return{expectedBonuses:r.reduce((e,t)=>e+t.expectedBonuses,0),year:Oe(r.map(e=>e.year),n)??Ne,soFar:Oe(r.map(e=>e.soFar),n),previous:Oe(r.map(e=>e.previous),n),previousSoFar:Oe(r.map(e=>e.previousSoFar),n)}}function Mt(r){return typeof r=="number"?r:Number(String(r).slice(5,7))}function Yn(r,n){let e=r.kind==="mixed"||r.kind==="projected"?r.kind:"actual",t=ps(r),s={...Le(r,n,t)??Ne,complete:!Vn(t)},i=typeof r.complete=="boolean"?r.complete:s.complete,o=r.projected??null;return{month:Mt(r.month),kind:e,actual:s,figures:jn(s,o,r.expected_total,r.expected_total_after_bonuses,i),consumption:U(s.consumption,E(o?.consumption)),projection:o?.projection??null,previous:Le(r.previous,n)}}function hs(r,n){let e=r.income??r.category===qn,t=(r.months??[]).map(u=>Yn(u,e)).sort((u,h)=>u.month-h.month),s=Kn(t.map(u=>u.actual.missing)),i=r.total??null,o=Le(i,e,s)??Oe(t.map(u=>u.actual))??Ne,a=n?jn(o,i?.projected,i?.expected_total,i?.expected_total_after_bonuses,o.complete):o,c=n?{...o,complete:t.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(r.bonuses_expected??[]).reduce((u,h)=>u+Qe(h.amount),0);return{id:r.service_id,name:r.name,category:r.category,group:e?"income":r.group??zn(r.category),unit:r.unit??null,meter:r.meter??t.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:n?E(i?.bonuses_expected)??d:0,soFar:c,previous:Le(i?.previous,e),previousSoFar:n?Le(i?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:E(r.average_unit_price),incompleteMonths:E(r.incomplete_months)??E(i?.incomplete_months)??t.filter(u=>!u.figures.complete).length,months:t}}function Wn(r){let n=!!r.current,e=(r.services??[]).map(g=>hs(g,n)),t=(g,m)=>g.name.localeCompare(m.name),s=(g,m)=>({key:g,rows:m.sort(t),...Tt(m)}),i=g=>{let m=Un.indexOf(g);return m<0?Un.length:m},o=new Map;for(let g of e.filter(m=>!m.income))o.set(g.group,[...o.get(g.group)??[],g]);let a=[...o.entries()].sort(([g],[m])=>i(g)-i(m)).map(([g,m])=>s(g,m)),c=e.filter(g=>g.income),d=c.length?s("income",c):null,u=Tt(a),h=d?Tt([u,d],[1,-1]):u;return{year:r.year,today:r.today,currency:r.currency??void 0,current:n,firstYear:Math.min(E(r.first_year)??r.year,r.year),blocks:a,income:d,costs:u,net:h,services:e,errors:r.errors??[]}}function $e(r,n){return r?n==="after"?r.totalAfterBonuses:r.total:null}function Be(r,n,e){let t=$e(r,e),s=$e(n,e);if(t===null||s===null)return{previous:s,delta:null,percent:null,complete:!1};let i=t-s;return{previous:s,delta:i,percent:Math.abs(s)<.005?null:i/Math.abs(s)*100,complete:!!(r?.complete&&n?.complete)}}function Jn(r,n){let e=[];for(let t=n;t>=Math.min(r,n);t-=1)e.push(t);return e}function ve(r,n,e){if(e===1){let t=n.lastIndexOf("."),s=`${n.slice(0,t)}_one${n.slice(t)}`,i=r(s,{count:e});if(i!==s)return i}return r(n,{count:e})}function Q(r,n,e=0,t=!1){if(!n||n.complete)return"";let s=[];return t&&s.push(r("costs.missing.projection")),n.missing.contract&&s.push(ve(r,"costs.missing.contract",n.missing.contract)),n.missing.price&&s.push(ve(r,"costs.missing.price",n.missing.price)),n.missing.meter&&s.push(ve(r,"costs.missing.meter",n.missing.meter)),!s.length&&e&&s.push(ve(r,"costs.missing.months",e)),s.length||s.push(r("costs.missing.other")),`${r("costs.incomplete")}: ${s.join(", ")}`}function Gn(r,n){let e=n?r.services.filter(s=>s.id===n):r.services,t=[];for(let s=1;s<=12;s+=1){let i=0,o=0,a=0,c=null,d=null,u="actual",h=!0;for(let g of e){let m=g.months.find(v=>v.month===s);if(!m)continue;(m.kind==="projected"||m.kind==="mixed"&&u==="actual")&&(u=m.kind),h&&=m.figures.complete,g.income?a+=m.figures.total??0:(i+=m.figures.fixed??0,o+=m.figures.consumptionCosts??0);let f=m.previous?.total;f!=null&&(g.income?d=(d??0)+f:c=(c??0)+f)}e.every(g=>g.income)&&d!==null&&(c=-d),t.push({month:s,fixed:i,consumption:o,income:a,previous:c,kind:u,complete:h})}return t}function At(r,n=4){if(!(r>0))return 1;let e=r/n,t=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(i=>i*t>=e)??10)*t}function Xn(r,n=720,e=260){let o=n-64-8,a=e-12-24,c=Math.max(0,...r.map($=>Math.max($.fixed+$.consumption,$.previous??0))),d=Math.min(0,...r.map($=>Math.min(-$.income,$.previous??0))),u=At(c-d||1),h=Math.max(u,Math.ceil(c/u-1e-9)*u),g=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,m=a/(h-g),f=$=>12+(h-$)*m,v=[];for(let $=Math.ceil(g/u-1e-9)*u;$<=h+u/2;$+=u)v.push({value:B($)||0,y:B(f($))});let k=o/12,x=Math.max(4,k*.6),w=r.map(($,L)=>{let b=B(64+L*k+(k-x)/2),S=f(Math.max(0,$.fixed)),_=f(Math.max(0,$.fixed)+Math.max(0,$.consumption));return{month:$.month,x:b,width:B(x),fixed:{y:B(S),height:B(f(0)-S)},consumption:{y:B(_),height:B(S-_)},income:{y:B(f(0)),height:B(f(-Math.max(0,$.income))-f(0))},hatched:$.kind!=="actual",mixed:$.kind==="mixed"}}),O=r.map(($,L)=>$.previous===null?null:{x:B(64+L*k+k/2),y:B(f($.previous))});return{width:n,height:e,left:64,top:12,plotWidth:o,plotHeight:a,zero:B(f(0)),ticks:v,bars:w,line:O}}function B(r){return Math.round(r*100)/100}function et(r){let n="",e=!1;for(let t of r){if(!t){e=!1;continue}n+=`${e?"L":"M"}${t.x} ${t.y}`,e=!0}return n}var Hn=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function Zn(r){return`household-costs-${r}.csv`}function Qn(r,n){let e=new Intl.NumberFormat(n).formatToParts(1.5).find(a=>a.type==="decimal")?.value??".",t=e===","?";":",",s=a=>{if(a==null)return"";if(typeof a=="number")return ms(a).replace(".",e);let c=String(a),d=/^[=+@]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},i=[Hn.join(t)],o=[...r.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=a.income??a.category===qn,d=[...a.months??[]].sort((u,h)=>Mt(u.month)-Mt(h.month));for(let u of d){let h=Yn(u,c),g=u.projected??null,m=String(h.month).padStart(2,"0"),f={year:r.year,month:`${r.year}-${m}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??zn(a.category),kind:h.kind,complete:h.figures.complete?"yes":"no",days:E(u.days),days_without_contract:E(u.days_without_contract),days_without_price:E(u.days_without_price),days_without_meter:E(u.days_without_meter),fixed:h.actual.fixed,consumption_costs:h.actual.consumptionCosts,consumption:h.actual.consumption,unit:a.unit??null,bonuses:h.actual.bonuses,total:h.actual.total,total_after_bonuses:h.actual.totalAfterBonuses,projected_fixed:E(g?.fixed),projected_consumption_costs:E(g?.consumption_costs),projected_consumption:E(g?.consumption),projection:g?.projection??null,expected_total:h.kind==="actual"?null:h.figures.total,expected_total_after_bonuses:h.kind==="actual"?null:h.figures.totalAfterBonuses,previous_total:h.previous?.total??null,previous_total_after_bonuses:h.previous?.totalAfterBonuses??null,currency:r.currency??null};i.push(Hn.map(v=>s(f[v])).join(t))}}return`${i.join(`\r
`)}\r
`}function ms(r){let n=r.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var er=T`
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
`;function It(r,n,e,t,s){return n.height<=0?p:N`<rect class=${t} x=${r} y=${n.y} width=${e} height=${n.height} mask=${s?"url(#hc-hatch)":p}></rect>`}function tt(r,n=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${r} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":p}></rect>
  </svg>`}function fs(){return N`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function tr(r){let{months:n,t:e,locale:t,currency:s}=r,i=Xn(n),o=Ie(t),a=Ie(t,"long"),c=f=>P(f,s,t),d=f=>P(f,s,t,0).replace(/[.,]00(?=\D*$)/,""),u=n.some(f=>f.previous!==null),h=n.some(f=>f.kind!=="actual"),g=i.left+i.plotWidth,m=i.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:r.title})}</figcaption>
    <svg viewBox="0 0 ${i.width} ${i.height}" aria-hidden="true" focusable="false">
      <defs>${fs()}</defs>
      ${i.ticks.map(f=>N`<line class=${f.value===0?"axis":"grid"} x1=${i.left} x2=${g} y1=${f.y} y2=${f.y}></line>
          <text x=${i.left-6} y=${f.y+4} text-anchor="end">${d(f.value)}</text>`)}
      ${i.bars.map((f,v)=>N`<g>
          ${It(f.x,f.fixed,f.width,"fixed",f.hatched)}
          ${It(f.x,f.consumption,f.width,"consumption",f.hatched)}
          ${It(f.x,f.income,f.width,"income",f.hatched)}
          ${n[v].complete?p:N`<circle class="incomplete" cx=${f.x+f.width/2} cy=${Math.min(f.consumption.y,f.fixed.y,i.zero)-6} r="3"></circle>`}
          <text x=${i.left+v*m+m/2} y=${i.height-6} text-anchor="middle">${o[v]}</text>
        </g>`)}
      ${u?N`<path class="previous" d=${et(i.line)}></path>
          ${i.line.map(f=>f?N`<circle class="previous-dot" cx=${f.x} cy=${f.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${tt("fixed")}${e("costs.column.fixed")}</li>
      <li>${tt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${r.hasIncome?l`<li>${tt("income")}${e("costs.income")}</li>`:p}
      ${h?l`<li>${tt("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17" style="stroke:var(--primary-text-color);stroke-width:2;stroke-dasharray:5 3;fill:none"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${n.some(f=>!f.complete)?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="3" style="fill:var(--warning-color, #ffa600)"></circle></svg>${e("costs.incomplete")}
          </li>`:p}
    </ul>
    <div class="visually-hidden">
    <table>
      <caption>${e("costs.chart.values",{name:r.title})}</caption>
      <thead>
        <tr>
          <th scope="col">${e("costs.column.month")}</th>
          <th scope="col">${e("costs.column.fixed")}</th>
          <th scope="col">${e("costs.column.consumption_costs")}</th>
          ${r.hasIncome?l`<th scope="col">${e("costs.income")}</th>`:p}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.map((f,v)=>l`<tr>
            <th scope="row">${a[v]}</th>
            <td>${c(f.fixed)}</td>
            <td>${c(f.consumption)}</td>
            ${r.hasIncome?l`<td>${c(f.income)}</td>`:p}
            <td>${c(f.previous)}</td>
            <td>${[e(`costs.kind.${f.kind}`),f.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var gs=/^(\d{4})-(\d{2})-(\d{2})$/;function nt(r){if(typeof r!="string")return!1;let n=gs.exec(r);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===r:!1}function Dt(r){let[n,e,t]=r.split("-").map(Number);return new Date(Date.UTC(n,e-1,t))}function nr(r){return r.toISOString().slice(0,10)}function H(r,n){let e=Dt(r);return e.setUTCDate(e.getUTCDate()+n),nr(e)}function ie(r,n){let[e,t,s]=r.split("-").map(Number),i=e*12+(t-1)+n,o=Math.floor(i/12),a=i-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return nr(new Date(Date.UTC(o,a,Math.min(s,c))))}function rt(r,n){return Math.round((Dt(n).getTime()-Dt(r).getTime())/864e5)}function ye(r=new Date){let n=r.getFullYear(),e=String(r.getMonth()+1).padStart(2,"0"),t=String(r.getDate()).padStart(2,"0");return`${n}-${e}-${t}`}function Ft(...r){let n=null;for(let e of r)e&&(n===null||e>n)&&(n=e);return n}function rr(...r){let n=null;for(let e of r)e&&(n===null||e<n)&&(n=e);return n}var sr=["fixed","consumption_costs","bonuses","total"],bs=new Set(["unreadable","meter_unreadable","calculation_failed"]);function Ot(r,n,e){return r?n==="fixed"?r.fixed:n==="consumption_costs"?r.consumptionCosts:n==="bonuses"?r.bonuses:$e(r,e):null}var Lt=class extends R{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.narrow=!1,this.currentYear=Number(ye().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[D,er,T`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let t=++this.request;this.loading=!0;try{let s=await Pn(this.hass,e);if(t!==this.request)return;this.result=s,this.view=Wn(s),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(i=>i.id===this.selected)&&(this.selected=null),this.error=null}catch(s){if(t!==this.request)return;this.error=V(s)}finally{t===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result)return;let e=new Blob([Qn(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),t=URL.createObjectURL(e),s=document.createElement("a");s.href=t,s.download=Zn(this.result.year),s.style.display="none",this.renderRoot.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(t),0)}money(e){return P(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:p}render(){let e=this.t,t=this.view,s=Jn(t?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
      <div class="toolbar">
        <label>
          ${e("costs.year")}
          <select @change=${this.selectYear} .value=${String(this.year)}>
            ${s.map(i=>l`<option value=${i} ?selected=${i===this.year}>${i}</option>`)}
          </select>
        </label>
        <label>
          ${e("costs.basis")}
          <select @change=${i=>this.basis=i.target.value}>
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
    </div>`}renderYear(e){let t=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${t("costs.no_services")}</p>`;let s=e.services.find(i=>i.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p style="margin:0 0 4px">${t("costs.error.heading")}</p>
            <ul style="margin:0">
              ${e.errors.map(i=>{let o=bs.has(i.code)?i.code:"other";return l`<li>${t(`costs.error.${o}`,{name:i.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?l`<p class="muted" style="margin:0">
            ${t("costs.current_note",{date:y(e.today,this.locale)})}
          </p>`:p}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${t("costs.table_title",{year:e.year})}</h2>
        <div class="scroll">${this.renderTable(e)}</div>
      </section>
      ${s?this.renderMonths(e,s):p}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${s?t("costs.chart.service",{name:s.name}):t("costs.chart.household")}</h2>
          ${s?l`<button class="small" @click=${()=>this.selected=null}>${t("costs.chart.show_household")}</button>`:p}
        </div>
        ${tr({months:Gn(e,s?.id??null),t,locale:this.locale,currency:e.currency,title:s?.name??t("costs.household"),hasIncome:s?s.income:!!e.income})}
      </section>
    `}renderTable(e){let t=this.t,s=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${t("costs.column.service")}</th>
          ${sr.map(i=>l`<th class="num" scope="col">
              ${t(`costs.column.${i}`)}
              ${i==="total"&&s?l`<span class="sub">${t("costs.so_far")} / ${t("costs.expected_year_end")}</span>`:p}
            </th>`)}
          <th class="num" scope="col">${t("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${t("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(i=>this.renderBlock(e,i,t(`costs.group.${i.key}`),t("costs.subtotal",{name:t(`costs.group.${i.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,t("costs.income"),t("costs.income_total"),!0):p}
      <tfoot>
        ${e.income?this.renderTotalRow(e,t("costs.household_costs"),e.costs,""):p}
        ${e.income?this.renderTotalRow(e,t("costs.income"),e.income,"",!0):p}
        ${this.renderTotalRow(e,e.income?t("costs.household_net"):t("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,t,s,i,o=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${s}</th>
      </tr>
      ${t.rows.map(a=>this.renderServiceRow(e,a))}
      ${t.rows.length>1?this.renderTotalRow(e,i,t,"subtotal",o):p}
    </tbody>`}renderServiceRow(e,t){let s=this.t,i=this.selected===t.id,o=e.current?t.soFar?.consumption??null:t.consumption,a=t.averageUnitPrice;return l`<tr class=${i?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${i?"true":"false"} aria-controls="months" @click=${()=>this.toggle(t)}>
          ${t.name}
        </button>
        ${t.meter&&o!==null?l`<span class="sub">
              ${Fe(o,t.unit,this.locale)}${e.current?` ${s("costs.so_far")}`:""}
              ${a!==null?l` · ${s("costs.average_price",{price:P(a,e.currency,this.locale,4),unit:t.unit??""})}`:p}
            </span>`:p}
        ${t.incompleteMonths?l`<span class="sub">${ve(s,"costs.months.incomplete",t.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,t,t.incompleteMonths,t.income)}
    </tr>`}renderTotalRow(e,t,s,i,o=!1){return l`<tr class=${i}>
      <th class="name" scope="row">${t}</th>
      ${this.renderFigures(e,s,0,o)}
    </tr>`}renderFigures(e,t,s,i){let o=this.t,a=this.basis,c=sr.map(h=>{let g=h==="total"?this.mark(Q(o,e.current?t.soFar:t.year,s)):p;if(!e.current)return l`<td class="num">${this.money(Ot(t.year,h,a))}${g}</td>`;let m=h==="total"?this.mark(Q(o,t.year,s)):p,f=h==="bonuses"?t.expectedBonuses||null:Ot(t.year,h,a),v=f===null?h==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(h==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(f)})}${m}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(Ot(t.soFar,h,a))}${g}</span>
        ${v}
      </td>`});if(!e.current){let h=Be(t.year,t.previous,a);return l`${c}
        <td class="num">${this.money(h.previous)}${this.mark(Q(o,t.previous))}</td>
        <td class="num">${this.renderDelta(h,i)}</td>`}let d=Be(t.soFar,t.previousSoFar,a),u=Be(t.year,t.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(Q(o,t.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(Q(o,t.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,i)}</span>
        <span class="line sub expected">${this.renderDelta(u,i)}</span>
      </td>`}renderDelta(e,t=!1){let s=this.t;if(e.delta===null)return l`–`;let i=t?-e.delta:e.delta,o=i>.005?"up":i<-.005?"down":"",a=On(e.percent,this.locale);return l`<span class=${o}>${De(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?p:this.mark(s("costs.comparison_incomplete"))}`}renderMonths(e,t){let s=this.t,i=Ie(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${s("costs.months_title",{name:t.name,year:e.year})}</h2>
        <button class="small" @click=${()=>this.selected=null}>${s("costs.close_months")}</button>
      </div>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="name" scope="col">${s("costs.column.month")}</th>
              <th class="num" scope="col">${s("costs.column.fixed")}</th>
              <th class="num" scope="col">${s("costs.column.consumption_costs")}</th>
              ${t.meter?l`<th class="num" scope="col">${s("costs.column.consumption")}</th>`:p}
              <th class="num" scope="col">${s("costs.column.bonuses")}</th>
              <th class="num" scope="col">${s("costs.column.total")}</th>
              <th class="num" scope="col">${s("costs.column.previous")} (${e.year-1})</th>
              <th class="num" scope="col">${s("costs.column.difference")}</th>
            </tr>
          </thead>
          <tbody>
            ${t.months.map(o=>this.renderMonth(t,o,i[o.month-1]))}
          </tbody>
        </table>
      </div>
    </section>`}renderMonth(e,t,s){let i=this.t,o=this.basis,a=t.figures,c=t.kind!=="actual",d=c?"num expected":"num",u=t.kind==="projected"&&(t.projection==="unavailable"||t.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${s}
        ${c?l`<span class="sub expected">${i(`costs.kind.${t.kind}`)}</span>`:p}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${d}>${Fe(t.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money($e(a,o))}${this.mark(Q(i,a,0,u))}</td>
      <td class="num">${this.money($e(t.previous,o))}${this.mark(Q(i,t.previous))}</td>
      <td class="num">${this.renderDelta(Be(a,t.previous,o),e.income)}</td>
    </tr>`}};I("household-contracts-costs",Lt);var Nt=class extends R{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[D,T`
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
    </dialog>`}updated(n){if(!n.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(n){n.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};I("household-contracts-dialog",Nt);var ir=/^-?\d+(\.\d+)?$/;function ae(r){if(!ir.test(r))return null;let n=r.startsWith("-"),e=n?r.slice(1):r,[t,s=""]=e.split("."),i=BigInt(t+s);return{coef:n?-i:i,scale:s.length}}function Ue(r){let n=r.coef<0n,e=(n?-r.coef:r.coef).toString(),t=r.scale;for(;t>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),t-=1;t>0&&e==="0"&&(t=0),e=e.padStart(t+1,"0");let s=e.slice(0,e.length-t),i=e.slice(e.length-t);return(n&&e.replace(/0/g,"")!==""?"-":"")+(i?`${s}.${i}`:s)}function xe(r){let n=ae(r);if(n===null)return 0;let e=Ue(n),t=e.indexOf(".");return t<0?0:e.length-t-1}function oe(r){return 10n**BigInt(r)}function Bt(r,n,e){let t=r*oe(e),s=n;s<0n&&(t=-t,s=-s);let i=t<0n,o=i?-t:t,a=o/s,d=o%s*2n;return(d>s||d===s&&a%2n===1n)&&(a+=1n),{coef:i?-a:a,scale:e}}function vs(r,n){return r.scale<=n?r:Bt(r.coef,oe(r.scale),n)}function or(r,n,e=6){let t=ae(r),s=ae(n);if(t===null||s===null)return null;let i=oe(2+s.scale)+s.coef,o=t.coef*i,a=oe(t.scale+s.scale+2);return Ue(Bt(o,a,e))}function ar(r,n,e=10){let t=ae(r),s=ae(n);if(t===null||s===null)return null;let i=oe(2+s.scale)+s.coef;if(i===0n)return null;let o=t.coef*oe(2+s.scale),a=i*oe(t.scale);return Ue(Bt(o,a,e))}function j(r){let n=r.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let t=n.replace(",","."),s=t.startsWith(".")?`0${t}`:t.replace(/^-\./,"-0.");if(!ir.test(s))return null;let i=ae(s);return i===null?null:Ue(i)}function le(r,n=6){let e=ae(r);return e===null?r:Ue(vs(e,n))}var lr=["price_period","notice","bonus","advance"],_e={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances"};function He(r){return lr.includes(r.kind)?`contract:${r.contract}/${r.kind}:${r.index}`:`${r.kind}:${r.index}`}function F(r){return JSON.parse(JSON.stringify(r))}function st(r){return Array.isArray(r)?`[${r.map(st).join(",")}]`:r!==null&&typeof r=="object"?`{${Object.entries(r).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${JSON.stringify(e)}:${st(t)}`).join(",")}}`:JSON.stringify(r)??"null"}function Ut(r,n){return r===null||n===null?!1:st(r)!==st(n)}function cr(r){return{...r,price_periods:r.price_periods??[],notices:r.notices??[],bonuses:r.bonuses??[],advances:r.advances??[]}}function dr(r){let n=F(r);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(cr),n}function Ht(r,n){let e=_e[n.kind];if(lr.includes(n.kind)){let t=r.contracts[n.contract??-1];if(!t)throw new RangeError(`no contract ${n.contract}`);return t[e]}return r[e]}function de(r,n){try{return Ht(r,n)[n.index]}catch{return}}function ue(r,n,e){let t=F(r),s=Ht(t,n),i=n.kind==="contract"?cr(e):e,o=n.index;return o<0||o>=s.length?(s.push(F(i)),o=s.length-1):s[o]=F(i),{data:t,ref:{...n,index:o}}}function ur(r,n){let e=de(r,n);if(!e)return{};if(n.kind==="contract"){let t=e;return{price_periods:t.price_periods.length,notices:t.notices.length,bonuses:t.bonuses.length,advances:t.advances.length}}if(n.kind==="price_period"){let t=e,s=r.contracts[n.contract??-1],i=t.period_id?s.notices.filter(o=>o.period_id===t.period_id).length:0;return{components:t.components.length,linked_notices:i}}return{}}function pr(r,n){let e=F(r),t=Ht(e,n),[s]=t.splice(n.index,1);if(n.kind==="price_period"&&s){let i=s.period_id;if(i)for(let o of e.contracts[n.contract??-1].notices)o.period_id===i&&(o.period_id=null)}return e}function $s(r){return r.first_term_end?r.first_term_end:r.minimum_term&&r.start?H(ie(r.start,r.minimum_term),-1):null}function W(r){return r.end?r.end:r.renewal==="none"?$s(r):null}function hr(r,n){let e=W(r);return!!(n&&e&&n>e)}function mr(r,n){let e=W(r);return!e||!n.valid_from?!1:(n.in_arrears?ie(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}var ys=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function fr(r){return!W(r)}function xs(r,n){let e=n??W(r);if(!e)throw new Error("end_required");let t={supplier:r.supplier,start:H(e,1),renewal:r.renewal,price_periods:[],notices:[],bonuses:[],advances:[]};for(let s of ys){let i=r[s];i!=null&&(t[s]=F(i))}return t}function gr(r,n,e){let t=F(r),s=t.contracts[n];if(!s)throw new RangeError(`no contract ${n}`);if(!W(s)){if(!e)throw new Error("end_required");s.end=e}let i=xs(s),o=ue(t,{kind:"contract",index:-1},i);return t=o.data,{data:t,ref:o.ref}}function _s(r,n){return{valid_from:n,valid_to:null,components:r.components.map(t=>{let{gross:s,includes_tax:i,...o}=F(t);return t.includes_tax&&t.gross!==void 0?{...o,gross:t.gross,includes_tax:!0}:o}),source_ref:null}}function br(r,n,e,t){let s=de(r,{kind:"price_period",contract:n,index:e});if(!s)throw new RangeError(`no price period ${e}`);return ue(r,{kind:"price_period",contract:n,index:-1},_s(s,t))}function we(r,n){if(!n)return null;let e=null;for(let t of r)t.valid_from<=n&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e?e.rate:null}function pe(r,n){let e=r.taxed!==!1;if(r.includes_tax&&r.gross!==void 0)return e?{net:n===null?null:ar(r.gross,n),gross:r.gross}:{net:r.gross,gross:r.gross};let t=r.net??null;return t===null?{net:null,gross:null}:e?{net:t,gross:n===null?null:or(t,n,6)}:{net:t,gross:t}}function it(r,n,e){let t=pe(r,e);return(n==="gross"?t.gross:t.net)??""}function vr(r,n,e,t){let s=j(e);if(s===null)return null;let{net:i,gross:o,includes_tax:a,...c}=r;return j(it(r,n,t))===s?F(r):n==="gross"&&r.taxed!==!1?{...c,gross:s,includes_tax:!0}:{...c,net:s}}function qt(r){let n=F(r);for(let e of n.contracts)for(let t of e.price_periods)t.components=t.components.map(s=>{let{gross:i,includes_tax:o,net:a,...c}=s;return o&&i!==void 0?{...c,gross:i,includes_tax:!0}:a===void 0?c:{...c,net:a}});return n}function zt(r){return r.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function Kt(r,n){let e=zt(r);if(e.length===0)return null;let t=null;for(let s of e)r.contracts[s].start<=n&&(t=s);return t??e[0]}var ws=200,qe=100,ks=3650,Vt=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],jt=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Yt=["indefinite","fixed","none"],ot=["days","weeks","months"],Wt=["full","restricted","energy_only","fixed_price"],Ss=["energy_de","telecom_de","window","none"],Es=["keep","switched","cancelled"],Cs=["increase","decrease","terms"],$r=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Rs=["per_day","per_month","per_year"],Ts=[1,2,3,6,12],ze=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check"],he={name:"source_ref",type:"text",max:ws},at={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},he],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},he],contract:[{name:"supplier",type:"text",required:!0,max:qe},{name:"tariff",type:"text",max:qe},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:Yt},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:r=>r.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:r=>r.renewal==="fixed"},{name:"guarantee_type",type:"select",options:Wt,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:Ss,empty:!0},{name:"special_window",type:"duration",visible:r=>r.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:Es,empty:!0},{name:"lead_days",type:"lead_days"},he],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},he],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:Cs},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},he],bonus:[{name:"label",type:"text",required:!0,max:qe},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},he],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:Ts},{name:"in_arrears",type:"boolean"},he]};function yr(r,n={}){let e=n.day??"";switch(r){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null}}}function Ms(r,n){return r==null?"":String(r).replace(".",n)}function xr(r,n,e="."){let t={},s=n;for(let i of at[r]){let o=s[i.name];switch(i.type){case"boolean":t[i.name]=o===!0;break;case"tristate":t[i.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":t[i.name]=Ms(o,e);break;case"duration":{let a=o;t[i.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};t[i.name]=Object.fromEntries(ze.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:t[i.name]=o==null?"":String(o)}}return t}function Ps(r,n){return r.visible?r.visible(n):!0}function _r(r,n,e){let t=F(n),s=[];for(let i of at[r]){if(i.type==="components")continue;if(!Ps(i,e)){t[i.name]=null;continue}let o=e[i.name];switch(i.type){case"text":{let a=String(o??"").trim();i.max!==void 0&&a.length>i.max&&s.push({field:i.name,code:"text_too_long"}),t[i.name]=a===""?null:a;break}case"date":{let a=String(o??"");a!==""&&!nt(a)&&s.push({field:i.name,code:"invalid_value"}),t[i.name]=a===""?null:a;break}case"integer":{let a=String(o??"").trim();if(a===""){t[i.name]=null;break}let c=Number(a);Number.isInteger(c)?((i.min!==void 0&&c<i.min||i.max!==void 0&&c>i.max)&&s.push({field:i.name,code:"invalid_value"}),t[i.name]=c):(s.push({field:i.name,code:"invalid_value"}),t[i.name]=null);break}case"decimal":{let a=String(o??"").trim();if(a===""){t[i.name]=null;break}let c=j(a);c===null?(s.push({field:i.name,code:"invalid_value"}),t[i.name]=null):(xe(c)>6&&s.push({field:i.name,code:"too_many_decimals"}),t[i.name]=c);break}case"select":{let a=String(o??""),c=i.options?.find(d=>String(d)===a);t[i.name]=a===""?null:c??a;break}case"boolean":t[i.name]=o===!0;break;case"tristate":t[i.name]=o==="yes"?!0:o==="no"?!1:null;break;case"duration":{let a=o??{},c=String(a.number??"").trim();if(c===""){t[i.name]=null;break}let d=Number(c);(!Number.isInteger(d)||d<0)&&s.push({field:i.name,code:"invalid_value"});let u=n[i.name];t[i.name]={...u??{},number:Number.isInteger(d)?d:0,unit:a.unit||"months"};break}case"lead_days":{let a=o??{},c=n[i.name]??{},d={};for(let[u,h]of Object.entries(c))ze.includes(u)||(d[u]=h);for(let u of ze){let h=String(a[u]??"").trim();if(h==="")continue;let g=Number(h);if(!Number.isInteger(g)||g<0||g>ks){s.push({field:i.name,code:"invalid_value"});continue}d[u]=g}t[i.name]=d;break}}i.required&&(t[i.name]===null||t[i.name]==="")&&(s.some(a=>a.field===i.name)||s.push({field:i.name,code:"required"}))}return{item:t,problems:s}}function Y(r){return r==="unit_price"?["per_unit"]:Rs}function X(r){return jt.has(r)?$r:$r.filter(n=>n!=="unit_price")}var wr="/config/integrations/integration/household_contracts",Jt=class extends R{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[D,T`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Cn(this.hass),this.error=null}catch(e){this.error=V(e)}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${this.error}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.result.services??[],s=Is(t);return l`<div class="page">
      <div class="head">
        <p class="muted" style="margin:0">${e("overview.intro")}</p>
        <a class="button" href=${As(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${t.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${s.map(([i,o])=>l`<section aria-labelledby="cat-${i}">
          <h2 id="cat-${i}" style="margin-bottom:8px">${e(`category.${i}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let t=this.t,s=this.locale,i=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(m=>m!=="period_gap"&&m!=="contract_gap").length,u=e.price,h=u?.unit??null,g=e.balance?.balance;return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${m=>this.open(m,e)}>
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
              <dd>${y(o.start,s)} – ${o.end?y(o.end,s):t("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${t("overview.next_possible_end")}</dt><dd>${y(o.next_possible_end,s)}</dd>`:p}
              ${o.guarantee_until?l`<dt>${t("contract.guarantee")}</dt><dd>${t("common.until_date",{date:y(o.guarantee_until,s)})}</dd>`:p}`:p}
        ${a?l`<dt>${t("overview.next_deadline")}</dt>
              <dd>${y(a.date,s)}, ${t(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${t("deadline.overdue")}</span>`:p}</dd>`:p}
        ${typeof u?.gross_per_unit=="number"?l`<dt>${t("overview.price_unit")}</dt><dd>${P(u.gross_per_unit,i,s,4)}${h?` / ${h}`:""}</dd>`:p}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${t("overview.price_year")}</dt><dd>${P(u.fixed_per_year,i,s)}</dd>`:p}
        ${typeof g=="number"?l`<dt>${t("overview.balance")}</dt><dd>${P(g,i,s)}</dd>`:p}
      </dl>
    </a>`}open(e,t){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(t.service_id)}`},bubbles:!0,composed:!0})))}};function As(r){return r?`${wr}#config_entry=${encodeURIComponent(r)}`:wr}function Is(r){let n=new Map;for(let t of r){let s=n.get(t.category)??[];s.push(t),n.set(t.category,s)}let e=t=>{let s=Vt.indexOf(t);return s<0?Vt.length:s};return[...n.entries()].sort(([t],[s])=>e(t)-e(s)).map(([t,s])=>[t,s.sort((i,o)=>i.name.localeCompare(o.name))])}I("household-contracts-overview",Jt);var Ds=["electricity","gas","heat","internet","mobile","insurance","other"],Fs=36,ee=60,Zt=10,Os=["previous_year","average","typed","fixed_only","unavailable"];function Rr(r){return!!(r&&Ds.includes(r))}function Tr(r,n){return r==="gas"?n||"kWh":r==="electricity"||r==="heat"?"kWh":null}function ct(r){return jt.has(r)}function Qt(r){return{kind:r,basis:r==="base_fee"?"per_month":Y(r)[0],taxed:!0,label:"",mode:"gross",text:""}}function en(r){return{supplier:"",tariff:"",start:"",components:(X(r).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(Qt),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function Ve(r,n,e,t,s){let i=r.trim();if(i==="")return null;let o=Number(i);return!/^\d+$/.test(i)||!Number.isInteger(o)||o<e||o>t?(s.push({field:n,code:"invalid_value"}),null):o}function Gt(r,n,e,t=!1){let s=j(r);return s===null?(e.push({field:n,code:r.trim()?"invalid_value":"required"}),null):(xe(s)>6?e.push({field:n,code:"too_many_decimals"}):t&&!(Number(s)>0)&&e.push({field:n,code:"invalid_value"}),s)}function lt(r,n,e,t){let s=r.trim();return s.length>qe&&e.push({field:n,code:"text_too_long"}),t&&s===""&&e.push({field:n,code:"required"}),s===""?null:s}function kr(r,n,e){let t=Ve(r.number,n,0,1200,e);return t===null?null:{number:t,unit:r.unit||"months"}}function dt(r,n){let e=[],t={};t.supplier=lt(r.supplier,"supplier",e,!0);let s=lt(r.tariff,"tariff",e,!1);s&&(t.tariff=s),r.start&&(nt(r.start)?t.start=r.start:e.push({field:"start",code:"invalid_value"})),r.components.length===0&&e.push({field:"components",code:"required"});let i=X(n);t.components=r.components.map((u,h)=>{let g=`components[${h}]`;i.includes(u.kind)||e.push({field:g,code:"invalid_value"});let m={kind:u.kind,basis:u.basis,taxed:u.taxed};if(u.kind==="other_fixed"){let v=lt(u.label,`${g}.label`,e,!1);v&&(m.label=v)}let f=Gt(u.text,`${g}.amount`,e);return f!==null&&(u.mode==="gross"&&u.taxed?(m.gross=f,m.includes_tax=!0):m.net=f),m});let o=Ve(r.minimum_term,"minimum_term",0,ee,e);o!==null&&(t.minimum_term=o);let a=kr(r.notice_period,"notice_period",e);if(a&&(t.notice_period=a),t.renewal=r.renewal||"indefinite",t.renewal==="indefinite"){let u=kr(r.renewal_notice,"renewal_notice",e);u&&(t.renewal_notice=u)}if(t.renewal==="fixed"){let u=Ve(r.renewal_months,"renewal_months",1,1200,e);u!==null&&(t.renewal_months=u)}r.guarantee_type&&(t.guarantee_type=r.guarantee_type);let c=Ve(r.guarantee_months,"guarantee_months",0,ee,e);c!==null&&(t.guarantee_months=c),r.bonuses.length>Zt&&e.push({field:"bonuses",code:"invalid_value"}),t.bonuses=r.bonuses.map((u,h)=>{let g=`bonuses[${h}]`,m={label:lt(u.label,`${g}.label`,e,!0),amount:Gt(u.amount,`${g}.amount`,e,!0)},f=Ve(u.after_months,`${g}.after_months`,0,ee,e);return f===null&&u.after_months.trim()===""&&e.push({field:`${g}.after_months`,code:"required"}),m.after_months=f,m});let d=null;if(r.consumption.trim()!==""){let u=Gt(r.consumption,"consumption",e,!0);u!==null&&Number(u)>0&&(d=Number(u))}return{offer:t,consumption:d,problems:e}}function Ls(r){let n=(r??"").split(".").filter(Boolean);n[0]==="offer"&&n.shift();let[e,t]=n;if(!e||e==="offer")return null;let s=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(s){let i=`${s[1]}[${s[2]}]`;return t?s[1]==="components"?["net","gross","includes_tax","amount"].includes(t)?`${i}.amount`:i:`${i}.${t}`:i}return e.replace(/\[\d+\]$/,"")}function Mr(r){let n=new Map;for(let e of r){let t=Ls(e.path),s=n.get(t)??[];s.push(e),n.set(t,s)}return n}function A(r){return r!==null&&typeof r=="object"&&!Array.isArray(r)?r:null}function M(r){return typeof r=="number"&&Number.isFinite(r)?r:typeof r=="string"&&r.trim()!==""&&Number.isFinite(Number(r))?Number(r):null}function me(r){return M(r)??0}function C(r){return typeof r=="string"&&r!==""?r:null}function Sr(r,n){let e=A(r.first_year)??r;return{fixed:M(e.fixed),consumptionCosts:M(e.consumption_costs),total:M(e.total),termTotal:M(r.term_total)??n,guaranteeUntil:C(r.guarantee_until),daysBeyondGuarantee:me(r.days_beyond_guarantee),daysWithoutPrice:me(r.days_without_price)}}function Ns(r){let n=A(r);return M(n?n.average:r)}function Er(r){if(r==null)return null;let n=M(r);if(n!==null)return{month:n,last:null};let e=A(r),t=M(e?.month);return e&&t!==null?{month:t,last:C(e.last)??C(e.date)}:null}function Bs(r,n){let e=A(r)??{},t=Array.isArray(e.bonuses)?e.bonuses.reduce((s,i)=>s+(M(A(i)?.amount??i)??0),0):me(e.bonuses);return{month:M(e.month)??n+1,first:C(e.first),last:C(e.last),current:M(A(e.current)?.total??e.current),offer:M(A(e.offer)?.total??e.offer),bonuses:t,cumulative:M(e.cumulative??e.cumulative_saving)}}function Cr(r,n,e){let t=r.filter(i=>i.month<=n);if(t.length<n)return null;let s=0;for(let i of t){let o=e(i);if(o===null)return null;s+=o}return s}function Pr(r){let n=A(r)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=Array.isArray(n.months)?n.months.map(Bs):[],t=Math.max(12,M(n.term_months)??12),s=A(n.basis)??{},i=A(n.current),o=A(n.offer)??{},a=A(n.switch)??{},c=A(a.special_cancellation),d=i?{...Sr(i,Cr(e,t,g=>g.current)),contractKey:C(i.contract_key),supplier:C(i.supplier)??"",tariff:C(i.tariff),assumedPrices:i.assumed_prices===!0,assumedDays:me(i.assumed_days)}:null,u={...Sr(o,Cr(e,t,g=>g.offer)),bonuses:(Array.isArray(o.bonuses)?o.bonuses:[]).map(g=>{let m=A(g)??{};return{label:C(m.label)??"",amount:M(m.amount)??0,expected:C(m.expected)}})},h=A(n.first_year)??{};return{valid:!0,today:C(n.today),currency:C(n.currency)??void 0,unit:C(n.unit),start:C(n.start)??"",firstYear:{first:C(h.first),last:C(h.last)},termMonths:t,horizonMonths:M(n.horizon_months)??Math.max(Fs,t),basis:{source:C(s.source)??"unavailable",consumption:M(s.consumption),basisDays:Ns(s.basis_days),scale:M(s.scale)},current:d,offer:u,savingPerYear:M(n.saving_per_year),bonusesInTerm:me(n.bonuses_in_term),savingOverTerm:M(n.saving_over_term),breakEven:Er(n.break_even),advantageEnds:Er(n.advantage_ends),complete:n.complete!==!1,months:e,switchDates:{currentEnd:C(a.current_end),lastCancelDay:C(a.last_cancel_day),earliestStart:C(a.earliest_start),gapDays:me(a.gap_days),overlapDays:me(a.overlap_days),specialCancellation:c?{key:C(c.key)??"",date:C(c.date)}:null,offerFirstEnd:C(a.offer_first_end),offerFirstCancelBy:C(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:A(n.contract)?n.contract:null}}function Ar(r){return r===null?"none":r>=.005?"better":r<=-.005?"worse":"even"}function Ir(r){return{current:r.current?.termTotal??null,offer:r.offer.termTotal===null?null:r.offer.termTotal-r.bonusesInTerm}}function Dr(r,n){let e=[],t=ct(n);if(r.current||e.push({key:"offer.mark.no_current",level:"info"}),!r.complete){let s=!1;r.current&&r.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:r.current.daysWithoutPrice,level:"warning"}),s=!0),r.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:r.offer.daysWithoutPrice,level:"warning"}),s=!0),t&&(r.basis.source==="fixed_only"||r.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),s=!0),s||e.push({key:"offer.mark.incomplete",level:"warning"})}if(r.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:r.current.assumedDays,level:"info"}),t)for(let[s,i]of[["current",r.current],["offer",r.offer]])!i||i.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${i.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${s}`,count:i.daysBeyondGuarantee,date:i.guaranteeUntil,level:"info"});return e}function Fr(r,n){let e=Os.includes(r.basis.source)?r.basis.source:"unavailable";return e==="fixed_only"?ct(n)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function Or(r){let n=r.switchDates,e=[];return r.current?(n.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:n.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),n.currentEnd&&e.push({key:"offer.switch.current_end",date:n.currentEnd})):e.push({key:"offer.switch.no_current"}),n.earliestStart&&e.push({key:"offer.switch.earliest_start",date:n.earliestStart}),e.push({key:"offer.switch.start",date:r.start}),n.gapDays>0&&e.push({key:"offer.switch.gap",count:n.gapDays}),n.overlapDays>0&&e.push({key:"offer.switch.overlap",count:n.overlapDays}),n.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:n.specialCancellation.date}),n.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:n.offerFirstCancelBy}),n.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:n.offerFirstEnd}),!n.offerFirstCancelBy&&!n.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function Ke(r){return Math.round(r*10)/10}function Lr(r,n=720,e=240){let o=n-64-12,a=e-12-24,c=r.months,d=c.map(_=>_.cumulative).filter(_=>_!==null),u=Math.max(0,...d),h=Math.min(0,...d),g=At(u-h||1),m=Math.max(u>0?g:0,Math.ceil(u/g-1e-9)*g),f=Math.min(h<0?-g:0,Math.floor(h/g+1e-9)*g),v=m-f||g,k=a/v,x=_=>12+(m-_)*k,w=[];for(let _=f;_<=m+g/2;_+=g)w.push({value:Ke(_)||0,y:Ke(x(_))});let O=Math.max(1,c.length),$=o/O,L=_=>Ke(64+_*$+$/2),b=_=>c.findIndex(K=>K.month===_),S=r.breakEven?b(r.breakEven.month):-1;return{width:n,height:e,left:64,top:12,plotWidth:o,plotHeight:a,zero:Ke(x(0)),ticks:w,points:c.map((_,K)=>_.cumulative===null?null:{x:L(K),y:Ke(x(_.cumulative))}),bonuses:c.flatMap((_,K)=>_.bonuses>0?[{x:L(K),month:_.month}]:[]),labels:c.flatMap((_,K)=>_.month===1||_.month%6===0?[{x:L(K),month:_.month}]:[]),breakEven:S>=0?{x:L(S),month:c[S].month}:null}}var Us=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function Xt(r){if(Array.isArray(r))return r.map(Xt);let n=A(r);return n?Object.fromEntries(Object.entries(n).filter(([e])=>!Us.includes(e)).map(([e,t])=>[e,Xt(t)])):r}function ut(r,n){if(!n)return null;let e=r.contracts.findIndex(t=>t.contract_key===n);return e>=0?e:null}function Nr(r,n){let e=ut(r,n);return e!==null&&!r.contracts[e].end}function Br(r){return H(r,-1)}function Ur(r,n,e,t){let s=r,i=ut(r,e);return i!==null&&t&&!r.contracts[i].end&&(s=F(r),s.contracts[i].end=t),ue(s,{kind:"contract",index:-1},Xt(F(n)))}function Hr(r){return ie(r,ee)}var Hs=/^([^[\]]+)((?:\[\d+\])*)$/;function qs(r){let n=[];for(let e of r.split(".")){if(e==="")continue;let t=Hs.exec(e);if(!t){n.push({name:e});continue}let s=[...t[2].matchAll(/\[(\d+)\]/g)].map(i=>Number(i[1]));if(s.length===0)n.push({name:t[1]});else{n.push({name:t[1],index:s[0]});for(let i of s.slice(1))n.push({name:"",index:i})}}return n}var pt=Object.fromEntries(Object.entries(_e).map(([r,n])=>[n,r])),zs=new Set(["net","gross","includes_tax"]);function qr(r){if(r.length===0)return null;let[n,e]=r;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let t=zs.has(e.name)?"amount":e.name;return`components[${n.index}].${t}`}return n.name}function ht(r){let n=qs(r),[e,t]=n;if(!e||e.index===void 0||!(e.name in pt))return{ref:null,field:e?e.name:null};let s=pt[e.name];if(s==="contract"&&t&&t.index!==void 0&&t.name in pt){let i=pt[t.name];if(i!=="contract"&&i!=="tax_period"&&i!=="conversion_period")return{ref:{kind:i,contract:e.index,index:t.index},field:qr(n.slice(2))}}return s==="contract"||s==="tax_period"||s==="conversion_period"?{ref:{kind:s,index:e.index},field:qr(n.slice(1))}:{ref:null,field:e.name}}function zr(r){let n=new Map,e=[];for(let t of r){let{ref:s}=ht(t.path??"");if(s===null){e.push(t);continue}let i=He(s),o=n.get(i)??[];o.push(t),n.set(i,o)}return{byItem:n,general:e}}function Kr(r){let n=new Map;for(let e of r){let{field:t}=ht(e.path??""),s=n.get(t)??[];s.push(e),n.set(t,s)}return n}function tn(r,n,e=!1){let t=He(n);if(r.byItem.has(t))return!0;if(!e||n.kind!=="contract")return!1;let s=`contract:${n.index}/`;for(let i of r.byItem.keys())if(i.startsWith(s))return!0;return!1}var Ks=12;function jr(r,n,e){let t=zt(r),s=ie(e,Ks),i=t.map(b=>{let S=r.contracts[b],_=W(S);return{index:b,start:S.start,end:_??Ft(s,S.start)??s,openEnded:!_,supplier:S.supplier??"",tariff:S.tariff??null,outcome:S.outcome??null,guarantee:S.guarantee_until??null}}),o=[];for(let b of i)o.push(b.start,b.end);let a=new Map;r.contracts.forEach((b,S)=>b.contract_key&&a.set(b.contract_key,S));let c=new Map;r.contracts.forEach((b,S)=>b.contract_id&&c.set(b.contract_id,S));let d=n.filter(b=>!!b.date);for(let b of d)o.push(b.date);let u=rr(...o)??e,h=Ft(...o,H(u,30))??H(e,30),g=Math.max(1,rt(u,h)+1),m=b=>Vr(rt(u,b)/g*100),f=(b,S)=>Vr((rt(b,S)+1)/g*100,.4),v=i.map(b=>({index:b.index,start:b.start,end:b.end,openEnded:b.openEnded,left:m(b.start),width:f(b.start,b.end),supplier:b.supplier,tariff:b.tariff,outcome:b.outcome})),k=[];for(let b=1;b<i.length;b+=1){let S=i[b-1];if(S.openEnded)continue;let _=H(S.end,1),K=H(i[b].start,-1);_<=K&&k.push({first:_,last:K,left:m(_),width:f(_,K)})}let x=[];for(let b of i)b.guarantee&&x.push({kind:"guarantee",date:b.guarantee,left:m(b.guarantee),contract:b.index});for(let b of d){let S=(b.contract_id&&c.get(b.contract_id))??(b.contract_key&&a.get(b.contract_key))??null;x.push({kind:b.kind,date:b.date,left:m(b.date),contract:typeof S=="number"?S:null,key:b.key,state:b.state})}let w=[],O=Number(u.slice(0,4))+1,$=Number(h.slice(0,4)),L=Math.max(1,Math.ceil(($-O+1)/12));for(let b=O;b<=$;b+=L)w.push({label:String(b),left:m(`${b}-01-01`)});return{from:u,to:h,bars:v,gaps:k,marks:x,ticks:w,today:e>=u&&e<=h?m(e):null}}function Vr(r,n=0){return Math.min(100,Math.max(n,Math.round(r*100)/100))}var ke=class{constructor(n){this.timer=null;this.sequence=0;this.running=0;this.validate=n.validate,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let t=await this.validate(n);return e===this.sequence&&this.onResult(t),t}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let t=await this.validate(n);e===this.sequence&&this.onResult(t)}catch(t){e===this.sequence&&this.onError(t)}finally{this.running-=1}}};var Vs=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),js=0,nn=class extends R{constructor(){super();this.uid=`f${js+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[D,T`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=xr(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(t=>{let s=e===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:s,text:this.local(it(t,s,e)),edited:!1}})}}local(e){return e.replace(".",this.context.decimalSign)}rate(e){return we(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:t}=_r(this.kind,this.item,this.values);if(this.kind==="price_period"){let s=this.rate(this.values),i=[];this.rows.forEach((o,a)=>{if(!o.edited){i.push(this.candidate(o,s));return}let c={...o.original,kind:o.kind,basis:o.basis,taxed:o.taxed,label:o.kind==="other_fixed"&&o.label.trim()?o.label.trim():null},d=j(o.text);if(d===null){t.push({field:`components[${a}].amount`,code:o.text.trim()?"invalid_value":"required"}),i.push(c);return}xe(d)>6&&t.push({field:`components[${a}].amount`,code:"too_many_decimals"}),i.push(this.candidate(o,s)??c)}),e.components=i}return{item:e,problems:t}}candidate(e,t){let s={...e.original,kind:e.kind,basis:e.basis,taxed:e.taxed,label:e.kind==="other_fixed"&&e.label.trim()?e.label.trim():null};return e.edited?vr(s,e.mode,e.text,t):s}changed(){let{item:e,problems:t}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:t},bubbles:!0,composed:!0}))}setValue(e,t){this.values={...this.values,[e]:t},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:t,problems:s}=this.build();if(s.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${at[this.kind].map(t=>t.visible&&!t.visible(this.values)?p:this.renderField(t,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,t){return{server:this.findings.get(e)??[],own:t.filter(s=>s.field===e)}}renderMessages(e,t,s){return e.length===0&&t.length===0?p:l`<ul class="messages" id=${s??p} role="alert">
      ${t.map(i=>l`<li>${this.t(`problem.${i.code}`)}</li>`)}
      ${e.map(i=>l`<li>${i.message||i.code}</li>`)}
    </ul>`}renderField(e,t){let s=this.t,i=this.fieldId(e.name),o=s(`field.${e.label??e.name}`)+(e.required?" *":""),{server:a,own:c}=this.messagesFor(e.name,t),d=a.length>0||c.length>0?"true":"false",u=d==="true"?`${i}-msg`:p,h=this.values[e.name],g=Vs.has(e.name)?l`<span class="hint">${s(`help.${e.name}`)}</span>`:p,m=this.renderMessages(a,c,`${i}-msg`);switch(e.type){case"components":return this.renderComponents(t);case"boolean":return l`<div class="field">
          <label class="check"
            ><input
              type="checkbox"
              id=${i}
              .checked=${h===!0}
              aria-invalid=${d}
              aria-describedby=${u}
              @change=${f=>this.setValue(e.name,f.target.checked)}
            />${s(`field.${e.name}`)}</label
          >
          ${e.name==="in_arrears"?l`<span class="hint">${s("help.in_arrears")}</span>`:p} ${m}
        </div>`;case"select":case"tristate":{let f=this.optionsFor(e);return l`<div class="field">
          <label for=${i}>${o}</label>
          <select
            id=${i}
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
              aria-label=${s("field.duration_number")}
              aria-invalid=${d}
              .value=${f.number??""}
              @input=${v=>this.setValue(e.name,{...f,number:v.target.value})}
            />
            <select
              aria-label=${s("field.duration_unit")}
              @change=${v=>this.setValue(e.name,{...f,unit:v.target.value})}
            >
              ${ot.map(v=>l`<option value=${v} ?selected=${f.unit===v}>${s(`unit.${v}`)}</option>`)}
            </select>
          </div>
          ${g} ${m}
        </fieldset>`}case"lead_days":{let f=h??{};return l`<fieldset aria-describedby=${u}>
          <legend>${s("field.lead_days")}</legend>
          <span class="hint">${s("help.lead_days")}</span>
          <div class="lead">
            ${ze.map(v=>{let k=this.fieldId(`lead_${v}`);return l`<div class="field">
                <label for=${k}>${s(`deadline_kind.${v}`)}</label>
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
          <label for=${i}>${o}</label>
          <input
            id=${i}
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
        </div>`}}}optionsFor(e){let t=this.t;if(e.type==="tristate")return[["",t("option.default")],["yes",t("option.yes")],["no",t("option.no")]];if(e.name==="period_id"){let i=this.context.periods??[];return[["",t("option.none")],...i.filter(o=>o.period_id).map(o=>[o.period_id,t("notice.period_option",{from:o.valid_from})])]}let s=(e.options??[]).map(i=>[String(i),t(`option.${e.name}.${i}`)]);if(e.empty){let i=e.name==="special_preset"?"option.category_default":"option.not_set";s.unshift(["",t(i)])}return s}setRow(e,t){let s=this.rows.slice();s[e]={...s[e],...t},this.rows=s,this.changed()}switchMode(e,t){let s=this.rows[e];if(s.mode===t)return;let i=this.rate(this.values),o=this.candidate(s,i),a=o?this.local(it(o,t,i)):s.text;this.setRow(e,{mode:t,text:a})}addComponent(){let t=X(this.context.category)[0];this.rows=[...this.rows,{original:{kind:t,basis:Y(t)[0],taxed:!0},kind:t,basis:Y(t)[0],taxed:!0,label:"",mode:"gross",text:"",edited:!0}],this.changed()}removeComponent(e){this.rows=this.rows.filter((t,s)=>s!==e),this.changed()}renderComponents(e){let t=this.t,s=this.rate(this.values),{server:i,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${t("field.components")}</legend>
      ${s===null?l`<p class="hint">${t("price.no_tax_rate")}</p>`:l`<p class="hint">${t("price.tax_rate",{rate:z(s,this.context.locale)})}</p>`}
      ${this.rows.map((a,c)=>{let d=`components[${c}]`,u=`${d}.amount`,h=this.messagesFor(u,e),g=["kind","basis","label","taxed"].flatMap($=>this.findings.get(`${d}.${$}`)??[]),m=this.findings.get(d)??[],f=this.candidate(a,s),v=f?pe(f,s):{net:null,gross:null},k=a.mode==="gross"?v.net:v.gross,x=a.mode==="gross"?t("price.net"):t("price.gross"),w={kind:this.fieldId(`${d}-kind`),basis:this.fieldId(`${d}-basis`),label:this.fieldId(`${d}-label`),amount:this.fieldId(`${d}-amount`),mode:this.fieldId(`${d}-mode`)},O=h.server.length+h.own.length>0?"true":"false";return l`<div class="component" role="group" aria-label=${t("price.component_n",{n:c+1})}>
          <div class="component-grid">
            <div class="field">
              <label for=${w.kind}>${t("field.kind")}</label>
              <select
                id=${w.kind}
                @change=${$=>{let L=$.target.value,b=Y(L);this.setRow(c,{kind:L,basis:b.includes(a.basis)?a.basis:b[0]})}}
              >
                ${X(this.context.category).concat(X(this.context.category).includes(a.kind)?[]:[a.kind]).map($=>l`<option value=${$} ?selected=${a.kind===$}>${t(`option.component_kind.${$}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for=${w.basis}>${t("field.basis")}</label>
              <select id=${w.basis} @change=${$=>this.setRow(c,{basis:$.target.value})}>
                ${Y(a.kind).concat(Y(a.kind).includes(a.basis)?[]:[a.basis]).map($=>l`<option value=${$} ?selected=${a.basis===$}>${t(`option.basis.${$}`)}</option>`)}
              </select>
            </div>
            ${a.kind==="other_fixed"?l`<div class="field">
                  <label for=${w.label}>${t("field.component_label")}</label>
                  <input
                    id=${w.label}
                    maxlength="100"
                    .value=${a.label}
                    @input=${$=>this.setRow(c,{label:$.target.value})}
                  />
                </div>`:p}
            <label class="check"
              ><input
                type="checkbox"
                .checked=${a.taxed}
                @change=${$=>this.setRow(c,{taxed:$.target.checked})}
              />${t("field.taxed")}</label
            >
          </div>
          <div class="component-grid">
            <div class="field">
              <label for=${w.mode}>${t("field.entry_mode")}</label>
              <select
                id=${w.mode}
                ?disabled=${!a.taxed}
                @change=${$=>this.switchMode(c,$.target.value)}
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
                aria-invalid=${O}
                aria-describedby=${O==="true"?`${w.amount}-msg`:`${w.amount}-other`}
                .value=${a.text}
                @input=${$=>this.setRow(c,{text:$.target.value,edited:!0})}
              />
            </div>
            <div class="field">
              <span class="hint" id="${w.amount}-other" aria-live="polite"
                >${a.taxed?l`${x}: ${k===null?"–":z(le(k),this.context.locale)}`:t("price.untaxed")}</span
              >
              <button type="button" class="small danger" @click=${()=>this.removeComponent(c)}>
                ${t("action.remove_component")}
              </button>
            </div>
          </div>
          ${this.renderMessages([...m,...g,...h.server],h.own,`${w.amount}-msg`)}
        </div>`})}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(i,o)}
    </fieldset>`}};I("household-contracts-item-form",nn);var Ys=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],Ws=0,rn=class extends R{constructor(){super();this.inputKey="";this.answeredKey="";this.uid=`o${Ws+=1}`;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=en("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new ke({validate:e=>(this.requested=e,this.pending=!0,An(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1;let t=be(e);this.error=Ys.includes(t)?this.t(`offer.error.${t}`):this.t("offer.error.other",{message:V(e)})}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=en(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[D,T`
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
    `]}todayDate(){return this.today??ye()}change(e,t){this.form={...this.form,...e},this.touched.has(t)||(this.touched=new Set([...this.touched,t])),this.schedule()}schedule(){let{offer:e,consumption:t,problems:s}=dt(this.form,this.category),i=JSON.stringify([e,t]);if(this.inputKey=i,s.length>0){this.comparer.cancel(),this.pending=!1;return}if(i===this.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,offer:e,consumption:t})}onResult(e){this.pending=!1,this.error=null;let t=Pr(e),s=this.requested?.key??"";if(this.answeredKey=s,!t.valid){this.findings=Mr(t.findings);return}this.findings=new Map,this.result=t,this.resultKey=s}setComponent(e,t){let s=this.form.components.slice();s[e]={...s[e],...t},this.change({components:s},`components[${e}].amount`)}setBonus(e,t,s){let i=this.form.bonuses.slice();i[e]={...i[e],...t},this.change({bonuses:i},`bonuses[${e}].${s}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||H(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let t={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:t,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return dt(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}messages(e,t){let s=t.filter(o=>o.field===e),i=this.findings.get(e)??[];return!s.length&&!i.length?p:l`<ul class="messages" id="${this.uid}-${e}-msg" role="alert">
      ${s.map(o=>l`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${i.map(o=>l`<li>${o.message||o.code}</li>`)}
    </ul>`}invalid(e,t){return t.some(s=>s.field===e)||(this.findings.get(e)?.length??0)>0}input(e,t,s,i,o,a={}){let c=`${this.uid}-${e}`,d=this.invalid(e,o);return l`<div class="field">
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
        .value=${s}
        @input=${u=>i(u.target.value)}
      />
      ${a.help?l`<span class="hint">${a.help}</span>`:p} ${this.messages(e,o)}
    </div>`}durationField(e,t){let s=this.t,i=this.form[e],o=this.invalid(e,t);return l`<fieldset>
      <legend>${s(`field.${e}`)}</legend>
      <div class="pair">
        <input
          type="number"
          min="0"
          step="1"
          inputmode="numeric"
          aria-label=${s("field.duration_number")}
          aria-invalid=${o?"true":"false"}
          .value=${i.number}
          @input=${a=>this.change({[e]:{...i,number:a.target.value}},e)}
        />
        <select
          aria-label=${s("field.duration_unit")}
          @change=${a=>this.change({[e]:{...i,unit:a.target.value}},e)}
        >
          ${ot.map(a=>l`<option value=${a} ?selected=${i.unit===a}>${s(`unit.${a}`)}</option>`)}
        </select>
      </div>
      ${this.messages(e,t)}
    </fieldset>`}renderForm(e){let t=this.t,s=this.form,i=this.todayDate(),o=ct(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <div class="grid">
        ${this.input("supplier",t("field.supplier"),s.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",t("field.tariff"),s.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",t("field.start"),s.start,d=>this.change({start:d},"start"),e,{type:"date",min:H(i,1),max:Hr(i),help:a?t("offer.help.start",{date:y(a,this.locale)}):t("offer.help.start_unknown")})}
        ${o?this.input("consumption",t("offer.field.consumption",{unit:this.unit??""}),s.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:t(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):p}
      </div>
      ${this.renderComponents(e)}
      <div class="grid">
        ${this.input("minimum_term",t("offer.field.minimum_term"),s.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(ee),numeric:!0,help:t("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${t("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${Yt.map(d=>l`<option value=${d} ?selected=${s.renewal===d}>${t(`option.renewal.${d}`)}</option>`)}
          </select>
          ${this.messages("renewal",e)}
        </div>
        ${this.durationField("notice_period",e)}
        ${s.renewal==="indefinite"?this.durationField("renewal_notice",e):p}
        ${s.renewal==="fixed"?this.input("renewal_months",t("field.renewal_months"),s.renewal_months,d=>this.change({renewal_months:d},"renewal_months"),e,{type:"number",min:"1",numeric:!0}):p}
        <div class="field">
          <label for="${this.uid}-gt">${t("field.guarantee_type")}</label>
          <select id="${this.uid}-gt" @change=${d=>this.change({guarantee_type:d.target.value},"guarantee_type")}>
            <option value="" ?selected=${s.guarantee_type===""}>${t("option.not_set")}</option>
            ${Wt.map(d=>l`<option value=${d} ?selected=${s.guarantee_type===d}>${t(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",t("offer.field.guarantee_months"),s.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(ee),numeric:!0})}
      </div>
      ${this.renderBonuses(e)}
    </form>`}renderComponents(e){let t=this.t,s=this.rateDay(),i=we(this.taxPeriods,s),o=X(this.category);return l`<fieldset>
      <legend>${t("field.components")} *</legend>
      <span class="hint"
        >${i===null?t("offer.help.no_tax_rate",{date:y(s,this.locale)}):t("offer.help.tax_rate",{date:y(s,this.locale),rate:z(i,this.locale)})}</span
      >
      ${this.form.components.map((a,c)=>{let d=`components[${c}]`,u=`${this.uid}-c${c}`,h=`${d}.amount`,g=j(a.text),m=g===null?null:a.mode==="gross"&&a.taxed?{kind:a.kind,basis:a.basis,taxed:!0,gross:g,includes_tax:!0}:{kind:a.kind,basis:a.basis,taxed:a.taxed,net:g},f=m?pe(m,i):{net:null,gross:null},v=a.mode==="gross"?f.net:f.gross,k=this.invalid(h,e);return l`<div class="row" role="group" aria-label=${t("price.component_n",{n:c+1})}>
          <div class="field">
            <label for="${u}-kind">${t("field.kind")}</label>
            <select
              id="${u}-kind"
              @change=${x=>{let w=x.target.value,O=Y(w);this.setComponent(c,{kind:w,basis:O.includes(a.basis)?a.basis:O[0]})}}
            >
              ${o.map(x=>l`<option value=${x} ?selected=${a.kind===x}>${t(`option.component_kind.${x}`)}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="${u}-basis">${t("field.basis")}</label>
            <select id="${u}-basis" @change=${x=>this.setComponent(c,{basis:x.target.value})}>
              ${Y(a.kind).map(x=>l`<option value=${x} ?selected=${a.basis===x}>${t(`option.basis.${x}`)}</option>`)}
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
              @change=${x=>{let w=x.target.value,O=v===null?a.text:le(v).replace(".",this.decimalSign());this.setComponent(c,{mode:w,text:O})}}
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
                  ${v===null?"–":z(le(v),this.locale)}`:t("price.untaxed")}</span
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
            <button type="button" class="small danger" @click=${()=>this.change({components:this.form.components.filter((x,w)=>w!==c)},"components")}>
              ${t("action.remove_component")}
            </button>
          </div>
          ${this.messages(d,e)} ${this.messages(`${d}.label`,e)} ${this.messages(h,e)}
        </div>`})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,Qt(o[0])]},"components")}>
          ${t("action.add_component")}
        </button>
      </div>
      ${this.messages("components",e)}
    </fieldset>`}renderBonuses(e){let t=this.t,s=this.form.bonuses;return l`<fieldset>
      <legend>${t("section.bonuses")}</legend>
      <span class="hint">${t("offer.help.bonuses")}</span>
      ${s.map((i,o)=>{let a=`bonuses[${o}]`;return l`<div class="row" role="group" aria-label=${t("offer.bonus_n",{n:o+1})}>
          ${this.input(`${a}.label`,t("field.label"),i.label,c=>this.setBonus(o,{label:c},"label"),e,{required:!0})}
          ${this.input(`${a}.amount`,t("field.amount"),i.amount,c=>this.setBonus(o,{amount:c},"amount"),e,{required:!0,decimal:!0})}
          ${this.input(`${a}.after_months`,t("offer.field.after_months"),i.after_months,c=>this.setBonus(o,{after_months:c},"after_months"),e,{type:"number",min:"0",max:String(ee),numeric:!0,required:!0})}
          <div class="field">
            <button type="button" class="small danger" @click=${()=>this.change({bonuses:s.filter((c,d)=>d!==o)},"bonuses")}>
              ${t("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(a,e)}
        </div>`})}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${s.length>=Zt}
          @click=${()=>this.change({bonuses:[...s,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${t("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </fieldset>`}decimalSign(){return new Intl.NumberFormat(this.locale).formatToParts(1.5).find(e=>e.type==="decimal")?.value??"."}status(e){let t=this.t;return this.pending?t("offer.status.computing"):dt(this.form,this.category).problems.length>0?e.length>0?t("offer.status.findings"):t("offer.status.incomplete_form"):this.findings.size>0?t("offer.status.findings"):this.result&&this.resultKey!==this.inputKey?t("offer.status.outdated"):""}money(e){return P(e,this.result?.currency??this.currency,this.locale)}monthRef(e,t){let s=this.t;return e?e.last?s("offer.result.month_ref",{month:e.month,date:y(e.last,this.locale)}):s("offer.result.month_only",{month:e.month}):s("offer.result.none_within",{count:t})}renderResult(e){let t=this.t,s=this.locale,i=Dr(e,this.category),o=Ir(e),a=e.current,c=m=>l`<td class="num">${this.money(m)}</td>`,d=(m,f,v,k=!1)=>l`<tr>
        <th scope="row">${k?l`<strong>${t(m)}</strong>`:t(m)}</th>
        ${a?c(f):l`<td class="num">–</td>`} ${c(v)}
      </tr>`,u=m=>Ar(m),h=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],g=e.currency??this.currency;return l`<div class="section ${this.resultKey!==this.inputKey?"outdated":""}">
      ${i.length?l`<ul class="marks">
            ${i.map(m=>l`<li class=${m.level}>${t(m.key,{count:m.count??0,date:m.date?y(m.date,s):"–"})}</li>`)}
          </ul>`:p}
      ${a?l`<dl class="terms">
            ${h.map(([m,f,v])=>{let k=u(f);return l`<div>
                <dt>${t(m,v)}</dt>
                <dd class="saving ${k}">${De(f,g,s)}</dd>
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
            ${t("offer.result.first_year",{first:y(e.firstYear.first,s),last:y(e.firstYear.last,s)})}
            · ${t("offer.result.term",{count:e.termMonths})}
          </caption>
          <thead>
            <tr>
              <th scope="col"><span class="visually-hidden">${t("offer.column.item")}</span></th>
              <th scope="col" class="num">
                ${t("offer.column.current")}${a?l`<br /><span class="hint">${Yr(a.supplier,a.tariff)}</span>`:p}
              </th>
              <th scope="col" class="num">${t("offer.column.offer")}<br /><span class="hint">${Yr(this.form.supplier.trim(),this.form.tariff.trim()||null)}</span></th>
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
        ${t(Fr(e,this.category),{count:e.basis.basisDays??0,consumption:Fe(e.basis.consumption,e.unit??this.unit,s)})}
      </p>
      ${this.renderSwitch(e)} ${this.renderChart(e)}
      <p class="note">${t("offer.note")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||this.resultKey!==this.inputKey} @click=${this.take}>${t("offer.action.take")}</button>
        <span class="hint">${t("offer.help.take")}</span>
      </div>
    </div>`}renderSwitch(e){let t=this.t,s=Or(e),i=s.filter(a=>a.date===void 0&&a.count===void 0),o=s.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
      <h3>${t("offer.switch.title")}</h3>
      <dl class="terms">
        ${o.map(a=>l`<div>
            <dt>${t(a.key)}</dt>
            <dd>${a.count!==void 0?t("offer.switch.days",{count:a.count}):y(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${i.map(a=>l`<p style="margin:0">${t(a.key)}</p>`)}
      <p class="note">${t("offer.switch.note")}</p>
    </div>`}renderChart(e){if(!e.current||e.months.length===0)return p;let t=this.t,s=Lr(e),i=e.currency??this.currency,o=d=>P(d,i,this.locale,0).replace(/[.,]00(?=\D*$)/,""),a=s.left+s.plotWidth,c=s.top+s.plotHeight;return l`<figure class="chart">
      <figcaption><h3>${t("offer.chart.title")}</h3></figcaption>
      <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
        ${s.ticks.map(d=>N`<line class=${d.value===0?"axis":"grid"} x1=${s.left} x2=${a} y1=${d.y} y2=${d.y}></line>
            <text x=${s.left-6} y=${d.y+4} text-anchor="end">${o(d.value)}</text>`)}
        ${s.bonuses.map(d=>N`<line class="bonus" x1=${d.x} x2=${d.x} y1=${s.top} y2=${c}></line>`)}
        <path class="line" d=${et(s.points)}></path>
        ${s.bonuses.map(d=>{let u=s.points[e.months.findIndex(h=>h.month===d.month)];return u?N`<circle class="bonus-dot" cx=${u.x} cy=${u.y} r="3.5"></circle>`:p})}
        ${s.labels.map(d=>N`<text x=${d.x} y=${s.height-6} text-anchor="middle">${d.month}</text>`)}
      </svg>
      <ul class="legend">
        <li>
          <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6H17" style="stroke:var(--primary-color);stroke-width:2;fill:none"></path></svg>${t("offer.chart.line")}
        </li>
        ${s.bonuses.length?l`<li>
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
              <td>${De(d.cumulative,i,this.locale)}</td>
            </tr>`)}
        </tbody>
        </table>
      </div>
    </figure>`}render(){let e=this.t,t=this.problems(),s=this.status(t);return l`<section class="card section" aria-labelledby="${this.uid}-h">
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
          <span class="muted" role="status" aria-live="polite">${s}</span>
        </div>
        ${this.error?l`<p class="error-text" role="alert">${this.error}</p>`:p}
        ${this.result?this.renderResult(this.result):l`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};function Yr(r,n){return[r,n].filter(Boolean).join(" ")||"–"}I("household-contracts-offer",rn);var sn=class extends R{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=n=>n,this.locale="en"}static{this.styles=[D,T`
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
          ${n.bars.map(t=>{let s=t.tariff?`${t.supplier} ${t.tariff}`:t.supplier,i=`${y(t.start,this.locale)} – ${t.openEnded?e("timeline.open_ended"):y(t.end,this.locale)}`;return l`<button
              class="bar ${t.outcome??""} ${t.openEnded?"open":""}"
              style="left:${t.left}%;width:${t.width}%"
              aria-pressed=${this.selected===t.index?"true":"false"}
              title="${s}, ${i}"
              aria-label="${s}, ${i}"
              @click=${()=>this.select(t.index)}
            >
              ${s}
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
      </div>`}select(n){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:n},bubbles:!0,composed:!0}))}};I("household-contracts-timeline",sn);var Js={byItem:new Map,general:[]},on=class extends R{constructor(){super();this.tracker=null;this.unsubscribe=null;this.subscribing=!1;this.loadedId=null;this.candidate=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.result=null,this.draft=null,this.original=null,this.validation=null,this.validating=!1,this.selected=null,this.dialog=null,this.stale=!1,this.saving=!1,this.message=null,this.loadError=null,this.validateError=null,this.view="sections",this.validator=new ke({validate:e=>(this.validating=!0,Tn(this.hass,this.serviceId,qt(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e},onError:e=>{this.validating=!1,this.validateError=V(e)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},result:{state:!0},draft:{state:!0},original:{state:!0},validation:{state:!0},validating:{state:!0},selected:{state:!0},dialog:{state:!0},stale:{state:!0},saving:{state:!0},message:{state:!0},loadError:{state:!0},validateError:{state:!0},view:{state:!0}}}static{this.styles=[D,T`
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
    `]}today(){return this.result?.today??ye()}get dirty(){return Ut(this.original,this.draft)}connectedCallback(){super.connectedCallback(),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.validator.cancel();let e=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,e&&Promise.resolve(e()).catch(()=>{})}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.loadedId&&(this.view="sections",this.load()),e.has("hass")&&this.hass&&this.isConnected&&this.subscribe(),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(e){(e.has("draft")||e.has("original"))&&this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0}))}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.subscribing=!0;try{let e=await In(this.hass,t=>{t.service_id!==this.serviceId||!this.tracker||this.tracker.onMessage(t.revision)&&(this.stale=!0)});this.isConnected&&this.subscribing?this.unsubscribe=e:Promise.resolve(e()).catch(()=>{})}catch{}finally{this.subscribing=!1}}}async load(){let e=this.serviceId;this.loadedId=e,this.validator.cancel(),this.loadError=null,this.message=null;try{let t=await Rn(this.hass,e);if(e!==this.serviceId)return;this.result=t,this.original=dr(t.data),this.draft=this.original,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.dialog=null,this.tracker=new Ze(t.revision);let s=this.today();(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=Kt(this.draft,s))}catch(t){this.loadError=be(t)==="not_found"||be(t)==="unknown_service"?this.t("service.not_found"):V(t)}}setDraft(e){this.draft=e,this.candidate=null,this.message=null,Ut(this.original,e)?this.validator.schedule(e):(this.validator.cancel(),this.validation=null,this.validating=!1)}placed(){return this.validation?zr(this.validation.findings??[]):Js}openItem(e,t=!1,s){if(!this.draft)return;let i=this.today(),o=s??de(this.draft,e),a=e;if(t){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=s??yr(e.kind,{day:e.kind==="contract"?i:c?.start??i});let d=e.contract!==void 0?this.draft.contracts[e.contract][_e[e.kind]]:this.draft[_e[e.kind]];a={...e,index:d.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:t})}onFormInput(e){let t=this.dialog;!this.draft||t?.type!=="item"||e.detail.problems.length>0||(this.candidate=ue(this.draft,t.ref,e.detail.item).data,this.validator.schedule(this.candidate))}onFormSubmit(e){let t=this.dialog;if(!this.draft||t?.type!=="item")return;let{data:s,ref:i}=ue(this.draft,t.ref,e.detail.item);this.dialog=null,i.kind==="contract"&&(this.selected=i.index),this.setDraft(s)}closeDialog(){let e=this.candidate!==null;this.dialog=null,this.candidate=null,e&&this.draft&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1))}confirmDelete(e){if(!this.draft)return;let t=pr(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=t.contracts.length?Kt(t,this.today()):null),this.setDraft(t)}followUp(e,t){if(!this.draft)return;let{data:s,ref:i}=gr(this.draft,e,t);this.selected=i.index,this.setDraft(s),this.openItem(i)}startFollowUp(e){this.draft&&(fr(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,t){if(!this.draft||e.contract===void 0)return;let{data:s,ref:i}=br(this.draft,e.contract,e.index,t);this.setDraft(s),this.openItem(i)}onOfferTake(e){if(!this.draft)return;let t=e.detail,s=ut(this.draft,t.contractKey);s!==null&&Nr(this.draft,t.contractKey)?this.dialog={type:"offer_end",contract:s,take:t}:this.takeOffer(t)}takeOffer(e,t){if(!this.draft)return;let{data:s,ref:i}=Ur(this.draft,e.contract,e.contractKey,t);this.view="sections",this.selected=i.index,this.setDraft(s),this.openItem(i)}async preview(){if(this.draft){this.dialog={type:"preview",result:null};try{let e=await this.validator.now(this.draft);this.validating=!1,this.dialog?.type==="preview"&&(this.dialog={type:"preview",result:e})}catch(e){this.validating=!1,this.dialog?.type==="preview"&&(this.dialog={type:"preview",result:null,error:V(e)})}}}async save(){if(!(!this.draft||!this.tracker||this.saving)){this.saving=!0,this.tracker.startSave();try{let e=await Mn(this.hass,this.serviceId,qt(this.draft),this.tracker.revision);if(!e.saved){this.tracker.failed()&&(this.stale=!0),this.validation=e,this.dialog={type:"preview",result:e};return}this.tracker.saved(e.revision),this.dialog=null;let t=this.tracker.isStale;await this.load(),t&&(this.stale=!0),this.message=this.t("service.saved")}catch(e){be(e)==="stale"?(this.tracker.rejectedStale(),this.stale=!0,this.dialog=null):(this.tracker.failed()&&(this.stale=!0),this.dialog={type:"preview",result:null,error:V(e)},this.draft&&this.validator.schedule(this.draft))}finally{this.saving=!1}}}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.dialog=null,this.draft=this.original}render(){let e=this.t;if(this.loadError)return l`<div class="page"><div class="banner error" role="alert">${this.loadError}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.placed(),s=this.draft,i=this.selected!==null?s.contracts[this.selected]:void 0;if(this.view==="offer"){let o=this.result;return l`<div class="page">
        ${this.renderHead()} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${s.category}
          .unit=${Tr(s.category,o.gas_unit)}
          .meter=${!!o.meter}
          .taxPeriods=${s.tax_periods}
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
          .timeline=${jr(s,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${o=>this.selected=o.detail.index}
        ></household-contracts-timeline>
      </section>
      ${i&&this.selected!==null?this.renderContract(i,this.selected,t):p}
      ${this.renderTaxPeriods(t)} ${this.renderConversionPeriods(t)} ${this.renderDeadlines()}
      ${this.renderDialog(t)}
    </div>`}renderHead(){let e=this.t,t=this.result,s=this.dirty,i=this.validation?.findings?.length??0,o="";this.saving?o=e("status.saving"):s&&this.validating?o=e("status.checking"):s&&i>0?o=l`<span class="error-text">${e("status.findings",{count:i})}</span>`:s?o=e("status.unsaved"):this.message&&(o=this.message);let a=t.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${a}</h1>
        <div class="actions">
          <span class="badge">${e(`category.${t.category??Gs(this.draft)}`)}</span>
          ${t.link?.url?l`<a href=${t.link.url}>${e("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${o}</span>
        ${this.view==="sections"&&Rr(t.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${e("offer.action.open")}</button>`:p}
        <button ?disabled=${!s||this.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${!s||this.saving||this.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,t=[];return this.stale&&t.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.validateError&&t.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${this.validateError}</div>`),t.length?l`${t}`:p}renderFindings(){let e=this.t,t=this.dirty?this.validation?.findings??[]:[];return t.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:t.length})}</h2>
      <ul>
        ${t.map(s=>{let{ref:i}=ht(s.path??""),o=i?this.describeRef(i):e("findings.service");return l`<li>
            <span>${o}: ${s.message||s.code}</span>
            ${i&&this.draft&&de(this.draft,i)?l` <button class="small" @click=${()=>this.showRef(i)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let t=this.t,s=this.draft,i=de(s,e),o=t(`kind.${e.kind}`);if(!i)return o;switch(e.kind){case"contract":return`${o} ${mt(i)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${o} ${t("common.from_date",{date:y(i.valid_from,this.locale)})}`;case"notice":return`${o} ${y(i.effective,this.locale)}`;case"bonus":return`${o} ${i.label}`}}rowClass(e,t,s=!1){return[tn(t,e)?"has-findings":"",s?"inactive":""].join(" ").trim()}rowActions(e,t=p){let s=this.t,i=this.describeRef(e);return l`<td class="actions-cell">
      <div class="actions">
        <button class="small" aria-label="${s("action.edit")}: ${i}" @click=${()=>this.openItem(e)}>${s("action.edit")}</button>
        ${t}
        <button class="small danger" aria-label="${s("action.delete")}: ${i}" @click=${()=>this.dialog={type:"delete",ref:e}}>
          ${s("action.delete")}
        </button>
      </div>
    </td>`}renderContract(e,t,s){let i=this.t,o={kind:"contract",index:t},a=this.locale,c=u=>u?`${u.number} ${i(u.number===1?`unit_one.${u.unit}`:`unit.${u.unit}`)}`:"–",d=e.first_term_end?y(e.first_term_end,a):e.minimum_term?e.minimum_term===1?i("contract.month_one"):i("contract.months",{count:e.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
      <div class="section-head">
        <div>
          <h2 id="contract-h">${mt(e)}</h2>
          <span class="muted">${e.contract_key??i("contract.new_key")}</span>
          ${tn(s,o)?l` <span class="badge error">${i("findings.badge")}</span>`:p}
          ${e.outcome?l` <span class="badge">${i(`outcome.${e.outcome}`)}</span>`:p}
        </div>
        <div class="actions">
          <button @click=${()=>this.openItem(o)}>${i("action.edit_contract")}</button>
          <button @click=${()=>this.startFollowUp(t)}>${i("action.follow_up")}</button>
          <button class="danger" @click=${()=>this.dialog={type:"delete",ref:o}}>${i("action.delete_contract")}</button>
        </div>
      </div>
      <dl class="terms">
        ${q(i("field.start"),y(e.start,a))}
        ${q(i("field.end"),e.end?y(e.end,a):i("contract.open_ended"))}
        ${q(i("field.renewal"),i(`option.renewal.${e.renewal}`))}
        ${q(i("contract.term"),d)}
        ${q(i("field.notice_period"),c(e.notice_period))}
        ${e.renewal==="indefinite"?q(i("field.renewal_notice"),c(e.renewal_notice)):p}
        ${e.renewal==="fixed"?q(i("field.renewal_months"),String(e.renewal_months??"–")):p}
        ${q(i("contract.guarantee"),e.guarantee_until?`${e.guarantee_type?i(`option.guarantee_type.${e.guarantee_type}`)+", ":""}${i("common.until_date",{date:y(e.guarantee_until,a)})}`:"–")}
        ${q(i("field.special_preset"),e.special_preset?i(`option.special_preset.${e.special_preset}`):i("option.category_default"))}
        ${e.source_ref?q(i("field.source_ref"),e.source_ref):p}
      </dl>
      ${this.renderPricePeriods(e,t,s)} ${this.renderNotices(e,t,s)}
      ${this.renderBonuses(e,t,s)} ${this.renderAdvances(e,t,s)}
      ${this.renderBilling(e,t)}
    </section>`}sectionHead(e,t,s,i){return l`<div class="section-head">
      <h3 id=${e}>${t}</h3>
      ${s?l`<button class="small" @click=${s}>${i??this.t("action.add")}</button>`:p}
    </div>`}renderPricePeriods(e,t,s){let i=this.t,o=this.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
      ${this.sectionHead("pp-h",i("section.price_periods"),()=>this.openItem({kind:"price_period",contract:t,index:-1},!0),i("action.add_price_period"))}
      ${e.price_periods.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr>
              <th>${i("field.valid_from")}</th><th>${i("field.valid_to")}</th><th>${i("field.components")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${Se(e.price_periods,a=>a.valid_from).map(a=>{let c=e.price_periods[a],d={kind:"price_period",contract:t,index:a},u=hr(e,c.valid_from),h=we(o,c.valid_from);return l`<tr class=${this.rowClass(d,s,u)}>
                  <td>${y(c.valid_from,this.locale)} ${u?l`<span class="badge">${i("common.inactive")}</span>`:p}</td>
                  <td>${c.valid_to?y(c.valid_to,this.locale):"–"}</td>
                  <td><ul class="components">
                    ${c.components.map(g=>{let m=pe(g,h),f=g.kind==="other_fixed"&&g.label?g.label:i(`option.component_kind.${g.kind}`);return l`<li>${f}, ${i(`option.basis.${g.basis}`)}:
                        ${i("price.gross")} ${m.gross===null?"–":z(m.gross,this.locale)} /
                        ${i("price.net")} ${m.net===null?"–":z(le(m.net),this.locale)}
                        ${g.taxed===!1?l`<span class="badge">${i("price.untaxed")}</span>`:p}</li>`})}
                  </ul></td>
                  ${this.rowActions(d,l`<button class="small" aria-label="${i("action.copy")}: ${this.describeRef(d)}" @click=${()=>this.dialog={type:"copy_period",ref:d}}>${i("action.copy")}</button>`)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderNotices(e,t,s){let i=this.t;return l`<div class="section" role="region" aria-labelledby="no-h">
      ${this.sectionHead("no-h",i("section.notices"),()=>this.openItem({kind:"notice",contract:t,index:-1},!0),i("action.add_notice"))}
      ${e.notices.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${i("field.received")}</th><th>${i("field.effective")}</th><th>${i("field.kind")}</th><th>${i("field.special_cancellation")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Se(e.notices,o=>o.effective).map(o=>{let a=e.notices[o],c={kind:"notice",contract:t,index:o},d=a.special_cancellation===!0?i("option.yes"):a.special_cancellation===!1?i("option.no"):i("option.default");return l`<tr class=${this.rowClass(c,s)}>
                  <td>${y(a.received,this.locale)}</td>
                  <td>${y(a.effective,this.locale)}</td>
                  <td>${i(`option.kind.${a.kind}`)}</td>
                  <td>${d}</td>
                  ${this.rowActions(c)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBonuses(e,t,s){let i=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="bo-h">
      ${this.sectionHead("bo-h",i("section.bonuses"),()=>this.openItem({kind:"bonus",contract:t,index:-1},!0),i("action.add_bonus"))}
      ${e.bonuses.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${i("field.label")}</th><th class="num">${i("field.amount")}</th><th>${i("field.expected")}</th><th>${i("field.received")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Se(e.bonuses,a=>a.expected).map(a=>{let c=e.bonuses[a],d={kind:"bonus",contract:t,index:a};return l`<tr class=${this.rowClass(d,s)}>
                  <td>${c.label}</td>
                  <td class="num">${P(c.amount,o,this.locale,6)}</td>
                  <td>${y(c.expected,this.locale)}</td>
                  <td>${c.received?y(c.received,this.locale):l`<span class="badge warning">${i("bonus.pending")}</span>`}</td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderAdvances(e,t,s){let i=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="ad-h">
      ${this.sectionHead("ad-h",i("section.advances"),()=>this.openItem({kind:"advance",contract:t,index:-1},!0),i("action.add_advance"))}
      ${e.advances.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${i("field.first_instalment")}</th><th class="num">${i("field.amount")}</th><th>${i("field.interval_months")}</th><th><span class="visually-hidden">${i("common.state")}</span></th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Se(e.advances,a=>a.valid_from).map(a=>{let c=e.advances[a],d={kind:"advance",contract:t,index:a},u=mr(e,c);return l`<tr class=${this.rowClass(d,s,u)}>
                  <td>${y(c.valid_from,this.locale)}</td>
                  <td class="num">${P(c.amount,o,this.locale,6)}</td>
                  <td>${i(`option.interval_months.${c.interval_months??1}`)}</td>
                  <td>
                    ${c.in_arrears?l`<span class="badge">${i("advance.in_arrears")}</span>`:p}
                    ${u?l`<span class="badge">${i("common.inactive")}</span>`:p}
                  </td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBilling(e,t){let s=this.t;return l`<div class="section" role="region" aria-labelledby="bi-h">
      ${this.sectionHead("bi-h",s("section.billing"))}
      <dl class="terms">
        ${q(s("field.billing_first_end"),e.billing_first_end?y(e.billing_first_end,this.locale):s("billing.from_start"))}
        ${q(s("field.billing_months"),String(e.billing_months??12))}
        ${q(s("billing.last_day"),W(e)?y(W(e),this.locale):s("contract.open_ended"))}
      </dl>
      <div><button class="small" @click=${()=>this.openItem({kind:"contract",index:t})}>${s("action.edit_billing")}</button></div>
    </div>`}renderTaxPeriods(e){let t=this.t,s=this.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
      ${this.sectionHead("tax-h",t("section.tax_periods"),()=>this.openItem({kind:"tax_period",index:-1},!0),t("action.add_tax_period"))}
      ${s.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Se(s,i=>i.valid_from).map(i=>{let o=s[i],a={kind:"tax_period",index:i};return l`<tr class=${this.rowClass(a,e)}>
                  <td>${y(o.valid_from,this.locale)}</td>
                  <td class="num">${z(o.rate,this.locale)} %</td>
                  ${this.rowActions(a)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderConversionPeriods(e){let t=this.t,s=this.draft,i=s.conversion_periods??[],o=this.result?.gas_unit??s.gas_unit;return s.category!=="gas"||o!=="m³"&&i.length===0?p:l`<section class="card section" aria-labelledby="conv-h">
      ${this.sectionHead("conv-h",t("section.conversion_periods"),()=>this.openItem({kind:"conversion_period",index:-1},!0),t("action.add_conversion_period"))}
      ${i.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Se(i,a=>a.valid_from).map(a=>{let c=i[a],d={kind:"conversion_period",index:a};return l`<tr class=${this.rowClass(d,e)}>
                  <td>${y(c.valid_from,this.locale)}</td>
                  <td class="num">${z(c.calorific_value,this.locale)}</td>
                  <td class="num">${z(c.z_number,this.locale)}</td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderDeadlines(){let e=this.t,t=this.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
      ${this.sectionHead("dl-h",e("section.deadlines"))}
      <p class="muted">${e("deadlines.read_only")}</p>
      ${this.dirty?l`<p class="muted">${e("deadlines.saved_state")}</p>`:p}
      ${t.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${e("deadline.date")}</th><th>${e("deadline.kind")}</th><th>${e("deadline.contract")}</th><th>${e("deadline.remind_on")}</th><th>${e("deadline.state")}</th></tr></thead>
            <tbody>
              ${t.map(s=>l`<tr class=${s.state&&s.state!=="open"?"inactive":""}>
                <td>${y(s.date,this.locale)} ${s.overdue&&Wr(s)==="open"?l`<span class="badge error">${e("deadline.overdue")}</span>`:p}</td>
                <td>${e(`deadline_kind.${s.kind}`)}</td>
                <td>${s.contract_key??"–"}</td>
                <td>${s.remind_on?y(s.remind_on,this.locale):"–"}</td>
                <td>${e(`deadline_state.${Wr(s)}`)}${s.decision?l`, ${e(`outcome.${s.decision}`)}`:p}</td>
              </tr>`)}
            </tbody></table></div>`}
    </section>`}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e){let t=this.draft,s=new Intl.NumberFormat(this.locale).formatToParts(1.5).find(i=>i.type==="decimal")?.value??".";return{category:t.category,taxPeriods:t.tax_periods,periods:e.contract!==void 0?t.contracts[e.contract]?.price_periods:void 0,locale:this.locale,decimalSign:s}}renderDialog(e){let t=this.dialog,s=this.t;if(!t||!this.draft)return p;switch(t.type){case"item":{let i=Kr(e.byItem.get(He(t.ref))??[]),o=s(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return l`<household-contracts-dialog
          open
          .heading=${o}
          ?wide=${t.ref.kind==="contract"||t.ref.kind==="price_period"}
          @hc-dialog-cancel=${this.closeDialog}
        >
          <household-contracts-item-form
            .kind=${t.ref.kind}
            .item=${t.item}
            .context=${this.formContext(t.ref)}
            .findings=${i}
            .t=${s}
            .submitLabel=${s("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted" style="margin:8px 0 0;font-size:12px">${s("dialog.draft_hint")}</p>
        </household-contracts-dialog>`}case"delete":{let i=ur(this.draft,t.ref),o=Object.entries(i).filter(([,a])=>(a??0)>0).map(([a,c])=>s(`delete.with.${a}`,{count:c??0}));return l`<household-contracts-dialog open .heading=${s("delete.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${s("delete.question",{item:this.describeRef(t.ref)})}</p>
          ${o.length?l`<p>${s("delete.with_it")}</p><ul>${o.map(a=>l`<li>${a}</li>`)}</ul>`:p}
          <p class="muted">${s("dialog.draft_hint")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${s("action.cancel")}</button>
            <button class="primary" @click=${()=>this.confirmDelete(t.ref)}>${s("action.delete")}</button>
          </div>
        </household-contracts-dialog>`}case"follow_up":return this.renderDateDialog(s("follow_up.title"),s("follow_up.question",{contract:mt(this.draft.contracts[t.contract])}),s("follow_up.end"),this.draft.contracts[t.contract].start,i=>{this.dialog=null,this.followUp(t.contract,i)});case"copy_period":{let i=de(this.draft,t.ref);return this.renderDateDialog(s("copy.title"),s("copy.question",{date:y(i?.valid_from,this.locale)}),s("field.valid_from"),i?.valid_from??"",o=>{this.dialog=null,this.copyPeriod(t.ref,o)})}case"offer_end":return this.renderDateDialog(s("offer.end.title"),s("offer.end.question",{contract:mt(this.draft.contracts[t.contract])}),s("follow_up.end"),this.draft.contracts[t.contract].start,i=>{this.dialog=null,this.takeOffer(t.take,i)},Br(t.take.start));case"preview":return this.renderPreview(t.result,t.error);case"discard":return l`<household-contracts-dialog open .heading=${s("discard.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${s("discard.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${s("action.keep_editing")}</button>
            <button class="primary" @click=${this.discard}>${s("action.discard")}</button>
          </div>
        </household-contracts-dialog>`;case"reload":return l`<household-contracts-dialog open .heading=${s("reload.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${s("reload.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${s("action.cancel")}</button>
            <button class="primary" @click=${()=>this.load()}>${s("action.reload")}</button>
          </div>
        </household-contracts-dialog>`}}renderDateDialog(e,t,s,i,o,a=""){let c=this.t,d=u=>{u.preventDefault();let h=u.target.querySelector("input");if(!h.value){h.setAttribute("aria-invalid","true"),h.focus();return}o(h.value)};return l`<household-contracts-dialog open .heading=${e} @hc-dialog-cancel=${this.closeDialog}>
      <form @submit=${d} novalidate>
        <p>${t}</p>
        <div class="field">
          <label for="date-input">${s} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${i||"2000-01-01"} max="2099-12-31" .value=${a} />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${c("action.cancel")}</button>
          <button type="submit" class="primary">${c("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`}renderPreview(e,t){let s=this.t,i=this.locale,o=()=>{if(t)return l`<p class="error-text" role="alert">${t}</p>`;if(!e)return l`<p class="muted" role="status">${s("status.checking")}</p>`;let c=e.findings??[],d=e.changes??[],u=e.deadlines??{},h=e.gaps??[],g=(m,f)=>f&&f.length?l`<h3>${m}</h3><ul>${f.map(v=>l`<li>${y(v.date,i)}: ${v.title??s(`deadline_kind.${v.kind}`)}</li>`)}</ul>`:p;return l`
        ${c.length?l`<p class="error-text" role="alert">${s("preview.invalid",{count:c.length})}</p>
              <ul>${c.map(m=>l`<li>${m.message||m.code}</li>`)}</ul>`:p}
        <h3>${s("preview.changes")}</h3>
        ${d.length?l`<ul>${d.map(m=>l`<li>${s(`change.${m.change}`)}: ${s(`kind.${m.type}`)}
                ${m.type==="contract"?m.id:m.contract_key?`(${m.contract_key})`:m.type==="tax_period"||m.type==="conversion_period"?y(m.id,i):""}</li>`)}</ul>`:l`<p class="muted">${s("preview.no_changes")}</p>`}
        ${g(s("preview.deadlines_added"),u.added)}
        ${g(s("preview.deadlines_changed"),u.changed)}
        ${g(s("preview.deadlines_removed"),u.removed)}
        ${h.length?l`<h3>${s("preview.gaps")}</h3><ul>${h.map(m=>l`<li>${s(`gap.${m.kind}`)}: ${y(m.first,i)} – ${m.last?y(m.last,i):s("contract.open_ended")}</li>`)}</ul>`:p}
      `},a=!!e?.valid&&!t;return l`<household-contracts-dialog open wide .heading=${s("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${o()}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.saving}>${s("action.back")}</button>
        <button class="primary" ?disabled=${!a||this.saving||this.stale} @click=${this.save}>
          ${this.saving?s("status.saving"):s("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function mt(r){return r.tariff?`${r.supplier} ${r.tariff}`:r.supplier||"–"}function Gs(r){return r?.category??"other"}function Wr(r){return r.state?r.state:r.completed?"completed":"open"}function q(r,n){return l`<div><dt>${r}</dt><dd>${n}</dd></div>`}function Se(r,n){return r.map((e,t)=>({key:n(e)??"",index:t})).sort((e,t)=>e.key<t.key?-1:e.key>t.key?1:e.index-t.index).map(e=>e.index)}I("household-contracts-service",on);var je=["contracts","costs"],Xs="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Zs="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function Jr(r){let n=(r??"").split("/").filter(Boolean)[0];return n?decodeURIComponent(n):null}var ln=class extends R{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[D,T`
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
    `]}get t(){return Dn(this.localize)}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let t=this.hass.language??Rt(this.hass);Fn(this.loadedLanguage,t)&&(this.loadedLanguage=t,this.loadTranslations(t))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let t=await this.hass.loadBackendTranslation?.("config_panel",G);if(this.loadedLanguage!==e)return;this.localize=t??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=Jr(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(Bn(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),an(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let t=this.pathOf(this.serviceId);if(e!==t&&this.dirty){this.pendingPath=e;return}an(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=Jr(e.slice(this.basePath().length))),an(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!t)return;let s=t.getAttribute("href");if(!Nn(s,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:t.target}))return;e.preventDefault(),e.stopPropagation();let i=new URL(s,window.location.origin);this.pendingPath=i.pathname+i.search+i.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let t=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!t)return;e.preventDefault();let s=(je.indexOf(this.tab)+t+je.length)%je.length;this.tab=je[s],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let t=this.t;return l`<div role="tablist" aria-label=${t("panel.title")} @keydown=${this.onTabKey}>
        ${je.map(s=>l`<button
            role="tab"
            id="tab-${s}"
            aria-selected=${this.tab===s?"true":"false"}
            aria-controls="tabpanel"
            tabindex=${this.tab===s?"0":"-1"}
            @click=${()=>this.tab=s}
          >
            ${t(`tab.${s}`)}
          </button>`)}
      </div>
      <div role="tabpanel" id="tabpanel" aria-labelledby="tab-${this.tab}">
        ${this.tab==="costs"?l`<household-contracts-costs .hass=${this.hass} .t=${t} .locale=${e} .narrow=${this.narrow}></household-contracts-costs>`:l`<household-contracts-overview .hass=${this.hass} .t=${t} .locale=${e} .basePath=${this.basePath()}></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,t=Rt(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} title=${e("panel.menu")} @click=${this.toggleMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${Xs}></path></svg>
            </button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${Zs}></path></svg>
            </button>`:p}
        <h1>${e("panel.title")}</h1>
      </header>
      <main @hc-navigate=${s=>this.go(s.detail.path)}>
        ${this.serviceId?l`<household-contracts-service
              .hass=${this.hass}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${t}
              .narrow=${this.narrow}
              @hc-dirty=${s=>this.dirty=s.detail.dirty}
            ></household-contracts-service>`:this.renderStart(t)}
      </main>
      ${this.pendingPath?l`<household-contracts-dialog open .heading=${e("leave.title")} @hc-dialog-cancel=${()=>this.pendingPath=null}>
            <p>${e("leave.question")}</p>
            <div class="buttons">
              <button @click=${()=>this.pendingPath=null}>${e("action.keep_editing")}</button>
              <button class="primary" @click=${this.leave}>${e("action.leave")}</button>
            </div>
          </household-contracts-dialog>`:p}
    `}};function an(r,n=!1){n?window.history.replaceState(window.history.state,"",r):window.history.pushState(null,"",r),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}I("household-contracts-panel",ln);export{ln as HouseholdContractsPanel,je as TABS,an as navigate,Jr as serviceOf};
