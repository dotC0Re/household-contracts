/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var bt=globalThis,vt=bt.ShadowRoot&&(bt.ShadyCSS===void 0||bt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,en=Symbol(),or=new WeakMap,Ke=class{constructor(n,e,r){if(this._$cssResult$=!0,r!==en)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(vt&&n===void 0){let r=e!==void 0&&e.length===1;r&&(n=or.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),r&&or.set(e,n))}return n}toString(){return this.cssText}},yt=t=>new Ke(typeof t=="string"?t:t+"",void 0,en),_=(t,...n)=>{let e=t.length===1?t[0]:n.reduce((r,i,o)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new Ke(e,t,en)},sr=(t,n)=>{if(vt)t.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let r=document.createElement("style"),i=bt.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,t.appendChild(r)}},tn=vt?t=>t:t=>t instanceof CSSStyleSheet?(n=>{let e="";for(let r of n.cssRules)e+=r.cssText;return yt(e)})(t):t;var{is:jo,defineProperty:Go,getOwnPropertyDescriptor:Yo,getOwnPropertyNames:Jo,getOwnPropertySymbols:Xo,getPrototypeOf:Qo}=Object,$t=globalThis,ar=$t.trustedTypes,Zo=ar?ar.emptyScript:"",es=$t.reactiveElementPolyfillSupport,je=(t,n)=>t,nn={toAttribute(t,n){switch(n){case Boolean:t=t?Zo:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,n){let e=t;switch(n){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},cr=(t,n)=>!jo(t,n),lr={attribute:!0,type:String,converter:nn,reflect:!1,useDefault:!1,hasChanged:cr};Symbol.metadata??=Symbol("metadata"),$t.litPropertyMetadata??=new WeakMap;var Z=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=lr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(n,r,e);i!==void 0&&Go(this.prototype,n,i)}}static getPropertyDescriptor(n,e,r){let{get:i,set:o}=Yo(this.prototype,n)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);o?.call(this,s),this.requestUpdate(n,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??lr}static _$Ei(){if(this.hasOwnProperty(je("elementProperties")))return;let n=Qo(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(je("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(je("properties"))){let e=this.properties,r=[...Jo(e),...Xo(e)];for(let i of r)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let r=new Set(n.flat(1/0).reverse());for(let i of r)e.unshift(tn(i))}else n!==void 0&&e.push(tn(n));return e}static _$Eu(n,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(n.set(r,this[r]),delete this[r]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return sr(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,r){this._$AK(n,r)}_$ET(n,e){let r=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,r);if(i!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:nn).toAttribute(e,r.type);this._$Em=n,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(n,e){let r=this.constructor,i=r._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let o=r.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:nn;this._$Em=i;let a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,r,i=!1,o){if(n!==void 0){let s=this.constructor;if(i===!1&&(o=this[n]),r??=s.getPropertyOptions(n),!((r.hasChanged??cr)(o,e)||r.useDefault&&r.reflect&&o===this._$Ej?.get(n)&&!this.hasAttribute(s._$Eu(n,r))))return;this.C(n,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:r,reflect:i,wrapped:o},s){r&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,s??e??this[n]),o!==!0||s!==void 0)||(this._$AL.has(n)||(this.hasUpdated||r||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,o]of r){let{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw n=!1,this._$EM(),r}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Z.elementStyles=[],Z.shadowRootOptions={mode:"open"},Z[je("elementProperties")]=new Map,Z[je("finalized")]=new Map,es?.({ReactiveElement:Z}),($t.reactiveElementVersions??=[]).push("2.1.2");var dn=globalThis,dr=t=>t,xt=dn.trustedTypes,ur=xt?xt.createPolicy("lit-html",{createHTML:t=>t}):void 0,br="$lit$",le=`lit$${Math.random().toFixed(9).slice(2)}$`,vr="?"+le,ts=`<${vr}>`,$e=document,Ye=()=>$e.createComment(""),Je=t=>t===null||typeof t!="object"&&typeof t!="function",un=Array.isArray,ns=t=>un(t)||typeof t?.[Symbol.iterator]=="function",rn=`[ 	
\f\r]`,Ge=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,pr=/-->/g,mr=/>/g,ve=RegExp(`>|${rn}(?:([^\\s"'>=/]+)(${rn}*=${rn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),hr=/'/g,fr=/"/g,yr=/^(?:script|style|textarea|title)$/i,pn=t=>(n,...e)=>({_$litType$:t,strings:n,values:e}),c=pn(1),ee=pn(2),Sa=pn(3),xe=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),gr=new WeakMap,ye=$e.createTreeWalker($e,129);function $r(t,n){if(!un(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return ur!==void 0?ur.createHTML(n):n}var rs=(t,n)=>{let e=t.length-1,r=[],i,o=n===2?"<svg>":n===3?"<math>":"",s=Ge;for(let a=0;a<e;a++){let l=t[a],d,u,m=-1,f=0;for(;f<l.length&&(s.lastIndex=f,u=s.exec(l),u!==null);)f=s.lastIndex,s===Ge?u[1]==="!--"?s=pr:u[1]!==void 0?s=mr:u[2]!==void 0?(yr.test(u[2])&&(i=RegExp("</"+u[2],"g")),s=ve):u[3]!==void 0&&(s=ve):s===ve?u[0]===">"?(s=i??Ge,m=-1):u[1]===void 0?m=-2:(m=s.lastIndex-u[2].length,d=u[1],s=u[3]===void 0?ve:u[3]==='"'?fr:hr):s===fr||s===hr?s=ve:s===pr||s===mr?s=Ge:(s=ve,i=void 0);let h=s===ve&&t[a+1].startsWith("/>")?" ":"";o+=s===Ge?l+ts:m>=0?(r.push(d),l.slice(0,m)+br+l.slice(m)+le+h):l+le+(m===-2?a:h)}return[$r(t,o+(t[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),r]},Xe=class t{constructor({strings:n,_$litType$:e},r){let i;this.parts=[];let o=0,s=0,a=n.length-1,l=this.parts,[d,u]=rs(n,e);if(this.el=t.createElement(d,r),ye.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=ye.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(br)){let f=u[s++],h=i.getAttribute(m).split(le),b=/([.?@])?(.*)/.exec(f);l.push({type:1,index:o,name:b[2],strings:h,ctor:b[1]==="."?sn:b[1]==="?"?an:b[1]==="@"?ln:Me}),i.removeAttribute(m)}else m.startsWith(le)&&(l.push({type:6,index:o}),i.removeAttribute(m));if(yr.test(i.tagName)){let m=i.textContent.split(le),f=m.length-1;if(f>0){i.textContent=xt?xt.emptyScript:"";for(let h=0;h<f;h++)i.append(m[h],Ye()),ye.nextNode(),l.push({type:2,index:++o});i.append(m[f],Ye())}}}else if(i.nodeType===8)if(i.data===vr)l.push({type:2,index:o});else{let m=-1;for(;(m=i.data.indexOf(le,m+1))!==-1;)l.push({type:7,index:o}),m+=le.length-1}o++}}static createElement(n,e){let r=$e.createElement("template");return r.innerHTML=n,r}};function Ie(t,n,e=t,r){if(n===xe)return n;let i=r!==void 0?e._$Co?.[r]:e._$Cl,o=Je(n)?void 0:n._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(t),i._$AT(t,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(n=Ie(t,i._$AS(t,n.values),i,r)),n}var on=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:r}=this._$AD,i=(n?.creationScope??$e).importNode(e,!0);ye.currentNode=i;let o=ye.nextNode(),s=0,a=0,l=r[0];for(;l!==void 0;){if(s===l.index){let d;l.type===2?d=new Qe(o,o.nextSibling,this,n):l.type===1?d=new l.ctor(o,l.name,l.strings,this,n):l.type===6&&(d=new cn(o,this,n)),this._$AV.push(d),l=r[++a]}s!==l?.index&&(o=ye.nextNode(),s++)}return ye.currentNode=$e,i}p(n){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(n,r,e),e+=r.strings.length-2):r._$AI(n[e])),e++}},Qe=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,r,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=Ie(this,n,e),Je(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==xe&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):ns(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&Je(this._$AH)?this._$AA.nextSibling.data=n:this.T($e.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:r}=n,i=typeof r=="number"?this._$AC(n):(r.el===void 0&&(r.el=Xe.createElement($r(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new on(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(n){let e=gr.get(n.strings);return e===void 0&&gr.set(n.strings,e=new Xe(n)),e}k(n){un(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let o of n)i===e.length?e.push(r=new t(this.O(Ye()),this.O(Ye()),this,this.options)):r=e[i],r._$AI(o),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let r=dr(n).nextSibling;dr(n).remove(),n=r}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},Me=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,r,i,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(n,e=this,r,i){let o=this.strings,s=!1;if(o===void 0)n=Ie(this,n,e,0),s=!Je(n)||n!==this._$AH&&n!==xe,s&&(this._$AH=n);else{let a=n,l,d;for(n=o[0],l=0;l<o.length-1;l++)d=Ie(this,a[r+l],e,l),d===xe&&(d=this._$AH[l]),s||=!Je(d)||d!==this._$AH[l],d===p?n=p:n!==p&&(n+=(d??"")+o[l+1]),this._$AH[l]=d}s&&!i&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},sn=class extends Me{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},an=class extends Me{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},ln=class extends Me{constructor(n,e,r,i,o){super(n,e,r,i,o),this.type=5}_$AI(n,e=this){if((n=Ie(this,n,e,0)??p)===xe)return;let r=this._$AH,i=n===p&&r!==p||n.capture!==r.capture||n.once!==r.once||n.passive!==r.passive,o=n!==p&&(r===p||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},cn=class{constructor(n,e,r){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(n){Ie(this,n)}};var is=dn.litHtmlPolyfillSupport;is?.(Xe,Qe),(dn.litHtmlVersions??=[]).push("3.3.3");var xr=(t,n,e)=>{let r=e?.renderBefore??n,i=r._$litPart$;if(i===void 0){let o=e?.renderBefore??null;r._$litPart$=i=new Qe(n.insertBefore(Ye(),o),o,void 0,e??{})}return i._$AI(t),i};var mn=globalThis,k=class extends Z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=xr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return xe}};k._$litElement$=!0,k.finalized=!0,mn.litElementHydrateSupport?.({LitElement:k});var os=mn.litElementPolyfillSupport;os?.({LitElement:k});(mn.litElementVersions??=[]).push("4.2.2");function _r(t){let n=t();return{callWS:e=>t().callWS(e),connection:n.connection,language:n.language}}var te="household_contracts";function hn(t){let n=t?.code;return typeof n=="string"&&n!==""?n:"unknown_error"}var ss=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function wr(t,n){return{codes:Object.fromEntries(n.map(e=>[e,`${t}.${e}`])),other:`${t}.other`}}function L(t,n,e={}){let r=hn(t),i=e.codes?.[r];return i?n(i):ss.includes(r)?n(`error.${r}`):n(e.other??"error.other",{message:as(t)})}function as(t){return t?.message??String(t)}function _t(t){return t.callWS({type:`${te}/overview`})}function kr(t,n){return t.callWS({type:`${te}/service`,service_id:n})}function wt(t){return t.language?{language:t.language}:{}}function Cr(t,n,e){return t.callWS({type:`${te}/validate`,service_id:n,data:e,...wt(t)})}function Sr(t,n,e,r){return t.callWS({type:`${te}/save`,service_id:n,data:e,revision:r,...wt(t)})}function Rr(t,n){return t.callWS({type:`${te}/costs`,year:n,...wt(t)})}function kt(t,n,e,r){return t.callWS({type:`${te}/compare_bill`,service_id:n,contract_id:e,bill:r,...wt(t)})}function Tr(t,n){return t.connection.subscribeMessage(n,{type:`${te}/subscribe`})}function T(t,n){customElements.get(t)||customElements.define(t,n)}var ls="component.household_contracts.config_panel.";function Er(t){return(n,e)=>(t?t(ls+n,e):"")||n}function Ir(t,n){return!!n&&t!==n}function _e(t,n,e){if(e===1){let r=n.lastIndexOf("."),i=`${n.slice(0,r)}_one${n.slice(r)}`,o=t(i,{count:e});if(o!==i)return o}return t(n,{count:e})}var De="2000-01-01",Ae="2099-12-31";var fn=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],cs=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Dr=new Set(["internet","mobile"]),Ar=["indefinite","fixed","none"],Pr=["days","weeks","months"],Fr=["full","restricted","energy_only","fixed_price"],Lr=["energy_de","telecom_de","window","none"],Or=["keep","switched","cancelled"],Br=["increase","decrease","terms"],Mr=["unit_price","base_fee","metering","grid_reduction","other_fixed"],ds=["per_day","per_month","per_year"],Nr=[1,2,3,6,12];function Y(t){return cs.has(t)}function Ur(t,n){return t==="gas"?n||"kWh":t==="electricity"||t==="heat"?"kWh":null}function Ze(t){return t==="unit_price"?["per_unit"]:ds}function Ct(t){return Y(t)?Mr:Mr.filter(n=>n!=="unit_price")}function gn(t){return t?.locale?.language||t?.language||"en"}function v(t,n){if(!t)return"–";let e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function S(t,n,e,r=2){if(t==null||t==="")return"–";let i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return String(t);let o={minimumFractionDigits:Math.min(2,r),maximumFractionDigits:r};n&&(o.style="currency",o.currency=n);try{return new Intl.NumberFormat(e,o).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(i)}}function St(t){return new Intl.NumberFormat(t).formatToParts(1.5).find(n=>n.type==="decimal")?.value??"."}function qr(t,n,e){return S(t,n,e,0).replace(/[.,]00(?=\D*$)/,"")}function we(t,n){return[t,n].filter(Boolean).join(" ")||"–"}function V(t,n){if(t==null||t==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!e)return t;let r=new Intl.NumberFormat(n).formatToParts(1234.5),i=r.find(a=>a.type==="group")?.value??",",o=r.find(a=>a.type==="decimal")?.value??".",s=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${s}${e[3]?o+e[3]:""}`}function et(t,n="short"){let e=new Intl.DateTimeFormat(t,{month:n,timeZone:"UTC"});return Array.from({length:12},(r,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function de(t,n){return t===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(t/100)}function Pe(t,n,e){if(t===null)return"–";let r=S(Math.abs(t),n,e);return Math.abs(t)<.005?r:`${t>0?"+":"−"}${r}`}function ne(t,n,e){if(t===null)return"–";let r=Math.abs(t)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(t);return n?`${i} ${n}`:i}function Vr(t,n){if(!n.dirty||!t||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(t,n.origin)}catch{return!1}return e.origin!==n.origin?!1:Hr(e.pathname)!==Hr(n.currentPath)}function Wr(t,n,e){return t&&n!==null&&n!==e}function Hr(t){return t.length>1&&t.endsWith("/")?t.slice(0,-1):t}var Tt=`(max-width: ${599.98}px)`;function Rt(){return typeof matchMedia=="function"&&matchMedia(Tt).matches}var N=class{constructor(n){this.narrow=Rt();this.query=null;this.onChange=()=>{let n=Rt();n!==this.narrow&&(this.narrow=n,this.host.requestUpdate())};this.host=n,n.addController(this)}hostConnected(){typeof matchMedia=="function"&&(this.query=matchMedia(Tt),this.query.addEventListener("change",this.onChange),window.addEventListener("resize",this.onChange),this.onChange())}hostDisconnected(){this.query?.removeEventListener("change",this.onChange),window.removeEventListener("resize",this.onChange),this.query=null}};var E=_`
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
  @media ${yt(Tt)} {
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
  /* The line under a form dialog that nothing is stored before "Save". */
  .dialog-hint {
    margin: 12px 0 0;
    font-size: var(--hc-font-s);
  }
  [hidden] {
    display: none !important;
  }
`;function U(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function y(t){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):null}function nt(t){return y(t)??0}function D(t){return typeof t=="string"&&t!==""?t:null}function zr(t){let n=D(t);return n&&n.startsWith("/")&&!n.startsWith("//")&&!n.startsWith("/\\")?n:null}function Kr(t,n=4){if(!(t>0))return 1;let e=t/n,r=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(o=>o*r>=e)??10)*r}function jr(t){let n="",e=!1;for(let r of t){if(!r){e=!1;continue}n+=`${e?"L":"M"}${r.x} ${r.y}`,e=!0}return n}var Gr=["energy_water","telecommunication","insurance","other"],$n="electricity_feed_in",xn={contract:0,price:0,meter:0};function _n(t){return Y(t)?"energy_water":Dr.has(t)?"telecommunication":t==="insurance"?"insurance":"other"}function B(t,n,e=1){return t===null&&n===null?null:(t??0)+e*(n??0)}function fs(t){return{contract:nt(t.days_without_contract),price:nt(t.days_without_price),meter:nt(t.days_without_meter)}}function Yr(t){return t.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),xn)}function Jr(t){return t.contract+t.price+t.meter>0}function it(t,n,e=xn){if(!t)return null;let r=y(t.fixed),i=y(t.consumption_costs),o=y(t.bonuses),s=y(t.total)??B(r,i),a=y(t.total_after_bonuses)??(s===null?null:s+(n?1:-1)*(o??0));return{fixed:r,consumptionCosts:i,bonuses:o,total:s,totalAfterBonuses:a,consumption:y(t.consumption),complete:typeof t.complete=="boolean"?t.complete:!Jr(e),missing:e}}function Xr(t,n,e,r,i){let o=y(e)??B(t.total,y(n?.total)),s=o===null||t.total===null?0:o-t.total;return{fixed:B(t.fixed,y(n?.fixed)),consumptionCosts:B(t.consumptionCosts,y(n?.consumption_costs)),bonuses:t.bonuses,total:o,totalAfterBonuses:y(r)??B(t.totalAfterBonuses,s),consumption:B(t.consumption,y(n?.consumption)),complete:i,missing:t.missing}}var ot={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:xn};function rt(t,n=[]){if(t.every(r=>r===null))return null;let e=ot;return t.forEach((r,i)=>{let o=r??{...ot,complete:!1},s=n[i]??1;e={fixed:B(e.fixed,o.fixed,s),consumptionCosts:B(e.consumptionCosts,o.consumptionCosts,s),bonuses:B(e.bonuses,o.bonuses),total:B(e.total,o.total,s),totalAfterBonuses:B(e.totalAfterBonuses,o.totalAfterBonuses,s),consumption:B(e.consumption,o.consumption,s),complete:e.complete&&o.complete,missing:Yr([e.missing,o.missing])}}),e}function vn(t,n=[]){return{expectedBonuses:t.reduce((e,r)=>e+r.expectedBonuses,0),year:rt(t.map(e=>e.year),n)??ot,soFar:rt(t.map(e=>e.soFar),n),previous:rt(t.map(e=>e.previous),n),previousSoFar:rt(t.map(e=>e.previousSoFar),n)}}function Et(t){return typeof t=="number"?t:Number(String(t).slice(5,7))}function wn(t,n){let e=t.kind==="mixed"||t.kind==="projected"?t.kind:"actual",r=fs(t),i={...it(t,n,r)??ot,complete:!Jr(r)},o=typeof t.complete=="boolean"?t.complete:i.complete,s=t.projected??null;return{month:Et(t.month),kind:e,actual:i,figures:Xr(i,s,t.expected_total,t.expected_total_after_bonuses,o),consumption:B(i.consumption,y(s?.consumption)),projection:s?.projection??null,previous:it(t.previous,n)}}function gs(t,n){let e=t.income??t.category===$n,r=(t.months??[]).map(u=>wn(u,e)).sort((u,m)=>u.month-m.month),i=Yr(r.map(u=>u.actual.missing)),o=t.total??null,s=it(o,e,i)??rt(r.map(u=>u.actual))??ot,a=n?Xr(s,o?.projected,o?.expected_total,o?.expected_total_after_bonuses,s.complete):s,l=n?{...s,complete:r.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(t.bonuses_expected??[]).reduce((u,m)=>u+nt(m.amount),0);return{id:t.service_id,name:t.name,category:t.category,group:e?"income":t.group??_n(t.category),unit:t.unit??null,meter:t.meter??r.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:n?y(o?.bonuses_expected)??d:0,soFar:l,previous:it(o?.previous,e),previousSoFar:n?it(o?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:y(t.average_unit_price),incompleteMonths:y(t.incomplete_months)??y(o?.incomplete_months)??r.filter(u=>!u.figures.complete).length,months:r}}function Qr(t){let n=!!t.current,e=(t.services??[]).map(f=>gs(f,n)),r=(f,h)=>f.name.localeCompare(h.name),i=(f,h)=>({key:f,rows:h.sort(r),...vn(h)}),o=f=>{let h=Gr.indexOf(f);return h<0?Gr.length:h},s=new Map;for(let f of e.filter(h=>!h.income))s.set(f.group,[...s.get(f.group)??[],f]);let a=[...s.entries()].sort(([f],[h])=>o(f)-o(h)).map(([f,h])=>i(f,h)),l=e.filter(f=>f.income),d=l.length?i("income",l):null,u=vn(a),m=d?vn([u,d],[1,-1]):u;return{year:t.year,today:t.today,currency:t.currency??void 0,current:n,firstYear:Math.min(y(t.first_year)??t.year,t.year),blocks:a,income:d,costs:u,net:m,services:e,errors:t.errors??[]}}function W(t,n){return t?n==="after"?t.totalAfterBonuses:t.total:null}function re(t,n,e){let r=W(t,e),i=W(n,e);if(r===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let o=r-i;return{previous:i,delta:o,percent:Math.abs(i)<.005?null:o/Math.abs(i)*100,complete:!!(t?.complete&&n?.complete)}}function Zr(t,n){let e=[];for(let r=n;r>=Math.min(t,n);r-=1)e.push(r);return e}function A(t,n,e=0,r=!1){if(!n||n.complete)return"";let i=[];return r&&i.push(t("costs.missing.projection")),n.missing.contract&&i.push(_e(t,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(_e(t,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(_e(t,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(_e(t,"costs.missing.months",e)),i.length||i.push(t("costs.missing.other")),`${t("costs.incomplete")}: ${i.join(", ")}`}function ei(t,n){let e=n?t.services.filter(i=>i.id===n):t.services,r=[];for(let i=1;i<=12;i+=1){let o=0,s=0,a=0,l=null,d=null,u="actual",m=!0;for(let f of e){let h=f.months.find(g=>g.month===i);if(!h)continue;(h.kind==="projected"||h.kind==="mixed"&&u==="actual")&&(u=h.kind),m&&=h.figures.complete,f.income?a+=h.figures.total??0:(o+=h.figures.fixed??0,s+=h.figures.consumptionCosts??0);let b=h.previous?.total;b!=null&&(f.income?d=(d??0)+b:l=(l??0)+b)}e.every(f=>f.income)&&d!==null&&(l=-d),r.push({month:i,fixed:o,consumption:s,income:a,previous:l,kind:u,complete:m})}return r}function ti(t,n=720,e=260){let r=64,i=12,o=24,s=n-r-8,a=e-i-o,l=Math.max(0,...t.map(w=>Math.max(w.fixed+w.consumption,w.previous??0))),d=Math.min(0,...t.map(w=>Math.min(-w.income,w.previous??0))),u=Kr(l-d||1),m=Math.max(u,Math.ceil(l/u-1e-9)*u),f=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,h=a/(m-f),b=w=>i+(m-w)*h,g=[];for(let w=Math.ceil(f/u-1e-9)*u;w<=m+u/2;w+=u)g.push({value:O(w)||0,y:O(b(w))});let x=s/12,R=Math.max(4,x*.6),Q=t.map((w,ae)=>{let $=O(r+ae*x+(x-R)/2),C=b(Math.max(0,w.fixed)),F=b(Math.max(0,w.fixed)+Math.max(0,w.consumption));return{month:w.month,x:$,width:O(R),fixed:{y:O(C),height:O(b(0)-C)},consumption:{y:O(F),height:O(C-F)},income:{y:O(b(0)),height:O(b(-Math.max(0,w.income))-b(0))},hatched:w.kind!=="actual",mixed:w.kind==="mixed"}}),Ee=t.map((w,ae)=>w.previous===null?null:{x:O(r+ae*x+x/2),y:O(b(w.previous))});return{width:n,height:e,left:r,top:i,plotWidth:s,plotHeight:a,zero:O(b(0)),ticks:g,bars:Q,line:Ee}}function O(t){return Math.round(t*100)/100}var bs=320,vs=280;var It=class{constructor(n){this.measuredWidth=null;this.observer=null;this.observed=null;this.host=n,n.addController(this)}get width(){let n=this.measuredWidth??(Rt()?bs:720);return Math.max(vs,n)}measured(n){let e=Math.round(n);!(e>0)||e===this.measuredWidth||(this.measuredWidth=e,this.host.requestUpdate())}hostUpdated(){let n=this.host.renderRoot.querySelector("figure.chart");n!==this.observed&&(this.observer?.disconnect(),this.observed=n,!(!n||typeof ResizeObserver!="function")&&(this.observer??=new ResizeObserver(e=>{let r=e[e.length-1];r&&this.measured(r.contentRect.width)}),this.observer.observe(n)))}hostDisconnected(){this.observer?.disconnect(),this.observer=null,this.observed=null}};function ni(t){return t>=36?1:t>=24?2:3}var ri=_`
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
`;function kn(t,n,e,r,i){return n.height<=0?p:ee`<rect class=${r} x=${t} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function Mt(t,n=!1){return c`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${t} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":p}></rect>
  </svg>`}function ys(){return ee`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function ii(t){let{months:n,t:e,locale:r,currency:i}=t,o=ti(n,t.width),s=et(r),a=et(r,"long"),l=g=>S(g,i,r),d=g=>qr(g,i,r),u=n.some(g=>g.previous!==null),m=n.some(g=>g.kind!=="actual"),f=o.left+o.plotWidth,h=o.plotWidth/12,b=ni(h);return c`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:t.title})}</figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      <defs>${ys()}</defs>
      ${o.ticks.map(g=>ee`<line class=${g.value===0?"axis":"grid"} x1=${o.left} x2=${f} y1=${g.y} y2=${g.y}></line>
          <text x=${o.left-6} y=${g.y+4} text-anchor="end">${d(g.value)}</text>`)}
      ${o.bars.map((g,x)=>ee`<g>
          ${kn(g.x,g.fixed,g.width,"fixed",g.hatched)}
          ${kn(g.x,g.consumption,g.width,"consumption",g.hatched)}
          ${kn(g.x,g.income,g.width,"income",g.hatched)}
          ${n[x].complete?p:ee`<circle class="incomplete" cx=${g.x+g.width/2} cy=${Math.min(g.consumption.y,g.fixed.y,o.zero)-6} r="3"></circle>`}
          ${x%b===0?ee`<text x=${o.left+x*h+h/2} y=${o.height-6} text-anchor="middle">${s[x]}</text>`:p}
        </g>`)}
      ${u?ee`<path class="previous" d=${jr(o.line)}></path>
          ${o.line.map(g=>g?ee`<circle class="previous-dot" cx=${g.x} cy=${g.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${Mt("fixed")}${e("costs.column.fixed")}</li>
      <li>${Mt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${t.hasIncome?c`<li>${Mt("income")}${e("costs.income")}</li>`:p}
      ${m?c`<li>${Mt("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?c`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${n.some(g=>!g.complete)?c`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle class="incomplete" cx="9" cy="6" r="3"></circle></svg>${e("costs.incomplete")}
          </li>`:p}
    </ul>
    <div class="visually-hidden">
    <table>
      <caption>${e("costs.chart.values",{name:t.title})}</caption>
      <thead>
        <tr>
          <th scope="col">${e("costs.column.month")}</th>
          <th scope="col">${e("costs.column.fixed")}</th>
          <th scope="col">${e("costs.column.consumption_costs")}</th>
          ${t.hasIncome?c`<th scope="col">${e("costs.income")}</th>`:p}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.map((g,x)=>c`<tr>
            <th scope="row">${a[x]}</th>
            <td>${l(g.fixed)}</td>
            <td>${l(g.consumption)}</td>
            ${t.hasIncome?c`<td>${l(g.income)}</td>`:p}
            <td>${l(g.previous)}</td>
            <td>${[e(`costs.kind.${g.kind}`),g.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var oi=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function si(t){return`household-costs-${t}.csv`}function ai(t,n){let e=St(n),r=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return $s(a).replace(".",e);let l=String(a),d=/^[=+\-@\t\r]/.test(l)?`'${l}`:l;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},o=[oi.join(r)],s=[...t.services??[]].sort((a,l)=>a.name.localeCompare(l.name));for(let a of s){let l=a.income??a.category===$n,d=[...a.months??[]].sort((u,m)=>Et(u.month)-Et(m.month));for(let u of d){let m=wn(u,l),f=u.projected??null,h=String(m.month).padStart(2,"0"),b={year:t.year,month:`${t.year}-${h}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??_n(a.category),kind:m.kind,complete:m.figures.complete?"yes":"no",days:y(u.days),days_without_contract:y(u.days_without_contract),days_without_price:y(u.days_without_price),days_without_meter:y(u.days_without_meter),fixed:m.actual.fixed,consumption_costs:m.actual.consumptionCosts,consumption:m.actual.consumption,unit:a.unit??null,bonuses:m.actual.bonuses,total:m.actual.total,total_after_bonuses:m.actual.totalAfterBonuses,projected_fixed:y(f?.fixed),projected_consumption_costs:y(f?.consumption_costs),projected_consumption:y(f?.consumption),projection:f?.projection??null,expected_total:m.kind==="actual"?null:m.figures.total,expected_total_after_bonuses:m.kind==="actual"?null:m.figures.totalAfterBonuses,previous_total:m.previous?.total??null,previous_total_after_bonuses:m.previous?.totalAfterBonuses??null,currency:t.currency??null};o.push(oi.map(g=>i(b[g])).join(r))}}return`${o.join(`\r
`)}\r
`}function $s(t){let n=t.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var xs=/^(\d{4})-(\d{2})-(\d{2})$/;function Fe(t){if(typeof t!="string")return!1;let n=xs.exec(t);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===t:!1}function Cn(t){let[n,e,r]=t.split("-").map(Number);return new Date(Date.UTC(n,e-1,r))}function li(t){return t.toISOString().slice(0,10)}function z(t,n){let e=Cn(t);return e.setUTCDate(e.getUTCDate()+n),li(e)}function st(t,n){let[e,r,i]=t.split("-").map(Number),o=e*12+(r-1)+n,s=Math.floor(o/12),a=o-s*12,l=new Date(Date.UTC(s,a+1,0)).getUTCDate();return li(new Date(Date.UTC(s,a,Math.min(i,l))))}function Dt(t,n){return Math.round((Cn(n).getTime()-Cn(t).getTime())/864e5)}function Le(t=new Date){let n=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${n}-${e}-${r}`}function Sn(...t){let n=null;for(let e of t)e&&(n===null||e>n)&&(n=e);return n}function ci(...t){let n=null;for(let e of t)e&&(n===null||e<n)&&(n=e);return n}var di=_`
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
`;var ue=_`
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
`;var Oe=_`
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
`;var ui=["fixed","consumption_costs","bonuses","total"],_s=new Set(["unreadable","meter_unreadable","calculation_failed"]);function Rn(t,n,e){return t?n==="fixed"?t.fixed:n==="consumption_costs"?t.consumptionCosts:n==="bonuses"?t.bonuses:W(t,e):null}var Tn=class extends k{constructor(){super();this.request=0;this.viewport=new N(this);this.chartWidth=new It(this);this.t=e=>e,this.locale="en",this.currentYear=Number(Le().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[E,Oe,ue,di,ri,_`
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
    `]}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let r=++this.request;this.loading=!0;try{let i=await Rr(this.ws,e);if(r!==this.request)return;this.result=i,this.view=Qr(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(o=>o.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(r!==this.request)return;this.error=i??new Error("unknown")}finally{r===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([ai(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),r=URL.createObjectURL(e),i=document.createElement("a");i.href=r,i.download=si(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),0)}money(e){return S(e,this.view?.currency??this.currency,this.locale)}mark(e){return e?c`<details class="mark"><summary aria-label=${e}>!</summary><span class="mark-note">${e}</span></details>`:p}render(){let e=this.t,r=this.view,i=Zr(r?.firstYear??this.year,Math.max(this.currentYear,this.year));return c`<div class="page">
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
      ${this.loading?c`<p class="muted flush" role="status">${e("common.loading")}</p>`:p}
      ${this.error?c`<div class="card error-text" role="alert">${L(this.error,e)}</div>`:p}
      ${r&&!this.error?this.renderYear(r):p}
    </div>`}renderYear(e){let r=this.t;if(!e.services.length&&!e.errors.length)return c`<p>${r("costs.no_services")}</p>`;let i=e.services.find(o=>o.id===this.selected)??null;return c`
      ${e.errors.length?c`<div class="card" role="alert">
            <p class="error-heading">${r("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(o=>{let s=_s.has(o.code)?o.code:"other";return c`<li>${r(`costs.error.${s}`,{name:o.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?c`<p class="muted flush">
            ${r("costs.current_note",{date:v(e.today,this.locale)})}
          </p>`:p}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${r("costs.table_title",{year:e.year})}</h2>
        ${this.viewport.narrow?this.renderCards(e):c`<div class="scroll">${this.renderTable(e)}</div>`}
      </section>
      ${i?this.renderMonths(e,i):p}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?r("costs.chart.service",{name:i.name}):r("costs.chart.household")}</h2>
          ${i?c`<button class="small" @click=${()=>this.selected=null}>${r("costs.chart.show_household")}</button>`:p}
        </div>
        ${ii({months:ei(e,i?.id??null),t:r,locale:this.locale,currency:e.currency,title:i?.name??r("costs.household"),hasIncome:i?i.income:!!e.income,width:this.chartWidth.width})}
      </section>
    `}renderTable(e){let r=this.t,i=e.current;return c`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${r("costs.column.service")}</th>
          ${ui.map(o=>c`<th class="num" scope="col">
              ${r(`costs.column.${o}`)}
              ${o==="total"&&i?c`<span class="sub">${r("costs.so_far")} / ${r("costs.expected_year_end")}</span>`:p}
            </th>`)}
          <th class="num" scope="col">${r("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${r("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(o=>this.renderBlock(e,o,r(`costs.group.${o.key}`),r("costs.subtotal",{name:r(`costs.group.${o.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,r("costs.income"),r("costs.income_total"),!0):p}
      <tfoot>
        ${e.income?this.renderTotalRow(e,r("costs.household_costs"),e.costs,""):p}
        ${e.income?this.renderTotalRow(e,r("costs.income"),e.income,"",!0):p}
        ${this.renderTotalRow(e,e.income?r("costs.household_net"):r("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,r,i,o,s=!1){return c`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${r.rows.map(a=>this.renderServiceRow(e,a))}
      ${r.rows.length>1?this.renderTotalRow(e,o,r,"subtotal",s):p}
    </tbody>`}renderServiceRow(e,r){let i=this.t,o=this.selected===r.id,s=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice;return c`<tr class=${o?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
          ${r.name}
        </button>
        ${r.meter&&s!==null?c`<span class="sub">
              ${ne(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?c` · ${i("costs.average_price",{price:S(a,e.currency,this.locale,4),unit:r.unit??""})}`:p}
            </span>`:p}
        ${r.incompleteMonths?c`<span class="sub">${_e(i,"costs.months.incomplete",r.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,r,r.incompleteMonths,r.income)}
    </tr>`}renderTotalRow(e,r,i,o,s=!1){return c`<tr class=${o}>
      <th class="name" scope="row">${r}</th>
      ${this.renderFigures(e,i,0,s)}
    </tr>`}renderFigures(e,r,i,o){let s=this.t,a=this.basis,l=ui.map(m=>{let f=m==="total"?this.mark(A(s,e.current?r.soFar:r.year,i)):p;if(!e.current)return c`<td class="num">${this.money(Rn(r.year,m,a))}${f}</td>`;let h=m==="total"?this.mark(A(s,r.year,i)):p,b=m==="bonuses"?r.expectedBonuses||null:Rn(r.year,m,a),g=b===null?m==="bonuses"?p:c`<span class="line sub expected">–</span>`:c`<span class="line sub expected"
              >${s(m==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(b)})}${h}</span
            >`;return c`<td class="num">
        <span class="line">${this.money(Rn(r.soFar,m,a))}${f}</span>
        ${g}
      </td>`});if(!e.current){let m=re(r.year,r.previous,a);return c`${l}
        <td class="num">${this.money(m.previous)}${this.mark(A(s,r.previous))}</td>
        <td class="num">${this.renderDelta(m,o)}</td>`}let d=re(r.soFar,r.previousSoFar,a),u=re(r.year,r.previous,a);return c`${l}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(A(s,r.previousSoFar))}</span>
        <span class="line sub">${s("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(A(s,r.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,o)}</span>
        <span class="line sub expected">${this.renderDelta(u,o)}</span>
      </td>`}renderDelta(e,r=!1,i=!0){let o=this.t;if(e.delta===null)return c`–`;let s=r?-e.delta:e.delta,a=s>.005?"up":s<-.005?"down":"",l=de(e.percent,this.locale);return c`<span class=${a}>${Pe(e.delta,this.view?.currency,this.locale)}${l?` (${l})`:""}</span>${e.complete||!i?p:this.mark(o("costs.comparison_incomplete"))}`}renderCards(e){let r=this.t,i=(o,s,a,l=!1)=>c`
      <li><h3>${s}</h3></li>
      ${o.rows.map(d=>this.renderServiceCard(e,d))}
      ${o.rows.length>1?this.renderTotalCard(e,a,o,l):p}`;return c`<ul class="cost-cards">
      ${e.blocks.map(o=>i(o,r(`costs.group.${o.key}`),r("costs.subtotal",{name:r(`costs.group.${o.key}`)})))}
      ${e.income?i(e.income,r("costs.income"),r("costs.income_total"),!0):p}
      ${e.income?this.renderTotalCard(e,r("costs.household_costs"),e.costs,!1,"total"):p}
      ${e.income?this.renderTotalCard(e,r("costs.income"),e.income,!0,"total"):p}
      ${this.renderTotalCard(e,e.income?r("costs.household_net"):r("costs.household_total"),e.net,!1,"total")}
    </ul>`}renderServiceCard(e,r){let i=this.t,o=this.selected===r.id,s=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice,l=r.meter&&s!==null?`${ne(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}${a!==null?` · ${i("costs.average_price",{price:S(a,e.currency,this.locale,4),unit:r.unit??""})}`:""}`:"";return c`<li class="cost-card ${o?"selected":""}">
      <button type="button" class="card-main" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
        <span class="card-primary">${r.name}</span>
        ${l?c`<span class="card-secondary">${l}</span>`:p}
      </button>
      ${this.renderCardFigures(e,r,r.incompleteMonths,r.income)}
    </li>`}renderTotalCard(e,r,i,o,s=""){return c`<li class="cost-card ${s}">
      <span class="card-primary">${r}</span>
      ${this.renderCardFigures(e,i,0,o)}
    </li>`}renderCardFigures(e,r,i,o){let s=this.t,a=this.basis,l=new Set,d=b=>b&&l.add(b),u=(b,g)=>c`<dt>${b}</dt><dd>${g}</dd>`,m=`${s("costs.column.previous")} (${e.year-1})`,f;if(e.current){let b=re(r.soFar,r.previousSoFar,a),g=re(r.year,r.previous,a);d(A(s,r.soFar,i)),d(A(s,r.year,i)),d(A(s,r.previousSoFar)),d(A(s,r.previous)),(!b.complete&&b.delta!==null||!g.complete&&g.delta!==null)&&d(s("costs.comparison_incomplete"));let x=W(r.year,a);f=c`${u(`${s("costs.column.total")} ${s("costs.so_far")}`,this.money(W(r.soFar,a)))}
        ${u(s("costs.expected_year_end"),c`<span class="expected">${x===null?"–":this.money(x)}</span>`)}
        ${u(m,c`${this.money(b.previous)}<span class="sub">${s("costs.whole_year",{amount:this.money(g.previous)})}</span>`)}
        ${u(s("costs.column.difference"),c`${this.renderDelta(b,o,!1)}<span class="sub expected">${this.renderDelta(g,o,!1)}</span>`)}`}else{let b=re(r.year,r.previous,a);d(A(s,r.year,i)),d(A(s,r.previous)),!b.complete&&b.delta!==null&&d(s("costs.comparison_incomplete")),f=c`${u(s("costs.column.total"),this.money(W(r.year,a)))}
        ${u(m,this.money(b.previous))}
        ${u(s("costs.column.difference"),this.renderDelta(b,o,!1))}`}let h=e.current?r.expectedBonuses:0;return c`<dl class="figures">${f}
        ${h?u(s("costs.column.bonuses"),s("costs.expected_bonuses",{amount:this.money(h)})):p}</dl>
      ${l.size?c`<ul class="notes">${[...l].map(b=>c`<li>${b}</li>`)}</ul>`:p}`}renderMonthCard(e,r,i){let o=this.t,s=this.basis,a=r.figures,l=r.kind!=="actual",d=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete,u=re(a,r.previous,s),m=[A(o,a,0,d),A(o,r.previous),!u.complete&&u.delta!==null?o("costs.comparison_incomplete"):""].filter(Boolean),f=[`${o("costs.column.fixed")} ${this.money(a.fixed)}`,`${o("costs.column.consumption_costs")} ${this.money(a.consumptionCosts)}`,...e.meter?[`${o("costs.column.consumption")} ${ne(r.consumption,e.unit,this.locale)}`]:[],...a.bonuses?[`${o("costs.column.bonuses")} ${this.money(a.bonuses)}`]:[]];return c`<li class="cost-card">
      <span class="card-primary ${l?"expected":""}">${i}${l?` (${o(`costs.kind.${r.kind}`)})`:""} · ${this.money(W(a,s))}</span>
      <span class="card-secondary">${f.join(" · ")}</span>
      <dl class="figures">
        <dt>${o("costs.column.previous")}</dt><dd>${this.money(W(r.previous,s))}</dd>
        <dt>${o("costs.column.difference")}</dt><dd>${this.renderDelta(u,e.income,!1)}</dd>
      </dl>
      ${m.length?c`<ul class="notes">${m.map(h=>c`<li>${h}</li>`)}</ul>`:p}
    </li>`}renderMonths(e,r){let i=this.t,o=et(this.locale,"long");return c`<section class="card" id="months" aria-labelledby="months-title">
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
              ${r.meter?c`<th class="num" scope="col">${i("costs.column.consumption")}</th>`:p}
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
    </section>`}renderMonth(e,r,i){let o=this.t,s=this.basis,a=r.figures,l=r.kind!=="actual",d=l?"num expected":"num",u=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete;return c`<tr>
      <th class="name" scope="row">
        ${i}
        ${l?c`<span class="sub expected">${o(`costs.kind.${r.kind}`)}</span>`:p}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?c`<td class=${d}>${ne(r.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(W(a,s))}${this.mark(A(o,a,0,u))}</td>
      <td class="num">${this.money(W(r.previous,s))}${this.mark(A(o,r.previous))}</td>
      <td class="num">${this.renderDelta(re(a,r.previous,s),e.income)}</td>
    </tr>`}};T("household-contracts-costs",Tn);var pi="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",mi="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",hi="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",fi="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",gi="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",ke="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",bi="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",vi="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";function M(t){return c`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${t}></path></svg>`}var ws=560,ks=860,En=class extends k{constructor(){super();this.viewport=new N(this);this.heading="",this.open=!1,this.wide=!1,this.compact=!1,this.t=e=>e}static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0},compact:{type:Boolean,reflect:!0},t:{attribute:!1}}}static{this.styles=[E,_`
      dialog {
        background: var(--ha-dialog-surface-background, var(--card-background-color));
        color: var(--primary-text-color);
        border: 0;
        border-radius: var(--ha-dialog-border-radius, 24px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 0;
        width: min(${ws}px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100vh - 32px);
        max-height: calc(100dvh - 32px);
        overflow: hidden;
      }
      /* Only the window is widened: ":host([wide]) dialog" would outrank
         "dialog.full" and leave a wide dialog short of the screen's edge. */
      :host([wide]) dialog.window {
        width: min(${ks}px, calc(100vw - 32px));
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
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${M(hi)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>
    </dialog>`}updated(e){if(!e.has("open"))return;let r=this.renderRoot.querySelector("dialog");r&&(this.open&&!r.open&&r.showModal(),!this.open&&r.open&&r.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(e){e.preventDefault(),this.cancel()}cancel(){this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};T("household-contracts-dialog",En);function Ce(t){return c`<household-contracts-dialog open compact .heading=${t.heading} .t=${t.t??(n=>n)} @hc-dialog-cancel=${t.onCancel}>
    ${t.body}
    <button slot="footer" type="button" @click=${t.onCancel}>${t.cancel}</button>
    <button slot="footer" type="button" class=${t.danger?"primary danger":"primary"} @click=${t.onConfirm}>${t.confirm}</button>
  </household-contracts-dialog>`}function Be(t,n,e){return Ce({heading:t("discard_form.title"),body:c`<p class="flush">${t("discard_form.question")}</p>`,cancel:t("action.keep_editing"),confirm:t("discard_form.confirm"),danger:!0,t,onCancel:n,onConfirm:e})}function yi(t){if(t==null||t==="")return"";let n=typeof t=="number"?t:Number(t);return Number.isFinite(n)?n<0?"back_payment":"refund":""}function at(t,n){return t===""?null:n==="electricity_feed_in"?t==="refund"?"further_payment":"repayment":t}function In(t,n,e,r,i,o){let s=at(yi(t),n);if(s===null)return"–";let a=Math.abs(Number(t)),l=S(a,r,i,o);return a<.005?l:e("billing.balance.directed",{amount:l,direction:e(`billing.direction.${s}`)})}function At(t){let n=U(t),e=n?y(n.balance):null;if(!n||e===null)return null;let r=n.warning==="shortfall"||n.warning==="surplus"?n.warning:null;return{balance:e,low:y(n.balance_low),high:y(n.balance_high),advances:y(n.advances),threshold:y(n.warning_threshold),drift:y(n.consumption_drift),warning:r,projection:D(n.projection),assumedPrices:n.assumed_prices===!0,periodStart:D(n.period_start),periodEnd:D(n.period_end)}}function Mn(t){let n=U(t),e=n?y(n.amount):null;return!n||e===null?null:{amount:e,basis:typeof n.basis=="string"?n.basis:"unavailable",consumptionPerYear:y(n.consumption_per_year),unit:typeof n.unit=="string"&&n.unit!==""?n.unit:null,incomplete:n.incomplete===!0,income:n.income===!0}}function xi(t,n){return t.basis==="fixed_only"&&Y(n)}function _i(t){return t.kind==="unreadable"||t.kind==="gaps"||t.kind==="issues"||t.kind==="warning"}function wi(t){if(t.readable===!1)return{kind:"unreadable"};if(!t.contract)return{kind:"no_contract"};let n=t.gaps?.length??0;if(n>0)return{kind:"gaps",count:n};let e=(t.issues??[]).filter(i=>i!=="period_gap"&&i!=="contract_gap").length;if(e>0)return{kind:"issues",count:e};let r=At(t.balance);return r?.warning?{kind:"warning",direction:r.warning,amount:Math.abs(r.balance)}:t.next_deadline&&t.next_deadline.date?{kind:"deadline",deadline:t.next_deadline}:{kind:"none"}}function $i(t){let n=fn.indexOf(t);return n<0?fn.length:n}function ki(t){let n=[...t].sort((o,s)=>$i(o.category)-$i(s.category)||o.name.localeCompare(s.name)),e=new Map;for(let o of n)e.set(o.category,(e.get(o.category)??0)+1);let r=[],i=null;for(let o of n)o.category!==i&&(e.get(o.category)??0)>=2&&r.push({type:"heading",category:o.category}),i=o.category,r.push({type:"service",service:o});return r}function Ci(t){let n=0,e=0;for(let r of t){let i=Mn(r.monthly_cost);i&&(e+=1,n+=i.income?-i.amount:i.amount)}return e<2?null:{amount:n,without:t.length-e}}var Si="/config/integrations/integration/household_contracts",Cs=1040,Dn=class extends k{constructor(){super();this.loading=!1;this.viewport=new N(this);this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[E,ue,_`
      :host {
        display: block;
      }
      .page {
        max-width: ${Cs}px;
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
      .next {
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
    `]}connectedCallback(){super.connectedCallback(),this.ws&&!this.result&&this.load()}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await _t(this.ws),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}get shownCurrency(){return this.result?.currency??this.currency}perMonth(e){return S(e,this.shownCurrency,this.locale,0)}render(){let e=this.t;if(this.error)return c`<div class="page"><div class="card error-text" role="alert">${L(this.error,e)}</div></div>`;if(!this.result)return c`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.result.services??[],i=Ci(r);return c`<div class="page ${this.viewport.narrow?"narrow":""}">
      <div class="head">
        <a class="button small" href=${Ss(this.result.entry_id)}>${e("overview.add")}</a>
      </div>
      ${r.length===0?c`<p>${e("overview.no_services")}</p>`:c`<div class="card list">
            <ul>
              ${ki(r).map(o=>o.type==="heading"?c`<li class="heading" id="cat-${o.category}">${e(`category.${o.category}`)}</li>`:c`<li>${this.renderRow(o.service)}</li>`)}
            </ul>
            ${i?this.renderTotal(i.amount,i.without):p}
          </div>`}
    </div>`}costText(e){let r=this.t,i=Mn(e.monthly_cost);if(!i)return{main:"–",note:null};let o=this.perMonth(i.amount);return{main:r(i.income?"overview.cost_income":"overview.cost",{amount:o}),note:xi(i,e.category)?r("overview.fixed_only"):null}}nextText(e){let r=this.t;switch(e.kind){case"unreadable":return r("overview.unreadable");case"no_contract":return r("overview.no_contract");case"gaps":return r("overview.gaps",{count:e.count});case"issues":return r("overview.issues",{count:e.count});case"warning":return r(`overview.warning.${e.direction}`,{amount:S(e.amount,this.shownCurrency,this.locale,0)});case"deadline":return`${v(e.deadline.date,this.locale)} ${r(`deadline_kind.${e.deadline.kind}`)}`;case"none":return"–"}}renderRow(e){let r=this.t,i=e.contract,o=this.costText(e),s=wi(e),a=this.nextText(s),l=_i(s),d=o.note?`${o.main}, ${o.note}`:o.main;return c`<a
      class="row"
      href="${this.basePath}/${encodeURIComponent(e.service_id)}"
      aria-label=${r("overview.row_label",{name:e.name,cost:d,next:a})}
      data-next=${s.kind}
      @click=${u=>this.open(u,e)}
    >
      <span class="name">
        <strong>${e.name}</strong>
        <span class="secondary">${i?we(i.supplier,i.tariff):"–"}</span>
      </span>
      <span class="cost">${o.main} ${o.note?c`<span class="secondary">${o.note}</span>`:p}</span>
      <span class="next ${l?"problem":s.kind==="none"?"none":""} ${s.kind==="unreadable"?"unreadable":""}"
        >${l?M(vi):p}<span>${a}</span></span
      >
      <span class="chevron">${M(bi)}</span>
    </a>`}renderTotal(e,r){let i=this.t;return c`<div class="total" role="status">
      <span>${i("overview.total")}</span>
      <span class="amount">${i("overview.cost",{amount:this.perMonth(e)})}</span>
      <span class="secondary">${r===0?"":i(r===1?"overview.without_one":"overview.without",{count:r})}</span>
    </div>`}open(e,r){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(r.service_id)}`},bubbles:!0,composed:!0})))}};function Ss(t){return t?`${Si}#config_entry=${encodeURIComponent(t)}`:Si}T("household-contracts-overview",Dn);var Ri=/^-?\d+(\.\d+)?$/;function q(t){if(!Ri.test(t))return null;let n=t.startsWith("-"),e=n?t.slice(1):t,[r,i=""]=e.split("."),o=BigInt(r+i);return{coef:n?-o:o,scale:i.length}}function pe(t){let n=t.coef<0n,e=(n?-t.coef:t.coef).toString(),r=t.scale;for(;r>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),r-=1;r>0&&e==="0"&&(r=0),e=e.padStart(r+1,"0");let i=e.slice(0,e.length-r),o=e.slice(e.length-r);return(n&&e.replace(/0/g,"")!==""?"-":"")+(o?`${i}.${o}`:i)}function Ti(t){let n=q(t);if(n===null)return 0;let e=pe(n),r=e.indexOf(".");return r<0?0:e.length-r-1}function ie(t){return 10n**BigInt(t)}function An(t,n,e){let r=t*ie(e),i=n;i<0n&&(r=-r,i=-i);let o=r<0n,s=o?-r:r,a=s/i,d=s%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:o?-a:a,scale:e}}function Rs(t,n){return t.scale<=n?t:An(t.coef,ie(t.scale),n)}function Ei(t,n,e=6){let r=q(t),i=q(n);if(r===null||i===null)return null;let o=ie(2+i.scale)+i.coef,s=r.coef*o,a=ie(r.scale+i.scale+2);return pe(An(s,a,e))}function Ii(t,n,e=10){let r=q(t),i=q(n);if(r===null||i===null)return null;let o=ie(2+i.scale)+i.coef;if(o===0n)return null;let s=r.coef*ie(2+i.scale),a=o*ie(r.scale);return pe(An(s,a,e))}function lt(t){let n=t.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let r=n.replace(",","."),i=r.startsWith(".")?`0${r}`:r.replace(/^-\./,"-0.");if(!Ri.test(i))return null;let o=q(i);return o===null?null:pe(o)}function Mi(t,n){let e=q(t),r=q(n);if(e===null||r===null)return null;let i=Math.max(e.scale,r.scale),o=e.coef*ie(i-e.scale),s=r.coef*ie(i-r.scale);return o===s?0:o<s?-1:1}function Se(t,n=6){let e=q(t);return e===null?t:pe(Rs(e,n))}function Ts(t){return t.first_term_end?t.first_term_end:t.minimum_term&&t.start?z(st(t.start,t.minimum_term),-1):null}function H(t){return t.end?t.end:t.renewal==="none"?Ts(t):null}function Di(t,n){let e=H(t);return!!(n&&e&&n>e)}function Ai(t,n){let e=H(t);return!e||!n.valid_from?!1:(n.in_arrears?st(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}function Ft(t,n){if(!n)return null;let e=null;for(let r of t)r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e?e.rate:null}function me(t,n){let e=t.taxed!==!1;if(t.includes_tax&&t.gross!==void 0)return e?{net:n===null?null:Ii(t.gross,n),gross:t.gross}:{net:t.gross,gross:t.gross};let r=t.net??null;return r===null?{net:null,gross:null}:e?{net:r,gross:n===null?null:Ei(r,n,6)}:{net:r,gross:r}}function Pn(t){return t.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function Fn(t,n){let e=Pn(t);if(e.length===0)return null;let r=null;for(let i of e)t.contracts[i].start<=n&&(r=i);return r??e[0]}function Es(t,n){if(!t.start||t.start>n)return!1;let e=H(t);return!e||n<=e}function Lt(t,n){let e=null;return t.contracts.forEach((r,i)=>{Es(r,n)&&(e===null||r.start>t.contracts[e].start)&&(e=i)}),e}var Pi=["price_period","notice","bonus","advance","bill"],Ne={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function ct(t){return Pi.includes(t.kind)?`contract:${t.contract}/${t.kind}:${t.index}`:`${t.kind}:${t.index}`}function P(t){return JSON.parse(JSON.stringify(t))}function Ot(t){return Array.isArray(t)?`[${t.map(Ot).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[r])=>e<r?-1:e>r?1:0).map(([e,r])=>`${JSON.stringify(e)}:${Ot(r)}`).join(",")}}`:JSON.stringify(t)??"null"}function Fi(t,n){return t===null||n===null?!1:Ot(t)!==Ot(n)}function Li(t){return{...t,price_periods:t.price_periods??[],notices:t.notices??[],bonuses:t.bonuses??[],advances:t.advances??[],bills:t.bills??[]}}function Oi(t){let n=P(t);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(Li),n}function On(t,n){let e=Ne[n.kind];if(Pi.includes(n.kind)){let r=t.contracts[n.contract??-1];if(!r)throw new RangeError(`no contract ${n.contract}`);return r[e]}return t[e]}function he(t,n){try{return On(t,n)[n.index]}catch{return}}function Re(t,n,e){let r=P(t),i=On(r,n),o=n.kind==="contract"?Li(e):e,s=n.index;return s<0||s>=i.length?(i.push(P(o)),s=i.length-1):i[s]=P(o),{data:r,ref:{...n,index:s}}}function Bi(t,n){let e=he(t,n);if(!e)return{};if(n.kind==="contract"){let r=e;return{price_periods:r.price_periods.length,notices:r.notices.length,bonuses:r.bonuses.length,advances:r.advances.length,bills:(r.bills??[]).length}}if(n.kind==="price_period"){let r=e,i=t.contracts[n.contract??-1],o=r.period_id?i.notices.filter(s=>s.period_id===r.period_id).length:0;return{components:r.components.length,linked_notices:o}}return{}}function Ni(t,n){let e=P(t),r=On(e,n),[i]=r.splice(n.index,1);if(n.kind==="price_period"&&i){let o=i.period_id;if(o)for(let s of e.contracts[n.contract??-1].notices)s.period_id===o&&(s.period_id=null)}return e}var Is=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Ui(t){return!H(t)}function Ms(t,n){let e=n??H(t);if(!e)throw new Error("end_required");let r={supplier:t.supplier,start:z(e,1),renewal:t.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of Is){let o=t[i];o!=null&&(r[i]=P(o))}return r}function qi(t,n,e){let r=P(t),i=r.contracts[n];if(!i)throw new RangeError(`no contract ${n}`);if(!H(i)){if(!e)throw new Error("end_required");i.end=e}let o=Ms(i),s=Re(r,{kind:"contract",index:-1},o);return r=s.data,{data:r,ref:s.ref}}function Ds(t,n){return{valid_from:n,valid_to:null,components:t.components.map(r=>{let{gross:i,includes_tax:o,...s}=P(r);return r.includes_tax&&r.gross!==void 0?{...s,gross:r.gross,includes_tax:!0}:s})}}function Hi(t,n,e,r){let i=he(t,{kind:"price_period",contract:n,index:e});if(!i)throw new RangeError(`no price period ${e}`);return Re(t,{kind:"price_period",contract:n,index:-1},Ds(i,r))}function Bn(t,n,e){let r=me(t,e);return(n==="gross"?r.gross:r.net)??""}function Vi(t,n,e,r){let i=lt(e);if(i===null)return null;let{net:o,gross:s,includes_tax:a,...l}=t;return lt(Bn(t,n,r))===i?P(t):n==="gross"&&t.taxed!==!1?{...l,gross:i,includes_tax:!0}:{...l,net:i}}function Nn(t){let n=P(t);Ps(n);for(let e of n.contracts)for(let r of e.price_periods)r.components=r.components.map(i=>{let{gross:o,includes_tax:s,net:a,...l}=i;return s&&o!==void 0?{...l,gross:o,includes_tax:!0}:a===void 0?l:{...l,net:a}});return n}var As=["source_ref","lead_days"];function Ln(t){for(let n of As)delete t[n]}function Ps(t){[...t.tax_periods??[],...t.conversion_periods??[]].forEach(Ln);for(let n of t.contracts??[]){Ln(n);for(let e of[n.price_periods,n.notices,n.bonuses,n.advances,n.bills??[]])(e??[]).forEach(Ln)}}function Wi(t,n){let e=t.trim();return{value:e===""?null:e,problem:n!==void 0&&e.length>n?"text_too_long":null}}function Bt(t){let n=t.trim();return n===""?{value:null,problem:null}:{value:n,problem:Fe(n)?null:"invalid_value"}}function Un(t,n=0,e=Number.MAX_SAFE_INTEGER){let r=t.trim();if(r==="")return{value:null,problem:null};if(!/^\d+$/.test(r))return{value:null,problem:"invalid_value"};let i=Number(r);return{value:i,problem:i<n||i>e?"invalid_value":null}}function oe(t,n){return t==null?"":String(t).replace(".",n)}function Ue(t,n="any"){if(t.trim()==="")return{value:null,problem:null};let e=lt(t.trim());if(e===null)return{value:null,problem:"invalid_value"};if(Ti(e)>6)return{value:e,problem:"too_many_decimals"};let r=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return n==="min0"&&r&&!i||n==="positive"&&(r||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Nt={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100}],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0}],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",group:"term",type:"select",required:!0,options:Ar},{name:"minimum_term",group:"term",type:"integer",min:1,max:1200},{name:"first_term_end",group:"term",type:"date"},{name:"notice_period",group:"term",type:"duration"},{name:"renewal_notice",group:"term",type:"duration",visible:t=>t.renewal==="indefinite"},{name:"renewal_months",group:"term",type:"integer",min:1,max:1200,visible:t=>t.renewal==="fixed"},{name:"guarantee_type",group:"guarantee",type:"select",options:Fr,empty:!0},{name:"guarantee_until",group:"guarantee",type:"date"},{name:"special_preset",group:"guarantee",type:"select",options:Lr,empty:!0},{name:"special_window",group:"guarantee",type:"duration",visible:t=>t.special_preset==="window"},{name:"billing_first_end",group:"billing",type:"date"},{name:"billing_months",group:"billing",type:"integer",min:1,max:12},{name:"outcome",group:"outcome",type:"select",options:Or,empty:!0}],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"}],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:Br},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0}],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"}],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:Nr},{name:"in_arrears",type:"boolean"}],bill:[]};function Ki(t,n={}){let e=n.day??"";switch(t){case"tax_period":return{valid_from:e,rate:""};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:""};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[]};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null};case"bonus":return{label:"",amount:"",expected:e,received:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1};case"bill":return{period_end:"",total:""}}}function ji(t,n,e="."){let r={},i=n;for(let o of Nt[t]){let s=i[o.name];switch(o.type){case"boolean":r[o.name]=s===!0;break;case"tristate":r[o.name]=s===!0?"yes":s===!1?"no":"";break;case"decimal":r[o.name]=oe(s,e);break;case"duration":{let a=s;r[o.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"components":break;default:r[o.name]=s==null?"":String(s)}}return r}function Ls(t,n){return t.visible?t.visible(n):!0}function Gi(t,n,e){let r=P(n),i=[],o=(s,a)=>(a.problem&&i.push({field:s,code:a.problem}),a.value);for(let s of Nt[t]){if(s.type==="components")continue;if(!Ls(s,e)){r[s.name]=null;continue}let a=e[s.name];switch(s.type){case"text":r[s.name]=o(s.name,Wi(String(a??""),s.max));break;case"date":r[s.name]=o(s.name,Bt(String(a??"")));break;case"integer":r[s.name]=o(s.name,Un(String(a??""),s.min,s.max));break;case"decimal":r[s.name]=o(s.name,Ue(String(a??"")));break;case"select":{let l=String(a??""),d=s.options?.find(u=>String(u)===l);r[s.name]=l===""?null:d??l;break}case"boolean":r[s.name]=a===!0;break;case"tristate":r[s.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let l=a??{},d=o(s.name,Un(String(l.number??"")));if(d===null&&String(l.number??"").trim()===""){r[s.name]=null;break}let u=n[s.name];r[s.name]={...u??{},number:d??0,unit:l.unit||"months"};break}}s.required&&(r[s.name]===null||r[s.name]==="")&&(i.some(l=>l.field===s.name)||i.push({field:s.name,code:"required"}))}return{item:r,problems:i}}var Os=/^([^[\]]+)((?:\[\d+\])*)$/;function Hn(t){let n=[];for(let e of t.split(".")){if(e==="")continue;let r=Os.exec(e);if(!r){n.push({name:e});continue}let i=[...r[2].matchAll(/\[(\d+)\]/g)].map(o=>Number(o[1]));if(i.length===0)n.push({name:r[1]});else{n.push({name:r[1],index:i[0]});for(let o of i.slice(1))n.push({name:"",index:o})}}return n}var Ut=Object.fromEntries(Object.entries(Ne).map(([t,n])=>[n,t])),Bs=new Set(["net","gross","includes_tax"]);function Yi(t){if(t.length===0)return null;let[n,e]=t;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let r=Bs.has(e.name)?"amount":e.name;return`components[${n.index}].${r}`}return n.name}function qt(t){let n=Hn(t),[e,r]=n;if(!e||e.index===void 0||!(e.name in Ut))return{ref:null,field:e?e.name:null};let i=Ut[e.name];if(i==="contract"&&r&&r.index!==void 0&&r.name in Ut){let o=Ut[r.name];if(o!=="contract"&&o!=="tax_period"&&o!=="conversion_period")return{ref:{kind:o,contract:e.index,index:r.index},field:Yi(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Yi(n.slice(1))}:{ref:null,field:e.name}}function Ji(t){let n=new Map,e=[];for(let r of t){let{ref:i}=qt(r.path??"");if(i===null){e.push(r);continue}let o=ct(i),s=n.get(o)??[];s.push(r),n.set(o,s)}return{byItem:n,general:e}}function Xi(t){let n=new Map;for(let e of t){let{field:r}=qt(e.path??""),i=n.get(r)??[];i.push(e),n.set(r,i)}return n}function Ht(t,n,e=!1){let r=ct(n);if(t.byItem.has(r))return!0;if(!e||n.kind!=="contract")return!1;let i=`contract:${n.index}/`;for(let o of t.byItem.keys())if(o.startsWith(i))return!0;return!1}var Ns=12;function Zi(t,n,e){let r=Pn(t),i=st(e,Ns),o=r.map($=>{let C=t.contracts[$],F=H(C);return{index:$,start:C.start,end:F??Sn(i,C.start)??i,openEnded:!F,supplier:C.supplier??"",tariff:C.tariff??null,outcome:C.outcome??null,guarantee:C.guarantee_until??null}}),s=[];for(let $ of o)s.push($.start,$.end);let a=new Map;t.contracts.forEach(($,C)=>$.contract_key&&a.set($.contract_key,C));let l=new Map;t.contracts.forEach(($,C)=>$.contract_id&&l.set($.contract_id,C));let d=n.filter($=>!!$.date);for(let $ of d)s.push($.date);let u=ci(...s)??e,m=Sn(...s,z(u,30))??z(e,30),f=Math.max(1,Dt(u,m)+1),h=$=>Qi(Dt(u,$)/f*100),b=($,C)=>Qi((Dt($,C)+1)/f*100,.4),g=o.map($=>({index:$.index,start:$.start,end:$.end,openEnded:$.openEnded,left:h($.start),width:b($.start,$.end),supplier:$.supplier,tariff:$.tariff,outcome:$.outcome})),x=[];for(let $=1;$<o.length;$+=1){let C=o[$-1];if(C.openEnded)continue;let F=z(C.end,1),Zt=z(o[$].start,-1);F<=Zt&&x.push({first:F,last:Zt,left:h(F),width:b(F,Zt)})}let R=[];for(let $ of o)$.guarantee&&R.push({kind:"guarantee",date:$.guarantee,left:h($.guarantee),contract:$.index});for(let $ of d){let C=($.contract_id&&l.get($.contract_id))??($.contract_key&&a.get($.contract_key))??null;R.push({kind:$.kind,date:$.date,left:h($.date),contract:typeof C=="number"?C:null,key:$.key,state:$.state})}let Q=[],Ee=Number(u.slice(0,4))+1,w=Number(m.slice(0,4)),ae=Math.max(1,Math.ceil((w-Ee+1)/12));for(let $=Ee;$<=w;$+=ae)Q.push({label:String($),left:h(`${$}-01-01`)});return{from:u,to:m,bars:g,gaps:x,marks:R,ticks:Q,today:e>=u&&e<=m?h(e):null,todayDate:e}}function Qi(t,n=0){return Math.min(100,Math.max(n,Math.round(t*100)/100))}var Vt=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(r=>r!==n&&r!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var qe=class{constructor(n){this.timer=null;this.sequence=0;this.answered="";this.running=0;this.request=n.request,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500,this.keyOf=n.keyOf??null}get answeredKey(){return this.answered}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let r=await this.request(n);return e===this.sequence&&this.answer(n,r),r}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let r=await this.request(n);e===this.sequence&&this.answer(n,r)}catch(r){e===this.sequence&&this.onError(r)}finally{this.running-=1}}answer(n,e){this.keyOf&&(this.answered=this.keyOf(n)),this.onResult(e)}};var Us=3e4,qs=3e5,Wt=class{constructor(n){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenWs=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=n,n.addController(this),this.validator=new qe({request:e=>(this.validating=!0,this.changed(),Cr(this.host.ws,this.host.serviceId,Nn(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??Le()}hostConnected(){this.host.ws&&this.subscribe()}hostUpdate(){this.host.ws!==this.seenWs&&this.host.ws&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenWs=this.host.ws}hostDisconnected(){this.validator.cancel();let n=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,n&&Promise.resolve(n()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let n=this.host.serviceId,e=++this.loadSequence;this.loadedId=n,this.validator.cancel(),this.loadError=null,this.changed();try{let[r,i]=await Promise.all([kr(this.host.ws,n),_t(this.host.ws).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=r,this.balance=At(i?.services?.find(o=>o.service_id===n)?.balance),this.original=Oi(r.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new Vt(r.revision),this.changed(),!0)}catch(r){return e!==this.loadSequence||(this.loadError=r??new Error("unknown"),this.changed()),!1}}setDraft(n){this.draft=n,this.candidate=null,this.dirty=Fi(this.original,n),this.dirty?this.validator.schedule(n):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(n){this.candidate=n,this.validator.schedule(n)}dropCandidate(){let n=this.candidate!==null;this.candidate=null,!(!n||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let n=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),n===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),n===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let n=this.tracker;this.saving=!0,this.changed(),n.startSave();try{let e=await Sr(this.host.ws,this.host.serviceId,Nn(this.draft),n.revision);return e.saved?(n.saved(e.revision),{kind:"saved",stale:n.isStale}):(n.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return hn(e)==="stale"?(n.rejectedStale(),this.stale=!0,{kind:"stale"}):(n.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let n=await Tr(this.host.ws,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=n,this.subscribeFailures=0):Promise.resolve(n()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let n=Math.min(Us*2**this.subscribeFailures,qs);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.ws&&this.subscribe()},n)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let n=this.host.ws?.connection;!n||n===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),n.addEventListener?.("ready",this.onReady),this.readyConnection=n)}};function eo(t){return(t.advances??[]).length>0||!!t.billing_first_end}var Hs=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],Kt=wr("billing.error",Hs);function Vs(t,n){return`${t}.bill_check.${n.replace(/-/g,"")}`}function to(t){let n=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(t.key??"");return n?`${n[1]}-${n[2]}-${n[3]}`:Fe(t.effective)?t.effective:null}function no(t,n,e,r){let i=t.contracts[n];if(!i)return{periods:[],unmatched:[]};let o=i.bills??[],s=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(s.map(u=>u.end)),l=s.map(u=>{let m=i.contract_key?Vs(i.contract_key,u.end):null,f=m?r.find(b=>b.key===m):void 0,h=o.findIndex(b=>b.period_end===u.end);return{start:u.start,end:u.end,check:f?f.state??(f.completed?"completed":"open"):null,bill:h<0?null:h}}),d=o.map((u,m)=>({bill:u,i:m})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,m)=>u.bill.period_end<m.bill.period_end?1:u.bill.period_end>m.bill.period_end?-1:u.i-m.i).map(({i:u})=>u);return{periods:l,unmatched:d}}function ro(t,n){let e=t.contracts.findIndex(r=>n.contract_id&&r.contract_id===n.contract_id||n.contract_key&&r.contract_key===n.contract_key);return e<0?null:e}var Ws=["period_end","billed_from","billed_to","issued","new_advance_from"],io=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from"];function zn(t){return t.category==="gas"&&t.gasUnit==="m³"}function Kn(t,n="."){let e=t.balance===null||t.balance===void 0?"":String(t.balance),r=e.startsWith("-");return{period_end:t.period_end??"",billed_from:t.billed_from??"",billed_to:t.billed_to??"",issued:t.issued??"",consumption:oe(t.consumption,n),consumption_unit:t.consumption_unit==="kWh"?"kWh":"m3",total:oe(t.total,n),credits:oe(t.credits,n),advances:oe(t.advances,n),balance:oe(r?e.slice(1):e,n),direction:e===""?"":r?"back_payment":"refund",new_advance:oe(t.new_advance,n),new_advance_from:t.new_advance_from??""}}function fe(t,n,e,r){if(r==null&&!(e in n)){delete t[e];return}t[e]=r??null}function oo(t,n,e){let r=t,i=P(t),o=[],s=(g,x)=>{o.some(R=>R.field===g)||o.push({field:g,code:x})},a=(g,x)=>(x.problem&&s(g,x.problem),x.value);for(let g of Ws){let x=a(g,Bt(n[g]));g==="period_end"?i[g]=x??"":fe(i,r,g,x)}n.period_end.trim()===""&&s("period_end","required");let l=(g,x,R)=>a(g,Ue(x,R)),u=Y(e.category)?l("consumption",n.consumption,"min0"):null;fe(i,r,"consumption",He(r.consumption,u)),zn(e)&&u!==null?fe(i,r,"consumption_unit",n.consumption_unit==="kWh"?"kWh":r.consumption_unit?"m3":null):fe(i,r,"consumption_unit",null);let m=l("total",n.total,"min0");i.total=He(r.total,m)??"",n.total.trim()===""&&s("total","required"),fe(i,r,"credits",He(r.credits,l("credits",n.credits,"min0"))),fe(i,r,"advances",He(r.advances,l("advances",n.advances,"min0")));let f=l("balance",n.balance,"min0");f!==null&&n.direction===""&&s("balance","direction_required");let h=f!==null&&/^0*(\.0*)?$/.test(f),b=f===null?null:n.direction==="back_payment"&&!h?`-${f}`:f;return fe(i,r,"balance",He(r.balance,b)),fe(i,r,"new_advance",He(r.new_advance,l("new_advance",n.new_advance,"positive"))),{bill:i,problems:o}}function He(t,n){return n===null||typeof t!="string"&&typeof t!="number"?n:Mi(String(t),n)===0?String(t):n}function so(t){return t===null?null:t==="consumption_unit"?"consumption":io.includes(t)&&t!=="bill_id"?t:null}function ao(t){let n=new Map;for(let e of t){let r=Hn(e.path??""),i=r[0]?.name==="bill"?r.slice(1):r,o=so(i[0]?.name??null),s=n.get(o)??[];s.push(e),n.set(o,s)}return n}function lo(t){let n=new Map;for(let[e,r]of t){let i=so(e);n.set(i,[...n.get(i)??[],...r])}return n}function jn(t){let n={},e=t;for(let r of io){let i=e[r];i!=null&&i!==""&&(n[r]=i)}return n}function co(t,n,e,r){let i=jn(t),o=JSON.stringify(i),s=!!e&&n.length===0&&o!==r;return{key:o,request:s?i:null}}function zt(t){let n=U(t);if(!n)return null;let e=y(n.amount);return e===null?null:{amount:e,percent:y(n.percent)}}function jt(t){let n=U(t)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=U(n.period),r=U(n.range),i=U(n.own)??{},o=U(n.bill)??{},s=U(n.deviation)??{},a=D(o.consumption_unit);return{valid:!0,today:D(n.today),currency:D(n.currency)??void 0,unit:D(n.unit),period:e?{start:D(e.start),end:D(e.end),matched:e.matched!==!1}:null,range:r&&(D(r.first)||D(r.last))?{first:D(r.first),last:D(r.last),billedDates:r.billed_dates===!0}:null,own:{consumption:y(i.consumption),consumptionKwh:y(i.consumption_kwh),costs:y(i.costs),costsAtBilled:y(i.costs_at_billed_consumption),scale:y(i.scale),scaleRefused:i.scale_refused===!0,advances:y(i.advances),instalments:y(i.instalments),credits:y(i.credits),balance:y(i.balance),balanceAtBilled:y(i.balance_at_billed_consumption),days:y(i.days),daysWithoutPrice:y(i.days_without_price)??0,daysWithoutMeter:y(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:y(o.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:y(o.consumption_in_unit),total:y(o.total),credits:y(o.credits),advances:y(o.advances),balance:y(o.balance),balanceDerived:o.balance_derived===!0},deviation:{consumption:zt(s.consumption),total:zt(s.total),advances:zt(s.advances),balance:zt(s.balance),consumptionEffect:y(s.consumption_effect),priceEffect:y(s.price_effect)}}}function uo(t,n){let e=[];return(Y(n)||t.bill.consumption!==null||t.own.consumption!==null)&&e.push({key:"consumption",bill:t.bill.consumptionInUnit??(t.bill.consumptionUnit?null:t.bill.consumption),own:t.own.consumption,deviation:t.deviation.consumption,quantity:!0}),e.push({key:"total",bill:t.bill.total,own:t.own.costs,deviation:t.deviation.total,quantity:!1}),t.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:t.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:t.bill.credits,own:t.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:t.bill.advances,own:t.own.advances,deviation:t.deviation.advances,quantity:!1}),e.push({key:"balance",bill:t.bill.balance,own:t.own.balanceAtBilled??t.own.balance,deviation:t.deviation.balance,quantity:!1}),e}function po(t){let n=[];return(t.period===null||!t.period.matched)&&n.push({key:"unmatched"}),t.range===null&&n.push({key:"no_range"}),t.own.daysWithoutPrice>0&&n.push({key:t.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:t.own.daysWithoutPrice}}),t.own.daysWithoutMeter>0&&n.push({key:t.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:t.own.daysWithoutMeter}}),!t.own.complete&&t.own.daysWithoutPrice===0&&t.own.daysWithoutMeter===0&&t.range!==null&&n.push({key:"incomplete"}),t.bill.balanceDerived&&n.push({key:"balance_derived"}),t.own.scaleRefused&&n.push({key:"scale_refused"}),n}function zs(t,n){let e=t==null?null:q(String(t)),r=n==null?null:q(String(n));return e!==null&&r!==null&&pe(e)===pe(r)}function Ks(t,n){let e=null;for(let r of t.advances??[])r.valid_from&&r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function js(t,n){if(!n?.valid_from||!Fe(n.valid_from))return t;let e=Number(n.valid_from.slice(8,10)),[r,i]=t.split("-").map(Number),o=new Date(Date.UTC(r,i,0)).getUTCDate();return`${t.slice(0,8)}${String(Math.min(e,o)).padStart(2,"0")}`}function Gt(t,n,e){let r=e.new_advance,i=e.new_advance_from;if(!r||!i||!Fe(i))return{state:"none",contract:null,advance:null};let o=Lt(t,i);if(o===null)return{state:"no_contract",contract:null,advance:null};let s=t.contracts[n],a=s?Ks(s,e.period_end):null,l={valid_from:js(i,a),amount:String(r),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1},d=i.slice(0,7);return{state:(t.contracts[o].advances??[]).some(m=>m.valid_from?.slice(0,7)===d&&zs(m.amount,r))?"taken":"ready",contract:o,advance:l}}function mo(t,n,e,r){if(!t)return null;if(!t.range)return n("billing.compare.no_own");let i=(l,d)=>l.percent===null?d:`${d} (${de(l.percent,e)})`,o=[],s=t.deviation.balance;s&&s.amount!==null&&o.push(n("billing.compare.line_balance",{amount:i(s,Pe(s.amount,t.currency??r,e))}));let a=t.deviation.consumption;if(a&&a.amount!==null){let l=a.amount,d=ne(Math.abs(l),t.unit,e),u=Math.abs(l)<1e-9?d:`${l>0?"+":"−"}${d}`;o.push(n("billing.compare.line_consumption",{amount:i(a,u)}))}return o.length?o.join(" · "):n("billing.compare.line_none")}function ho(t){return t.contractSaved?t.pending?"comparing":t.shown&&!t.current?"outdated":!t.shown&&!t.failed?"waiting":null:"contract_unsaved"}function fo(t,n,e){let r=(t.contracts[n]?.bills??[])[e];if(!r)return null;let i=Gt(t,n,r);if(i.state!=="ready"||i.contract===null||!i.advance)return null;let{data:o,ref:s}=Re(t,{kind:"advance",contract:i.contract,index:-1},i.advance);return{data:o,ref:s,contract:i.contract}}function go(t,n,e){let r=t.contracts[n];return!!(r?.contract_id&&(r.bills??[])[e])}async function bo(t,n,e,r,i){let o=e.contracts[r],s=(o.bills??[])[i];try{let a=jt(await kt(t,n,o.contract_id,jn(s)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function vo(t,n){let e=t.t,r=t.draft,i=r.contracts[n.ref.contract??-1];return c`<household-contracts-bill-form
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
    .unit=${Ur(r.category,n.gasUnit)}
    .today=${t.today}
    .heading=${n.heading}
    .submitLabel=${e("action.apply")}
    @hc-form-input=${n.onInput}
    @hc-form-submit=${n.onSubmit}
    @hc-form-cancel=${n.onClose}
  ></household-contracts-bill-form>`}function yo(t,n,e,r,i){let o=t.t,s={kind:"bill",contract:n,index:e},a=()=>r.error?c`<p class="error-text" role="alert">${L(r.error,o,Kt)}</p>`:r.findings?c`<p class="error-text" role="alert">${o("billing.compare.invalid")}</p>
        <ul>${r.findings.map(l=>c`<li>${l.message||l.code}</li>`)}</ul>`:r.result?c`<household-contracts-bill-comparison
      .view=${r.result}
      .category=${t.draft.category}
      .t=${o}
      .locale=${t.locale}
      .currency=${t.currency}
    ></household-contracts-bill-comparison>`:c`<p class="muted" role="status">${o("billing.status.comparing")}</p>`;return c`<household-contracts-dialog open wide .heading=${o("billing.compare.heading",{bill:t.describe(s)})} .t=${o} @hc-dialog-cancel=${i}>
    ${a()}
    <button slot="footer" class="primary" @click=${i}>${o("billing.action.close")}</button>
  </household-contracts-dialog>`}var ut=8,Gs=0,Gn=class extends k{constructor(){super();this.uid=`m${Gs+=1}`;this.focusOnOpen="first";this.onOutside=e=>{e.composedPath().includes(this)||this.close(!1)};this.onViewport=()=>this.close(!1);this.items=[],this.label="",this.open=!1}static{this.properties={items:{attribute:!1},label:{type:String},open:{state:!0}}}static{this.styles=[E,_`
      :host {
        display: inline-block;
      }
      .popup {
        position: fixed;
        inset: auto;
        margin: 0;
        z-index: 8;
        display: grid;
        min-width: 200px;
        max-width: min(320px, calc(100vw - ${2*ut}px));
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
        class="icon trigger"
        aria-label=${this.label}
        aria-haspopup="menu"
        aria-expanded=${this.open?"true":"false"}
        aria-controls="${this.uid}-menu"
        @click=${this.toggle}
        @keydown=${this.onTriggerKey}
      >${M(fi)}</button>
      <div
        id="${this.uid}-menu"
        class="popup"
        role="menu"
        aria-label=${this.label}
        popover=${e?"manual":p}
        ?hidden=${!this.open}
        @keydown=${this.onMenuKey}
      >
        ${this.items.map((r,i)=>{let o=r.disabled&&r.reason?`${this.uid}-r${i}`:null;return c`<button
            type="button"
            role="menuitem"
            class=${r.danger?"danger":""}
            tabindex="-1"
            aria-disabled=${r.disabled?"true":"false"}
            aria-describedby=${o??p}
            @click=${()=>this.choose(r)}
          >
            <span class="item-label">${r.label}</span>
            ${o?c`<span class="reason" id=${o}>${r.reason}</span>`:p}
          </button>`})}
      </div>`}updated(e){if(!e.has("open"))return;let r=this.popup();if(r)if(this.open){r.showPopover&&!r.matches(":popover-open")&&r.showPopover(),this.place(r);let i=this.menuItems();(this.focusOnOpen==="last"?i[i.length-1]:i[0])?.focus(),window.addEventListener("pointerdown",this.onOutside,!0),window.addEventListener("resize",this.onViewport),window.addEventListener("scroll",this.onViewport,!0)}else r.hidePopover&&r.matches(":popover-open")&&r.hidePopover(),this.unlisten()}disconnectedCallback(){this.unlisten(),super.disconnectedCallback()}unlisten(){window.removeEventListener("pointerdown",this.onOutside,!0),window.removeEventListener("resize",this.onViewport),window.removeEventListener("scroll",this.onViewport,!0)}popup(){return this.renderRoot.querySelector(".popup")}trigger(){return this.renderRoot.querySelector(".trigger")}menuItems(){return[...this.renderRoot.querySelectorAll('[role="menuitem"]')]}place(e){let r=this.trigger()?.getBoundingClientRect();if(!r)return;let i=e.offsetWidth,o=e.offsetHeight,s=Math.max(ut,Math.min(r.right-i,window.innerWidth-i-ut)),a=r.bottom+4,l=a+o>window.innerHeight-ut?Math.max(ut,r.top-o-4):a;e.style.left=`${Math.round(s)}px`,e.style.top=`${Math.round(l)}px`}toggle(){this.open?this.close(!0):this.show("first")}show(e){this.focusOnOpen=e,this.open=!0}close(e){this.open&&(this.open=!1,e&&this.trigger()?.focus())}choose(e){e.disabled||(this.close(!0),e.run())}onTriggerKey(e){(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.show(e.key==="ArrowUp"?"last":"first"))}onMenuKey(e){let r=this.menuItems(),i=r.indexOf(this.renderRoot.querySelector('[role="menuitem"]:focus')),o=-1;switch(e.key){case"ArrowDown":o=(i+1)%r.length;break;case"ArrowUp":o=(i-1+r.length)%r.length;break;case"Home":o=0;break;case"End":o=r.length-1;break;case"Escape":e.preventDefault(),e.stopPropagation(),this.close(!0);return;case"Tab":this.close(!1);return;default:return}e.preventDefault(),r[o]?.focus()}};T("household-contracts-menu",Gn);function J(t,n,e=[]){let r=t.t;return[{label:r("action.edit"),run:()=>t.open(n)},...e,{label:r("action.delete"),run:()=>t.ask({type:"delete",ref:n}),danger:!0}]}function K(t,n){return`${t.t("common.actions")}: ${t.describe(n)}`}function Yt(t,n){return t.length?c`<household-contracts-menu .items=${t} label=${n}></household-contracts-menu>`:p}function j(t,n,e){return t.narrow?Js(e):Ys(t,n,e)}function Ys(t,n,e){return c`<div class="table-wrap"><table>
    <thead><tr>
      ${n.map(r=>c`<th class=${r.num?"num":""}>${r.hidden?c`<span class="visually-hidden">${r.label}</span>`:r.label}</th>`)}
      <th><span class="visually-hidden">${t.t("common.actions")}</span></th>
    </tr></thead>
    <tbody>
      ${e.map(r=>c`<tr class=${r.cls}>
        ${r.cells.map((i,o)=>{let a=o===r.cells.length-1&&r.span?r.span:1;return c`<td class=${n[o]?.num?"num":""} colspan=${a>1?a:p}>${i}</td>`})}
        <td class="actions-cell">${Yt(r.actions,r.actionsLabel)}</td>
      </tr>`)}
    </tbody>
  </table></div>`}function Js(t){return c`<ul class="cards">
    ${t.map(n=>{let e=c`<span class="card-primary">${n.primary}</span>
        ${n.secondary?c`<span class="card-secondary">${n.secondary}</span>`:p}`;return c`<li class="list-card ${n.cls}">
        ${n.open?c`<button type="button" class="card-main" @click=${n.open}>${e}</button>`:c`<div class="card-main">${e}</div>`}
        ${Yt(n.actions,n.actionsLabel)}
      </li>`})}
  </ul>`}function Ve(t){return we(t.supplier,t.tariff)}function Jt(t){return t.state?t.state:t.completed?"completed":"open"}function I(t,n){return c`<div><dt>${t}</dt><dd>${n}</dd></div>`}function ge(t,n){return t.map((e,r)=>({key:n(e)??"",index:r})).sort((e,r)=>e.key<r.key?-1:e.key>r.key?1:e.index-r.index).map(e=>e.index)}function X(t,n,e=!1){return[Ht(n,t)?"has-findings":"",e?"inactive":""].join(" ").trim()}function G(t,n,e,r,i){return c`<div class="section-head">
    <h3 id=${n}>${e}</h3>
    ${r?c`<button class="small" @click=${r}>${i??t.t("action.add")}</button>`:p}
  </div>`}function $o(t,n,e,r){let i=t.t,o=t.draft?Lt(t.draft,t.today)===e:!1;return c`<div class="section" role="region" aria-labelledby="bi-h">
    ${G(t,"bi-h",i("section.billing"))}
    <dl class="terms">
      ${I(i("field.billing_first_end"),n.billing_first_end?v(n.billing_first_end,t.locale):i("billing.from_start"))}
      ${I(i("field.billing_months"),String(n.billing_months??12))}
      ${I(i("billing.last_day"),H(n)?v(H(n),t.locale):i("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${()=>t.open({kind:"contract",index:e},!1,void 0,["billing"])}>${i("action.edit_billing")}</button></div>
    ${o&&t.balance?Xs(t,t.balance):p}
    ${Qs(t,n,e,r)}
  </div>`}function Xs(t,n){let e=t.t,r=t.locale,i=t.currency,o=t.draft?.category??"other",s=a=>In(a,o,e,i,r);return c`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${e("billing.balance.title")}</h4>
      ${n.warning?c`<span class="badge warning">${e(`billing.warning.${n.warning}`)}</span>`:p}
    </div>
    <dl class="terms">
      ${I(e("billing.balance.expected"),s(n.balance))}
      ${I(e("billing.balance.range"),n.low!==null&&n.high!==null?e("billing.balance.between",{low:s(n.low),high:s(n.high)}):e("billing.balance.no_range"))}
      ${I(e("billing.balance.period"),`${v(n.periodStart,r)} – ${v(n.periodEnd,r)}`)}
      ${I(e("billing.balance.advances"),S(n.advances,i,r))}
      ${I(e("billing.balance.threshold"),n.threshold===null?e("billing.balance.warning_off"):S(n.threshold,i,r))}
      ${I(e("billing.balance.drift"),n.drift===null?e("billing.balance.no_drift"):de(n.drift,r)||"0 %")}
      ${I(e("billing.balance.projection"),`${e(`billing.projection.${n.projection??"unavailable"}`)}${n.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`)}
    </dl>
    <p class="muted fine-print">${e("billing.balance.note")}</p>
  </div>`}function Qs(t,n,e,r){let i=t.t,o=t.draft,s=n.bills??[];if(!eo(n)&&s.length===0)return p;let a=no(o,e,t.result?.billing_periods??[],t.result?.deadlines??[]),l=t.locale,d=t.currency,u=(h="")=>t.open({kind:"bill",contract:e,index:-1},!0,{period_end:h,total:""}),m=(h,b,g,x)=>{let R=s[h],Q={kind:"bill",contract:e,index:h},Ee=!(R.balance===null||R.balance===void 0||R.balance===""),w=In(R.balance,o.category,i,d,l,6),ae=S(R.total,d,l,6),{items:$,badge:C}=Zs(t,e,h),F=x?c`<span class="badge warning">${i("billing.bills.unmatched")}</span>`:p;return{key:`b${h}`,cls:X(Q,r),cells:[c`${b} ${F}`,c`${g} ${C}`,ae,w],primary:`${b} · ${ae}`,secondary:c`${g}${Ee?` · ${i("billing.bills.balance")} ${w}`:""} ${F} ${C}`,open:()=>t.open(Q),actions:$,actionsLabel:K(t,Q)}},f=[...a.periods.map(h=>{let b=`${v(h.start,l)} – ${v(h.end,l)}`,g=h.check?i(`deadline_state.${h.check}`):"–";if(h.bill!==null)return m(h.bill,b,g,!1);let x=c`<span class="muted">${i("billing.bills.no_bill")}</span>`;return{key:`p${h.end}`,cls:"",cells:[b,g,x],span:2,primary:b,secondary:c`${g} · ${x}`,actions:[{label:i("billing.action.record"),run:()=>u(h.end)}],actionsLabel:`${i("common.actions")}: ${b}`}}),...a.unmatched.map(h=>m(h,i("billing.bills.ending",{date:v(s[h].period_end,l)}),"–",!0))];return c`<div class="subsection" role="group" aria-labelledby="bills-h">
    <div class="section-head">
      <h4 id="bills-h">${i("billing.bills.title")}</h4>
      <button class="small" @click=${()=>u()}>${i("billing.action.record")}</button>
    </div>
    ${f.length===0?c`<p class="muted flush">${i("billing.bills.none")}</p>`:j(t,[{label:i("billing.bills.period")},{label:i("billing.bills.check")},{label:i("billing.bills.total"),num:!0},{label:i("billing.bills.balance"),num:!0}],f)}
    ${a.unmatched.length?c`<p class="muted fine-print">${i("billing.bills.unmatched_hint")}</p>`:p}
  </div>`}function Zs(t,n,e){let r=t.t,i=t.draft,o=i.contracts[n],s=(o.bills??[])[e],a={kind:"bill",contract:n,index:e},l=Gt(i,n,s),d=[{label:r("billing.action.compare"),run:()=>t.compare(n,e),disabled:!o.contract_id,reason:o.contract_id?void 0:r("billing.status.contract_unsaved")}];l.state!=="none"&&d.push({label:r("billing.action.take"),run:()=>t.takeAdvance(n,e),disabled:l.state!=="ready",reason:l.state==="no_contract"?r("billing.take.no_contract"):l.state==="taken"?r("billing.take.taken"):void 0});let u=l.state==="taken"?c`<span class="badge success">${r("billing.take.taken")}</span>`:l.state==="no_contract"?c`<span class="badge">${r("billing.take.no_contract_short")}</span>`:p;return{items:J(t,a,d),badge:u}}function xo(t,n){if(n.kind!=="bill_check"||Jt(n)!=="open"||!t.draft)return[];let e=ro(t.draft,n),r=to(n);return e===null||!r||(t.draft.contracts[e].bills??[]).some(i=>i.period_end===r)?[]:[{label:t.t("billing.action.record"),run:()=>{t.select(e),t.open({kind:"bill",contract:e,index:-1},!0,{period_end:r,total:""})}}]}function _o(t,n,e,r){let i=t.t,o={kind:"contract",index:e},s=t.locale,a=d=>d?`${d.number} ${i(d.number===1?`unit_one.${d.unit}`:`unit.${d.unit}`)}`:"–",l=n.first_term_end?v(n.first_term_end,s):n.minimum_term?n.minimum_term===1?i("contract.month_one"):i("contract.months",{count:n.minimum_term}):"–";return c`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${Ve(n)}</h2>
        <span class="muted">${n.contract_key??i("contract.new_key")}</span>
        ${Ht(r,o)?c` <span class="badge error">${i("findings.badge")}</span>`:p}
        ${n.outcome?c` <span class="badge">${i(`outcome.${n.outcome}`)}</span>`:p}
      </div>
      <div class="actions">
        <button @click=${()=>t.open(o)}>${i("action.edit_contract")}</button>
        ${Yt([{label:i("action.follow_up"),run:()=>t.followUp(e)},{label:i("action.delete_contract"),run:()=>t.ask({type:"delete",ref:o}),danger:!0}],K(t,o))}
      </div>
    </div>
    <dl class="terms">
      ${I(i("field.start"),v(n.start,s))}
      ${I(i("field.end"),n.end?v(n.end,s):i("contract.open_ended"))}
      ${I(i("field.renewal"),i(`option.renewal.${n.renewal}`))}
      ${I(i("contract.term"),l)}
      ${I(i("field.notice_period"),a(n.notice_period))}
      ${n.renewal==="indefinite"?I(i("field.renewal_notice"),a(n.renewal_notice)):p}
      ${n.renewal==="fixed"?I(i("field.renewal_months"),String(n.renewal_months??"–")):p}
      ${I(i("contract.guarantee"),n.guarantee_until?`${n.guarantee_type?i(`option.guarantee_type.${n.guarantee_type}`)+", ":""}${i("common.until_date",{date:v(n.guarantee_until,s)})}`:"–")}
      ${I(i("field.special_preset"),n.special_preset?i(`option.special_preset.${n.special_preset}`):i("option.category_default"))}
    </dl>
    ${ea(t,n,e,r)} ${ta(t,n,e,r)}
    ${na(t,n,e,r)} ${ra(t,n,e,r)}
    ${$o(t,n,e,r)}
  </section>`}function ea(t,n,e,r){let i=t.t,o=t.draft?.tax_periods??[],s=t.locale,a=ge(n.price_periods,l=>l.valid_from).map(l=>{let d=n.price_periods[l],u={kind:"price_period",contract:e,index:l},m=Di(n,d.valid_from),f=Ft(o,d.valid_from),h=m?c`<span class="badge">${i("common.inactive")}</span>`:p,b=d.components.map(x=>{let R=me(x,f);return{label:`${x.kind==="other_fixed"&&x.label?x.label:i(`option.component_kind.${x.kind}`)}, ${i(`option.basis.${x.basis}`)}`,gross:R.gross===null?"–":V(R.gross,s),net:R.net===null?"–":V(Se(R.net),s),untaxed:x.taxed===!1}}),g=`${v(d.valid_from,s)} – ${d.valid_to?v(d.valid_to,s):"…"}`;return{key:String(l),cls:X(u,r,m),cells:[c`${v(d.valid_from,s)} ${h}`,d.valid_to?v(d.valid_to,s):"–",c`<ul class="components">
          ${b.map(x=>c`<li>${x.label}: ${i("price.gross")} ${x.gross} / ${i("price.net")} ${x.net}
            ${x.untaxed?c`<span class="badge">${i("price.untaxed")}</span>`:p}</li>`)}
        </ul>`],primary:g,secondary:c`${b.map((x,R)=>c`${R?c`<br />`:p}${x.label}: ${x.gross} ${i("price.gross_short")}${x.untaxed?` (${i("price.untaxed")})`:""}`)}
        ${m?c`<br />${h}`:p}`,open:()=>t.open(u),actions:J(t,u,[{label:i("action.copy"),run:()=>t.ask({type:"copy_period",ref:u})}]),actionsLabel:K(t,u)}});return c`<div class="section" role="region" aria-labelledby="pp-h">
    ${G(t,"pp-h",i("section.price_periods"),()=>t.open({kind:"price_period",contract:e,index:-1},!0),i("action.add_price_period"))}
    ${a.length===0?c`<p class="muted">${i("common.none")}</p>`:j(t,[{label:i("field.valid_from")},{label:i("field.valid_to")},{label:i("field.components")}],a)}
  </div>`}function ta(t,n,e,r){let i=t.t,o=t.locale,s=ge(n.notices,a=>a.effective).map(a=>{let l=n.notices[a],d={kind:"notice",contract:e,index:a},u=l.special_cancellation===!0?i("option.yes"):l.special_cancellation===!1?i("option.no"):i("option.default");return{key:String(a),cls:X(d,r),cells:[v(l.received,o),v(l.effective,o),i(`option.kind.${l.kind}`),u],primary:`${i("field.effective")} ${v(l.effective,o)}`,secondary:`${i("field.received")} ${v(l.received,o)} · ${i(`option.kind.${l.kind}`)} · ${i("field.special_cancellation")}: ${u}`,open:()=>t.open(d),actions:J(t,d),actionsLabel:K(t,d)}});return c`<div class="section" role="region" aria-labelledby="no-h">
    ${G(t,"no-h",i("section.notices"),()=>t.open({kind:"notice",contract:e,index:-1},!0),i("action.add_notice"))}
    ${s.length===0?c`<p class="muted">${i("common.none")}</p>`:j(t,[{label:i("field.received")},{label:i("field.effective")},{label:i("field.kind")},{label:i("field.special_cancellation")}],s)}
  </div>`}function na(t,n,e,r){let i=t.t,o=t.currency,s=t.locale,a=ge(n.bonuses,l=>l.expected).map(l=>{let d=n.bonuses[l],u={kind:"bonus",contract:e,index:l},m=S(d.amount,o,s,6),f=d.received?v(d.received,s):c`<span class="badge warning">${i("bonus.pending")}</span>`;return{key:String(l),cls:X(u,r),cells:[d.label,m,v(d.expected,s),f],primary:`${d.label} · ${m}`,secondary:d.received?`${i("field.expected")} ${v(d.expected,s)} · ${i("field.received")} ${v(d.received,s)}`:c`${i("field.expected")} ${v(d.expected,s)} ${f}`,open:()=>t.open(u),actions:J(t,u),actionsLabel:K(t,u)}});return c`<div class="section" role="region" aria-labelledby="bo-h">
    ${G(t,"bo-h",i("section.bonuses"),()=>t.open({kind:"bonus",contract:e,index:-1},!0),i("action.add_bonus"))}
    ${a.length===0?c`<p class="muted">${i("common.none")}</p>`:j(t,[{label:i("field.label")},{label:i("field.amount"),num:!0},{label:i("field.expected")},{label:i("field.received")}],a)}
  </div>`}function ra(t,n,e,r){let i=t.t,o=t.currency,s=t.locale,a=ge(n.advances,l=>l.valid_from).map(l=>{let d=n.advances[l],u={kind:"advance",contract:e,index:l},m=Ai(n,d),f=S(d.amount,o,s,6),h=i(`option.interval_months.${d.interval_months??1}`),b=c`${d.in_arrears?c`<span class="badge">${i("advance.in_arrears")}</span>`:p}
      ${m?c`<span class="badge">${i("common.inactive")}</span>`:p}`;return{key:String(l),cls:X(u,r,m),cells:[v(d.valid_from,s),f,h,b],primary:`${i("common.from_date",{date:v(d.valid_from,s)})} · ${f}`,secondary:c`${h} ${b}`,open:()=>t.open(u),actions:J(t,u),actionsLabel:K(t,u)}});return c`<div class="section" role="region" aria-labelledby="ad-h">
    ${G(t,"ad-h",i("section.advances"),()=>t.open({kind:"advance",contract:e,index:-1},!0),i("action.add_advance"))}
    ${a.length===0?c`<p class="muted">${i("common.none")}</p>`:j(t,[{label:i("field.first_instalment")},{label:i("field.amount"),num:!0},{label:i("field.interval_months")},{label:i("common.state"),hidden:!0}],a)}
  </div>`}function wo(t,n,e,r){if(n)return c`<p class="error-text" role="alert">${L(n,e)}</p>`;if(!t)return c`<p class="muted" role="status">${e("status.checking")}</p>`;let i=t.findings??[],o=t.changes??[],s=t.deadlines??{},a=t.gaps??[],l=(d,u)=>u&&u.length?c`<h3>${d}</h3><ul>${u.map(m=>c`<li>${v(m.date,r)}: ${m.title??e(`deadline_kind.${m.kind}`)}</li>`)}</ul>`:p;return c`
      ${i.length?c`<p class="error-text" role="alert">${e("preview.invalid",{count:i.length})}</p>
            <ul>${i.map(d=>c`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <h3>${e("preview.changes")}</h3>
      ${o.length?c`<ul>${o.map(d=>c`<li>${e(`change.${d.change}`)}: ${e(`kind.${d.type}`)}
              ${d.type==="contract"?d.id:d.contract_key?`(${d.contract_key})`:d.type==="tax_period"||d.type==="conversion_period"?v(d.id,r):""}</li>`)}</ul>`:c`<p class="muted">${e("preview.no_changes")}</p>`}
      ${l(e("preview.deadlines_added"),s.added)}
      ${l(e("preview.deadlines_changed"),s.changed)}
      ${l(e("preview.deadlines_removed"),s.removed)}
      ${a.length?c`<h3>${e("preview.gaps")}</h3><ul>${a.map(d=>c`<li>${e(`gap.${d.kind}`)}: ${v(d.first,r)} – ${d.last?v(d.last,r):e("contract.open_ended")}</li>`)}</ul>`:p}
    `}function se(t,n,e){return n.length===0&&e.length===0?p:c`<ul class="messages" id=${t??p} role="alert">
    ${n.map(r=>c`<li>${r}</li>`)} ${e.map(r=>c`<li>${r.message||r.code}</li>`)}
  </ul>`}function We(t){return t.own.length>0||t.found.length>0}function pt(t){let n=[We(t)?`${t.id}-msg`:"",t.help?`${t.id}-help`:""].filter(Boolean);return n.length?n.join(" "):p}function mt(t){return t.help?t.helpVisible?c`<span class="hint" id="${t.id}-help">${t.help}</span>`:c`<span class="hint" id="${t.id}-help" hidden>${t.help}</span>`:p}function ia(t){let n=t.currentTarget,r=n.getRootNode().getElementById(n.getAttribute("aria-controls")??"");if(!r)return;let i=r.hidden;r.hidden=!i,n.setAttribute("aria-expanded",i?"true":"false")}function ze(t){return!t.help||t.helpVisible?p:c`<button
    type="button"
    class="icon info"
    aria-label=${t.helpLabel??"?"}
    aria-expanded="false"
    aria-controls="${t.id}-help"
    @click=${ia}
  >${M(gi)}</button>`}function ko(t){return c`<div class="label-row">
    <label for=${t.id}>${t.label}${t.required?" *":""}</label>${ze(t)}
  </div>`}function Xt(t){let n=We(t),e=t.type==="integer"&&t.numberInput!==!1;return c`<div class="field">
    ${ko(t)}
    <input
      id=${t.id}
      type=${t.type==="date"?"date":e?"number":"text"}
      min=${t.min??p}
      max=${t.max??p}
      step=${e?"1":p}
      maxlength=${t.maxlength??p}
      inputmode=${t.type==="decimal"?"decimal":t.type==="integer"?"numeric":p}
      ?required=${t.required}
      aria-required=${t.required?"true":"false"}
      aria-invalid=${n?"true":"false"}
      aria-describedby=${pt(t)}
      .value=${t.value}
      @input=${r=>t.onInput(r.target.value)}
    />
    ${mt(t)} ${se(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Co(t){return c`<div class="field">
    ${ko(t)}
    <select
      id=${t.id}
      aria-invalid=${We(t)?"true":"false"}
      aria-describedby=${pt(t)}
      @change=${n=>t.onChange(n.target.value)}
    >
      ${t.options.map(([n,e])=>c`<option value=${n} ?selected=${t.value===n}>${e}</option>`)}
    </select>
    ${mt(t)} ${se(`${t.id}-msg`,t.own,t.found)}
  </div>`}function So(t){let n=We(t),e={number:t.number,unit:t.unit};return c`<fieldset aria-describedby=${pt(t)}>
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
    ${mt(t)} ${se(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function Ro(t){return c`<div class="field">
    <div class="label-row"><label class="check"
      ><input
        type="checkbox"
        id=${t.id}
        .checked=${t.checked}
        aria-invalid=${We(t)?"true":"false"}
        aria-describedby=${pt(t)}
        @change=${n=>t.onChange(n.target.checked)}
      />${t.label}</label
    >${ze(t)}</div>
    ${mt(t)} ${se(`${t.id}-msg`,t.own,t.found)}
  </div>`}function ht(t){let n=t.invalid??We(t);return c`<fieldset class="segmented-field" aria-describedby=${pt(t)}>
    <legend class=${t.hideLegend?"visually-hidden":""}>
      <span class="label-row">${t.label}${t.required?" *":""}${t.hideLegend?p:ze(t)}</span>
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
    ${mt(t)} ${se(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function Qt(t){return c`<details
    class="group ${t.problem?"has-problem":""}"
    data-group=${t.id}
    ?open=${t.open}
    @toggle=${n=>{let e=n.currentTarget.open;e!==t.open&&t.onToggle(e)}}
  >
    <summary>
      <span class="group-text"
        ><span class="group-title">${t.title}</span><span class="group-summary">${t.summary}</span></span
      >${M(ke)}
    </summary>
    <div class="group-body">${t.content}</div>
  </details>`}var Te=class{constructor(n=[]){this.open=new Map;this.withProblem=new Set;for(let e of n)this.open.set(e,!0)}isOpen(n,e=!1){return e&&!this.withProblem.has(n)?(this.withProblem.add(n),this.open.set(n,!0)):e||this.withProblem.delete(n),this.open.get(n)??!1}set(n,e){this.open.set(n,e)}};var Eo=["term","guarantee","billing","outcome"],oa=" · ";function sa(t,n){let e=n,r=(e?.number??"").trim();if(!r)return null;let i=e?.unit||"months";return`${r} ${t(r==="1"?`unit_one.${i}`:`unit.${i}`)}`}function To(t,n){return n.trim()==="1"?t("contract.month_one"):t("contract.months",{count:n.trim()})}function Io(t,n,e,r){let i=a=>String(n[a]??"").trim(),o=a=>v(i(a),r),s=[];switch(t){case"term":{i("renewal")&&s.push(e(`option.renewal.${i("renewal")}`)),i("first_term_end")?s.push(e("common.until_date",{date:o("first_term_end")})):i("minimum_term")&&s.push(To(e,i("minimum_term")));let a=sa(e,n.notice_period);a&&s.push(e("summary.notice",{period:a}));break}case"guarantee":{let a=i("guarantee_type")?e(`option.guarantee_type.${i("guarantee_type")}`):"";i("guarantee_until")?s.push([a,e("common.until_date",{date:o("guarantee_until")})].filter(Boolean).join(" ")):s.push(a||e("summary.no_guarantee")),i("special_preset")&&s.push(e(`option.special_preset.${i("special_preset")}`));break}case"billing":i("billing_months")&&s.push(e("summary.billing_every",{period:To(e,i("billing_months"))})),s.push(i("billing_first_end")?e("summary.first_end",{date:o("billing_first_end")}):e("billing.from_start"));break;case"outcome":s.push(i("outcome")?e(`option.outcome.${i("outcome")}`):e("option.not_set"));break}return s.join(oa)}function Mo(t,n=Ze(t)[0]){return{kind:t,basis:n,taxed:!0,label:"",mode:"gross",text:"",edited:!0,open:!0}}function Do(t,n,e){let r=n===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:r,text:Bn(t,r,n).replace(".",e),edited:!1}}function Yn(t){return{...t.original,kind:t.kind,basis:t.basis,taxed:t.taxed,label:t.kind==="other_fixed"&&t.label.trim()?t.label.trim():null}}function ft(t,n){let e=Yn(t);return t.edited===!1?e:Vi(e,t.mode,t.text,n)}function Jn(t,n){let e=ft(t,n);if(!e)return null;let r=me(e,n);return t.mode==="gross"?r.net:r.gross}function Ao(t,n,e,r){if(t.mode===n)return t;let i=Jn(t,e);return{...t,mode:n,text:i===null?t.text:Se(i).replace(".",r)}}function Po(t){return t.text.trim()===""?"required":Ue(t.text).problem}function Fo(t,n){let e=Ct(t);return e.includes(n)?e:[...e,n]}function Lo(t,n){let e=Ze(t);return e.includes(n)?e:[...e,n]}function aa(t,n,e,r,i){let o=t.kind==="other_fixed"&&t.label.trim()?t.label.trim():e(`option.component_kind.${t.kind}`),s=ft(t,n),a="–";if(s){let d=me(s,n),u=t.mode==="net"||!t.taxed?d.net:d.gross;u!==null&&(a=S(Se(u),i,r,6))}let l=t.taxed?e(t.mode==="gross"?"price.gross":"price.net"):e("price.untaxed");return[o,e(`option.basis.${t.basis}`),`${a} ${l}`].join(" · ")}function Oo(t){let n=t.t;return c`<div class="components-list">
    ${t.rows.map((e,r)=>{let i=t.idOf(r),o=t.messagesOf(r),s=o.amountInvalid||o.own.length>0||o.found.length>0,a=!!e.open||s,l=Jn(e,t.rate),d=u=>t.onChange(r,u);return c`<details
        class="component ${s?"has-problem":""}"
        ?open=${a}
        @toggle=${u=>{let m=u.currentTarget.open;m!==a&&d({open:m})}}
      >
        <summary>
          <span class="component-line">${aa(e,t.rate,n,t.locale,t.currency)}</span>${M(ke)}
        </summary>
        <div class="component-body" role="group" aria-label=${n("price.component_n",{n:r+1})}>
          <div class="component-grid">
            <div class="field">
              <label for="${i}-kind">${n("field.kind")}</label>
              <select
                id="${i}-kind"
                @change=${u=>{let m=u.target.value,f=Ze(m);d({kind:m,basis:f.includes(e.basis)?e.basis:f[0]})}}
              >
                ${Fo(t.category,e.kind).map(u=>c`<option value=${u} ?selected=${e.kind===u}>${n(`option.component_kind.${u}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for="${i}-basis">${n("field.basis")}</label>
              <select id="${i}-basis" @change=${u=>d({basis:u.target.value})}>
                ${Lo(e.kind,e.basis).map(u=>c`<option value=${u} ?selected=${e.basis===u}>${n(`option.basis.${u}`)}</option>`)}
              </select>
            </div>
          </div>
          <div class="amount-row">
            <div class="field">
              <label for="${i}-amount">${n("field.amount")} *</label>
              <input
                id="${i}-amount"
                inputmode="decimal"
                aria-required="true"
                aria-invalid=${o.amountInvalid?"true":"false"}
                aria-describedby=${o.amountInvalid?`${i}-amount-msg`:`${i}-amount-other`}
                .value=${e.text}
                @input=${u=>d({text:u.target.value,edited:!0})}
              />
            </div>
            ${ht({id:`${i}-mode`,label:n("field.entry_mode"),own:[],found:[],value:e.taxed?e.mode:"",disabled:!e.taxed,options:[["gross",n("price.gross_short")],["net",n("price.net_short")]],onChange:u=>t.onMode(r,u)})}
          </div>
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?c`${e.mode==="gross"?n("price.net"):n("price.gross")}:
                ${l===null?"–":V(Se(l),t.locale)}`:n("price.untaxed")}</span
          >
          <details class="more" ?open=${e.kind==="other_fixed"}>
            <summary>${n("group.more")}${M(ke)}</summary>
            <div>
              <label class="check"
                ><input
                  type="checkbox"
                  id="${i}-taxed"
                  .checked=${e.taxed}
                  @change=${u=>d({taxed:u.target.checked})}
                />${n("field.taxed")}</label
              >
              ${e.kind==="other_fixed"?c`<div class="field">
                    <label for="${i}-label">${n("field.component_label")}</label>
                    <input
                      id="${i}-label"
                      maxlength=${100}
                      .value=${e.label}
                      @input=${u=>d({label:u.target.value})}
                    />
                  </div>`:p}
            </div>
          </details>
          <div class="actions">
            <button type="button" class="small danger" @click=${()=>t.onRemove(r)}>${n("action.remove_component")}</button>
          </div>
          ${se(`${i}-amount-msg`,o.own,o.found)}
        </div>
      </details>`})}
  </div>`}var be=_`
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
  /* Two controls side by side, such as a number and its unit. */
  .pair {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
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
  details > summary {
    list-style: none;
    cursor: pointer;
  }
  details > summary::-webkit-details-marker {
    display: none;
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
  details > summary > .svg-icon {
    color: var(--secondary-text-color);
    transition: transform 0.15s;
  }
  details[open] > summary > .svg-icon {
    transform: rotate(180deg);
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
`;var la=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation"]),ca=0,Xn=class extends k{constructor(){super();this.uid=`f${ca+=1}`;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new Te;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel="",this.heading="",this.wide=!1,this.openGroups=[],this.asking=!1}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},wide:{attribute:!1},openGroups:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0},asking:{state:!0}}}static{this.styles=[E,be,_`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)){if(this.initialized=!0,this.groups=new Te(this.openGroups),this.values=ji(this.kind,this.item,this.context.decimalSign),this.kind==="price_period"){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(r=>Do(r,e,this.context.decimalSign))}this.opened=this.snapshot()}}snapshot(){return JSON.stringify([this.values,this.rows.map(e=>[e.kind,e.basis,e.taxed,e.label,e.mode,e.text])])}get dirty(){return this.initialized&&this.snapshot()!==this.opened}rate(e){return Ft(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:r}=Gi(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),o=[];this.rows.forEach((s,a)=>{let l=s.edited===!1?null:Po(s);l&&r.push({field:`components[${a}].amount`,code:l}),o.push(ft(s,i)??Yn(s))}),e.components=o}return{item:e,problems:r}}changed(){let{item:e,problems:r}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:r},bubbles:!0,composed:!0}));let i=this.dirty;i!==this.reportedDirty&&(this.reportedDirty=i,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:i},bubbles:!0,composed:!0})))}setValue(e,r){this.values={...this.values,[e]:r},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.t,r=this.submitted?this.build().problems:[],i=`${this.uid}-form`;return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} ?wide=${this.wide} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${i} @submit=${this.submit} novalidate>
          ${this.renderMessages(this.findings.get(null)??[],[])} ${this.renderFields(r)}
        </form>
        <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${i} class="primary">${this.submitLabel||e("action.apply")}</button>
      </household-contracts-dialog>
      ${this.asking?Be(e,()=>this.asking=!1,()=>this.cancel()):p}`}renderFields(e){let r=this.t,i=Nt[this.kind].filter(d=>!d.visible||d.visible(this.values)),o=[],s=[],a=()=>{s.length&&o.push(c`<div class="grid">${s}</div>`),s=[]};for(let d of i.filter(u=>!u.group))d.type==="components"?(a(),o.push(this.renderField(d,e))):s.push(this.renderField(d,e));a();let l=Eo.filter(d=>i.some(u=>u.group===d)).map(d=>{let u=i.filter(f=>f.group===d),m=u.some(f=>this.hasMessages(f.name,e));return Qt({id:d,title:r(`group.${d}`),summary:Io(d,this.values,r,this.context.locale),open:this.groups.isOpen(d,m),problem:m,onToggle:f=>{this.groups.set(d,f),this.requestUpdate()},content:c`<div class="grid">${u.map(f=>this.renderField(f,e))}</div>`})});return c`${o}${l}`}hasMessages(e,r){if(r.some(i=>i.field===e))return!0;for(let[i,o]of this.findings)if(o.length&&i!==null&&(i===e||i.startsWith(`${e}.`)||i.startsWith(`${e}[`)))return!0;return!1}messagesFor(e,r){return{server:this.findings.get(e)??[],own:r.filter(i=>i.field===e)}}renderMessages(e,r,i){return e.length===0&&r.length===0?p:c`<ul class="messages" id=${i??p} role="alert">
      ${r.map(o=>c`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${e.map(o=>c`<li>${o.message||o.code}</li>`)}
    </ul>`}renderField(e,r){let i=this.t,{server:o,own:s}=this.messagesFor(e.name,r),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:s.map(d=>i(`problem.${d.code}`)),found:o,help:la.has(e.name)?i(`help.${e.name}`):void 0,helpLabel:i("action.help")},l=this.values[e.name];switch(e.type){case"components":return this.renderComponents(r);case"boolean":return Ro({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:l===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return Co({...a,value:String(l??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=l??{number:"",unit:"months"};return So({...a,number:d.number??"",unit:d.unit,units:Pr.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}default:return Xt({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(l??""),min:e.type==="date"?De:e.type==="integer"?e.min:void 0,max:e.type==="date"?Ae:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let r=this.t;if(e.type==="tristate")return[["",r("option.default")],["yes",r("option.yes")],["no",r("option.no")]];if(e.name==="period_id"){let o=this.context.periods??[];return[["",r("option.none")],...o.filter(s=>s.period_id).map(s=>[s.period_id,r("notice.period_option",{from:s.valid_from})])]}let i=(e.options??[]).map(o=>[String(o),r(`option.${e.name}.${o}`)]);if(e.empty){let o=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",r(o)])}return i}setRow(e,r){let i=this.rows.slice();i[e]={...i[e],...r},this.rows=i,Object.keys(r).some(o=>o!=="open")&&this.changed()}switchMode(e,r){this.setRow(e,Ao(this.rows[e],r,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,Mo(Ct(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((r,i)=>i!==e),this.changed()}rowMessages(e,r){let i=`components[${e}]`,o=this.messagesFor(`${i}.amount`,r),s=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:o.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...s,...o.server],amountInvalid:o.own.length+o.server.length>0}}renderComponents(e){let r=this.t,i=this.rate(this.values),{server:o,own:s}=this.messagesFor("components",e);return c`<fieldset class="components">
      <legend>${r("field.components")}</legend>
      ${i===null?c`<p class="hint">${r("price.no_tax_rate")}</p>`:c`<p class="hint">${r("price.tax_rate",{rate:V(i,this.context.locale)})}</p>`}
      ${Oo({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,currency:this.context.currency,t:r,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,l)=>this.setRow(a,l),onMode:(a,l)=>this.switchMode(a,l),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${r("action.add_component")}</button>
      </div>
      ${this.renderMessages(o,s)}
    </fieldset>`}};T("household-contracts-item-form",Xn);var da=_`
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
`,Qn=class extends k{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=n=>n,this.locale="en"}static{this.styles=[E,Oe,be,da,_`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(n){return n===null?"–":S(n,this.view?.currency??this.currency,this.locale)}signed(n){return Pe(n,this.view?.currency??this.currency,this.locale)}quantity(n,e,r=!1){if(n===null)return"–";let i=ne(Math.abs(n),e,this.locale);return!r||Math.abs(n)<1e-9?n<0?`−${i}`:i:`${n>0?"+":"−"}${i}`}deviation(n,e,r){if(!n||n.amount===null)return"–";let i=e?this.quantity(n.amount,r,!0):this.signed(n.amount);return n.percent===null?i:`${i} (${de(n.percent,this.locale)})`}render(){let n=this.view,e=this.t;if(!n)return p;let r=n.unit,i=uo(n,this.category),o=po(n),s=this.locale,a=()=>{if(n.bill.consumptionUnit==="kWh"){let l=this.quantity(n.bill.consumption,"kWh");return n.bill.consumptionInUnit===null?l:`${l} = ${this.quantity(n.bill.consumptionInUnit,r)}`}return this.quantity(n.bill.consumption,r)};return c`
      ${n.range?c`<p class="hint flush">
            ${e(n.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:v(n.range.first,s),last:v(n.range.last,s)})}
            ${n.own.instalments!==null?c` · ${e("billing.compare.instalments",{count:n.own.instalments})}`:p}
          </p>`:p}
      ${o.length?c`<div class="marks">${o.map(l=>c`<span class="badge warning">${e(`billing.mark.${l.key}`,l.values)}</span>`)}</div>`:p}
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
            ${i.map(l=>{let d=l.key==="consumption"?a():l.key==="balance"?this.signed(l.bill):l.key==="costs_at_billed_consumption"?"":this.money(l.bill),u=l.quantity?n.bill.consumptionUnit==="kWh"&&n.own.consumptionKwh!==null?`${this.quantity(l.own,r)} = ${this.quantity(n.own.consumptionKwh,"kWh")}`:this.quantity(l.own,r):l.key==="balance"?this.signed(l.own):this.money(l.own);return c`<tr>
                <th scope="row">${e(`billing.row.${l.key}`)}${l.key==="balance"&&n.bill.balanceDerived?c` <span class="badge">${e("billing.mark.derived_short")}</span>`:p}</th>
                <td class="num">${d}</td>
                <td class="num">${u}</td>
                <td class="num">${l.key==="costs_at_billed_consumption"||l.key==="credits"?"":this.deviation(l.deviation,l.quantity,r)}</td>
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
      <p class="hint flush">${e("billing.compare.note")}</p>
    `}};T("household-contracts-bill-comparison",Qn);var ua=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),pa=new Set(["total","credits"]),ma=0,ha=_`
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
  div.compare-line,
  .compare-line > summary {
    flex-wrap: wrap;
  }
  div.compare-line {
    display: flex;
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
`,Zn=class extends k{constructor(){super();this.inputKey="";this.requested=null;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new Te;this.uid=`b${ma+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.heading="",this.asking=!1,this.form=Kn({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new qe({request:e=>(this.requested=e,this.pending=!0,kt(this.ws,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=L(e,this.t,Kt)},keyOf:e=>e.key})}static{this.properties={ws:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},form:{state:!0},asking:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[E,be,ha]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=Kn(this.item,this.decimalSign),this.opened=JSON.stringify(this.form))}get dirty(){return this.initialized&&JSON.stringify(this.form)!==this.opened}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return oo(this.item,this.form,this.context)}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r]));let{bill:i,problems:o}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:o},bubbles:!0,composed:!0})),this.schedule(i,o);let s=this.dirty;s!==this.reportedDirty&&(this.reportedDirty=s,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:s},bubbles:!0,composed:!0})))}schedule(e,r){let{key:i,request:o}=co(e,r,this.contractId,this.comparer.answeredKey);if(this.inputKey=i,o===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:o})}onResult(e){this.pending=!1,this.error=null;let r=jt(e),i=this.requested?.key??"";if(!r.valid){this.compareFindings=ao(r.findings);return}this.compareFindings=new Map,this.result=r,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(r=>this.touched.has(r.field)||r.code!=="required")}serverFindings(){let e=lo(this.findings);for(let[r,i]of this.compareFindings)e.set(r,[...e.get(r)??[],...i]);return e}state(e,r,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:r.filter(o=>o.field===e).map(o=>this.t(o.code==="direction_required"?"billing.problem.direction_required":`problem.${o.code}`)),found:No(i.get(e)??[]),help:ua.has(e)?this.t(`billing.help.${e}`):void 0,helpVisible:pa.has(e),helpLabel:this.t("action.help")}}messages(e,r,i){let o=this.state(e,r,i);return se(`${o.id}-msg`,o.own,o.found)}invalid(e,r,i){return r.some(o=>o.field===e)||(i.get(e)?.length??0)>0}input(e,r,i,o,s={}){let a=this.state(e,i,o);return Xt({...a,label:s.label??a.label,required:s.required,type:r,value:String(this.form[e]??""),min:r==="date"?s.min??De:void 0,max:r==="date"?s.max??Ae:void 0,onInput:l=>this.change({[e]:l},e)})}render(){let e=this.t,r=this.problems(),i=this.serverFindings(),o=this.context.category,s=o==="electricity_feed_in",a=z(this.today??Le(),-1),l=No(i.get(null)??[]),d=zn(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,m=`${this.uid}-form`,f=Bo.some(h=>this.invalid(h,r,i));return c`<household-contracts-dialog open wide .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
      <form id=${m} @submit=${this.submit} novalidate>
        ${l.length?c`<ul class="messages" role="alert">${l.map(h=>c`<li>${h.message||h.code}</li>`)}</ul>`:p}
        <p class="hint flush">${e("billing.form.intro")}</p>
        <div class="grid">
          ${this.input("period_end","date",r,i,{required:!0,max:a})}
          ${this.input("total","decimal",r,i,{required:!0,label:e(s?"billing.field.total_feed_in":"billing.field.total")})}
        </div>
        ${this.renderBalance(r,i,s)}
        ${Y(o)?c`<div class="grid">
              ${this.input("consumption","decimal",r,i,{label:u?e("billing.field.consumption_in",{unit:u}):e("billing.field.consumption")})}
              ${d?ht({id:`${this.uid}-unit`,label:e("billing.field.consumption_unit"),own:[],found:[],help:e("billing.help.consumption_unit"),helpVisible:!0,value:this.form.consumption_unit==="kWh"?"kWh":"m3",options:[["m3","m³"],["kWh","kWh"]],onChange:h=>this.change({consumption_unit:h==="kWh"?"kWh":"m3"},"consumption")}):p}
            </div>`:p}
        ${Qt({id:"details",title:e("billing.group.details"),summary:this.detailsSummary(s),open:this.groups.isOpen("details",f),problem:f,onToggle:h=>{this.groups.set("details",h),this.requestUpdate()},content:c`<div class="grid">
              ${this.input("billed_from","date",r,i,{max:a})}
              ${this.input("billed_to","date",r,i,{max:a})}
              ${this.input("issued","date",r,i)}
              ${this.input("credits","decimal",r,i)}
              ${this.input("advances","decimal",r,i,{label:e(s?"billing.field.advances_feed_in":"billing.field.advances")})}
              ${this.input("new_advance","decimal",r,i)}
              ${this.input("new_advance_from","date",r,i)}
            </div>`})}
        ${this.renderComparison()}
      </form>
      <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
      <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
      <button slot="footer" type="submit" form=${m} class="primary">${this.submitLabel||e("action.apply")}</button>
    </household-contracts-dialog>
    ${this.asking?Be(e,()=>this.asking=!1,()=>this.cancel()):p}`}renderBalance(e,r,i){let o=this.t,s=this.context.category,a=this.state("balance",e,r),l=`${this.uid}-balance`,d=this.invalid("balance",e,r),u={...a,help:o(i?"billing.help.balance_feed_in":"billing.help.balance")};return c`<fieldset aria-describedby="${this.uid}-balance-help${d?` ${this.uid}-balance-msg`:""}">
      <legend><span class="label-row">${o("billing.field.balance")}${ze(u)}</span></legend>
      <div class="amount-row">
        <div class="field">
          <label for=${l}>${o("billing.field.balance_amount")}</label>
          <input
            id=${l}
            inputmode="decimal"
            aria-invalid=${d?"true":"false"}
            .value=${this.form.balance}
            @input=${m=>this.change({balance:m.target.value},"balance")}
          />
        </div>
        ${ht({id:`${this.uid}-direction`,label:o("billing.field.direction"),own:[],found:[],invalid:e.some(m=>m.code==="direction_required"),value:this.form.direction,options:[["refund",o(`billing.direction.${at("refund",s)}`)],["back_payment",o(`billing.direction.${at("back_payment",s)}`)]],onChange:m=>this.change({direction:m},"balance")})}
      </div>
      <span class="hint" id="${this.uid}-balance-help" hidden>${u.help}</span>
      ${this.messages("balance",e,r)}
    </fieldset>`}detailsSummary(e){let r=this.t,i=s=>r(s==="advances"&&e?"billing.field.advances_feed_in":`billing.field.${s}`),o=Bo.filter(s=>String(this.form[s]??"").trim()!=="").map(i);return o.length?o.join(" · "):r("summary.none")}renderComparison(){let e=this.t,r=ho({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=!!this.result&&this.resultKey!==this.inputKey,o=mo(this.result,e,this.locale,this.currency),s=r?e(`billing.status.${r}`):"",a=c`<span class="compare-title">${e("billing.compare.short")}</span>
      <span class="compare-text">${o??s}</span>
      ${o&&s?c`<span class="hint">${s}</span>`:p}`;return this.result?c`<details class="compare-line ${i?"outdated":""}">
      <summary role="status" aria-live="polite">${a}${M(ke)}</summary>
      ${this.error?c`<p class="error-text flush" role="alert">${this.error}</p>`:p}
      <household-contracts-bill-comparison
        class=${i?"outdated":""}
        .view=${this.result}
        .category=${this.context.category}
        .t=${e}
        .locale=${this.locale}
        .currency=${this.currency}
      ></household-contracts-bill-comparison>
    </details>`:c`<div class="compare-line" role="status" aria-live="polite">
        ${a} ${this.error?c`<span class="error-text" role="alert">${this.error}</span>`:p}
      </div>`}},Bo=["billed_from","billed_to","issued","credits","advances","new_advance","new_advance_from"];function No(t){let n=new Set;return t.filter(e=>{let r=`${e.code}|${e.message??""}`;return n.has(r)?!1:(n.add(r),!0)})}T("household-contracts-bill-form",Zn);var fa=0,er=class extends k{constructor(){super();this.uid=`d${fa+=1}`;this.reportedDirty=!1;this.heading="",this.question="",this.label="",this.min="",this.value="",this.t=e=>e,this.typed=null,this.invalid=!1,this.asking=!1}static{this.properties={heading:{attribute:!1},question:{attribute:!1},label:{attribute:!1},min:{attribute:!1},value:{attribute:!1},t:{attribute:!1},typed:{state:!0},invalid:{state:!0},asking:{state:!0}}}static{this.styles=[E,be]}get dirty(){return this.typed!==null&&this.typed!==this.value}onInput(e){this.typed=e.target.value,this.invalid=!1;let r=this.dirty;r!==this.reportedDirty&&(this.reportedDirty=r,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:r},bubbles:!0,composed:!0})))}submit(e){e.preventDefault();let r=this.typed??this.value;if(!r){this.invalid=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus());return}this.dispatchEvent(new CustomEvent("hc-date-submit",{detail:{value:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=`${this.uid}-form`,i=`${this.uid}-date`;return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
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
              min=${this.min||De}
              max=${Ae}
              .value=${this.typed??this.value}
              @input=${this.onInput}
            />
          </div>
        </form>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${r} class="primary">${e("action.continue")}</button>
      </household-contracts-dialog>
      ${this.asking?Be(e,()=>this.asking=!1,()=>this.cancel()):p}`}};T("household-contracts-date-dialog",er);function qo(t,n,e,r){let i=r.t,o=r.draft;switch(t.type){case"item":{let s=Xi(n.byItem.get(ct(t.ref))??[]),a=i(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return t.ref.kind==="bill"?vo(e,{ws:r.ws,serviceId:r.serviceId,gasUnit:r.gasUnit,decimalSign:r.formContext(t.ref).decimalSign,ref:t.ref,item:t.item,heading:a,findings:s,onInput:l=>r.formInput(l),onSubmit:l=>r.formSubmit(l),onClose:r.close}):c`<household-contracts-item-form
        .kind=${t.ref.kind}
        .item=${t.item}
        .context=${r.formContext(t.ref)}
        .findings=${s}
        .t=${i}
        .heading=${a}
        .openGroups=${t.groups??[]}
        .wide=${t.ref.kind==="contract"||t.ref.kind==="price_period"}
        .submitLabel=${i("action.apply")}
        @hc-form-input=${r.formInput}
        @hc-form-submit=${r.formSubmit}
        @hc-form-cancel=${r.close}
      ></household-contracts-item-form>`}case"delete":{let s=Bi(o,t.ref),a=Object.entries(s).filter(([,l])=>(l??0)>0).map(([l,d])=>i(`delete.with.${l}`,{count:d??0}));return Ce({heading:i("delete.title"),body:c`<p>${i("delete.question",{item:r.describe(t.ref)})}</p>
          ${a.length?c`<p>${i("delete.with_it")}</p><ul>${a.map(l=>c`<li>${l}</li>`)}</ul>`:p}
          <p class="muted">${i("dialog.draft_hint")}</p>`,cancel:i("action.cancel"),confirm:i("action.delete"),danger:!0,t:i,onCancel:r.close,onConfirm:()=>r.confirmDelete(t.ref)})}case"follow_up":return Uo(r,{heading:i("follow_up.title"),question:i("follow_up.question",{contract:Ve(o.contracts[t.contract])}),label:i("follow_up.end"),min:o.contracts[t.contract].start,done:s=>r.followUp(t.contract,s)});case"copy_period":{let s=he(o,t.ref);return Uo(r,{heading:i("copy.title"),question:i("copy.question",{date:v(s?.valid_from,r.locale)}),label:i("field.valid_from"),min:s?.valid_from??"",done:a=>r.copyPeriod(t.ref,a)})}case"compare":return yo(e,t.contract,t.index,t,r.close);case"preview":return ga(r,t.result,t.error);case"discard":return Ce({heading:i("discard.title"),body:c`<p>${i("discard.question")}</p>`,cancel:i("action.keep_editing"),confirm:i("action.discard"),danger:!0,t:i,onCancel:r.close,onConfirm:r.discard});case"reload":return Ce({heading:i("reload.title"),body:c`<p>${i("reload.question")}</p>`,cancel:i("action.cancel"),confirm:i("action.reload"),t:i,onCancel:r.close,onConfirm:r.reload})}}function Uo(t,n){return c`<household-contracts-date-dialog
    .heading=${n.heading}
    .question=${n.question}
    .label=${n.label}
    .min=${n.min}
    .value=${n.value??""}
    .t=${t.t}
    @hc-date-submit=${e=>{t.dateDone(),n.done(e.detail.value)}}
    @hc-form-cancel=${t.close}
  ></household-contracts-date-dialog>`}function ga(t,n,e){let r=t.t,i=!!n?.valid&&!e;return c`<household-contracts-dialog open wide .heading=${r("preview.title")} .t=${r} @hc-dialog-cancel=${t.close}>
    <div class="preview">${wo(n,e,r,t.locale)}</div>
    <button slot="footer" @click=${t.close} ?disabled=${t.saving}>${r("action.back")}</button>
    <button slot="footer" class="primary" ?disabled=${!i||t.saving||t.stale} @click=${t.save}>
      ${t.saving?r("status.saving"):r("action.confirm_save")}
    </button>
  </household-contracts-dialog>`}var Ho=_`
  :host {
    display: block;
  }
  :host([narrow]) .page {
    padding: 8px;
  }
  .title {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .title h1 {
    font-size: 22px;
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
  .draft-bar {
    position: sticky;
    bottom: 0;
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
    align-items: center;
    justify-content: space-between;
    margin: 0 -16px -16px;
    padding: 8px 16px calc(8px + env(safe-area-inset-bottom, 0px));
    border-top: 1px solid var(--divider-color);
    background: var(--card-background-color);
  }
  :host([narrow]) .draft-bar {
    margin: 0 -8px -8px;
    padding-inline: 8px;
  }
  .draft-bar .actions {
    margin-inline-start: auto;
  }
`;function Vo(t,n){let e=t.t,r=t.draft?.tax_periods??[],i=ge(r,o=>o.valid_from).map(o=>{let s=r[o],a={kind:"tax_period",index:o},l=`${V(s.rate,t.locale)} %`;return{key:String(o),cls:X(a,n),cells:[v(s.valid_from,t.locale),l],primary:`${e("common.from_date",{date:v(s.valid_from,t.locale)})} · ${l}`,open:()=>t.open(a),actions:J(t,a),actionsLabel:K(t,a)}});return c`<section class="card section" aria-labelledby="tax-h">
    ${G(t,"tax-h",e("section.tax_periods"),()=>t.open({kind:"tax_period",index:-1},!0),e("action.add_tax_period"))}
    ${i.length===0?c`<p class="muted">${e("common.none")}</p>`:j(t,[{label:e("field.valid_from")},{label:e("field.rate"),num:!0}],i)}
  </section>`}function Wo(t,n){let e=t.t,r=t.draft,i=r.conversion_periods??[],o=t.result?.gas_unit;if(r.category!=="gas"||o!=="m³"&&i.length===0)return p;let s=ge(i,a=>a.valid_from).map(a=>{let l=i[a],d={kind:"conversion_period",index:a},u=V(l.calorific_value,t.locale),m=V(l.z_number,t.locale);return{key:String(a),cls:X(d,n),cells:[v(l.valid_from,t.locale),u,m],primary:e("common.from_date",{date:v(l.valid_from,t.locale)}),secondary:`${e("field.calorific_value")} ${u} · ${e("field.z_number")} ${m}`,open:()=>t.open(d),actions:J(t,d),actionsLabel:K(t,d)}});return c`<section class="card section" aria-labelledby="conv-h">
    ${G(t,"conv-h",e("section.conversion_periods"),()=>t.open({kind:"conversion_period",index:-1},!0),e("action.add_conversion_period"))}
    ${s.length===0?c`<p class="muted">${e("common.none")}</p>`:j(t,[{label:e("field.valid_from")},{label:e("field.calorific_value"),num:!0},{label:e("field.z_number"),num:!0}],s)}
  </section>`}function zo(t){let n=t.t,e=t.locale,i=(t.result?.deadlines??[]).map((o,s)=>{let a=Jt(o),l=o.overdue&&a==="open"?c`<span class="badge error">${n("deadline.overdue")}</span>`:p,d=ba(o),u=d?c`<span class="badge warning">${n(`billing.warning.${d}`)}</span>`:p,m=n(`deadline_kind.${o.kind}`),f=`${n(`deadline_state.${a}`)}${o.decision?`, ${n(`outcome.${o.decision}`)}`:""}`,h=o.remind_on?v(o.remind_on,e):"–",b=v(o.date,e);return{key:String(s),cls:a!=="open"?"inactive":"",cells:[c`${b} ${l}`,c`${m} ${u}`,o.contract_key??"–",h,f],primary:c`${b} · ${m}`,secondary:c`${f}${o.remind_on?` · ${n("deadline.remind_on")} ${h}`:""}${o.contract_key?` · ${o.contract_key}`:""} ${l} ${u}`,actions:xo(t,o),actionsLabel:`${n("common.actions")}: ${m} ${b}`}});return c`<section class="card section" aria-labelledby="dl-h">
    ${G(t,"dl-h",n("section.deadlines"))}
    <p class="muted">${n("deadlines.read_only")}</p>
    ${t.dirty?c`<p class="muted">${n("deadlines.saved_state")}</p>`:p}
    ${i.length===0?c`<p class="muted">${n("common.none")}</p>`:j(t,[{label:n("deadline.date")},{label:n("deadline.kind")},{label:n("deadline.contract")},{label:n("deadline.remind_on")},{label:n("deadline.state")}],i)}
  </section>`}function ba(t){let n=t.balance_direction;return t.kind==="advance_check"&&(n==="shortfall"||n==="surplus")?n:null}var va=5,tr=class extends k{constructor(){super();this.viewport=new N(this);this.timeline=null,this.selected=null,this.t=e=>e,this.locale="en",this.shown=null}static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},shown:{state:!0}}}static{this.styles=[E,ue,_`
      .track {
        position: relative;
        min-width: 560px;
        height: 96px;
        margin: 4px 0;
      }
      .track.fit {
        min-width: 0;
      }
      .axis {
        position: absolute;
        inset: auto 0 0 0;
        height: 20px;
        border-top: 1px solid var(--divider-color);
      }
      .tick {
        position: absolute;
        top: 76px;
        font-size: 11px;
        color: var(--secondary-text-color);
        border-left: 1px solid var(--divider-color);
        padding-left: 3px;
        height: 20px;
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
        min-height: 0;
        padding: 0;
        border: 1px dashed var(--error-color);
        border-radius: 6px;
        background: transparent;
      }
      /* A mark is a 24 px button around its thin line. */
      .mark {
        position: absolute;
        top: 58px;
        width: 24px;
        height: 20px;
        min-height: 0;
        margin-inline-start: -12px;
        padding: 0;
        border: 0;
        border-radius: 4px;
        background: transparent;
      }
      .mark::before {
        content: "";
        position: absolute;
        top: 4px;
        left: 11px;
        height: 12px;
        border-left: 2px solid var(--secondary-text-color);
      }
      .mark.guarantee::before {
        border-left-color: var(--warning-color);
      }
      .mark.open-deadline::before {
        border-left-color: var(--error-color);
      }
      .mark[aria-pressed="true"] {
        background: var(--secondary-background-color);
      }
      /* The button is the strip above the bars; its line runs down through them without taking their clicks. */
      .today {
        position: absolute;
        top: 0;
        height: 20px;
        width: 24px;
        min-height: 0;
        margin-inline-start: -12px;
        padding: 0;
        border: 0;
        background: transparent;
      }
      .today::before {
        content: "";
        position: absolute;
        top: 14px;
        height: 62px;
        left: 12px;
        border-left: 1px dotted var(--primary-text-color);
        pointer-events: none;
      }
      .mark-text {
        margin: 4px 0;
        font-size: var(--hc-font-s, 12px);
      }
      .mark-list {
        margin: 4px 0 8px;
        padding-inline-start: 18px;
        font-size: var(--hc-font-s, 12px);
      }
      .mark-list h3 {
        font-size: inherit;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .legend li::before {
        content: "";
        display: inline-block;
        width: 10px;
        height: 10px;
        margin-inline-end: 4px;
        vertical-align: -1px;
        border-radius: 2px;
        background: var(--swatch);
      }
      .swatch-none {
        --swatch: var(--primary-color);
      }
      .swatch-keep {
        --swatch: var(--success-color);
      }
      .swatch-switched {
        --swatch: var(--secondary-text-color);
      }
      .swatch-cancelled {
        --swatch: var(--warning-color);
      }
      .swatch-gap {
        --swatch: var(--error-color);
      }
    `]}render(){let e=this.timeline;if(!e||e.bars.length===0)return c`<p class="muted">${this.t("service.no_contracts")}</p>`;let r=this.t,i=this.viewport.narrow,o=i?Math.ceil(e.ticks.length/va):1,s=e.ticks.filter((l,d)=>d%o===0),a=this.shownText(e);return c`<div class="scroll" role="group" aria-label=${r("timeline.title")}>
        <div class="track ${i?"fit":""}">
          ${s.map(l=>c`<div class="tick" style="left:${l.left}%">${l.label}</div>`)}
          <div class="axis"></div>
          ${e.gaps.map((l,d)=>this.markButton(`g${d}`,"gap",`left:${l.left}%;width:${l.width}%`,this.gapText(l.first,l.last)))}
          ${e.bars.map(l=>{let d=we(l.supplier,l.tariff),u=i&&l.supplier||d,m=`${v(l.start,this.locale)} – ${l.openEnded?r("timeline.open_ended"):v(l.end,this.locale)}`;return c`<button
              class="bar ${l.outcome??""} ${l.openEnded?"open":""}"
              style="left:${l.left}%;width:${l.width}%"
              aria-pressed=${this.selected===l.index?"true":"false"}
              aria-label="${d}, ${m}"
              @click=${()=>this.select(l.index)}
            >
              ${u}
            </button>`})}
          ${e.marks.map((l,d)=>this.markButton(`m${d}`,`mark ${l.kind==="guarantee"?"guarantee":l.state==="open"?"open-deadline":""}`,`left:${l.left}%`,this.markText(l)))}
          ${e.today!==null?this.markButton("today","today",`left:${e.today}%`,r("timeline.today_date",{date:v(e.todayDate,this.locale)})):p}
        </div>
      </div>
      ${a?c`<p class="mark-text" role="status">${a}</p>`:p}
      ${this.renderMarkList(e)}
      <ul class="legend" aria-label=${r("timeline.legend")}>
        <li class="swatch-none">${r("outcome.none")}</li>
        <li class="swatch-keep">${r("outcome.keep")}</li>
        <li class="swatch-switched">${r("outcome.switched")}</li>
        <li class="swatch-cancelled">${r("outcome.cancelled")}</li>
        <li class="swatch-gap">${r("timeline.gap_legend")}</li>
      </ul>`}markText(e){let r=this.t,i=e.kind==="guarantee"?r("timeline.guarantee_end"):r(`deadline_kind.${e.kind}`),o=e.kind!=="guarantee"&&e.state?` (${r(`deadline_state.${e.state}`)})`:"";return`${i}: ${v(e.date,this.locale)}${o}`}gapText(e,r){return this.t("timeline.gap",{first:v(e,this.locale),last:v(r,this.locale)})}markButton(e,r,i,o){let s=this.shown===e;return c`<button
      type="button"
      class=${r}
      style=${i}
      aria-label=${o}
      aria-pressed=${s?"true":"false"}
      @click=${()=>this.shown=s?null:e}
    ></button>`}shownText(e){let r=this.shown;if(!r)return null;if(r==="today")return e.today===null?null:this.t("timeline.today_date",{date:v(e.todayDate,this.locale)});let i=Number(r.slice(1));if(r.startsWith("g")){let s=e.gaps[i];return s?this.gapText(s.first,s.last):null}let o=e.marks[i];return o?this.markText(o):null}renderMarkList(e){let r=this.selected;if(r===null)return p;let i=e.marks.filter(a=>a.contract===r).sort((a,l)=>a.date<l.date?-1:a.date>l.date?1:0);if(i.length===0)return p;let o=e.bars.find(a=>a.index===r),s=this.t("timeline.marks_title",{name:o?we(o.supplier,o.tariff):""});return c`<ul class="mark-list" aria-label=${s}>
      ${i.map(a=>c`<li>${this.markText(a)}</li>`)}
    </ul>`}select(e){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:e},bubbles:!0,composed:!0}))}};T("household-contracts-timeline",tr);var ya={byItem:new Map,general:[]},$a={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},nr=class extends k{constructor(){super();this.data=new Wt(this);this.viewport=new N(this);this.reported=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.formDirty=!1}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},formDirty:{state:!0}}}static{this.styles=[E,Oe,ue,Ho]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}get unsaved(){return this.data.dirty||this.formDirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let e=this.unsaved;e!==this.reported&&(this.reported=e,this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:e},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.selected=null,this.dialog=null,this.formDirty=!1,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=Fn(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?Ji(this.validation.findings??[]):ya}openItem(e,r=!1,i,o=[]){if(!this.draft)return;let s=this.today(),a=i??he(this.draft,e),l=e;if(r){let d=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;a=i??Ki(e.kind,{day:e.kind==="contract"?s:d?.start??s});let u=e.contract!==void 0?this.draft.contracts[e.contract][Ne[e.kind]]:this.draft[Ne[e.kind]];l={...e,index:u.length}}a&&(this.dialog={type:"item",ref:l,item:a,isNew:r,groups:o})}onFormInput(e){let r=this.dialog;!this.draft||r?.type!=="item"||e.detail.problems.length>0||this.data.check(Re(this.draft,r.ref,e.detail.item).data)}onFormSubmit(e){let r=this.dialog;if(!this.draft||r?.type!=="item")return;let{data:i,ref:o}=Re(this.draft,r.ref,e.detail.item);this.dialog=null,this.formDirty=!1,o.kind==="contract"&&(this.selected=o.index),this.setDraft(i)}onFormDirty(e){this.formDirty=e.detail.dirty}closeDialog(){this.dialog=null,this.formDirty=!1,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let r=Ni(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=r.contracts.length?Fn(r,this.today()):null),this.setDraft(r)}followUp(e,r){if(!this.draft)return;let{data:i,ref:o}=qi(this.draft,e,r);this.selected=o.index,this.setDraft(i),this.openItem(o)}startFollowUp(e){this.draft&&(Ui(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,r){if(!this.draft||e.contract===void 0)return;let{data:i,ref:o}=Hi(this.draft,e.contract,e.index,r);this.setDraft(i),this.openItem(o)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return c`<div class="page"><div class="banner error" role="alert">${L(this.data.loadError,e,$a)}</div></div>`;if(!this.result||!this.draft)return c`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.placed(),i=this.draft,o=this.result,s=this.selected!==null?i.contracts[this.selected]:void 0,a=this.sectionContext(i);return c`<div class="page" @hc-form-dirty=${this.onFormDirty}>
      ${this.renderHead(o)} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${Zi(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${l=>this.selected=l.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?_o(a,s,this.selected,r):p}
      ${Vo(a,r)} ${Wo(a,r)} ${zo(a)}
      ${this.renderDialog(r,a)} ${this.renderDraftBar()}
    </div>`}renderHead(e){let r=this.t,i=zr(e.link?.url),o=e.name??this.serviceId;return c`<div class="head">
      <div class="title">
        <h1>${o}</h1>
        <div class="actions">
          <span class="badge">${r(`category.${e.category??xa(this.draft)}`)}</span>
          ${i?c`<a href=${i}>${r("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${this.dirty||this.data.saving?"":this.message??""}</span>
      </div>
    </div>`}draftState(){let e=this.t,r=this.validation?.findings?.length??0;return this.data.saving?e("status.saving"):this.data.validating?e("status.checking"):r>0?c`<span class="error-text">${e("status.findings",{count:r})}</span>`:this.validation&&!this.data.validateError?e("status.ready"):e("status.unsaved")}renderDraftBar(){if(!this.dirty&&!this.data.saving)return p;let e=this.t;return c`<div class="draft-bar" role="region" aria-label=${e("draft_bar.label")}>
      <span class="draft-state" role="status" aria-live="polite">${this.draftState()}</span>
      <div class="actions">
        <button ?disabled=${this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${this.data.saving||this.data.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,r=[];return this.data.stale&&r.push(c`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&r.push(c`<div class="banner error" role="alert">${e("status.validate_failed")}: ${L(this.data.validateError,e)}</div>`),r.length?c`${r}`:p}renderFindings(){let e=this.t,r=this.dirty?this.validation?.findings??[]:[];return r.length===0?p:c`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:r.length})}</h2>
      <ul>
        ${r.map(i=>{let{ref:o}=qt(i.path??""),s=o?this.describeRef(o):e("findings.service");return c`<li>
            <span>${s}: ${i.message||i.code}</span>
            ${o&&this.draft&&he(this.draft,o)?c` <button class="small" @click=${()=>this.showRef(o)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let r=this.t,i=r(`kind.${e.kind}`),o=this.draft?he(this.draft,e):void 0;if(!o)return i;switch(e.kind){case"contract":return`${i} ${Ve(o)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${r("common.from_date",{date:v(o.valid_from,this.locale)})}`;case"notice":return`${i} ${v(o.effective,this.locale)}`;case"bonus":return`${i} ${o.label}`;case"bill":return`${i} ${v(o.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.shownCurrency(),draft:e,result:this.result,balance:this.balance,dirty:this.dirty,narrow:this.viewport.narrow,open:(r,i,o,s)=>this.openItem(r,i,o,s),ask:r=>this.dialog=r,select:r=>this.selected=r,describe:r=>this.describeRef(r),followUp:r=>this.startFollowUp(r),compare:(r,i)=>{this.compare(r,i)},takeAdvance:(r,i)=>this.takeNewAdvance(r,i)}}takeNewAdvance(e,r){let i=this.draft?fo(this.draft,e,r):null;i&&(this.selected=i.contract,this.setDraft(i.data),this.openItem(i.ref))}async compare(e,r){if(!this.draft||!go(this.draft,e,r))return;this.dialog={type:"compare",contract:e,index:r,result:null};let i=await bo(this.ws,this.serviceId,this.draft,e,r);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===r&&(this.dialog={type:"compare",contract:e,index:r,...i})}shownCurrency(){return this.result?.currency??this.currency}formContext(e,r){let i=St(this.locale);return{category:e.category,taxPeriods:e.tax_periods,periods:r.contract!==void 0?e.contracts[r.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i,currency:this.shownCurrency()}}renderDialog(e,r){if(!this.dialog||!this.draft)return p;let i=this.draft;return qo(this.dialog,e,r,{t:this.t,locale:this.locale,ws:this.ws,serviceId:this.serviceId,gasUnit:this.result?.gas_unit??null,draft:i,saving:this.data.saving,stale:this.data.stale,formContext:o=>this.formContext(i,o),describe:o=>this.describeRef(o),close:()=>this.closeDialog(),formInput:o=>this.onFormInput(o),formSubmit:o=>this.onFormSubmit(o),dateDone:()=>{this.formDirty=!1,this.dialog=null},confirmDelete:o=>this.confirmDelete(o),followUp:(o,s)=>this.followUp(o,s),copyPeriod:(o,s)=>this.copyPeriod(o,s),save:()=>{this.save()},discard:()=>this.discard(),reload:()=>{this.load()}})}};function xa(t){return t?.category??"other"}T("household-contracts-service",nr);var gt=["contracts","costs"];function Ko(t){let n=(t??"").split("/").filter(Boolean)[0];if(!n)return null;try{return decodeURIComponent(n)}catch{return null}}var ir=class extends k{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.ws=null;this.locale="en";this.currency=void 0;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[E,_`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=Er(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}shouldUpdate(e){return e.has("hass")?this.readContext()||e.size>1:!0}readContext(){let e=this.hass;if(!e)return!1;let r=e.language??gn(e);Ir(this.loadedLanguage,r)&&(this.loadedLanguage=r,this.loadTranslations(r));let i=!1;(!this.ws||this.ws.connection!==e.connection||this.ws.language!==e.language)&&(this.ws=_r(()=>this.hass),i=!0);let o=gn(e);o!==this.locale&&(this.locale=o,i=!0);let s=e.config?.currency;return s!==this.currency&&(this.currency=s,i=!0),i}willUpdate(e){e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let r=await this.hass.loadBackendTranslation?.("config_panel",te);if(this.loadedLanguage!==e)return;this.localize=r??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=Ko(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(Wr(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),rr(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let r=this.pathOf(this.serviceId);if(e!==r&&this.dirty){this.pendingPath=e;return}rr(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=Ko(e.slice(this.basePath().length))),rr(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.composedPath().find(s=>s instanceof HTMLAnchorElement&&s.hasAttribute("href"));if(!r)return;let i=r.getAttribute("href");if(!Vr(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:r.target}))return;e.preventDefault(),e.stopPropagation();let o=new URL(i,window.location.origin);this.pendingPath=o.pathname+o.search+o.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let r=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!r)return;e.preventDefault();let i=(gt.indexOf(this.tab)+r+gt.length)%gt.length;this.tab=gt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let r=this.t;return c`<div role="tablist" aria-label=${r("panel.title")} @keydown=${this.onTabKey}>
        ${gt.map(i=>c`<button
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
        ${this.narrow?c`<button class="icon" aria-label=${e("panel.menu")} @click=${this.toggleMenu}>${M(pi)}</button>`:p}
        ${this.serviceId?c`<button class="icon" aria-label=${e("panel.back")} @click=${()=>this.go(this.basePath())}>${M(mi)}</button>`:p}
        <h1>${e("panel.title")}</h1>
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
            ></household-contracts-service>`:this.renderStart(r)}
      </main>
      ${this.pendingPath?Ce({heading:e("leave.title"),body:c`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),danger:!0,t:e,onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):p}
    `}};function rr(t,n=!1){n?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}T("household-contracts-panel",ir);export{ir as HouseholdContractsPanel,gt as TABS,rr as navigate,Ko as serviceOf};
