/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var It=globalThis,Ft=It.ShadowRoot&&(It.ShadyCSS===void 0||It.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,$n=Symbol(),Dr=new WeakMap,at=class{constructor(n,e,r){if(this._$cssResult$=!0,r!==$n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(Ft&&n===void 0){let r=e!==void 0&&e.length===1;r&&(n=Dr.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),r&&Dr.set(e,n))}return n}toString(){return this.cssText}},Pt=t=>new at(typeof t=="string"?t:t+"",void 0,$n),x=(t,...n)=>{let e=t.length===1?t[0]:n.reduce((r,i,s)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new at(e,t,$n)},Ar=(t,n)=>{if(Ft)t.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let r=document.createElement("style"),i=It.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,t.appendChild(r)}},_n=Ft?t=>t:t=>t instanceof CSSStyleSheet?(n=>{let e="";for(let r of n.cssRules)e+=r.cssText;return Pt(e)})(t):t;var{is:mo,defineProperty:ho,getOwnPropertyDescriptor:fo,getOwnPropertyNames:go,getOwnPropertySymbols:bo,getPrototypeOf:vo}=Object,Ot=globalThis,Mr=Ot.trustedTypes,yo=Mr?Mr.emptyScript:"",$o=Ot.reactiveElementPolyfillSupport,lt=(t,n)=>t,xn={toAttribute(t,n){switch(n){case Boolean:t=t?yo:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,n){let e=t;switch(n){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},Fr=(t,n)=>!mo(t,n),Ir={attribute:!0,type:String,converter:xn,reflect:!1,useDefault:!1,hasChanged:Fr};Symbol.metadata??=Symbol("metadata"),Ot.litPropertyMetadata??=new WeakMap;var ne=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=Ir){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(n,r,e);i!==void 0&&ho(this.prototype,n,i)}}static getPropertyDescriptor(n,e,r){let{get:i,set:s}=fo(this.prototype,n)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let a=i?.call(this);s?.call(this,o),this.requestUpdate(n,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Ir}static _$Ei(){if(this.hasOwnProperty(lt("elementProperties")))return;let n=vo(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(lt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(lt("properties"))){let e=this.properties,r=[...go(e),...bo(e)];for(let i of r)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let r=new Set(n.flat(1/0).reverse());for(let i of r)e.unshift(_n(i))}else n!==void 0&&e.push(_n(n));return e}static _$Eu(n,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(n.set(r,this[r]),delete this[r]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ar(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,r){this._$AK(n,r)}_$ET(n,e){let r=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,r);if(i!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:xn).toAttribute(e,r.type);this._$Em=n,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(n,e){let r=this.constructor,i=r._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let s=r.getPropertyOptions(i),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:xn;this._$Em=i;let a=o.fromAttribute(e,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,r,i=!1,s){if(n!==void 0){let o=this.constructor;if(i===!1&&(s=this[n]),r??=o.getPropertyOptions(n),!((r.hasChanged??Fr)(s,e)||r.useDefault&&r.reflect&&s===this._$Ej?.get(n)&&!this.hasAttribute(o._$Eu(n,r))))return;this.C(n,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:r,reflect:i,wrapped:s},o){r&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,o??e??this[n]),s!==!0||o!==void 0)||(this._$AL.has(n)||(this.hasUpdated||r||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,s]of r){let{wrapped:o}=s,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw n=!1,this._$EM(),r}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};ne.elementStyles=[],ne.shadowRootOptions={mode:"open"},ne[lt("elementProperties")]=new Map,ne[lt("finalized")]=new Map,$o?.({ReactiveElement:ne}),(Ot.reactiveElementVersions??=[]).push("2.1.2");var Tn=globalThis,Pr=t=>t,Lt=Tn.trustedTypes,Or=Lt?Lt.createPolicy("lit-html",{createHTML:t=>t}):void 0,Hr="$lit$",he=`lit$${Math.random().toFixed(9).slice(2)}$`,Vr="?"+he,_o=`<${Vr}>`,De=document,dt=()=>De.createComment(""),ut=t=>t===null||typeof t!="object"&&typeof t!="function",Dn=Array.isArray,xo=t=>Dn(t)||typeof t?.[Symbol.iterator]=="function",wn=`[ 	
\f\r]`,ct=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Lr=/-->/g,Br=/>/g,Ee=RegExp(`>|${wn}(?:([^\\s"'>=/]+)(${wn}*=${wn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Nr=/'/g,Ur=/"/g,zr=/^(?:script|style|textarea|title)$/i,An=t=>(n,...e)=>({_$litType$:t,strings:n,values:e}),l=An(1),N=An(2),Va=An(3),Ae=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),qr=new WeakMap,Te=De.createTreeWalker(De,129);function Kr(t,n){if(!Dn(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Or!==void 0?Or.createHTML(n):n}var wo=(t,n)=>{let e=t.length-1,r=[],i,s=n===2?"<svg>":n===3?"<math>":"",o=ct;for(let a=0;a<e;a++){let c=t[a],u,d,p=-1,h=0;for(;h<c.length&&(o.lastIndex=h,d=o.exec(c),d!==null);)h=o.lastIndex,o===ct?d[1]==="!--"?o=Lr:d[1]!==void 0?o=Br:d[2]!==void 0?(zr.test(d[2])&&(i=RegExp("</"+d[2],"g")),o=Ee):d[3]!==void 0&&(o=Ee):o===Ee?d[0]===">"?(o=i??ct,p=-1):d[1]===void 0?p=-2:(p=o.lastIndex-d[2].length,u=d[1],o=d[3]===void 0?Ee:d[3]==='"'?Ur:Nr):o===Ur||o===Nr?o=Ee:o===Lr||o===Br?o=ct:(o=Ee,i=void 0);let g=o===Ee&&t[a+1].startsWith("/>")?" ":"";s+=o===ct?c+_o:p>=0?(r.push(u),c.slice(0,p)+Hr+c.slice(p)+he+g):c+he+(p===-2?a:g)}return[Kr(t,s+(t[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),r]},pt=class t{constructor({strings:n,_$litType$:e},r){let i;this.parts=[];let s=0,o=0,a=n.length-1,c=this.parts,[u,d]=wo(n,e);if(this.el=t.createElement(u,r),Te.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=Te.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(Hr)){let h=d[o++],g=i.getAttribute(p).split(he),f=/([.?@])?(.*)/.exec(h);c.push({type:1,index:s,name:f[2],strings:g,ctor:f[1]==="."?Cn:f[1]==="?"?Sn:f[1]==="@"?Rn:He}),i.removeAttribute(p)}else p.startsWith(he)&&(c.push({type:6,index:s}),i.removeAttribute(p));if(zr.test(i.tagName)){let p=i.textContent.split(he),h=p.length-1;if(h>0){i.textContent=Lt?Lt.emptyScript:"";for(let g=0;g<h;g++)i.append(p[g],dt()),Te.nextNode(),c.push({type:2,index:++s});i.append(p[h],dt())}}}else if(i.nodeType===8)if(i.data===Vr)c.push({type:2,index:s});else{let p=-1;for(;(p=i.data.indexOf(he,p+1))!==-1;)c.push({type:7,index:s}),p+=he.length-1}s++}}static createElement(n,e){let r=De.createElement("template");return r.innerHTML=n,r}};function qe(t,n,e=t,r){if(n===Ae)return n;let i=r!==void 0?e._$Co?.[r]:e._$Cl,s=ut(n)?void 0:n._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(t),i._$AT(t,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(n=qe(t,i._$AS(t,n.values),i,r)),n}var kn=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:r}=this._$AD,i=(n?.creationScope??De).importNode(e,!0);Te.currentNode=i;let s=Te.nextNode(),o=0,a=0,c=r[0];for(;c!==void 0;){if(o===c.index){let u;c.type===2?u=new mt(s,s.nextSibling,this,n):c.type===1?u=new c.ctor(s,c.name,c.strings,this,n):c.type===6&&(u=new En(s,this,n)),this._$AV.push(u),c=r[++a]}o!==c?.index&&(s=Te.nextNode(),o++)}return Te.currentNode=De,i}p(n){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(n,r,e),e+=r.strings.length-2):r._$AI(n[e])),e++}},mt=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,r,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=qe(this,n,e),ut(n)?n===m||n==null||n===""?(this._$AH!==m&&this._$AR(),this._$AH=m):n!==this._$AH&&n!==Ae&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):xo(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==m&&ut(this._$AH)?this._$AA.nextSibling.data=n:this.T(De.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:r}=n,i=typeof r=="number"?this._$AC(n):(r.el===void 0&&(r.el=pt.createElement(Kr(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new kn(i,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(n){let e=qr.get(n.strings);return e===void 0&&qr.set(n.strings,e=new pt(n)),e}k(n){Dn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let s of n)i===e.length?e.push(r=new t(this.O(dt()),this.O(dt()),this,this.options)):r=e[i],r._$AI(s),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let r=Pr(n).nextSibling;Pr(n).remove(),n=r}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},He=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,r,i,s){this.type=1,this._$AH=m,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=m}_$AI(n,e=this,r,i){let s=this.strings,o=!1;if(s===void 0)n=qe(this,n,e,0),o=!ut(n)||n!==this._$AH&&n!==Ae,o&&(this._$AH=n);else{let a=n,c,u;for(n=s[0],c=0;c<s.length-1;c++)u=qe(this,a[r+c],e,c),u===Ae&&(u=this._$AH[c]),o||=!ut(u)||u!==this._$AH[c],u===m?n=m:n!==m&&(n+=(u??"")+s[c+1]),this._$AH[c]=u}o&&!i&&this.j(n)}j(n){n===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Cn=class extends He{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===m?void 0:n}},Sn=class extends He{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==m)}},Rn=class extends He{constructor(n,e,r,i,s){super(n,e,r,i,s),this.type=5}_$AI(n,e=this){if((n=qe(this,n,e,0)??m)===Ae)return;let r=this._$AH,i=n===m&&r!==m||n.capture!==r.capture||n.once!==r.once||n.passive!==r.passive,s=n!==m&&(r===m||i);i&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},En=class{constructor(n,e,r){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(n){qe(this,n)}};var ko=Tn.litHtmlPolyfillSupport;ko?.(pt,mt),(Tn.litHtmlVersions??=[]).push("3.3.3");var Wr=(t,n,e)=>{let r=e?.renderBefore??n,i=r._$litPart$;if(i===void 0){let s=e?.renderBefore??null;r._$litPart$=i=new mt(n.insertBefore(dt(),s),s,void 0,e??{})}return i._$AI(t),i};var Mn=globalThis,R=class extends ne{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Wr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ae}};R._$litElement$=!0,R.finalized=!0,Mn.litElementHydrateSupport?.({LitElement:R});var Co=Mn.litElementPolyfillSupport;Co?.({LitElement:R});(Mn.litElementVersions??=[]).push("4.2.2");var Z="household_contracts";function In(t){let n=t?.code;return typeof n=="string"&&n!==""?n:"unknown_error"}var So=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function Bt(t,n){return{codes:Object.fromEntries(n.map(e=>[e,`${t}.${e}`])),other:`${t}.other`}}function O(t,n,e={}){let r=In(t),i=e.codes?.[r];return i?n(i):So.includes(r)?n(`error.${r}`):n(e.other??"error.other",{message:Ro(t)})}function Ro(t){return t?.message??String(t)}function Nt(t){return t.callWS({type:`${Z}/overview`})}function jr(t,n){return t.callWS({type:`${Z}/service`,service_id:n})}function ht(t){return t.language?{language:t.language}:{}}function Gr(t,n,e){return t.callWS({type:`${Z}/validate`,service_id:n,data:e,...ht(t)})}function Yr(t,n,e,r){return t.callWS({type:`${Z}/save`,service_id:n,data:e,revision:r,...ht(t)})}function Xr(t,n){return t.callWS({type:`${Z}/costs`,year:n,...ht(t)})}function Jr(t,n,e,r){return t.callWS({type:`${Z}/compare_offer`,service_id:n,offer:e,...r===null?{}:{consumption:r},...ht(t)})}function Ut(t,n,e,r){return t.callWS({type:`${Z}/compare_bill`,service_id:n,contract_id:e,bill:r,...ht(t)})}function Zr(t,n){return t.connection.subscribeMessage(n,{type:`${Z}/subscribe`})}function D(t,n){customElements.get(t)||customElements.define(t,n)}var Eo="component.household_contracts.config_panel.";function Qr(t){return(n,e)=>(t?t(Eo+n,e):"")||n}function ei(t,n){return!!n&&t!==n}function Me(t,n,e){if(e===1){let r=n.lastIndexOf("."),i=`${n.slice(0,r)}_one${n.slice(r)}`,s=t(i,{count:e});if(s!==i)return s}return t(n,{count:e})}var Ve="2000-01-01",ze="2099-12-31";var Fn=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],To=new Set(["electricity","electricity_feed_in","gas","heat","water"]),ni=new Set(["internet","mobile"]),qt=["indefinite","fixed","none"],Ht=["days","weeks","months"],Vt=["full","restricted","energy_only","fixed_price"],ri=["energy_de","telecom_de","window","none"],ii=["keep","switched","cancelled"],si=["increase","decrease","terms"],ti=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Do=["per_day","per_month","per_year"],oi=[1,2,3,6,12],Ke=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"];function U(t){return To.has(t)}function Ie(t){return t==="unit_price"?["per_unit"]:Do}function re(t){return U(t)?ti:ti.filter(n=>n!=="unit_price")}function Pn(t){return t?.locale?.language||t?.language||"en"}function v(t,n){if(!t)return"–";let e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function C(t,n,e,r=2){if(t==null||t==="")return"–";let i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return String(t);let s={minimumFractionDigits:Math.min(2,r),maximumFractionDigits:r};n&&(s.style="currency",s.currency=n);try{return new Intl.NumberFormat(e,s).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(i)}}function We(t){return new Intl.NumberFormat(t).formatToParts(1.5).find(n=>n.type==="decimal")?.value??"."}function zt(t,n,e){return C(t,n,e,0).replace(/[.,]00(?=\D*$)/,"")}function se(t,n){return[t,n].filter(Boolean).join(" ")||"–"}function q(t,n){if(t==null||t==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!e)return t;let r=new Intl.NumberFormat(n).formatToParts(1234.5),i=r.find(a=>a.type==="group")?.value??",",s=r.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${o}${e[3]?s+e[3]:""}`}function ft(t,n="short"){let e=new Intl.DateTimeFormat(t,{month:n,timeZone:"UTC"});return Array.from({length:12},(r,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function fe(t,n){return t===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(t/100)}function L(t,n,e){if(t===null)return"–";let r=C(Math.abs(t),n,e);return Math.abs(t)<.005?r:`${t>0?"+":"−"}${r}`}function oe(t,n,e){if(t===null)return"–";let r=Math.abs(t)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(t);return n?`${i} ${n}`:i}function li(t,n){if(!n.dirty||!t||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(t,n.origin)}catch{return!1}return e.origin!==n.origin?!1:ai(e.pathname)!==ai(n.currentPath)}function ci(t,n,e){return t&&n!==null&&n!==e}function ai(t){return t.length>1&&t.endsWith("/")?t.slice(0,-1):t}var Wt=`(max-width: ${599.98}px)`;function di(){return typeof matchMedia=="function"&&matchMedia(Wt).matches}var Kt=class{constructor(n){this.narrow=di();this.query=null;this.onChange=()=>{let n=di();n!==this.narrow&&(this.narrow=n,this.host.requestUpdate())};this.host=n,n.addController(this)}hostConnected(){typeof matchMedia=="function"&&(this.query=matchMedia(Wt),this.query.addEventListener("change",this.onChange),window.addEventListener("resize",this.onChange),this.onChange())}hostDisconnected(){this.query?.removeEventListener("change",this.onChange),window.removeEventListener("resize",this.onChange),this.query=null}};var A=x`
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
  @media ${Pt(Wt)} {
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
`;function E(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function b(t){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):null}function H(t){return b(t)??0}function _(t){return typeof t=="string"&&t!==""?t:null}function ui(t){let n=_(t);return n&&n.startsWith("/")&&!n.startsWith("//")&&!n.startsWith("/\\")?n:null}function jt(t,n=4){if(!(t>0))return 1;let e=t/n,r=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(s=>s*r>=e)??10)*r}function Gt(t){let n="",e=!1;for(let r of t){if(!r){e=!1;continue}n+=`${e?"L":"M"}${r.x} ${r.y}`,e=!0}return n}var pi=["energy_water","telecommunication","insurance","other"],qn="electricity_feed_in",Hn={contract:0,price:0,meter:0};function Vn(t){return U(t)?"energy_water":ni.has(t)?"telecommunication":t==="insurance"?"insurance":"other"}function z(t,n,e=1){return t===null&&n===null?null:(t??0)+e*(n??0)}function Mo(t){return{contract:H(t.days_without_contract),price:H(t.days_without_price),meter:H(t.days_without_meter)}}function mi(t){return t.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),Hn)}function hi(t){return t.contract+t.price+t.meter>0}function vt(t,n,e=Hn){if(!t)return null;let r=b(t.fixed),i=b(t.consumption_costs),s=b(t.bonuses),o=b(t.total)??z(r,i),a=b(t.total_after_bonuses)??(o===null?null:o+(n?1:-1)*(s??0));return{fixed:r,consumptionCosts:i,bonuses:s,total:o,totalAfterBonuses:a,consumption:b(t.consumption),complete:typeof t.complete=="boolean"?t.complete:!hi(e),missing:e}}function fi(t,n,e,r,i){let s=b(e)??z(t.total,b(n?.total)),o=s===null||t.total===null?0:s-t.total;return{fixed:z(t.fixed,b(n?.fixed)),consumptionCosts:z(t.consumptionCosts,b(n?.consumption_costs)),bonuses:t.bonuses,total:s,totalAfterBonuses:b(r)??z(t.totalAfterBonuses,o),consumption:z(t.consumption,b(n?.consumption)),complete:i,missing:t.missing}}var yt={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Hn};function bt(t,n=[]){if(t.every(r=>r===null))return null;let e=yt;return t.forEach((r,i)=>{let s=r??{...yt,complete:!1},o=n[i]??1;e={fixed:z(e.fixed,s.fixed,o),consumptionCosts:z(e.consumptionCosts,s.consumptionCosts,o),bonuses:z(e.bonuses,s.bonuses),total:z(e.total,s.total,o),totalAfterBonuses:z(e.totalAfterBonuses,s.totalAfterBonuses,o),consumption:z(e.consumption,s.consumption,o),complete:e.complete&&s.complete,missing:mi([e.missing,s.missing])}}),e}function On(t,n=[]){return{expectedBonuses:t.reduce((e,r)=>e+r.expectedBonuses,0),year:bt(t.map(e=>e.year),n)??yt,soFar:bt(t.map(e=>e.soFar),n),previous:bt(t.map(e=>e.previous),n),previousSoFar:bt(t.map(e=>e.previousSoFar),n)}}function Yt(t){return typeof t=="number"?t:Number(String(t).slice(5,7))}function zn(t,n){let e=t.kind==="mixed"||t.kind==="projected"?t.kind:"actual",r=Mo(t),i={...vt(t,n,r)??yt,complete:!hi(r)},s=typeof t.complete=="boolean"?t.complete:i.complete,o=t.projected??null;return{month:Yt(t.month),kind:e,actual:i,figures:fi(i,o,t.expected_total,t.expected_total_after_bonuses,s),consumption:z(i.consumption,b(o?.consumption)),projection:o?.projection??null,previous:vt(t.previous,n)}}function Io(t,n){let e=t.income??t.category===qn,r=(t.months??[]).map(d=>zn(d,e)).sort((d,p)=>d.month-p.month),i=mi(r.map(d=>d.actual.missing)),s=t.total??null,o=vt(s,e,i)??bt(r.map(d=>d.actual))??yt,a=n?fi(o,s?.projected,s?.expected_total,s?.expected_total_after_bonuses,o.complete):o,c=n?{...o,complete:r.every(d=>d.kind==="projected"||d.actual.complete)}:null,u=(t.bonuses_expected??[]).reduce((d,p)=>d+H(p.amount),0);return{id:t.service_id,name:t.name,category:t.category,group:e?"income":t.group??Vn(t.category),unit:t.unit??null,meter:t.meter??r.some(d=>d.consumption!==null),income:e,year:a,expectedBonuses:n?b(s?.bonuses_expected)??u:0,soFar:c,previous:vt(s?.previous,e),previousSoFar:n?vt(s?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:b(t.average_unit_price),incompleteMonths:b(t.incomplete_months)??b(s?.incomplete_months)??r.filter(d=>!d.figures.complete).length,months:r}}function gi(t){let n=!!t.current,e=(t.services??[]).map(h=>Io(h,n)),r=(h,g)=>h.name.localeCompare(g.name),i=(h,g)=>({key:h,rows:g.sort(r),...On(g)}),s=h=>{let g=pi.indexOf(h);return g<0?pi.length:g},o=new Map;for(let h of e.filter(g=>!g.income))o.set(h.group,[...o.get(h.group)??[],h]);let a=[...o.entries()].sort(([h],[g])=>s(h)-s(g)).map(([h,g])=>i(h,g)),c=e.filter(h=>h.income),u=c.length?i("income",c):null,d=On(a),p=u?On([d,u],[1,-1]):d;return{year:t.year,today:t.today,currency:t.currency??void 0,current:n,firstYear:Math.min(b(t.first_year)??t.year,t.year),blocks:a,income:u,costs:d,net:p,services:e,errors:t.errors??[]}}function Ge(t,n){return t?n==="after"?t.totalAfterBonuses:t.total:null}function $t(t,n,e){let r=Ge(t,e),i=Ge(n,e);if(r===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let s=r-i;return{previous:i,delta:s,percent:Math.abs(i)<.005?null:s/Math.abs(i)*100,complete:!!(t?.complete&&n?.complete)}}function bi(t,n){let e=[];for(let r=n;r>=Math.min(t,n);r-=1)e.push(r);return e}function ge(t,n,e=0,r=!1){if(!n||n.complete)return"";let i=[];return r&&i.push(t("costs.missing.projection")),n.missing.contract&&i.push(Me(t,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(Me(t,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(Me(t,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(Me(t,"costs.missing.months",e)),i.length||i.push(t("costs.missing.other")),`${t("costs.incomplete")}: ${i.join(", ")}`}function vi(t,n){let e=n?t.services.filter(i=>i.id===n):t.services,r=[];for(let i=1;i<=12;i+=1){let s=0,o=0,a=0,c=null,u=null,d="actual",p=!0;for(let h of e){let g=h.months.find($=>$.month===i);if(!g)continue;(g.kind==="projected"||g.kind==="mixed"&&d==="actual")&&(d=g.kind),p&&=g.figures.complete,h.income?a+=g.figures.total??0:(s+=g.figures.fixed??0,o+=g.figures.consumptionCosts??0);let f=g.previous?.total;f!=null&&(h.income?u=(u??0)+f:c=(c??0)+f)}e.every(h=>h.income)&&u!==null&&(c=-u),r.push({month:i,fixed:s,consumption:o,income:a,previous:c,kind:d,complete:p})}return r}function yi(t,n=720,e=260){let r=64,i=12,s=24,o=n-r-8,a=e-i-s,c=Math.max(0,...t.map(k=>Math.max(k.fixed+k.consumption,k.previous??0))),u=Math.min(0,...t.map(k=>Math.min(-k.income,k.previous??0))),d=jt(c-u||1),p=Math.max(d,Math.ceil(c/d-1e-9)*d),h=u<0?Math.max(Math.floor(u/d+1e-9)*d,u-d/4):0,g=a/(p-h),f=k=>i+(p-k)*g,$=[];for(let k=Math.ceil(h/d-1e-9)*d;k<=p+d/2;k+=d)$.push({value:V(k)||0,y:V(f(k))});let S=o/12,I=Math.max(4,S*.6),Re=t.map((k,J)=>{let y=V(r+J*S+(S-I)/2),T=f(Math.max(0,k.fixed)),w=f(Math.max(0,k.fixed)+Math.max(0,k.consumption));return{month:k.month,x:y,width:V(I),fixed:{y:V(T),height:V(f(0)-T)},consumption:{y:V(w),height:V(T-w)},income:{y:V(f(0)),height:V(f(-Math.max(0,k.income))-f(0))},hatched:k.kind!=="actual",mixed:k.kind==="mixed"}}),Ue=t.map((k,J)=>k.previous===null?null:{x:V(r+J*S+S/2),y:V(f(k.previous))});return{width:n,height:e,left:r,top:i,plotWidth:o,plotHeight:a,zero:V(f(0)),ticks:$,bars:Re,line:Ue}}function V(t){return Math.round(t*100)/100}var $i=x`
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
`;function Kn(t,n,e,r,i){return n.height<=0?m:N`<rect class=${r} x=${t} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":m}></rect>`}function Xt(t,n=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${t} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":m}></rect>
  </svg>`}function Fo(){return N`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function _i(t){let{months:n,t:e,locale:r,currency:i}=t,s=yi(n),o=ft(r),a=ft(r,"long"),c=f=>C(f,i,r),u=f=>zt(f,i,r),d=n.some(f=>f.previous!==null),p=n.some(f=>f.kind!=="actual"),h=s.left+s.plotWidth,g=s.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:t.title})}</figcaption>
    <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
      <defs>${Fo()}</defs>
      ${s.ticks.map(f=>N`<line class=${f.value===0?"axis":"grid"} x1=${s.left} x2=${h} y1=${f.y} y2=${f.y}></line>
          <text x=${s.left-6} y=${f.y+4} text-anchor="end">${u(f.value)}</text>`)}
      ${s.bars.map((f,$)=>N`<g>
          ${Kn(f.x,f.fixed,f.width,"fixed",f.hatched)}
          ${Kn(f.x,f.consumption,f.width,"consumption",f.hatched)}
          ${Kn(f.x,f.income,f.width,"income",f.hatched)}
          ${n[$].complete?m:N`<circle class="incomplete" cx=${f.x+f.width/2} cy=${Math.min(f.consumption.y,f.fixed.y,s.zero)-6} r="3"></circle>`}
          <text x=${s.left+$*g+g/2} y=${s.height-6} text-anchor="middle">${o[$]}</text>
        </g>`)}
      ${d?N`<path class="previous" d=${Gt(s.line)}></path>
          ${s.line.map(f=>f?N`<circle class="previous-dot" cx=${f.x} cy=${f.y} r="2.5"></circle>`:m)}`:m}
    </svg>
    <ul class="legend">
      <li>${Xt("fixed")}${e("costs.column.fixed")}</li>
      <li>${Xt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${t.hasIncome?l`<li>${Xt("income")}${e("costs.income")}</li>`:m}
      ${p?l`<li>${Xt("consumption",!0)}${e("costs.chart.projected")}</li>`:m}
      ${d?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${e("costs.column.previous")}
          </li>`:m}
      ${n.some(f=>!f.complete)?l`<li>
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
          ${t.hasIncome?l`<th scope="col">${e("costs.income")}</th>`:m}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.map((f,$)=>l`<tr>
            <th scope="row">${a[$]}</th>
            <td>${c(f.fixed)}</td>
            <td>${c(f.consumption)}</td>
            ${t.hasIncome?l`<td>${c(f.income)}</td>`:m}
            <td>${c(f.previous)}</td>
            <td>${[e(`costs.kind.${f.kind}`),f.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var xi=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function wi(t){return`household-costs-${t}.csv`}function ki(t,n){let e=We(n),r=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return Po(a).replace(".",e);let c=String(a),u=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(u)?`"${u.replace(/"/g,'""')}"`:u},s=[xi.join(r)],o=[...t.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=a.income??a.category===qn,u=[...a.months??[]].sort((d,p)=>Yt(d.month)-Yt(p.month));for(let d of u){let p=zn(d,c),h=d.projected??null,g=String(p.month).padStart(2,"0"),f={year:t.year,month:`${t.year}-${g}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??Vn(a.category),kind:p.kind,complete:p.figures.complete?"yes":"no",days:b(d.days),days_without_contract:b(d.days_without_contract),days_without_price:b(d.days_without_price),days_without_meter:b(d.days_without_meter),fixed:p.actual.fixed,consumption_costs:p.actual.consumptionCosts,consumption:p.actual.consumption,unit:a.unit??null,bonuses:p.actual.bonuses,total:p.actual.total,total_after_bonuses:p.actual.totalAfterBonuses,projected_fixed:b(h?.fixed),projected_consumption_costs:b(h?.consumption_costs),projected_consumption:b(h?.consumption),projection:h?.projection??null,expected_total:p.kind==="actual"?null:p.figures.total,expected_total_after_bonuses:p.kind==="actual"?null:p.figures.totalAfterBonuses,previous_total:p.previous?.total??null,previous_total_after_bonuses:p.previous?.totalAfterBonuses??null,currency:t.currency??null};s.push(xi.map($=>i(f[$])).join(r))}}return`${s.join(`\r
`)}\r
`}function Po(t){let n=t.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var Oo=/^(\d{4})-(\d{2})-(\d{2})$/;function Ye(t){if(typeof t!="string")return!1;let n=Oo.exec(t);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===t:!1}function Wn(t){let[n,e,r]=t.split("-").map(Number);return new Date(Date.UTC(n,e-1,r))}function Ci(t){return t.toISOString().slice(0,10)}function P(t,n){let e=Wn(t);return e.setUTCDate(e.getUTCDate()+n),Ci(e)}function Fe(t,n){let[e,r,i]=t.split("-").map(Number),s=e*12+(r-1)+n,o=Math.floor(s/12),a=s-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return Ci(new Date(Date.UTC(o,a,Math.min(i,c))))}function Jt(t,n){return Math.round((Wn(n).getTime()-Wn(t).getTime())/864e5)}function be(t=new Date){let n=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${n}-${e}-${r}`}function jn(...t){let n=null;for(let e of t)e&&(n===null||e>n)&&(n=e);return n}function Si(...t){let n=null;for(let e of t)e&&(n===null||e<n)&&(n=e);return n}var Zt=x`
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
`;var Q=x`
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
`;var ve=x`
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
`;var Ri=["fixed","consumption_costs","bonuses","total"],Lo=new Set(["unreadable","meter_unreadable","calculation_failed"]);function Gn(t,n,e){return t?n==="fixed"?t.fixed:n==="consumption_costs"?t.consumptionCosts:n==="bonuses"?t.bonuses:Ge(t,e):null}var Yn=class extends R{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.currentYear=Number(be().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[A,ve,Q,Zt,$i,x`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let r=++this.request;this.loading=!0;try{let i=await Xr(this.hass,e);if(r!==this.request)return;this.result=i,this.view=gi(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(s=>s.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(r!==this.request)return;this.error=i??new Error("unknown")}finally{r===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([ki(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),r=URL.createObjectURL(e),i=document.createElement("a");i.href=r,i.download=wi(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),0)}money(e){return C(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:m}render(){let e=this.t,r=this.view,i=bi(r?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
      <div class="toolbar">
        <label>
          ${e("costs.year")}
          <select @change=${this.selectYear} .value=${String(this.year)}>
            ${i.map(s=>l`<option value=${s} ?selected=${s===this.year}>${s}</option>`)}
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
      ${this.loading?l`<p class="muted flush" role="status">${e("common.loading")}</p>`:m}
      ${this.error?l`<div class="card error-text" role="alert">${O(this.error,e)}</div>`:m}
      ${r&&!this.error?this.renderYear(r):m}
    </div>`}renderYear(e){let r=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${r("costs.no_services")}</p>`;let i=e.services.find(s=>s.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p class="error-heading">${r("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(s=>{let o=Lo.has(s.code)?s.code:"other";return l`<li>${r(`costs.error.${o}`,{name:s.name})}</li>`})}
            </ul>
          </div>`:m}
      ${e.current?l`<p class="muted flush">
            ${r("costs.current_note",{date:v(e.today,this.locale)})}
          </p>`:m}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${r("costs.table_title",{year:e.year})}</h2>
        <div class="scroll">${this.renderTable(e)}</div>
      </section>
      ${i?this.renderMonths(e,i):m}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?r("costs.chart.service",{name:i.name}):r("costs.chart.household")}</h2>
          ${i?l`<button class="small" @click=${()=>this.selected=null}>${r("costs.chart.show_household")}</button>`:m}
        </div>
        ${_i({months:vi(e,i?.id??null),t:r,locale:this.locale,currency:e.currency,title:i?.name??r("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let r=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${r("costs.column.service")}</th>
          ${Ri.map(s=>l`<th class="num" scope="col">
              ${r(`costs.column.${s}`)}
              ${s==="total"&&i?l`<span class="sub">${r("costs.so_far")} / ${r("costs.expected_year_end")}</span>`:m}
            </th>`)}
          <th class="num" scope="col">${r("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${r("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(s=>this.renderBlock(e,s,r(`costs.group.${s.key}`),r("costs.subtotal",{name:r(`costs.group.${s.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,r("costs.income"),r("costs.income_total"),!0):m}
      <tfoot>
        ${e.income?this.renderTotalRow(e,r("costs.household_costs"),e.costs,""):m}
        ${e.income?this.renderTotalRow(e,r("costs.income"),e.income,"",!0):m}
        ${this.renderTotalRow(e,e.income?r("costs.household_net"):r("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,r,i,s,o=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${r.rows.map(a=>this.renderServiceRow(e,a))}
      ${r.rows.length>1?this.renderTotalRow(e,s,r,"subtotal",o):m}
    </tbody>`}renderServiceRow(e,r){let i=this.t,s=this.selected===r.id,o=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice;return l`<tr class=${s?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${s?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
          ${r.name}
        </button>
        ${r.meter&&o!==null?l`<span class="sub">
              ${oe(o,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:C(a,e.currency,this.locale,4),unit:r.unit??""})}`:m}
            </span>`:m}
        ${r.incompleteMonths?l`<span class="sub">${Me(i,"costs.months.incomplete",r.incompleteMonths)}</span>`:m}
      </th>
      ${this.renderFigures(e,r,r.incompleteMonths,r.income)}
    </tr>`}renderTotalRow(e,r,i,s,o=!1){return l`<tr class=${s}>
      <th class="name" scope="row">${r}</th>
      ${this.renderFigures(e,i,0,o)}
    </tr>`}renderFigures(e,r,i,s){let o=this.t,a=this.basis,c=Ri.map(p=>{let h=p==="total"?this.mark(ge(o,e.current?r.soFar:r.year,i)):m;if(!e.current)return l`<td class="num">${this.money(Gn(r.year,p,a))}${h}</td>`;let g=p==="total"?this.mark(ge(o,r.year,i)):m,f=p==="bonuses"?r.expectedBonuses||null:Gn(r.year,p,a),$=f===null?p==="bonuses"?m:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(p==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(f)})}${g}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(Gn(r.soFar,p,a))}${h}</span>
        ${$}
      </td>`});if(!e.current){let p=$t(r.year,r.previous,a);return l`${c}
        <td class="num">${this.money(p.previous)}${this.mark(ge(o,r.previous))}</td>
        <td class="num">${this.renderDelta(p,s)}</td>`}let u=$t(r.soFar,r.previousSoFar,a),d=$t(r.year,r.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(u.previous)}${this.mark(ge(o,r.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(d.previous)})}${this.mark(ge(o,r.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(u,s)}</span>
        <span class="line sub expected">${this.renderDelta(d,s)}</span>
      </td>`}renderDelta(e,r=!1){let i=this.t;if(e.delta===null)return l`–`;let s=r?-e.delta:e.delta,o=s>.005?"up":s<-.005?"down":"",a=fe(e.percent,this.locale);return l`<span class=${o}>${L(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?m:this.mark(i("costs.comparison_incomplete"))}`}renderMonths(e,r){let i=this.t,s=ft(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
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
              ${r.meter?l`<th class="num" scope="col">${i("costs.column.consumption")}</th>`:m}
              <th class="num" scope="col">${i("costs.column.bonuses")}</th>
              <th class="num" scope="col">${i("costs.column.total")}</th>
              <th class="num" scope="col">${i("costs.column.previous")} (${e.year-1})</th>
              <th class="num" scope="col">${i("costs.column.difference")}</th>
            </tr>
          </thead>
          <tbody>
            ${r.months.map(o=>this.renderMonth(r,o,s[o.month-1]))}
          </tbody>
        </table>
      </div>
    </section>`}renderMonth(e,r,i){let s=this.t,o=this.basis,a=r.figures,c=r.kind!=="actual",u=c?"num expected":"num",d=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${i}
        ${c?l`<span class="sub expected">${s(`costs.kind.${r.kind}`)}</span>`:m}
      </th>
      <td class=${u}>${this.money(a.fixed)}</td>
      <td class=${u}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${u}>${oe(r.consumption,e.unit,this.locale)}</td>`:m}
      <td class=${u}>${this.money(a.bonuses)}</td>
      <td class=${u}>${this.money(Ge(a,o))}${this.mark(ge(s,a,0,d))}</td>
      <td class="num">${this.money(Ge(r.previous,o))}${this.mark(ge(s,r.previous))}</td>
      <td class="num">${this.renderDelta($t(a,r.previous,o),e.income)}</td>
    </tr>`}};D("household-contracts-costs",Yn);var Ei="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Ti="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",Di="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var Ai="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",ae="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";function B(t){return l`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${t}></path></svg>`}var Bo=560,No=860,Xn=class extends R{constructor(){super();this.viewport=new Kt(this);this.heading="",this.open=!1,this.wide=!1,this.t=e=>e}static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0},t:{attribute:!1}}}static{this.styles=[A,x`
      dialog {
        background: var(--ha-dialog-surface-background, var(--card-background-color));
        color: var(--primary-text-color);
        border: 0;
        border-radius: var(--ha-dialog-border-radius, 24px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 0;
        width: min(${Bo}px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100vh - 32px);
        max-height: calc(100dvh - 32px);
        overflow: hidden;
      }
      :host([wide]) dialog {
        width: min(${No}px, calc(100vw - 32px));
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
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${B(Di)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>
    </dialog>`}updated(e){if(!e.has("open"))return;let r=this.renderRoot.querySelector("dialog");r&&(this.open&&!r.open&&r.showModal(),!this.open&&r.open&&r.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(e){e.preventDefault(),this.cancel()}cancel(){this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};D("household-contracts-dialog",Xn);function Pe(t){return l`<household-contracts-dialog open .heading=${t.heading} .t=${t.t??(n=>n)} @hc-dialog-cancel=${t.onCancel}>
    ${t.body}
    <button slot="footer" type="button" @click=${t.onCancel}>${t.cancel}</button>
    <button slot="footer" type="button" class=${t.danger?"primary danger":"primary"} @click=${t.onConfirm}>${t.confirm}</button>
  </household-contracts-dialog>`}function Xe(t,n,e){return Pe({heading:t("discard_form.title"),body:l`<p class="flush">${t("discard_form.question")}</p>`,cancel:t("action.keep_editing"),confirm:t("discard_form.confirm"),danger:!0,t,onCancel:n,onConfirm:e})}function Qt(t){let n=E(t),e=n?b(n.balance):null;if(!n||e===null)return null;let r=n.warning==="shortfall"||n.warning==="surplus"?n.warning:null;return{balance:e,low:b(n.balance_low),high:b(n.balance_high),advances:b(n.advances),threshold:b(n.warning_threshold),drift:b(n.consumption_drift),warning:r,projection:_(n.projection),assumedPrices:n.assumed_prices===!0,periodStart:_(n.period_start),periodEnd:_(n.period_end)}}var Mi="/config/integrations/integration/household_contracts",Jn=class extends R{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[A,Q,x`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Nt(this.hass),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${O(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.result.services??[],i=qo(r);return l`<div class="page">
      <div class="head">
        <p class="muted flush">${e("overview.intro")}</p>
        <a class="button" href=${Uo(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${r.length===0?l`<p>${e("overview.no_services")}</p>`:m}
      ${i.map(([s,o])=>l`<section aria-labelledby="cat-${s}">
          <h2 id="cat-${s}">${e(`category.${s}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let r=this.t,i=this.locale,s=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,u=(e.issues??[]).filter(g=>g!=="period_gap"&&g!=="contract_gap").length,d=e.price,p=d?.unit??null,h=Qt(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${g=>this.open(g,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?l`<span class="badge">${r("overview.meter")}</span>`:m}
      </div>
      <div class="badges">
        ${e.readable===!1?l`<span class="badge error">${r("overview.unreadable")}</span>`:o?m:l`<span class="badge warning">${r("overview.no_contract")}</span>`}
        ${c>0?l`<span class="badge error">${r("overview.gaps",{count:c})}</span>`:m}
        ${u>0?l`<span class="badge error">${r("overview.issues",{count:u})}</span>`:m}
        ${e.open_deadlines?l`<span class="badge">${r("overview.open_deadlines",{count:e.open_deadlines})}</span>`:m}
      </div>
      <dl>
        ${o?l`<dt>${r("overview.contract")}</dt>
              <dd>${se(o.supplier,o.tariff)}</dd>
              <dt>${r("overview.runs")}</dt>
              <dd>${v(o.start,i)} – ${o.end?v(o.end,i):r("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${r("overview.next_possible_end")}</dt><dd>${v(o.next_possible_end,i)}</dd>`:m}
              ${o.guarantee_until?l`<dt>${r("contract.guarantee")}</dt><dd>${r("common.until_date",{date:v(o.guarantee_until,i)})}</dd>`:m}`:m}
        ${a?l`<dt>${r("overview.next_deadline")}</dt>
              <dd>${v(a.date,i)}, ${r(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${r("deadline.overdue")}</span>`:m}</dd>`:m}
        ${typeof d?.gross_per_unit=="number"?l`<dt>${r("overview.price_unit")}</dt><dd>${C(d.gross_per_unit,s,i,4)}${p?` / ${p}`:""}</dd>`:m}
        ${typeof d?.fixed_per_year=="number"?l`<dt>${r("overview.price_year")}</dt><dd>${C(d.fixed_per_year,s,i)}</dd>`:m}
        ${h?l`<dt>${r("overview.balance")}</dt>
              <dd>
                ${C(h.balance,s,i)}
                ${h.low!==null&&h.high!==null?l`<br /><span class="muted">${r("billing.balance.between",{low:C(h.low,s,i),high:C(h.high,s,i)})}</span>`:m}
                ${h.warning?l`<br /><span class="badge warning">${r(`billing.warning.${h.warning}`)}</span>`:m}
              </dd>`:m}
      </dl>
    </a>`}open(e,r){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(r.service_id)}`},bubbles:!0,composed:!0})))}};function Uo(t){return t?`${Mi}#config_entry=${encodeURIComponent(t)}`:Mi}function qo(t){let n=new Map;for(let r of t){let i=n.get(r.category)??[];i.push(r),n.set(r.category,i)}let e=r=>{let i=Fn.indexOf(r);return i<0?Fn.length:i};return[...n.entries()].sort(([r],[i])=>e(r)-e(i)).map(([r,i])=>[r,i.sort((s,o)=>s.name.localeCompare(o.name))])}D("household-contracts-overview",Jn);var Ii=/^-?\d+(\.\d+)?$/;function W(t){if(!Ii.test(t))return null;let n=t.startsWith("-"),e=n?t.slice(1):t,[r,i=""]=e.split("."),s=BigInt(r+i);return{coef:n?-s:s,scale:i.length}}function ye(t){let n=t.coef<0n,e=(n?-t.coef:t.coef).toString(),r=t.scale;for(;r>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),r-=1;r>0&&e==="0"&&(r=0),e=e.padStart(r+1,"0");let i=e.slice(0,e.length-r),s=e.slice(e.length-r);return(n&&e.replace(/0/g,"")!==""?"-":"")+(s?`${i}.${s}`:i)}function Fi(t){let n=W(t);if(n===null)return 0;let e=ye(n),r=e.indexOf(".");return r<0?0:e.length-r-1}function le(t){return 10n**BigInt(t)}function Zn(t,n,e){let r=t*le(e),i=n;i<0n&&(r=-r,i=-i);let s=r<0n,o=s?-r:r,a=o/i,u=o%i*2n;return(u>i||u===i&&a%2n===1n)&&(a+=1n),{coef:s?-a:a,scale:e}}function Ho(t,n){return t.scale<=n?t:Zn(t.coef,le(t.scale),n)}function Pi(t,n,e=6){let r=W(t),i=W(n);if(r===null||i===null)return null;let s=le(2+i.scale)+i.coef,o=r.coef*s,a=le(r.scale+i.scale+2);return ye(Zn(o,a,e))}function Oi(t,n,e=10){let r=W(t),i=W(n);if(r===null||i===null)return null;let s=le(2+i.scale)+i.coef;if(s===0n)return null;let o=r.coef*le(2+i.scale),a=s*le(r.scale);return ye(Zn(o,a,e))}function _t(t){let n=t.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let r=n.replace(",","."),i=r.startsWith(".")?`0${r}`:r.replace(/^-\./,"-0.");if(!Ii.test(i))return null;let s=W(i);return s===null?null:ye(s)}function Li(t,n){let e=W(t),r=W(n);if(e===null||r===null)return null;let i=Math.max(e.scale,r.scale),s=e.coef*le(i-e.scale),o=r.coef*le(i-r.scale);return s===o?0:s<o?-1:1}function Oe(t,n=6){let e=W(t);return e===null?t:ye(Ho(e,n))}function Vo(t){return t.first_term_end?t.first_term_end:t.minimum_term&&t.start?P(Fe(t.start,t.minimum_term),-1):null}function j(t){return t.end?t.end:t.renewal==="none"?Vo(t):null}function Bi(t,n){let e=j(t);return!!(n&&e&&n>e)}function Ni(t,n){let e=j(t);return!e||!n.valid_from?!1:(n.in_arrears?Fe(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}function Je(t,n){if(!n)return null;let e=null;for(let r of t)r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e?e.rate:null}function $e(t,n){let e=t.taxed!==!1;if(t.includes_tax&&t.gross!==void 0)return e?{net:n===null?null:Oi(t.gross,n),gross:t.gross}:{net:t.gross,gross:t.gross};let r=t.net??null;return r===null?{net:null,gross:null}:e?{net:r,gross:n===null?null:Pi(r,n,6)}:{net:r,gross:r}}function Qn(t){return t.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function er(t,n){let e=Qn(t);if(e.length===0)return null;let r=null;for(let i of e)t.contracts[i].start<=n&&(r=i);return r??e[0]}function zo(t,n){if(!t.start||t.start>n)return!1;let e=j(t);return!e||n<=e}function tn(t,n){let e=null;return t.contracts.forEach((r,i)=>{zo(r,n)&&(e===null||r.start>t.contracts[e].start)&&(e=i)}),e}function xt(t,n){if(!n)return null;let e=t.contracts.findIndex(r=>r.contract_key===n);return e>=0?e:null}var Ui=["price_period","notice","bonus","advance","bill"],Ze={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function wt(t){return Ui.includes(t.kind)?`contract:${t.contract}/${t.kind}:${t.index}`:`${t.kind}:${t.index}`}function F(t){return JSON.parse(JSON.stringify(t))}function nn(t){return Array.isArray(t)?`[${t.map(nn).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[r])=>e<r?-1:e>r?1:0).map(([e,r])=>`${JSON.stringify(e)}:${nn(r)}`).join(",")}}`:JSON.stringify(t)??"null"}function qi(t,n){return t===null||n===null?!1:nn(t)!==nn(n)}function Hi(t){return{...t,price_periods:t.price_periods??[],notices:t.notices??[],bonuses:t.bonuses??[],advances:t.advances??[],bills:t.bills??[]}}function Vi(t){let n=F(t);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(Hi),n}function tr(t,n){let e=Ze[n.kind];if(Ui.includes(n.kind)){let r=t.contracts[n.contract??-1];if(!r)throw new RangeError(`no contract ${n.contract}`);return r[e]}return t[e]}function Le(t,n){try{return tr(t,n)[n.index]}catch{return}}function ce(t,n,e){let r=F(t),i=tr(r,n),s=n.kind==="contract"?Hi(e):e,o=n.index;return o<0||o>=i.length?(i.push(F(s)),o=i.length-1):i[o]=F(s),{data:r,ref:{...n,index:o}}}function zi(t,n){let e=Le(t,n);if(!e)return{};if(n.kind==="contract"){let r=e;return{price_periods:r.price_periods.length,notices:r.notices.length,bonuses:r.bonuses.length,advances:r.advances.length,bills:(r.bills??[]).length}}if(n.kind==="price_period"){let r=e,i=t.contracts[n.contract??-1],s=r.period_id?i.notices.filter(o=>o.period_id===r.period_id).length:0;return{components:r.components.length,linked_notices:s}}return{}}function Ki(t,n){let e=F(t),r=tr(e,n),[i]=r.splice(n.index,1);if(n.kind==="price_period"&&i){let s=i.period_id;if(s)for(let o of e.contracts[n.contract??-1].notices)o.period_id===s&&(o.period_id=null)}return e}var Ko=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Wi(t){return!j(t)}function Wo(t,n){let e=n??j(t);if(!e)throw new Error("end_required");let r={supplier:t.supplier,start:P(e,1),renewal:t.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of Ko){let s=t[i];s!=null&&(r[i]=F(s))}return r}function ji(t,n,e){let r=F(t),i=r.contracts[n];if(!i)throw new RangeError(`no contract ${n}`);if(!j(i)){if(!e)throw new Error("end_required");i.end=e}let s=Wo(i),o=ce(r,{kind:"contract",index:-1},s);return r=o.data,{data:r,ref:o.ref}}function jo(t,n){return{valid_from:n,valid_to:null,components:t.components.map(r=>{let{gross:i,includes_tax:s,...o}=F(r);return r.includes_tax&&r.gross!==void 0?{...o,gross:r.gross,includes_tax:!0}:o}),source_ref:null}}function Gi(t,n,e,r){let i=Le(t,{kind:"price_period",contract:n,index:e});if(!i)throw new RangeError(`no price period ${e}`);return ce(t,{kind:"price_period",contract:n,index:-1},jo(i,r))}function nr(t,n,e){let r=$e(t,e);return(n==="gross"?r.gross:r.net)??""}function Yi(t,n,e,r){let i=_t(e);if(i===null)return null;let{net:s,gross:o,includes_tax:a,...c}=t;return _t(nr(t,n,r))===i?F(t):n==="gross"&&t.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function rr(t){let n=F(t);for(let e of n.contracts)for(let r of e.price_periods)r.components=r.components.map(i=>{let{gross:s,includes_tax:o,net:a,...c}=i;return o&&s!==void 0?{...c,gross:s,includes_tax:!0}:a===void 0?c:{...c,net:a}});return n}function Qe(t,n){let e=t.trim();return{value:e===""?null:e,problem:n!==void 0&&e.length>n?"text_too_long":null}}function et(t){let n=t.trim();return n===""?{value:null,problem:null}:{value:n,problem:Ye(n)?null:"invalid_value"}}function tt(t,n=0,e=Number.MAX_SAFE_INTEGER){let r=t.trim();if(r==="")return{value:null,problem:null};if(!/^\d+$/.test(r))return{value:null,problem:"invalid_value"};let i=Number(r);return{value:i,problem:i<n||i>e?"invalid_value":null}}function de(t,n){return t==null?"":String(t).replace(".",n)}function _e(t,n="any"){if(t.trim()==="")return{value:null,problem:null};let e=_t(t.trim());if(e===null)return{value:null,problem:"invalid_value"};if(Fi(e)>6)return{value:e,problem:"too_many_decimals"};let r=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return n==="min0"&&r&&!i||n==="positive"&&(r||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Be={name:"source_ref",type:"text",max:200,group:"source"},rn={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},Be],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},Be],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",group:"term",type:"select",required:!0,options:qt},{name:"minimum_term",group:"term",type:"integer",min:1,max:1200},{name:"first_term_end",group:"term",type:"date"},{name:"notice_period",group:"term",type:"duration"},{name:"renewal_notice",group:"term",type:"duration",visible:t=>t.renewal==="indefinite"},{name:"renewal_months",group:"term",type:"integer",min:1,max:1200,visible:t=>t.renewal==="fixed"},{name:"guarantee_type",group:"guarantee",type:"select",options:Vt,empty:!0},{name:"guarantee_until",group:"guarantee",type:"date"},{name:"special_preset",group:"guarantee",type:"select",options:ri,empty:!0},{name:"special_window",group:"guarantee",type:"duration",visible:t=>t.special_preset==="window"},{name:"billing_first_end",group:"billing",type:"date"},{name:"billing_months",group:"billing",type:"integer",min:1,max:12},{name:"outcome",group:"outcome",type:"select",options:ii,empty:!0},{name:"lead_days",group:"reminders",type:"lead_days"},Be],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},Be],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:si},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},Be],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},Be],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:oi},{name:"in_arrears",type:"boolean"},Be],bill:[]};function Xi(t,n={}){let e=n.day??"";switch(t){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function Ji(t,n,e="."){let r={},i=n;for(let s of rn[t]){let o=i[s.name];switch(s.type){case"boolean":r[s.name]=o===!0;break;case"tristate":r[s.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":r[s.name]=de(o,e);break;case"duration":{let a=o;r[s.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};r[s.name]=Object.fromEntries(Ke.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:r[s.name]=o==null?"":String(o)}}return r}function Yo(t,n){return t.visible?t.visible(n):!0}function Zi(t,n,e){let r=F(n),i=[],s=(o,a)=>(a.problem&&i.push({field:o,code:a.problem}),a.value);for(let o of rn[t]){if(o.type==="components")continue;if(!Yo(o,e)){r[o.name]=null;continue}let a=e[o.name];switch(o.type){case"text":r[o.name]=s(o.name,Qe(String(a??""),o.max));break;case"date":r[o.name]=s(o.name,et(String(a??"")));break;case"integer":r[o.name]=s(o.name,tt(String(a??""),o.min,o.max));break;case"decimal":r[o.name]=s(o.name,_e(String(a??"")));break;case"select":{let c=String(a??""),u=o.options?.find(d=>String(d)===c);r[o.name]=c===""?null:u??c;break}case"boolean":r[o.name]=a===!0;break;case"tristate":r[o.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let c=a??{},u=s(o.name,tt(String(c.number??"")));if(u===null&&String(c.number??"").trim()===""){r[o.name]=null;break}let d=n[o.name];r[o.name]={...d??{},number:u??0,unit:c.unit||"months"};break}case"lead_days":{let c=a??{},u=n[o.name]??{},d={};for(let[p,h]of Object.entries(u))Ke.includes(p)||(d[p]=h);for(let p of Ke){let h=tt(String(c[p]??""),0,3650);h.problem?i.push({field:o.name,code:h.problem}):h.value!==null&&(d[p]=h.value)}r[o.name]=d;break}}o.required&&(r[o.name]===null||r[o.name]==="")&&(i.some(c=>c.field===o.name)||i.push({field:o.name,code:"required"}))}return{item:r,problems:i}}var Xo=["electricity","gas","heat","internet","mobile","insurance","other"],Jo=36,xe=60,lr=10,Zo=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],rs=Bt("offer.error",Zo),Qo=["previous_year","average","typed","fixed_only","unavailable"];function is(t){return!!(t&&Xo.includes(t))}function on(t,n){return t==="gas"?n||"kWh":t==="electricity"||t==="heat"?"kWh":null}function cr(t){return{kind:t,basis:t==="base_fee"?"per_month":Ie(t)[0],taxed:!0,label:"",mode:"gross",text:"",open:!0}}function dr(t){return{supplier:"",tariff:"",start:"",components:(re(t).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(cr),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function Rt(t,n,e,r,i){let s=tt(t,e,r);return s.problem?(i.push({field:n,code:s.problem}),null):s.value}function or(t,n,e,r=!1){if(t.trim()==="")return e.push({field:n,code:"required"}),null;let i=_e(t,r?"positive":"any");return i.problem&&e.push({field:n,code:i.problem}),i.value}function sn(t,n,e,r){let i=Qe(t,100);return i.problem&&e.push({field:n,code:i.problem}),r&&i.value===null&&e.push({field:n,code:"required"}),i.value}function Qi(t,n,e){let r=Rt(t.number,n,0,1200,e);return r===null?null:{number:r,unit:t.unit||"months"}}function an(t,n){let e=[],r={};r.supplier=sn(t.supplier,"supplier",e,!0);let i=sn(t.tariff,"tariff",e,!1);i&&(r.tariff=i);let s=et(t.start);s.problem?e.push({field:"start",code:s.problem}):s.value!==null&&(r.start=s.value),t.components.length===0&&e.push({field:"components",code:"required"});let o=re(n);r.components=t.components.map((p,h)=>{let g=`components[${h}]`;o.includes(p.kind)||e.push({field:g,code:"invalid_value"});let f={kind:p.kind,basis:p.basis,taxed:p.taxed};if(p.kind==="other_fixed"){let S=sn(p.label,`${g}.label`,e,!1);S&&(f.label=S)}let $=or(p.text,`${g}.amount`,e);return $!==null&&(p.mode==="gross"&&p.taxed?(f.gross=$,f.includes_tax=!0):f.net=$),f});let a=Rt(t.minimum_term,"minimum_term",0,xe,e);a!==null&&(r.minimum_term=a);let c=Qi(t.notice_period,"notice_period",e);if(c&&(r.notice_period=c),r.renewal=t.renewal||"indefinite",r.renewal==="indefinite"){let p=Qi(t.renewal_notice,"renewal_notice",e);p&&(r.renewal_notice=p)}if(r.renewal==="fixed"){let p=Rt(t.renewal_months,"renewal_months",1,1200,e);p!==null&&(r.renewal_months=p)}t.guarantee_type&&(r.guarantee_type=t.guarantee_type);let u=Rt(t.guarantee_months,"guarantee_months",0,xe,e);u!==null&&(r.guarantee_months=u),t.bonuses.length>lr&&e.push({field:"bonuses",code:"invalid_value"}),r.bonuses=t.bonuses.map((p,h)=>{let g=`bonuses[${h}]`,f={label:sn(p.label,`${g}.label`,e,!0),amount:or(p.amount,`${g}.amount`,e,!0)},$=Rt(p.after_months,`${g}.after_months`,0,xe,e);return $===null&&p.after_months.trim()===""&&e.push({field:`${g}.after_months`,code:"required"}),f.after_months=$,f});let d=null;if(t.consumption.trim()!==""){let p=or(t.consumption,"consumption",e,!0);p!==null&&Number(p)>0&&(d=Number(p))}return{offer:r,consumption:d,problems:e}}function ea(t){let n=(t??"").split(".").filter(Boolean);n[0]==="offer"&&n.shift();let[e,r]=n;if(!e||e==="offer")return null;let i=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(i){let s=`${i[1]}[${i[2]}]`;return r?i[1]==="components"?["net","gross","includes_tax","amount"].includes(r)?`${s}.amount`:s:`${s}.${r}`:s}return e.replace(/\[\d+\]$/,"")}function ss(t){let n=new Map;for(let e of t){let r=ea(e.path),i=n.get(r)??[];i.push(e),n.set(r,i)}return n}function es(t,n){let e=E(t.first_year)??t;return{fixed:b(e.fixed),consumptionCosts:b(e.consumption_costs),total:b(e.total),termTotal:b(t.term_total)??n,guaranteeUntil:_(t.guarantee_until),daysBeyondGuarantee:H(t.days_beyond_guarantee),daysWithoutPrice:H(t.days_without_price)}}function ta(t){let n=E(t);return n?b(n.average):b(t)}function ts(t){if(t==null)return null;let n=b(t);if(n!==null)return{month:n,last:null};let e=E(t),r=b(e?.month);return e&&r!==null?{month:r,last:_(e.last)??_(e.date)}:null}function na(t,n){let e=E(t)??{},r=Array.isArray(e.bonuses)?e.bonuses.reduce((i,s)=>i+(b(E(s)?.amount??s)??0),0):H(e.bonuses);return{month:b(e.month)??n+1,first:_(e.first),last:_(e.last),current:b(E(e.current)?.total??e.current),offer:b(E(e.offer)?.total??e.offer),bonuses:r,cumulative:b(e.cumulative??e.cumulative_saving)}}function ns(t,n,e){let r=t.filter(s=>s.month<=n);if(r.length<n)return null;let i=0;for(let s of r){let o=e(s);if(o===null)return null;i+=o}return i}function os(t){let n=E(t)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=Array.isArray(n.months)?n.months.map(na):[],r=Math.max(12,b(n.term_months)??12),i=E(n.basis)??{},s=E(n.current),o=E(n.offer)??{},a=E(n.switch)??{},c=E(a.special_cancellation),u=s?{...es(s,ns(e,r,h=>h.current)),contractKey:_(s.contract_key),supplier:_(s.supplier)??"",tariff:_(s.tariff),assumedPrices:s.assumed_prices===!0,assumedDays:H(s.assumed_days)}:null,d={...es(o,ns(e,r,h=>h.offer)),bonuses:(Array.isArray(o.bonuses)?o.bonuses:[]).map(h=>{let g=E(h)??{};return{label:_(g.label)??"",amount:b(g.amount)??0,expected:_(g.expected)}})},p=E(n.first_year)??{};return{valid:!0,today:_(n.today),currency:_(n.currency)??void 0,unit:_(n.unit),start:_(n.start)??"",firstYear:{first:_(p.first),last:_(p.last)},termMonths:r,horizonMonths:b(n.horizon_months)??Math.max(Jo,r),basis:{source:_(i.source)??"unavailable",consumption:b(i.consumption),basisDays:ta(i.basis_days),scale:b(i.scale)},current:u,offer:d,savingPerYear:b(n.saving_per_year),bonusesInTerm:H(n.bonuses_in_term),savingOverTerm:b(n.saving_over_term),breakEven:ts(n.break_even),advantageEnds:ts(n.advantage_ends),complete:n.complete!==!1,months:e,switchDates:{currentEnd:_(a.current_end),lastCancelDay:_(a.last_cancel_day),earliestStart:_(a.earliest_start),gapDays:H(a.gap_days),overlapDays:H(a.overlap_days),specialCancellation:c?{key:_(c.key)??"",date:_(c.date)}:null,offerFirstEnd:_(a.offer_first_end),offerFirstCancelBy:_(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:E(n.contract)?n.contract:null}}function as(t){return t===null?"none":t>=.005?"better":t<=-.005?"worse":"even"}function ls(t){return{current:t.current?.termTotal??null,offer:t.offer.termTotal===null?null:t.offer.termTotal-t.bonusesInTerm}}function cs(t,n){let e=[],r=U(n);if(t.current||e.push({key:"offer.mark.no_current",level:"info"}),!t.complete){let i=!1;t.current&&t.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:t.current.daysWithoutPrice,level:"warning"}),i=!0),t.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:t.offer.daysWithoutPrice,level:"warning"}),i=!0),r&&(t.basis.source==="fixed_only"||t.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),i=!0),i||e.push({key:"offer.mark.incomplete",level:"warning"})}if(t.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:t.current.assumedDays,level:"info"}),r)for(let[i,s]of[["current",t.current],["offer",t.offer]])!s||s.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${s.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${i}`,count:s.daysBeyondGuarantee,date:s.guaranteeUntil,level:"info"});return e}function ds(t,n){let e=Qo.includes(t.basis.source)?t.basis.source:"unavailable";return e==="fixed_only"?U(n)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function us(t){let n=t.switchDates,e=[];return t.current?(n.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:n.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),n.currentEnd&&e.push({key:"offer.switch.current_end",date:n.currentEnd})):e.push({key:"offer.switch.no_current"}),n.earliestStart&&e.push({key:"offer.switch.earliest_start",date:n.earliestStart}),e.push({key:"offer.switch.start",date:t.start}),n.gapDays>0&&e.push({key:"offer.switch.gap",count:n.gapDays}),n.overlapDays>0&&e.push({key:"offer.switch.overlap",count:n.overlapDays}),n.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:n.specialCancellation.date}),n.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:n.offerFirstCancelBy}),n.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:n.offerFirstEnd}),!n.offerFirstCancelBy&&!n.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function St(t){return Math.round(t*10)/10}function ps(t,n=720,e=240){let r=64,i=12,s=24,o=n-r-12,a=e-i-s,c=t.months,u=c.map(w=>w.cumulative).filter(w=>w!==null),d=Math.max(0,...u),p=Math.min(0,...u),h=jt(d-p||1),g=Math.max(d>0?h:0,Math.ceil(d/h-1e-9)*h),f=Math.min(p<0?-h:0,Math.floor(p/h+1e-9)*h),$=g-f||h,S=a/$,I=w=>i+(g-w)*S,Re=[];for(let w=f;w<=g+h/2;w+=h)Re.push({value:St(w)||0,y:St(I(w))});let Ue=Math.max(1,c.length),k=o/Ue,J=w=>St(r+w*k+k/2),y=w=>c.findIndex(G=>G.month===w),T=t.breakEven?y(t.breakEven.month):-1;return{width:n,height:e,left:r,top:i,plotWidth:o,plotHeight:a,zero:St(I(0)),ticks:Re,points:c.map((w,G)=>w.cumulative===null?null:{x:J(G),y:St(I(w.cumulative))}),bonuses:c.flatMap((w,G)=>w.bonuses>0?[{x:J(G),month:w.month}]:[]),labels:c.flatMap((w,G)=>w.month===1||w.month%6===0?[{x:J(G),month:w.month}]:[]),breakEven:T>=0?{x:J(T),month:c[T].month}:null}}var ra=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function ar(t){if(Array.isArray(t))return t.map(ar);let n=E(t);return n?Object.fromEntries(Object.entries(n).filter(([e])=>!ra.includes(e)).map(([e,r])=>[e,ar(r)])):t}function ms(t,n){let e=xt(t,n);return e!==null&&!t.contracts[e].end}function hs(t){return P(t,-1)}function fs(t,n,e,r){let i=t,s=xt(t,e);return s!==null&&r&&!t.contracts[s].end&&(i=F(t),i.contracts[s].end=r),ce(i,{kind:"contract",index:-1},ar(F(n)))}function gs(t){return Fe(t,xe)}function bs(t){return t.pending?"computing":t.inputProblems>0?t.ownProblems>0?"findings":"incomplete_form":t.findings>0?"findings":t.shown&&!t.current?"outdated":null}var ia=/^([^[\]]+)((?:\[\d+\])*)$/;function ur(t){let n=[];for(let e of t.split(".")){if(e==="")continue;let r=ia.exec(e);if(!r){n.push({name:e});continue}let i=[...r[2].matchAll(/\[(\d+)\]/g)].map(s=>Number(s[1]));if(i.length===0)n.push({name:r[1]});else{n.push({name:r[1],index:i[0]});for(let s of i.slice(1))n.push({name:"",index:s})}}return n}var ln=Object.fromEntries(Object.entries(Ze).map(([t,n])=>[n,t])),sa=new Set(["net","gross","includes_tax"]);function vs(t){if(t.length===0)return null;let[n,e]=t;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let r=sa.has(e.name)?"amount":e.name;return`components[${n.index}].${r}`}return n.name}function cn(t){let n=ur(t),[e,r]=n;if(!e||e.index===void 0||!(e.name in ln))return{ref:null,field:e?e.name:null};let i=ln[e.name];if(i==="contract"&&r&&r.index!==void 0&&r.name in ln){let s=ln[r.name];if(s!=="contract"&&s!=="tax_period"&&s!=="conversion_period")return{ref:{kind:s,contract:e.index,index:r.index},field:vs(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:vs(n.slice(1))}:{ref:null,field:e.name}}function ys(t){let n=new Map,e=[];for(let r of t){let{ref:i}=cn(r.path??"");if(i===null){e.push(r);continue}let s=wt(i),o=n.get(s)??[];o.push(r),n.set(s,o)}return{byItem:n,general:e}}function $s(t){let n=new Map;for(let e of t){let{field:r}=cn(e.path??""),i=n.get(r)??[];i.push(e),n.set(r,i)}return n}function dn(t,n,e=!1){let r=wt(n);if(t.byItem.has(r))return!0;if(!e||n.kind!=="contract")return!1;let i=`contract:${n.index}/`;for(let s of t.byItem.keys())if(s.startsWith(i))return!0;return!1}var oa=12;function xs(t,n,e){let r=Qn(t),i=Fe(e,oa),s=r.map(y=>{let T=t.contracts[y],w=j(T);return{index:y,start:T.start,end:w??jn(i,T.start)??i,openEnded:!w,supplier:T.supplier??"",tariff:T.tariff??null,outcome:T.outcome??null,guarantee:T.guarantee_until??null}}),o=[];for(let y of s)o.push(y.start,y.end);let a=new Map;t.contracts.forEach((y,T)=>y.contract_key&&a.set(y.contract_key,T));let c=new Map;t.contracts.forEach((y,T)=>y.contract_id&&c.set(y.contract_id,T));let u=n.filter(y=>!!y.date);for(let y of u)o.push(y.date);let d=Si(...o)??e,p=jn(...o,P(d,30))??P(e,30),h=Math.max(1,Jt(d,p)+1),g=y=>_s(Jt(d,y)/h*100),f=(y,T)=>_s((Jt(y,T)+1)/h*100,.4),$=s.map(y=>({index:y.index,start:y.start,end:y.end,openEnded:y.openEnded,left:g(y.start),width:f(y.start,y.end),supplier:y.supplier,tariff:y.tariff,outcome:y.outcome})),S=[];for(let y=1;y<s.length;y+=1){let T=s[y-1];if(T.openEnded)continue;let w=P(T.end,1),G=P(s[y].start,-1);w<=G&&S.push({first:w,last:G,left:g(w),width:f(w,G)})}let I=[];for(let y of s)y.guarantee&&I.push({kind:"guarantee",date:y.guarantee,left:g(y.guarantee),contract:y.index});for(let y of u){let T=(y.contract_id&&c.get(y.contract_id))??(y.contract_key&&a.get(y.contract_key))??null;I.push({kind:y.kind,date:y.date,left:g(y.date),contract:typeof T=="number"?T:null,key:y.key,state:y.state})}let Re=[],Ue=Number(d.slice(0,4))+1,k=Number(p.slice(0,4)),J=Math.max(1,Math.ceil((k-Ue+1)/12));for(let y=Ue;y<=k;y+=J)Re.push({label:String(y),left:g(`${y}-01-01`)});return{from:d,to:p,bars:$,gaps:S,marks:I,ticks:Re,today:e>=d&&e<=p?g(e):null}}function _s(t,n=0){return Math.min(100,Math.max(n,Math.round(t*100)/100))}function ws(t){return(t.advances??[]).length>0||!!t.billing_first_end}var aa=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],pn=Bt("billing.error",aa);function la(t,n){return`${t}.bill_check.${n.replace(/-/g,"")}`}function ks(t){let n=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(t.key??"");return n?`${n[1]}-${n[2]}-${n[3]}`:Ye(t.effective)?t.effective:null}function Cs(t,n,e,r){let i=t.contracts[n];if(!i)return{periods:[],unmatched:[]};let s=i.bills??[],o=i.contract_id?e.filter(d=>d.contract_id===i.contract_id):[],a=new Set(o.map(d=>d.end)),c=o.map(d=>{let p=i.contract_key?la(i.contract_key,d.end):null,h=p?r.find(f=>f.key===p):void 0,g=s.findIndex(f=>f.period_end===d.end);return{start:d.start,end:d.end,check:h?h.state??(h.completed?"completed":"open"):null,bill:g<0?null:g}}),u=s.map((d,p)=>({bill:d,i:p})).filter(({bill:d})=>!a.has(d.period_end)).sort((d,p)=>d.bill.period_end<p.bill.period_end?1:d.bill.period_end>p.bill.period_end?-1:d.i-p.i).map(({i:d})=>d);return{periods:c,unmatched:u}}function Ss(t,n){let e=t.contracts.findIndex(r=>n.contract_id&&r.contract_id===n.contract_id||n.contract_key&&r.contract_key===n.contract_key);return e<0?null:e}var ca=["period_end","billed_from","billed_to","issued","new_advance_from"],Rs=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function hr(t){return t.category==="gas"&&t.gasUnit==="m³"}function fr(t,n="."){let e=t.balance===null||t.balance===void 0?"":String(t.balance),r=e.startsWith("-");return{period_end:t.period_end??"",billed_from:t.billed_from??"",billed_to:t.billed_to??"",issued:t.issued??"",consumption:de(t.consumption,n),consumption_unit:t.consumption_unit==="kWh"?"kWh":"m3",total:de(t.total,n),credits:de(t.credits,n),advances:de(t.advances,n),balance:de(r?e.slice(1):e,n),direction:e===""?"":r?"back_payment":"refund",new_advance:de(t.new_advance,n),new_advance_from:t.new_advance_from??"",source_ref:t.source_ref??""}}function pe(t,n,e,r){if(r==null&&!(e in n)){delete t[e];return}t[e]=r??null}function Es(t,n,e){let r=t,i=F(t),s=[],o=($,S)=>{s.some(I=>I.field===$)||s.push({field:$,code:S})},a=($,S)=>(S.problem&&o($,S.problem),S.value);for(let $ of ca){let S=a($,et(n[$]));$==="period_end"?i[$]=S??"":pe(i,r,$,S)}n.period_end.trim()===""&&o("period_end","required");let c=($,S,I)=>a($,_e(S,I)),d=U(e.category)?c("consumption",n.consumption,"min0"):null;pe(i,r,"consumption",nt(r.consumption,d)),hr(e)&&d!==null?pe(i,r,"consumption_unit",n.consumption_unit==="kWh"?"kWh":r.consumption_unit?"m3":null):pe(i,r,"consumption_unit",null);let p=c("total",n.total,"min0");i.total=nt(r.total,p)??"",n.total.trim()===""&&o("total","required"),pe(i,r,"credits",nt(r.credits,c("credits",n.credits,"min0"))),pe(i,r,"advances",nt(r.advances,c("advances",n.advances,"min0")));let h=c("balance",n.balance,"min0");h!==null&&n.direction===""&&o("balance","direction_required");let g=h!==null&&/^0*(\.0*)?$/.test(h),f=h===null?null:n.direction==="back_payment"&&!g?`-${h}`:h;return pe(i,r,"balance",nt(r.balance,f)),pe(i,r,"new_advance",nt(r.new_advance,c("new_advance",n.new_advance,"positive"))),pe(i,r,"source_ref",a("source_ref",Qe(n.source_ref,200))),{bill:i,problems:s}}function nt(t,n){return n===null||typeof t!="string"&&typeof t!="number"?n:Li(String(t),n)===0?String(t):n}function Ts(t){return t===null?null:t==="consumption_unit"?"consumption":Rs.includes(t)&&t!=="bill_id"?t:null}function Ds(t){let n=new Map;for(let e of t){let r=ur(e.path??""),i=r[0]?.name==="bill"?r.slice(1):r,s=Ts(i[0]?.name??null),o=n.get(s)??[];o.push(e),n.set(s,o)}return n}function As(t){let n=new Map;for(let[e,r]of t){let i=Ts(e);n.set(i,[...n.get(i)??[],...r])}return n}function gr(t){let n={},e=t;for(let r of Rs){let i=e[r];i!=null&&i!==""&&(n[r]=i)}return n}function Ms(t,n,e,r){let i=gr(t),s=JSON.stringify(i),o=!!e&&n.length===0&&s!==r;return{key:s,request:o?i:null}}function un(t){let n=E(t);if(!n)return null;let e=b(n.amount);return e===null?null:{amount:e,percent:b(n.percent)}}function mn(t){let n=E(t)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=E(n.period),r=E(n.range),i=E(n.own)??{},s=E(n.bill)??{},o=E(n.deviation)??{},a=_(s.consumption_unit);return{valid:!0,today:_(n.today),currency:_(n.currency)??void 0,unit:_(n.unit),period:e?{start:_(e.start),end:_(e.end),matched:e.matched!==!1}:null,range:r&&(_(r.first)||_(r.last))?{first:_(r.first),last:_(r.last),billedDates:r.billed_dates===!0}:null,own:{consumption:b(i.consumption),consumptionKwh:b(i.consumption_kwh),costs:b(i.costs),costsAtBilled:b(i.costs_at_billed_consumption),scale:b(i.scale),scaleRefused:i.scale_refused===!0,advances:b(i.advances),instalments:b(i.instalments),credits:b(i.credits),balance:b(i.balance),balanceAtBilled:b(i.balance_at_billed_consumption),days:b(i.days),daysWithoutPrice:b(i.days_without_price)??0,daysWithoutMeter:b(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:b(s.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:b(s.consumption_in_unit),total:b(s.total),credits:b(s.credits),advances:b(s.advances),balance:b(s.balance),balanceDerived:s.balance_derived===!0},deviation:{consumption:un(o.consumption),total:un(o.total),advances:un(o.advances),balance:un(o.balance),consumptionEffect:b(o.consumption_effect),priceEffect:b(o.price_effect)}}}function Is(t,n){let e=[];return(U(n)||t.bill.consumption!==null||t.own.consumption!==null)&&e.push({key:"consumption",bill:t.bill.consumptionInUnit??(t.bill.consumptionUnit?null:t.bill.consumption),own:t.own.consumption,deviation:t.deviation.consumption,quantity:!0}),e.push({key:"total",bill:t.bill.total,own:t.own.costs,deviation:t.deviation.total,quantity:!1}),t.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:t.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:t.bill.credits,own:t.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:t.bill.advances,own:t.own.advances,deviation:t.deviation.advances,quantity:!1}),e.push({key:"balance",bill:t.bill.balance,own:t.own.balanceAtBilled??t.own.balance,deviation:t.deviation.balance,quantity:!1}),e}function Fs(t){let n=[];return(t.period===null||!t.period.matched)&&n.push({key:"unmatched"}),t.range===null&&n.push({key:"no_range"}),t.own.daysWithoutPrice>0&&n.push({key:t.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:t.own.daysWithoutPrice}}),t.own.daysWithoutMeter>0&&n.push({key:t.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:t.own.daysWithoutMeter}}),!t.own.complete&&t.own.daysWithoutPrice===0&&t.own.daysWithoutMeter===0&&t.range!==null&&n.push({key:"incomplete"}),t.bill.balanceDerived&&n.push({key:"balance_derived"}),t.own.scaleRefused&&n.push({key:"scale_refused"}),n}function da(t,n){let e=t==null?null:W(String(t)),r=n==null?null:W(String(n));return e!==null&&r!==null&&ye(e)===ye(r)}function ua(t,n){let e=null;for(let r of t.advances??[])r.valid_from&&r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function pa(t,n){if(!n?.valid_from||!Ye(n.valid_from))return t;let e=Number(n.valid_from.slice(8,10)),[r,i]=t.split("-").map(Number),s=new Date(Date.UTC(r,i,0)).getUTCDate();return`${t.slice(0,8)}${String(Math.min(e,s)).padStart(2,"0")}`}function hn(t,n,e){let r=e.new_advance,i=e.new_advance_from;if(!r||!i||!Ye(i))return{state:"none",contract:null,advance:null};let s=tn(t,i);if(s===null)return{state:"no_contract",contract:null,advance:null};let o=t.contracts[n],a=o?ua(o,e.period_end):null,c={valid_from:pa(i,a),amount:String(r),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},u=i.slice(0,7);return{state:(t.contracts[s].advances??[]).some(p=>p.valid_from?.slice(0,7)===u&&da(p.amount,r))?"taken":"ready",contract:s,advance:c}}function br(t){if(t==null||t==="")return"";let n=typeof t=="number"?t:Number(t);return Number.isFinite(n)?n<0?"back_payment":"refund":""}function rt(t,n){return t===""?null:n==="electricity_feed_in"?t==="refund"?"further_payment":"repayment":t}function Ps(t,n,e,r){if(!t)return null;if(!t.range)return n("billing.compare.no_own");let i=(c,u)=>c.percent===null?u:`${u} (${fe(c.percent,e)})`,s=[],o=t.deviation.balance;o&&o.amount!==null&&s.push(n("billing.compare.line_balance",{amount:i(o,L(o.amount,t.currency??r,e))}));let a=t.deviation.consumption;if(a&&a.amount!==null){let c=a.amount,u=oe(Math.abs(c),t.unit,e),d=Math.abs(c)<1e-9?u:`${c>0?"+":"−"}${u}`;s.push(n("billing.compare.line_consumption",{amount:i(a,d)}))}return s.length?s.join(" · "):n("billing.compare.line_none")}function Os(t){return t.contractSaved?t.pending?"comparing":t.shown&&!t.current?"outdated":!t.shown&&!t.failed?"waiting":null:"contract_unsaved"}function K(t,n,e){return n.length===0&&e.length===0?m:l`<ul class="messages" id=${t??m} role="alert">
    ${n.map(r=>l`<li>${r}</li>`)} ${e.map(r=>l`<li>${r.message||r.code}</li>`)}
  </ul>`}function we(t){return t.own.length>0||t.found.length>0}function Ne(t){let n=[we(t)?`${t.id}-msg`:"",t.help?`${t.id}-help`:""].filter(Boolean);return n.length?n.join(" "):m}function Et(t){return t.help?t.helpVisible?l`<span class="hint" id="${t.id}-help">${t.help}</span>`:l`<span class="hint" id="${t.id}-help" hidden>${t.help}</span>`:m}function ma(t){let n=t.currentTarget,r=n.getRootNode().getElementById(n.getAttribute("aria-controls")??"");if(!r)return;let i=r.hidden;r.hidden=!i,n.setAttribute("aria-expanded",i?"true":"false")}function ke(t){return!t.help||t.helpVisible?m:l`<button
    type="button"
    class="icon info"
    aria-label=${t.helpLabel??"?"}
    aria-expanded="false"
    aria-controls="${t.id}-help"
    @click=${ma}
  >${B(Ai)}</button>`}function Ls(t){return l`<div class="label-row">
    <label for=${t.id}>${t.label}${t.required?" *":""}</label>${ke(t)}
  </div>`}function it(t){let n=we(t),e=t.type==="integer"&&t.numberInput!==!1;return l`<div class="field">
    ${Ls(t)}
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
      aria-describedby=${Ne(t)}
      .value=${t.value}
      @input=${r=>t.onInput(r.target.value)}
    />
    ${Et(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Bs(t){return l`<div class="field">
    ${Ls(t)}
    <select
      id=${t.id}
      aria-invalid=${we(t)?"true":"false"}
      aria-describedby=${Ne(t)}
      @change=${n=>t.onChange(n.target.value)}
    >
      ${t.options.map(([n,e])=>l`<option value=${n} ?selected=${t.value===n}>${e}</option>`)}
    </select>
    ${Et(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </div>`}function fn(t){let n=we(t),e={number:t.number,unit:t.unit};return l`<fieldset aria-describedby=${Ne(t)}>
    <legend><span class="label-row">${t.label}${t.required?" *":""}${ke(t)}</span></legend>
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
        ${t.units.map(([r,i])=>l`<option value=${r} ?selected=${t.unit===r}>${i}</option>`)}
      </select>
    </div>
    ${Et(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function Ns(t){return l`<div class="field">
    <div class="label-row"><label class="check"
      ><input
        type="checkbox"
        id=${t.id}
        .checked=${t.checked}
        aria-invalid=${we(t)?"true":"false"}
        aria-describedby=${Ne(t)}
        @change=${n=>t.onChange(n.target.checked)}
      />${t.label}</label
    >${ke(t)}</div>
    ${Et(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Tt(t){let n=t.invalid??we(t);return l`<fieldset class="segmented-field" aria-describedby=${Ne(t)}>
    <legend class=${t.hideLegend?"visually-hidden":""}>
      <span class="label-row">${t.label}${t.required?" *":""}${t.hideLegend?m:ke(t)}</span>
    </legend>
    <div class="segmented">
      ${t.options.map(([e,r],i)=>l`<label class="segment">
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
    ${Et(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function st(t){return l`<details
    class="group ${t.problem?"has-problem":""}"
    data-group=${t.id}
    ?open=${t.open}
    @toggle=${n=>{let e=n.currentTarget.open;e!==t.open&&t.onToggle(e)}}
  >
    <summary>
      <span class="group-text"
        ><span class="group-title">${t.title}</span><span class="group-summary">${t.summary}</span></span
      >${B(ae)}
    </summary>
    <div class="group-body">${t.content}</div>
  </details>`}var me=class{constructor(n=[]){this.open=new Map;this.withProblem=new Set;for(let e of n)this.open.set(e,!0)}isOpen(n,e=!1){return e&&!this.withProblem.has(n)?(this.withProblem.add(n),this.open.set(n,!0)):e||this.withProblem.delete(n),this.open.get(n)??!1}set(n,e){this.open.set(n,e)}};var ee=x`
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
`;var Ce=class{constructor(n){this.timer=null;this.sequence=0;this.answered="";this.running=0;this.request=n.request,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500,this.keyOf=n.keyOf??null}get answeredKey(){return this.answered}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let r=await this.request(n);return e===this.sequence&&this.answer(n,r),r}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let r=await this.request(n);e===this.sequence&&this.answer(n,r)}catch(r){e===this.sequence&&this.onError(r)}finally{this.running-=1}}answer(n,e){this.keyOf&&(this.answered=this.keyOf(n)),this.onResult(e)}};var ha=x`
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
`,vr=class extends R{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=n=>n,this.locale="en"}static{this.styles=[A,ve,ee,ha,x`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(n){return n===null?"–":C(n,this.view?.currency??this.currency,this.locale)}signed(n){return L(n,this.view?.currency??this.currency,this.locale)}quantity(n,e,r=!1){if(n===null)return"–";let i=oe(Math.abs(n),e,this.locale);return!r||Math.abs(n)<1e-9?n<0?`−${i}`:i:`${n>0?"+":"−"}${i}`}deviation(n,e,r){if(!n||n.amount===null)return"–";let i=e?this.quantity(n.amount,r,!0):this.signed(n.amount);return n.percent===null?i:`${i} (${fe(n.percent,this.locale)})`}render(){let n=this.view,e=this.t;if(!n)return m;let r=n.unit,i=Is(n,this.category),s=Fs(n),o=this.locale,a=()=>{if(n.bill.consumptionUnit==="kWh"){let c=this.quantity(n.bill.consumption,"kWh");return n.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(n.bill.consumptionInUnit,r)}`}return this.quantity(n.bill.consumption,r)};return l`
      ${n.range?l`<p class="hint flush">
            ${e(n.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:v(n.range.first,o),last:v(n.range.last,o)})}
            ${n.own.instalments!==null?l` · ${e("billing.compare.instalments",{count:n.own.instalments})}`:m}
          </p>`:m}
      ${s.length?l`<div class="marks">${s.map(c=>l`<span class="badge warning">${e(`billing.mark.${c.key}`,c.values)}</span>`)}</div>`:m}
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
            ${i.map(c=>{let u=c.key==="consumption"?a():c.key==="balance"?this.signed(c.bill):c.key==="costs_at_billed_consumption"?"":this.money(c.bill),d=c.quantity?n.bill.consumptionUnit==="kWh"&&n.own.consumptionKwh!==null?`${this.quantity(c.own,r)} = ${this.quantity(n.own.consumptionKwh,"kWh")}`:this.quantity(c.own,r):c.key==="balance"?this.signed(c.own):this.money(c.own);return l`<tr>
                <th scope="row">${e(`billing.row.${c.key}`)}${c.key==="balance"&&n.bill.balanceDerived?l` <span class="badge">${e("billing.mark.derived_short")}</span>`:m}</th>
                <td class="num">${u}</td>
                <td class="num">${d}</td>
                <td class="num">${c.key==="costs_at_billed_consumption"||c.key==="credits"?"":this.deviation(c.deviation,c.quantity,r)}</td>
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
    `}};D("household-contracts-bill-comparison",vr);var fa=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),ga=new Set(["total","credits","source_ref"]),ba=0,va=x`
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
`,yr=class extends R{constructor(){super();this.inputKey="";this.requested=null;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new me;this.uid=`b${ba+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.heading="",this.asking=!1,this.form=fr({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new Ce({request:e=>(this.requested=e,this.pending=!0,Ut(this.hass,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=O(e,this.t,pn)},keyOf:e=>e.key})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},form:{state:!0},asking:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[A,ee,va]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=fr(this.item,this.decimalSign),this.opened=JSON.stringify(this.form))}get dirty(){return this.initialized&&JSON.stringify(this.form)!==this.opened}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return Es(this.item,this.form,this.context)}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r]));let{bill:i,problems:s}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:s},bubbles:!0,composed:!0})),this.schedule(i,s);let o=this.dirty;o!==this.reportedDirty&&(this.reportedDirty=o,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:o},bubbles:!0,composed:!0})))}schedule(e,r){let{key:i,request:s}=Ms(e,r,this.contractId,this.comparer.answeredKey);if(this.inputKey=i,s===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:s})}onResult(e){this.pending=!1,this.error=null;let r=mn(e),i=this.requested?.key??"";if(!r.valid){this.compareFindings=Ds(r.findings);return}this.compareFindings=new Map,this.result=r,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(r=>this.touched.has(r.field)||r.code!=="required")}serverFindings(){let e=As(this.findings);for(let[r,i]of this.compareFindings)e.set(r,[...e.get(r)??[],...i]);return e}state(e,r,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:r.filter(s=>s.field===e).map(s=>this.t(s.code==="direction_required"?"billing.problem.direction_required":`problem.${s.code}`)),found:qs(i.get(e)??[]),help:e==="source_ref"?this.t("help.source_ref"):fa.has(e)?this.t(`billing.help.${e}`):void 0,helpVisible:ga.has(e),helpLabel:this.t("action.help")}}messages(e,r,i){let s=this.state(e,r,i);return K(`${s.id}-msg`,s.own,s.found)}invalid(e,r,i){return r.some(s=>s.field===e)||(i.get(e)?.length??0)>0}input(e,r,i,s,o={}){let a=this.state(e,i,s);return it({...a,label:o.label??a.label,required:o.required,type:r,value:String(this.form[e]??""),min:r==="date"?o.min??Ve:void 0,max:r==="date"?o.max??ze:void 0,maxlength:e==="source_ref"?200:void 0,onInput:c=>this.change({[e]:c},e)})}render(){let e=this.t,r=this.problems(),i=this.serverFindings(),s=this.context.category,o=s==="electricity_feed_in",a=P(this.today??be(),-1),c=qs(i.get(null)??[]),u=hr(this.context),d=u&&this.form.consumption_unit==="kWh"?"kWh":this.unit,p=`${this.uid}-form`,h=Us.some(g=>this.invalid(g,r,i));return l`<household-contracts-dialog open wide .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
      <form id=${p} @submit=${this.submit} novalidate>
        ${c.length?l`<ul class="messages" role="alert">${c.map(g=>l`<li>${g.message||g.code}</li>`)}</ul>`:m}
        <p class="hint flush">${e("billing.form.intro")}</p>
        <div class="grid">
          ${this.input("period_end","date",r,i,{required:!0,max:a})}
          ${this.input("total","decimal",r,i,{required:!0,label:e(o?"billing.field.total_feed_in":"billing.field.total")})}
        </div>
        ${this.renderBalance(r,i,o)}
        ${U(s)?l`<div class="grid">
              ${this.input("consumption","decimal",r,i,{label:d?e("billing.field.consumption_in",{unit:d}):e("billing.field.consumption")})}
              ${u?Tt({id:`${this.uid}-unit`,label:e("billing.field.consumption_unit"),own:[],found:[],help:e("billing.help.consumption_unit"),helpVisible:!0,value:this.form.consumption_unit==="kWh"?"kWh":"m3",options:[["m3","m³"],["kWh","kWh"]],onChange:g=>this.change({consumption_unit:g==="kWh"?"kWh":"m3"},"consumption")}):m}
            </div>`:m}
        ${st({id:"details",title:e("billing.group.details"),summary:this.detailsSummary(o),open:this.groups.isOpen("details",h),problem:h,onToggle:g=>{this.groups.set("details",g),this.requestUpdate()},content:l`<div class="grid">
              ${this.input("billed_from","date",r,i,{max:a})}
              ${this.input("billed_to","date",r,i,{max:a})}
              ${this.input("issued","date",r,i)}
              ${this.input("credits","decimal",r,i)}
              ${this.input("advances","decimal",r,i,{label:e(o?"billing.field.advances_feed_in":"billing.field.advances")})}
              ${this.input("new_advance","decimal",r,i)}
              ${this.input("new_advance_from","date",r,i)}
            </div>
            ${this.input("source_ref","text",r,i,{label:e("field.source_ref")})}`})}
        ${this.renderComparison()}
      </form>
      <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
      <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
      <button slot="footer" type="submit" form=${p} class="primary">${this.submitLabel||e("action.apply")}</button>
    </household-contracts-dialog>
    ${this.asking?Xe(e,()=>this.asking=!1,()=>this.cancel()):m}`}renderBalance(e,r,i){let s=this.t,o=this.context.category,a=this.state("balance",e,r),c=`${this.uid}-balance`,u=this.invalid("balance",e,r),d={...a,help:s(i?"billing.help.balance_feed_in":"billing.help.balance")};return l`<fieldset aria-describedby="${this.uid}-balance-help${u?` ${this.uid}-balance-msg`:""}">
      <legend><span class="label-row">${s("billing.field.balance")}${ke(d)}</span></legend>
      <div class="amount-row">
        <div class="field">
          <label for=${c}>${s("billing.field.balance_amount")}</label>
          <input
            id=${c}
            inputmode="decimal"
            aria-invalid=${u?"true":"false"}
            .value=${this.form.balance}
            @input=${p=>this.change({balance:p.target.value},"balance")}
          />
        </div>
        ${Tt({id:`${this.uid}-direction`,label:s("billing.field.direction"),own:[],found:[],invalid:e.some(p=>p.code==="direction_required"),value:this.form.direction,options:[["refund",s(`billing.direction.${rt("refund",o)}`)],["back_payment",s(`billing.direction.${rt("back_payment",o)}`)]],onChange:p=>this.change({direction:p},"balance")})}
      </div>
      <span class="hint" id="${this.uid}-balance-help" hidden>${d.help}</span>
      ${this.messages("balance",e,r)}
    </fieldset>`}detailsSummary(e){let r=this.t,i=o=>r(o==="advances"&&e?"billing.field.advances_feed_in":o==="source_ref"?"field.source_ref":`billing.field.${o}`),s=Us.filter(o=>String(this.form[o]??"").trim()!=="").map(i);return s.length?s.join(" · "):r("summary.none")}renderComparison(){let e=this.t,r=Os({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=!!this.result&&this.resultKey!==this.inputKey,s=Ps(this.result,e,this.locale,this.currency),o=r?e(`billing.status.${r}`):"",a=l`<span class="compare-title">${e("billing.compare.short")}</span>
      <span class="compare-text">${s??o}</span>
      ${s&&o?l`<span class="hint">${o}</span>`:m}`;return this.result?l`<details class="compare-line ${i?"outdated":""}">
      <summary role="status" aria-live="polite">${a}${B(ae)}</summary>
      ${this.error?l`<p class="error-text flush" role="alert">${this.error}</p>`:m}
      <household-contracts-bill-comparison
        class=${i?"outdated":""}
        .view=${this.result}
        .category=${this.context.category}
        .t=${e}
        .locale=${this.locale}
        .currency=${this.currency}
      ></household-contracts-bill-comparison>
    </details>`:l`<div class="compare-line" role="status" aria-live="polite">
        ${a} ${this.error?l`<span class="error-text" role="alert">${this.error}</span>`:m}
      </div>`}},Us=["billed_from","billed_to","issued","credits","advances","new_advance","new_advance_from","source_ref"];function qs(t){let n=new Set;return t.filter(e=>{let r=`${e.code}|${e.message??""}`;return n.has(r)?!1:(n.add(r),!0)})}D("household-contracts-bill-form",yr);var gn=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(r=>r!==n&&r!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var ya=3e4,$a=3e5,bn=class{constructor(n){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenHass=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=n,n.addController(this),this.validator=new Ce({request:e=>(this.validating=!0,this.changed(),Gr(this.host.hass,this.host.serviceId,rr(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??be()}hostConnected(){this.host.hass&&this.subscribe()}hostUpdate(){this.host.hass!==this.seenHass&&this.host.hass&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenHass=this.host.hass}hostDisconnected(){this.validator.cancel();let n=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,n&&Promise.resolve(n()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let n=this.host.serviceId,e=++this.loadSequence;this.loadedId=n,this.validator.cancel(),this.loadError=null,this.changed();try{let[r,i]=await Promise.all([jr(this.host.hass,n),Nt(this.host.hass).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=r,this.balance=Qt(i?.services?.find(s=>s.service_id===n)?.balance),this.original=Vi(r.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new gn(r.revision),this.changed(),!0)}catch(r){return e!==this.loadSequence||(this.loadError=r??new Error("unknown"),this.changed()),!1}}setDraft(n){this.draft=n,this.candidate=null,this.dirty=qi(this.original,n),this.dirty?this.validator.schedule(n):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(n){this.candidate=n,this.validator.schedule(n)}dropCandidate(){let n=this.candidate!==null;this.candidate=null,!(!n||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let n=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),n===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),n===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let n=this.tracker;this.saving=!0,this.changed(),n.startSave();try{let e=await Yr(this.host.hass,this.host.serviceId,rr(this.draft),n.revision);return e.saved?(n.saved(e.revision),{kind:"saved",stale:n.isStale}):(n.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return In(e)==="stale"?(n.rejectedStale(),this.stale=!0,{kind:"stale"}):(n.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let n=await Zr(this.host.hass,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=n,this.subscribeFailures=0):Promise.resolve(n()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let n=Math.min(ya*2**this.subscribeFailures,$a);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.hass&&this.subscribe()},n)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let n=this.host.hass?.connection;!n||n===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),n.addEventListener?.("ready",this.onReady),this.readyConnection=n)}};function Hs(t,n,e){let r=(t.contracts[n]?.bills??[])[e];if(!r)return null;let i=hn(t,n,r);if(i.state!=="ready"||i.contract===null||!i.advance)return null;let{data:s,ref:o}=ce(t,{kind:"advance",contract:i.contract,index:-1},i.advance);return{data:s,ref:o,contract:i.contract}}function Vs(t,n,e){let r=t.contracts[n];return!!(r?.contract_id&&(r.bills??[])[e])}async function zs(t,n,e,r,i){let s=e.contracts[r],o=(s.bills??[])[i];try{let a=mn(await Ut(t,n,s.contract_id,gr(o)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function Ks(t,n){let e=t.t,r=t.draft,i=r.contracts[n.ref.contract??-1];return l`<household-contracts-bill-form
    .hass=${n.hass}
    .serviceId=${n.serviceId}
    .contractId=${i?.contract_id??null}
    .item=${n.item}
    .context=${{category:r.category,gasUnit:n.gasUnit}}
    .findings=${n.findings}
    .t=${e}
    .locale=${t.locale}
    .decimalSign=${n.decimalSign}
    .currency=${t.currency}
    .unit=${on(r.category,n.gasUnit)}
    .today=${t.today}
    .heading=${n.heading}
    .submitLabel=${e("action.apply")}
    @hc-form-input=${n.onInput}
    @hc-form-submit=${n.onSubmit}
    @hc-form-cancel=${n.onClose}
  ></household-contracts-bill-form>`}function Ws(t,n,e,r,i){let s=t.t,o={kind:"bill",contract:n,index:e},a=()=>r.error?l`<p class="error-text" role="alert">${O(r.error,s,pn)}</p>`:r.findings?l`<p class="error-text" role="alert">${s("billing.compare.invalid")}</p>
        <ul>${r.findings.map(c=>l`<li>${c.message||c.code}</li>`)}</ul>`:r.result?l`<household-contracts-bill-comparison
      .view=${r.result}
      .category=${t.draft.category}
      .t=${s}
      .locale=${t.locale}
      .currency=${t.currency}
    ></household-contracts-bill-comparison>`:l`<p class="muted" role="status">${s("billing.status.comparing")}</p>`;return l`<household-contracts-dialog open wide .heading=${s("billing.compare.heading",{bill:t.describe(o)})} .t=${s} @hc-dialog-cancel=${i}>
    ${a()}
    <button slot="footer" class="primary" @click=${i}>${s("billing.action.close")}</button>
  </household-contracts-dialog>`}function ot(t){return se(t.supplier,t.tariff)}function Dt(t){return t.state?t.state:t.completed?"completed":"open"}function M(t,n){return l`<div><dt>${t}</dt><dd>${n}</dd></div>`}function Se(t,n){return t.map((e,r)=>({key:n(e)??"",index:r})).sort((e,r)=>e.key<r.key?-1:e.key>r.key?1:e.index-r.index).map(e=>e.index)}function Y(t,n,e=!1){return[dn(n,t)?"has-findings":"",e?"inactive":""].join(" ").trim()}function te(t,n,e=m){let r=t.t,i=t.describe(n);return l`<td class="actions-cell">
    <div class="actions">
      <button class="small" aria-label="${r("action.edit")}: ${i}" @click=${()=>t.open(n)}>${r("action.edit")}</button>
      ${e}
      <button class="small danger" aria-label="${r("action.delete")}: ${i}" @click=${()=>t.ask({type:"delete",ref:n})}>
        ${r("action.delete")}
      </button>
    </div>
  </td>`}function X(t,n,e,r,i){return l`<div class="section-head">
    <h3 id=${n}>${e}</h3>
    ${r?l`<button class="small" @click=${r}>${i??t.t("action.add")}</button>`:m}
  </div>`}function js(t,n,e,r){let i=t.t,s=t.draft?tn(t.draft,t.today)===e:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
    ${X(t,"bi-h",i("section.billing"))}
    <dl class="terms">
      ${M(i("field.billing_first_end"),n.billing_first_end?v(n.billing_first_end,t.locale):i("billing.from_start"))}
      ${M(i("field.billing_months"),String(n.billing_months??12))}
      ${M(i("billing.last_day"),j(n)?v(j(n),t.locale):i("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${()=>t.open({kind:"contract",index:e},!1,void 0,["billing"])}>${i("action.edit_billing")}</button></div>
    ${s&&t.balance?_a(t,t.balance):m}
    ${xa(t,n,e,r)}
  </div>`}function _a(t,n){let e=t.t,r=t.locale,i=t.currency,s=t.draft?.category??"other",o=rt(br(n.balance),s);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${e("billing.balance.title")}</h4>
      ${n.warning?l`<span class="badge warning">${e(`billing.warning.${n.warning}`)}</span>`:m}
    </div>
    <dl class="terms">
      ${M(e("billing.balance.expected"),`${L(n.balance,i,r)}${o?` (${e(`billing.direction.${o}`)})`:""}`)}
      ${M(e("billing.balance.range"),n.low!==null&&n.high!==null?e("billing.balance.between",{low:L(n.low,i,r),high:L(n.high,i,r)}):e("billing.balance.no_range"))}
      ${M(e("billing.balance.period"),`${v(n.periodStart,r)} – ${v(n.periodEnd,r)}`)}
      ${M(e("billing.balance.advances"),C(n.advances,i,r))}
      ${M(e("billing.balance.threshold"),n.threshold===null?e("billing.balance.warning_off"):C(n.threshold,i,r))}
      ${M(e("billing.balance.drift"),n.drift===null?e("billing.balance.no_drift"):fe(n.drift,r)||"0 %")}
      ${M(e("billing.balance.projection"),`${e(`billing.projection.${n.projection??"unavailable"}`)}${n.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`)}
    </dl>
    <p class="muted fine-print">${e("billing.balance.note")}</p>
  </div>`}function xa(t,n,e,r){let i=t.t,s=t.draft,o=n.bills??[];if(!ws(n)&&o.length===0)return m;let a=Cs(s,e,t.result?.billing_periods??[],t.result?.deadlines??[]),c=t.locale,u=t.currency,d=(h="")=>t.open({kind:"bill",contract:e,index:-1},!0,{period_end:h,total:""}),p=h=>{let g=o[h],f=rt(br(g.balance),s.category);return l`<td class="num">${C(g.total,u,c,6)}</td>
      <td class="num">${g.balance===null||g.balance===void 0||g.balance===""?"–":l`${C(String(g.balance).replace(/^-/,""),u,c,6)}${f?l`<br /><span class="muted">${i(`billing.direction.${f}`)}</span>`:m}`}</td>
      ${wa(t,e,h)}`};return l`<div class="subsection" role="group" aria-labelledby="bills-h">
    <div class="section-head">
      <h4 id="bills-h">${i("billing.bills.title")}</h4>
      <button class="small" @click=${()=>d()}>${i("billing.action.record")}</button>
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
                        <button class="small" aria-label="${i("billing.action.record")}: ${v(h.end,c)}" @click=${()=>d(h.end)}>${i("billing.action.record")}</button>
                      </div></td>`:p(h.bill)}
              </tr>`})}
            ${a.unmatched.map(h=>l`<tr class=${Y({kind:"bill",contract:e,index:h},r)}>
              <td>${i("billing.bills.ending",{date:v(o[h].period_end,c)})} <span class="badge warning">${i("billing.bills.unmatched")}</span></td>
              <td>–</td>
              ${p(h)}
            </tr>`)}
          </tbody></table></div>`}
    ${a.unmatched.length?l`<p class="muted fine-print">${i("billing.bills.unmatched_hint")}</p>`:m}
  </div>`}function wa(t,n,e){let r=t.t,i=t.draft,s=i.contracts[n],o=(s.bills??[])[e],a={kind:"bill",contract:n,index:e},c=t.describe(a),u=hn(i,n,o),d=l`<button
    class="small"
    ?disabled=${!s.contract_id}
    title=${s.contract_id?m:r("billing.status.contract_unsaved")}
    aria-label="${r("billing.action.compare")}: ${c}"
    @click=${()=>t.compare(n,e)}
  >${r("billing.action.compare")}</button>`,p=u.state==="none"?m:l`<button
            class="small"
            ?disabled=${u.state!=="ready"}
            title=${u.state==="no_contract"?r("billing.take.no_contract"):m}
            aria-label="${r("billing.action.take")}: ${c}"
            @click=${()=>t.takeAdvance(n,e)}
          >${r("billing.action.take")}</button>
          ${u.state==="taken"?l`<span class="badge success">${r("billing.take.taken")}</span>`:m}
          ${u.state==="no_contract"?l`<span class="badge">${r("billing.take.no_contract_short")}</span>`:m}`;return te(t,a,l`${d}${p}`)}function Gs(t,n){if(n.kind!=="bill_check"||Dt(n)!=="open"||!t.draft)return m;let e=Ss(t.draft,n),r=ks(n);if(e===null||!r||(t.draft.contracts[e].bills??[]).some(s=>s.period_end===r))return m;let i=t.t;return l`<button
    class="small"
    aria-label="${i("billing.action.record")}: ${v(r,t.locale)}"
    @click=${()=>{t.select(e),t.open({kind:"bill",contract:e,index:-1},!0,{period_end:r,total:""})}}
  >${i("billing.action.record")}</button>`}function Ys(t,n,e,r){let i=t.t,s={kind:"contract",index:e},o=t.locale,a=u=>u?`${u.number} ${i(u.number===1?`unit_one.${u.unit}`:`unit.${u.unit}`)}`:"–",c=n.first_term_end?v(n.first_term_end,o):n.minimum_term?n.minimum_term===1?i("contract.month_one"):i("contract.months",{count:n.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${ot(n)}</h2>
        <span class="muted">${n.contract_key??i("contract.new_key")}</span>
        ${dn(r,s)?l` <span class="badge error">${i("findings.badge")}</span>`:m}
        ${n.outcome?l` <span class="badge">${i(`outcome.${n.outcome}`)}</span>`:m}
      </div>
      <div class="actions">
        <button @click=${()=>t.open(s)}>${i("action.edit_contract")}</button>
        <button @click=${()=>t.followUp(e)}>${i("action.follow_up")}</button>
        <button class="danger" @click=${()=>t.ask({type:"delete",ref:s})}>${i("action.delete_contract")}</button>
      </div>
    </div>
    <dl class="terms">
      ${M(i("field.start"),v(n.start,o))}
      ${M(i("field.end"),n.end?v(n.end,o):i("contract.open_ended"))}
      ${M(i("field.renewal"),i(`option.renewal.${n.renewal}`))}
      ${M(i("contract.term"),c)}
      ${M(i("field.notice_period"),a(n.notice_period))}
      ${n.renewal==="indefinite"?M(i("field.renewal_notice"),a(n.renewal_notice)):m}
      ${n.renewal==="fixed"?M(i("field.renewal_months"),String(n.renewal_months??"–")):m}
      ${M(i("contract.guarantee"),n.guarantee_until?`${n.guarantee_type?i(`option.guarantee_type.${n.guarantee_type}`)+", ":""}${i("common.until_date",{date:v(n.guarantee_until,o)})}`:"–")}
      ${M(i("field.special_preset"),n.special_preset?i(`option.special_preset.${n.special_preset}`):i("option.category_default"))}
      ${n.source_ref?M(i("field.source_ref"),n.source_ref):m}
    </dl>
    ${ka(t,n,e,r)} ${Ca(t,n,e,r)}
    ${Sa(t,n,e,r)} ${Ra(t,n,e,r)}
    ${js(t,n,e,r)}
  </section>`}function ka(t,n,e,r){let i=t.t,s=t.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
    ${X(t,"pp-h",i("section.price_periods"),()=>t.open({kind:"price_period",contract:e,index:-1},!0),i("action.add_price_period"))}
    ${n.price_periods.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr>
            <th>${i("field.valid_from")}</th><th>${i("field.valid_to")}</th><th>${i("field.components")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th>
          </tr></thead>
          <tbody>
            ${Se(n.price_periods,o=>o.valid_from).map(o=>{let a=n.price_periods[o],c={kind:"price_period",contract:e,index:o},u=Bi(n,a.valid_from),d=Je(s,a.valid_from);return l`<tr class=${Y(c,r,u)}>
                <td>${v(a.valid_from,t.locale)} ${u?l`<span class="badge">${i("common.inactive")}</span>`:m}</td>
                <td>${a.valid_to?v(a.valid_to,t.locale):"–"}</td>
                <td><ul class="components">
                  ${a.components.map(p=>{let h=$e(p,d),g=p.kind==="other_fixed"&&p.label?p.label:i(`option.component_kind.${p.kind}`);return l`<li>${g}, ${i(`option.basis.${p.basis}`)}:
                      ${i("price.gross")} ${h.gross===null?"–":q(h.gross,t.locale)} /
                      ${i("price.net")} ${h.net===null?"–":q(Oe(h.net),t.locale)}
                      ${p.taxed===!1?l`<span class="badge">${i("price.untaxed")}</span>`:m}</li>`})}
                </ul></td>
                ${te(t,c,l`<button class="small" aria-label="${i("action.copy")}: ${t.describe(c)}" @click=${()=>t.ask({type:"copy_period",ref:c})}>${i("action.copy")}</button>`)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Ca(t,n,e,r){let i=t.t;return l`<div class="section" role="region" aria-labelledby="no-h">
    ${X(t,"no-h",i("section.notices"),()=>t.open({kind:"notice",contract:e,index:-1},!0),i("action.add_notice"))}
    ${n.notices.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.received")}</th><th>${i("field.effective")}</th><th>${i("field.kind")}</th><th>${i("field.special_cancellation")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${Se(n.notices,s=>s.effective).map(s=>{let o=n.notices[s],a={kind:"notice",contract:e,index:s},c=o.special_cancellation===!0?i("option.yes"):o.special_cancellation===!1?i("option.no"):i("option.default");return l`<tr class=${Y(a,r)}>
                <td>${v(o.received,t.locale)}</td>
                <td>${v(o.effective,t.locale)}</td>
                <td>${i(`option.kind.${o.kind}`)}</td>
                <td>${c}</td>
                ${te(t,a)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Sa(t,n,e,r){let i=t.t,s=t.currency;return l`<div class="section" role="region" aria-labelledby="bo-h">
    ${X(t,"bo-h",i("section.bonuses"),()=>t.open({kind:"bonus",contract:e,index:-1},!0),i("action.add_bonus"))}
    ${n.bonuses.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.label")}</th><th class="num">${i("field.amount")}</th><th>${i("field.expected")}</th><th>${i("field.received")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${Se(n.bonuses,o=>o.expected).map(o=>{let a=n.bonuses[o],c={kind:"bonus",contract:e,index:o};return l`<tr class=${Y(c,r)}>
                <td>${a.label}</td>
                <td class="num">${C(a.amount,s,t.locale,6)}</td>
                <td>${v(a.expected,t.locale)}</td>
                <td>${a.received?v(a.received,t.locale):l`<span class="badge warning">${i("bonus.pending")}</span>`}</td>
                ${te(t,c)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Ra(t,n,e,r){let i=t.t,s=t.currency;return l`<div class="section" role="region" aria-labelledby="ad-h">
    ${X(t,"ad-h",i("section.advances"),()=>t.open({kind:"advance",contract:e,index:-1},!0),i("action.add_advance"))}
    ${n.advances.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.first_instalment")}</th><th class="num">${i("field.amount")}</th><th>${i("field.interval_months")}</th><th><span class="visually-hidden">${i("common.state")}</span></th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${Se(n.advances,o=>o.valid_from).map(o=>{let a=n.advances[o],c={kind:"advance",contract:e,index:o},u=Ni(n,a);return l`<tr class=${Y(c,r,u)}>
                <td>${v(a.valid_from,t.locale)}</td>
                <td class="num">${C(a.amount,s,t.locale,6)}</td>
                <td>${i(`option.interval_months.${a.interval_months??1}`)}</td>
                <td>
                  ${a.in_arrears?l`<span class="badge">${i("advance.in_arrears")}</span>`:m}
                  ${u?l`<span class="badge">${i("common.inactive")}</span>`:m}
                </td>
                ${te(t,c)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Xs(t,n,e,r){if(n)return l`<p class="error-text" role="alert">${O(n,e)}</p>`;if(!t)return l`<p class="muted" role="status">${e("status.checking")}</p>`;let i=t.findings??[],s=t.changes??[],o=t.deadlines??{},a=t.gaps??[],c=(u,d)=>d&&d.length?l`<h3>${u}</h3><ul>${d.map(p=>l`<li>${v(p.date,r)}: ${p.title??e(`deadline_kind.${p.kind}`)}</li>`)}</ul>`:m;return l`
      ${i.length?l`<p class="error-text" role="alert">${e("preview.invalid",{count:i.length})}</p>
            <ul>${i.map(u=>l`<li>${u.message||u.code}</li>`)}</ul>`:m}
      <h3>${e("preview.changes")}</h3>
      ${s.length?l`<ul>${s.map(u=>l`<li>${e(`change.${u.change}`)}: ${e(`kind.${u.type}`)}
              ${u.type==="contract"?u.id:u.contract_key?`(${u.contract_key})`:u.type==="tax_period"||u.type==="conversion_period"?v(u.id,r):""}</li>`)}</ul>`:l`<p class="muted">${e("preview.no_changes")}</p>`}
      ${c(e("preview.deadlines_added"),o.added)}
      ${c(e("preview.deadlines_changed"),o.changed)}
      ${c(e("preview.deadlines_removed"),o.removed)}
      ${a.length?l`<h3>${e("preview.gaps")}</h3><ul>${a.map(u=>l`<li>${e(`gap.${u.kind}`)}: ${v(u.first,r)} – ${u.last?v(u.last,r):e("contract.open_ended")}</li>`)}</ul>`:m}
    `}function Zs(t,n){let e=t.t,r=t.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
    ${X(t,"tax-h",e("section.tax_periods"),()=>t.open({kind:"tax_period",index:-1},!0),e("action.add_tax_period"))}
    ${r.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${e("field.valid_from")}</th><th class="num">${e("field.rate")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
          <tbody>
            ${Se(r,i=>i.valid_from).map(i=>{let s=r[i],o={kind:"tax_period",index:i};return l`<tr class=${Y(o,n)}>
                <td>${v(s.valid_from,t.locale)}</td>
                <td class="num">${q(s.rate,t.locale)} %</td>
                ${te(t,o)}
              </tr>`})}
          </tbody></table></div>`}
  </section>`}function Qs(t,n){let e=t.t,r=t.draft,i=r.conversion_periods??[],s=t.result?.gas_unit;return r.category!=="gas"||s!=="m³"&&i.length===0?m:l`<section class="card section" aria-labelledby="conv-h">
    ${X(t,"conv-h",e("section.conversion_periods"),()=>t.open({kind:"conversion_period",index:-1},!0),e("action.add_conversion_period"))}
    ${i.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${e("field.valid_from")}</th><th class="num">${e("field.calorific_value")}</th><th class="num">${e("field.z_number")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
          <tbody>
            ${Se(i,o=>o.valid_from).map(o=>{let a=i[o],c={kind:"conversion_period",index:o};return l`<tr class=${Y(c,n)}>
                <td>${v(a.valid_from,t.locale)}</td>
                <td class="num">${q(a.calorific_value,t.locale)}</td>
                <td class="num">${q(a.z_number,t.locale)}</td>
                ${te(t,c)}
              </tr>`})}
          </tbody></table></div>`}
  </section>`}function eo(t){let n=t.t,e=t.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
    ${X(t,"dl-h",n("section.deadlines"))}
    <p class="muted">${n("deadlines.read_only")}</p>
    ${t.dirty?l`<p class="muted">${n("deadlines.saved_state")}</p>`:m}
    ${e.length===0?l`<p class="muted">${n("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${n("deadline.date")}</th><th>${n("deadline.kind")}</th><th>${n("deadline.contract")}</th><th>${n("deadline.remind_on")}</th><th>${n("deadline.state")}</th><th><span class="visually-hidden">${n("common.actions")}</span></th></tr></thead>
          <tbody>
            ${e.map(r=>l`<tr class=${r.state&&r.state!=="open"?"inactive":""}>
              <td>${v(r.date,t.locale)} ${r.overdue&&Dt(r)==="open"?l`<span class="badge error">${n("deadline.overdue")}</span>`:m}</td>
              <td>${n(`deadline_kind.${r.kind}`)}${Js(r)?l` <span class="badge warning">${n(`billing.warning.${Js(r)}`)}</span>`:m}</td>
              <td>${r.contract_key??"–"}</td>
              <td>${r.remind_on?v(r.remind_on,t.locale):"–"}</td>
              <td>${n(`deadline_state.${Dt(r)}`)}${r.decision?l`, ${n(`outcome.${r.decision}`)}`:m}</td>
              <td class="actions-cell">${Gs(t,r)}</td>
            </tr>`)}
          </tbody></table></div>`}
  </section>`}function Js(t){let n=t.balance_direction;return t.kind==="advance_check"&&(n==="shortfall"||n==="surplus")?n:null}var no=["term","guarantee","billing","outcome","reminders","source"],Ea=" · ";function $r(t,n){let e=n,r=(e?.number??"").trim();if(!r)return null;let i=e?.unit||"months";return`${r} ${t(r==="1"?`unit_one.${i}`:`unit.${i}`)}`}function to(t,n){return n.trim()==="1"?t("contract.month_one"):t("contract.months",{count:n.trim()})}function ro(t,n,e,r){let i=a=>String(n[a]??"").trim(),s=a=>v(i(a),r),o=[];switch(t){case"term":{i("renewal")&&o.push(e(`option.renewal.${i("renewal")}`)),i("first_term_end")?o.push(e("common.until_date",{date:s("first_term_end")})):i("minimum_term")&&o.push(to(e,i("minimum_term")));let a=$r(e,n.notice_period);a&&o.push(e("summary.notice",{period:a}));break}case"guarantee":{let a=i("guarantee_type")?e(`option.guarantee_type.${i("guarantee_type")}`):"";i("guarantee_until")?o.push([a,e("common.until_date",{date:s("guarantee_until")})].filter(Boolean).join(" ")):o.push(a||e("summary.no_guarantee")),i("special_preset")&&o.push(e(`option.special_preset.${i("special_preset")}`));break}case"billing":i("billing_months")&&o.push(e("summary.billing_every",{period:to(e,i("billing_months"))})),o.push(i("billing_first_end")?e("summary.first_end",{date:s("billing_first_end")}):e("billing.from_start"));break;case"outcome":o.push(i("outcome")?e(`option.outcome.${i("outcome")}`):e("option.not_set"));break;case"reminders":{let a=n.lead_days??{},c=Object.values(a).filter(u=>String(u??"").trim()!=="").length;o.push(c===0?e("summary.default"):e("summary.lead_days",{count:c}));break}case"source":o.push(i("source_ref")||e("summary.none"));break}return o.join(Ea)}function io(t,n=Ie(t)[0]){return{kind:t,basis:n,taxed:!0,label:"",mode:"gross",text:"",edited:!0,open:!0}}function so(t,n,e){let r=n===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:r,text:nr(t,r,n).replace(".",e),edited:!1}}function _r(t){return{...t.original,kind:t.kind,basis:t.basis,taxed:t.taxed,label:t.kind==="other_fixed"&&t.label.trim()?t.label.trim():null}}function At(t,n){let e=_r(t);return t.edited===!1?e:Yi(e,t.mode,t.text,n)}function xr(t,n){let e=At(t,n);if(!e)return null;let r=$e(e,n);return t.mode==="gross"?r.net:r.gross}function vn(t,n,e,r){if(t.mode===n)return t;let i=xr(t,e);return{...t,mode:n,text:i===null?t.text:Oe(i).replace(".",r)}}function oo(t){return t.text.trim()===""?"required":_e(t.text).problem}function ao(t,n){let e=re(t);return e.includes(n)?e:[...e,n]}function lo(t,n){let e=Ie(t);return e.includes(n)?e:[...e,n]}function Ta(t,n,e,r,i){let s=t.kind==="other_fixed"&&t.label.trim()?t.label.trim():e(`option.component_kind.${t.kind}`),o=At(t,n),a="–";if(o){let u=$e(o,n),d=t.mode==="net"||!t.taxed?u.net:u.gross;d!==null&&(a=C(Oe(d),i,r,6))}let c=t.taxed?e(t.mode==="gross"?"price.gross":"price.net"):e("price.untaxed");return[s,e(`option.basis.${t.basis}`),`${a} ${c}`].join(" · ")}function yn(t){let n=t.t;return l`<div class="components-list">
    ${t.rows.map((e,r)=>{let i=t.idOf(r),s=t.messagesOf(r),o=s.amountInvalid||s.own.length>0||s.found.length>0,a=!!e.open||o,c=xr(e,t.rate),u=d=>t.onChange(r,d);return l`<details
        class="component ${o?"has-problem":""}"
        ?open=${a}
        @toggle=${d=>{let p=d.currentTarget.open;p!==a&&u({open:p})}}
      >
        <summary>
          <span class="component-line">${Ta(e,t.rate,n,t.locale,t.currency)}</span>${B(ae)}
        </summary>
        <div class="component-body" role="group" aria-label=${n("price.component_n",{n:r+1})}>
          <div class="component-grid">
            <div class="field">
              <label for="${i}-kind">${n("field.kind")}</label>
              <select
                id="${i}-kind"
                @change=${d=>{let p=d.target.value,h=Ie(p);u({kind:p,basis:h.includes(e.basis)?e.basis:h[0]})}}
              >
                ${ao(t.category,e.kind).map(d=>l`<option value=${d} ?selected=${e.kind===d}>${n(`option.component_kind.${d}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for="${i}-basis">${n("field.basis")}</label>
              <select id="${i}-basis" @change=${d=>u({basis:d.target.value})}>
                ${lo(e.kind,e.basis).map(d=>l`<option value=${d} ?selected=${e.basis===d}>${n(`option.basis.${d}`)}</option>`)}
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
                aria-invalid=${s.amountInvalid?"true":"false"}
                aria-describedby=${s.amountInvalid?`${i}-amount-msg`:`${i}-amount-other`}
                .value=${e.text}
                @input=${d=>u({text:d.target.value,edited:!0})}
              />
            </div>
            ${Tt({id:`${i}-mode`,label:n("field.entry_mode"),own:[],found:[],value:e.taxed?e.mode:"",disabled:!e.taxed,options:[["gross",n("price.gross_short")],["net",n("price.net_short")]],onChange:d=>t.onMode(r,d)})}
          </div>
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?l`${e.mode==="gross"?n("price.net"):n("price.gross")}:
                ${c===null?"–":q(Oe(c),t.locale)}`:n("price.untaxed")}</span
          >
          <details class="more" ?open=${e.kind==="other_fixed"}>
            <summary>${n("group.more")}${B(ae)}</summary>
            <div>
              <label class="check"
                ><input
                  type="checkbox"
                  id="${i}-taxed"
                  .checked=${e.taxed}
                  @change=${d=>u({taxed:d.target.checked})}
                />${n("field.taxed")}</label
              >
              ${e.kind==="other_fixed"?l`<div class="field">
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
          ${K(`${i}-amount-msg`,s.own,s.found)}
        </div>
      </details>`})}
  </div>`}var Da=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),Aa=new Set(["source_ref"]),Ma=0,wr=class extends R{constructor(){super();this.uid=`f${Ma+=1}`;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new me;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel="",this.heading="",this.wide=!1,this.openGroups=[],this.asking=!1}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},wide:{attribute:!1},openGroups:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0},asking:{state:!0}}}static{this.styles=[A,ee,x`
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .lead {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr));
        gap: 8px;
      }
      .grid > .wide-field {
        grid-column: 1 / -1;
      }
      fieldset.components {
        display: grid;
        gap: 8px;
      }
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)){if(this.initialized=!0,this.groups=new me(this.openGroups),this.values=Ji(this.kind,this.item,this.context.decimalSign),this.kind==="price_period"){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(r=>so(r,e,this.context.decimalSign))}this.opened=this.snapshot()}}snapshot(){return JSON.stringify([this.values,this.rows.map(e=>[e.kind,e.basis,e.taxed,e.label,e.mode,e.text])])}get dirty(){return this.initialized&&this.snapshot()!==this.opened}rate(e){return Je(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:r}=Zi(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),s=[];this.rows.forEach((o,a)=>{let c=o.edited===!1?null:oo(o);c&&r.push({field:`components[${a}].amount`,code:c}),s.push(At(o,i)??_r(o))}),e.components=s}return{item:e,problems:r}}changed(){let{item:e,problems:r}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:r},bubbles:!0,composed:!0}));let i=this.dirty;i!==this.reportedDirty&&(this.reportedDirty=i,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:i},bubbles:!0,composed:!0})))}setValue(e,r){this.values={...this.values,[e]:r},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return m;let e=this.t,r=this.submitted?this.build().problems:[],i=`${this.uid}-form`;return l`<household-contracts-dialog open .heading=${this.heading} .t=${e} ?wide=${this.wide} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${i} @submit=${this.submit} novalidate>
          ${this.renderMessages(this.findings.get(null)??[],[])} ${this.renderFields(r)}
        </form>
        <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${i} class="primary">${this.submitLabel||e("action.apply")}</button>
      </household-contracts-dialog>
      ${this.asking?Xe(e,()=>this.asking=!1,()=>this.cancel()):m}`}renderFields(e){let r=this.t,i=rn[this.kind].filter(u=>!u.visible||u.visible(this.values)),s=[],o=[],a=()=>{o.length&&s.push(l`<div class="grid">${o}</div>`),o=[]};for(let u of i.filter(d=>!d.group))u.type==="components"?(a(),s.push(this.renderField(u,e))):o.push(this.renderField(u,e));a();let c=no.filter(u=>i.some(d=>d.group===u)).map(u=>{let d=i.filter(h=>h.group===u),p=d.some(h=>this.hasMessages(h.name,e));return st({id:u,title:r(`group.${u}`),summary:ro(u,this.values,r,this.context.locale),open:this.groups.isOpen(u,p),problem:p,onToggle:h=>{this.groups.set(u,h),this.requestUpdate()},content:l`<div class="grid">${d.map(h=>this.renderField(h,e))}</div>`})});return l`${s}${c}`}hasMessages(e,r){if(r.some(i=>i.field===e))return!0;for(let[i,s]of this.findings)if(s.length&&i!==null&&(i===e||i.startsWith(`${e}.`)||i.startsWith(`${e}[`)))return!0;return!1}messagesFor(e,r){return{server:this.findings.get(e)??[],own:r.filter(i=>i.field===e)}}renderMessages(e,r,i){return e.length===0&&r.length===0?m:l`<ul class="messages" id=${i??m} role="alert">
      ${r.map(s=>l`<li>${this.t(`problem.${s.code}`)}</li>`)}
      ${e.map(s=>l`<li>${s.message||s.code}</li>`)}
    </ul>`}renderField(e,r){let i=this.t,{server:s,own:o}=this.messagesFor(e.name,r),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:o.map(u=>i(`problem.${u.code}`)),found:s,help:Da.has(e.name)?i(`help.${e.name}`):void 0,helpVisible:Aa.has(e.name),helpLabel:i("action.help")},c=this.values[e.name];switch(e.type){case"components":return this.renderComponents(r);case"boolean":return Ns({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:c===!0,onChange:u=>this.setValue(e.name,u)});case"select":case"tristate":return Bs({...a,value:String(c??""),options:this.optionsFor(e),onChange:u=>this.setValue(e.name,u)});case"duration":{let u=c??{number:"",unit:"months"};return fn({...a,number:u.number??"",unit:u.unit,units:Ht.map(d=>[d,i(`unit.${d}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:d=>this.setValue(e.name,{...u,...d})})}case"lead_days":{let u=c??{},d={...a,help:i("help.lead_days")},p=we(d)?"true":"false";return l`<fieldset class="wide-field" aria-describedby=${Ne(d)}>
          <legend><span class="label-row">${d.label}${ke(d)}</span></legend>
          <span class="hint" id="${d.id}-help" hidden>${d.help}</span>
          <div class="lead">
            ${Ke.map(h=>{let g=this.fieldId(`lead_${h}`);return l`<div class="field">
                <label for=${g}>${i(`deadline_kind.${h}`)}</label>
                <input
                  id=${g}
                  type="number"
                  min="0"
                  max=${3650}
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${p}
                  .value=${u[h]??""}
                  @input=${f=>this.setValue(e.name,{...u,[h]:f.target.value})}
                />
              </div>`})}
          </div>
          ${K(`${d.id}-msg`,d.own,d.found)}
        </fieldset>`}default:return it({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(c??""),min:e.type==="date"?Ve:e.type==="integer"?e.min:void 0,max:e.type==="date"?ze:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:u=>this.setValue(e.name,u)})}}optionsFor(e){let r=this.t;if(e.type==="tristate")return[["",r("option.default")],["yes",r("option.yes")],["no",r("option.no")]];if(e.name==="period_id"){let s=this.context.periods??[];return[["",r("option.none")],...s.filter(o=>o.period_id).map(o=>[o.period_id,r("notice.period_option",{from:o.valid_from})])]}let i=(e.options??[]).map(s=>[String(s),r(`option.${e.name}.${s}`)]);if(e.empty){let s=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",r(s)])}return i}setRow(e,r){let i=this.rows.slice();i[e]={...i[e],...r},this.rows=i,Object.keys(r).some(s=>s!=="open")&&this.changed()}switchMode(e,r){this.setRow(e,vn(this.rows[e],r,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,io(re(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((r,i)=>i!==e),this.changed()}rowMessages(e,r){let i=`components[${e}]`,s=this.messagesFor(`${i}.amount`,r),o=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:s.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...o,...s.server],amountInvalid:s.own.length+s.server.length>0}}renderComponents(e){let r=this.t,i=this.rate(this.values),{server:s,own:o}=this.messagesFor("components",e);return l`<fieldset class="components">
      <legend>${r("field.components")}</legend>
      ${i===null?l`<p class="hint">${r("price.no_tax_rate")}</p>`:l`<p class="hint">${r("price.tax_rate",{rate:q(i,this.context.locale)})}</p>`}
      ${yn({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,currency:this.context.currency,t:r,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setRow(a,c),onMode:(a,c)=>this.switchMode(a,c),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${r("action.add_component")}</button>
      </div>
      ${this.renderMessages(s,o)}
    </fieldset>`}};D("household-contracts-item-form",wr);var co=x`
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
`;function uo(t,n){if(!t.current||t.months.length===0)return m;let{t:e,locale:r,currency:i}=n,s=ps(t),o=d=>C(d,i,r),a=d=>zt(d,i,r),c=s.left+s.plotWidth,u=s.top+s.plotHeight;return l`<figure class="chart">
    <figcaption><h3>${e("offer.chart.title")}</h3></figcaption>
    <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
      ${s.ticks.map(d=>N`<line class=${d.value===0?"axis":"grid"} x1=${s.left} x2=${c} y1=${d.y} y2=${d.y}></line>
          <text x=${s.left-6} y=${d.y+4} text-anchor="end">${a(d.value)}</text>`)}
      ${s.bonuses.map(d=>N`<line class="bonus" x1=${d.x} x2=${d.x} y1=${s.top} y2=${u}></line>`)}
      <path class="line" d=${Gt(s.points)}></path>
      ${s.bonuses.map(d=>{let p=s.points[t.months.findIndex(h=>h.month===d.month)];return p?N`<circle class="bonus-dot" cx=${p.x} cy=${p.y} r="3.5"></circle>`:m})}
      ${s.labels.map(d=>N`<text x=${d.x} y=${s.height-6} text-anchor="middle">${d.month}</text>`)}
    </svg>
    <ul class="legend">
      <li>
        <svg viewBox="0 0 18 12" aria-hidden="true"><path class="line" d="M1 6H17"></path></svg>${e("offer.chart.line")}
      </li>
      ${s.bonuses.length?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle class="bonus-dot" cx="9" cy="6" r="3.5"></circle></svg>${e("offer.chart.bonus")}
          </li>`:m}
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
        ${t.months.map(d=>l`<tr>
            <th scope="row">${d.last?e("offer.result.month_ref",{month:d.month,date:v(d.last,r)}):d.month}</th>
            <td>${o(d.current)}</td>
            <td>${o(d.offer)}</td>
            <td>${d.bonuses?o(d.bonuses):"–"}</td>
            <td>${L(d.cumulative,i,r)}</td>
          </tr>`)}
      </tbody>
      </table>
    </div>
  </figure>`}var Ia=["minimum_term","renewal","notice_period","renewal_notice","renewal_months","guarantee_type","guarantee_months"],Fa=0,kr=class extends R{constructor(){super();this.inputKey="";this.uid=`o${Fa+=1}`;this.groups=new me;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=dr("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new Ce({request:e=>(this.requested=e,this.pending=!0,Jr(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=O(e,this.t,rs)},keyOf:e=>e.key})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=dr(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[A,ve,Q,ee,Zt,co,x`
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
      .bonuses {
        display: grid;
        gap: 10px;
      }
      .result-line {
        border: 1px solid var(--divider-color);
        border-radius: var(--hc-field-radius, 4px);
      }
      .result-line > summary {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: var(--hc-touch-min, 40px);
        padding: 8px 12px;
        font-weight: 500;
      }
      .result-line > summary > span {
        flex: 1;
        min-width: 0;
      }
      .result-body {
        display: grid;
        gap: 12px;
        padding: 0 12px 12px;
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
    `]}todayDate(){return this.today??be()}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r])),this.schedule()}schedule(){let{offer:e,consumption:r,problems:i}=an(this.form,this.category),s=JSON.stringify([e,r]);if(this.inputKey=s,i.length>0){this.comparer.cancel(),this.pending=!1;return}if(s===this.comparer.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:s,offer:e,consumption:r})}onResult(e){this.pending=!1,this.error=null;let r=os(e),i=this.requested?.key??"";if(!r.valid){this.findings=ss(r.findings);return}this.findings=new Map,this.result=r,this.resultKey=i}setComponent(e,r){let i=this.form.components.slice();i[e]={...i[e],...r},Object.keys(r).every(s=>s==="open")?this.form={...this.form,components:i}:this.change({components:i},`components[${e}].amount`)}setBonus(e,r,i){let s=this.form.bonuses.slice();s[e]={...s[e],...r},this.change({bonuses:s},`bonuses[${e}].${i}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||P(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let r={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:r,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return an(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}state(e,r,i){return{id:`${this.uid}-${e}`,label:r,own:i.filter(s=>s.field===e).map(s=>this.t(`problem.${s.code}`)),found:this.findings.get(e)??[],helpLabel:this.t("action.help")}}messages(e,r){let i=this.state(e,"",r);return K(`${i.id}-msg`,i.own,i.found)}invalid(e,r){return r.some(i=>i.field===e)||(this.findings.get(e)?.length??0)>0}input(e,r,i,s,o,a={}){let c=a.type==="date"?"date":a.decimal?"decimal":a.numeric?"integer":"text";return it({...this.state(e,r,o),required:a.required,help:a.help,type:c,numberInput:a.type==="number",value:i,min:a.min,max:a.max,maxlength:c==="text"?100:void 0,onInput:s})}durationField(e,r){let i=this.t,s=this.form[e];return fn({...this.state(e,i(`field.${e}`),r),number:s.number,unit:s.unit,units:Ht.map(o=>[o,i(`unit.${o}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:o=>this.change({[e]:o},e)})}renderForm(e){let r=this.t,i=this.form,s=this.todayDate(),o=U(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${u=>u.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(u=>l`<li>${u.message||u.code}</li>`)}</ul>`:m}
      <div class="grid">
        ${this.input("supplier",r("field.supplier"),i.supplier,u=>this.change({supplier:u},"supplier"),e,{required:!0})}
        ${this.input("tariff",r("field.tariff"),i.tariff,u=>this.change({tariff:u},"tariff"),e)}
        ${this.input("start",r("field.start"),i.start,u=>this.change({start:u},"start"),e,{type:"date",min:P(s,1),max:gs(s),help:a?r("offer.help.start",{date:v(a,this.locale)}):r("offer.help.start_unknown")})}
        ${o?this.input("consumption",r("offer.field.consumption",{unit:this.unit??""}),i.consumption,u=>this.change({consumption:u},"consumption"),e,{decimal:!0,help:r(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):m}
      </div>
      ${this.renderComponents(e)}
      ${this.group("terms",r("offer.group.terms"),this.termsSummary(),Ia,e,l`<div class="grid">
        ${this.input("minimum_term",r("offer.field.minimum_term"),i.minimum_term,u=>this.change({minimum_term:u},"minimum_term"),e,{type:"number",min:"0",max:String(xe),numeric:!0,help:r("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${r("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${u=>this.change({renewal:u.target.value},"renewal")}>
            ${qt.map(u=>l`<option value=${u} ?selected=${i.renewal===u}>${r(`option.renewal.${u}`)}</option>`)}
          </select>
          ${this.messages("renewal",e)}
        </div>
        ${this.durationField("notice_period",e)}
        ${i.renewal==="indefinite"?this.durationField("renewal_notice",e):m}
        ${i.renewal==="fixed"?this.input("renewal_months",r("field.renewal_months"),i.renewal_months,u=>this.change({renewal_months:u},"renewal_months"),e,{type:"number",min:"1",numeric:!0}):m}
        <div class="field">
          <label for="${this.uid}-gt">${r("field.guarantee_type")}</label>
          <select id="${this.uid}-gt" @change=${u=>this.change({guarantee_type:u.target.value},"guarantee_type")}>
            <option value="" ?selected=${i.guarantee_type===""}>${r("option.not_set")}</option>
            ${Vt.map(u=>l`<option value=${u} ?selected=${i.guarantee_type===u}>${r(`option.guarantee_type.${u}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",r("offer.field.guarantee_months"),i.guarantee_months,u=>this.change({guarantee_months:u},"guarantee_months"),e,{type:"number",min:"0",max:String(xe),numeric:!0})}
      </div>`)}
      ${this.group("bonuses",r("section.bonuses"),this.bonusesSummary(),["bonuses"],e,this.renderBonuses(e))}
    </form>`}rowMessages(e,r){let i=`components[${e}]`,s=[i,`${i}.label`,`${i}.amount`];return{own:r.filter(o=>s.includes(o.field)).map(o=>this.t(`problem.${o.code}`)),found:s.flatMap(o=>this.findings.get(o)??[]),amountInvalid:this.invalid(`${i}.amount`,r)}}renderComponents(e){let r=this.t,i=this.rateDay(),s=Je(this.taxPeriods,i),o=re(this.category);return l`<fieldset>
      <legend>${r("field.components")} *</legend>
      <span class="hint"
        >${s===null?r("offer.help.no_tax_rate",{date:v(i,this.locale)}):r("offer.help.tax_rate",{date:v(i,this.locale),rate:q(s,this.locale)})}</span
      >
      ${yn({rows:this.form.components,category:this.category,rate:s,locale:this.locale,t:r,idOf:a=>`${this.uid}-c${a}`,messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setComponent(a,c),onMode:(a,c)=>this.setComponent(a,vn(this.form.components[a],c,s,We(this.locale))),onRemove:a=>this.change({components:this.form.components.filter((c,u)=>u!==a)},"components")})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,cr(o[0])]},"components")}>
          ${r("action.add_component")}
        </button>
      </div>
      ${this.messages("components",e)}
    </fieldset>`}renderBonuses(e){let r=this.t,i=this.form.bonuses;return l`<div class="bonuses">
      <span class="hint">${r("offer.help.bonuses")}</span>
      ${i.map((s,o)=>{let a=`bonuses[${o}]`;return l`<div class="row" role="group" aria-label=${r("offer.bonus_n",{n:o+1})}>
          ${this.input(`${a}.label`,r("field.label"),s.label,c=>this.setBonus(o,{label:c},"label"),e,{required:!0})}
          ${this.input(`${a}.amount`,r("field.amount"),s.amount,c=>this.setBonus(o,{amount:c},"amount"),e,{required:!0,decimal:!0})}
          ${this.input(`${a}.after_months`,r("offer.field.after_months"),s.after_months,c=>this.setBonus(o,{after_months:c},"after_months"),e,{type:"number",min:"0",max:String(xe),numeric:!0,required:!0})}
          <div class="field">
            <button type="button" class="small danger" @click=${()=>this.change({bonuses:i.filter((c,u)=>u!==o)},"bonuses")}>
              ${r("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(a,e)}
        </div>`})}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${i.length>=lr}
          @click=${()=>this.change({bonuses:[...i,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${r("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </div>`}group(e,r,i,s,o,a){let c=d=>d!==null&&s.some(p=>d===p||d.startsWith(`${p}[`)||d.startsWith(`${p}.`)),u=o.some(d=>c(d.field))||[...this.findings].some(([d,p])=>p.length>0&&c(d));return st({id:e,title:r,summary:i,open:this.groups.isOpen(e,u),problem:u,onToggle:d=>{this.groups.set(e,d),this.requestUpdate()},content:a})}termsSummary(){let e=this.t,r=this.form,i=[e(`option.renewal.${r.renewal}`)],s=r.minimum_term.trim();i.push(s===""||/^0+$/.test(s)?e("offer.summary.no_minimum_term"):s==="1"?e("contract.month_one"):e("contract.months",{count:s}));let o=$r(e,r.notice_period);o&&i.push(e("summary.notice",{period:o}));let a=r.guarantee_months.trim();return a&&!/^0+$/.test(a)&&i.push(e("offer.summary.guarantee",{period:a==="1"?e("contract.month_one"):e("contract.months",{count:a})})),i.join(" · ")}bonusesSummary(){let e=this.form.bonuses.map(r=>r.label.trim()).filter(Boolean);return this.form.bonuses.length===0?this.t("summary.none"):e.length?e.join(" · "):this.t("offer.summary.bonuses",{count:this.form.bonuses.length})}status(e){let r=bs({pending:this.pending,inputProblems:an(this.form,this.category).problems.length,ownProblems:e.length,findings:this.findings.size,shown:!!this.result,current:this.resultKey===this.inputKey});return r?this.t(`offer.status.${r}`):""}money(e){return C(e,this.result?.currency??this.currency,this.locale)}monthRef(e,r){let i=this.t;return e?e.last?i("offer.result.month_ref",{month:e.month,date:v(e.last,this.locale)}):i("offer.result.month_only",{month:e.month}):i("offer.result.none_within",{count:r})}renderResult(e){let r=this.t,i=this.locale,s=cs(e,this.category),o=ls(e),a=e.current,c=f=>l`<td class="num">${this.money(f)}</td>`,u=(f,$,S,I=!1)=>l`<tr>
        <th scope="row">${I?l`<strong>${r(f)}</strong>`:r(f)}</th>
        ${a?c($):l`<td class="num">–</td>`} ${c(S)}
      </tr>`,d=f=>as(f),p=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],h=e.currency??this.currency,g=this.resultKey!==this.inputKey;return l`<div class="section ${g?"outdated":""}">
      ${s.length?l`<ul class="marks">
            ${s.map(f=>l`<li class=${f.level}>${r(f.key,{count:f.count??0,date:f.date?v(f.date,i):"–"})}</li>`)}
          </ul>`:m}
      <details class="result-line">
        <summary><span>${this.resultLine(e)}</span>${B(ae)}</summary>
        <div class="result-body">
          ${a?l`<dl class="terms">
                ${p.map(([f,$,S])=>{let I=d($);return l`<div>
                    <dt>${r(f,S)}</dt>
                    <dd class="saving ${I}">${L($,h,i)}</dd>
                    <dd class="hint">${I==="none"?"–":r(`offer.result.${I}`)}</dd>
                  </div>`})}
                <div>
                  <dt>${r("offer.result.break_even")}</dt>
                  <dd>${this.monthRef(e.breakEven,e.horizonMonths)}</dd>
                </div>
                <div>
                  <dt>${r("offer.result.advantage_ends")}</dt>
                  <dd>${this.monthRef(e.advantageEnds,e.horizonMonths)}</dd>
                </div>
              </dl>`:m}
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
                    ${r("offer.column.current")}${a?l`<br /><span class="hint">${se(a.supplier,a.tariff)}</span>`:m}
                  </th>
                  <th scope="col" class="num">${r("offer.column.offer")}<br /><span class="hint">${se(this.form.supplier.trim(),this.form.tariff.trim())}</span></th>
                </tr>
              </thead>
              <tbody>
                ${u("offer.row.fixed",a?.fixed??null,e.offer.fixed)}
                ${u("offer.row.consumption_costs",a?.consumptionCosts??null,e.offer.consumptionCosts)}
                ${u("offer.row.total",a?.total??null,e.offer.total,!0)}
                <tr>
                  <th scope="row">${r("offer.row.bonuses")}</th>
                  <td class="num">–</td>
                  <td class="num">${this.money(e.bonusesInTerm)}</td>
                </tr>
                ${u("offer.row.term_costs",o.current,o.offer,!0)}
              </tbody>
            </table>
          </div>
          <p class="flush">
            <strong>${r("offer.basis.label")}:</strong>
            ${r(ds(e,this.category),{count:e.basis.basisDays??0,consumption:oe(e.basis.consumption,e.unit??this.unit,i)})}
          </p>
          ${this.renderSwitch(e)} ${uo(e,{t:this.t,locale:this.locale,currency:e.currency??this.currency})}
          <p class="note">${r("offer.note")}</p>
        </div>
      </details>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||g} @click=${this.take}>${r("offer.action.take")}</button>
        <span class="hint">${r("offer.help.take")}</span>
      </div>
    </div>`}resultLine(e){let r=this.t,i=e.currency??this.currency;return e.current?[`${r("offer.result.saving_per_year")}: ${L(e.savingPerYear,i,this.locale)}`,`${r("offer.result.break_even")}: ${this.monthRef(e.breakEven,e.horizonMonths)}`].join(" · "):`${r("offer.row.total")}: ${this.money(e.offer.total)}`}renderSwitch(e){let r=this.t,i=us(e),s=i.filter(a=>a.date===void 0&&a.count===void 0),o=i.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
      <h3>${r("offer.switch.title")}</h3>
      <dl class="terms">
        ${o.map(a=>l`<div>
            <dt>${r(a.key)}</dt>
            <dd>${a.count!==void 0?r("offer.switch.days",{count:a.count}):v(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${s.map(a=>l`<p class="flush">${r(a.key)}</p>`)}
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
        ${this.error?l`<p class="error-text" role="alert">${this.error}</p>`:m}
        ${this.result?this.renderResult(this.result):l`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};D("household-contracts-offer",kr);var Pa=0,Cr=class extends R{constructor(){super();this.uid=`d${Pa+=1}`;this.reportedDirty=!1;this.heading="",this.question="",this.label="",this.min="",this.value="",this.t=e=>e,this.typed=null,this.invalid=!1,this.asking=!1}static{this.properties={heading:{attribute:!1},question:{attribute:!1},label:{attribute:!1},min:{attribute:!1},value:{attribute:!1},t:{attribute:!1},typed:{state:!0},invalid:{state:!0},asking:{state:!0}}}static{this.styles=[A,ee]}get dirty(){return this.typed!==null&&this.typed!==this.value}onInput(e){this.typed=e.target.value,this.invalid=!1;let r=this.dirty;r!==this.reportedDirty&&(this.reportedDirty=r,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:r},bubbles:!0,composed:!0})))}submit(e){e.preventDefault();let r=this.typed??this.value;if(!r){this.invalid=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus());return}this.dispatchEvent(new CustomEvent("hc-date-submit",{detail:{value:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=`${this.uid}-form`,i=`${this.uid}-date`;return l`<household-contracts-dialog open .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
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
              min=${this.min||Ve}
              max=${ze}
              .value=${this.typed??this.value}
              @input=${this.onInput}
            />
          </div>
        </form>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${r} class="primary">${e("action.continue")}</button>
      </household-contracts-dialog>
      ${this.asking?Xe(e,()=>this.asking=!1,()=>this.cancel()):m}`}};D("household-contracts-date-dialog",Cr);var Sr=class extends R{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=n=>n,this.locale="en"}static{this.styles=[A,Q,x`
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
    `]}render(){let n=this.timeline;if(!n||n.bars.length===0)return l`<p class="muted">${this.t("service.no_contracts")}</p>`;let e=this.t;return l`<div class="scroll" role="group" aria-label=${e("timeline.title")}>
        <div class="track">
          ${n.ticks.map(r=>l`<div class="tick" style="left:${r.left}%">${r.label}</div>`)}
          <div class="axis"></div>
          ${n.gaps.map(r=>l`<div
              class="gap"
              style="left:${r.left}%;width:${r.width}%"
              title=${e("timeline.gap",{first:v(r.first,this.locale),last:v(r.last,this.locale)})}
            ></div>`)}
          ${n.bars.map(r=>{let i=se(r.supplier,r.tariff),s=`${v(r.start,this.locale)} – ${r.openEnded?e("timeline.open_ended"):v(r.end,this.locale)}`;return l`<button
              class="bar ${r.outcome??""} ${r.openEnded?"open":""}"
              style="left:${r.left}%;width:${r.width}%"
              aria-pressed=${this.selected===r.index?"true":"false"}
              title="${i}, ${s}"
              aria-label="${i}, ${s}"
              @click=${()=>this.select(r.index)}
            >
              ${i}
            </button>`})}
          ${n.marks.map(r=>l`<div
              class="mark ${r.kind==="guarantee"?"guarantee":r.state==="open"?"open-deadline":""}"
              style="left:${r.left}%"
              title="${r.kind==="guarantee"?e("timeline.guarantee_end"):e(`deadline_kind.${r.kind}`)}: ${v(r.date,this.locale)}"
            ></div>`)}
          ${n.today!==null?l`<div class="today" style="left:${n.today}%" title=${e("timeline.today")}></div>`:m}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span class="swatch-none">${e("outcome.none")}</span>
        <span class="swatch-keep">${e("outcome.keep")}</span>
        <span class="swatch-switched">${e("outcome.switched")}</span>
        <span class="swatch-cancelled">${e("outcome.cancelled")}</span>
        <span class="swatch-gap">${e("timeline.gap_legend")}</span>
      </div>`}select(n){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:n},bubbles:!0,composed:!0}))}};D("household-contracts-timeline",Sr);var Oa={byItem:new Map,general:[]},La={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},Rr=class extends R{constructor(){super();this.data=new bn(this);this.reported=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.view="sections",this.formDirty=!1}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},view:{state:!0},formDirty:{state:!0}}}static{this.styles=[A,ve,Q,x`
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
    `]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}get unsaved(){return this.data.dirty||this.formDirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let e=this.unsaved;e!==this.reported&&(this.reported=e,this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:e},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.view="sections",this.selected=null,this.dialog=null,this.formDirty=!1,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=er(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?ys(this.validation.findings??[]):Oa}openItem(e,r=!1,i,s=[]){if(!this.draft)return;let o=this.today(),a=i??Le(this.draft,e),c=e;if(r){let u=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;a=i??Xi(e.kind,{day:e.kind==="contract"?o:u?.start??o});let d=e.contract!==void 0?this.draft.contracts[e.contract][Ze[e.kind]]:this.draft[Ze[e.kind]];c={...e,index:d.length}}a&&(this.dialog={type:"item",ref:c,item:a,isNew:r,groups:s})}onFormInput(e){let r=this.dialog;!this.draft||r?.type!=="item"||e.detail.problems.length>0||this.data.check(ce(this.draft,r.ref,e.detail.item).data)}onFormSubmit(e){let r=this.dialog;if(!this.draft||r?.type!=="item")return;let{data:i,ref:s}=ce(this.draft,r.ref,e.detail.item);this.dialog=null,this.formDirty=!1,s.kind==="contract"&&(this.selected=s.index),this.setDraft(i)}onFormDirty(e){this.formDirty=e.detail.dirty}closeDialog(){this.dialog=null,this.formDirty=!1,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let r=Ki(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=r.contracts.length?er(r,this.today()):null),this.setDraft(r)}followUp(e,r){if(!this.draft)return;let{data:i,ref:s}=ji(this.draft,e,r);this.selected=s.index,this.setDraft(i),this.openItem(s)}startFollowUp(e){this.draft&&(Wi(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,r){if(!this.draft||e.contract===void 0)return;let{data:i,ref:s}=Gi(this.draft,e.contract,e.index,r);this.setDraft(i),this.openItem(s)}onOfferTake(e){if(!this.draft)return;let r=e.detail,i=xt(this.draft,r.contractKey);i!==null&&ms(this.draft,r.contractKey)?this.dialog={type:"offer_end",contract:i,take:r}:this.takeOffer(r)}takeOffer(e,r){if(!this.draft)return;let{data:i,ref:s}=fs(this.draft,e.contract,e.contractKey,r);this.view="sections",this.selected=s.index,this.setDraft(i),this.openItem(s)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return l`<div class="page"><div class="banner error" role="alert">${O(this.data.loadError,e,La)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.placed(),i=this.draft,s=this.result,o=this.selected!==null?i.contracts[this.selected]:void 0,a=this.sectionContext(i);return this.view==="offer"?l`<div class="page" @hc-form-dirty=${this.onFormDirty}>
        ${this.renderHead(s)} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${i.category}
          .unit=${on(i.category,s.gas_unit)}
          .meter=${!!s.meter}
          .taxPeriods=${i.tax_periods}
          .today=${s.today}
          .currency=${this.currency()}
          .t=${e}
          .locale=${this.locale}
          @hc-offer-back=${()=>this.view="sections"}
          @hc-offer-take=${this.onOfferTake}
        ></household-contracts-offer>
        ${this.renderDialog(r,a)}
      </div>`:l`<div class="page" @hc-form-dirty=${this.onFormDirty}>
      ${this.renderHead(s)} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${xs(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${c=>this.selected=c.detail.index}
        ></household-contracts-timeline>
      </section>
      ${o&&this.selected!==null?Ys(a,o,this.selected,r):m}
      ${Zs(a,r)} ${Qs(a,r)} ${eo(a)}
      ${this.renderDialog(r,a)}
    </div>`}renderHead(e){let r=this.t,i=ui(e.link?.url),s=this.dirty,o=this.validation?.findings?.length??0,a="";this.data.saving?a=r("status.saving"):s&&this.data.validating?a=r("status.checking"):s&&o>0?a=l`<span class="error-text">${r("status.findings",{count:o})}</span>`:s?a=r("status.unsaved"):this.message&&(a=this.message);let c=e.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1>${c}</h1>
        <div class="actions">
          <span class="badge">${r(`category.${e.category??Ba(this.draft)}`)}</span>
          ${i?l`<a href=${i}>${r("service.manage_link")}</a>`:m}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${a}</span>
        ${this.view==="sections"&&is(e.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${r("offer.action.open")}</button>`:m}
        <button ?disabled=${!s||this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${r("action.discard")}</button>
        <button class="primary" ?disabled=${!s||this.data.saving||this.data.stale} @click=${this.preview}>${r("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,r=[];return this.data.stale&&r.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&r.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${O(this.data.validateError,e)}</div>`),r.length?l`${r}`:m}renderFindings(){let e=this.t,r=this.dirty?this.validation?.findings??[]:[];return r.length===0?m:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:r.length})}</h2>
      <ul>
        ${r.map(i=>{let{ref:s}=cn(i.path??""),o=s?this.describeRef(s):e("findings.service");return l`<li>
            <span>${o}: ${i.message||i.code}</span>
            ${s&&this.draft&&Le(this.draft,s)?l` <button class="small" @click=${()=>this.showRef(s)}>${e("action.show")}</button>`:m}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let r=this.t,i=r(`kind.${e.kind}`),s=this.draft?Le(this.draft,e):void 0;if(!s)return i;switch(e.kind){case"contract":return`${i} ${ot(s)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${r("common.from_date",{date:v(s.valid_from,this.locale)})}`;case"notice":return`${i} ${v(s.effective,this.locale)}`;case"bonus":return`${i} ${s.label}`;case"bill":return`${i} ${v(s.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.currency(),draft:e,result:this.result,balance:this.balance,dirty:this.dirty,open:(r,i,s,o)=>this.openItem(r,i,s,o),ask:r=>this.dialog=r,select:r=>this.selected=r,describe:r=>this.describeRef(r),followUp:r=>this.startFollowUp(r),compare:(r,i)=>{this.compare(r,i)},takeAdvance:(r,i)=>this.takeNewAdvance(r,i)}}takeNewAdvance(e,r){let i=this.draft?Hs(this.draft,e,r):null;i&&(this.selected=i.contract,this.setDraft(i.data),this.openItem(i.ref))}async compare(e,r){if(!this.draft||!Vs(this.draft,e,r))return;this.dialog={type:"compare",contract:e,index:r,result:null};let i=await zs(this.hass,this.serviceId,this.draft,e,r);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===r&&(this.dialog={type:"compare",contract:e,index:r,...i})}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e,r){let i=We(this.locale);return{category:e.category,taxPeriods:e.tax_periods,periods:r.contract!==void 0?e.contracts[r.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i,currency:this.currency()}}renderDialog(e,r){let i=this.dialog,s=this.t;if(!i||!this.draft)return m;switch(i.type){case"item":{let o=$s(e.byItem.get(wt(i.ref))??[]),a=s(i.isNew?`dialog.add.${i.ref.kind}`:`dialog.edit.${i.ref.kind}`);return i.ref.kind==="bill"?Ks(r,{hass:this.hass,serviceId:this.serviceId,gasUnit:this.result?.gas_unit??null,decimalSign:this.formContext(this.draft,i.ref).decimalSign,ref:i.ref,item:i.item,heading:a,findings:o,onInput:c=>this.onFormInput(c),onSubmit:c=>this.onFormSubmit(c),onClose:()=>this.closeDialog()}):l`<household-contracts-item-form
          .kind=${i.ref.kind}
          .item=${i.item}
          .context=${this.formContext(this.draft,i.ref)}
          .findings=${o}
          .t=${s}
          .heading=${a}
          .openGroups=${i.groups??[]}
          .wide=${i.ref.kind==="contract"||i.ref.kind==="price_period"}
          .submitLabel=${s("action.apply")}
          @hc-form-input=${this.onFormInput}
          @hc-form-submit=${this.onFormSubmit}
          @hc-form-cancel=${this.closeDialog}
        ></household-contracts-item-form>`}case"delete":{let o=zi(this.draft,i.ref),a=Object.entries(o).filter(([,c])=>(c??0)>0).map(([c,u])=>s(`delete.with.${c}`,{count:u??0}));return Pe({heading:s("delete.title"),body:l`<p>${s("delete.question",{item:this.describeRef(i.ref)})}</p>
            ${a.length?l`<p>${s("delete.with_it")}</p><ul>${a.map(c=>l`<li>${c}</li>`)}</ul>`:m}
            <p class="muted">${s("dialog.draft_hint")}</p>`,cancel:s("action.cancel"),confirm:s("action.delete"),danger:!0,t:s,onCancel:()=>this.closeDialog(),onConfirm:()=>this.confirmDelete(i.ref)})}case"follow_up":return this.renderDateDialog(s("follow_up.title"),s("follow_up.question",{contract:ot(this.draft.contracts[i.contract])}),s("follow_up.end"),this.draft.contracts[i.contract].start,o=>{this.dialog=null,this.followUp(i.contract,o)});case"copy_period":{let o=Le(this.draft,i.ref);return this.renderDateDialog(s("copy.title"),s("copy.question",{date:v(o?.valid_from,this.locale)}),s("field.valid_from"),o?.valid_from??"",a=>{this.dialog=null,this.copyPeriod(i.ref,a)})}case"offer_end":return this.renderDateDialog(s("offer.end.title"),s("offer.end.question",{contract:ot(this.draft.contracts[i.contract])}),s("follow_up.end"),this.draft.contracts[i.contract].start,o=>{this.dialog=null,this.takeOffer(i.take,o)},hs(i.take.start));case"compare":return Ws(r,i.contract,i.index,i,()=>this.closeDialog());case"preview":return this.renderPreview(i.result,i.error);case"discard":return Pe({heading:s("discard.title"),body:l`<p>${s("discard.question")}</p>`,cancel:s("action.keep_editing"),confirm:s("action.discard"),danger:!0,t:s,onCancel:()=>this.closeDialog(),onConfirm:()=>this.discard()});case"reload":return Pe({heading:s("reload.title"),body:l`<p>${s("reload.question")}</p>`,cancel:s("action.cancel"),confirm:s("action.reload"),t:s,onCancel:()=>this.closeDialog(),onConfirm:()=>{this.load()}})}}renderDateDialog(e,r,i,s,o,a=""){return l`<household-contracts-date-dialog
      .heading=${e}
      .question=${r}
      .label=${i}
      .min=${s}
      .value=${a}
      .t=${this.t}
      @hc-date-submit=${c=>{this.formDirty=!1,o(c.detail.value)}}
      @hc-form-cancel=${this.closeDialog}
    ></household-contracts-date-dialog>`}renderPreview(e,r){let i=this.t,s=!!e?.valid&&!r;return l`<household-contracts-dialog open wide .heading=${i("preview.title")} .t=${i} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${Xs(e,r,i,this.locale)}</div>
      <button slot="footer" @click=${this.closeDialog} ?disabled=${this.data.saving}>${i("action.back")}</button>
      <button slot="footer" class="primary" ?disabled=${!s||this.data.saving||this.data.stale} @click=${this.save}>
        ${this.data.saving?i("status.saving"):i("action.confirm_save")}
      </button>
    </household-contracts-dialog>`}};function Ba(t){return t?.category??"other"}D("household-contracts-service",Rr);var Mt=["contracts","costs"];function po(t){let n=(t??"").split("/").filter(Boolean)[0];if(!n)return null;try{return decodeURIComponent(n)}catch{return null}}var Tr=class extends R{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[A,x`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=Qr(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let r=this.hass.language??Pn(this.hass);ei(this.loadedLanguage,r)&&(this.loadedLanguage=r,this.loadTranslations(r))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let r=await this.hass.loadBackendTranslation?.("config_panel",Z);if(this.loadedLanguage!==e)return;this.localize=r??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=po(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(ci(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),Er(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let r=this.pathOf(this.serviceId);if(e!==r&&this.dirty){this.pendingPath=e;return}Er(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=po(e.slice(this.basePath().length))),Er(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!r)return;let i=r.getAttribute("href");if(!li(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:r.target}))return;e.preventDefault(),e.stopPropagation();let s=new URL(i,window.location.origin);this.pendingPath=s.pathname+s.search+s.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let r=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!r)return;e.preventDefault();let i=(Mt.indexOf(this.tab)+r+Mt.length)%Mt.length;this.tab=Mt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let r=this.t;return l`<div role="tablist" aria-label=${r("panel.title")} @keydown=${this.onTabKey}>
        ${Mt.map(i=>l`<button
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
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=Pn(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} @click=${this.toggleMenu}>${B(Ei)}</button>`:m}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} @click=${()=>this.go(this.basePath())}>${B(Ti)}</button>`:m}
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
      ${this.pendingPath?Pe({heading:e("leave.title"),body:l`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),danger:!0,t:e,onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):m}
    `}};function Er(t,n=!1){n?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}D("household-contracts-panel",Tr);export{Tr as HouseholdContractsPanel,Mt as TABS,Er as navigate,po as serviceOf};
