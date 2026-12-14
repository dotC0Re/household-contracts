/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var St=globalThis,Ct=St.ShadowRoot&&(St.ShadyCSS===void 0||St.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,nn=Symbol(),gr=new WeakMap,Ze=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==nn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(Ct&&t===void 0){let r=e!==void 0&&e.length===1;r&&(t=gr.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&gr.set(e,t))}return t}toString(){return this.cssText}},br=n=>new Ze(typeof n=="string"?n:n+"",void 0,nn),E=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((r,i,s)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[s+1],n[0]);return new Ze(e,n,nn)},vr=(n,t)=>{if(Ct)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let r=document.createElement("style"),i=St.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,n.appendChild(r)}},rn=Ct?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let r of t.cssRules)e+=r.cssText;return br(e)})(n):n;var{is:Bs,defineProperty:Ns,getOwnPropertyDescriptor:Us,getOwnPropertyNames:qs,getOwnPropertySymbols:Hs,getPrototypeOf:Ks}=Object,Et=globalThis,yr=Et.trustedTypes,zs=yr?yr.emptyScript:"",Vs=Et.reactiveElementPolyfillSupport,Qe=(n,t)=>n,sn={toAttribute(n,t){switch(t){case Boolean:n=n?zs:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},_r=(n,t)=>!Bs(n,t),$r={attribute:!0,type:String,converter:sn,reflect:!1,useDefault:!1,hasChanged:_r};Symbol.metadata??=Symbol("metadata"),Et.litPropertyMetadata??=new WeakMap;var te=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$r){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&Ns(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){let{get:i,set:s}=Us(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let a=i?.call(this);s?.call(this,o),this.requestUpdate(t,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$r}static _$Ei(){if(this.hasOwnProperty(Qe("elementProperties")))return;let t=Ks(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Qe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Qe("properties"))){let e=this.properties,r=[...qs(e),...Hs(e)];for(let i of r)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let i of r)e.unshift(rn(i))}else t!==void 0&&e.push(rn(t));return e}static _$Eu(t,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return vr(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){let r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:sn).toAttribute(e,r.type);this._$Em=t,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(t,e){let r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let s=r.getPropertyOptions(i),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:sn;this._$Em=i;let a=o.fromAttribute(e,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,r,i=!1,s){if(t!==void 0){let o=this.constructor;if(i===!1&&(s=this[t]),r??=o.getPropertyOptions(t),!((r.hasChanged??_r)(s,e)||r.useDefault&&r.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:s},o){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),s!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,s]of r){let{wrapped:o}=s,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};te.elementStyles=[],te.shadowRootOptions={mode:"open"},te[Qe("elementProperties")]=new Map,te[Qe("finalized")]=new Map,Vs?.({ReactiveElement:te}),(Et.reactiveElementVersions??=[]).push("2.1.2");var pn=globalThis,xr=n=>n,Rt=pn.trustedTypes,wr=Rt?Rt.createPolicy("lit-html",{createHTML:n=>n}):void 0,Tr="$lit$",le=`lit$${Math.random().toFixed(9).slice(2)}$`,Dr="?"+le,Ws=`<${Dr}>`,_e=document,tt=()=>_e.createComment(""),nt=n=>n===null||typeof n!="object"&&typeof n!="function",mn=Array.isArray,js=n=>mn(n)||typeof n?.[Symbol.iterator]=="function",on=`[ 	
\f\r]`,et=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,kr=/-->/g,Sr=/>/g,ye=RegExp(`>|${on}(?:([^\\s"'>=/]+)(${on}*=${on}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Cr=/'/g,Er=/"/g,Mr=/^(?:script|style|textarea|title)$/i,hn=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),l=hn(1),L=hn(2),na=hn(3),xe=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Rr=new WeakMap,$e=_e.createTreeWalker(_e,129);function Ar(n,t){if(!mn(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return wr!==void 0?wr.createHTML(t):t}var Ys=(n,t)=>{let e=n.length-1,r=[],i,s=t===2?"<svg>":t===3?"<math>":"",o=et;for(let a=0;a<e;a++){let c=n[a],d,u,m=-1,h=0;for(;h<c.length&&(o.lastIndex=h,u=o.exec(c),u!==null);)h=o.lastIndex,o===et?u[1]==="!--"?o=kr:u[1]!==void 0?o=Sr:u[2]!==void 0?(Mr.test(u[2])&&(i=RegExp("</"+u[2],"g")),o=ye):u[3]!==void 0&&(o=ye):o===ye?u[0]===">"?(o=i??et,m=-1):u[1]===void 0?m=-2:(m=o.lastIndex-u[2].length,d=u[1],o=u[3]===void 0?ye:u[3]==='"'?Er:Cr):o===Er||o===Cr?o=ye:o===kr||o===Sr?o=et:(o=ye,i=void 0);let f=o===ye&&n[a+1].startsWith("/>")?" ":"";s+=o===et?c+Ws:m>=0?(r.push(d),c.slice(0,m)+Tr+c.slice(m)+le+f):c+le+(m===-2?a:f)}return[Ar(n,s+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},rt=class n{constructor({strings:t,_$litType$:e},r){let i;this.parts=[];let s=0,o=0,a=t.length-1,c=this.parts,[d,u]=Ys(t,e);if(this.el=n.createElement(d,r),$e.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=$e.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Tr)){let h=u[o++],f=i.getAttribute(m).split(le),g=/([.?@])?(.*)/.exec(h);c.push({type:1,index:s,name:g[2],strings:f,ctor:g[1]==="."?ln:g[1]==="?"?cn:g[1]==="@"?dn:Me}),i.removeAttribute(m)}else m.startsWith(le)&&(c.push({type:6,index:s}),i.removeAttribute(m));if(Mr.test(i.tagName)){let m=i.textContent.split(le),h=m.length-1;if(h>0){i.textContent=Rt?Rt.emptyScript:"";for(let f=0;f<h;f++)i.append(m[f],tt()),$e.nextNode(),c.push({type:2,index:++s});i.append(m[h],tt())}}}else if(i.nodeType===8)if(i.data===Dr)c.push({type:2,index:s});else{let m=-1;for(;(m=i.data.indexOf(le,m+1))!==-1;)c.push({type:7,index:s}),m+=le.length-1}s++}}static createElement(t,e){let r=_e.createElement("template");return r.innerHTML=t,r}};function De(n,t,e=n,r){if(t===xe)return t;let i=r!==void 0?e._$Co?.[r]:e._$Cl,s=nt(t)?void 0:t._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(n),i._$AT(n,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(t=De(n,i._$AS(n,t.values),i,r)),t}var an=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??_e).importNode(e,!0);$e.currentNode=i;let s=$e.nextNode(),o=0,a=0,c=r[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new it(s,s.nextSibling,this,t):c.type===1?d=new c.ctor(s,c.name,c.strings,this,t):c.type===6&&(d=new un(s,this,t)),this._$AV.push(d),c=r[++a]}o!==c?.index&&(s=$e.nextNode(),o++)}return $e.currentNode=_e,i}p(t){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},it=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=De(this,t,e),nt(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==xe&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):js(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&nt(this._$AH)?this._$AA.nextSibling.data=t:this.T(_e.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=rt.createElement(Ar(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new an(i,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(t){let e=Rr.get(t.strings);return e===void 0&&Rr.set(t.strings,e=new rt(t)),e}k(t){mn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let s of t)i===e.length?e.push(r=new n(this.O(tt()),this.O(tt()),this,this.options)):r=e[i],r._$AI(s),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let r=xr(t).nextSibling;xr(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Me=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,s){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(t,e=this,r,i){let s=this.strings,o=!1;if(s===void 0)t=De(this,t,e,0),o=!nt(t)||t!==this._$AH&&t!==xe,o&&(this._$AH=t);else{let a=t,c,d;for(t=s[0],c=0;c<s.length-1;c++)d=De(this,a[r+c],e,c),d===xe&&(d=this._$AH[c]),o||=!nt(d)||d!==this._$AH[c],d===p?t=p:t!==p&&(t+=(d??"")+s[c+1]),this._$AH[c]=d}o&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ln=class extends Me{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},cn=class extends Me{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},dn=class extends Me{constructor(t,e,r,i,s){super(t,e,r,i,s),this.type=5}_$AI(t,e=this){if((t=De(this,t,e,0)??p)===xe)return;let r=this._$AH,i=t===p&&r!==p||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,s=t!==p&&(r===p||i);i&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},un=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){De(this,t)}};var Xs=pn.litHtmlPolyfillSupport;Xs?.(rt,it),(pn.litHtmlVersions??=[]).push("3.3.3");var Ir=(n,t,e)=>{let r=e?.renderBefore??t,i=r._$litPart$;if(i===void 0){let s=e?.renderBefore??null;r._$litPart$=i=new it(t.insertBefore(tt(),s),s,void 0,e??{})}return i._$AI(n),i};var fn=globalThis,R=class extends te{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ir(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return xe}};R._$litElement$=!0,R.finalized=!0,fn.litElementHydrateSupport?.({LitElement:R});var Js=fn.litElementPolyfillSupport;Js?.({LitElement:R});(fn.litElementVersions??=[]).push("4.2.2");var G="household_contracts";function gn(n){let t=n?.code;return typeof t=="string"&&t!==""?t:"unknown_error"}var Gs=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function Tt(n,t){return{codes:Object.fromEntries(t.map(e=>[e,`${n}.${e}`])),other:`${n}.other`}}function O(n,t,e={}){let r=gn(n),i=e.codes?.[r];return i?t(i):Gs.includes(r)?t(`error.${r}`):t(e.other??"error.other",{message:Zs(n)})}function Zs(n){return n?.message??String(n)}function Dt(n){return n.callWS({type:`${G}/overview`})}function Fr(n,t){return n.callWS({type:`${G}/service`,service_id:t})}function st(n){return n.language?{language:n.language}:{}}function Pr(n,t,e){return n.callWS({type:`${G}/validate`,service_id:t,data:e,...st(n)})}function Or(n,t,e,r){return n.callWS({type:`${G}/save`,service_id:t,data:e,revision:r,...st(n)})}function Lr(n,t){return n.callWS({type:`${G}/costs`,year:t,...st(n)})}function Br(n,t,e,r){return n.callWS({type:`${G}/compare_offer`,service_id:t,offer:e,...r===null?{}:{consumption:r},...st(n)})}function Mt(n,t,e,r){return n.callWS({type:`${G}/compare_bill`,service_id:t,contract_id:e,bill:r,...st(n)})}function Nr(n,t){return n.connection.subscribeMessage(t,{type:`${G}/subscribe`})}function M(n,t){customElements.get(n)||customElements.define(n,t)}var Ur="component.household_contracts.config_panel.";function bn(n){return(t,e)=>(n?n(Ur+t,e):"")||t}function vn(n,t){return!!t&&n!==t}function ce(n,t,e){if(e===1){let r=t.lastIndexOf("."),i=`${t.slice(0,r)}_one${t.slice(r)}`,s=n(i,{count:e});if(s!==i)return s}return n(t,{count:e})}var Ae="2000-01-01",Ie="2099-12-31";var At=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],qr=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Hr=new Set(["internet","mobile"]),ot=["indefinite","fixed","none"],at=["days","weeks","months"],lt=["full","restricted","energy_only","fixed_price"],$n=["energy_de","telecom_de","window","none"],_n=["keep","switched","cancelled"],xn=["increase","decrease","terms"],yn=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Kr=["per_day","per_month","per_year"],wn=[1,2,3,6,12],we=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"];function B(n){return qr.has(n)}function de(n){return n==="unit_price"?["per_unit"]:Kr}function Z(n){return B(n)?yn:yn.filter(t=>t!=="unit_price")}function kn(n){return n?.locale?.language||n?.language||"en"}function v(n,t){if(!n)return"–";let e=new Date(`${n}T00:00:00Z`);return Number.isNaN(e.getTime())?n:new Intl.DateTimeFormat(t,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function T(n,t,e,r=2){if(n==null||n==="")return"–";let i=typeof n=="number"?n:Number(n);if(!Number.isFinite(i))return String(n);let s={minimumFractionDigits:Math.min(2,r),maximumFractionDigits:r};t&&(s.style="currency",s.currency=t);try{return new Intl.NumberFormat(e,s).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(i)}}function Fe(n){return new Intl.NumberFormat(n).formatToParts(1.5).find(t=>t.type==="decimal")?.value??"."}function It(n,t,e){return T(n,t,e,0).replace(/[.,]00(?=\D*$)/,"")}function re(n,t){return[n,t].filter(Boolean).join(" ")||"–"}function N(n,t){if(n==null||n==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(n);if(!e)return n;let r=new Intl.NumberFormat(t).formatToParts(1234.5),i=r.find(a=>a.type==="group")?.value??",",s=r.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${o}${e[3]?s+e[3]:""}`}function ct(n,t="short"){let e=new Intl.DateTimeFormat(n,{month:t,timeZone:"UTC"});return Array.from({length:12},(r,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function Pe(n,t){return n===null?"":new Intl.NumberFormat(t,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(n/100)}function j(n,t,e){if(n===null)return"–";let r=T(Math.abs(n),t,e);return Math.abs(n)<.005?r:`${n>0?"+":"−"}${r}`}function ke(n,t,e){if(n===null)return"–";let r=Math.abs(n)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(n);return t?`${i} ${t}`:i}function Vr(n,t){if(!t.dirty||!n||t.target&&t.target!=="_self")return!1;let e;try{e=new URL(n,t.origin)}catch{return!1}return e.origin!==t.origin?!1:zr(e.pathname)!==zr(t.currentPath)}function Wr(n,t,e){return n&&t!==null&&t!==e}function zr(n){return n.length>1&&n.endsWith("/")?n.slice(0,-1):n}var Ft=class{constructor(t){this.saving=!1;this.queued=[];this.stale=!1;this.base=t}get revision(){return this.base}get isStale(){return this.stale}onMessage(t){return this.saving?(this.queued.push(t),this.stale):(t!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(t){let e=this.base;return this.saving=!1,this.base=t,this.queued.some(r=>r!==t&&r!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let t=this.queued;this.queued=[];for(let e of t)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var A=E`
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
`;function S(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)?n:null}function b(n){return typeof n=="number"&&Number.isFinite(n)?n:typeof n=="string"&&n.trim()!==""&&Number.isFinite(Number(n))?Number(n):null}function U(n){return b(n)??0}function _(n){return typeof n=="string"&&n!==""?n:null}function dt(n,t=4){if(!(n>0))return 1;let e=n/t,r=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(s=>s*r>=e)??10)*r}function ut(n){let t="",e=!1;for(let r of n){if(!r){e=!1;continue}t+=`${e?"L":"M"}${r.x} ${r.y}`,e=!0}return t}var jr=["energy_water","telecommunication","insurance","other"],Xr="electricity_feed_in",Mn={contract:0,price:0,meter:0};function Jr(n){return B(n)?"energy_water":Hr.has(n)?"telecommunication":n==="insurance"?"insurance":"other"}function H(n,t,e=1){return n===null&&t===null?null:(n??0)+e*(t??0)}function Qs(n){return{contract:U(n.days_without_contract),price:U(n.days_without_price),meter:U(n.days_without_meter)}}function Gr(n){return n.reduce((t,e)=>({contract:t.contract+e.contract,price:t.price+e.price,meter:t.meter+e.meter}),Mn)}function Zr(n){return n.contract+n.price+n.meter>0}function mt(n,t,e=Mn){if(!n)return null;let r=b(n.fixed),i=b(n.consumption_costs),s=b(n.bonuses),o=b(n.total)??H(r,i),a=b(n.total_after_bonuses)??(o===null?null:o+(t?1:-1)*(s??0));return{fixed:r,consumptionCosts:i,bonuses:s,total:o,totalAfterBonuses:a,consumption:b(n.consumption),complete:typeof n.complete=="boolean"?n.complete:!Zr(e),missing:e}}function Qr(n,t,e,r,i){let s=b(e)??H(n.total,b(t?.total)),o=s===null||n.total===null?0:s-n.total;return{fixed:H(n.fixed,b(t?.fixed)),consumptionCosts:H(n.consumptionCosts,b(t?.consumption_costs)),bonuses:n.bonuses,total:s,totalAfterBonuses:b(r)??H(n.totalAfterBonuses,o),consumption:H(n.consumption,b(t?.consumption)),complete:i,missing:n.missing}}var ht={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Mn};function pt(n,t=[]){if(n.every(r=>r===null))return null;let e=ht;return n.forEach((r,i)=>{let s=r??{...ht,complete:!1},o=t[i]??1;e={fixed:H(e.fixed,s.fixed,o),consumptionCosts:H(e.consumptionCosts,s.consumptionCosts,o),bonuses:H(e.bonuses,s.bonuses),total:H(e.total,s.total,o),totalAfterBonuses:H(e.totalAfterBonuses,s.totalAfterBonuses,o),consumption:H(e.consumption,s.consumption,o),complete:e.complete&&s.complete,missing:Gr([e.missing,s.missing])}}),e}function Sn(n,t=[]){return{expectedBonuses:n.reduce((e,r)=>e+r.expectedBonuses,0),year:pt(n.map(e=>e.year),t)??ht,soFar:pt(n.map(e=>e.soFar),t),previous:pt(n.map(e=>e.previous),t),previousSoFar:pt(n.map(e=>e.previousSoFar),t)}}function Cn(n){return typeof n=="number"?n:Number(String(n).slice(5,7))}function ei(n,t){let e=n.kind==="mixed"||n.kind==="projected"?n.kind:"actual",r=Qs(n),i={...mt(n,t,r)??ht,complete:!Zr(r)},s=typeof n.complete=="boolean"?n.complete:i.complete,o=n.projected??null;return{month:Cn(n.month),kind:e,actual:i,figures:Qr(i,o,n.expected_total,n.expected_total_after_bonuses,s),consumption:H(i.consumption,b(o?.consumption)),projection:o?.projection??null,previous:mt(n.previous,t)}}function eo(n,t){let e=n.income??n.category===Xr,r=(n.months??[]).map(u=>ei(u,e)).sort((u,m)=>u.month-m.month),i=Gr(r.map(u=>u.actual.missing)),s=n.total??null,o=mt(s,e,i)??pt(r.map(u=>u.actual))??ht,a=t?Qr(o,s?.projected,s?.expected_total,s?.expected_total_after_bonuses,o.complete):o,c=t?{...o,complete:r.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(n.bonuses_expected??[]).reduce((u,m)=>u+U(m.amount),0);return{id:n.service_id,name:n.name,category:n.category,group:e?"income":n.group??Jr(n.category),unit:n.unit??null,meter:n.meter??r.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:t?b(s?.bonuses_expected)??d:0,soFar:c,previous:mt(s?.previous,e),previousSoFar:t?mt(s?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:b(n.average_unit_price),incompleteMonths:b(n.incomplete_months)??b(s?.incomplete_months)??r.filter(u=>!u.figures.complete).length,months:r}}function ti(n){let t=!!n.current,e=(n.services??[]).map(h=>eo(h,t)),r=(h,f)=>h.name.localeCompare(f.name),i=(h,f)=>({key:h,rows:f.sort(r),...Sn(f)}),s=h=>{let f=jr.indexOf(h);return f<0?jr.length:f},o=new Map;for(let h of e.filter(f=>!f.income))o.set(h.group,[...o.get(h.group)??[],h]);let a=[...o.entries()].sort(([h],[f])=>s(h)-s(f)).map(([h,f])=>i(h,f)),c=e.filter(h=>h.income),d=c.length?i("income",c):null,u=Sn(a),m=d?Sn([u,d],[1,-1]):u;return{year:n.year,today:n.today,currency:n.currency??void 0,current:t,firstYear:Math.min(b(n.first_year)??n.year,n.year),blocks:a,income:d,costs:u,net:m,services:e,errors:n.errors??[]}}function Le(n,t){return n?t==="after"?n.totalAfterBonuses:n.total:null}function ft(n,t,e){let r=Le(n,e),i=Le(t,e);if(r===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let s=r-i;return{previous:i,delta:s,percent:Math.abs(i)<.005?null:s/Math.abs(i)*100,complete:!!(n?.complete&&t?.complete)}}function ni(n,t){let e=[];for(let r=t;r>=Math.min(n,t);r-=1)e.push(r);return e}function ue(n,t,e=0,r=!1){if(!t||t.complete)return"";let i=[];return r&&i.push(n("costs.missing.projection")),t.missing.contract&&i.push(ce(n,"costs.missing.contract",t.missing.contract)),t.missing.price&&i.push(ce(n,"costs.missing.price",t.missing.price)),t.missing.meter&&i.push(ce(n,"costs.missing.meter",t.missing.meter)),!i.length&&e&&i.push(ce(n,"costs.missing.months",e)),i.length||i.push(n("costs.missing.other")),`${n("costs.incomplete")}: ${i.join(", ")}`}function ri(n,t){let e=t?n.services.filter(i=>i.id===t):n.services,r=[];for(let i=1;i<=12;i+=1){let s=0,o=0,a=0,c=null,d=null,u="actual",m=!0;for(let h of e){let f=h.months.find($=>$.month===i);if(!f)continue;(f.kind==="projected"||f.kind==="mixed"&&u==="actual")&&(u=f.kind),m&&=f.figures.complete,h.income?a+=f.figures.total??0:(s+=f.figures.fixed??0,o+=f.figures.consumptionCosts??0);let g=f.previous?.total;g!=null&&(h.income?d=(d??0)+g:c=(c??0)+g)}e.every(h=>h.income)&&d!==null&&(c=-d),r.push({month:i,fixed:s,consumption:o,income:a,previous:c,kind:u,complete:m})}return r}function ii(n,t=720,e=260){let r=64,i=12,s=24,o=t-r-8,a=e-i-s,c=Math.max(0,...n.map(k=>Math.max(k.fixed+k.consumption,k.previous??0))),d=Math.min(0,...n.map(k=>Math.min(-k.income,k.previous??0))),u=dt(c-d||1),m=Math.max(u,Math.ceil(c/u-1e-9)*u),h=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,f=a/(m-h),g=k=>i+(m-k)*f,$=[];for(let k=Math.ceil(h/u-1e-9)*u;k<=m+u/2;k+=u)$.push({value:q(k)||0,y:q(g(k))});let w=o/12,P=Math.max(4,w*.6),ve=n.map((k,J)=>{let y=q(r+J*w+(w-P)/2),C=g(Math.max(0,k.fixed)),x=g(Math.max(0,k.fixed)+Math.max(0,k.consumption));return{month:k.month,x:y,width:q(P),fixed:{y:q(C),height:q(g(0)-C)},consumption:{y:q(x),height:q(C-x)},income:{y:q(g(0)),height:q(g(-Math.max(0,k.income))-g(0))},hatched:k.kind!=="actual",mixed:k.kind==="mixed"}}),Te=n.map((k,J)=>k.previous===null?null:{x:q(r+J*w+w/2),y:q(g(k.previous))});return{width:t,height:e,left:r,top:i,plotWidth:o,plotHeight:a,zero:q(g(0)),ticks:$,bars:ve,line:Te}}function q(n){return Math.round(n*100)/100}var Yr=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function si(n){return`household-costs-${n}.csv`}function oi(n,t){let e=Fe(t),r=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return to(a).replace(".",e);let c=String(a),d=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},s=[Yr.join(r)],o=[...n.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=a.income??a.category===Xr,d=[...a.months??[]].sort((u,m)=>Cn(u.month)-Cn(m.month));for(let u of d){let m=ei(u,c),h=u.projected??null,f=String(m.month).padStart(2,"0"),g={year:n.year,month:`${n.year}-${f}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??Jr(a.category),kind:m.kind,complete:m.figures.complete?"yes":"no",days:b(u.days),days_without_contract:b(u.days_without_contract),days_without_price:b(u.days_without_price),days_without_meter:b(u.days_without_meter),fixed:m.actual.fixed,consumption_costs:m.actual.consumptionCosts,consumption:m.actual.consumption,unit:a.unit??null,bonuses:m.actual.bonuses,total:m.actual.total,total_after_bonuses:m.actual.totalAfterBonuses,projected_fixed:b(h?.fixed),projected_consumption_costs:b(h?.consumption_costs),projected_consumption:b(h?.consumption),projection:h?.projection??null,expected_total:m.kind==="actual"?null:m.figures.total,expected_total_after_bonuses:m.kind==="actual"?null:m.figures.totalAfterBonuses,previous_total:m.previous?.total??null,previous_total_after_bonuses:m.previous?.totalAfterBonuses??null,currency:n.currency??null};s.push(Yr.map($=>i(g[$])).join(r))}}return`${s.join(`\r
`)}\r
`}function to(n){let t=n.toFixed(6).replace(/\.?0+$/,"");return t==="-0"?"0":t}var ai=E`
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
`;function An(n,t,e,r,i){return t.height<=0?p:L`<rect class=${r} x=${n} y=${t.y} width=${e} height=${t.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function Pt(n,t=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${n} x="0" y="0" width="18" height="12" mask=${t?"url(#hc-hatch)":p}></rect>
  </svg>`}function no(){return L`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function li(n){let{months:t,t:e,locale:r,currency:i}=n,s=ii(t),o=ct(r),a=ct(r,"long"),c=g=>T(g,i,r),d=g=>It(g,i,r),u=t.some(g=>g.previous!==null),m=t.some(g=>g.kind!=="actual"),h=s.left+s.plotWidth,f=s.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:n.title})}</figcaption>
    <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
      <defs>${no()}</defs>
      ${s.ticks.map(g=>L`<line class=${g.value===0?"axis":"grid"} x1=${s.left} x2=${h} y1=${g.y} y2=${g.y}></line>
          <text x=${s.left-6} y=${g.y+4} text-anchor="end">${d(g.value)}</text>`)}
      ${s.bars.map((g,$)=>L`<g>
          ${An(g.x,g.fixed,g.width,"fixed",g.hatched)}
          ${An(g.x,g.consumption,g.width,"consumption",g.hatched)}
          ${An(g.x,g.income,g.width,"income",g.hatched)}
          ${t[$].complete?p:L`<circle class="incomplete" cx=${g.x+g.width/2} cy=${Math.min(g.consumption.y,g.fixed.y,s.zero)-6} r="3"></circle>`}
          <text x=${s.left+$*f+f/2} y=${s.height-6} text-anchor="middle">${o[$]}</text>
        </g>`)}
      ${u?L`<path class="previous" d=${ut(s.line)}></path>
          ${s.line.map(g=>g?L`<circle class="previous-dot" cx=${g.x} cy=${g.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${Pt("fixed")}${e("costs.column.fixed")}</li>
      <li>${Pt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${n.hasIncome?l`<li>${Pt("income")}${e("costs.income")}</li>`:p}
      ${m?l`<li>${Pt("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17" style="stroke:var(--primary-text-color);stroke-width:2;stroke-dasharray:5 3;fill:none"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${t.some(g=>!g.complete)?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="3" style="fill:var(--warning-color, #ffa600)"></circle></svg>${e("costs.incomplete")}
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
        ${t.map((g,$)=>l`<tr>
            <th scope="row">${a[$]}</th>
            <td>${c(g.fixed)}</td>
            <td>${c(g.consumption)}</td>
            ${n.hasIncome?l`<td>${c(g.income)}</td>`:p}
            <td>${c(g.previous)}</td>
            <td>${[e(`costs.kind.${g.kind}`),g.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var ro=/^(\d{4})-(\d{2})-(\d{2})$/;function Be(n){if(typeof n!="string")return!1;let t=ro.exec(n);return t?new Date(Date.UTC(+t[1],+t[2]-1,+t[3])).toISOString().slice(0,10)===n:!1}function In(n){let[t,e,r]=n.split("-").map(Number);return new Date(Date.UTC(t,e-1,r))}function ci(n){return n.toISOString().slice(0,10)}function F(n,t){let e=In(n);return e.setUTCDate(e.getUTCDate()+t),ci(e)}function Se(n,t){let[e,r,i]=n.split("-").map(Number),s=e*12+(r-1)+t,o=Math.floor(s/12),a=s-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return ci(new Date(Date.UTC(o,a,Math.min(i,c))))}function Ot(n,t){return Math.round((In(t).getTime()-In(n).getTime())/864e5)}function pe(n=new Date){let t=n.getFullYear(),e=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${t}-${e}-${r}`}function Fn(...n){let t=null;for(let e of n)e&&(t===null||e>t)&&(t=e);return t}function di(...n){let t=null;for(let e of n)e&&(t===null||e<t)&&(t=e);return t}var ui=["fixed","consumption_costs","bonuses","total"],io=new Set(["unreadable","meter_unreadable","calculation_failed"]);function Pn(n,t,e){return n?t==="fixed"?n.fixed:t==="consumption_costs"?n.consumptionCosts:t==="bonuses"?n.bonuses:Le(n,e):null}var On=class extends R{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.narrow=!1,this.currentYear=Number(pe().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[A,ai,E`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let r=++this.request;this.loading=!0;try{let i=await Lr(this.hass,e);if(r!==this.request)return;this.result=i,this.view=ti(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(s=>s.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(r!==this.request)return;this.error=i??new Error("unknown")}finally{r===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([oi(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),r=URL.createObjectURL(e),i=document.createElement("a");i.href=r,i.download=si(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),0)}money(e){return T(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:p}render(){let e=this.t,r=this.view,i=ni(r?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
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
      ${this.loading?l`<p class="muted" role="status" style="margin:0">${e("common.loading")}</p>`:p}
      ${this.error?l`<div class="card error-text" role="alert">${O(this.error,e)}</div>`:p}
      ${r&&!this.error?this.renderYear(r):p}
    </div>`}renderYear(e){let r=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${r("costs.no_services")}</p>`;let i=e.services.find(s=>s.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p style="margin:0 0 4px">${r("costs.error.heading")}</p>
            <ul style="margin:0">
              ${e.errors.map(s=>{let o=io.has(s.code)?s.code:"other";return l`<li>${r(`costs.error.${o}`,{name:s.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?l`<p class="muted" style="margin:0">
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
        ${li({months:ri(e,i?.id??null),t:r,locale:this.locale,currency:e.currency,title:i?.name??r("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let r=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${r("costs.column.service")}</th>
          ${ui.map(s=>l`<th class="num" scope="col">
              ${r(`costs.column.${s}`)}
              ${s==="total"&&i?l`<span class="sub">${r("costs.so_far")} / ${r("costs.expected_year_end")}</span>`:p}
            </th>`)}
          <th class="num" scope="col">${r("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${r("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(s=>this.renderBlock(e,s,r(`costs.group.${s.key}`),r("costs.subtotal",{name:r(`costs.group.${s.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,r("costs.income"),r("costs.income_total"),!0):p}
      <tfoot>
        ${e.income?this.renderTotalRow(e,r("costs.household_costs"),e.costs,""):p}
        ${e.income?this.renderTotalRow(e,r("costs.income"),e.income,"",!0):p}
        ${this.renderTotalRow(e,e.income?r("costs.household_net"):r("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,r,i,s,o=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${r.rows.map(a=>this.renderServiceRow(e,a))}
      ${r.rows.length>1?this.renderTotalRow(e,s,r,"subtotal",o):p}
    </tbody>`}renderServiceRow(e,r){let i=this.t,s=this.selected===r.id,o=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice;return l`<tr class=${s?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${s?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
          ${r.name}
        </button>
        ${r.meter&&o!==null?l`<span class="sub">
              ${ke(o,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:T(a,e.currency,this.locale,4),unit:r.unit??""})}`:p}
            </span>`:p}
        ${r.incompleteMonths?l`<span class="sub">${ce(i,"costs.months.incomplete",r.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,r,r.incompleteMonths,r.income)}
    </tr>`}renderTotalRow(e,r,i,s,o=!1){return l`<tr class=${s}>
      <th class="name" scope="row">${r}</th>
      ${this.renderFigures(e,i,0,o)}
    </tr>`}renderFigures(e,r,i,s){let o=this.t,a=this.basis,c=ui.map(m=>{let h=m==="total"?this.mark(ue(o,e.current?r.soFar:r.year,i)):p;if(!e.current)return l`<td class="num">${this.money(Pn(r.year,m,a))}${h}</td>`;let f=m==="total"?this.mark(ue(o,r.year,i)):p,g=m==="bonuses"?r.expectedBonuses||null:Pn(r.year,m,a),$=g===null?m==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(m==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(g)})}${f}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(Pn(r.soFar,m,a))}${h}</span>
        ${$}
      </td>`});if(!e.current){let m=ft(r.year,r.previous,a);return l`${c}
        <td class="num">${this.money(m.previous)}${this.mark(ue(o,r.previous))}</td>
        <td class="num">${this.renderDelta(m,s)}</td>`}let d=ft(r.soFar,r.previousSoFar,a),u=ft(r.year,r.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(ue(o,r.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(ue(o,r.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,s)}</span>
        <span class="line sub expected">${this.renderDelta(u,s)}</span>
      </td>`}renderDelta(e,r=!1){let i=this.t;if(e.delta===null)return l`–`;let s=r?-e.delta:e.delta,o=s>.005?"up":s<-.005?"down":"",a=Pe(e.percent,this.locale);return l`<span class=${o}>${j(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?p:this.mark(i("costs.comparison_incomplete"))}`}renderMonths(e,r){let i=this.t,s=ct(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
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
            ${r.months.map(o=>this.renderMonth(r,o,s[o.month-1]))}
          </tbody>
        </table>
      </div>
    </section>`}renderMonth(e,r,i){let s=this.t,o=this.basis,a=r.figures,c=r.kind!=="actual",d=c?"num expected":"num",u=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${i}
        ${c?l`<span class="sub expected">${s(`costs.kind.${r.kind}`)}</span>`:p}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${d}>${ke(r.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(Le(a,o))}${this.mark(ue(s,a,0,u))}</td>
      <td class="num">${this.money(Le(r.previous,o))}${this.mark(ue(s,r.previous))}</td>
      <td class="num">${this.renderDelta(ft(a,r.previous,o),e.income)}</td>
    </tr>`}};M("household-contracts-costs",On);var Ln=class extends R{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[A,E`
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
    </dialog>`}updated(t){if(!t.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(t){t.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};M("household-contracts-dialog",Ln);function Ne(n){return l`<household-contracts-dialog open .heading=${n.heading} @hc-dialog-cancel=${n.onCancel}>
    ${n.body}
    <div class="buttons">
      <button @click=${n.onCancel}>${n.cancel}</button>
      <button class="primary" @click=${n.onConfirm}>${n.confirm}</button>
    </div>
  </household-contracts-dialog>`}function gt(n){let t=S(n),e=t?b(t.balance):null;if(!t||e===null)return null;let r=t.warning==="shortfall"||t.warning==="surplus"?t.warning:null;return{balance:e,low:b(t.balance_low),high:b(t.balance_high),advances:b(t.advances),threshold:b(t.warning_threshold),drift:b(t.consumption_drift),warning:r,projection:_(t.projection),assumedPrices:t.assumed_prices===!0,periodStart:_(t.period_start),periodEnd:_(t.period_end)}}var pi=/^-?\d+(\.\d+)?$/;function K(n){if(!pi.test(n))return null;let t=n.startsWith("-"),e=t?n.slice(1):n,[r,i=""]=e.split("."),s=BigInt(r+i);return{coef:t?-s:s,scale:i.length}}function me(n){let t=n.coef<0n,e=(t?-n.coef:n.coef).toString(),r=n.scale;for(;r>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),r-=1;r>0&&e==="0"&&(r=0),e=e.padStart(r+1,"0");let i=e.slice(0,e.length-r),s=e.slice(e.length-r);return(t&&e.replace(/0/g,"")!==""?"-":"")+(s?`${i}.${s}`:i)}function mi(n){let t=K(n);if(t===null)return 0;let e=me(t),r=e.indexOf(".");return r<0?0:e.length-r-1}function ie(n){return 10n**BigInt(n)}function Bn(n,t,e){let r=n*ie(e),i=t;i<0n&&(r=-r,i=-i);let s=r<0n,o=s?-r:r,a=o/i,d=o%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:s?-a:a,scale:e}}function so(n,t){return n.scale<=t?n:Bn(n.coef,ie(n.scale),t)}function hi(n,t,e=6){let r=K(n),i=K(t);if(r===null||i===null)return null;let s=ie(2+i.scale)+i.coef,o=r.coef*s,a=ie(r.scale+i.scale+2);return me(Bn(o,a,e))}function fi(n,t,e=10){let r=K(n),i=K(t);if(r===null||i===null)return null;let s=ie(2+i.scale)+i.coef;if(s===0n)return null;let o=r.coef*ie(2+i.scale),a=s*ie(r.scale);return me(Bn(o,a,e))}function bt(n){let t=n.trim().replace(/\s+/g,"").replace("−","-");if(t===""||(t.match(/[.,]/g)??[]).length>1)return null;let r=t.replace(",","."),i=r.startsWith(".")?`0${r}`:r.replace(/^-\./,"-0.");if(!pi.test(i))return null;let s=K(i);return s===null?null:me(s)}function gi(n,t){let e=K(n),r=K(t);if(e===null||r===null)return null;let i=Math.max(e.scale,r.scale),s=e.coef*ie(i-e.scale),o=r.coef*ie(i-r.scale);return s===o?0:s<o?-1:1}function Ue(n,t=6){let e=K(n);return e===null?n:me(so(e,t))}var bi=["price_period","notice","bonus","advance","bill"],qe={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function vt(n){return bi.includes(n.kind)?`contract:${n.contract}/${n.kind}:${n.index}`:`${n.kind}:${n.index}`}function I(n){return JSON.parse(JSON.stringify(n))}function Lt(n){return Array.isArray(n)?`[${n.map(Lt).join(",")}]`:n!==null&&typeof n=="object"?`{${Object.entries(n).filter(([,e])=>e!==void 0).sort(([e],[r])=>e<r?-1:e>r?1:0).map(([e,r])=>`${JSON.stringify(e)}:${Lt(r)}`).join(",")}}`:JSON.stringify(n)??"null"}function vi(n,t){return n===null||t===null?!1:Lt(n)!==Lt(t)}function yi(n){return{...n,price_periods:n.price_periods??[],notices:n.notices??[],bonuses:n.bonuses??[],advances:n.advances??[],bills:n.bills??[]}}function $i(n){let t=I(n);return t.tax_periods=t.tax_periods??[],t.conversion_periods=t.conversion_periods??[],t.contracts=(t.contracts??[]).map(yi),t}function Un(n,t){let e=qe[t.kind];if(bi.includes(t.kind)){let r=n.contracts[t.contract??-1];if(!r)throw new RangeError(`no contract ${t.contract}`);return r[e]}return n[e]}function Ce(n,t){try{return Un(n,t)[t.index]}catch{return}}function se(n,t,e){let r=I(n),i=Un(r,t),s=t.kind==="contract"?yi(e):e,o=t.index;return o<0||o>=i.length?(i.push(I(s)),o=i.length-1):i[o]=I(s),{data:r,ref:{...t,index:o}}}function _i(n,t){let e=Ce(n,t);if(!e)return{};if(t.kind==="contract"){let r=e;return{price_periods:r.price_periods.length,notices:r.notices.length,bonuses:r.bonuses.length,advances:r.advances.length,bills:(r.bills??[]).length}}if(t.kind==="price_period"){let r=e,i=n.contracts[t.contract??-1],s=r.period_id?i.notices.filter(o=>o.period_id===r.period_id).length:0;return{components:r.components.length,linked_notices:s}}return{}}function xi(n,t){let e=I(n),r=Un(e,t),[i]=r.splice(t.index,1);if(t.kind==="price_period"&&i){let s=i.period_id;if(s)for(let o of e.contracts[t.contract??-1].notices)o.period_id===s&&(o.period_id=null)}return e}function oo(n){return n.first_term_end?n.first_term_end:n.minimum_term&&n.start?F(Se(n.start,n.minimum_term),-1):null}function z(n){return n.end?n.end:n.renewal==="none"?oo(n):null}function wi(n,t){let e=z(n);return!!(t&&e&&t>e)}function ki(n,t){let e=z(n);return!e||!t.valid_from?!1:(t.in_arrears?Se(t.valid_from,-(t.interval_months??1)):t.valid_from)>e}var ao=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Si(n){return!z(n)}function lo(n,t){let e=t??z(n);if(!e)throw new Error("end_required");let r={supplier:n.supplier,start:F(e,1),renewal:n.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of ao){let s=n[i];s!=null&&(r[i]=I(s))}return r}function Ci(n,t,e){let r=I(n),i=r.contracts[t];if(!i)throw new RangeError(`no contract ${t}`);if(!z(i)){if(!e)throw new Error("end_required");i.end=e}let s=lo(i),o=se(r,{kind:"contract",index:-1},s);return r=o.data,{data:r,ref:o.ref}}function co(n,t){return{valid_from:t,valid_to:null,components:n.components.map(r=>{let{gross:i,includes_tax:s,...o}=I(r);return r.includes_tax&&r.gross!==void 0?{...o,gross:r.gross,includes_tax:!0}:o}),source_ref:null}}function Ei(n,t,e,r){let i=Ce(n,{kind:"price_period",contract:t,index:e});if(!i)throw new RangeError(`no price period ${e}`);return se(n,{kind:"price_period",contract:t,index:-1},co(i,r))}function He(n,t){if(!t)return null;let e=null;for(let r of n)r.valid_from<=t&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e?e.rate:null}function yt(n,t){let e=n.taxed!==!1;if(n.includes_tax&&n.gross!==void 0)return e?{net:t===null?null:fi(n.gross,t),gross:n.gross}:{net:n.gross,gross:n.gross};let r=n.net??null;return r===null?{net:null,gross:null}:e?{net:r,gross:t===null?null:hi(r,t,6)}:{net:r,gross:r}}function qn(n,t,e){let r=yt(n,e);return(t==="gross"?r.gross:r.net)??""}function Ri(n,t,e,r){let i=bt(e);if(i===null)return null;let{net:s,gross:o,includes_tax:a,...c}=n;return bt(qn(n,t,r))===i?I(n):t==="gross"&&n.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function Hn(n){let t=I(n);for(let e of t.contracts)for(let r of e.price_periods)r.components=r.components.map(i=>{let{gross:s,includes_tax:o,net:a,...c}=i;return o&&s!==void 0?{...c,gross:s,includes_tax:!0}:a===void 0?c:{...c,net:a}});return t}function Kn(n){return n.contracts.map((t,e)=>({start:t.start??"",index:e})).sort((t,e)=>t.start<e.start?-1:t.start>e.start?1:t.index-e.index).map(t=>t.index)}function zn(n,t){let e=Kn(n);if(e.length===0)return null;let r=null;for(let i of e)n.contracts[i].start<=t&&(r=i);return r??e[0]}function Ke(n,t){let e=n.trim();return{value:e===""?null:e,problem:t!==void 0&&e.length>t?"text_too_long":null}}function ze(n){let t=n.trim();return t===""?{value:null,problem:null}:{value:t,problem:Be(t)?null:"invalid_value"}}function Ve(n,t=0,e=Number.MAX_SAFE_INTEGER){let r=n.trim();if(r==="")return{value:null,problem:null};if(!/^\d+$/.test(r))return{value:null,problem:"invalid_value"};let i=Number(r);return{value:i,problem:i<t||i>e?"invalid_value":null}}function oe(n,t){return n==null?"":String(n).replace(".",t)}function he(n,t="any"){if(n.trim()==="")return{value:null,problem:null};let e=bt(n.trim());if(e===null)return{value:null,problem:"invalid_value"};if(mi(e)>6)return{value:e,problem:"too_many_decimals"};let r=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return t==="min0"&&r&&!i||t==="positive"&&(r||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Ee={name:"source_ref",type:"text",max:200},Nt={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},Ee],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},Ee],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:ot},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:n=>n.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:n=>n.renewal==="fixed"},{name:"guarantee_type",type:"select",options:lt,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:$n,empty:!0},{name:"special_window",type:"duration",visible:n=>n.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:_n,empty:!0},{name:"lead_days",type:"lead_days"},Ee],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},Ee],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:xn},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},Ee],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},Ee],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:wn},{name:"in_arrears",type:"boolean"},Ee],bill:[]};function Ti(n,t={}){let e=t.day??"";switch(n){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function Di(n,t,e="."){let r={},i=t;for(let s of Nt[n]){let o=i[s.name];switch(s.type){case"boolean":r[s.name]=o===!0;break;case"tristate":r[s.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":r[s.name]=oe(o,e);break;case"duration":{let a=o;r[s.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};r[s.name]=Object.fromEntries(we.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:r[s.name]=o==null?"":String(o)}}return r}function po(n,t){return n.visible?n.visible(t):!0}function Mi(n,t,e){let r=I(t),i=[],s=(o,a)=>(a.problem&&i.push({field:o,code:a.problem}),a.value);for(let o of Nt[n]){if(o.type==="components")continue;if(!po(o,e)){r[o.name]=null;continue}let a=e[o.name];switch(o.type){case"text":r[o.name]=s(o.name,Ke(String(a??""),o.max));break;case"date":r[o.name]=s(o.name,ze(String(a??"")));break;case"integer":r[o.name]=s(o.name,Ve(String(a??""),o.min,o.max));break;case"decimal":r[o.name]=s(o.name,he(String(a??"")));break;case"select":{let c=String(a??""),d=o.options?.find(u=>String(u)===c);r[o.name]=c===""?null:d??c;break}case"boolean":r[o.name]=a===!0;break;case"tristate":r[o.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let c=a??{},d=s(o.name,Ve(String(c.number??"")));if(d===null&&String(c.number??"").trim()===""){r[o.name]=null;break}let u=t[o.name];r[o.name]={...u??{},number:d??0,unit:c.unit||"months"};break}case"lead_days":{let c=a??{},d=t[o.name]??{},u={};for(let[m,h]of Object.entries(d))we.includes(m)||(u[m]=h);for(let m of we){let h=Ve(String(c[m]??""),0,3650);h.problem?i.push({field:o.name,code:h.problem}):h.value!==null&&(u[m]=h.value)}r[o.name]=u;break}}o.required&&(r[o.name]===null||r[o.name]==="")&&(i.some(c=>c.field===o.name)||i.push({field:o.name,code:"required"}))}return{item:r,problems:i}}var Ai="/config/integrations/integration/household_contracts",Wn=class extends R{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[A,E`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Dt(this.hass),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${O(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.result.services??[],i=ho(r);return l`<div class="page">
      <div class="head">
        <p class="muted" style="margin:0">${e("overview.intro")}</p>
        <a class="button" href=${mo(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${r.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${i.map(([s,o])=>l`<section aria-labelledby="cat-${s}">
          <h2 id="cat-${s}" style="margin-bottom:8px">${e(`category.${s}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let r=this.t,i=this.locale,s=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(f=>f!=="period_gap"&&f!=="contract_gap").length,u=e.price,m=u?.unit??null,h=gt(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${f=>this.open(f,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?l`<span class="badge">${r("overview.meter")}</span>`:p}
      </div>
      <div class="badges">
        ${e.readable===!1?l`<span class="badge error">${r("overview.unreadable")}</span>`:o?p:l`<span class="badge warning">${r("overview.no_contract")}</span>`}
        ${c>0?l`<span class="badge error">${r("overview.gaps",{count:c})}</span>`:p}
        ${d>0?l`<span class="badge error">${r("overview.issues",{count:d})}</span>`:p}
        ${e.open_deadlines?l`<span class="badge">${r("overview.open_deadlines",{count:e.open_deadlines})}</span>`:p}
      </div>
      <dl>
        ${o?l`<dt>${r("overview.contract")}</dt>
              <dd>${re(o.supplier,o.tariff)}</dd>
              <dt>${r("overview.runs")}</dt>
              <dd>${v(o.start,i)} – ${o.end?v(o.end,i):r("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${r("overview.next_possible_end")}</dt><dd>${v(o.next_possible_end,i)}</dd>`:p}
              ${o.guarantee_until?l`<dt>${r("contract.guarantee")}</dt><dd>${r("common.until_date",{date:v(o.guarantee_until,i)})}</dd>`:p}`:p}
        ${a?l`<dt>${r("overview.next_deadline")}</dt>
              <dd>${v(a.date,i)}, ${r(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${r("deadline.overdue")}</span>`:p}</dd>`:p}
        ${typeof u?.gross_per_unit=="number"?l`<dt>${r("overview.price_unit")}</dt><dd>${T(u.gross_per_unit,s,i,4)}${m?` / ${m}`:""}</dd>`:p}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${r("overview.price_year")}</dt><dd>${T(u.fixed_per_year,s,i)}</dd>`:p}
        ${h?l`<dt>${r("overview.balance")}</dt>
              <dd>
                ${T(h.balance,s,i)}
                ${h.low!==null&&h.high!==null?l`<br /><span class="muted">${r("billing.balance.between",{low:T(h.low,s,i),high:T(h.high,s,i)})}</span>`:p}
                ${h.warning?l`<br /><span class="badge warning">${r(`billing.warning.${h.warning}`)}</span>`:p}
              </dd>`:p}
      </dl>
    </a>`}open(e,r){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(r.service_id)}`},bubbles:!0,composed:!0})))}};function mo(n){return n?`${Ai}#config_entry=${encodeURIComponent(n)}`:Ai}function ho(n){let t=new Map;for(let r of n){let i=t.get(r.category)??[];i.push(r),t.set(r.category,i)}let e=r=>{let i=At.indexOf(r);return i<0?At.length:i};return[...t.entries()].sort(([r],[i])=>e(r)-e(i)).map(([r,i])=>[r,i.sort((s,o)=>s.name.localeCompare(o.name))])}M("household-contracts-overview",Wn);var fo=["electricity","gas","heat","internet","mobile","insurance","other"],go=36,fe=60,Xn=10,bo=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],Li=Tt("offer.error",bo),vo=["previous_year","average","typed","fixed_only","unavailable"];function Bi(n){return!!(n&&fo.includes(n))}function qt(n,t){return n==="gas"?t||"kWh":n==="electricity"||n==="heat"?"kWh":null}function Jn(n){return{kind:n,basis:n==="base_fee"?"per_month":de(n)[0],taxed:!0,label:"",mode:"gross",text:""}}function Gn(n){return{supplier:"",tariff:"",start:"",components:(Z(n).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(Jn),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function xt(n,t,e,r,i){let s=Ve(n,e,r);return s.problem?(i.push({field:t,code:s.problem}),null):s.value}function jn(n,t,e,r=!1){if(n.trim()==="")return e.push({field:t,code:"required"}),null;let i=he(n,r?"positive":"any");return i.problem&&e.push({field:t,code:i.problem}),i.value}function Ut(n,t,e,r){let i=Ke(n,100);return i.problem&&e.push({field:t,code:i.problem}),r&&i.value===null&&e.push({field:t,code:"required"}),i.value}function Ii(n,t,e){let r=xt(n.number,t,0,1200,e);return r===null?null:{number:r,unit:n.unit||"months"}}function Ht(n,t){let e=[],r={};r.supplier=Ut(n.supplier,"supplier",e,!0);let i=Ut(n.tariff,"tariff",e,!1);i&&(r.tariff=i);let s=ze(n.start);s.problem?e.push({field:"start",code:s.problem}):s.value!==null&&(r.start=s.value),n.components.length===0&&e.push({field:"components",code:"required"});let o=Z(t);r.components=n.components.map((m,h)=>{let f=`components[${h}]`;o.includes(m.kind)||e.push({field:f,code:"invalid_value"});let g={kind:m.kind,basis:m.basis,taxed:m.taxed};if(m.kind==="other_fixed"){let w=Ut(m.label,`${f}.label`,e,!1);w&&(g.label=w)}let $=jn(m.text,`${f}.amount`,e);return $!==null&&(m.mode==="gross"&&m.taxed?(g.gross=$,g.includes_tax=!0):g.net=$),g});let a=xt(n.minimum_term,"minimum_term",0,fe,e);a!==null&&(r.minimum_term=a);let c=Ii(n.notice_period,"notice_period",e);if(c&&(r.notice_period=c),r.renewal=n.renewal||"indefinite",r.renewal==="indefinite"){let m=Ii(n.renewal_notice,"renewal_notice",e);m&&(r.renewal_notice=m)}if(r.renewal==="fixed"){let m=xt(n.renewal_months,"renewal_months",1,1200,e);m!==null&&(r.renewal_months=m)}n.guarantee_type&&(r.guarantee_type=n.guarantee_type);let d=xt(n.guarantee_months,"guarantee_months",0,fe,e);d!==null&&(r.guarantee_months=d),n.bonuses.length>Xn&&e.push({field:"bonuses",code:"invalid_value"}),r.bonuses=n.bonuses.map((m,h)=>{let f=`bonuses[${h}]`,g={label:Ut(m.label,`${f}.label`,e,!0),amount:jn(m.amount,`${f}.amount`,e,!0)},$=xt(m.after_months,`${f}.after_months`,0,fe,e);return $===null&&m.after_months.trim()===""&&e.push({field:`${f}.after_months`,code:"required"}),g.after_months=$,g});let u=null;if(n.consumption.trim()!==""){let m=jn(n.consumption,"consumption",e,!0);m!==null&&Number(m)>0&&(u=Number(m))}return{offer:r,consumption:u,problems:e}}function yo(n){let t=(n??"").split(".").filter(Boolean);t[0]==="offer"&&t.shift();let[e,r]=t;if(!e||e==="offer")return null;let i=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(i){let s=`${i[1]}[${i[2]}]`;return r?i[1]==="components"?["net","gross","includes_tax","amount"].includes(r)?`${s}.amount`:s:`${s}.${r}`:s}return e.replace(/\[\d+\]$/,"")}function Ni(n){let t=new Map;for(let e of n){let r=yo(e.path),i=t.get(r)??[];i.push(e),t.set(r,i)}return t}function Fi(n,t){let e=S(n.first_year)??n;return{fixed:b(e.fixed),consumptionCosts:b(e.consumption_costs),total:b(e.total),termTotal:b(n.term_total)??t,guaranteeUntil:_(n.guarantee_until),daysBeyondGuarantee:U(n.days_beyond_guarantee),daysWithoutPrice:U(n.days_without_price)}}function $o(n){let t=S(n);return t?b(t.average):b(n)}function Pi(n){if(n==null)return null;let t=b(n);if(t!==null)return{month:t,last:null};let e=S(n),r=b(e?.month);return e&&r!==null?{month:r,last:_(e.last)??_(e.date)}:null}function _o(n,t){let e=S(n)??{},r=Array.isArray(e.bonuses)?e.bonuses.reduce((i,s)=>i+(b(S(s)?.amount??s)??0),0):U(e.bonuses);return{month:b(e.month)??t+1,first:_(e.first),last:_(e.last),current:b(S(e.current)?.total??e.current),offer:b(S(e.offer)?.total??e.offer),bonuses:r,cumulative:b(e.cumulative??e.cumulative_saving)}}function Oi(n,t,e){let r=n.filter(s=>s.month<=t);if(r.length<t)return null;let i=0;for(let s of r){let o=e(s);if(o===null)return null;i+=o}return i}function Ui(n){let t=S(n)??{};if(t.valid===!1)return{valid:!1,findings:Array.isArray(t.findings)?t.findings:[]};let e=Array.isArray(t.months)?t.months.map(_o):[],r=Math.max(12,b(t.term_months)??12),i=S(t.basis)??{},s=S(t.current),o=S(t.offer)??{},a=S(t.switch)??{},c=S(a.special_cancellation),d=s?{...Fi(s,Oi(e,r,h=>h.current)),contractKey:_(s.contract_key),supplier:_(s.supplier)??"",tariff:_(s.tariff),assumedPrices:s.assumed_prices===!0,assumedDays:U(s.assumed_days)}:null,u={...Fi(o,Oi(e,r,h=>h.offer)),bonuses:(Array.isArray(o.bonuses)?o.bonuses:[]).map(h=>{let f=S(h)??{};return{label:_(f.label)??"",amount:b(f.amount)??0,expected:_(f.expected)}})},m=S(t.first_year)??{};return{valid:!0,today:_(t.today),currency:_(t.currency)??void 0,unit:_(t.unit),start:_(t.start)??"",firstYear:{first:_(m.first),last:_(m.last)},termMonths:r,horizonMonths:b(t.horizon_months)??Math.max(go,r),basis:{source:_(i.source)??"unavailable",consumption:b(i.consumption),basisDays:$o(i.basis_days),scale:b(i.scale)},current:d,offer:u,savingPerYear:b(t.saving_per_year),bonusesInTerm:U(t.bonuses_in_term),savingOverTerm:b(t.saving_over_term),breakEven:Pi(t.break_even),advantageEnds:Pi(t.advantage_ends),complete:t.complete!==!1,months:e,switchDates:{currentEnd:_(a.current_end),lastCancelDay:_(a.last_cancel_day),earliestStart:_(a.earliest_start),gapDays:U(a.gap_days),overlapDays:U(a.overlap_days),specialCancellation:c?{key:_(c.key)??"",date:_(c.date)}:null,offerFirstEnd:_(a.offer_first_end),offerFirstCancelBy:_(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:S(t.contract)?t.contract:null}}function qi(n){return n===null?"none":n>=.005?"better":n<=-.005?"worse":"even"}function Hi(n){return{current:n.current?.termTotal??null,offer:n.offer.termTotal===null?null:n.offer.termTotal-n.bonusesInTerm}}function Ki(n,t){let e=[],r=B(t);if(n.current||e.push({key:"offer.mark.no_current",level:"info"}),!n.complete){let i=!1;n.current&&n.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:n.current.daysWithoutPrice,level:"warning"}),i=!0),n.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:n.offer.daysWithoutPrice,level:"warning"}),i=!0),r&&(n.basis.source==="fixed_only"||n.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),i=!0),i||e.push({key:"offer.mark.incomplete",level:"warning"})}if(n.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:n.current.assumedDays,level:"info"}),r)for(let[i,s]of[["current",n.current],["offer",n.offer]])!s||s.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${s.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${i}`,count:s.daysBeyondGuarantee,date:s.guaranteeUntil,level:"info"});return e}function zi(n,t){let e=vo.includes(n.basis.source)?n.basis.source:"unavailable";return e==="fixed_only"?B(t)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function Vi(n){let t=n.switchDates,e=[];return n.current?(t.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:t.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),t.currentEnd&&e.push({key:"offer.switch.current_end",date:t.currentEnd})):e.push({key:"offer.switch.no_current"}),t.earliestStart&&e.push({key:"offer.switch.earliest_start",date:t.earliestStart}),e.push({key:"offer.switch.start",date:n.start}),t.gapDays>0&&e.push({key:"offer.switch.gap",count:t.gapDays}),t.overlapDays>0&&e.push({key:"offer.switch.overlap",count:t.overlapDays}),t.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:t.specialCancellation.date}),t.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:t.offerFirstCancelBy}),t.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:t.offerFirstEnd}),!t.offerFirstCancelBy&&!t.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function _t(n){return Math.round(n*10)/10}function Wi(n,t=720,e=240){let r=64,i=12,s=24,o=t-r-12,a=e-i-s,c=n.months,d=c.map(x=>x.cumulative).filter(x=>x!==null),u=Math.max(0,...d),m=Math.min(0,...d),h=dt(u-m||1),f=Math.max(u>0?h:0,Math.ceil(u/h-1e-9)*h),g=Math.min(m<0?-h:0,Math.floor(m/h+1e-9)*h),$=f-g||h,w=a/$,P=x=>i+(f-x)*w,ve=[];for(let x=g;x<=f+h/2;x+=h)ve.push({value:_t(x)||0,y:_t(P(x))});let Te=Math.max(1,c.length),k=o/Te,J=x=>_t(r+x*k+k/2),y=x=>c.findIndex(W=>W.month===x),C=n.breakEven?y(n.breakEven.month):-1;return{width:t,height:e,left:r,top:i,plotWidth:o,plotHeight:a,zero:_t(P(0)),ticks:ve,points:c.map((x,W)=>x.cumulative===null?null:{x:J(W),y:_t(P(x.cumulative))}),bonuses:c.flatMap((x,W)=>x.bonuses>0?[{x:J(W),month:x.month}]:[]),labels:c.flatMap((x,W)=>x.month===1||x.month%6===0?[{x:J(W),month:x.month}]:[]),breakEven:C>=0?{x:J(C),month:c[C].month}:null}}var xo=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function Yn(n){if(Array.isArray(n))return n.map(Yn);let t=S(n);return t?Object.fromEntries(Object.entries(t).filter(([e])=>!xo.includes(e)).map(([e,r])=>[e,Yn(r)])):n}function Kt(n,t){if(!t)return null;let e=n.contracts.findIndex(r=>r.contract_key===t);return e>=0?e:null}function ji(n,t){let e=Kt(n,t);return e!==null&&!n.contracts[e].end}function Yi(n){return F(n,-1)}function Xi(n,t,e,r){let i=n,s=Kt(n,e);return s!==null&&r&&!n.contracts[s].end&&(i=I(n),i.contracts[s].end=r),se(i,{kind:"contract",index:-1},Yn(I(t)))}function Ji(n){return Se(n,fe)}var wo=/^([^[\]]+)((?:\[\d+\])*)$/;function Zn(n){let t=[];for(let e of n.split(".")){if(e==="")continue;let r=wo.exec(e);if(!r){t.push({name:e});continue}let i=[...r[2].matchAll(/\[(\d+)\]/g)].map(s=>Number(s[1]));if(i.length===0)t.push({name:r[1]});else{t.push({name:r[1],index:i[0]});for(let s of i.slice(1))t.push({name:"",index:s})}}return t}var zt=Object.fromEntries(Object.entries(qe).map(([n,t])=>[t,n])),ko=new Set(["net","gross","includes_tax"]);function Gi(n){if(n.length===0)return null;let[t,e]=n;if(t.name==="components"&&t.index!==void 0){if(!e)return`components[${t.index}]`;let r=ko.has(e.name)?"amount":e.name;return`components[${t.index}].${r}`}return t.name}function Vt(n){let t=Zn(n),[e,r]=t;if(!e||e.index===void 0||!(e.name in zt))return{ref:null,field:e?e.name:null};let i=zt[e.name];if(i==="contract"&&r&&r.index!==void 0&&r.name in zt){let s=zt[r.name];if(s!=="contract"&&s!=="tax_period"&&s!=="conversion_period")return{ref:{kind:s,contract:e.index,index:r.index},field:Gi(t.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Gi(t.slice(1))}:{ref:null,field:e.name}}function Zi(n){let t=new Map,e=[];for(let r of n){let{ref:i}=Vt(r.path??"");if(i===null){e.push(r);continue}let s=vt(i),o=t.get(s)??[];o.push(r),t.set(s,o)}return{byItem:t,general:e}}function Qi(n){let t=new Map;for(let e of n){let{field:r}=Vt(e.path??""),i=t.get(r)??[];i.push(e),t.set(r,i)}return t}function Wt(n,t,e=!1){let r=vt(t);if(n.byItem.has(r))return!0;if(!e||t.kind!=="contract")return!1;let i=`contract:${t.index}/`;for(let s of n.byItem.keys())if(s.startsWith(i))return!0;return!1}var So=12;function ts(n,t,e){let r=Kn(n),i=Se(e,So),s=r.map(y=>{let C=n.contracts[y],x=z(C);return{index:y,start:C.start,end:x??Fn(i,C.start)??i,openEnded:!x,supplier:C.supplier??"",tariff:C.tariff??null,outcome:C.outcome??null,guarantee:C.guarantee_until??null}}),o=[];for(let y of s)o.push(y.start,y.end);let a=new Map;n.contracts.forEach((y,C)=>y.contract_key&&a.set(y.contract_key,C));let c=new Map;n.contracts.forEach((y,C)=>y.contract_id&&c.set(y.contract_id,C));let d=t.filter(y=>!!y.date);for(let y of d)o.push(y.date);let u=di(...o)??e,m=Fn(...o,F(u,30))??F(e,30),h=Math.max(1,Ot(u,m)+1),f=y=>es(Ot(u,y)/h*100),g=(y,C)=>es((Ot(y,C)+1)/h*100,.4),$=s.map(y=>({index:y.index,start:y.start,end:y.end,openEnded:y.openEnded,left:f(y.start),width:g(y.start,y.end),supplier:y.supplier,tariff:y.tariff,outcome:y.outcome})),w=[];for(let y=1;y<s.length;y+=1){let C=s[y-1];if(C.openEnded)continue;let x=F(C.end,1),W=F(s[y].start,-1);x<=W&&w.push({first:x,last:W,left:f(x),width:g(x,W)})}let P=[];for(let y of s)y.guarantee&&P.push({kind:"guarantee",date:y.guarantee,left:f(y.guarantee),contract:y.index});for(let y of d){let C=(y.contract_id&&c.get(y.contract_id))??(y.contract_key&&a.get(y.contract_key))??null;P.push({kind:y.kind,date:y.date,left:f(y.date),contract:typeof C=="number"?C:null,key:y.key,state:y.state})}let ve=[],Te=Number(u.slice(0,4))+1,k=Number(m.slice(0,4)),J=Math.max(1,Math.ceil((k-Te+1)/12));for(let y=Te;y<=k;y+=J)ve.push({label:String(y),left:f(`${y}-01-01`)});return{from:u,to:m,bars:$,gaps:w,marks:P,ticks:ve,today:e>=u&&e<=m?f(e):null}}function es(n,t=0){return Math.min(100,Math.max(t,Math.round(n*100)/100))}function Co(n,t){if(!n.start||n.start>t)return!1;let e=z(n);return!e||t<=e}function er(n,t){let e=null;return n.contracts.forEach((r,i)=>{Co(r,t)&&(e===null||r.start>n.contracts[e].start)&&(e=i)}),e}function ns(n){return(n.advances??[]).length>0||!!n.billing_first_end}var rs=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],Yt=Tt("billing.error",rs);function Eo(n,t){return`${n}.bill_check.${t.replace(/-/g,"")}`}function is(n){let t=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(n.key??"");return t?`${t[1]}-${t[2]}-${t[3]}`:Be(n.effective)?n.effective:null}function ss(n,t,e,r){let i=n.contracts[t];if(!i)return{periods:[],unmatched:[]};let s=i.bills??[],o=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(o.map(u=>u.end)),c=o.map(u=>{let m=i.contract_key?Eo(i.contract_key,u.end):null,h=m?r.find(g=>g.key===m):void 0,f=s.findIndex(g=>g.period_end===u.end);return{start:u.start,end:u.end,check:h?h.state??(h.completed?"completed":"open"):null,bill:f<0?null:f}}),d=s.map((u,m)=>({bill:u,i:m})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,m)=>u.bill.period_end<m.bill.period_end?1:u.bill.period_end>m.bill.period_end?-1:u.i-m.i).map(({i:u})=>u);return{periods:c,unmatched:d}}function os(n,t){let e=n.contracts.findIndex(r=>t.contract_id&&r.contract_id===t.contract_id||t.contract_key&&r.contract_key===t.contract_key);return e<0?null:e}var Ro=["period_end","billed_from","billed_to","issued","new_advance_from"],as=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function tr(n){return n.category==="gas"&&n.gasUnit==="m³"}function nr(n,t="."){let e=n.balance===null||n.balance===void 0?"":String(n.balance),r=e.startsWith("-");return{period_end:n.period_end??"",billed_from:n.billed_from??"",billed_to:n.billed_to??"",issued:n.issued??"",consumption:oe(n.consumption,t),consumption_unit:n.consumption_unit==="kWh"?"kWh":"m3",total:oe(n.total,t),credits:oe(n.credits,t),advances:oe(n.advances,t),balance:oe(r?e.slice(1):e,t),direction:e===""?"":r?"back_payment":"refund",new_advance:oe(n.new_advance,t),new_advance_from:n.new_advance_from??"",source_ref:n.source_ref??""}}function ae(n,t,e,r){if(r==null&&!(e in t)){delete n[e];return}n[e]=r??null}function ls(n,t,e){let r=n,i=I(n),s=[],o=($,w)=>{s.some(P=>P.field===$)||s.push({field:$,code:w})},a=($,w)=>(w.problem&&o($,w.problem),w.value);for(let $ of Ro){let w=a($,ze(t[$]));$==="period_end"?i[$]=w??"":ae(i,r,$,w)}t.period_end.trim()===""&&o("period_end","required");let c=($,w,P)=>a($,he(w,P)),u=B(e.category)?c("consumption",t.consumption,"min0"):null;ae(i,r,"consumption",je(r.consumption,u)),tr(e)&&u!==null?ae(i,r,"consumption_unit",t.consumption_unit==="kWh"?"kWh":r.consumption_unit?"m3":null):ae(i,r,"consumption_unit",null);let m=c("total",t.total,"min0");i.total=je(r.total,m)??"",t.total.trim()===""&&o("total","required"),ae(i,r,"credits",je(r.credits,c("credits",t.credits,"min0"))),ae(i,r,"advances",je(r.advances,c("advances",t.advances,"min0")));let h=c("balance",t.balance,"min0");h!==null&&t.direction===""&&o("balance","direction_required");let f=h!==null&&/^0*(\.0*)?$/.test(h),g=h===null?null:t.direction==="back_payment"&&!f?`-${h}`:h;return ae(i,r,"balance",je(r.balance,g)),ae(i,r,"new_advance",je(r.new_advance,c("new_advance",t.new_advance,"positive"))),ae(i,r,"source_ref",a("source_ref",Ke(t.source_ref,200))),{bill:i,problems:s}}function je(n,t){return t===null||typeof n!="string"&&typeof n!="number"?t:gi(String(n),t)===0?String(n):t}function cs(n){return n===null?null:n==="consumption_unit"?"consumption":as.includes(n)&&n!=="bill_id"?n:null}function ds(n){let t=new Map;for(let e of n){let r=Zn(e.path??""),i=r[0]?.name==="bill"?r.slice(1):r,s=cs(i[0]?.name??null),o=t.get(s)??[];o.push(e),t.set(s,o)}return t}function us(n){let t=new Map;for(let[e,r]of n){let i=cs(e);t.set(i,[...t.get(i)??[],...r])}return t}function rr(n){let t={},e=n;for(let r of as){let i=e[r];i!=null&&i!==""&&(t[r]=i)}return t}function ps(n,t,e,r){let i=rr(n),s=JSON.stringify(i),o=!!e&&t.length===0&&s!==r;return{key:s,request:o?i:null}}function jt(n){let t=S(n);if(!t)return null;let e=b(t.amount);return e===null?null:{amount:e,percent:b(t.percent)}}function Xt(n){let t=S(n)??{};if(t.valid===!1)return{valid:!1,findings:Array.isArray(t.findings)?t.findings:[]};let e=S(t.period),r=S(t.range),i=S(t.own)??{},s=S(t.bill)??{},o=S(t.deviation)??{},a=_(s.consumption_unit);return{valid:!0,today:_(t.today),currency:_(t.currency)??void 0,unit:_(t.unit),period:e?{start:_(e.start),end:_(e.end),matched:e.matched!==!1}:null,range:r&&(_(r.first)||_(r.last))?{first:_(r.first),last:_(r.last),billedDates:r.billed_dates===!0}:null,own:{consumption:b(i.consumption),consumptionKwh:b(i.consumption_kwh),costs:b(i.costs),costsAtBilled:b(i.costs_at_billed_consumption),scale:b(i.scale),scaleRefused:i.scale_refused===!0,advances:b(i.advances),instalments:b(i.instalments),credits:b(i.credits),balance:b(i.balance),balanceAtBilled:b(i.balance_at_billed_consumption),days:b(i.days),daysWithoutPrice:b(i.days_without_price)??0,daysWithoutMeter:b(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:b(s.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:b(s.consumption_in_unit),total:b(s.total),credits:b(s.credits),advances:b(s.advances),balance:b(s.balance),balanceDerived:s.balance_derived===!0},deviation:{consumption:jt(o.consumption),total:jt(o.total),advances:jt(o.advances),balance:jt(o.balance),consumptionEffect:b(o.consumption_effect),priceEffect:b(o.price_effect)}}}function ms(n,t){let e=[];return(B(t)||n.bill.consumption!==null||n.own.consumption!==null)&&e.push({key:"consumption",bill:n.bill.consumptionInUnit??(n.bill.consumptionUnit?null:n.bill.consumption),own:n.own.consumption,deviation:n.deviation.consumption,quantity:!0}),e.push({key:"total",bill:n.bill.total,own:n.own.costs,deviation:n.deviation.total,quantity:!1}),n.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:n.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:n.bill.credits,own:n.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:n.bill.advances,own:n.own.advances,deviation:n.deviation.advances,quantity:!1}),e.push({key:"balance",bill:n.bill.balance,own:n.own.balanceAtBilled??n.own.balance,deviation:n.deviation.balance,quantity:!1}),e}function hs(n){let t=[];return(n.period===null||!n.period.matched)&&t.push({key:"unmatched"}),n.range===null&&t.push({key:"no_range"}),n.own.daysWithoutPrice>0&&t.push({key:n.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:n.own.daysWithoutPrice}}),n.own.daysWithoutMeter>0&&t.push({key:n.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:n.own.daysWithoutMeter}}),!n.own.complete&&n.own.daysWithoutPrice===0&&n.own.daysWithoutMeter===0&&n.range!==null&&t.push({key:"incomplete"}),n.bill.balanceDerived&&t.push({key:"balance_derived"}),n.own.scaleRefused&&t.push({key:"scale_refused"}),t}function To(n,t){let e=n==null?null:K(String(n)),r=t==null?null:K(String(t));return e!==null&&r!==null&&me(e)===me(r)}function Do(n,t){let e=null;for(let r of n.advances??[])r.valid_from&&r.valid_from<=t&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function Mo(n,t){if(!t?.valid_from||!Be(t.valid_from))return n;let e=Number(t.valid_from.slice(8,10)),[r,i]=n.split("-").map(Number),s=new Date(Date.UTC(r,i,0)).getUTCDate();return`${n.slice(0,8)}${String(Math.min(e,s)).padStart(2,"0")}`}function Jt(n,t,e){let r=e.new_advance,i=e.new_advance_from;if(!r||!i||!Be(i))return{state:"none",contract:null,advance:null};let s=er(n,i);if(s===null)return{state:"no_contract",contract:null,advance:null};let o=n.contracts[t],a=o?Do(o,e.period_end):null,c={valid_from:Mo(i,a),amount:String(r),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},d=i.slice(0,7);return{state:(n.contracts[s].advances??[]).some(m=>m.valid_from?.slice(0,7)===d&&To(m.amount,r))?"taken":"ready",contract:s,advance:c}}function ir(n){if(n==null||n==="")return"";let t=typeof n=="number"?n:Number(n);return Number.isFinite(t)?t<0?"back_payment":"refund":""}function Ye(n,t){return n===""?null:t==="electricity_feed_in"?n==="refund"?"further_payment":"repayment":n}function V(n,t,e){return t.length===0&&e.length===0?p:l`<ul class="messages" id=${n??p} role="alert">
    ${t.map(r=>l`<li>${r}</li>`)} ${e.map(r=>l`<li>${r.message||r.code}</li>`)}
  </ul>`}function Re(n){return n.own.length>0||n.found.length>0}function Xe(n){let t=[Re(n)?`${n.id}-msg`:"",n.help?`${n.id}-help`:""].filter(Boolean);return t.length?t.join(" "):p}function Gt(n){return n.help?l`<span class="hint" id="${n.id}-help">${n.help}</span>`:p}function fs(n){return l`<label for=${n.id}>${n.label}${n.required?" *":""}</label>`}function Je(n){let t=Re(n),e=n.type==="integer"&&n.numberInput!==!1;return l`<div class="field">
    ${fs(n)}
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
      aria-describedby=${Xe(n)}
      .value=${n.value}
      @input=${r=>n.onInput(r.target.value)}
    />
    ${Gt(n)} ${V(`${n.id}-msg`,n.own,n.found)}
  </div>`}function gs(n){return l`<div class="field">
    ${fs(n)}
    <select
      id=${n.id}
      aria-invalid=${Re(n)?"true":"false"}
      aria-describedby=${Xe(n)}
      @change=${t=>n.onChange(t.target.value)}
    >
      ${n.options.map(([t,e])=>l`<option value=${t} ?selected=${n.value===t}>${e}</option>`)}
    </select>
    ${Gt(n)} ${V(`${n.id}-msg`,n.own,n.found)}
  </div>`}function Zt(n){let t=Re(n),e={number:n.number,unit:n.unit};return l`<fieldset aria-describedby=${Xe(n)}>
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
    ${Gt(n)} ${V(`${n.id}-msg`,n.own,n.found)}
  </fieldset>`}function bs(n){return l`<div class="field">
    <label class="check"
      ><input
        type="checkbox"
        id=${n.id}
        .checked=${n.checked}
        aria-invalid=${Re(n)?"true":"false"}
        aria-describedby=${Xe(n)}
        @change=${t=>n.onChange(t.target.checked)}
      />${n.label}</label
    >
    ${Gt(n)} ${V(`${n.id}-msg`,n.own,n.found)}
  </div>`}var ge=class{constructor(t){this.timer=null;this.sequence=0;this.running=0;this.validate=t.validate,this.onResult=t.onResult,this.onError=t.onError??(()=>{}),this.delay=t.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(t){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(t)},this.delay)}async now(t){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let r=await this.validate(t);return e===this.sequence&&this.onResult(r),r}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(t){let e=this.sequence;this.running+=1;try{let r=await this.validate(t);e===this.sequence&&this.onResult(r)}catch(r){e===this.sequence&&this.onError(r)}finally{this.running-=1}}};var Io=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),Fo=0,ys=E`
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
`,sr=class extends R{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=t=>t,this.locale="en"}static{this.styles=[A,ys,E`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(t){return t===null?"–":T(t,this.view?.currency??this.currency,this.locale)}signed(t){return j(t,this.view?.currency??this.currency,this.locale)}quantity(t,e,r=!1){if(t===null)return"–";let i=ke(Math.abs(t),e,this.locale);return!r||Math.abs(t)<1e-9?t<0?`−${i}`:i:`${t>0?"+":"−"}${i}`}deviation(t,e,r){if(!t||t.amount===null)return"–";let i=e?this.quantity(t.amount,r,!0):this.signed(t.amount);return t.percent===null?i:`${i} (${Pe(t.percent,this.locale)})`}render(){let t=this.view,e=this.t;if(!t)return p;let r=t.unit,i=ms(t,this.category),s=hs(t),o=this.locale,a=()=>{if(t.bill.consumptionUnit==="kWh"){let c=this.quantity(t.bill.consumption,"kWh");return t.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(t.bill.consumptionInUnit,r)}`}return this.quantity(t.bill.consumption,r)};return l`
      ${t.range?l`<p class="hint" style="margin:0">
            ${e(t.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:v(t.range.first,o),last:v(t.range.last,o)})}
            ${t.own.instalments!==null?l` · ${e("billing.compare.instalments",{count:t.own.instalments})}`:p}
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
      <p class="hint" style="margin:0">${e("billing.compare.note")}</p>
    `}},or=class extends R{constructor(){super();this.inputKey="";this.answeredKey="";this.requested=null;this.initialized=!1;this.uid=`b${Fo+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.form=nr({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new ge({validate:e=>(this.requested=e,this.pending=!0,Mt(this.hass,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.answeredKey=this.requested?.key??"",this.error=O(e,this.t,Yt)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},form:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[A,ys,E`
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
    `]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=nr(this.item,this.decimalSign))}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return ls(this.item,this.form,this.context)}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r]));let{bill:i,problems:s}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:s},bubbles:!0,composed:!0})),this.schedule(i,s)}schedule(e,r){let{key:i,request:s}=ps(e,r,this.contractId,this.answeredKey);if(this.inputKey=i,s===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:s})}onResult(e){this.pending=!1,this.error=null;let r=Xt(e),i=this.requested?.key??"";if(this.answeredKey=i,!r.valid){this.compareFindings=ds(r.findings);return}this.compareFindings=new Map,this.result=r,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(r=>this.touched.has(r.field)||r.code!=="required")}serverFindings(){let e=us(this.findings);for(let[r,i]of this.compareFindings)e.set(r,[...e.get(r)??[],...i]);return e}state(e,r,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:r.filter(s=>s.field===e).map(s=>this.t(s.code==="direction_required"?"billing.problem.direction_required":`problem.${s.code}`)),found:vs(i.get(e)??[]),help:Io.has(e)?this.t(`billing.help.${e}`):void 0}}messages(e,r,i){let s=this.state(e,r,i);return V(`${s.id}-msg`,s.own,s.found)}invalid(e,r,i){return r.some(s=>s.field===e)||(i.get(e)?.length??0)>0}input(e,r,i,s,o={}){let a=this.state(e,i,s);return Je({...a,label:o.label??a.label,required:o.required,type:r,value:String(this.form[e]??""),min:r==="date"?o.min??Ae:void 0,max:r==="date"?o.max??Ie:void 0,maxlength:e==="source_ref"?200:void 0,onInput:c=>this.change({[e]:c},e)})}render(){let e=this.t,r=this.problems(),i=this.serverFindings(),s=this.context.category,o=s==="electricity_feed_in",a=F(this.today??pe(),-1),c=vs(i.get(null)??[]),d=tr(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,m=`${this.uid}-balance`,h=`${this.uid}-direction`,f=this.invalid("balance",r,i);return l`<form @submit=${this.submit} novalidate>
      ${c.length?l`<ul class="messages" role="alert">${c.map(g=>l`<li>${g.message||g.code}</li>`)}</ul>`:p}
      <p class="hint" style="margin:0">${e("billing.form.intro")}</p>
      <div class="grid">
        ${this.input("period_end","date",r,i,{required:!0,max:a})}
        ${this.input("issued","date",r,i)}
        ${this.input("billed_from","date",r,i,{max:a})}
        ${this.input("billed_to","date",r,i,{max:a})}
      </div>
      ${B(s)?l`<div class="grid">
            ${this.input("consumption","decimal",r,i,{label:u?e("billing.field.consumption_in",{unit:u}):e("billing.field.consumption")})}
            ${d?l`<div class="field">
                  <label for="${this.uid}-unit">${e("billing.field.consumption_unit")}</label>
                  <select
                    id="${this.uid}-unit"
                    aria-describedby="${this.uid}-unit-help"
                    @change=${g=>this.change({consumption_unit:g.target.value==="kWh"?"kWh":"m3"},"consumption")}
                  >
                    <option value="m3" ?selected=${this.form.consumption_unit!=="kWh"}>m³</option>
                    <option value="kWh" ?selected=${this.form.consumption_unit==="kWh"}>kWh</option>
                  </select>
                  <span class="hint" id="${this.uid}-unit-help">${e("billing.help.consumption_unit")}</span>
                </div>`:p}
          </div>`:p}
      <div class="grid">
        ${this.input("total","decimal",r,i,{required:!0,label:e(o?"billing.field.total_feed_in":"billing.field.total")})}
        ${this.input("credits","decimal",r,i)}
        ${this.input("advances","decimal",r,i,{label:e(o?"billing.field.advances_feed_in":"billing.field.advances")})}
      </div>
      <fieldset aria-describedby="${this.uid}-balance-help${f?` ${this.uid}-balance-msg`:""}">
        <legend>${e("billing.field.balance")}</legend>
        <div class="row">
          <div class="field">
            <label for=${m}>${e("billing.field.balance_amount")}</label>
            <input
              id=${m}
              inputmode="decimal"
              aria-invalid=${f?"true":"false"}
              .value=${this.form.balance}
              @input=${g=>this.change({balance:g.target.value},"balance")}
            />
          </div>
          <div class="field">
            <label for=${h}>${e("billing.field.direction")}</label>
            <select
              id=${h}
              aria-invalid=${r.some(g=>g.code==="direction_required")?"true":"false"}
              @change=${g=>this.change({direction:g.target.value},"balance")}
            >
              <option value="" ?selected=${this.form.direction===""}>${e("option.not_set")}</option>
              <option value="refund" ?selected=${this.form.direction==="refund"}>${e(`billing.direction.${Ye("refund",s)}`)}</option>
              <option value="back_payment" ?selected=${this.form.direction==="back_payment"}>
                ${e(`billing.direction.${Ye("back_payment",s)}`)}
              </option>
            </select>
          </div>
        </div>
        <span class="hint" id="${this.uid}-balance-help">${e(o?"billing.help.balance_feed_in":"billing.help.balance")}</span>
        ${this.messages("balance",r,i)}
      </fieldset>
      <div class="grid">
        ${this.input("new_advance","decimal",r,i)}
        ${this.input("new_advance_from","date",r,i)}
      </div>
      ${this.input("source_ref","text",r,i,{label:e("field.source_ref")})}
      <span class="hint" style="margin-top:-10px">${e("help.source_ref")}</span>
      ${this.renderComparison()}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${e("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||e("action.apply")}</button>
      </div>
    </form>`}renderComparison(){let e=this.t,r="";return this.contractId?this.pending?r=e("billing.status.comparing"):this.result&&this.resultKey!==this.inputKey?r=e("billing.status.outdated"):!this.result&&!this.error&&(r=e("billing.status.waiting")):r=e("billing.status.contract_unsaved"),l`<section aria-labelledby="${this.uid}-cmp">
      <h3 id="${this.uid}-cmp">${e("billing.compare.title")}</h3>
      <p class="hint" role="status" aria-live="polite" style="margin:0">${r}</p>
      ${this.error?l`<p class="error-text" role="alert" style="margin:0">${this.error}</p>`:p}
      ${this.result?l`<household-contracts-bill-comparison
            class=${this.resultKey!==this.inputKey?"outdated":""}
            .view=${this.result}
            .category=${this.context.category}
            .t=${e}
            .locale=${this.locale}
            .currency=${this.currency}
          ></household-contracts-bill-comparison>`:p}
    </section>`}};function vs(n){let t=new Set;return n.filter(e=>{let r=`${e.code}|${e.message??""}`;return t.has(r)?!1:(t.add(r),!0)})}M("household-contracts-bill-comparison",sr);M("household-contracts-bill-form",or);var Po=3e4,Oo=3e5,Qt=class{constructor(t){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenHass=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=t,t.addController(this),this.validator=new ge({validate:e=>(this.validating=!0,this.changed(),Pr(this.host.hass,this.host.serviceId,Hn(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??pe()}hostConnected(){this.host.hass&&this.subscribe()}hostUpdate(){this.host.hass!==this.seenHass&&this.host.hass&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenHass=this.host.hass}hostDisconnected(){this.validator.cancel();let t=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,t&&Promise.resolve(t()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let t=this.host.serviceId,e=++this.loadSequence;this.loadedId=t,this.validator.cancel(),this.loadError=null,this.changed();try{let[r,i]=await Promise.all([Fr(this.host.hass,t),Dt(this.host.hass).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=r,this.balance=gt(i?.services?.find(s=>s.service_id===t)?.balance),this.original=$i(r.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new Ft(r.revision),this.changed(),!0)}catch(r){return e!==this.loadSequence||(this.loadError=r??new Error("unknown"),this.changed()),!1}}setDraft(t){this.draft=t,this.candidate=null,this.dirty=vi(this.original,t),this.dirty?this.validator.schedule(t):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(t){this.candidate=t,this.validator.schedule(t)}dropCandidate(){let t=this.candidate!==null;this.candidate=null,!(!t||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let t=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),t===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),t===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let t=this.tracker;this.saving=!0,this.changed(),t.startSave();try{let e=await Or(this.host.hass,this.host.serviceId,Hn(this.draft),t.revision);return e.saved?(t.saved(e.revision),{kind:"saved",stale:t.isStale}):(t.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return gn(e)==="stale"?(t.rejectedStale(),this.stale=!0,{kind:"stale"}):(t.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let t=await Nr(this.host.hass,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=t,this.subscribeFailures=0):Promise.resolve(t()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let t=Math.min(Po*2**this.subscribeFailures,Oo);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.hass&&this.subscribe()},t)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let t=this.host.hass?.connection;!t||t===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),t.addEventListener?.("ready",this.onReady),this.readyConnection=t)}};function $s(n,t,e){let r=(n.contracts[t]?.bills??[])[e];if(!r)return null;let i=Jt(n,t,r);if(i.state!=="ready"||i.contract===null||!i.advance)return null;let{data:s,ref:o}=se(n,{kind:"advance",contract:i.contract,index:-1},i.advance);return{data:s,ref:o,contract:i.contract}}function _s(n,t,e){let r=n.contracts[t];return!!(r?.contract_id&&(r.bills??[])[e])}async function xs(n,t,e,r,i){let s=e.contracts[r],o=(s.bills??[])[i];try{let a=Xt(await Mt(n,t,s.contract_id,rr(o)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function ws(n,t){let e=n.t,r=n.draft,i=r.contracts[t.ref.contract??-1];return l`<household-contracts-dialog open wide .heading=${t.heading} @hc-dialog-cancel=${t.onClose}>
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
      .unit=${qt(r.category,t.gasUnit)}
      .today=${n.today}
      .submitLabel=${e("action.apply")}
      @hc-form-input=${t.onInput}
      @hc-form-submit=${t.onSubmit}
      @hc-form-cancel=${t.onClose}
    ></household-contracts-bill-form>
    <p class="muted" style="margin:8px 0 0;font-size:12px">${e("dialog.draft_hint")}</p>
  </household-contracts-dialog>`}function ks(n,t,e,r,i){let s=n.t,o={kind:"bill",contract:t,index:e},a=()=>r.error?l`<p class="error-text" role="alert">${O(r.error,s,Yt)}</p>`:r.findings?l`<p class="error-text" role="alert">${s("billing.compare.invalid")}</p>
        <ul>${r.findings.map(c=>l`<li>${c.message||c.code}</li>`)}</ul>`:r.result?l`<household-contracts-bill-comparison
      .view=${r.result}
      .category=${n.draft.category}
      .t=${s}
      .locale=${n.locale}
      .currency=${n.currency}
    ></household-contracts-bill-comparison>`:l`<p class="muted" role="status">${s("billing.status.comparing")}</p>`;return l`<household-contracts-dialog open wide .heading=${s("billing.compare.heading",{bill:n.describe(o)})} @hc-dialog-cancel=${i}>
    ${a()}
    <div class="buttons">
      <button class="primary" @click=${i}>${s("billing.action.close")}</button>
    </div>
  </household-contracts-dialog>`}function Ge(n){return re(n.supplier,n.tariff)}function wt(n){return n.state?n.state:n.completed?"completed":"open"}function D(n,t){return l`<div><dt>${n}</dt><dd>${t}</dd></div>`}function be(n,t){return n.map((e,r)=>({key:t(e)??"",index:r})).sort((e,r)=>e.key<r.key?-1:e.key>r.key?1:e.index-r.index).map(e=>e.index)}function Y(n,t,e=!1){return[Wt(t,n)?"has-findings":"",e?"inactive":""].join(" ").trim()}function ee(n,t,e=p){let r=n.t,i=n.describe(t);return l`<td class="actions-cell">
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
  </div>`}function Ss(n,t,e,r){let i=n.t,s=n.draft?er(n.draft,n.today)===e:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
    ${X(n,"bi-h",i("section.billing"))}
    <dl class="terms">
      ${D(i("field.billing_first_end"),t.billing_first_end?v(t.billing_first_end,n.locale):i("billing.from_start"))}
      ${D(i("field.billing_months"),String(t.billing_months??12))}
      ${D(i("billing.last_day"),z(t)?v(z(t),n.locale):i("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${()=>n.open({kind:"contract",index:e})}>${i("action.edit_billing")}</button></div>
    ${s&&n.balance?Lo(n,n.balance):p}
    ${Bo(n,t,e,r)}
  </div>`}function Lo(n,t){let e=n.t,r=n.locale,i=n.currency,s=n.draft?.category??"other",o=Ye(ir(t.balance),s);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${e("billing.balance.title")}</h4>
      ${t.warning?l`<span class="badge warning">${e(`billing.warning.${t.warning}`)}</span>`:p}
    </div>
    <dl class="terms">
      ${D(e("billing.balance.expected"),`${j(t.balance,i,r)}${o?` (${e(`billing.direction.${o}`)})`:""}`)}
      ${D(e("billing.balance.range"),t.low!==null&&t.high!==null?e("billing.balance.between",{low:j(t.low,i,r),high:j(t.high,i,r)}):e("billing.balance.no_range"))}
      ${D(e("billing.balance.period"),`${v(t.periodStart,r)} – ${v(t.periodEnd,r)}`)}
      ${D(e("billing.balance.advances"),T(t.advances,i,r))}
      ${D(e("billing.balance.threshold"),t.threshold===null?e("billing.balance.warning_off"):T(t.threshold,i,r))}
      ${D(e("billing.balance.drift"),t.drift===null?e("billing.balance.no_drift"):Pe(t.drift,r)||"0 %")}
      ${D(e("billing.balance.projection"),`${e(`billing.projection.${t.projection??"unavailable"}`)}${t.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`)}
    </dl>
    <p class="muted" style="margin:0;font-size:13px">${e("billing.balance.note")}</p>
  </div>`}function Bo(n,t,e,r){let i=n.t,s=n.draft,o=t.bills??[];if(!ns(t)&&o.length===0)return p;let a=ss(s,e,n.result?.billing_periods??[],n.result?.deadlines??[]),c=n.locale,d=n.currency,u=(h="")=>n.open({kind:"bill",contract:e,index:-1},!0,{period_end:h,total:""}),m=h=>{let f=o[h],g=Ye(ir(f.balance),s.category);return l`<td class="num">${T(f.total,d,c,6)}</td>
      <td class="num">${f.balance===null||f.balance===void 0||f.balance===""?"–":l`${T(String(f.balance).replace(/^-/,""),d,c,6)}${g?l`<br /><span class="muted">${i(`billing.direction.${g}`)}</span>`:p}`}</td>
      ${No(n,e,h)}`};return l`<div class="subsection" role="group" aria-labelledby="bills-h">
    <div class="section-head">
      <h4 id="bills-h">${i("billing.bills.title")}</h4>
      <button class="small" @click=${()=>u()}>${i("billing.action.record")}</button>
    </div>
    ${a.periods.length===0&&a.unmatched.length===0?l`<p class="muted" style="margin:0">${i("billing.bills.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr>
            <th>${i("billing.bills.period")}</th><th>${i("billing.bills.check")}</th>
            <th class="num">${i("billing.bills.total")}</th><th class="num">${i("billing.bills.balance")}</th>
            <th><span class="visually-hidden">${i("common.actions")}</span></th>
          </tr></thead>
          <tbody>
            ${a.periods.map(h=>{let f=h.bill===null?null:{kind:"bill",contract:e,index:h.bill};return l`<tr class=${f?Y(f,r):""}>
                <td>${v(h.start,c)} – ${v(h.end,c)}</td>
                <td>${h.check?i(`deadline_state.${h.check}`):"–"}</td>
                ${h.bill===null?l`<td colspan="2" class="muted">${i("billing.bills.no_bill")}</td>
                      <td class="actions-cell"><div class="actions">
                        <button class="small" aria-label="${i("billing.action.record")}: ${v(h.end,c)}" @click=${()=>u(h.end)}>${i("billing.action.record")}</button>
                      </div></td>`:m(h.bill)}
              </tr>`})}
            ${a.unmatched.map(h=>l`<tr class=${Y({kind:"bill",contract:e,index:h},r)}>
              <td>${i("billing.bills.ending",{date:v(o[h].period_end,c)})} <span class="badge warning">${i("billing.bills.unmatched")}</span></td>
              <td>–</td>
              ${m(h)}
            </tr>`)}
          </tbody></table></div>`}
    ${a.unmatched.length?l`<p class="muted" style="margin:0;font-size:13px">${i("billing.bills.unmatched_hint")}</p>`:p}
  </div>`}function No(n,t,e){let r=n.t,i=n.draft,s=i.contracts[t],o=(s.bills??[])[e],a={kind:"bill",contract:t,index:e},c=n.describe(a),d=Jt(i,t,o),u=l`<button
    class="small"
    ?disabled=${!s.contract_id}
    title=${s.contract_id?p:r("billing.status.contract_unsaved")}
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
          ${d.state==="no_contract"?l`<span class="badge">${r("billing.take.no_contract_short")}</span>`:p}`;return ee(n,a,l`${u}${m}`)}function Cs(n,t){if(t.kind!=="bill_check"||wt(t)!=="open"||!n.draft)return p;let e=os(n.draft,t),r=is(t);if(e===null||!r||(n.draft.contracts[e].bills??[]).some(s=>s.period_end===r))return p;let i=n.t;return l`<button
    class="small"
    aria-label="${i("billing.action.record")}: ${v(r,n.locale)}"
    @click=${()=>{n.select(e),n.open({kind:"bill",contract:e,index:-1},!0,{period_end:r,total:""})}}
  >${i("billing.action.record")}</button>`}function Es(n,t,e,r){let i=n.t,s={kind:"contract",index:e},o=n.locale,a=d=>d?`${d.number} ${i(d.number===1?`unit_one.${d.unit}`:`unit.${d.unit}`)}`:"–",c=t.first_term_end?v(t.first_term_end,o):t.minimum_term?t.minimum_term===1?i("contract.month_one"):i("contract.months",{count:t.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${Ge(t)}</h2>
        <span class="muted">${t.contract_key??i("contract.new_key")}</span>
        ${Wt(r,s)?l` <span class="badge error">${i("findings.badge")}</span>`:p}
        ${t.outcome?l` <span class="badge">${i(`outcome.${t.outcome}`)}</span>`:p}
      </div>
      <div class="actions">
        <button @click=${()=>n.open(s)}>${i("action.edit_contract")}</button>
        <button @click=${()=>n.followUp(e)}>${i("action.follow_up")}</button>
        <button class="danger" @click=${()=>n.ask({type:"delete",ref:s})}>${i("action.delete_contract")}</button>
      </div>
    </div>
    <dl class="terms">
      ${D(i("field.start"),v(t.start,o))}
      ${D(i("field.end"),t.end?v(t.end,o):i("contract.open_ended"))}
      ${D(i("field.renewal"),i(`option.renewal.${t.renewal}`))}
      ${D(i("contract.term"),c)}
      ${D(i("field.notice_period"),a(t.notice_period))}
      ${t.renewal==="indefinite"?D(i("field.renewal_notice"),a(t.renewal_notice)):p}
      ${t.renewal==="fixed"?D(i("field.renewal_months"),String(t.renewal_months??"–")):p}
      ${D(i("contract.guarantee"),t.guarantee_until?`${t.guarantee_type?i(`option.guarantee_type.${t.guarantee_type}`)+", ":""}${i("common.until_date",{date:v(t.guarantee_until,o)})}`:"–")}
      ${D(i("field.special_preset"),t.special_preset?i(`option.special_preset.${t.special_preset}`):i("option.category_default"))}
      ${t.source_ref?D(i("field.source_ref"),t.source_ref):p}
    </dl>
    ${Uo(n,t,e,r)} ${qo(n,t,e,r)}
    ${Ho(n,t,e,r)} ${Ko(n,t,e,r)}
    ${Ss(n,t,e,r)}
  </section>`}function Uo(n,t,e,r){let i=n.t,s=n.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
    ${X(n,"pp-h",i("section.price_periods"),()=>n.open({kind:"price_period",contract:e,index:-1},!0),i("action.add_price_period"))}
    ${t.price_periods.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr>
            <th>${i("field.valid_from")}</th><th>${i("field.valid_to")}</th><th>${i("field.components")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th>
          </tr></thead>
          <tbody>
            ${be(t.price_periods,o=>o.valid_from).map(o=>{let a=t.price_periods[o],c={kind:"price_period",contract:e,index:o},d=wi(t,a.valid_from),u=He(s,a.valid_from);return l`<tr class=${Y(c,r,d)}>
                <td>${v(a.valid_from,n.locale)} ${d?l`<span class="badge">${i("common.inactive")}</span>`:p}</td>
                <td>${a.valid_to?v(a.valid_to,n.locale):"–"}</td>
                <td><ul class="components">
                  ${a.components.map(m=>{let h=yt(m,u),f=m.kind==="other_fixed"&&m.label?m.label:i(`option.component_kind.${m.kind}`);return l`<li>${f}, ${i(`option.basis.${m.basis}`)}:
                      ${i("price.gross")} ${h.gross===null?"–":N(h.gross,n.locale)} /
                      ${i("price.net")} ${h.net===null?"–":N(Ue(h.net),n.locale)}
                      ${m.taxed===!1?l`<span class="badge">${i("price.untaxed")}</span>`:p}</li>`})}
                </ul></td>
                ${ee(n,c,l`<button class="small" aria-label="${i("action.copy")}: ${n.describe(c)}" @click=${()=>n.ask({type:"copy_period",ref:c})}>${i("action.copy")}</button>`)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function qo(n,t,e,r){let i=n.t;return l`<div class="section" role="region" aria-labelledby="no-h">
    ${X(n,"no-h",i("section.notices"),()=>n.open({kind:"notice",contract:e,index:-1},!0),i("action.add_notice"))}
    ${t.notices.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.received")}</th><th>${i("field.effective")}</th><th>${i("field.kind")}</th><th>${i("field.special_cancellation")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${be(t.notices,s=>s.effective).map(s=>{let o=t.notices[s],a={kind:"notice",contract:e,index:s},c=o.special_cancellation===!0?i("option.yes"):o.special_cancellation===!1?i("option.no"):i("option.default");return l`<tr class=${Y(a,r)}>
                <td>${v(o.received,n.locale)}</td>
                <td>${v(o.effective,n.locale)}</td>
                <td>${i(`option.kind.${o.kind}`)}</td>
                <td>${c}</td>
                ${ee(n,a)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Ho(n,t,e,r){let i=n.t,s=n.currency;return l`<div class="section" role="region" aria-labelledby="bo-h">
    ${X(n,"bo-h",i("section.bonuses"),()=>n.open({kind:"bonus",contract:e,index:-1},!0),i("action.add_bonus"))}
    ${t.bonuses.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.label")}</th><th class="num">${i("field.amount")}</th><th>${i("field.expected")}</th><th>${i("field.received")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${be(t.bonuses,o=>o.expected).map(o=>{let a=t.bonuses[o],c={kind:"bonus",contract:e,index:o};return l`<tr class=${Y(c,r)}>
                <td>${a.label}</td>
                <td class="num">${T(a.amount,s,n.locale,6)}</td>
                <td>${v(a.expected,n.locale)}</td>
                <td>${a.received?v(a.received,n.locale):l`<span class="badge warning">${i("bonus.pending")}</span>`}</td>
                ${ee(n,c)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Ko(n,t,e,r){let i=n.t,s=n.currency;return l`<div class="section" role="region" aria-labelledby="ad-h">
    ${X(n,"ad-h",i("section.advances"),()=>n.open({kind:"advance",contract:e,index:-1},!0),i("action.add_advance"))}
    ${t.advances.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.first_instalment")}</th><th class="num">${i("field.amount")}</th><th>${i("field.interval_months")}</th><th><span class="visually-hidden">${i("common.state")}</span></th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${be(t.advances,o=>o.valid_from).map(o=>{let a=t.advances[o],c={kind:"advance",contract:e,index:o},d=ki(t,a);return l`<tr class=${Y(c,r,d)}>
                <td>${v(a.valid_from,n.locale)}</td>
                <td class="num">${T(a.amount,s,n.locale,6)}</td>
                <td>${i(`option.interval_months.${a.interval_months??1}`)}</td>
                <td>
                  ${a.in_arrears?l`<span class="badge">${i("advance.in_arrears")}</span>`:p}
                  ${d?l`<span class="badge">${i("common.inactive")}</span>`:p}
                </td>
                ${ee(n,c)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Ts(n,t){let e=n.t,r=n.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
    ${X(n,"tax-h",e("section.tax_periods"),()=>n.open({kind:"tax_period",index:-1},!0),e("action.add_tax_period"))}
    ${r.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${e("field.valid_from")}</th><th class="num">${e("field.rate")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
          <tbody>
            ${be(r,i=>i.valid_from).map(i=>{let s=r[i],o={kind:"tax_period",index:i};return l`<tr class=${Y(o,t)}>
                <td>${v(s.valid_from,n.locale)}</td>
                <td class="num">${N(s.rate,n.locale)} %</td>
                ${ee(n,o)}
              </tr>`})}
          </tbody></table></div>`}
  </section>`}function Ds(n,t){let e=n.t,r=n.draft,i=r.conversion_periods??[],s=n.result?.gas_unit??r.gas_unit;return r.category!=="gas"||s!=="m³"&&i.length===0?p:l`<section class="card section" aria-labelledby="conv-h">
    ${X(n,"conv-h",e("section.conversion_periods"),()=>n.open({kind:"conversion_period",index:-1},!0),e("action.add_conversion_period"))}
    ${i.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${e("field.valid_from")}</th><th class="num">${e("field.calorific_value")}</th><th class="num">${e("field.z_number")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
          <tbody>
            ${be(i,o=>o.valid_from).map(o=>{let a=i[o],c={kind:"conversion_period",index:o};return l`<tr class=${Y(c,t)}>
                <td>${v(a.valid_from,n.locale)}</td>
                <td class="num">${N(a.calorific_value,n.locale)}</td>
                <td class="num">${N(a.z_number,n.locale)}</td>
                ${ee(n,c)}
              </tr>`})}
          </tbody></table></div>`}
  </section>`}function Ms(n){let t=n.t,e=n.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
    ${X(n,"dl-h",t("section.deadlines"))}
    <p class="muted">${t("deadlines.read_only")}</p>
    ${n.dirty?l`<p class="muted">${t("deadlines.saved_state")}</p>`:p}
    ${e.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${t("deadline.date")}</th><th>${t("deadline.kind")}</th><th>${t("deadline.contract")}</th><th>${t("deadline.remind_on")}</th><th>${t("deadline.state")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
          <tbody>
            ${e.map(r=>l`<tr class=${r.state&&r.state!=="open"?"inactive":""}>
              <td>${v(r.date,n.locale)} ${r.overdue&&wt(r)==="open"?l`<span class="badge error">${t("deadline.overdue")}</span>`:p}</td>
              <td>${t(`deadline_kind.${r.kind}`)}${Rs(r)?l` <span class="badge warning">${t(`billing.warning.${Rs(r)}`)}</span>`:p}</td>
              <td>${r.contract_key??"–"}</td>
              <td>${r.remind_on?v(r.remind_on,n.locale):"–"}</td>
              <td>${t(`deadline_state.${wt(r)}`)}${r.decision?l`, ${t(`outcome.${r.decision}`)}`:p}</td>
              <td class="actions-cell">${Cs(n,r)}</td>
            </tr>`)}
          </tbody></table></div>`}
  </section>`}function Rs(n){let t=n.balance_direction;return n.kind==="advance_check"&&(t==="shortfall"||t==="surplus")?t:null}function As(n,t=de(n)[0]){return{kind:n,basis:t,taxed:!0,label:"",mode:"gross",text:"",edited:!0}}function Is(n,t,e){let r=t===null&&n.taxed!==!1&&!n.includes_tax?"net":"gross";return{original:n,kind:n.kind,basis:n.basis,taxed:n.taxed!==!1,label:n.label??"",mode:r,text:qn(n,r,t).replace(".",e),edited:!1}}function ar(n){return{...n.original,kind:n.kind,basis:n.basis,taxed:n.taxed,label:n.kind==="other_fixed"&&n.label.trim()?n.label.trim():null}}function lr(n,t){let e=ar(n);return n.edited===!1?e:Ri(e,n.mode,n.text,t)}function cr(n,t){let e=lr(n,t);if(!e)return null;let r=yt(e,t);return n.mode==="gross"?r.net:r.gross}function en(n,t,e,r){if(n.mode===t)return n;let i=cr(n,e);return{...n,mode:t,text:i===null?n.text:Ue(i).replace(".",r)}}function Fs(n){return n.text.trim()===""?"required":he(n.text).problem}function Ps(n,t){let e=Z(n);return e.includes(t)?e:[...e,t]}function Os(n,t){let e=de(n);return e.includes(t)?e:[...e,t]}function tn(n){let t=n.t;return n.rows.map((e,r)=>{let i=n.idOf(r),s=n.messagesOf(r),o=cr(e,n.rate),a=c=>n.onChange(r,c);return l`<div class="component" role="group" aria-label=${t("price.component_n",{n:r+1})}>
      <div class="component-grid">
        <div class="field">
          <label for="${i}-kind">${t("field.kind")}</label>
          <select
            id="${i}-kind"
            @change=${c=>{let d=c.target.value,u=de(d);a({kind:d,basis:u.includes(e.basis)?e.basis:u[0]})}}
          >
            ${Ps(n.category,e.kind).map(c=>l`<option value=${c} ?selected=${e.kind===c}>${t(`option.component_kind.${c}`)}</option>`)}
          </select>
        </div>
        <div class="field">
          <label for="${i}-basis">${t("field.basis")}</label>
          <select id="${i}-basis" @change=${c=>a({basis:c.target.value})}>
            ${Os(e.kind,e.basis).map(c=>l`<option value=${c} ?selected=${e.basis===c}>${t(`option.basis.${c}`)}</option>`)}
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
            aria-invalid=${s.amountInvalid?"true":"false"}
            aria-describedby=${s.amountInvalid?`${i}-amount-msg`:`${i}-amount-other`}
            .value=${e.text}
            @input=${c=>a({text:c.target.value,edited:!0})}
          />
        </div>
        <div class="field">
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?l`${e.mode==="gross"?t("price.net"):t("price.gross")}:
                ${o===null?"–":N(Ue(o),n.locale)}`:t("price.untaxed")}</span
          >
          <button type="button" class="small danger" @click=${()=>n.onRemove(r)}>${t("action.remove_component")}</button>
        </div>
      </div>
      ${V(`${i}-amount-msg`,s.own,s.found)}
    </div>`})}var zo=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),Vo=0,dr=class extends R{constructor(){super();this.uid=`f${Vo+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[A,E`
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
      .row,
      .pair {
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=Di(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(r=>Is(r,e,this.context.decimalSign))}}rate(e){return He(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:r}=Mi(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),s=[];this.rows.forEach((o,a)=>{let c=o.edited===!1?null:Fs(o);c&&r.push({field:`components[${a}].amount`,code:c}),s.push(lr(o,i)??ar(o))}),e.components=s}return{item:e,problems:r}}changed(){let{item:e,problems:r}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:r},bubbles:!0,composed:!0}))}setValue(e,r){this.values={...this.values,[e]:r},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${Nt[this.kind].map(r=>r.visible&&!r.visible(this.values)?p:this.renderField(r,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,r){return{server:this.findings.get(e)??[],own:r.filter(i=>i.field===e)}}renderMessages(e,r,i){return e.length===0&&r.length===0?p:l`<ul class="messages" id=${i??p} role="alert">
      ${r.map(s=>l`<li>${this.t(`problem.${s.code}`)}</li>`)}
      ${e.map(s=>l`<li>${s.message||s.code}</li>`)}
    </ul>`}renderField(e,r){let i=this.t,{server:s,own:o}=this.messagesFor(e.name,r),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:o.map(d=>i(`problem.${d.code}`)),found:s,help:zo.has(e.name)?i(`help.${e.name}`):void 0},c=this.values[e.name];switch(e.type){case"components":return this.renderComponents(r);case"boolean":return bs({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:c===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return gs({...a,value:String(c??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=c??{number:"",unit:"months"};return Zt({...a,number:d.number??"",unit:d.unit,units:at.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}case"lead_days":{let d=c??{},u={...a,help:i("help.lead_days")},m=Re(u)?"true":"false";return l`<fieldset aria-describedby=${Xe(u)}>
          <legend>${u.label}</legend>
          <span class="hint" id="${u.id}-help">${u.help}</span>
          <div class="lead">
            ${we.map(h=>{let f=this.fieldId(`lead_${h}`);return l`<div class="field">
                <label for=${f}>${i(`deadline_kind.${h}`)}</label>
                <input
                  id=${f}
                  type="number"
                  min="0"
                  max=${3650}
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${m}
                  .value=${d[h]??""}
                  @input=${g=>this.setValue(e.name,{...d,[h]:g.target.value})}
                />
              </div>`})}
          </div>
          ${V(`${u.id}-msg`,u.own,u.found)}
        </fieldset>`}default:return Je({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(c??""),min:e.type==="date"?Ae:e.type==="integer"?e.min:void 0,max:e.type==="date"?Ie:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let r=this.t;if(e.type==="tristate")return[["",r("option.default")],["yes",r("option.yes")],["no",r("option.no")]];if(e.name==="period_id"){let s=this.context.periods??[];return[["",r("option.none")],...s.filter(o=>o.period_id).map(o=>[o.period_id,r("notice.period_option",{from:o.valid_from})])]}let i=(e.options??[]).map(s=>[String(s),r(`option.${e.name}.${s}`)]);if(e.empty){let s=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",r(s)])}return i}setRow(e,r){let i=this.rows.slice();i[e]={...i[e],...r},this.rows=i,this.changed()}switchMode(e,r){this.setRow(e,en(this.rows[e],r,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,As(Z(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((r,i)=>i!==e),this.changed()}rowMessages(e,r){let i=`components[${e}]`,s=this.messagesFor(`${i}.amount`,r),o=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:s.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...o,...s.server],amountInvalid:s.own.length+s.server.length>0}}renderComponents(e){let r=this.t,i=this.rate(this.values),{server:s,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${r("field.components")}</legend>
      ${i===null?l`<p class="hint">${r("price.no_tax_rate")}</p>`:l`<p class="hint">${r("price.tax_rate",{rate:N(i,this.context.locale)})}</p>`}
      ${tn({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,t:r,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setRow(a,c),onMode:(a,c)=>this.switchMode(a,c),onRemove:a=>this.removeComponent(a)})}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${r("action.add_component")}</button>
      </div>
      ${this.renderMessages(s,o)}
    </fieldset>`}};M("household-contracts-item-form",dr);var Wo=0,ur=class extends R{constructor(){super();this.inputKey="";this.answeredKey="";this.uid=`o${Wo+=1}`;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=Gn("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new ge({validate:e=>(this.requested=e,this.pending=!0,Br(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=O(e,this.t,Li)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=Gn(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[A,E`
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
      .component {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 10px;
      }
      .component:first-of-type {
        border-top: 0;
        padding-top: 0;
      }
      .component-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
        align-items: end;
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
    `]}todayDate(){return this.today??pe()}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r])),this.schedule()}schedule(){let{offer:e,consumption:r,problems:i}=Ht(this.form,this.category),s=JSON.stringify([e,r]);if(this.inputKey=s,i.length>0){this.comparer.cancel(),this.pending=!1;return}if(s===this.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:s,offer:e,consumption:r})}onResult(e){this.pending=!1,this.error=null;let r=Ui(e),i=this.requested?.key??"";if(this.answeredKey=i,!r.valid){this.findings=Ni(r.findings);return}this.findings=new Map,this.result=r,this.resultKey=i}setComponent(e,r){let i=this.form.components.slice();i[e]={...i[e],...r},this.change({components:i},`components[${e}].amount`)}setBonus(e,r,i){let s=this.form.bonuses.slice();s[e]={...s[e],...r},this.change({bonuses:s},`bonuses[${e}].${i}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||F(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let r={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:r,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return Ht(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}state(e,r,i){return{id:`${this.uid}-${e}`,label:r,own:i.filter(s=>s.field===e).map(s=>this.t(`problem.${s.code}`)),found:this.findings.get(e)??[]}}messages(e,r){let i=this.state(e,"",r);return V(`${i.id}-msg`,i.own,i.found)}invalid(e,r){return r.some(i=>i.field===e)||(this.findings.get(e)?.length??0)>0}input(e,r,i,s,o,a={}){let c=a.type==="date"?"date":a.decimal?"decimal":a.numeric?"integer":"text";return Je({...this.state(e,r,o),required:a.required,help:a.help,type:c,numberInput:a.type==="number",value:i,min:a.min,max:a.max,maxlength:c==="text"?100:void 0,onInput:s})}durationField(e,r){let i=this.t,s=this.form[e];return Zt({...this.state(e,i(`field.${e}`),r),number:s.number,unit:s.unit,units:at.map(o=>[o,i(`unit.${o}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:o=>this.change({[e]:o},e)})}renderForm(e){let r=this.t,i=this.form,s=this.todayDate(),o=B(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <div class="grid">
        ${this.input("supplier",r("field.supplier"),i.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",r("field.tariff"),i.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",r("field.start"),i.start,d=>this.change({start:d},"start"),e,{type:"date",min:F(s,1),max:Ji(s),help:a?r("offer.help.start",{date:v(a,this.locale)}):r("offer.help.start_unknown")})}
        ${o?this.input("consumption",r("offer.field.consumption",{unit:this.unit??""}),i.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:r(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):p}
      </div>
      ${this.renderComponents(e)}
      <div class="grid">
        ${this.input("minimum_term",r("offer.field.minimum_term"),i.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(fe),numeric:!0,help:r("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${r("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${ot.map(d=>l`<option value=${d} ?selected=${i.renewal===d}>${r(`option.renewal.${d}`)}</option>`)}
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
            ${lt.map(d=>l`<option value=${d} ?selected=${i.guarantee_type===d}>${r(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",r("offer.field.guarantee_months"),i.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(fe),numeric:!0})}
      </div>
      ${this.renderBonuses(e)}
    </form>`}rowMessages(e,r){let i=`components[${e}]`,s=[i,`${i}.label`,`${i}.amount`];return{own:r.filter(o=>s.includes(o.field)).map(o=>this.t(`problem.${o.code}`)),found:s.flatMap(o=>this.findings.get(o)??[]),amountInvalid:this.invalid(`${i}.amount`,r)}}renderComponents(e){let r=this.t,i=this.rateDay(),s=He(this.taxPeriods,i),o=Z(this.category);return l`<fieldset>
      <legend>${r("field.components")} *</legend>
      <span class="hint"
        >${s===null?r("offer.help.no_tax_rate",{date:v(i,this.locale)}):r("offer.help.tax_rate",{date:v(i,this.locale),rate:N(s,this.locale)})}</span
      >
      ${tn({rows:this.form.components,category:this.category,rate:s,locale:this.locale,t:r,idOf:a=>`${this.uid}-c${a}`,messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setComponent(a,c),onMode:(a,c)=>this.setComponent(a,en(this.form.components[a],c,s,Fe(this.locale))),onRemove:a=>this.change({components:this.form.components.filter((c,d)=>d!==a)},"components")})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,Jn(o[0])]},"components")}>
          ${r("action.add_component")}
        </button>
      </div>
      ${this.messages("components",e)}
    </fieldset>`}renderBonuses(e){let r=this.t,i=this.form.bonuses;return l`<fieldset>
      <legend>${r("section.bonuses")}</legend>
      <span class="hint">${r("offer.help.bonuses")}</span>
      ${i.map((s,o)=>{let a=`bonuses[${o}]`;return l`<div class="row" role="group" aria-label=${r("offer.bonus_n",{n:o+1})}>
          ${this.input(`${a}.label`,r("field.label"),s.label,c=>this.setBonus(o,{label:c},"label"),e,{required:!0})}
          ${this.input(`${a}.amount`,r("field.amount"),s.amount,c=>this.setBonus(o,{amount:c},"amount"),e,{required:!0,decimal:!0})}
          ${this.input(`${a}.after_months`,r("offer.field.after_months"),s.after_months,c=>this.setBonus(o,{after_months:c},"after_months"),e,{type:"number",min:"0",max:String(fe),numeric:!0,required:!0})}
          <div class="field">
            <button type="button" class="small danger" @click=${()=>this.change({bonuses:i.filter((c,d)=>d!==o)},"bonuses")}>
              ${r("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(a,e)}
        </div>`})}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${i.length>=Xn}
          @click=${()=>this.change({bonuses:[...i,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${r("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </fieldset>`}status(e){let r=this.t;return this.pending?r("offer.status.computing"):Ht(this.form,this.category).problems.length>0?e.length>0?r("offer.status.findings"):r("offer.status.incomplete_form"):this.findings.size>0?r("offer.status.findings"):this.result&&this.resultKey!==this.inputKey?r("offer.status.outdated"):""}money(e){return T(e,this.result?.currency??this.currency,this.locale)}monthRef(e,r){let i=this.t;return e?e.last?i("offer.result.month_ref",{month:e.month,date:v(e.last,this.locale)}):i("offer.result.month_only",{month:e.month}):i("offer.result.none_within",{count:r})}renderResult(e){let r=this.t,i=this.locale,s=Ki(e,this.category),o=Hi(e),a=e.current,c=f=>l`<td class="num">${this.money(f)}</td>`,d=(f,g,$,w=!1)=>l`<tr>
        <th scope="row">${w?l`<strong>${r(f)}</strong>`:r(f)}</th>
        ${a?c(g):l`<td class="num">–</td>`} ${c($)}
      </tr>`,u=f=>qi(f),m=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],h=e.currency??this.currency;return l`<div class="section ${this.resultKey!==this.inputKey?"outdated":""}">
      ${s.length?l`<ul class="marks">
            ${s.map(f=>l`<li class=${f.level}>${r(f.key,{count:f.count??0,date:f.date?v(f.date,i):"–"})}</li>`)}
          </ul>`:p}
      ${a?l`<dl class="terms">
            ${m.map(([f,g,$])=>{let w=u(g);return l`<div>
                <dt>${r(f,$)}</dt>
                <dd class="saving ${w}">${j(g,h,i)}</dd>
                <dd class="hint">${w==="none"?"–":r(`offer.result.${w}`)}</dd>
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
          <caption class="hint" style="text-align:start;padding-bottom:4px">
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
            ${d("offer.row.term_costs",o.current,o.offer,!0)}
          </tbody>
        </table>
      </div>
      <p>
        <strong>${r("offer.basis.label")}:</strong>
        ${r(zi(e,this.category),{count:e.basis.basisDays??0,consumption:ke(e.basis.consumption,e.unit??this.unit,i)})}
      </p>
      ${this.renderSwitch(e)} ${this.renderChart(e)}
      <p class="note">${r("offer.note")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||this.resultKey!==this.inputKey} @click=${this.take}>${r("offer.action.take")}</button>
        <span class="hint">${r("offer.help.take")}</span>
      </div>
    </div>`}renderSwitch(e){let r=this.t,i=Vi(e),s=i.filter(a=>a.date===void 0&&a.count===void 0),o=i.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
      <h3>${r("offer.switch.title")}</h3>
      <dl class="terms">
        ${o.map(a=>l`<div>
            <dt>${r(a.key)}</dt>
            <dd>${a.count!==void 0?r("offer.switch.days",{count:a.count}):v(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${s.map(a=>l`<p style="margin:0">${r(a.key)}</p>`)}
      <p class="note">${r("offer.switch.note")}</p>
    </div>`}renderChart(e){if(!e.current||e.months.length===0)return p;let r=this.t,i=Wi(e),s=e.currency??this.currency,o=d=>It(d,s,this.locale),a=i.left+i.plotWidth,c=i.top+i.plotHeight;return l`<figure class="chart">
      <figcaption><h3>${r("offer.chart.title")}</h3></figcaption>
      <svg viewBox="0 0 ${i.width} ${i.height}" aria-hidden="true" focusable="false">
        ${i.ticks.map(d=>L`<line class=${d.value===0?"axis":"grid"} x1=${i.left} x2=${a} y1=${d.y} y2=${d.y}></line>
            <text x=${i.left-6} y=${d.y+4} text-anchor="end">${o(d.value)}</text>`)}
        ${i.bonuses.map(d=>L`<line class="bonus" x1=${d.x} x2=${d.x} y1=${i.top} y2=${c}></line>`)}
        <path class="line" d=${ut(i.points)}></path>
        ${i.bonuses.map(d=>{let u=i.points[e.months.findIndex(m=>m.month===d.month)];return u?L`<circle class="bonus-dot" cx=${u.x} cy=${u.y} r="3.5"></circle>`:p})}
        ${i.labels.map(d=>L`<text x=${d.x} y=${i.height-6} text-anchor="middle">${d.month}</text>`)}
      </svg>
      <ul class="legend">
        <li>
          <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6H17" style="stroke:var(--primary-color);stroke-width:2;fill:none"></path></svg>${r("offer.chart.line")}
        </li>
        ${i.bonuses.length?l`<li>
              <svg viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="3.5" style="fill:var(--accent-color, #ff9800)"></circle></svg>${r("offer.chart.bonus")}
            </li>`:p}
        <li>${r("offer.chart.axis")}</li>
      </ul>
      <div class="visually-hidden">
        <table>
        <caption>${r("offer.chart.values")}</caption>
        <thead>
          <tr>
            <th scope="col">${r("offer.chart.month")}</th>
            <th scope="col">${r("offer.column.current")}</th>
            <th scope="col">${r("offer.column.offer")}</th>
            <th scope="col">${r("section.bonuses")}</th>
            <th scope="col">${r("offer.chart.cumulative")}</th>
          </tr>
        </thead>
        <tbody>
          ${e.months.map(d=>l`<tr>
              <th scope="row">${d.last?r("offer.result.month_ref",{month:d.month,date:v(d.last,this.locale)}):d.month}</th>
              <td>${this.money(d.current)}</td>
              <td>${this.money(d.offer)}</td>
              <td>${d.bonuses?this.money(d.bonuses):"–"}</td>
              <td>${j(d.cumulative,s,this.locale)}</td>
            </tr>`)}
        </tbody>
        </table>
      </div>
    </figure>`}render(){let e=this.t,r=this.problems(),i=this.status(r);return l`<section class="card section" aria-labelledby="${this.uid}-h">
        <div class="section-head">
          <h2 id="${this.uid}-h">${e("offer.title")}</h2>
          <button @click=${this.back}>${e("action.back")}</button>
        </div>
        <p class="muted" style="margin:0">${e("offer.intro")}</p>
        ${this.renderForm(r)}
      </section>
      <section class="card section" aria-labelledby="${this.uid}-r">
        <div class="section-head">
          <h2 id="${this.uid}-r">${e("offer.result.title")}</h2>
          <span class="muted" role="status" aria-live="polite">${i}</span>
        </div>
        ${this.error?l`<p class="error-text" role="alert">${this.error}</p>`:p}
        ${this.result?this.renderResult(this.result):l`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};M("household-contracts-offer",ur);var pr=class extends R{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=t=>t,this.locale="en"}static{this.styles=[A,E`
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
    `]}render(){let t=this.timeline;if(!t||t.bars.length===0)return l`<p class="muted">${this.t("service.no_contracts")}</p>`;let e=this.t;return l`<div class="scroll" role="group" aria-label=${e("timeline.title")}>
        <div class="track">
          ${t.ticks.map(r=>l`<div class="tick" style="left:${r.left}%;top:76px;height:20px">${r.label}</div>`)}
          <div class="axis"></div>
          ${t.gaps.map(r=>l`<div
              class="gap"
              style="left:${r.left}%;width:${r.width}%"
              title=${e("timeline.gap",{first:v(r.first,this.locale),last:v(r.last,this.locale)})}
            ></div>`)}
          ${t.bars.map(r=>{let i=re(r.supplier,r.tariff),s=`${v(r.start,this.locale)} – ${r.openEnded?e("timeline.open_ended"):v(r.end,this.locale)}`;return l`<button
              class="bar ${r.outcome??""} ${r.openEnded?"open":""}"
              style="left:${r.left}%;width:${r.width}%"
              aria-pressed=${this.selected===r.index?"true":"false"}
              title="${i}, ${s}"
              aria-label="${i}, ${s}"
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
        <span style="--swatch: var(--primary-color)">${e("outcome.none")}</span>
        <span style="--swatch: var(--success-color)">${e("outcome.keep")}</span>
        <span style="--swatch: var(--secondary-text-color)">${e("outcome.switched")}</span>
        <span style="--swatch: var(--warning-color)">${e("outcome.cancelled")}</span>
        <span style="--swatch: var(--error-color)">${e("timeline.gap_legend")}</span>
      </div>`}select(t){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:t},bubbles:!0,composed:!0}))}};M("household-contracts-timeline",pr);var jo={byItem:new Map,general:[]},Yo={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},mr=class extends R{constructor(){super();this.data=new Qt(this);this.reported=[null,null];this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.view="sections"}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},view:{state:!0}}}static{this.styles=[A,E`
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
    `]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let[e,r]=this.reported;(e!==this.data.draft||r!==this.data.original)&&(this.reported=[this.data.draft,this.data.original],this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.view="sections",this.selected=null,this.dialog=null,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=zn(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?Zi(this.validation.findings??[]):jo}openItem(e,r=!1,i){if(!this.draft)return;let s=this.today(),o=i??Ce(this.draft,e),a=e;if(r){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=i??Ti(e.kind,{day:e.kind==="contract"?s:c?.start??s});let d=e.contract!==void 0?this.draft.contracts[e.contract][qe[e.kind]]:this.draft[qe[e.kind]];a={...e,index:d.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:r})}onFormInput(e){let r=this.dialog;!this.draft||r?.type!=="item"||e.detail.problems.length>0||this.data.check(se(this.draft,r.ref,e.detail.item).data)}onFormSubmit(e){let r=this.dialog;if(!this.draft||r?.type!=="item")return;let{data:i,ref:s}=se(this.draft,r.ref,e.detail.item);this.dialog=null,s.kind==="contract"&&(this.selected=s.index),this.setDraft(i)}closeDialog(){this.dialog=null,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let r=xi(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=r.contracts.length?zn(r,this.today()):null),this.setDraft(r)}followUp(e,r){if(!this.draft)return;let{data:i,ref:s}=Ci(this.draft,e,r);this.selected=s.index,this.setDraft(i),this.openItem(s)}startFollowUp(e){this.draft&&(Si(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,r){if(!this.draft||e.contract===void 0)return;let{data:i,ref:s}=Ei(this.draft,e.contract,e.index,r);this.setDraft(i),this.openItem(s)}onOfferTake(e){if(!this.draft)return;let r=e.detail,i=Kt(this.draft,r.contractKey);i!==null&&ji(this.draft,r.contractKey)?this.dialog={type:"offer_end",contract:i,take:r}:this.takeOffer(r)}takeOffer(e,r){if(!this.draft)return;let{data:i,ref:s}=Xi(this.draft,e.contract,e.contractKey,r);this.view="sections",this.selected=s.index,this.setDraft(i),this.openItem(s)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return l`<div class="page"><div class="banner error" role="alert">${O(this.data.loadError,e,Yo)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.placed(),i=this.draft,s=this.selected!==null?i.contracts[this.selected]:void 0,o=this.sectionContext(i);if(this.view==="offer"){let a=this.result;return l`<div class="page">
        ${this.renderHead()} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${i.category}
          .unit=${qt(i.category,a.gas_unit)}
          .meter=${!!a.meter}
          .taxPeriods=${i.tax_periods}
          .today=${a.today}
          .currency=${this.currency()}
          .t=${e}
          .locale=${this.locale}
          @hc-offer-back=${()=>this.view="sections"}
          @hc-offer-take=${this.onOfferTake}
        ></household-contracts-offer>
        ${this.renderDialog(r,o)}
      </div>`}return l`<div class="page">
      ${this.renderHead()} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${ts(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${a=>this.selected=a.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?Es(o,s,this.selected,r):p}
      ${Ts(o,r)} ${Ds(o,r)} ${Ms(o)}
      ${this.renderDialog(r,o)}
    </div>`}renderHead(){let e=this.t,r=this.result,i=this.dirty,s=this.validation?.findings?.length??0,o="";this.data.saving?o=e("status.saving"):i&&this.data.validating?o=e("status.checking"):i&&s>0?o=l`<span class="error-text">${e("status.findings",{count:s})}</span>`:i?o=e("status.unsaved"):this.message&&(o=this.message);let a=r.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${a}</h1>
        <div class="actions">
          <span class="badge">${e(`category.${r.category??Xo(this.draft)}`)}</span>
          ${r.link?.url?l`<a href=${r.link.url}>${e("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${o}</span>
        ${this.view==="sections"&&Bi(r.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${e("offer.action.open")}</button>`:p}
        <button ?disabled=${!i||this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${!i||this.data.saving||this.data.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,r=[];return this.data.stale&&r.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&r.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${O(this.data.validateError,e)}</div>`),r.length?l`${r}`:p}renderFindings(){let e=this.t,r=this.dirty?this.validation?.findings??[]:[];return r.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:r.length})}</h2>
      <ul>
        ${r.map(i=>{let{ref:s}=Vt(i.path??""),o=s?this.describeRef(s):e("findings.service");return l`<li>
            <span>${o}: ${i.message||i.code}</span>
            ${s&&this.draft&&Ce(this.draft,s)?l` <button class="small" @click=${()=>this.showRef(s)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let r=this.t,i=this.draft,s=Ce(i,e),o=r(`kind.${e.kind}`);if(!s)return o;switch(e.kind){case"contract":return`${o} ${Ge(s)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${o} ${r("common.from_date",{date:v(s.valid_from,this.locale)})}`;case"notice":return`${o} ${v(s.effective,this.locale)}`;case"bonus":return`${o} ${s.label}`;case"bill":return`${o} ${v(s.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.currency(),draft:e,result:this.result,balance:this.balance,dirty:this.dirty,open:(r,i,s)=>this.openItem(r,i,s),ask:r=>this.dialog=r,select:r=>this.selected=r,describe:r=>this.describeRef(r),followUp:r=>this.startFollowUp(r),compare:(r,i)=>{this.compare(r,i)},takeAdvance:(r,i)=>this.takeNewAdvance(r,i)}}takeNewAdvance(e,r){let i=this.draft?$s(this.draft,e,r):null;i&&(this.selected=i.contract,this.setDraft(i.data),this.openItem(i.ref))}async compare(e,r){if(!this.draft||!_s(this.draft,e,r))return;this.dialog={type:"compare",contract:e,index:r,result:null};let i=await xs(this.hass,this.serviceId,this.draft,e,r);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===r&&(this.dialog={type:"compare",contract:e,index:r,...i})}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e){let r=this.draft,i=Fe(this.locale);return{category:r.category,taxPeriods:r.tax_periods,periods:e.contract!==void 0?r.contracts[e.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i}}renderDialog(e,r){let i=this.dialog,s=this.t;if(!i||!this.draft)return p;switch(i.type){case"item":{let o=Qi(e.byItem.get(vt(i.ref))??[]),a=s(i.isNew?`dialog.add.${i.ref.kind}`:`dialog.edit.${i.ref.kind}`);return i.ref.kind==="bill"?ws(r,{hass:this.hass,serviceId:this.serviceId,gasUnit:this.result?.gas_unit??null,decimalSign:this.formContext(i.ref).decimalSign,ref:i.ref,item:i.item,heading:a,findings:o,onInput:c=>this.onFormInput(c),onSubmit:c=>this.onFormSubmit(c),onClose:()=>this.closeDialog()}):l`<household-contracts-dialog
          open
          .heading=${a}
          ?wide=${i.ref.kind==="contract"||i.ref.kind==="price_period"}
          @hc-dialog-cancel=${this.closeDialog}
        >
          <household-contracts-item-form
            .kind=${i.ref.kind}
            .item=${i.item}
            .context=${this.formContext(i.ref)}
            .findings=${o}
            .t=${s}
            .submitLabel=${s("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted" style="margin:8px 0 0;font-size:12px">${s("dialog.draft_hint")}</p>
        </household-contracts-dialog>`}case"delete":{let o=_i(this.draft,i.ref),a=Object.entries(o).filter(([,c])=>(c??0)>0).map(([c,d])=>s(`delete.with.${c}`,{count:d??0}));return Ne({heading:s("delete.title"),body:l`<p>${s("delete.question",{item:this.describeRef(i.ref)})}</p>
            ${a.length?l`<p>${s("delete.with_it")}</p><ul>${a.map(c=>l`<li>${c}</li>`)}</ul>`:p}
            <p class="muted">${s("dialog.draft_hint")}</p>`,cancel:s("action.cancel"),confirm:s("action.delete"),onCancel:()=>this.closeDialog(),onConfirm:()=>this.confirmDelete(i.ref)})}case"follow_up":return this.renderDateDialog(s("follow_up.title"),s("follow_up.question",{contract:Ge(this.draft.contracts[i.contract])}),s("follow_up.end"),this.draft.contracts[i.contract].start,o=>{this.dialog=null,this.followUp(i.contract,o)});case"copy_period":{let o=Ce(this.draft,i.ref);return this.renderDateDialog(s("copy.title"),s("copy.question",{date:v(o?.valid_from,this.locale)}),s("field.valid_from"),o?.valid_from??"",a=>{this.dialog=null,this.copyPeriod(i.ref,a)})}case"offer_end":return this.renderDateDialog(s("offer.end.title"),s("offer.end.question",{contract:Ge(this.draft.contracts[i.contract])}),s("follow_up.end"),this.draft.contracts[i.contract].start,o=>{this.dialog=null,this.takeOffer(i.take,o)},Yi(i.take.start));case"compare":return ks(r,i.contract,i.index,i,()=>this.closeDialog());case"preview":return this.renderPreview(i.result,i.error);case"discard":return Ne({heading:s("discard.title"),body:l`<p>${s("discard.question")}</p>`,cancel:s("action.keep_editing"),confirm:s("action.discard"),onCancel:()=>this.closeDialog(),onConfirm:()=>this.discard()});case"reload":return Ne({heading:s("reload.title"),body:l`<p>${s("reload.question")}</p>`,cancel:s("action.cancel"),confirm:s("action.reload"),onCancel:()=>this.closeDialog(),onConfirm:()=>{this.load()}})}}renderDateDialog(e,r,i,s,o,a=""){let c=this.t,d=u=>{u.preventDefault();let m=u.target.querySelector("input");if(!m.value){m.setAttribute("aria-invalid","true"),m.focus();return}o(m.value)};return l`<household-contracts-dialog open .heading=${e} @hc-dialog-cancel=${this.closeDialog}>
      <form @submit=${d} novalidate>
        <p>${r}</p>
        <div class="field">
          <label for="date-input">${i} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${s||Ae} max=${Ie} .value=${a} />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${c("action.cancel")}</button>
          <button type="submit" class="primary">${c("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`}renderPreview(e,r){let i=this.t,s=this.locale,o=()=>{if(r)return l`<p class="error-text" role="alert">${O(r,i)}</p>`;if(!e)return l`<p class="muted" role="status">${i("status.checking")}</p>`;let c=e.findings??[],d=e.changes??[],u=e.deadlines??{},m=e.gaps??[],h=(f,g)=>g&&g.length?l`<h3>${f}</h3><ul>${g.map($=>l`<li>${v($.date,s)}: ${$.title??i(`deadline_kind.${$.kind}`)}</li>`)}</ul>`:p;return l`
        ${c.length?l`<p class="error-text" role="alert">${i("preview.invalid",{count:c.length})}</p>
              <ul>${c.map(f=>l`<li>${f.message||f.code}</li>`)}</ul>`:p}
        <h3>${i("preview.changes")}</h3>
        ${d.length?l`<ul>${d.map(f=>l`<li>${i(`change.${f.change}`)}: ${i(`kind.${f.type}`)}
                ${f.type==="contract"?f.id:f.contract_key?`(${f.contract_key})`:f.type==="tax_period"||f.type==="conversion_period"?v(f.id,s):""}</li>`)}</ul>`:l`<p class="muted">${i("preview.no_changes")}</p>`}
        ${h(i("preview.deadlines_added"),u.added)}
        ${h(i("preview.deadlines_changed"),u.changed)}
        ${h(i("preview.deadlines_removed"),u.removed)}
        ${m.length?l`<h3>${i("preview.gaps")}</h3><ul>${m.map(f=>l`<li>${i(`gap.${f.kind}`)}: ${v(f.first,s)} – ${f.last?v(f.last,s):i("contract.open_ended")}</li>`)}</ul>`:p}
      `},a=!!e?.valid&&!r;return l`<household-contracts-dialog open wide .heading=${i("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${o()}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.data.saving}>${i("action.back")}</button>
        <button class="primary" ?disabled=${!a||this.data.saving||this.data.stale} @click=${this.save}>
          ${this.data.saving?i("status.saving"):i("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function Xo(n){return n?.category??"other"}M("household-contracts-service",mr);var kt=["contracts","costs"],Jo="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Go="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function Ls(n){let t=(n??"").split("/").filter(Boolean)[0];if(!t)return null;try{return decodeURIComponent(t)}catch{return null}}var fr=class extends R{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[A,E`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=bn(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let r=this.hass.language??kn(this.hass);vn(this.loadedLanguage,r)&&(this.loadedLanguage=r,this.loadTranslations(r))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let r=await this.hass.loadBackendTranslation?.("config_panel",G);if(this.loadedLanguage!==e)return;this.localize=r??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=Ls(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(Wr(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),hr(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let r=this.pathOf(this.serviceId);if(e!==r&&this.dirty){this.pendingPath=e;return}hr(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=Ls(e.slice(this.basePath().length))),hr(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!r)return;let i=r.getAttribute("href");if(!Vr(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:r.target}))return;e.preventDefault(),e.stopPropagation();let s=new URL(i,window.location.origin);this.pendingPath=s.pathname+s.search+s.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let r=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!r)return;e.preventDefault();let i=(kt.indexOf(this.tab)+r+kt.length)%kt.length;this.tab=kt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let r=this.t;return l`<div role="tablist" aria-label=${r("panel.title")} @keydown=${this.onTabKey}>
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
        ${this.tab==="costs"?l`<household-contracts-costs .hass=${this.hass} .t=${r} .locale=${e} .narrow=${this.narrow}></household-contracts-costs>`:l`<household-contracts-overview .hass=${this.hass} .t=${r} .locale=${e} .basePath=${this.basePath()}></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=kn(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} title=${e("panel.menu")} @click=${this.toggleMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${Jo}></path></svg>
            </button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${Go}></path></svg>
            </button>`:p}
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
      ${this.pendingPath?Ne({heading:e("leave.title"),body:l`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):p}
    `}};function hr(n,t=!1){t?window.history.replaceState(window.history.state,"",n):window.history.pushState(null,"",n),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:t}}))}M("household-contracts-panel",fr);export{fr as HouseholdContractsPanel,kt as TABS,hr as navigate,Ls as serviceOf};
