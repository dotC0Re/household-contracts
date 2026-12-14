/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var Ct=globalThis,St=Ct.ShadowRoot&&(Ct.ShadyCSS===void 0||Ct.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,mn=Symbol(),_r=new WeakMap,tt=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==mn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(St&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=_r.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&_r.set(e,t))}return t}toString(){return this.cssText}},Rt=n=>new tt(typeof n=="string"?n:n+"",void 0,mn),x=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((r,i,o)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[o+1],n[0]);return new tt(e,n,mn)},xr=(n,t)=>{if(St)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),i=Ct.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,n.appendChild(r)}},hn=St?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return Rt(e)})(n):n;var{is:Zo,defineProperty:Qo,getOwnPropertyDescriptor:es,getOwnPropertyNames:ts,getOwnPropertySymbols:ns,getPrototypeOf:rs}=Object,Et=globalThis,wr=Et.trustedTypes,is=wr?wr.emptyScript:"",os=Et.reactiveElementPolyfillSupport,nt=(n,t)=>n,fn={toAttribute(n,t){switch(t){case Boolean:n=n?is:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},Cr=(n,t)=>!Zo(n,t),kr={attribute:!0,type:String,converter:fn,reflect:!1,useDefault:!1,hasChanged:Cr};Symbol.metadata??=Symbol("metadata"),Et.litPropertyMetadata??=new WeakMap;var ee=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=kr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&Qo(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){let{get:i,set:o}=es(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);o?.call(this,s),this.requestUpdate(t,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??kr}static _$Ei(){if(this.hasOwnProperty(nt("elementProperties")))return;let t=rs(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(nt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(nt("properties"))){let e=this.properties,r=[...ts(e),...ns(e)];for(let i of r)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let i of r)e.unshift(hn(i))}else t!==void 0&&e.push(hn(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xr(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:fn).toAttribute(e,r.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=r.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:fn;this._$Em=i;let a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,r,i=!1,o){if(t!==void 0){let s=this.constructor;if(i===!1&&(o=this[t]),r??=s.getPropertyOptions(t),!((r.hasChanged??Cr)(o,e)||r.useDefault&&r.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:o},s){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),o!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,o]of r){let{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};ee.elementStyles=[],ee.shadowRootOptions={mode:"open"},ee[nt("elementProperties")]=new Map,ee[nt("finalized")]=new Map,os?.({ReactiveElement:ee}),(Et.reactiveElementVersions??=[]).push("2.1.2");var xn=globalThis,Sr=n=>n,Tt=xn.trustedTypes,Rr=Tt?Tt.createPolicy("lit-html",{createHTML:n=>n}):void 0,Ir="$lit$",ce=`lit$${Math.random().toFixed(9).slice(2)}$`,Pr="?"+ce,ss=`<${Pr}>`,xe=document,it=()=>xe.createComment(""),ot=n=>n===null||typeof n!="object"&&typeof n!="function",wn=Array.isArray,as=n=>wn(n)||typeof n?.[Symbol.iterator]=="function",gn=`[ 	
\f\r]`,rt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Er=/-->/g,Tr=/>/g,$e=RegExp(`>|${gn}(?:([^\\s"'>=/]+)(${gn}*=${gn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ar=/'/g,Mr=/"/g,Fr=/^(?:script|style|textarea|title)$/i,kn=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),l=kn(1),L=kn(2),xa=kn(3),we=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Dr=new WeakMap,_e=xe.createTreeWalker(xe,129);function Or(n,t){if(!wn(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Rr!==void 0?Rr.createHTML(t):t}var ls=(n,t)=>{let e=n.length-1,r=[],i,o=t===2?"<svg>":t===3?"<math>":"",s=rt;for(let a=0;a<e;a++){let c=n[a],d,u,m=-1,h=0;for(;h<c.length&&(s.lastIndex=h,u=s.exec(c),u!==null);)h=s.lastIndex,s===rt?u[1]==="!--"?s=Er:u[1]!==void 0?s=Tr:u[2]!==void 0?(Fr.test(u[2])&&(i=RegExp("</"+u[2],"g")),s=$e):u[3]!==void 0&&(s=$e):s===$e?u[0]===">"?(s=i??rt,m=-1):u[1]===void 0?m=-2:(m=s.lastIndex-u[2].length,d=u[1],s=u[3]===void 0?$e:u[3]==='"'?Mr:Ar):s===Mr||s===Ar?s=$e:s===Er||s===Tr?s=rt:(s=$e,i=void 0);let g=s===$e&&n[a+1].startsWith("/>")?" ":"";o+=s===rt?c+ss:m>=0?(r.push(d),c.slice(0,m)+Ir+c.slice(m)+ce+g):c+ce+(m===-2?a:g)}return[Or(n,o+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},st=class n{constructor({strings:t,_$litType$:e},r){let i;this.parts=[];let o=0,s=0,a=t.length-1,c=this.parts,[d,u]=ls(t,e);if(this.el=n.createElement(d,r),_e.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=_e.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Ir)){let h=u[s++],g=i.getAttribute(m).split(ce),f=/([.?@])?(.*)/.exec(h);c.push({type:1,index:o,name:f[2],strings:g,ctor:f[1]==="."?vn:f[1]==="?"?yn:f[1]==="@"?$n:Ie}),i.removeAttribute(m)}else m.startsWith(ce)&&(c.push({type:6,index:o}),i.removeAttribute(m));if(Fr.test(i.tagName)){let m=i.textContent.split(ce),h=m.length-1;if(h>0){i.textContent=Tt?Tt.emptyScript:"";for(let g=0;g<h;g++)i.append(m[g],it()),_e.nextNode(),c.push({type:2,index:++o});i.append(m[h],it())}}}else if(i.nodeType===8)if(i.data===Pr)c.push({type:2,index:o});else{let m=-1;for(;(m=i.data.indexOf(ce,m+1))!==-1;)c.push({type:7,index:o}),m+=ce.length-1}o++}}static createElement(t,e){let r=xe.createElement("template");return r.innerHTML=t,r}};function De(n,t,e=n,r){if(t===we)return t;let i=r!==void 0?e._$Co?.[r]:e._$Cl,o=ot(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(n),i._$AT(n,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(t=De(n,i._$AS(n,t.values),i,r)),t}var bn=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??xe).importNode(e,!0);_e.currentNode=i;let o=_e.nextNode(),s=0,a=0,c=r[0];for(;c!==void 0;){if(s===c.index){let d;c.type===2?d=new at(o,o.nextSibling,this,t):c.type===1?d=new c.ctor(o,c.name,c.strings,this,t):c.type===6&&(d=new _n(o,this,t)),this._$AV.push(d),c=r[++a]}s!==c?.index&&(o=_e.nextNode(),s++)}return _e.currentNode=xe,i}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},at=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=De(this,t,e),ot(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==we&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):as(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&ot(this._$AH)?this._$AA.nextSibling.data=t:this.T(xe.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=st.createElement(Or(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new bn(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(t){let e=Dr.get(t.strings);return e===void 0&&Dr.set(t.strings,e=new st(t)),e}k(t){wn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let o of t)i===e.length?e.push(r=new n(this.O(it()),this.O(it()),this,this.options)):r=e[i],r._$AI(o),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=Sr(t).nextSibling;Sr(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Ie=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(t,e=this,r,i){let o=this.strings,s=!1;if(o===void 0)t=De(this,t,e,0),s=!ot(t)||t!==this._$AH&&t!==we,s&&(this._$AH=t);else{let a=t,c,d;for(t=o[0],c=0;c<o.length-1;c++)d=De(this,a[r+c],e,c),d===we&&(d=this._$AH[c]),s||=!ot(d)||d!==this._$AH[c],d===p?t=p:t!==p&&(t+=(d??"")+o[c+1]),this._$AH[c]=d}s&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},vn=class extends Ie{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},yn=class extends Ie{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},$n=class extends Ie{constructor(t,e,r,i,o){super(t,e,r,i,o),this.type=5}_$AI(t,e=this){if((t=De(this,t,e,0)??p)===we)return;let r=this._$AH,i=t===p&&r!==p||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,o=t!==p&&(r===p||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},_n=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){De(this,t)}};var cs=xn.litHtmlPolyfillSupport;cs?.(st,at),(xn.litHtmlVersions??=[]).push("3.3.3");var Lr=(n,t,e)=>{let r=e?.renderBefore??t,i=r._$litPart$;if(i===void 0){let o=e?.renderBefore??null;r._$litPart$=i=new at(t.insertBefore(it(),o),o,void 0,e??{})}return i._$AI(n),i};var Cn=globalThis,T=class extends ee{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Lr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return we}};T._$litElement$=!0,T.finalized=!0,Cn.litElementHydrateSupport?.({LitElement:T});var ds=Cn.litElementPolyfillSupport;ds?.({LitElement:T});(Cn.litElementVersions??=[]).push("4.2.2");var J="household_contracts";function Sn(n){let t=n?.code;return typeof t=="string"&&t!==""?t:"unknown_error"}var us=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function At(n,t){return{codes:Object.fromEntries(t.map(e=>[e,`${n}.${e}`])),other:`${n}.other`}}function F(n,t,e={}){let r=Sn(n),i=e.codes?.[r];return i?t(i):us.includes(r)?t(`error.${r}`):t(e.other??"error.other",{message:ps(n)})}function ps(n){return n?.message??String(n)}function Mt(n){return n.callWS({type:`${J}/overview`})}function Br(n,t){return n.callWS({type:`${J}/service`,service_id:t})}function lt(n){return n.language?{language:n.language}:{}}function Nr(n,t,e){return n.callWS({type:`${J}/validate`,service_id:t,data:e,...lt(n)})}function Ur(n,t,e,r){return n.callWS({type:`${J}/save`,service_id:t,data:e,revision:r,...lt(n)})}function qr(n,t){return n.callWS({type:`${J}/costs`,year:t,...lt(n)})}function Hr(n,t,e,r){return n.callWS({type:`${J}/compare_offer`,service_id:t,offer:e,...r===null?{}:{consumption:r},...lt(n)})}function Dt(n,t,e,r){return n.callWS({type:`${J}/compare_bill`,service_id:t,contract_id:e,bill:r,...lt(n)})}function zr(n,t){return n.connection.subscribeMessage(t,{type:`${J}/subscribe`})}function M(n,t){customElements.get(n)||customElements.define(n,t)}var ms="component.household_contracts.config_panel.";function Kr(n){return(t,e)=>(n?n(ms+t,e):"")||t}function Vr(n,t){return!!t&&n!==t}function ke(n,t,e){if(e===1){let r=t.lastIndexOf("."),i=`${t.slice(0,r)}_one${t.slice(r)}`,o=n(i,{count:e});if(o!==i)return o}return n(t,{count:e})}var Pe="2000-01-01",Fe="2099-12-31";var Rn=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],hs=new Set(["electricity","electricity_feed_in","gas","heat","water"]),jr=new Set(["internet","mobile"]),It=["indefinite","fixed","none"],Pt=["days","weeks","months"],Ft=["full","restricted","energy_only","fixed_price"],Yr=["energy_de","telecom_de","window","none"],Xr=["keep","switched","cancelled"],Gr=["increase","decrease","terms"],Wr=["unit_price","base_fee","metering","grid_reduction","other_fixed"],fs=["per_day","per_month","per_year"],Jr=[1,2,3,6,12],Oe=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"];function B(n){return hs.has(n)}function Ce(n){return n==="unit_price"?["per_unit"]:fs}function te(n){return B(n)?Wr:Wr.filter(t=>t!=="unit_price")}function En(n){return n?.locale?.language||n?.language||"en"}function v(n,t){if(!n)return"–";let e=new Date(`${n}T00:00:00Z`);return Number.isNaN(e.getTime())?n:new Intl.DateTimeFormat(t,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function E(n,t,e,r=2){if(n==null||n==="")return"–";let i=typeof n=="number"?n:Number(n);if(!Number.isFinite(i))return String(n);let o={minimumFractionDigits:Math.min(2,r),maximumFractionDigits:r};t&&(o.style="currency",o.currency=t);try{return new Intl.NumberFormat(e,o).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(i)}}function Le(n){return new Intl.NumberFormat(n).formatToParts(1.5).find(t=>t.type==="decimal")?.value??"."}function Ot(n,t,e){return E(n,t,e,0).replace(/[.,]00(?=\D*$)/,"")}function re(n,t){return[n,t].filter(Boolean).join(" ")||"–"}function N(n,t){if(n==null||n==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(n);if(!e)return n;let r=new Intl.NumberFormat(t).formatToParts(1234.5),i=r.find(a=>a.type==="group")?.value??",",o=r.find(a=>a.type==="decimal")?.value??".",s=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${s}${e[3]?o+e[3]:""}`}function ct(n,t="short"){let e=new Intl.DateTimeFormat(n,{month:t,timeZone:"UTC"});return Array.from({length:12},(r,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function Be(n,t){return n===null?"":new Intl.NumberFormat(t,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(n/100)}function z(n,t,e){if(n===null)return"–";let r=E(Math.abs(n),t,e);return Math.abs(n)<.005?r:`${n>0?"+":"−"}${r}`}function Se(n,t,e){if(n===null)return"–";let r=Math.abs(n)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(n);return t?`${i} ${t}`:i}function Qr(n,t){if(!t.dirty||!n||t.target&&t.target!=="_self")return!1;let e;try{e=new URL(n,t.origin)}catch{return!1}return e.origin!==t.origin?!1:Zr(e.pathname)!==Zr(t.currentPath)}function ei(n,t,e){return n&&t!==null&&t!==e}function Zr(n){return n.length>1&&n.endsWith("/")?n.slice(0,-1):n}var Bt=`(max-width: ${599.98}px)`;function ti(){return typeof matchMedia=="function"&&matchMedia(Bt).matches}var Lt=class{constructor(t){this.narrow=ti();this.query=null;this.onChange=()=>{let t=ti();t!==this.narrow&&(this.narrow=t,this.host.requestUpdate())};this.host=t,t.addController(this)}hostConnected(){typeof matchMedia=="function"&&(this.query=matchMedia(Bt),this.query.addEventListener("change",this.onChange),window.addEventListener("resize",this.onChange),this.onChange())}hostDisconnected(){this.query?.removeEventListener("change",this.onChange),window.removeEventListener("resize",this.onChange),this.query=null}};var D=x`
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
  @media ${Rt(Bt)} {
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
`;function S(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)?n:null}function b(n){return typeof n=="number"&&Number.isFinite(n)?n:typeof n=="string"&&n.trim()!==""&&Number.isFinite(Number(n))?Number(n):null}function U(n){return b(n)??0}function _(n){return typeof n=="string"&&n!==""?n:null}function ni(n){let t=_(n);return t&&t.startsWith("/")&&!t.startsWith("//")&&!t.startsWith("/\\")?t:null}function Nt(n,t=4){if(!(n>0))return 1;let e=n/t,r=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(o=>o*r>=e)??10)*r}function Ut(n){let t="",e=!1;for(let r of n){if(!r){e=!1;continue}t+=`${e?"L":"M"}${r.x} ${r.y}`,e=!0}return t}var ri=["energy_water","telecommunication","insurance","other"],Pn="electricity_feed_in",Fn={contract:0,price:0,meter:0};function On(n){return B(n)?"energy_water":jr.has(n)?"telecommunication":n==="insurance"?"insurance":"other"}function H(n,t,e=1){return n===null&&t===null?null:(n??0)+e*(t??0)}function bs(n){return{contract:U(n.days_without_contract),price:U(n.days_without_price),meter:U(n.days_without_meter)}}function ii(n){return n.reduce((t,e)=>({contract:t.contract+e.contract,price:t.price+e.price,meter:t.meter+e.meter}),Fn)}function oi(n){return n.contract+n.price+n.meter>0}function pt(n,t,e=Fn){if(!n)return null;let r=b(n.fixed),i=b(n.consumption_costs),o=b(n.bonuses),s=b(n.total)??H(r,i),a=b(n.total_after_bonuses)??(s===null?null:s+(t?1:-1)*(o??0));return{fixed:r,consumptionCosts:i,bonuses:o,total:s,totalAfterBonuses:a,consumption:b(n.consumption),complete:typeof n.complete=="boolean"?n.complete:!oi(e),missing:e}}function si(n,t,e,r,i){let o=b(e)??H(n.total,b(t?.total)),s=o===null||n.total===null?0:o-n.total;return{fixed:H(n.fixed,b(t?.fixed)),consumptionCosts:H(n.consumptionCosts,b(t?.consumption_costs)),bonuses:n.bonuses,total:o,totalAfterBonuses:b(r)??H(n.totalAfterBonuses,s),consumption:H(n.consumption,b(t?.consumption)),complete:i,missing:n.missing}}var mt={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Fn};function ut(n,t=[]){if(n.every(r=>r===null))return null;let e=mt;return n.forEach((r,i)=>{let o=r??{...mt,complete:!1},s=t[i]??1;e={fixed:H(e.fixed,o.fixed,s),consumptionCosts:H(e.consumptionCosts,o.consumptionCosts,s),bonuses:H(e.bonuses,o.bonuses),total:H(e.total,o.total,s),totalAfterBonuses:H(e.totalAfterBonuses,o.totalAfterBonuses,s),consumption:H(e.consumption,o.consumption,s),complete:e.complete&&o.complete,missing:ii([e.missing,o.missing])}}),e}function Tn(n,t=[]){return{expectedBonuses:n.reduce((e,r)=>e+r.expectedBonuses,0),year:ut(n.map(e=>e.year),t)??mt,soFar:ut(n.map(e=>e.soFar),t),previous:ut(n.map(e=>e.previous),t),previousSoFar:ut(n.map(e=>e.previousSoFar),t)}}function qt(n){return typeof n=="number"?n:Number(String(n).slice(5,7))}function Ln(n,t){let e=n.kind==="mixed"||n.kind==="projected"?n.kind:"actual",r=bs(n),i={...pt(n,t,r)??mt,complete:!oi(r)},o=typeof n.complete=="boolean"?n.complete:i.complete,s=n.projected??null;return{month:qt(n.month),kind:e,actual:i,figures:si(i,s,n.expected_total,n.expected_total_after_bonuses,o),consumption:H(i.consumption,b(s?.consumption)),projection:s?.projection??null,previous:pt(n.previous,t)}}function vs(n,t){let e=n.income??n.category===Pn,r=(n.months??[]).map(u=>Ln(u,e)).sort((u,m)=>u.month-m.month),i=ii(r.map(u=>u.actual.missing)),o=n.total??null,s=pt(o,e,i)??ut(r.map(u=>u.actual))??mt,a=t?si(s,o?.projected,o?.expected_total,o?.expected_total_after_bonuses,s.complete):s,c=t?{...s,complete:r.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(n.bonuses_expected??[]).reduce((u,m)=>u+U(m.amount),0);return{id:n.service_id,name:n.name,category:n.category,group:e?"income":n.group??On(n.category),unit:n.unit??null,meter:n.meter??r.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:t?b(o?.bonuses_expected)??d:0,soFar:c,previous:pt(o?.previous,e),previousSoFar:t?pt(o?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:b(n.average_unit_price),incompleteMonths:b(n.incomplete_months)??b(o?.incomplete_months)??r.filter(u=>!u.figures.complete).length,months:r}}function ai(n){let t=!!n.current,e=(n.services??[]).map(h=>vs(h,t)),r=(h,g)=>h.name.localeCompare(g.name),i=(h,g)=>({key:h,rows:g.sort(r),...Tn(g)}),o=h=>{let g=ri.indexOf(h);return g<0?ri.length:g},s=new Map;for(let h of e.filter(g=>!g.income))s.set(h.group,[...s.get(h.group)??[],h]);let a=[...s.entries()].sort(([h],[g])=>o(h)-o(g)).map(([h,g])=>i(h,g)),c=e.filter(h=>h.income),d=c.length?i("income",c):null,u=Tn(a),m=d?Tn([u,d],[1,-1]):u;return{year:n.year,today:n.today,currency:n.currency??void 0,current:t,firstYear:Math.min(b(n.first_year)??n.year,n.year),blocks:a,income:d,costs:u,net:m,services:e,errors:n.errors??[]}}function Ue(n,t){return n?t==="after"?n.totalAfterBonuses:n.total:null}function ht(n,t,e){let r=Ue(n,e),i=Ue(t,e);if(r===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let o=r-i;return{previous:i,delta:o,percent:Math.abs(i)<.005?null:o/Math.abs(i)*100,complete:!!(n?.complete&&t?.complete)}}function li(n,t){let e=[];for(let r=t;r>=Math.min(n,t);r-=1)e.push(r);return e}function de(n,t,e=0,r=!1){if(!t||t.complete)return"";let i=[];return r&&i.push(n("costs.missing.projection")),t.missing.contract&&i.push(ke(n,"costs.missing.contract",t.missing.contract)),t.missing.price&&i.push(ke(n,"costs.missing.price",t.missing.price)),t.missing.meter&&i.push(ke(n,"costs.missing.meter",t.missing.meter)),!i.length&&e&&i.push(ke(n,"costs.missing.months",e)),i.length||i.push(n("costs.missing.other")),`${n("costs.incomplete")}: ${i.join(", ")}`}function ci(n,t){let e=t?n.services.filter(i=>i.id===t):n.services,r=[];for(let i=1;i<=12;i+=1){let o=0,s=0,a=0,c=null,d=null,u="actual",m=!0;for(let h of e){let g=h.months.find($=>$.month===i);if(!g)continue;(g.kind==="projected"||g.kind==="mixed"&&u==="actual")&&(u=g.kind),m&&=g.figures.complete,h.income?a+=g.figures.total??0:(o+=g.figures.fixed??0,s+=g.figures.consumptionCosts??0);let f=g.previous?.total;f!=null&&(h.income?d=(d??0)+f:c=(c??0)+f)}e.every(h=>h.income)&&d!==null&&(c=-d),r.push({month:i,fixed:o,consumption:s,income:a,previous:c,kind:u,complete:m})}return r}function di(n,t=720,e=260){let r=64,i=12,o=24,s=t-r-8,a=e-i-o,c=Math.max(0,...n.map(C=>Math.max(C.fixed+C.consumption,C.previous??0))),d=Math.min(0,...n.map(C=>Math.min(-C.income,C.previous??0))),u=Nt(c-d||1),m=Math.max(u,Math.ceil(c/u-1e-9)*u),h=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,g=a/(m-h),f=C=>i+(m-C)*g,$=[];for(let C=Math.ceil(h/u-1e-9)*u;C<=m+u/2;C+=u)$.push({value:q(C)||0,y:q(f(C))});let k=s/12,O=Math.max(4,k*.6),ye=n.map((C,G)=>{let y=q(r+G*k+(k-O)/2),R=f(Math.max(0,C.fixed)),w=f(Math.max(0,C.fixed)+Math.max(0,C.consumption));return{month:C.month,x:y,width:q(O),fixed:{y:q(R),height:q(f(0)-R)},consumption:{y:q(w),height:q(R-w)},income:{y:q(f(0)),height:q(f(-Math.max(0,C.income))-f(0))},hatched:C.kind!=="actual",mixed:C.kind==="mixed"}}),Me=n.map((C,G)=>C.previous===null?null:{x:q(r+G*k+k/2),y:q(f(C.previous))});return{width:t,height:e,left:r,top:i,plotWidth:s,plotHeight:a,zero:q(f(0)),ticks:$,bars:ye,line:Me}}function q(n){return Math.round(n*100)/100}var ui=x`
  .chart .fixed {
    fill: var(--hc-cost-fixed-color, var(--accent-color, #ff9800));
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
`;function Bn(n,t,e,r,i){return t.height<=0?p:L`<rect class=${r} x=${n} y=${t.y} width=${e} height=${t.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function Ht(n,t=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${n} x="0" y="0" width="18" height="12" mask=${t?"url(#hc-hatch)":p}></rect>
  </svg>`}function ys(){return L`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function pi(n){let{months:t,t:e,locale:r,currency:i}=n,o=di(t),s=ct(r),a=ct(r,"long"),c=f=>E(f,i,r),d=f=>Ot(f,i,r),u=t.some(f=>f.previous!==null),m=t.some(f=>f.kind!=="actual"),h=o.left+o.plotWidth,g=o.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:n.title})}</figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      <defs>${ys()}</defs>
      ${o.ticks.map(f=>L`<line class=${f.value===0?"axis":"grid"} x1=${o.left} x2=${h} y1=${f.y} y2=${f.y}></line>
          <text x=${o.left-6} y=${f.y+4} text-anchor="end">${d(f.value)}</text>`)}
      ${o.bars.map((f,$)=>L`<g>
          ${Bn(f.x,f.fixed,f.width,"fixed",f.hatched)}
          ${Bn(f.x,f.consumption,f.width,"consumption",f.hatched)}
          ${Bn(f.x,f.income,f.width,"income",f.hatched)}
          ${t[$].complete?p:L`<circle class="incomplete" cx=${f.x+f.width/2} cy=${Math.min(f.consumption.y,f.fixed.y,o.zero)-6} r="3"></circle>`}
          <text x=${o.left+$*g+g/2} y=${o.height-6} text-anchor="middle">${s[$]}</text>
        </g>`)}
      ${u?L`<path class="previous" d=${Ut(o.line)}></path>
          ${o.line.map(f=>f?L`<circle class="previous-dot" cx=${f.x} cy=${f.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${Ht("fixed")}${e("costs.column.fixed")}</li>
      <li>${Ht("consumption")}${e("costs.column.consumption_costs")}</li>
      ${n.hasIncome?l`<li>${Ht("income")}${e("costs.income")}</li>`:p}
      ${m?l`<li>${Ht("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${t.some(f=>!f.complete)?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle class="incomplete" cx="9" cy="6" r="3"></circle></svg>${e("costs.incomplete")}
          </li>`:p}
    </ul>
    <div class="visually-hidden">
    <table>
      <caption>${e("costs.chart.values",{name:n.title})}</caption>
      <thead>
        <tr>
          <th scope="col">${e("costs.column.month")}</th>
          <th scope="col">${e("costs.column.fixed")}</th>
          <th scope="col">${e("costs.column.consumption_costs")}</th>
          ${n.hasIncome?l`<th scope="col">${e("costs.income")}</th>`:p}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${t.map((f,$)=>l`<tr>
            <th scope="row">${a[$]}</th>
            <td>${c(f.fixed)}</td>
            <td>${c(f.consumption)}</td>
            ${n.hasIncome?l`<td>${c(f.income)}</td>`:p}
            <td>${c(f.previous)}</td>
            <td>${[e(`costs.kind.${f.kind}`),f.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var mi=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function hi(n){return`household-costs-${n}.csv`}function fi(n,t){let e=Le(t),r=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return $s(a).replace(".",e);let c=String(a),d=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},o=[mi.join(r)],s=[...n.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of s){let c=a.income??a.category===Pn,d=[...a.months??[]].sort((u,m)=>qt(u.month)-qt(m.month));for(let u of d){let m=Ln(u,c),h=u.projected??null,g=String(m.month).padStart(2,"0"),f={year:n.year,month:`${n.year}-${g}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??On(a.category),kind:m.kind,complete:m.figures.complete?"yes":"no",days:b(u.days),days_without_contract:b(u.days_without_contract),days_without_price:b(u.days_without_price),days_without_meter:b(u.days_without_meter),fixed:m.actual.fixed,consumption_costs:m.actual.consumptionCosts,consumption:m.actual.consumption,unit:a.unit??null,bonuses:m.actual.bonuses,total:m.actual.total,total_after_bonuses:m.actual.totalAfterBonuses,projected_fixed:b(h?.fixed),projected_consumption_costs:b(h?.consumption_costs),projected_consumption:b(h?.consumption),projection:h?.projection??null,expected_total:m.kind==="actual"?null:m.figures.total,expected_total_after_bonuses:m.kind==="actual"?null:m.figures.totalAfterBonuses,previous_total:m.previous?.total??null,previous_total_after_bonuses:m.previous?.totalAfterBonuses??null,currency:n.currency??null};o.push(mi.map($=>i(f[$])).join(r))}}return`${o.join(`\r
`)}\r
`}function $s(n){let t=n.toFixed(6).replace(/\.?0+$/,"");return t==="-0"?"0":t}var _s=/^(\d{4})-(\d{2})-(\d{2})$/;function qe(n){if(typeof n!="string")return!1;let t=_s.exec(n);return t?new Date(Date.UTC(+t[1],+t[2]-1,+t[3])).toISOString().slice(0,10)===n:!1}function Nn(n){let[t,e,r]=n.split("-").map(Number);return new Date(Date.UTC(t,e-1,r))}function gi(n){return n.toISOString().slice(0,10)}function P(n,t){let e=Nn(n);return e.setUTCDate(e.getUTCDate()+t),gi(e)}function Re(n,t){let[e,r,i]=n.split("-").map(Number),o=e*12+(r-1)+t,s=Math.floor(o/12),a=o-s*12,c=new Date(Date.UTC(s,a+1,0)).getUTCDate();return gi(new Date(Date.UTC(s,a,Math.min(i,c))))}function zt(n,t){return Math.round((Nn(t).getTime()-Nn(n).getTime())/864e5)}function ue(n=new Date){let t=n.getFullYear(),e=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${t}-${e}-${r}`}function Un(...n){let t=null;for(let e of n)e&&(t===null||e>t)&&(t=e);return t}function bi(...n){let t=null;for(let e of n)e&&(t===null||e<t)&&(t=e);return t}var Kt=x`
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
`;var Z=x`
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
`;var pe=x`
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
  .table-wrap {
    overflow-x: auto;
  }
`;var vi=["fixed","consumption_costs","bonuses","total"],xs=new Set(["unreadable","meter_unreadable","calculation_failed"]);function qn(n,t,e){return n?t==="fixed"?n.fixed:t==="consumption_costs"?n.consumptionCosts:t==="bonuses"?n.bonuses:Ue(n,e):null}var Hn=class extends T{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.currentYear=Number(ue().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[D,pe,Z,Kt,ui,x`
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
        gap: 8px;
        align-items: baseline;
      }
      .error-heading {
        margin: 0 0 4px;
      }
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let r=++this.request;this.loading=!0;try{let i=await qr(this.hass,e);if(r!==this.request)return;this.result=i,this.view=ai(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(o=>o.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(r!==this.request)return;this.error=i??new Error("unknown")}finally{r===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([fi(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),r=URL.createObjectURL(e),i=document.createElement("a");i.href=r,i.download=hi(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),0)}money(e){return E(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:p}render(){let e=this.t,r=this.view,i=li(r?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
      <div class="toolbar">
        <label>
          ${e("costs.year")}
          <select @change=${this.selectYear} .value=${String(this.year)}>
            ${i.map(o=>l`<option value=${o} ?selected=${o===this.year}>${o}</option>`)}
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
      ${this.loading?l`<p class="muted flush" role="status">${e("common.loading")}</p>`:p}
      ${this.error?l`<div class="card error-text" role="alert">${F(this.error,e)}</div>`:p}
      ${r&&!this.error?this.renderYear(r):p}
    </div>`}renderYear(e){let r=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${r("costs.no_services")}</p>`;let i=e.services.find(o=>o.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p class="error-heading">${r("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(o=>{let s=xs.has(o.code)?o.code:"other";return l`<li>${r(`costs.error.${s}`,{name:o.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?l`<p class="muted flush">
            ${r("costs.current_note",{date:v(e.today,this.locale)})}
          </p>`:p}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${r("costs.table_title",{year:e.year})}</h2>
        <div class="scroll">${this.renderTable(e)}</div>
      </section>
      ${i?this.renderMonths(e,i):p}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?r("costs.chart.service",{name:i.name}):r("costs.chart.household")}</h2>
          ${i?l`<button class="small" @click=${()=>this.selected=null}>${r("costs.chart.show_household")}</button>`:p}
        </div>
        ${pi({months:ci(e,i?.id??null),t:r,locale:this.locale,currency:e.currency,title:i?.name??r("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let r=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${r("costs.column.service")}</th>
          ${vi.map(o=>l`<th class="num" scope="col">
              ${r(`costs.column.${o}`)}
              ${o==="total"&&i?l`<span class="sub">${r("costs.so_far")} / ${r("costs.expected_year_end")}</span>`:p}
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
    </table>`}renderBlock(e,r,i,o,s=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${r.rows.map(a=>this.renderServiceRow(e,a))}
      ${r.rows.length>1?this.renderTotalRow(e,o,r,"subtotal",s):p}
    </tbody>`}renderServiceRow(e,r){let i=this.t,o=this.selected===r.id,s=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice;return l`<tr class=${o?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
          ${r.name}
        </button>
        ${r.meter&&s!==null?l`<span class="sub">
              ${Se(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:E(a,e.currency,this.locale,4),unit:r.unit??""})}`:p}
            </span>`:p}
        ${r.incompleteMonths?l`<span class="sub">${ke(i,"costs.months.incomplete",r.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,r,r.incompleteMonths,r.income)}
    </tr>`}renderTotalRow(e,r,i,o,s=!1){return l`<tr class=${o}>
      <th class="name" scope="row">${r}</th>
      ${this.renderFigures(e,i,0,s)}
    </tr>`}renderFigures(e,r,i,o){let s=this.t,a=this.basis,c=vi.map(m=>{let h=m==="total"?this.mark(de(s,e.current?r.soFar:r.year,i)):p;if(!e.current)return l`<td class="num">${this.money(qn(r.year,m,a))}${h}</td>`;let g=m==="total"?this.mark(de(s,r.year,i)):p,f=m==="bonuses"?r.expectedBonuses||null:qn(r.year,m,a),$=f===null?m==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${s(m==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(f)})}${g}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(qn(r.soFar,m,a))}${h}</span>
        ${$}
      </td>`});if(!e.current){let m=ht(r.year,r.previous,a);return l`${c}
        <td class="num">${this.money(m.previous)}${this.mark(de(s,r.previous))}</td>
        <td class="num">${this.renderDelta(m,o)}</td>`}let d=ht(r.soFar,r.previousSoFar,a),u=ht(r.year,r.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(de(s,r.previousSoFar))}</span>
        <span class="line sub">${s("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(de(s,r.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,o)}</span>
        <span class="line sub expected">${this.renderDelta(u,o)}</span>
      </td>`}renderDelta(e,r=!1){let i=this.t;if(e.delta===null)return l`–`;let o=r?-e.delta:e.delta,s=o>.005?"up":o<-.005?"down":"",a=Be(e.percent,this.locale);return l`<span class=${s}>${z(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?p:this.mark(i("costs.comparison_incomplete"))}`}renderMonths(e,r){let i=this.t,o=ct(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${i("costs.months_title",{name:r.name,year:e.year})}</h2>
        <button class="small" @click=${()=>this.selected=null}>${i("costs.close_months")}</button>
      </div>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="name" scope="col">${i("costs.column.month")}</th>
              <th class="num" scope="col">${i("costs.column.fixed")}</th>
              <th class="num" scope="col">${i("costs.column.consumption_costs")}</th>
              ${r.meter?l`<th class="num" scope="col">${i("costs.column.consumption")}</th>`:p}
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
      </div>
    </section>`}renderMonth(e,r,i){let o=this.t,s=this.basis,a=r.figures,c=r.kind!=="actual",d=c?"num expected":"num",u=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${i}
        ${c?l`<span class="sub expected">${o(`costs.kind.${r.kind}`)}</span>`:p}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${d}>${Se(r.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(Ue(a,s))}${this.mark(de(o,a,0,u))}</td>
      <td class="num">${this.money(Ue(r.previous,s))}${this.mark(de(o,r.previous))}</td>
      <td class="num">${this.renderDelta(ht(a,r.previous,s),e.income)}</td>
    </tr>`}};M("household-contracts-costs",Hn);var yi="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",$i="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",_i="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";function ft(n){return l`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${n}></path></svg>`}var ws=560,ks=860,zn=class extends T{constructor(){super();this.viewport=new Lt(this);this.heading="",this.open=!1,this.wide=!1,this.t=e=>e}static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0},t:{attribute:!1}}}static{this.styles=[D,x`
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
      :host([wide]) dialog {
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
    `]}get fullScreen(){return this.viewport.narrow}render(){return l`<dialog class=${this.fullScreen?"full":"window"} aria-labelledby="heading" @cancel=${this.onCancel}>
      <div class="frame">
        <header>
          <h2 id="heading">${this.heading}</h2>
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${ft(_i)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>
    </dialog>`}updated(e){if(!e.has("open"))return;let r=this.renderRoot.querySelector("dialog");r&&(this.open&&!r.open&&r.showModal(),!this.open&&r.open&&r.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(e){e.preventDefault(),this.cancel()}cancel(){this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};M("household-contracts-dialog",zn);function He(n){return l`<household-contracts-dialog open .heading=${n.heading} .t=${n.t??(t=>t)} @hc-dialog-cancel=${n.onCancel}>
    ${n.body}
    <button slot="footer" type="button" @click=${n.onCancel}>${n.cancel}</button>
    <button slot="footer" type="button" class=${n.danger?"primary danger":"primary"} @click=${n.onConfirm}>${n.confirm}</button>
  </household-contracts-dialog>`}function Vt(n){let t=S(n),e=t?b(t.balance):null;if(!t||e===null)return null;let r=t.warning==="shortfall"||t.warning==="surplus"?t.warning:null;return{balance:e,low:b(t.balance_low),high:b(t.balance_high),advances:b(t.advances),threshold:b(t.warning_threshold),drift:b(t.consumption_drift),warning:r,projection:_(t.projection),assumedPrices:t.assumed_prices===!0,periodStart:_(t.period_start),periodEnd:_(t.period_end)}}var xi="/config/integrations/integration/household_contracts",Kn=class extends T{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[D,Z,x`
      :host {
        display: block;
      }
      .page {
        gap: 20px;
      }
      section > h2 {
        margin-bottom: 8px;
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Mt(this.hass),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${F(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.result.services??[],i=Ss(r);return l`<div class="page">
      <div class="head">
        <p class="muted flush">${e("overview.intro")}</p>
        <a class="button" href=${Cs(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${r.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${i.map(([o,s])=>l`<section aria-labelledby="cat-${o}">
          <h2 id="cat-${o}">${e(`category.${o}`)}</h2>
          <div class="grid">${s.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let r=this.t,i=this.locale,o=this.result?.currency??this.hass?.config?.currency,s=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(g=>g!=="period_gap"&&g!=="contract_gap").length,u=e.price,m=u?.unit??null,h=Vt(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${g=>this.open(g,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?l`<span class="badge">${r("overview.meter")}</span>`:p}
      </div>
      <div class="badges">
        ${e.readable===!1?l`<span class="badge error">${r("overview.unreadable")}</span>`:s?p:l`<span class="badge warning">${r("overview.no_contract")}</span>`}
        ${c>0?l`<span class="badge error">${r("overview.gaps",{count:c})}</span>`:p}
        ${d>0?l`<span class="badge error">${r("overview.issues",{count:d})}</span>`:p}
        ${e.open_deadlines?l`<span class="badge">${r("overview.open_deadlines",{count:e.open_deadlines})}</span>`:p}
      </div>
      <dl>
        ${s?l`<dt>${r("overview.contract")}</dt>
              <dd>${re(s.supplier,s.tariff)}</dd>
              <dt>${r("overview.runs")}</dt>
              <dd>${v(s.start,i)} – ${s.end?v(s.end,i):r("contract.open_ended")}</dd>
              ${s.next_possible_end?l`<dt>${r("overview.next_possible_end")}</dt><dd>${v(s.next_possible_end,i)}</dd>`:p}
              ${s.guarantee_until?l`<dt>${r("contract.guarantee")}</dt><dd>${r("common.until_date",{date:v(s.guarantee_until,i)})}</dd>`:p}`:p}
        ${a?l`<dt>${r("overview.next_deadline")}</dt>
              <dd>${v(a.date,i)}, ${r(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${r("deadline.overdue")}</span>`:p}</dd>`:p}
        ${typeof u?.gross_per_unit=="number"?l`<dt>${r("overview.price_unit")}</dt><dd>${E(u.gross_per_unit,o,i,4)}${m?` / ${m}`:""}</dd>`:p}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${r("overview.price_year")}</dt><dd>${E(u.fixed_per_year,o,i)}</dd>`:p}
        ${h?l`<dt>${r("overview.balance")}</dt>
              <dd>
                ${E(h.balance,o,i)}
                ${h.low!==null&&h.high!==null?l`<br /><span class="muted">${r("billing.balance.between",{low:E(h.low,o,i),high:E(h.high,o,i)})}</span>`:p}
                ${h.warning?l`<br /><span class="badge warning">${r(`billing.warning.${h.warning}`)}</span>`:p}
              </dd>`:p}
      </dl>
    </a>`}open(e,r){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(r.service_id)}`},bubbles:!0,composed:!0})))}};function Cs(n){return n?`${xi}#config_entry=${encodeURIComponent(n)}`:xi}function Ss(n){let t=new Map;for(let r of n){let i=t.get(r.category)??[];i.push(r),t.set(r.category,i)}let e=r=>{let i=Rn.indexOf(r);return i<0?Rn.length:i};return[...t.entries()].sort(([r],[i])=>e(r)-e(i)).map(([r,i])=>[r,i.sort((o,s)=>o.name.localeCompare(s.name))])}M("household-contracts-overview",Kn);var wi=/^-?\d+(\.\d+)?$/;function K(n){if(!wi.test(n))return null;let t=n.startsWith("-"),e=t?n.slice(1):n,[r,i=""]=e.split("."),o=BigInt(r+i);return{coef:t?-o:o,scale:i.length}}function me(n){let t=n.coef<0n,e=(t?-n.coef:n.coef).toString(),r=n.scale;for(;r>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),r-=1;r>0&&e==="0"&&(r=0),e=e.padStart(r+1,"0");let i=e.slice(0,e.length-r),o=e.slice(e.length-r);return(t&&e.replace(/0/g,"")!==""?"-":"")+(o?`${i}.${o}`:i)}function ki(n){let t=K(n);if(t===null)return 0;let e=me(t),r=e.indexOf(".");return r<0?0:e.length-r-1}function ie(n){return 10n**BigInt(n)}function Vn(n,t,e){let r=n*ie(e),i=t;i<0n&&(r=-r,i=-i);let o=r<0n,s=o?-r:r,a=s/i,d=s%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:o?-a:a,scale:e}}function Rs(n,t){return n.scale<=t?n:Vn(n.coef,ie(n.scale),t)}function Ci(n,t,e=6){let r=K(n),i=K(t);if(r===null||i===null)return null;let o=ie(2+i.scale)+i.coef,s=r.coef*o,a=ie(r.scale+i.scale+2);return me(Vn(s,a,e))}function Si(n,t,e=10){let r=K(n),i=K(t);if(r===null||i===null)return null;let o=ie(2+i.scale)+i.coef;if(o===0n)return null;let s=r.coef*ie(2+i.scale),a=o*ie(r.scale);return me(Vn(s,a,e))}function gt(n){let t=n.trim().replace(/\s+/g,"").replace("−","-");if(t===""||(t.match(/[.,]/g)??[]).length>1)return null;let r=t.replace(",","."),i=r.startsWith(".")?`0${r}`:r.replace(/^-\./,"-0.");if(!wi.test(i))return null;let o=K(i);return o===null?null:me(o)}function Ri(n,t){let e=K(n),r=K(t);if(e===null||r===null)return null;let i=Math.max(e.scale,r.scale),o=e.coef*ie(i-e.scale),s=r.coef*ie(i-r.scale);return o===s?0:o<s?-1:1}function ze(n,t=6){let e=K(n);return e===null?n:me(Rs(e,t))}function Es(n){return n.first_term_end?n.first_term_end:n.minimum_term&&n.start?P(Re(n.start,n.minimum_term),-1):null}function V(n){return n.end?n.end:n.renewal==="none"?Es(n):null}function Ei(n,t){let e=V(n);return!!(t&&e&&t>e)}function Ti(n,t){let e=V(n);return!e||!t.valid_from?!1:(t.in_arrears?Re(t.valid_from,-(t.interval_months??1)):t.valid_from)>e}function Ke(n,t){if(!t)return null;let e=null;for(let r of n)r.valid_from<=t&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e?e.rate:null}function Ve(n,t){let e=n.taxed!==!1;if(n.includes_tax&&n.gross!==void 0)return e?{net:t===null?null:Si(n.gross,t),gross:n.gross}:{net:n.gross,gross:n.gross};let r=n.net??null;return r===null?{net:null,gross:null}:e?{net:r,gross:t===null?null:Ci(r,t,6)}:{net:r,gross:r}}function Wn(n){return n.contracts.map((t,e)=>({start:t.start??"",index:e})).sort((t,e)=>t.start<e.start?-1:t.start>e.start?1:t.index-e.index).map(t=>t.index)}function jn(n,t){let e=Wn(n);if(e.length===0)return null;let r=null;for(let i of e)n.contracts[i].start<=t&&(r=i);return r??e[0]}function Ts(n,t){if(!n.start||n.start>t)return!1;let e=V(n);return!e||t<=e}function jt(n,t){let e=null;return n.contracts.forEach((r,i)=>{Ts(r,t)&&(e===null||r.start>n.contracts[e].start)&&(e=i)}),e}function bt(n,t){if(!t)return null;let e=n.contracts.findIndex(r=>r.contract_key===t);return e>=0?e:null}var Ai=["price_period","notice","bonus","advance","bill"],We={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function vt(n){return Ai.includes(n.kind)?`contract:${n.contract}/${n.kind}:${n.index}`:`${n.kind}:${n.index}`}function I(n){return JSON.parse(JSON.stringify(n))}function Yt(n){return Array.isArray(n)?`[${n.map(Yt).join(",")}]`:n!==null&&typeof n=="object"?`{${Object.entries(n).filter(([,e])=>e!==void 0).sort(([e],[r])=>e<r?-1:e>r?1:0).map(([e,r])=>`${JSON.stringify(e)}:${Yt(r)}`).join(",")}}`:JSON.stringify(n)??"null"}function Mi(n,t){return n===null||t===null?!1:Yt(n)!==Yt(t)}function Di(n){return{...n,price_periods:n.price_periods??[],notices:n.notices??[],bonuses:n.bonuses??[],advances:n.advances??[],bills:n.bills??[]}}function Ii(n){let t=I(n);return t.tax_periods=t.tax_periods??[],t.conversion_periods=t.conversion_periods??[],t.contracts=(t.contracts??[]).map(Di),t}function Yn(n,t){let e=We[t.kind];if(Ai.includes(t.kind)){let r=n.contracts[t.contract??-1];if(!r)throw new RangeError(`no contract ${t.contract}`);return r[e]}return n[e]}function Ee(n,t){try{return Yn(n,t)[t.index]}catch{return}}function oe(n,t,e){let r=I(n),i=Yn(r,t),o=t.kind==="contract"?Di(e):e,s=t.index;return s<0||s>=i.length?(i.push(I(o)),s=i.length-1):i[s]=I(o),{data:r,ref:{...t,index:s}}}function Pi(n,t){let e=Ee(n,t);if(!e)return{};if(t.kind==="contract"){let r=e;return{price_periods:r.price_periods.length,notices:r.notices.length,bonuses:r.bonuses.length,advances:r.advances.length,bills:(r.bills??[]).length}}if(t.kind==="price_period"){let r=e,i=n.contracts[t.contract??-1],o=r.period_id?i.notices.filter(s=>s.period_id===r.period_id).length:0;return{components:r.components.length,linked_notices:o}}return{}}function Fi(n,t){let e=I(n),r=Yn(e,t),[i]=r.splice(t.index,1);if(t.kind==="price_period"&&i){let o=i.period_id;if(o)for(let s of e.contracts[t.contract??-1].notices)s.period_id===o&&(s.period_id=null)}return e}var As=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Oi(n){return!V(n)}function Ms(n,t){let e=t??V(n);if(!e)throw new Error("end_required");let r={supplier:n.supplier,start:P(e,1),renewal:n.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of As){let o=n[i];o!=null&&(r[i]=I(o))}return r}function Li(n,t,e){let r=I(n),i=r.contracts[t];if(!i)throw new RangeError(`no contract ${t}`);if(!V(i)){if(!e)throw new Error("end_required");i.end=e}let o=Ms(i),s=oe(r,{kind:"contract",index:-1},o);return r=s.data,{data:r,ref:s.ref}}function Ds(n,t){return{valid_from:t,valid_to:null,components:n.components.map(r=>{let{gross:i,includes_tax:o,...s}=I(r);return r.includes_tax&&r.gross!==void 0?{...s,gross:r.gross,includes_tax:!0}:s}),source_ref:null}}function Bi(n,t,e,r){let i=Ee(n,{kind:"price_period",contract:t,index:e});if(!i)throw new RangeError(`no price period ${e}`);return oe(n,{kind:"price_period",contract:t,index:-1},Ds(i,r))}function Xn(n,t,e){let r=Ve(n,e);return(t==="gross"?r.gross:r.net)??""}function Ni(n,t,e,r){let i=gt(e);if(i===null)return null;let{net:o,gross:s,includes_tax:a,...c}=n;return gt(Xn(n,t,r))===i?I(n):t==="gross"&&n.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function Gn(n){let t=I(n);for(let e of t.contracts)for(let r of e.price_periods)r.components=r.components.map(i=>{let{gross:o,includes_tax:s,net:a,...c}=i;return s&&o!==void 0?{...c,gross:o,includes_tax:!0}:a===void 0?c:{...c,net:a}});return t}function je(n,t){let e=n.trim();return{value:e===""?null:e,problem:t!==void 0&&e.length>t?"text_too_long":null}}function Ye(n){let t=n.trim();return t===""?{value:null,problem:null}:{value:t,problem:qe(t)?null:"invalid_value"}}function Xe(n,t=0,e=Number.MAX_SAFE_INTEGER){let r=n.trim();if(r==="")return{value:null,problem:null};if(!/^\d+$/.test(r))return{value:null,problem:"invalid_value"};let i=Number(r);return{value:i,problem:i<t||i>e?"invalid_value":null}}function se(n,t){return n==null?"":String(n).replace(".",t)}function he(n,t="any"){if(n.trim()==="")return{value:null,problem:null};let e=gt(n.trim());if(e===null)return{value:null,problem:"invalid_value"};if(ki(e)>6)return{value:e,problem:"too_many_decimals"};let r=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return t==="min0"&&r&&!i||t==="positive"&&(r||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Te={name:"source_ref",type:"text",max:200},Xt={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},Te],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},Te],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:It},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:n=>n.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:n=>n.renewal==="fixed"},{name:"guarantee_type",type:"select",options:Ft,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:Yr,empty:!0},{name:"special_window",type:"duration",visible:n=>n.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:Xr,empty:!0},{name:"lead_days",type:"lead_days"},Te],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},Te],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:Gr},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},Te],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},Te],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:Jr},{name:"in_arrears",type:"boolean"},Te],bill:[]};function Ui(n,t={}){let e=t.day??"";switch(n){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function qi(n,t,e="."){let r={},i=t;for(let o of Xt[n]){let s=i[o.name];switch(o.type){case"boolean":r[o.name]=s===!0;break;case"tristate":r[o.name]=s===!0?"yes":s===!1?"no":"";break;case"decimal":r[o.name]=se(s,e);break;case"duration":{let a=s;r[o.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=s??{};r[o.name]=Object.fromEntries(Oe.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:r[o.name]=s==null?"":String(s)}}return r}function Ps(n,t){return n.visible?n.visible(t):!0}function Hi(n,t,e){let r=I(t),i=[],o=(s,a)=>(a.problem&&i.push({field:s,code:a.problem}),a.value);for(let s of Xt[n]){if(s.type==="components")continue;if(!Ps(s,e)){r[s.name]=null;continue}let a=e[s.name];switch(s.type){case"text":r[s.name]=o(s.name,je(String(a??""),s.max));break;case"date":r[s.name]=o(s.name,Ye(String(a??"")));break;case"integer":r[s.name]=o(s.name,Xe(String(a??""),s.min,s.max));break;case"decimal":r[s.name]=o(s.name,he(String(a??"")));break;case"select":{let c=String(a??""),d=s.options?.find(u=>String(u)===c);r[s.name]=c===""?null:d??c;break}case"boolean":r[s.name]=a===!0;break;case"tristate":r[s.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let c=a??{},d=o(s.name,Xe(String(c.number??"")));if(d===null&&String(c.number??"").trim()===""){r[s.name]=null;break}let u=t[s.name];r[s.name]={...u??{},number:d??0,unit:c.unit||"months"};break}case"lead_days":{let c=a??{},d=t[s.name]??{},u={};for(let[m,h]of Object.entries(d))Oe.includes(m)||(u[m]=h);for(let m of Oe){let h=Xe(String(c[m]??""),0,3650);h.problem?i.push({field:s.name,code:h.problem}):h.value!==null&&(u[m]=h.value)}r[s.name]=u;break}}s.required&&(r[s.name]===null||r[s.name]==="")&&(i.some(c=>c.field===s.name)||i.push({field:s.name,code:"required"}))}return{item:r,problems:i}}var Fs=["electricity","gas","heat","internet","mobile","insurance","other"],Os=36,fe=60,tr=10,Ls=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],ji=At("offer.error",Ls),Bs=["previous_year","average","typed","fixed_only","unavailable"];function Yi(n){return!!(n&&Fs.includes(n))}function Jt(n,t){return n==="gas"?t||"kWh":n==="electricity"||n==="heat"?"kWh":null}function nr(n){return{kind:n,basis:n==="base_fee"?"per_month":Ce(n)[0],taxed:!0,label:"",mode:"gross",text:""}}function rr(n){return{supplier:"",tariff:"",start:"",components:(te(n).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(nr),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function xt(n,t,e,r,i){let o=Xe(n,e,r);return o.problem?(i.push({field:t,code:o.problem}),null):o.value}function Qn(n,t,e,r=!1){if(n.trim()==="")return e.push({field:t,code:"required"}),null;let i=he(n,r?"positive":"any");return i.problem&&e.push({field:t,code:i.problem}),i.value}function Gt(n,t,e,r){let i=je(n,100);return i.problem&&e.push({field:t,code:i.problem}),r&&i.value===null&&e.push({field:t,code:"required"}),i.value}function zi(n,t,e){let r=xt(n.number,t,0,1200,e);return r===null?null:{number:r,unit:n.unit||"months"}}function Zt(n,t){let e=[],r={};r.supplier=Gt(n.supplier,"supplier",e,!0);let i=Gt(n.tariff,"tariff",e,!1);i&&(r.tariff=i);let o=Ye(n.start);o.problem?e.push({field:"start",code:o.problem}):o.value!==null&&(r.start=o.value),n.components.length===0&&e.push({field:"components",code:"required"});let s=te(t);r.components=n.components.map((m,h)=>{let g=`components[${h}]`;s.includes(m.kind)||e.push({field:g,code:"invalid_value"});let f={kind:m.kind,basis:m.basis,taxed:m.taxed};if(m.kind==="other_fixed"){let k=Gt(m.label,`${g}.label`,e,!1);k&&(f.label=k)}let $=Qn(m.text,`${g}.amount`,e);return $!==null&&(m.mode==="gross"&&m.taxed?(f.gross=$,f.includes_tax=!0):f.net=$),f});let a=xt(n.minimum_term,"minimum_term",0,fe,e);a!==null&&(r.minimum_term=a);let c=zi(n.notice_period,"notice_period",e);if(c&&(r.notice_period=c),r.renewal=n.renewal||"indefinite",r.renewal==="indefinite"){let m=zi(n.renewal_notice,"renewal_notice",e);m&&(r.renewal_notice=m)}if(r.renewal==="fixed"){let m=xt(n.renewal_months,"renewal_months",1,1200,e);m!==null&&(r.renewal_months=m)}n.guarantee_type&&(r.guarantee_type=n.guarantee_type);let d=xt(n.guarantee_months,"guarantee_months",0,fe,e);d!==null&&(r.guarantee_months=d),n.bonuses.length>tr&&e.push({field:"bonuses",code:"invalid_value"}),r.bonuses=n.bonuses.map((m,h)=>{let g=`bonuses[${h}]`,f={label:Gt(m.label,`${g}.label`,e,!0),amount:Qn(m.amount,`${g}.amount`,e,!0)},$=xt(m.after_months,`${g}.after_months`,0,fe,e);return $===null&&m.after_months.trim()===""&&e.push({field:`${g}.after_months`,code:"required"}),f.after_months=$,f});let u=null;if(n.consumption.trim()!==""){let m=Qn(n.consumption,"consumption",e,!0);m!==null&&Number(m)>0&&(u=Number(m))}return{offer:r,consumption:u,problems:e}}function Ns(n){let t=(n??"").split(".").filter(Boolean);t[0]==="offer"&&t.shift();let[e,r]=t;if(!e||e==="offer")return null;let i=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(i){let o=`${i[1]}[${i[2]}]`;return r?i[1]==="components"?["net","gross","includes_tax","amount"].includes(r)?`${o}.amount`:o:`${o}.${r}`:o}return e.replace(/\[\d+\]$/,"")}function Xi(n){let t=new Map;for(let e of n){let r=Ns(e.path),i=t.get(r)??[];i.push(e),t.set(r,i)}return t}function Ki(n,t){let e=S(n.first_year)??n;return{fixed:b(e.fixed),consumptionCosts:b(e.consumption_costs),total:b(e.total),termTotal:b(n.term_total)??t,guaranteeUntil:_(n.guarantee_until),daysBeyondGuarantee:U(n.days_beyond_guarantee),daysWithoutPrice:U(n.days_without_price)}}function Us(n){let t=S(n);return t?b(t.average):b(n)}function Vi(n){if(n==null)return null;let t=b(n);if(t!==null)return{month:t,last:null};let e=S(n),r=b(e?.month);return e&&r!==null?{month:r,last:_(e.last)??_(e.date)}:null}function qs(n,t){let e=S(n)??{},r=Array.isArray(e.bonuses)?e.bonuses.reduce((i,o)=>i+(b(S(o)?.amount??o)??0),0):U(e.bonuses);return{month:b(e.month)??t+1,first:_(e.first),last:_(e.last),current:b(S(e.current)?.total??e.current),offer:b(S(e.offer)?.total??e.offer),bonuses:r,cumulative:b(e.cumulative??e.cumulative_saving)}}function Wi(n,t,e){let r=n.filter(o=>o.month<=t);if(r.length<t)return null;let i=0;for(let o of r){let s=e(o);if(s===null)return null;i+=s}return i}function Gi(n){let t=S(n)??{};if(t.valid===!1)return{valid:!1,findings:Array.isArray(t.findings)?t.findings:[]};let e=Array.isArray(t.months)?t.months.map(qs):[],r=Math.max(12,b(t.term_months)??12),i=S(t.basis)??{},o=S(t.current),s=S(t.offer)??{},a=S(t.switch)??{},c=S(a.special_cancellation),d=o?{...Ki(o,Wi(e,r,h=>h.current)),contractKey:_(o.contract_key),supplier:_(o.supplier)??"",tariff:_(o.tariff),assumedPrices:o.assumed_prices===!0,assumedDays:U(o.assumed_days)}:null,u={...Ki(s,Wi(e,r,h=>h.offer)),bonuses:(Array.isArray(s.bonuses)?s.bonuses:[]).map(h=>{let g=S(h)??{};return{label:_(g.label)??"",amount:b(g.amount)??0,expected:_(g.expected)}})},m=S(t.first_year)??{};return{valid:!0,today:_(t.today),currency:_(t.currency)??void 0,unit:_(t.unit),start:_(t.start)??"",firstYear:{first:_(m.first),last:_(m.last)},termMonths:r,horizonMonths:b(t.horizon_months)??Math.max(Os,r),basis:{source:_(i.source)??"unavailable",consumption:b(i.consumption),basisDays:Us(i.basis_days),scale:b(i.scale)},current:d,offer:u,savingPerYear:b(t.saving_per_year),bonusesInTerm:U(t.bonuses_in_term),savingOverTerm:b(t.saving_over_term),breakEven:Vi(t.break_even),advantageEnds:Vi(t.advantage_ends),complete:t.complete!==!1,months:e,switchDates:{currentEnd:_(a.current_end),lastCancelDay:_(a.last_cancel_day),earliestStart:_(a.earliest_start),gapDays:U(a.gap_days),overlapDays:U(a.overlap_days),specialCancellation:c?{key:_(c.key)??"",date:_(c.date)}:null,offerFirstEnd:_(a.offer_first_end),offerFirstCancelBy:_(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:S(t.contract)?t.contract:null}}function Ji(n){return n===null?"none":n>=.005?"better":n<=-.005?"worse":"even"}function Zi(n){return{current:n.current?.termTotal??null,offer:n.offer.termTotal===null?null:n.offer.termTotal-n.bonusesInTerm}}function Qi(n,t){let e=[],r=B(t);if(n.current||e.push({key:"offer.mark.no_current",level:"info"}),!n.complete){let i=!1;n.current&&n.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:n.current.daysWithoutPrice,level:"warning"}),i=!0),n.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:n.offer.daysWithoutPrice,level:"warning"}),i=!0),r&&(n.basis.source==="fixed_only"||n.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),i=!0),i||e.push({key:"offer.mark.incomplete",level:"warning"})}if(n.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:n.current.assumedDays,level:"info"}),r)for(let[i,o]of[["current",n.current],["offer",n.offer]])!o||o.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${o.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${i}`,count:o.daysBeyondGuarantee,date:o.guaranteeUntil,level:"info"});return e}function eo(n,t){let e=Bs.includes(n.basis.source)?n.basis.source:"unavailable";return e==="fixed_only"?B(t)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function to(n){let t=n.switchDates,e=[];return n.current?(t.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:t.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),t.currentEnd&&e.push({key:"offer.switch.current_end",date:t.currentEnd})):e.push({key:"offer.switch.no_current"}),t.earliestStart&&e.push({key:"offer.switch.earliest_start",date:t.earliestStart}),e.push({key:"offer.switch.start",date:n.start}),t.gapDays>0&&e.push({key:"offer.switch.gap",count:t.gapDays}),t.overlapDays>0&&e.push({key:"offer.switch.overlap",count:t.overlapDays}),t.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:t.specialCancellation.date}),t.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:t.offerFirstCancelBy}),t.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:t.offerFirstEnd}),!t.offerFirstCancelBy&&!t.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function _t(n){return Math.round(n*10)/10}function no(n,t=720,e=240){let r=64,i=12,o=24,s=t-r-12,a=e-i-o,c=n.months,d=c.map(w=>w.cumulative).filter(w=>w!==null),u=Math.max(0,...d),m=Math.min(0,...d),h=Nt(u-m||1),g=Math.max(u>0?h:0,Math.ceil(u/h-1e-9)*h),f=Math.min(m<0?-h:0,Math.floor(m/h+1e-9)*h),$=g-f||h,k=a/$,O=w=>i+(g-w)*k,ye=[];for(let w=f;w<=g+h/2;w+=h)ye.push({value:_t(w)||0,y:_t(O(w))});let Me=Math.max(1,c.length),C=s/Me,G=w=>_t(r+w*C+C/2),y=w=>c.findIndex(j=>j.month===w),R=n.breakEven?y(n.breakEven.month):-1;return{width:t,height:e,left:r,top:i,plotWidth:s,plotHeight:a,zero:_t(O(0)),ticks:ye,points:c.map((w,j)=>w.cumulative===null?null:{x:G(j),y:_t(O(w.cumulative))}),bonuses:c.flatMap((w,j)=>w.bonuses>0?[{x:G(j),month:w.month}]:[]),labels:c.flatMap((w,j)=>w.month===1||w.month%6===0?[{x:G(j),month:w.month}]:[]),breakEven:R>=0?{x:G(R),month:c[R].month}:null}}var Hs=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function er(n){if(Array.isArray(n))return n.map(er);let t=S(n);return t?Object.fromEntries(Object.entries(t).filter(([e])=>!Hs.includes(e)).map(([e,r])=>[e,er(r)])):n}function ro(n,t){let e=bt(n,t);return e!==null&&!n.contracts[e].end}function io(n){return P(n,-1)}function oo(n,t,e,r){let i=n,o=bt(n,e);return o!==null&&r&&!n.contracts[o].end&&(i=I(n),i.contracts[o].end=r),oe(i,{kind:"contract",index:-1},er(I(t)))}function so(n){return Re(n,fe)}function ao(n){return n.pending?"computing":n.inputProblems>0?n.ownProblems>0?"findings":"incomplete_form":n.findings>0?"findings":n.shown&&!n.current?"outdated":null}var zs=/^([^[\]]+)((?:\[\d+\])*)$/;function ir(n){let t=[];for(let e of n.split(".")){if(e==="")continue;let r=zs.exec(e);if(!r){t.push({name:e});continue}let i=[...r[2].matchAll(/\[(\d+)\]/g)].map(o=>Number(o[1]));if(i.length===0)t.push({name:r[1]});else{t.push({name:r[1],index:i[0]});for(let o of i.slice(1))t.push({name:"",index:o})}}return t}var Qt=Object.fromEntries(Object.entries(We).map(([n,t])=>[t,n])),Ks=new Set(["net","gross","includes_tax"]);function lo(n){if(n.length===0)return null;let[t,e]=n;if(t.name==="components"&&t.index!==void 0){if(!e)return`components[${t.index}]`;let r=Ks.has(e.name)?"amount":e.name;return`components[${t.index}].${r}`}return t.name}function en(n){let t=ir(n),[e,r]=t;if(!e||e.index===void 0||!(e.name in Qt))return{ref:null,field:e?e.name:null};let i=Qt[e.name];if(i==="contract"&&r&&r.index!==void 0&&r.name in Qt){let o=Qt[r.name];if(o!=="contract"&&o!=="tax_period"&&o!=="conversion_period")return{ref:{kind:o,contract:e.index,index:r.index},field:lo(t.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:lo(t.slice(1))}:{ref:null,field:e.name}}function co(n){let t=new Map,e=[];for(let r of n){let{ref:i}=en(r.path??"");if(i===null){e.push(r);continue}let o=vt(i),s=t.get(o)??[];s.push(r),t.set(o,s)}return{byItem:t,general:e}}function uo(n){let t=new Map;for(let e of n){let{field:r}=en(e.path??""),i=t.get(r)??[];i.push(e),t.set(r,i)}return t}function tn(n,t,e=!1){let r=vt(t);if(n.byItem.has(r))return!0;if(!e||t.kind!=="contract")return!1;let i=`contract:${t.index}/`;for(let o of n.byItem.keys())if(o.startsWith(i))return!0;return!1}var Vs=12;function mo(n,t,e){let r=Wn(n),i=Re(e,Vs),o=r.map(y=>{let R=n.contracts[y],w=V(R);return{index:y,start:R.start,end:w??Un(i,R.start)??i,openEnded:!w,supplier:R.supplier??"",tariff:R.tariff??null,outcome:R.outcome??null,guarantee:R.guarantee_until??null}}),s=[];for(let y of o)s.push(y.start,y.end);let a=new Map;n.contracts.forEach((y,R)=>y.contract_key&&a.set(y.contract_key,R));let c=new Map;n.contracts.forEach((y,R)=>y.contract_id&&c.set(y.contract_id,R));let d=t.filter(y=>!!y.date);for(let y of d)s.push(y.date);let u=bi(...s)??e,m=Un(...s,P(u,30))??P(e,30),h=Math.max(1,zt(u,m)+1),g=y=>po(zt(u,y)/h*100),f=(y,R)=>po((zt(y,R)+1)/h*100,.4),$=o.map(y=>({index:y.index,start:y.start,end:y.end,openEnded:y.openEnded,left:g(y.start),width:f(y.start,y.end),supplier:y.supplier,tariff:y.tariff,outcome:y.outcome})),k=[];for(let y=1;y<o.length;y+=1){let R=o[y-1];if(R.openEnded)continue;let w=P(R.end,1),j=P(o[y].start,-1);w<=j&&k.push({first:w,last:j,left:g(w),width:f(w,j)})}let O=[];for(let y of o)y.guarantee&&O.push({kind:"guarantee",date:y.guarantee,left:g(y.guarantee),contract:y.index});for(let y of d){let R=(y.contract_id&&c.get(y.contract_id))??(y.contract_key&&a.get(y.contract_key))??null;O.push({kind:y.kind,date:y.date,left:g(y.date),contract:typeof R=="number"?R:null,key:y.key,state:y.state})}let ye=[],Me=Number(u.slice(0,4))+1,C=Number(m.slice(0,4)),G=Math.max(1,Math.ceil((C-Me+1)/12));for(let y=Me;y<=C;y+=G)ye.push({label:String(y),left:g(`${y}-01-01`)});return{from:u,to:m,bars:$,gaps:k,marks:O,ticks:ye,today:e>=u&&e<=m?g(e):null}}function po(n,t=0){return Math.min(100,Math.max(t,Math.round(n*100)/100))}function ho(n){return(n.advances??[]).length>0||!!n.billing_first_end}var Ws=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],rn=At("billing.error",Ws);function js(n,t){return`${n}.bill_check.${t.replace(/-/g,"")}`}function fo(n){let t=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(n.key??"");return t?`${t[1]}-${t[2]}-${t[3]}`:qe(n.effective)?n.effective:null}function go(n,t,e,r){let i=n.contracts[t];if(!i)return{periods:[],unmatched:[]};let o=i.bills??[],s=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(s.map(u=>u.end)),c=s.map(u=>{let m=i.contract_key?js(i.contract_key,u.end):null,h=m?r.find(f=>f.key===m):void 0,g=o.findIndex(f=>f.period_end===u.end);return{start:u.start,end:u.end,check:h?h.state??(h.completed?"completed":"open"):null,bill:g<0?null:g}}),d=o.map((u,m)=>({bill:u,i:m})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,m)=>u.bill.period_end<m.bill.period_end?1:u.bill.period_end>m.bill.period_end?-1:u.i-m.i).map(({i:u})=>u);return{periods:c,unmatched:d}}function bo(n,t){let e=n.contracts.findIndex(r=>t.contract_id&&r.contract_id===t.contract_id||t.contract_key&&r.contract_key===t.contract_key);return e<0?null:e}var Ys=["period_end","billed_from","billed_to","issued","new_advance_from"],vo=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function sr(n){return n.category==="gas"&&n.gasUnit==="m³"}function ar(n,t="."){let e=n.balance===null||n.balance===void 0?"":String(n.balance),r=e.startsWith("-");return{period_end:n.period_end??"",billed_from:n.billed_from??"",billed_to:n.billed_to??"",issued:n.issued??"",consumption:se(n.consumption,t),consumption_unit:n.consumption_unit==="kWh"?"kWh":"m3",total:se(n.total,t),credits:se(n.credits,t),advances:se(n.advances,t),balance:se(r?e.slice(1):e,t),direction:e===""?"":r?"back_payment":"refund",new_advance:se(n.new_advance,t),new_advance_from:n.new_advance_from??"",source_ref:n.source_ref??""}}function le(n,t,e,r){if(r==null&&!(e in t)){delete n[e];return}n[e]=r??null}function yo(n,t,e){let r=n,i=I(n),o=[],s=($,k)=>{o.some(O=>O.field===$)||o.push({field:$,code:k})},a=($,k)=>(k.problem&&s($,k.problem),k.value);for(let $ of Ys){let k=a($,Ye(t[$]));$==="period_end"?i[$]=k??"":le(i,r,$,k)}t.period_end.trim()===""&&s("period_end","required");let c=($,k,O)=>a($,he(k,O)),u=B(e.category)?c("consumption",t.consumption,"min0"):null;le(i,r,"consumption",Ge(r.consumption,u)),sr(e)&&u!==null?le(i,r,"consumption_unit",t.consumption_unit==="kWh"?"kWh":r.consumption_unit?"m3":null):le(i,r,"consumption_unit",null);let m=c("total",t.total,"min0");i.total=Ge(r.total,m)??"",t.total.trim()===""&&s("total","required"),le(i,r,"credits",Ge(r.credits,c("credits",t.credits,"min0"))),le(i,r,"advances",Ge(r.advances,c("advances",t.advances,"min0")));let h=c("balance",t.balance,"min0");h!==null&&t.direction===""&&s("balance","direction_required");let g=h!==null&&/^0*(\.0*)?$/.test(h),f=h===null?null:t.direction==="back_payment"&&!g?`-${h}`:h;return le(i,r,"balance",Ge(r.balance,f)),le(i,r,"new_advance",Ge(r.new_advance,c("new_advance",t.new_advance,"positive"))),le(i,r,"source_ref",a("source_ref",je(t.source_ref,200))),{bill:i,problems:o}}function Ge(n,t){return t===null||typeof n!="string"&&typeof n!="number"?t:Ri(String(n),t)===0?String(n):t}function $o(n){return n===null?null:n==="consumption_unit"?"consumption":vo.includes(n)&&n!=="bill_id"?n:null}function _o(n){let t=new Map;for(let e of n){let r=ir(e.path??""),i=r[0]?.name==="bill"?r.slice(1):r,o=$o(i[0]?.name??null),s=t.get(o)??[];s.push(e),t.set(o,s)}return t}function xo(n){let t=new Map;for(let[e,r]of n){let i=$o(e);t.set(i,[...t.get(i)??[],...r])}return t}function lr(n){let t={},e=n;for(let r of vo){let i=e[r];i!=null&&i!==""&&(t[r]=i)}return t}function wo(n,t,e,r){let i=lr(n),o=JSON.stringify(i),s=!!e&&t.length===0&&o!==r;return{key:o,request:s?i:null}}function nn(n){let t=S(n);if(!t)return null;let e=b(t.amount);return e===null?null:{amount:e,percent:b(t.percent)}}function on(n){let t=S(n)??{};if(t.valid===!1)return{valid:!1,findings:Array.isArray(t.findings)?t.findings:[]};let e=S(t.period),r=S(t.range),i=S(t.own)??{},o=S(t.bill)??{},s=S(t.deviation)??{},a=_(o.consumption_unit);return{valid:!0,today:_(t.today),currency:_(t.currency)??void 0,unit:_(t.unit),period:e?{start:_(e.start),end:_(e.end),matched:e.matched!==!1}:null,range:r&&(_(r.first)||_(r.last))?{first:_(r.first),last:_(r.last),billedDates:r.billed_dates===!0}:null,own:{consumption:b(i.consumption),consumptionKwh:b(i.consumption_kwh),costs:b(i.costs),costsAtBilled:b(i.costs_at_billed_consumption),scale:b(i.scale),scaleRefused:i.scale_refused===!0,advances:b(i.advances),instalments:b(i.instalments),credits:b(i.credits),balance:b(i.balance),balanceAtBilled:b(i.balance_at_billed_consumption),days:b(i.days),daysWithoutPrice:b(i.days_without_price)??0,daysWithoutMeter:b(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:b(o.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:b(o.consumption_in_unit),total:b(o.total),credits:b(o.credits),advances:b(o.advances),balance:b(o.balance),balanceDerived:o.balance_derived===!0},deviation:{consumption:nn(s.consumption),total:nn(s.total),advances:nn(s.advances),balance:nn(s.balance),consumptionEffect:b(s.consumption_effect),priceEffect:b(s.price_effect)}}}function ko(n,t){let e=[];return(B(t)||n.bill.consumption!==null||n.own.consumption!==null)&&e.push({key:"consumption",bill:n.bill.consumptionInUnit??(n.bill.consumptionUnit?null:n.bill.consumption),own:n.own.consumption,deviation:n.deviation.consumption,quantity:!0}),e.push({key:"total",bill:n.bill.total,own:n.own.costs,deviation:n.deviation.total,quantity:!1}),n.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:n.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:n.bill.credits,own:n.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:n.bill.advances,own:n.own.advances,deviation:n.deviation.advances,quantity:!1}),e.push({key:"balance",bill:n.bill.balance,own:n.own.balanceAtBilled??n.own.balance,deviation:n.deviation.balance,quantity:!1}),e}function Co(n){let t=[];return(n.period===null||!n.period.matched)&&t.push({key:"unmatched"}),n.range===null&&t.push({key:"no_range"}),n.own.daysWithoutPrice>0&&t.push({key:n.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:n.own.daysWithoutPrice}}),n.own.daysWithoutMeter>0&&t.push({key:n.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:n.own.daysWithoutMeter}}),!n.own.complete&&n.own.daysWithoutPrice===0&&n.own.daysWithoutMeter===0&&n.range!==null&&t.push({key:"incomplete"}),n.bill.balanceDerived&&t.push({key:"balance_derived"}),n.own.scaleRefused&&t.push({key:"scale_refused"}),t}function Xs(n,t){let e=n==null?null:K(String(n)),r=t==null?null:K(String(t));return e!==null&&r!==null&&me(e)===me(r)}function Gs(n,t){let e=null;for(let r of n.advances??[])r.valid_from&&r.valid_from<=t&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function Js(n,t){if(!t?.valid_from||!qe(t.valid_from))return n;let e=Number(t.valid_from.slice(8,10)),[r,i]=n.split("-").map(Number),o=new Date(Date.UTC(r,i,0)).getUTCDate();return`${n.slice(0,8)}${String(Math.min(e,o)).padStart(2,"0")}`}function sn(n,t,e){let r=e.new_advance,i=e.new_advance_from;if(!r||!i||!qe(i))return{state:"none",contract:null,advance:null};let o=jt(n,i);if(o===null)return{state:"no_contract",contract:null,advance:null};let s=n.contracts[t],a=s?Gs(s,e.period_end):null,c={valid_from:Js(i,a),amount:String(r),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},d=i.slice(0,7);return{state:(n.contracts[o].advances??[]).some(m=>m.valid_from?.slice(0,7)===d&&Xs(m.amount,r))?"taken":"ready",contract:o,advance:c}}function cr(n){if(n==null||n==="")return"";let t=typeof n=="number"?n:Number(n);return Number.isFinite(t)?t<0?"back_payment":"refund":""}function Je(n,t){return n===""?null:t==="electricity_feed_in"?n==="refund"?"further_payment":"repayment":n}function So(n){return n.contractSaved?n.pending?"comparing":n.shown&&!n.current?"outdated":!n.shown&&!n.failed?"waiting":null:"contract_unsaved"}function W(n,t,e){return t.length===0&&e.length===0?p:l`<ul class="messages" id=${n??p} role="alert">
    ${t.map(r=>l`<li>${r}</li>`)} ${e.map(r=>l`<li>${r.message||r.code}</li>`)}
  </ul>`}function Ae(n){return n.own.length>0||n.found.length>0}function Ze(n){let t=[Ae(n)?`${n.id}-msg`:"",n.help?`${n.id}-help`:""].filter(Boolean);return t.length?t.join(" "):p}function an(n){return n.help?l`<span class="hint" id="${n.id}-help">${n.help}</span>`:p}function Ro(n){return l`<label for=${n.id}>${n.label}${n.required?" *":""}</label>`}function Qe(n){let t=Ae(n),e=n.type==="integer"&&n.numberInput!==!1;return l`<div class="field">
    ${Ro(n)}
    <input
      id=${n.id}
      type=${n.type==="date"?"date":e?"number":"text"}
      min=${n.min??p}
      max=${n.max??p}
      step=${e?"1":p}
      maxlength=${n.maxlength??p}
      inputmode=${n.type==="decimal"?"decimal":n.type==="integer"?"numeric":p}
      ?required=${n.required}
      aria-required=${n.required?"true":"false"}
      aria-invalid=${t?"true":"false"}
      aria-describedby=${Ze(n)}
      .value=${n.value}
      @input=${r=>n.onInput(r.target.value)}
    />
    ${an(n)} ${W(`${n.id}-msg`,n.own,n.found)}
  </div>`}function Eo(n){return l`<div class="field">
    ${Ro(n)}
    <select
      id=${n.id}
      aria-invalid=${Ae(n)?"true":"false"}
      aria-describedby=${Ze(n)}
      @change=${t=>n.onChange(t.target.value)}
    >
      ${n.options.map(([t,e])=>l`<option value=${t} ?selected=${n.value===t}>${e}</option>`)}
    </select>
    ${an(n)} ${W(`${n.id}-msg`,n.own,n.found)}
  </div>`}function ln(n){let t=Ae(n),e={number:n.number,unit:n.unit};return l`<fieldset aria-describedby=${Ze(n)}>
    <legend>${n.label}${n.required?" *":""}</legend>
    <div class="pair">
      <input
        id=${n.id}
        type="number"
        min="0"
        step="1"
        inputmode="numeric"
        aria-label=${n.numberLabel}
        aria-invalid=${t?"true":"false"}
        .value=${n.number}
        @input=${r=>n.onChange({...e,number:r.target.value})}
      />
      <select aria-label=${n.unitLabel} @change=${r=>n.onChange({...e,unit:r.target.value})}>
        ${n.units.map(([r,i])=>l`<option value=${r} ?selected=${n.unit===r}>${i}</option>`)}
      </select>
    </div>
    ${an(n)} ${W(`${n.id}-msg`,n.own,n.found)}
  </fieldset>`}function To(n){return l`<div class="field">
    <label class="check"
      ><input
        type="checkbox"
        id=${n.id}
        .checked=${n.checked}
        aria-invalid=${Ae(n)?"true":"false"}
        aria-describedby=${Ze(n)}
        @change=${t=>n.onChange(t.target.checked)}
      />${n.label}</label
    >
    ${an(n)} ${W(`${n.id}-msg`,n.own,n.found)}
  </div>`}var ge=x`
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
  /* Two controls side by side, such as a number and its unit. */
  .pair {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .check {
    display: flex;
    gap: 8px;
    align-items: center;
    color: var(--primary-text-color);
    font-size: 14px;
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
  .component {
    display: grid;
    gap: 8px;
    border-top: 1px solid var(--divider-color);
    padding-top: 10px;
  }
  .component:first-of-type {
    border-top: 0;
  }
  .component-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 8px;
    align-items: end;
  }
  .buttons {
    padding-top: 8px;
  }
`;var be=class{constructor(t){this.timer=null;this.sequence=0;this.answered="";this.running=0;this.request=t.request,this.onResult=t.onResult,this.onError=t.onError??(()=>{}),this.delay=t.delay??500,this.keyOf=t.keyOf??null}get answeredKey(){return this.answered}get pending(){return this.timer!==null||this.running>0}schedule(t){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(t)},this.delay)}async now(t){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let r=await this.request(t);return e===this.sequence&&this.answer(t,r),r}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(t){let e=this.sequence;this.running+=1;try{let r=await this.request(t);e===this.sequence&&this.answer(t,r)}catch(r){e===this.sequence&&this.onError(r)}finally{this.running-=1}}answer(t,e){this.keyOf&&(this.answered=this.keyOf(t)),this.onResult(e)}};var Qs=x`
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
`,dr=class extends T{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=t=>t,this.locale="en"}static{this.styles=[D,pe,ge,Qs,x`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(t){return t===null?"–":E(t,this.view?.currency??this.currency,this.locale)}signed(t){return z(t,this.view?.currency??this.currency,this.locale)}quantity(t,e,r=!1){if(t===null)return"–";let i=Se(Math.abs(t),e,this.locale);return!r||Math.abs(t)<1e-9?t<0?`−${i}`:i:`${t>0?"+":"−"}${i}`}deviation(t,e,r){if(!t||t.amount===null)return"–";let i=e?this.quantity(t.amount,r,!0):this.signed(t.amount);return t.percent===null?i:`${i} (${Be(t.percent,this.locale)})`}render(){let t=this.view,e=this.t;if(!t)return p;let r=t.unit,i=ko(t,this.category),o=Co(t),s=this.locale,a=()=>{if(t.bill.consumptionUnit==="kWh"){let c=this.quantity(t.bill.consumption,"kWh");return t.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(t.bill.consumptionInUnit,r)}`}return this.quantity(t.bill.consumption,r)};return l`
      ${t.range?l`<p class="hint flush">
            ${e(t.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:v(t.range.first,s),last:v(t.range.last,s)})}
            ${t.own.instalments!==null?l` · ${e("billing.compare.instalments",{count:t.own.instalments})}`:p}
          </p>`:p}
      ${o.length?l`<div class="marks">${o.map(c=>l`<span class="badge warning">${e(`billing.mark.${c.key}`,c.values)}</span>`)}</div>`:p}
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
            ${i.map(c=>{let d=c.key==="consumption"?a():c.key==="balance"?this.signed(c.bill):c.key==="costs_at_billed_consumption"?"":this.money(c.bill),u=c.quantity?t.bill.consumptionUnit==="kWh"&&t.own.consumptionKwh!==null?`${this.quantity(c.own,r)} = ${this.quantity(t.own.consumptionKwh,"kWh")}`:this.quantity(c.own,r):c.key==="balance"?this.signed(c.own):this.money(c.own);return l`<tr>
                <th scope="row">${e(`billing.row.${c.key}`)}${c.key==="balance"&&t.bill.balanceDerived?l` <span class="badge">${e("billing.mark.derived_short")}</span>`:p}</th>
                <td class="num">${d}</td>
                <td class="num">${u}</td>
                <td class="num">${c.key==="costs_at_billed_consumption"||c.key==="credits"?"":this.deviation(c.deviation,c.quantity,r)}</td>
              </tr>`})}
          </tbody>
        </table>
      </div>
      <dl class="effects">
        <dt>${e("billing.compare.consumption_effect")}</dt>
        <dd>${this.signed(t.deviation.consumptionEffect)}</dd>
        <dt>${e("billing.compare.price_effect")}</dt>
        <dd>${this.signed(t.deviation.priceEffect)}</dd>
      </dl>
      <p class="hint flush">${e("billing.compare.note")}</p>
    `}};M("household-contracts-bill-comparison",dr);var ea=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),ta=0,na=x`
  .field {
    align-content: start;
  }
  fieldset {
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
  /* The source reference's hint sits closer to its field than the form's gap. */
  .source-hint {
    margin-top: -10px;
  }
`,ur=class extends T{constructor(){super();this.inputKey="";this.requested=null;this.initialized=!1;this.uid=`b${ta+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.form=ar({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new be({request:e=>(this.requested=e,this.pending=!0,Dt(this.hass,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=F(e,this.t,rn)},keyOf:e=>e.key})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},form:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[D,ge,na,x`
      section {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 12px;
      }
    `]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=ar(this.item,this.decimalSign))}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return yo(this.item,this.form,this.context)}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r]));let{bill:i,problems:o}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:o},bubbles:!0,composed:!0})),this.schedule(i,o)}schedule(e,r){let{key:i,request:o}=wo(e,r,this.contractId,this.comparer.answeredKey);if(this.inputKey=i,o===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:o})}onResult(e){this.pending=!1,this.error=null;let r=on(e),i=this.requested?.key??"";if(!r.valid){this.compareFindings=_o(r.findings);return}this.compareFindings=new Map,this.result=r,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(r=>this.touched.has(r.field)||r.code!=="required")}serverFindings(){let e=xo(this.findings);for(let[r,i]of this.compareFindings)e.set(r,[...e.get(r)??[],...i]);return e}state(e,r,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:r.filter(o=>o.field===e).map(o=>this.t(o.code==="direction_required"?"billing.problem.direction_required":`problem.${o.code}`)),found:Ao(i.get(e)??[]),help:ea.has(e)?this.t(`billing.help.${e}`):void 0}}messages(e,r,i){let o=this.state(e,r,i);return W(`${o.id}-msg`,o.own,o.found)}invalid(e,r,i){return r.some(o=>o.field===e)||(i.get(e)?.length??0)>0}input(e,r,i,o,s={}){let a=this.state(e,i,o);return Qe({...a,label:s.label??a.label,required:s.required,type:r,value:String(this.form[e]??""),min:r==="date"?s.min??Pe:void 0,max:r==="date"?s.max??Fe:void 0,maxlength:e==="source_ref"?200:void 0,onInput:c=>this.change({[e]:c},e)})}render(){let e=this.t,r=this.problems(),i=this.serverFindings(),o=this.context.category,s=o==="electricity_feed_in",a=P(this.today??ue(),-1),c=Ao(i.get(null)??[]),d=sr(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,m=`${this.uid}-balance`,h=`${this.uid}-direction`,g=this.invalid("balance",r,i);return l`<form @submit=${this.submit} novalidate>
      ${c.length?l`<ul class="messages" role="alert">${c.map(f=>l`<li>${f.message||f.code}</li>`)}</ul>`:p}
      <p class="hint flush">${e("billing.form.intro")}</p>
      <div class="grid">
        ${this.input("period_end","date",r,i,{required:!0,max:a})}
        ${this.input("issued","date",r,i)}
        ${this.input("billed_from","date",r,i,{max:a})}
        ${this.input("billed_to","date",r,i,{max:a})}
      </div>
      ${B(o)?l`<div class="grid">
            ${this.input("consumption","decimal",r,i,{label:u?e("billing.field.consumption_in",{unit:u}):e("billing.field.consumption")})}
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
        ${this.input("total","decimal",r,i,{required:!0,label:e(s?"billing.field.total_feed_in":"billing.field.total")})}
        ${this.input("credits","decimal",r,i)}
        ${this.input("advances","decimal",r,i,{label:e(s?"billing.field.advances_feed_in":"billing.field.advances")})}
      </div>
      <fieldset aria-describedby="${this.uid}-balance-help${g?` ${this.uid}-balance-msg`:""}">
        <legend>${e("billing.field.balance")}</legend>
        <div class="row">
          <div class="field">
            <label for=${m}>${e("billing.field.balance_amount")}</label>
            <input
              id=${m}
              inputmode="decimal"
              aria-invalid=${g?"true":"false"}
              .value=${this.form.balance}
              @input=${f=>this.change({balance:f.target.value},"balance")}
            />
          </div>
          <div class="field">
            <label for=${h}>${e("billing.field.direction")}</label>
            <select
              id=${h}
              aria-invalid=${r.some(f=>f.code==="direction_required")?"true":"false"}
              @change=${f=>this.change({direction:f.target.value},"balance")}
            >
              <option value="" ?selected=${this.form.direction===""}>${e("option.not_set")}</option>
              <option value="refund" ?selected=${this.form.direction==="refund"}>${e(`billing.direction.${Je("refund",o)}`)}</option>
              <option value="back_payment" ?selected=${this.form.direction==="back_payment"}>
                ${e(`billing.direction.${Je("back_payment",o)}`)}
              </option>
            </select>
          </div>
        </div>
        <span class="hint" id="${this.uid}-balance-help">${e(s?"billing.help.balance_feed_in":"billing.help.balance")}</span>
        ${this.messages("balance",r,i)}
      </fieldset>
      <div class="grid">
        ${this.input("new_advance","decimal",r,i)}
        ${this.input("new_advance_from","date",r,i)}
      </div>
      ${this.input("source_ref","text",r,i,{label:e("field.source_ref")})}
      <span class="hint source-hint">${e("help.source_ref")}</span>
      ${this.renderComparison()}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${e("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||e("action.apply")}</button>
      </div>
    </form>`}renderComparison(){let e=this.t,r=So({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=r?e(`billing.status.${r}`):"";return l`<section aria-labelledby="${this.uid}-cmp">
      <h3 id="${this.uid}-cmp">${e("billing.compare.title")}</h3>
      <p class="hint flush" role="status" aria-live="polite">${i}</p>
      ${this.error?l`<p class="error-text flush" role="alert">${this.error}</p>`:p}
      ${this.result?l`<household-contracts-bill-comparison
            class=${this.resultKey!==this.inputKey?"outdated":""}
            .view=${this.result}
            .category=${this.context.category}
            .t=${e}
            .locale=${this.locale}
            .currency=${this.currency}
          ></household-contracts-bill-comparison>`:p}
    </section>`}};function Ao(n){let t=new Set;return n.filter(e=>{let r=`${e.code}|${e.message??""}`;return t.has(r)?!1:(t.add(r),!0)})}M("household-contracts-bill-form",ur);var cn=class{constructor(t){this.saving=!1;this.queued=[];this.stale=!1;this.base=t}get revision(){return this.base}get isStale(){return this.stale}onMessage(t){return this.saving?(this.queued.push(t),this.stale):(t!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(t){let e=this.base;return this.saving=!1,this.base=t,this.queued.some(r=>r!==t&&r!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let t=this.queued;this.queued=[];for(let e of t)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var ra=3e4,ia=3e5,dn=class{constructor(t){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenHass=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=t,t.addController(this),this.validator=new be({request:e=>(this.validating=!0,this.changed(),Nr(this.host.hass,this.host.serviceId,Gn(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??ue()}hostConnected(){this.host.hass&&this.subscribe()}hostUpdate(){this.host.hass!==this.seenHass&&this.host.hass&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenHass=this.host.hass}hostDisconnected(){this.validator.cancel();let t=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,t&&Promise.resolve(t()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let t=this.host.serviceId,e=++this.loadSequence;this.loadedId=t,this.validator.cancel(),this.loadError=null,this.changed();try{let[r,i]=await Promise.all([Br(this.host.hass,t),Mt(this.host.hass).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=r,this.balance=Vt(i?.services?.find(o=>o.service_id===t)?.balance),this.original=Ii(r.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new cn(r.revision),this.changed(),!0)}catch(r){return e!==this.loadSequence||(this.loadError=r??new Error("unknown"),this.changed()),!1}}setDraft(t){this.draft=t,this.candidate=null,this.dirty=Mi(this.original,t),this.dirty?this.validator.schedule(t):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(t){this.candidate=t,this.validator.schedule(t)}dropCandidate(){let t=this.candidate!==null;this.candidate=null,!(!t||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let t=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),t===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),t===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let t=this.tracker;this.saving=!0,this.changed(),t.startSave();try{let e=await Ur(this.host.hass,this.host.serviceId,Gn(this.draft),t.revision);return e.saved?(t.saved(e.revision),{kind:"saved",stale:t.isStale}):(t.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return Sn(e)==="stale"?(t.rejectedStale(),this.stale=!0,{kind:"stale"}):(t.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let t=await zr(this.host.hass,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=t,this.subscribeFailures=0):Promise.resolve(t()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let t=Math.min(ra*2**this.subscribeFailures,ia);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.hass&&this.subscribe()},t)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let t=this.host.hass?.connection;!t||t===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),t.addEventListener?.("ready",this.onReady),this.readyConnection=t)}};function Mo(n,t,e){let r=(n.contracts[t]?.bills??[])[e];if(!r)return null;let i=sn(n,t,r);if(i.state!=="ready"||i.contract===null||!i.advance)return null;let{data:o,ref:s}=oe(n,{kind:"advance",contract:i.contract,index:-1},i.advance);return{data:o,ref:s,contract:i.contract}}function Do(n,t,e){let r=n.contracts[t];return!!(r?.contract_id&&(r.bills??[])[e])}async function Io(n,t,e,r,i){let o=e.contracts[r],s=(o.bills??[])[i];try{let a=on(await Dt(n,t,o.contract_id,lr(s)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function Po(n,t){let e=n.t,r=n.draft,i=r.contracts[t.ref.contract??-1];return l`<household-contracts-dialog open wide .heading=${t.heading} .t=${e} @hc-dialog-cancel=${t.onClose}>
    <household-contracts-bill-form
      .hass=${t.hass}
      .serviceId=${t.serviceId}
      .contractId=${i?.contract_id??null}
      .item=${t.item}
      .context=${{category:r.category,gasUnit:t.gasUnit}}
      .findings=${t.findings}
      .t=${e}
      .locale=${n.locale}
      .decimalSign=${t.decimalSign}
      .currency=${n.currency}
      .unit=${Jt(r.category,t.gasUnit)}
      .today=${n.today}
      .submitLabel=${e("action.apply")}
      @hc-form-input=${t.onInput}
      @hc-form-submit=${t.onSubmit}
      @hc-form-cancel=${t.onClose}
    ></household-contracts-bill-form>
    <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
  </household-contracts-dialog>`}function Fo(n,t,e,r,i){let o=n.t,s={kind:"bill",contract:t,index:e},a=()=>r.error?l`<p class="error-text" role="alert">${F(r.error,o,rn)}</p>`:r.findings?l`<p class="error-text" role="alert">${o("billing.compare.invalid")}</p>
        <ul>${r.findings.map(c=>l`<li>${c.message||c.code}</li>`)}</ul>`:r.result?l`<household-contracts-bill-comparison
      .view=${r.result}
      .category=${n.draft.category}
      .t=${o}
      .locale=${n.locale}
      .currency=${n.currency}
    ></household-contracts-bill-comparison>`:l`<p class="muted" role="status">${o("billing.status.comparing")}</p>`;return l`<household-contracts-dialog open wide .heading=${o("billing.compare.heading",{bill:n.describe(s)})} .t=${o} @hc-dialog-cancel=${i}>
    ${a()}
    <button slot="footer" class="primary" @click=${i}>${o("billing.action.close")}</button>
  </household-contracts-dialog>`}function et(n){return re(n.supplier,n.tariff)}function wt(n){return n.state?n.state:n.completed?"completed":"open"}function A(n,t){return l`<div><dt>${n}</dt><dd>${t}</dd></div>`}function ve(n,t){return n.map((e,r)=>({key:t(e)??"",index:r})).sort((e,r)=>e.key<r.key?-1:e.key>r.key?1:e.index-r.index).map(e=>e.index)}function Y(n,t,e=!1){return[tn(t,n)?"has-findings":"",e?"inactive":""].join(" ").trim()}function Q(n,t,e=p){let r=n.t,i=n.describe(t);return l`<td class="actions-cell">
    <div class="actions">
      <button class="small" aria-label="${r("action.edit")}: ${i}" @click=${()=>n.open(t)}>${r("action.edit")}</button>
      ${e}
      <button class="small danger" aria-label="${r("action.delete")}: ${i}" @click=${()=>n.ask({type:"delete",ref:t})}>
        ${r("action.delete")}
      </button>
    </div>
  </td>`}function X(n,t,e,r,i){return l`<div class="section-head">
    <h3 id=${t}>${e}</h3>
    ${r?l`<button class="small" @click=${r}>${i??n.t("action.add")}</button>`:p}
  </div>`}function Oo(n,t,e,r){let i=n.t,o=n.draft?jt(n.draft,n.today)===e:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
    ${X(n,"bi-h",i("section.billing"))}
    <dl class="terms">
      ${A(i("field.billing_first_end"),t.billing_first_end?v(t.billing_first_end,n.locale):i("billing.from_start"))}
      ${A(i("field.billing_months"),String(t.billing_months??12))}
      ${A(i("billing.last_day"),V(t)?v(V(t),n.locale):i("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${()=>n.open({kind:"contract",index:e})}>${i("action.edit_billing")}</button></div>
    ${o&&n.balance?oa(n,n.balance):p}
    ${sa(n,t,e,r)}
  </div>`}function oa(n,t){let e=n.t,r=n.locale,i=n.currency,o=n.draft?.category??"other",s=Je(cr(t.balance),o);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${e("billing.balance.title")}</h4>
      ${t.warning?l`<span class="badge warning">${e(`billing.warning.${t.warning}`)}</span>`:p}
    </div>
    <dl class="terms">
      ${A(e("billing.balance.expected"),`${z(t.balance,i,r)}${s?` (${e(`billing.direction.${s}`)})`:""}`)}
      ${A(e("billing.balance.range"),t.low!==null&&t.high!==null?e("billing.balance.between",{low:z(t.low,i,r),high:z(t.high,i,r)}):e("billing.balance.no_range"))}
      ${A(e("billing.balance.period"),`${v(t.periodStart,r)} – ${v(t.periodEnd,r)}`)}
      ${A(e("billing.balance.advances"),E(t.advances,i,r))}
      ${A(e("billing.balance.threshold"),t.threshold===null?e("billing.balance.warning_off"):E(t.threshold,i,r))}
      ${A(e("billing.balance.drift"),t.drift===null?e("billing.balance.no_drift"):Be(t.drift,r)||"0 %")}
      ${A(e("billing.balance.projection"),`${e(`billing.projection.${t.projection??"unavailable"}`)}${t.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`)}
    </dl>
    <p class="muted fine-print">${e("billing.balance.note")}</p>
  </div>`}function sa(n,t,e,r){let i=n.t,o=n.draft,s=t.bills??[];if(!ho(t)&&s.length===0)return p;let a=go(o,e,n.result?.billing_periods??[],n.result?.deadlines??[]),c=n.locale,d=n.currency,u=(h="")=>n.open({kind:"bill",contract:e,index:-1},!0,{period_end:h,total:""}),m=h=>{let g=s[h],f=Je(cr(g.balance),o.category);return l`<td class="num">${E(g.total,d,c,6)}</td>
      <td class="num">${g.balance===null||g.balance===void 0||g.balance===""?"–":l`${E(String(g.balance).replace(/^-/,""),d,c,6)}${f?l`<br /><span class="muted">${i(`billing.direction.${f}`)}</span>`:p}`}</td>
      ${aa(n,e,h)}`};return l`<div class="subsection" role="group" aria-labelledby="bills-h">
    <div class="section-head">
      <h4 id="bills-h">${i("billing.bills.title")}</h4>
      <button class="small" @click=${()=>u()}>${i("billing.action.record")}</button>
    </div>
    ${a.periods.length===0&&a.unmatched.length===0?l`<p class="muted flush">${i("billing.bills.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr>
            <th>${i("billing.bills.period")}</th><th>${i("billing.bills.check")}</th>
            <th class="num">${i("billing.bills.total")}</th><th class="num">${i("billing.bills.balance")}</th>
            <th><span class="visually-hidden">${i("common.actions")}</span></th>
          </tr></thead>
          <tbody>
            ${a.periods.map(h=>{let g=h.bill===null?null:{kind:"bill",contract:e,index:h.bill};return l`<tr class=${g?Y(g,r):""}>
                <td>${v(h.start,c)} – ${v(h.end,c)}</td>
                <td>${h.check?i(`deadline_state.${h.check}`):"–"}</td>
                ${h.bill===null?l`<td colspan="2" class="muted">${i("billing.bills.no_bill")}</td>
                      <td class="actions-cell"><div class="actions">
                        <button class="small" aria-label="${i("billing.action.record")}: ${v(h.end,c)}" @click=${()=>u(h.end)}>${i("billing.action.record")}</button>
                      </div></td>`:m(h.bill)}
              </tr>`})}
            ${a.unmatched.map(h=>l`<tr class=${Y({kind:"bill",contract:e,index:h},r)}>
              <td>${i("billing.bills.ending",{date:v(s[h].period_end,c)})} <span class="badge warning">${i("billing.bills.unmatched")}</span></td>
              <td>–</td>
              ${m(h)}
            </tr>`)}
          </tbody></table></div>`}
    ${a.unmatched.length?l`<p class="muted fine-print">${i("billing.bills.unmatched_hint")}</p>`:p}
  </div>`}function aa(n,t,e){let r=n.t,i=n.draft,o=i.contracts[t],s=(o.bills??[])[e],a={kind:"bill",contract:t,index:e},c=n.describe(a),d=sn(i,t,s),u=l`<button
    class="small"
    ?disabled=${!o.contract_id}
    title=${o.contract_id?p:r("billing.status.contract_unsaved")}
    aria-label="${r("billing.action.compare")}: ${c}"
    @click=${()=>n.compare(t,e)}
  >${r("billing.action.compare")}</button>`,m=d.state==="none"?p:l`<button
            class="small"
            ?disabled=${d.state!=="ready"}
            title=${d.state==="no_contract"?r("billing.take.no_contract"):p}
            aria-label="${r("billing.action.take")}: ${c}"
            @click=${()=>n.takeAdvance(t,e)}
          >${r("billing.action.take")}</button>
          ${d.state==="taken"?l`<span class="badge success">${r("billing.take.taken")}</span>`:p}
          ${d.state==="no_contract"?l`<span class="badge">${r("billing.take.no_contract_short")}</span>`:p}`;return Q(n,a,l`${u}${m}`)}function Lo(n,t){if(t.kind!=="bill_check"||wt(t)!=="open"||!n.draft)return p;let e=bo(n.draft,t),r=fo(t);if(e===null||!r||(n.draft.contracts[e].bills??[]).some(o=>o.period_end===r))return p;let i=n.t;return l`<button
    class="small"
    aria-label="${i("billing.action.record")}: ${v(r,n.locale)}"
    @click=${()=>{n.select(e),n.open({kind:"bill",contract:e,index:-1},!0,{period_end:r,total:""})}}
  >${i("billing.action.record")}</button>`}function Bo(n,t,e,r){let i=n.t,o={kind:"contract",index:e},s=n.locale,a=d=>d?`${d.number} ${i(d.number===1?`unit_one.${d.unit}`:`unit.${d.unit}`)}`:"–",c=t.first_term_end?v(t.first_term_end,s):t.minimum_term?t.minimum_term===1?i("contract.month_one"):i("contract.months",{count:t.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${et(t)}</h2>
        <span class="muted">${t.contract_key??i("contract.new_key")}</span>
        ${tn(r,o)?l` <span class="badge error">${i("findings.badge")}</span>`:p}
        ${t.outcome?l` <span class="badge">${i(`outcome.${t.outcome}`)}</span>`:p}
      </div>
      <div class="actions">
        <button @click=${()=>n.open(o)}>${i("action.edit_contract")}</button>
        <button @click=${()=>n.followUp(e)}>${i("action.follow_up")}</button>
        <button class="danger" @click=${()=>n.ask({type:"delete",ref:o})}>${i("action.delete_contract")}</button>
      </div>
    </div>
    <dl class="terms">
      ${A(i("field.start"),v(t.start,s))}
      ${A(i("field.end"),t.end?v(t.end,s):i("contract.open_ended"))}
      ${A(i("field.renewal"),i(`option.renewal.${t.renewal}`))}
      ${A(i("contract.term"),c)}
      ${A(i("field.notice_period"),a(t.notice_period))}
      ${t.renewal==="indefinite"?A(i("field.renewal_notice"),a(t.renewal_notice)):p}
      ${t.renewal==="fixed"?A(i("field.renewal_months"),String(t.renewal_months??"–")):p}
      ${A(i("contract.guarantee"),t.guarantee_until?`${t.guarantee_type?i(`option.guarantee_type.${t.guarantee_type}`)+", ":""}${i("common.until_date",{date:v(t.guarantee_until,s)})}`:"–")}
      ${A(i("field.special_preset"),t.special_preset?i(`option.special_preset.${t.special_preset}`):i("option.category_default"))}
      ${t.source_ref?A(i("field.source_ref"),t.source_ref):p}
    </dl>
    ${la(n,t,e,r)} ${ca(n,t,e,r)}
    ${da(n,t,e,r)} ${ua(n,t,e,r)}
    ${Oo(n,t,e,r)}
  </section>`}function la(n,t,e,r){let i=n.t,o=n.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
    ${X(n,"pp-h",i("section.price_periods"),()=>n.open({kind:"price_period",contract:e,index:-1},!0),i("action.add_price_period"))}
    ${t.price_periods.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr>
            <th>${i("field.valid_from")}</th><th>${i("field.valid_to")}</th><th>${i("field.components")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th>
          </tr></thead>
          <tbody>
            ${ve(t.price_periods,s=>s.valid_from).map(s=>{let a=t.price_periods[s],c={kind:"price_period",contract:e,index:s},d=Ei(t,a.valid_from),u=Ke(o,a.valid_from);return l`<tr class=${Y(c,r,d)}>
                <td>${v(a.valid_from,n.locale)} ${d?l`<span class="badge">${i("common.inactive")}</span>`:p}</td>
                <td>${a.valid_to?v(a.valid_to,n.locale):"–"}</td>
                <td><ul class="components">
                  ${a.components.map(m=>{let h=Ve(m,u),g=m.kind==="other_fixed"&&m.label?m.label:i(`option.component_kind.${m.kind}`);return l`<li>${g}, ${i(`option.basis.${m.basis}`)}:
                      ${i("price.gross")} ${h.gross===null?"–":N(h.gross,n.locale)} /
                      ${i("price.net")} ${h.net===null?"–":N(ze(h.net),n.locale)}
                      ${m.taxed===!1?l`<span class="badge">${i("price.untaxed")}</span>`:p}</li>`})}
                </ul></td>
                ${Q(n,c,l`<button class="small" aria-label="${i("action.copy")}: ${n.describe(c)}" @click=${()=>n.ask({type:"copy_period",ref:c})}>${i("action.copy")}</button>`)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function ca(n,t,e,r){let i=n.t;return l`<div class="section" role="region" aria-labelledby="no-h">
    ${X(n,"no-h",i("section.notices"),()=>n.open({kind:"notice",contract:e,index:-1},!0),i("action.add_notice"))}
    ${t.notices.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.received")}</th><th>${i("field.effective")}</th><th>${i("field.kind")}</th><th>${i("field.special_cancellation")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(t.notices,o=>o.effective).map(o=>{let s=t.notices[o],a={kind:"notice",contract:e,index:o},c=s.special_cancellation===!0?i("option.yes"):s.special_cancellation===!1?i("option.no"):i("option.default");return l`<tr class=${Y(a,r)}>
                <td>${v(s.received,n.locale)}</td>
                <td>${v(s.effective,n.locale)}</td>
                <td>${i(`option.kind.${s.kind}`)}</td>
                <td>${c}</td>
                ${Q(n,a)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function da(n,t,e,r){let i=n.t,o=n.currency;return l`<div class="section" role="region" aria-labelledby="bo-h">
    ${X(n,"bo-h",i("section.bonuses"),()=>n.open({kind:"bonus",contract:e,index:-1},!0),i("action.add_bonus"))}
    ${t.bonuses.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.label")}</th><th class="num">${i("field.amount")}</th><th>${i("field.expected")}</th><th>${i("field.received")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(t.bonuses,s=>s.expected).map(s=>{let a=t.bonuses[s],c={kind:"bonus",contract:e,index:s};return l`<tr class=${Y(c,r)}>
                <td>${a.label}</td>
                <td class="num">${E(a.amount,o,n.locale,6)}</td>
                <td>${v(a.expected,n.locale)}</td>
                <td>${a.received?v(a.received,n.locale):l`<span class="badge warning">${i("bonus.pending")}</span>`}</td>
                ${Q(n,c)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function ua(n,t,e,r){let i=n.t,o=n.currency;return l`<div class="section" role="region" aria-labelledby="ad-h">
    ${X(n,"ad-h",i("section.advances"),()=>n.open({kind:"advance",contract:e,index:-1},!0),i("action.add_advance"))}
    ${t.advances.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.first_instalment")}</th><th class="num">${i("field.amount")}</th><th>${i("field.interval_months")}</th><th><span class="visually-hidden">${i("common.state")}</span></th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(t.advances,s=>s.valid_from).map(s=>{let a=t.advances[s],c={kind:"advance",contract:e,index:s},d=Ti(t,a);return l`<tr class=${Y(c,r,d)}>
                <td>${v(a.valid_from,n.locale)}</td>
                <td class="num">${E(a.amount,o,n.locale,6)}</td>
                <td>${i(`option.interval_months.${a.interval_months??1}`)}</td>
                <td>
                  ${a.in_arrears?l`<span class="badge">${i("advance.in_arrears")}</span>`:p}
                  ${d?l`<span class="badge">${i("common.inactive")}</span>`:p}
                </td>
                ${Q(n,c)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function No(n,t,e,r){if(t)return l`<p class="error-text" role="alert">${F(t,e)}</p>`;if(!n)return l`<p class="muted" role="status">${e("status.checking")}</p>`;let i=n.findings??[],o=n.changes??[],s=n.deadlines??{},a=n.gaps??[],c=(d,u)=>u&&u.length?l`<h3>${d}</h3><ul>${u.map(m=>l`<li>${v(m.date,r)}: ${m.title??e(`deadline_kind.${m.kind}`)}</li>`)}</ul>`:p;return l`
      ${i.length?l`<p class="error-text" role="alert">${e("preview.invalid",{count:i.length})}</p>
            <ul>${i.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <h3>${e("preview.changes")}</h3>
      ${o.length?l`<ul>${o.map(d=>l`<li>${e(`change.${d.change}`)}: ${e(`kind.${d.type}`)}
              ${d.type==="contract"?d.id:d.contract_key?`(${d.contract_key})`:d.type==="tax_period"||d.type==="conversion_period"?v(d.id,r):""}</li>`)}</ul>`:l`<p class="muted">${e("preview.no_changes")}</p>`}
      ${c(e("preview.deadlines_added"),s.added)}
      ${c(e("preview.deadlines_changed"),s.changed)}
      ${c(e("preview.deadlines_removed"),s.removed)}
      ${a.length?l`<h3>${e("preview.gaps")}</h3><ul>${a.map(d=>l`<li>${e(`gap.${d.kind}`)}: ${v(d.first,r)} – ${d.last?v(d.last,r):e("contract.open_ended")}</li>`)}</ul>`:p}
    `}function qo(n,t){let e=n.t,r=n.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
    ${X(n,"tax-h",e("section.tax_periods"),()=>n.open({kind:"tax_period",index:-1},!0),e("action.add_tax_period"))}
    ${r.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${e("field.valid_from")}</th><th class="num">${e("field.rate")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(r,i=>i.valid_from).map(i=>{let o=r[i],s={kind:"tax_period",index:i};return l`<tr class=${Y(s,t)}>
                <td>${v(o.valid_from,n.locale)}</td>
                <td class="num">${N(o.rate,n.locale)} %</td>
                ${Q(n,s)}
              </tr>`})}
          </tbody></table></div>`}
  </section>`}function Ho(n,t){let e=n.t,r=n.draft,i=r.conversion_periods??[],o=n.result?.gas_unit;return r.category!=="gas"||o!=="m³"&&i.length===0?p:l`<section class="card section" aria-labelledby="conv-h">
    ${X(n,"conv-h",e("section.conversion_periods"),()=>n.open({kind:"conversion_period",index:-1},!0),e("action.add_conversion_period"))}
    ${i.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${e("field.valid_from")}</th><th class="num">${e("field.calorific_value")}</th><th class="num">${e("field.z_number")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(i,s=>s.valid_from).map(s=>{let a=i[s],c={kind:"conversion_period",index:s};return l`<tr class=${Y(c,t)}>
                <td>${v(a.valid_from,n.locale)}</td>
                <td class="num">${N(a.calorific_value,n.locale)}</td>
                <td class="num">${N(a.z_number,n.locale)}</td>
                ${Q(n,c)}
              </tr>`})}
          </tbody></table></div>`}
  </section>`}function zo(n){let t=n.t,e=n.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
    ${X(n,"dl-h",t("section.deadlines"))}
    <p class="muted">${t("deadlines.read_only")}</p>
    ${n.dirty?l`<p class="muted">${t("deadlines.saved_state")}</p>`:p}
    ${e.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${t("deadline.date")}</th><th>${t("deadline.kind")}</th><th>${t("deadline.contract")}</th><th>${t("deadline.remind_on")}</th><th>${t("deadline.state")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
          <tbody>
            ${e.map(r=>l`<tr class=${r.state&&r.state!=="open"?"inactive":""}>
              <td>${v(r.date,n.locale)} ${r.overdue&&wt(r)==="open"?l`<span class="badge error">${t("deadline.overdue")}</span>`:p}</td>
              <td>${t(`deadline_kind.${r.kind}`)}${Uo(r)?l` <span class="badge warning">${t(`billing.warning.${Uo(r)}`)}</span>`:p}</td>
              <td>${r.contract_key??"–"}</td>
              <td>${r.remind_on?v(r.remind_on,n.locale):"–"}</td>
              <td>${t(`deadline_state.${wt(r)}`)}${r.decision?l`, ${t(`outcome.${r.decision}`)}`:p}</td>
              <td class="actions-cell">${Lo(n,r)}</td>
            </tr>`)}
          </tbody></table></div>`}
  </section>`}function Uo(n){let t=n.balance_direction;return n.kind==="advance_check"&&(t==="shortfall"||t==="surplus")?t:null}function Ko(n,t=Ce(n)[0]){return{kind:n,basis:t,taxed:!0,label:"",mode:"gross",text:"",edited:!0}}function Vo(n,t,e){let r=t===null&&n.taxed!==!1&&!n.includes_tax?"net":"gross";return{original:n,kind:n.kind,basis:n.basis,taxed:n.taxed!==!1,label:n.label??"",mode:r,text:Xn(n,r,t).replace(".",e),edited:!1}}function pr(n){return{...n.original,kind:n.kind,basis:n.basis,taxed:n.taxed,label:n.kind==="other_fixed"&&n.label.trim()?n.label.trim():null}}function mr(n,t){let e=pr(n);return n.edited===!1?e:Ni(e,n.mode,n.text,t)}function hr(n,t){let e=mr(n,t);if(!e)return null;let r=Ve(e,t);return n.mode==="gross"?r.net:r.gross}function un(n,t,e,r){if(n.mode===t)return n;let i=hr(n,e);return{...n,mode:t,text:i===null?n.text:ze(i).replace(".",r)}}function Wo(n){return n.text.trim()===""?"required":he(n.text).problem}function jo(n,t){let e=te(n);return e.includes(t)?e:[...e,t]}function Yo(n,t){let e=Ce(n);return e.includes(t)?e:[...e,t]}function pn(n){let t=n.t;return n.rows.map((e,r)=>{let i=n.idOf(r),o=n.messagesOf(r),s=hr(e,n.rate),a=c=>n.onChange(r,c);return l`<div class="component" role="group" aria-label=${t("price.component_n",{n:r+1})}>
      <div class="component-grid">
        <div class="field">
          <label for="${i}-kind">${t("field.kind")}</label>
          <select
            id="${i}-kind"
            @change=${c=>{let d=c.target.value,u=Ce(d);a({kind:d,basis:u.includes(e.basis)?e.basis:u[0]})}}
          >
            ${jo(n.category,e.kind).map(c=>l`<option value=${c} ?selected=${e.kind===c}>${t(`option.component_kind.${c}`)}</option>`)}
          </select>
        </div>
        <div class="field">
          <label for="${i}-basis">${t("field.basis")}</label>
          <select id="${i}-basis" @change=${c=>a({basis:c.target.value})}>
            ${Yo(e.kind,e.basis).map(c=>l`<option value=${c} ?selected=${e.basis===c}>${t(`option.basis.${c}`)}</option>`)}
          </select>
        </div>
        ${e.kind==="other_fixed"?l`<div class="field">
              <label for="${i}-label">${t("field.component_label")}</label>
              <input
                id="${i}-label"
                maxlength=${100}
                .value=${e.label}
                @input=${c=>a({label:c.target.value})}
              />
            </div>`:p}
        <label class="check"
          ><input
            type="checkbox"
            .checked=${e.taxed}
            @change=${c=>a({taxed:c.target.checked})}
          />${t("field.taxed")}</label
        >
      </div>
      <div class="component-grid">
        <div class="field">
          <label for="${i}-mode">${t("field.entry_mode")}</label>
          <select
            id="${i}-mode"
            ?disabled=${!e.taxed}
            @change=${c=>n.onMode(r,c.target.value)}
          >
            <option value="gross" ?selected=${e.mode==="gross"}>${t("price.includes_tax")}</option>
            <option value="net" ?selected=${e.mode==="net"}>${t("price.excludes_tax")}</option>
          </select>
        </div>
        <div class="field">
          <label for="${i}-amount">${t("field.amount")} *</label>
          <input
            id="${i}-amount"
            inputmode="decimal"
            aria-required="true"
            aria-invalid=${o.amountInvalid?"true":"false"}
            aria-describedby=${o.amountInvalid?`${i}-amount-msg`:`${i}-amount-other`}
            .value=${e.text}
            @input=${c=>a({text:c.target.value,edited:!0})}
          />
        </div>
        <div class="field">
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?l`${e.mode==="gross"?t("price.net"):t("price.gross")}:
                ${s===null?"–":N(ze(s),n.locale)}`:t("price.untaxed")}</span
          >
          <button type="button" class="small danger" @click=${()=>n.onRemove(r)}>${t("action.remove_component")}</button>
        </div>
      </div>
      ${W(`${i}-amount-msg`,o.own,o.found)}
    </div>`})}var pa=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),ma=0,fr=class extends T{constructor(){super();this.uid=`f${ma+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[D,ge,x`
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
      .component {
        margin-top: 10px;
      }
      .component:first-of-type {
        margin-top: 0;
      }
      .add-component {
        margin-top: 10px;
      }
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=qi(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(r=>Vo(r,e,this.context.decimalSign))}}rate(e){return Ke(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:r}=Hi(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),o=[];this.rows.forEach((s,a)=>{let c=s.edited===!1?null:Wo(s);c&&r.push({field:`components[${a}].amount`,code:c}),o.push(mr(s,i)??pr(s))}),e.components=o}return{item:e,problems:r}}changed(){let{item:e,problems:r}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:r},bubbles:!0,composed:!0}))}setValue(e,r){this.values={...this.values,[e]:r},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${Xt[this.kind].map(r=>r.visible&&!r.visible(this.values)?p:this.renderField(r,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,r){return{server:this.findings.get(e)??[],own:r.filter(i=>i.field===e)}}renderMessages(e,r,i){return e.length===0&&r.length===0?p:l`<ul class="messages" id=${i??p} role="alert">
      ${r.map(o=>l`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${e.map(o=>l`<li>${o.message||o.code}</li>`)}
    </ul>`}renderField(e,r){let i=this.t,{server:o,own:s}=this.messagesFor(e.name,r),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:s.map(d=>i(`problem.${d.code}`)),found:o,help:pa.has(e.name)?i(`help.${e.name}`):void 0},c=this.values[e.name];switch(e.type){case"components":return this.renderComponents(r);case"boolean":return To({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:c===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return Eo({...a,value:String(c??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=c??{number:"",unit:"months"};return ln({...a,number:d.number??"",unit:d.unit,units:Pt.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}case"lead_days":{let d=c??{},u={...a,help:i("help.lead_days")},m=Ae(u)?"true":"false";return l`<fieldset aria-describedby=${Ze(u)}>
          <legend>${u.label}</legend>
          <span class="hint" id="${u.id}-help">${u.help}</span>
          <div class="lead">
            ${Oe.map(h=>{let g=this.fieldId(`lead_${h}`);return l`<div class="field">
                <label for=${g}>${i(`deadline_kind.${h}`)}</label>
                <input
                  id=${g}
                  type="number"
                  min="0"
                  max=${3650}
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${m}
                  .value=${d[h]??""}
                  @input=${f=>this.setValue(e.name,{...d,[h]:f.target.value})}
                />
              </div>`})}
          </div>
          ${W(`${u.id}-msg`,u.own,u.found)}
        </fieldset>`}default:return Qe({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(c??""),min:e.type==="date"?Pe:e.type==="integer"?e.min:void 0,max:e.type==="date"?Fe:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let r=this.t;if(e.type==="tristate")return[["",r("option.default")],["yes",r("option.yes")],["no",r("option.no")]];if(e.name==="period_id"){let o=this.context.periods??[];return[["",r("option.none")],...o.filter(s=>s.period_id).map(s=>[s.period_id,r("notice.period_option",{from:s.valid_from})])]}let i=(e.options??[]).map(o=>[String(o),r(`option.${e.name}.${o}`)]);if(e.empty){let o=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",r(o)])}return i}setRow(e,r){let i=this.rows.slice();i[e]={...i[e],...r},this.rows=i,this.changed()}switchMode(e,r){this.setRow(e,un(this.rows[e],r,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,Ko(te(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((r,i)=>i!==e),this.changed()}rowMessages(e,r){let i=`components[${e}]`,o=this.messagesFor(`${i}.amount`,r),s=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:o.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...s,...o.server],amountInvalid:o.own.length+o.server.length>0}}renderComponents(e){let r=this.t,i=this.rate(this.values),{server:o,own:s}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${r("field.components")}</legend>
      ${i===null?l`<p class="hint">${r("price.no_tax_rate")}</p>`:l`<p class="hint">${r("price.tax_rate",{rate:N(i,this.context.locale)})}</p>`}
      ${pn({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,t:r,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setRow(a,c),onMode:(a,c)=>this.switchMode(a,c),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${r("action.add_component")}</button>
      </div>
      ${this.renderMessages(o,s)}
    </fieldset>`}};M("household-contracts-item-form",fr);var Xo=x`
  .chart .line,
  .legend .line {
    fill: none;
    stroke: var(--primary-color);
    stroke-width: 2;
  }
  .chart .bonus {
    stroke: var(--accent-color, #ff9800);
    stroke-dasharray: 3 3;
  }
  .chart .bonus-dot,
  .legend .bonus-dot {
    fill: var(--accent-color, #ff9800);
  }
`;function Go(n,t){if(!n.current||n.months.length===0)return p;let{t:e,locale:r,currency:i}=t,o=no(n),s=u=>E(u,i,r),a=u=>Ot(u,i,r),c=o.left+o.plotWidth,d=o.top+o.plotHeight;return l`<figure class="chart">
    <figcaption><h3>${e("offer.chart.title")}</h3></figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      ${o.ticks.map(u=>L`<line class=${u.value===0?"axis":"grid"} x1=${o.left} x2=${c} y1=${u.y} y2=${u.y}></line>
          <text x=${o.left-6} y=${u.y+4} text-anchor="end">${a(u.value)}</text>`)}
      ${o.bonuses.map(u=>L`<line class="bonus" x1=${u.x} x2=${u.x} y1=${o.top} y2=${d}></line>`)}
      <path class="line" d=${Ut(o.points)}></path>
      ${o.bonuses.map(u=>{let m=o.points[n.months.findIndex(h=>h.month===u.month)];return m?L`<circle class="bonus-dot" cx=${m.x} cy=${m.y} r="3.5"></circle>`:p})}
      ${o.labels.map(u=>L`<text x=${u.x} y=${o.height-6} text-anchor="middle">${u.month}</text>`)}
    </svg>
    <ul class="legend">
      <li>
        <svg viewBox="0 0 18 12" aria-hidden="true"><path class="line" d="M1 6H17"></path></svg>${e("offer.chart.line")}
      </li>
      ${o.bonuses.length?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle class="bonus-dot" cx="9" cy="6" r="3.5"></circle></svg>${e("offer.chart.bonus")}
          </li>`:p}
      <li>${e("offer.chart.axis")}</li>
    </ul>
    <div class="visually-hidden">
      <table>
      <caption>${e("offer.chart.values")}</caption>
      <thead>
        <tr>
          <th scope="col">${e("offer.chart.month")}</th>
          <th scope="col">${e("offer.column.current")}</th>
          <th scope="col">${e("offer.column.offer")}</th>
          <th scope="col">${e("section.bonuses")}</th>
          <th scope="col">${e("offer.chart.cumulative")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.months.map(u=>l`<tr>
            <th scope="row">${u.last?e("offer.result.month_ref",{month:u.month,date:v(u.last,r)}):u.month}</th>
            <td>${s(u.current)}</td>
            <td>${s(u.offer)}</td>
            <td>${u.bonuses?s(u.bonuses):"–"}</td>
            <td>${z(u.cumulative,i,r)}</td>
          </tr>`)}
      </tbody>
      </table>
    </div>
  </figure>`}var ha=0,gr=class extends T{constructor(){super();this.inputKey="";this.uid=`o${ha+=1}`;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=rr("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new be({request:e=>(this.requested=e,this.pending=!0,Hr(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=F(e,this.t,ji)},keyOf:e=>e.key})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=rr(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[D,pe,Z,ge,Kt,Xo,x`
      :host {
        display: grid;
        gap: 16px;
      }
      .section {
        display: grid;
        gap: 12px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 12px;
        align-items: start;
      }
      fieldset {
        display: grid;
        gap: 10px;
        min-width: 0;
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
      .component:first-of-type {
        padding-top: 0;
      }
      .component-grid {
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      }
      .check {
        min-height: 36px;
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
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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
      caption.hint {
        text-align: start;
        padding-bottom: 4px;
      }
    `]}todayDate(){return this.today??ue()}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r])),this.schedule()}schedule(){let{offer:e,consumption:r,problems:i}=Zt(this.form,this.category),o=JSON.stringify([e,r]);if(this.inputKey=o,i.length>0){this.comparer.cancel(),this.pending=!1;return}if(o===this.comparer.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:o,offer:e,consumption:r})}onResult(e){this.pending=!1,this.error=null;let r=Gi(e),i=this.requested?.key??"";if(!r.valid){this.findings=Xi(r.findings);return}this.findings=new Map,this.result=r,this.resultKey=i}setComponent(e,r){let i=this.form.components.slice();i[e]={...i[e],...r},this.change({components:i},`components[${e}].amount`)}setBonus(e,r,i){let o=this.form.bonuses.slice();o[e]={...o[e],...r},this.change({bonuses:o},`bonuses[${e}].${i}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||P(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let r={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:r,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return Zt(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}state(e,r,i){return{id:`${this.uid}-${e}`,label:r,own:i.filter(o=>o.field===e).map(o=>this.t(`problem.${o.code}`)),found:this.findings.get(e)??[]}}messages(e,r){let i=this.state(e,"",r);return W(`${i.id}-msg`,i.own,i.found)}invalid(e,r){return r.some(i=>i.field===e)||(this.findings.get(e)?.length??0)>0}input(e,r,i,o,s,a={}){let c=a.type==="date"?"date":a.decimal?"decimal":a.numeric?"integer":"text";return Qe({...this.state(e,r,s),required:a.required,help:a.help,type:c,numberInput:a.type==="number",value:i,min:a.min,max:a.max,maxlength:c==="text"?100:void 0,onInput:o})}durationField(e,r){let i=this.t,o=this.form[e];return ln({...this.state(e,i(`field.${e}`),r),number:o.number,unit:o.unit,units:Pt.map(s=>[s,i(`unit.${s}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:s=>this.change({[e]:s},e)})}renderForm(e){let r=this.t,i=this.form,o=this.todayDate(),s=B(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <div class="grid">
        ${this.input("supplier",r("field.supplier"),i.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",r("field.tariff"),i.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",r("field.start"),i.start,d=>this.change({start:d},"start"),e,{type:"date",min:P(o,1),max:so(o),help:a?r("offer.help.start",{date:v(a,this.locale)}):r("offer.help.start_unknown")})}
        ${s?this.input("consumption",r("offer.field.consumption",{unit:this.unit??""}),i.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:r(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):p}
      </div>
      ${this.renderComponents(e)}
      <div class="grid">
        ${this.input("minimum_term",r("offer.field.minimum_term"),i.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(fe),numeric:!0,help:r("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${r("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${It.map(d=>l`<option value=${d} ?selected=${i.renewal===d}>${r(`option.renewal.${d}`)}</option>`)}
          </select>
          ${this.messages("renewal",e)}
        </div>
        ${this.durationField("notice_period",e)}
        ${i.renewal==="indefinite"?this.durationField("renewal_notice",e):p}
        ${i.renewal==="fixed"?this.input("renewal_months",r("field.renewal_months"),i.renewal_months,d=>this.change({renewal_months:d},"renewal_months"),e,{type:"number",min:"1",numeric:!0}):p}
        <div class="field">
          <label for="${this.uid}-gt">${r("field.guarantee_type")}</label>
          <select id="${this.uid}-gt" @change=${d=>this.change({guarantee_type:d.target.value},"guarantee_type")}>
            <option value="" ?selected=${i.guarantee_type===""}>${r("option.not_set")}</option>
            ${Ft.map(d=>l`<option value=${d} ?selected=${i.guarantee_type===d}>${r(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",r("offer.field.guarantee_months"),i.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(fe),numeric:!0})}
      </div>
      ${this.renderBonuses(e)}
    </form>`}rowMessages(e,r){let i=`components[${e}]`,o=[i,`${i}.label`,`${i}.amount`];return{own:r.filter(s=>o.includes(s.field)).map(s=>this.t(`problem.${s.code}`)),found:o.flatMap(s=>this.findings.get(s)??[]),amountInvalid:this.invalid(`${i}.amount`,r)}}renderComponents(e){let r=this.t,i=this.rateDay(),o=Ke(this.taxPeriods,i),s=te(this.category);return l`<fieldset>
      <legend>${r("field.components")} *</legend>
      <span class="hint"
        >${o===null?r("offer.help.no_tax_rate",{date:v(i,this.locale)}):r("offer.help.tax_rate",{date:v(i,this.locale),rate:N(o,this.locale)})}</span
      >
      ${pn({rows:this.form.components,category:this.category,rate:o,locale:this.locale,t:r,idOf:a=>`${this.uid}-c${a}`,messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setComponent(a,c),onMode:(a,c)=>this.setComponent(a,un(this.form.components[a],c,o,Le(this.locale))),onRemove:a=>this.change({components:this.form.components.filter((c,d)=>d!==a)},"components")})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,nr(s[0])]},"components")}>
          ${r("action.add_component")}
        </button>
      </div>
      ${this.messages("components",e)}
    </fieldset>`}renderBonuses(e){let r=this.t,i=this.form.bonuses;return l`<fieldset>
      <legend>${r("section.bonuses")}</legend>
      <span class="hint">${r("offer.help.bonuses")}</span>
      ${i.map((o,s)=>{let a=`bonuses[${s}]`;return l`<div class="row" role="group" aria-label=${r("offer.bonus_n",{n:s+1})}>
          ${this.input(`${a}.label`,r("field.label"),o.label,c=>this.setBonus(s,{label:c},"label"),e,{required:!0})}
          ${this.input(`${a}.amount`,r("field.amount"),o.amount,c=>this.setBonus(s,{amount:c},"amount"),e,{required:!0,decimal:!0})}
          ${this.input(`${a}.after_months`,r("offer.field.after_months"),o.after_months,c=>this.setBonus(s,{after_months:c},"after_months"),e,{type:"number",min:"0",max:String(fe),numeric:!0,required:!0})}
          <div class="field">
            <button type="button" class="small danger" @click=${()=>this.change({bonuses:i.filter((c,d)=>d!==s)},"bonuses")}>
              ${r("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(a,e)}
        </div>`})}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${i.length>=tr}
          @click=${()=>this.change({bonuses:[...i,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${r("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </fieldset>`}status(e){let r=ao({pending:this.pending,inputProblems:Zt(this.form,this.category).problems.length,ownProblems:e.length,findings:this.findings.size,shown:!!this.result,current:this.resultKey===this.inputKey});return r?this.t(`offer.status.${r}`):""}money(e){return E(e,this.result?.currency??this.currency,this.locale)}monthRef(e,r){let i=this.t;return e?e.last?i("offer.result.month_ref",{month:e.month,date:v(e.last,this.locale)}):i("offer.result.month_only",{month:e.month}):i("offer.result.none_within",{count:r})}renderResult(e){let r=this.t,i=this.locale,o=Qi(e,this.category),s=Zi(e),a=e.current,c=g=>l`<td class="num">${this.money(g)}</td>`,d=(g,f,$,k=!1)=>l`<tr>
        <th scope="row">${k?l`<strong>${r(g)}</strong>`:r(g)}</th>
        ${a?c(f):l`<td class="num">–</td>`} ${c($)}
      </tr>`,u=g=>Ji(g),m=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],h=e.currency??this.currency;return l`<div class="section ${this.resultKey!==this.inputKey?"outdated":""}">
      ${o.length?l`<ul class="marks">
            ${o.map(g=>l`<li class=${g.level}>${r(g.key,{count:g.count??0,date:g.date?v(g.date,i):"–"})}</li>`)}
          </ul>`:p}
      ${a?l`<dl class="terms">
            ${m.map(([g,f,$])=>{let k=u(f);return l`<div>
                <dt>${r(g,$)}</dt>
                <dd class="saving ${k}">${z(f,h,i)}</dd>
                <dd class="hint">${k==="none"?"–":r(`offer.result.${k}`)}</dd>
              </div>`})}
            <div>
              <dt>${r("offer.result.break_even")}</dt>
              <dd>${this.monthRef(e.breakEven,e.horizonMonths)}</dd>
            </div>
            <div>
              <dt>${r("offer.result.advantage_ends")}</dt>
              <dd>${this.monthRef(e.advantageEnds,e.horizonMonths)}</dd>
            </div>
          </dl>`:p}
      <div class="table-wrap">
        <table>
          <caption class="hint">
            ${r("offer.result.first_year",{first:v(e.firstYear.first,i),last:v(e.firstYear.last,i)})}
            · ${r("offer.result.term",{count:e.termMonths})}
          </caption>
          <thead>
            <tr>
              <th scope="col"><span class="visually-hidden">${r("offer.column.item")}</span></th>
              <th scope="col" class="num">
                ${r("offer.column.current")}${a?l`<br /><span class="hint">${re(a.supplier,a.tariff)}</span>`:p}
              </th>
              <th scope="col" class="num">${r("offer.column.offer")}<br /><span class="hint">${re(this.form.supplier.trim(),this.form.tariff.trim())}</span></th>
            </tr>
          </thead>
          <tbody>
            ${d("offer.row.fixed",a?.fixed??null,e.offer.fixed)}
            ${d("offer.row.consumption_costs",a?.consumptionCosts??null,e.offer.consumptionCosts)}
            ${d("offer.row.total",a?.total??null,e.offer.total,!0)}
            <tr>
              <th scope="row">${r("offer.row.bonuses")}</th>
              <td class="num">–</td>
              <td class="num">${this.money(e.bonusesInTerm)}</td>
            </tr>
            ${d("offer.row.term_costs",s.current,s.offer,!0)}
          </tbody>
        </table>
      </div>
      <p>
        <strong>${r("offer.basis.label")}:</strong>
        ${r(eo(e,this.category),{count:e.basis.basisDays??0,consumption:Se(e.basis.consumption,e.unit??this.unit,i)})}
      </p>
      ${this.renderSwitch(e)} ${Go(e,{t:this.t,locale:this.locale,currency:e.currency??this.currency})}
      <p class="note">${r("offer.note")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||this.resultKey!==this.inputKey} @click=${this.take}>${r("offer.action.take")}</button>
        <span class="hint">${r("offer.help.take")}</span>
      </div>
    </div>`}renderSwitch(e){let r=this.t,i=to(e),o=i.filter(a=>a.date===void 0&&a.count===void 0),s=i.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
      <h3>${r("offer.switch.title")}</h3>
      <dl class="terms">
        ${s.map(a=>l`<div>
            <dt>${r(a.key)}</dt>
            <dd>${a.count!==void 0?r("offer.switch.days",{count:a.count}):v(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${o.map(a=>l`<p class="flush">${r(a.key)}</p>`)}
      <p class="note">${r("offer.switch.note")}</p>
    </div>`}render(){let e=this.t,r=this.problems(),i=this.status(r);return l`<section class="card section" aria-labelledby="${this.uid}-h">
        <div class="section-head">
          <h2 id="${this.uid}-h">${e("offer.title")}</h2>
          <button @click=${this.back}>${e("action.back")}</button>
        </div>
        <p class="muted flush">${e("offer.intro")}</p>
        ${this.renderForm(r)}
      </section>
      <section class="card section" aria-labelledby="${this.uid}-r">
        <div class="section-head">
          <h2 id="${this.uid}-r">${e("offer.result.title")}</h2>
          <span class="muted" role="status" aria-live="polite">${i}</span>
        </div>
        ${this.error?l`<p class="error-text" role="alert">${this.error}</p>`:p}
        ${this.result?this.renderResult(this.result):l`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};M("household-contracts-offer",gr);var br=class extends T{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=t=>t,this.locale="en"}static{this.styles=[D,Z,x`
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
    `]}render(){let t=this.timeline;if(!t||t.bars.length===0)return l`<p class="muted">${this.t("service.no_contracts")}</p>`;let e=this.t;return l`<div class="scroll" role="group" aria-label=${e("timeline.title")}>
        <div class="track">
          ${t.ticks.map(r=>l`<div class="tick" style="left:${r.left}%">${r.label}</div>`)}
          <div class="axis"></div>
          ${t.gaps.map(r=>l`<div
              class="gap"
              style="left:${r.left}%;width:${r.width}%"
              title=${e("timeline.gap",{first:v(r.first,this.locale),last:v(r.last,this.locale)})}
            ></div>`)}
          ${t.bars.map(r=>{let i=re(r.supplier,r.tariff),o=`${v(r.start,this.locale)} – ${r.openEnded?e("timeline.open_ended"):v(r.end,this.locale)}`;return l`<button
              class="bar ${r.outcome??""} ${r.openEnded?"open":""}"
              style="left:${r.left}%;width:${r.width}%"
              aria-pressed=${this.selected===r.index?"true":"false"}
              title="${i}, ${o}"
              aria-label="${i}, ${o}"
              @click=${()=>this.select(r.index)}
            >
              ${i}
            </button>`})}
          ${t.marks.map(r=>l`<div
              class="mark ${r.kind==="guarantee"?"guarantee":r.state==="open"?"open-deadline":""}"
              style="left:${r.left}%"
              title="${r.kind==="guarantee"?e("timeline.guarantee_end"):e(`deadline_kind.${r.kind}`)}: ${v(r.date,this.locale)}"
            ></div>`)}
          ${t.today!==null?l`<div class="today" style="left:${t.today}%" title=${e("timeline.today")}></div>`:p}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span class="swatch-none">${e("outcome.none")}</span>
        <span class="swatch-keep">${e("outcome.keep")}</span>
        <span class="swatch-switched">${e("outcome.switched")}</span>
        <span class="swatch-cancelled">${e("outcome.cancelled")}</span>
        <span class="swatch-gap">${e("timeline.gap_legend")}</span>
      </div>`}select(t){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:t},bubbles:!0,composed:!0}))}};M("household-contracts-timeline",br);var fa={byItem:new Map,general:[]},ga={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},vr=class extends T{constructor(){super();this.data=new dn(this);this.reported=[null,null];this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.view="sections"}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},view:{state:!0}}}static{this.styles=[D,pe,Z,x`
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
      .buttons {
        flex-wrap: wrap;
      }
      /* The date dialog's one field; the page has no other form. */
      .field {
        display: grid;
        gap: 4px;
      }
      label {
        font-size: 13px;
        color: var(--secondary-text-color);
      }
    `]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let[e,r]=this.reported;(e!==this.data.draft||r!==this.data.original)&&(this.reported=[this.data.draft,this.data.original],this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.view="sections",this.selected=null,this.dialog=null,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=jn(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?co(this.validation.findings??[]):fa}openItem(e,r=!1,i){if(!this.draft)return;let o=this.today(),s=i??Ee(this.draft,e),a=e;if(r){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;s=i??Ui(e.kind,{day:e.kind==="contract"?o:c?.start??o});let d=e.contract!==void 0?this.draft.contracts[e.contract][We[e.kind]]:this.draft[We[e.kind]];a={...e,index:d.length}}s&&(this.dialog={type:"item",ref:a,item:s,isNew:r})}onFormInput(e){let r=this.dialog;!this.draft||r?.type!=="item"||e.detail.problems.length>0||this.data.check(oe(this.draft,r.ref,e.detail.item).data)}onFormSubmit(e){let r=this.dialog;if(!this.draft||r?.type!=="item")return;let{data:i,ref:o}=oe(this.draft,r.ref,e.detail.item);this.dialog=null,o.kind==="contract"&&(this.selected=o.index),this.setDraft(i)}closeDialog(){this.dialog=null,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let r=Fi(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=r.contracts.length?jn(r,this.today()):null),this.setDraft(r)}followUp(e,r){if(!this.draft)return;let{data:i,ref:o}=Li(this.draft,e,r);this.selected=o.index,this.setDraft(i),this.openItem(o)}startFollowUp(e){this.draft&&(Oi(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,r){if(!this.draft||e.contract===void 0)return;let{data:i,ref:o}=Bi(this.draft,e.contract,e.index,r);this.setDraft(i),this.openItem(o)}onOfferTake(e){if(!this.draft)return;let r=e.detail,i=bt(this.draft,r.contractKey);i!==null&&ro(this.draft,r.contractKey)?this.dialog={type:"offer_end",contract:i,take:r}:this.takeOffer(r)}takeOffer(e,r){if(!this.draft)return;let{data:i,ref:o}=oo(this.draft,e.contract,e.contractKey,r);this.view="sections",this.selected=o.index,this.setDraft(i),this.openItem(o)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return l`<div class="page"><div class="banner error" role="alert">${F(this.data.loadError,e,ga)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.placed(),i=this.draft,o=this.result,s=this.selected!==null?i.contracts[this.selected]:void 0,a=this.sectionContext(i);return this.view==="offer"?l`<div class="page">
        ${this.renderHead(o)} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${i.category}
          .unit=${Jt(i.category,o.gas_unit)}
          .meter=${!!o.meter}
          .taxPeriods=${i.tax_periods}
          .today=${o.today}
          .currency=${this.currency()}
          .t=${e}
          .locale=${this.locale}
          @hc-offer-back=${()=>this.view="sections"}
          @hc-offer-take=${this.onOfferTake}
        ></household-contracts-offer>
        ${this.renderDialog(r,a)}
      </div>`:l`<div class="page">
      ${this.renderHead(o)} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${mo(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${c=>this.selected=c.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?Bo(a,s,this.selected,r):p}
      ${qo(a,r)} ${Ho(a,r)} ${zo(a)}
      ${this.renderDialog(r,a)}
    </div>`}renderHead(e){let r=this.t,i=ni(e.link?.url),o=this.dirty,s=this.validation?.findings?.length??0,a="";this.data.saving?a=r("status.saving"):o&&this.data.validating?a=r("status.checking"):o&&s>0?a=l`<span class="error-text">${r("status.findings",{count:s})}</span>`:o?a=r("status.unsaved"):this.message&&(a=this.message);let c=e.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1>${c}</h1>
        <div class="actions">
          <span class="badge">${r(`category.${e.category??ba(this.draft)}`)}</span>
          ${i?l`<a href=${i}>${r("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${a}</span>
        ${this.view==="sections"&&Yi(e.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${r("offer.action.open")}</button>`:p}
        <button ?disabled=${!o||this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${r("action.discard")}</button>
        <button class="primary" ?disabled=${!o||this.data.saving||this.data.stale} @click=${this.preview}>${r("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,r=[];return this.data.stale&&r.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&r.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${F(this.data.validateError,e)}</div>`),r.length?l`${r}`:p}renderFindings(){let e=this.t,r=this.dirty?this.validation?.findings??[]:[];return r.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:r.length})}</h2>
      <ul>
        ${r.map(i=>{let{ref:o}=en(i.path??""),s=o?this.describeRef(o):e("findings.service");return l`<li>
            <span>${s}: ${i.message||i.code}</span>
            ${o&&this.draft&&Ee(this.draft,o)?l` <button class="small" @click=${()=>this.showRef(o)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let r=this.t,i=r(`kind.${e.kind}`),o=this.draft?Ee(this.draft,e):void 0;if(!o)return i;switch(e.kind){case"contract":return`${i} ${et(o)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${r("common.from_date",{date:v(o.valid_from,this.locale)})}`;case"notice":return`${i} ${v(o.effective,this.locale)}`;case"bonus":return`${i} ${o.label}`;case"bill":return`${i} ${v(o.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.currency(),draft:e,result:this.result,balance:this.balance,dirty:this.dirty,open:(r,i,o)=>this.openItem(r,i,o),ask:r=>this.dialog=r,select:r=>this.selected=r,describe:r=>this.describeRef(r),followUp:r=>this.startFollowUp(r),compare:(r,i)=>{this.compare(r,i)},takeAdvance:(r,i)=>this.takeNewAdvance(r,i)}}takeNewAdvance(e,r){let i=this.draft?Mo(this.draft,e,r):null;i&&(this.selected=i.contract,this.setDraft(i.data),this.openItem(i.ref))}async compare(e,r){if(!this.draft||!Do(this.draft,e,r))return;this.dialog={type:"compare",contract:e,index:r,result:null};let i=await Io(this.hass,this.serviceId,this.draft,e,r);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===r&&(this.dialog={type:"compare",contract:e,index:r,...i})}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e,r){let i=Le(this.locale);return{category:e.category,taxPeriods:e.tax_periods,periods:r.contract!==void 0?e.contracts[r.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i}}renderDialog(e,r){let i=this.dialog,o=this.t;if(!i||!this.draft)return p;switch(i.type){case"item":{let s=uo(e.byItem.get(vt(i.ref))??[]),a=o(i.isNew?`dialog.add.${i.ref.kind}`:`dialog.edit.${i.ref.kind}`);return i.ref.kind==="bill"?Po(r,{hass:this.hass,serviceId:this.serviceId,gasUnit:this.result?.gas_unit??null,decimalSign:this.formContext(this.draft,i.ref).decimalSign,ref:i.ref,item:i.item,heading:a,findings:s,onInput:c=>this.onFormInput(c),onSubmit:c=>this.onFormSubmit(c),onClose:()=>this.closeDialog()}):l`<household-contracts-dialog
          open
          .heading=${a}
          .t=${o}
          ?wide=${i.ref.kind==="contract"||i.ref.kind==="price_period"}
          @hc-dialog-cancel=${this.closeDialog}
        >
          <household-contracts-item-form
            .kind=${i.ref.kind}
            .item=${i.item}
            .context=${this.formContext(this.draft,i.ref)}
            .findings=${s}
            .t=${o}
            .submitLabel=${o("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted dialog-hint">${o("dialog.draft_hint")}</p>
        </household-contracts-dialog>`}case"delete":{let s=Pi(this.draft,i.ref),a=Object.entries(s).filter(([,c])=>(c??0)>0).map(([c,d])=>o(`delete.with.${c}`,{count:d??0}));return He({heading:o("delete.title"),body:l`<p>${o("delete.question",{item:this.describeRef(i.ref)})}</p>
            ${a.length?l`<p>${o("delete.with_it")}</p><ul>${a.map(c=>l`<li>${c}</li>`)}</ul>`:p}
            <p class="muted">${o("dialog.draft_hint")}</p>`,cancel:o("action.cancel"),confirm:o("action.delete"),danger:!0,t:o,onCancel:()=>this.closeDialog(),onConfirm:()=>this.confirmDelete(i.ref)})}case"follow_up":return this.renderDateDialog(o("follow_up.title"),o("follow_up.question",{contract:et(this.draft.contracts[i.contract])}),o("follow_up.end"),this.draft.contracts[i.contract].start,s=>{this.dialog=null,this.followUp(i.contract,s)});case"copy_period":{let s=Ee(this.draft,i.ref);return this.renderDateDialog(o("copy.title"),o("copy.question",{date:v(s?.valid_from,this.locale)}),o("field.valid_from"),s?.valid_from??"",a=>{this.dialog=null,this.copyPeriod(i.ref,a)})}case"offer_end":return this.renderDateDialog(o("offer.end.title"),o("offer.end.question",{contract:et(this.draft.contracts[i.contract])}),o("follow_up.end"),this.draft.contracts[i.contract].start,s=>{this.dialog=null,this.takeOffer(i.take,s)},io(i.take.start));case"compare":return Fo(r,i.contract,i.index,i,()=>this.closeDialog());case"preview":return this.renderPreview(i.result,i.error);case"discard":return He({heading:o("discard.title"),body:l`<p>${o("discard.question")}</p>`,cancel:o("action.keep_editing"),confirm:o("action.discard"),danger:!0,t:o,onCancel:()=>this.closeDialog(),onConfirm:()=>this.discard()});case"reload":return He({heading:o("reload.title"),body:l`<p>${o("reload.question")}</p>`,cancel:o("action.cancel"),confirm:o("action.reload"),t:o,onCancel:()=>this.closeDialog(),onConfirm:()=>{this.load()}})}}renderDateDialog(e,r,i,o,s,a=""){let c=this.t,d=u=>{u.preventDefault();let m=u.target.querySelector("input");if(!m.value){m.setAttribute("aria-invalid","true"),m.focus();return}s(m.value)};return l`<household-contracts-dialog open .heading=${e} .t=${c} @hc-dialog-cancel=${this.closeDialog}>
      <form id="date-form" @submit=${d} novalidate>
        <p>${r}</p>
        <div class="field">
          <label for="date-input">${i} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${o||Pe} max=${Fe} .value=${a} />
        </div>
      </form>
      <button slot="footer" type="button" @click=${this.closeDialog}>${c("action.cancel")}</button>
      <button slot="footer" type="submit" form="date-form" class="primary">${c("action.continue")}</button>
    </household-contracts-dialog>`}renderPreview(e,r){let i=this.t,o=!!e?.valid&&!r;return l`<household-contracts-dialog open wide .heading=${i("preview.title")} .t=${i} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${No(e,r,i,this.locale)}</div>
      <button slot="footer" @click=${this.closeDialog} ?disabled=${this.data.saving}>${i("action.back")}</button>
      <button slot="footer" class="primary" ?disabled=${!o||this.data.saving||this.data.stale} @click=${this.save}>
        ${this.data.saving?i("status.saving"):i("action.confirm_save")}
      </button>
    </household-contracts-dialog>`}};function ba(n){return n?.category??"other"}M("household-contracts-service",vr);var kt=["contracts","costs"];function Jo(n){let t=(n??"").split("/").filter(Boolean)[0];if(!t)return null;try{return decodeURIComponent(t)}catch{return null}}var $r=class extends T{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[D,x`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=Kr(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let r=this.hass.language??En(this.hass);Vr(this.loadedLanguage,r)&&(this.loadedLanguage=r,this.loadTranslations(r))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let r=await this.hass.loadBackendTranslation?.("config_panel",J);if(this.loadedLanguage!==e)return;this.localize=r??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=Jo(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(ei(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),yr(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let r=this.pathOf(this.serviceId);if(e!==r&&this.dirty){this.pendingPath=e;return}yr(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=Jo(e.slice(this.basePath().length))),yr(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.composedPath().find(s=>s instanceof HTMLAnchorElement&&s.hasAttribute("href"));if(!r)return;let i=r.getAttribute("href");if(!Qr(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:r.target}))return;e.preventDefault(),e.stopPropagation();let o=new URL(i,window.location.origin);this.pendingPath=o.pathname+o.search+o.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let r=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!r)return;e.preventDefault();let i=(kt.indexOf(this.tab)+r+kt.length)%kt.length;this.tab=kt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let r=this.t;return l`<div role="tablist" aria-label=${r("panel.title")} @keydown=${this.onTabKey}>
        ${kt.map(i=>l`<button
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
        ${this.tab==="costs"?l`<household-contracts-costs .hass=${this.hass} .t=${r} .locale=${e}></household-contracts-costs>`:l`<household-contracts-overview .hass=${this.hass} .t=${r} .locale=${e} .basePath=${this.basePath()}></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=En(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} @click=${this.toggleMenu}>${ft(yi)}</button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} @click=${()=>this.go(this.basePath())}>${ft($i)}</button>`:p}
        <h1>${e("panel.title")}</h1>
      </header>
      <main @hc-navigate=${i=>this.go(i.detail.path)}>
        ${this.serviceId?l`<household-contracts-service
              .hass=${this.hass}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${r}
              .narrow=${this.narrow}
              @hc-dirty=${i=>this.dirty=i.detail.dirty}
            ></household-contracts-service>`:this.renderStart(r)}
      </main>
      ${this.pendingPath?He({heading:e("leave.title"),body:l`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),danger:!0,t:e,onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):p}
    `}};function yr(n,t=!1){t?window.history.replaceState(window.history.state,"",n):window.history.pushState(null,"",n),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}M("household-contracts-panel",$r);export{$r as HouseholdContractsPanel,kt as TABS,yr as navigate,Jo as serviceOf};
