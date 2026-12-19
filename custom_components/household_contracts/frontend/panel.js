/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var vt=globalThis,yt=vt.ShadowRoot&&(vt.ShadyCSS===void 0||vt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tn=Symbol(),ir=new WeakMap,je=class{constructor(n,e,r){if(this._$cssResult$=!0,r!==tn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(yt&&n===void 0){let r=e!==void 0&&e.length===1;r&&(n=ir.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),r&&ir.set(e,n))}return n}toString(){return this.cssText}},$t=t=>new je(typeof t=="string"?t:t+"",void 0,tn),_=(t,...n)=>{let e=t.length===1?t[0]:n.reduce((r,i,o)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new je(e,t,tn)},or=(t,n)=>{if(yt)t.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let r=document.createElement("style"),i=vt.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,t.appendChild(r)}},nn=yt?t=>t:t=>t instanceof CSSStyleSheet?(n=>{let e="";for(let r of n.cssRules)e+=r.cssText;return $t(e)})(t):t;var{is:Bo,defineProperty:No,getOwnPropertyDescriptor:Uo,getOwnPropertyNames:qo,getOwnPropertySymbols:Ho,getPrototypeOf:Wo}=Object,xt=globalThis,sr=xt.trustedTypes,Vo=sr?sr.emptyScript:"",zo=xt.reactiveElementPolyfillSupport,Ge=(t,n)=>t,rn={toAttribute(t,n){switch(n){case Boolean:t=t?Vo:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,n){let e=t;switch(n){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},lr=(t,n)=>!Bo(t,n),ar={attribute:!0,type:String,converter:rn,reflect:!1,useDefault:!1,hasChanged:lr};Symbol.metadata??=Symbol("metadata"),xt.litPropertyMetadata??=new WeakMap;var Q=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=ar){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(n,r,e);i!==void 0&&No(this.prototype,n,i)}}static getPropertyDescriptor(n,e,r){let{get:i,set:o}=Uo(this.prototype,n)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);o?.call(this,s),this.requestUpdate(n,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??ar}static _$Ei(){if(this.hasOwnProperty(Ge("elementProperties")))return;let n=Wo(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Ge("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ge("properties"))){let e=this.properties,r=[...qo(e),...Ho(e)];for(let i of r)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let r=new Set(n.flat(1/0).reverse());for(let i of r)e.unshift(nn(i))}else n!==void 0&&e.push(nn(n));return e}static _$Eu(n,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(n.set(r,this[r]),delete this[r]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return or(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,r){this._$AK(n,r)}_$ET(n,e){let r=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,r);if(i!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:rn).toAttribute(e,r.type);this._$Em=n,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(n,e){let r=this.constructor,i=r._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let o=r.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:rn;this._$Em=i;let a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,r,i=!1,o){if(n!==void 0){let s=this.constructor;if(i===!1&&(o=this[n]),r??=s.getPropertyOptions(n),!((r.hasChanged??lr)(o,e)||r.useDefault&&r.reflect&&o===this._$Ej?.get(n)&&!this.hasAttribute(s._$Eu(n,r))))return;this.C(n,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:r,reflect:i,wrapped:o},s){r&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,s??e??this[n]),o!==!0||s!==void 0)||(this._$AL.has(n)||(this.hasUpdated||r||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,o]of r){let{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw n=!1,this._$EM(),r}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Q.elementStyles=[],Q.shadowRootOptions={mode:"open"},Q[Ge("elementProperties")]=new Map,Q[Ge("finalized")]=new Map,zo?.({ReactiveElement:Q}),(xt.reactiveElementVersions??=[]).push("2.1.2");var un=globalThis,cr=t=>t,_t=un.trustedTypes,dr=_t?_t.createPolicy("lit-html",{createHTML:t=>t}):void 0,gr="$lit$",ae=`lit$${Math.random().toFixed(9).slice(2)}$`,br="?"+ae,Ko=`<${br}>`,$e=document,Je=()=>$e.createComment(""),Xe=t=>t===null||typeof t!="object"&&typeof t!="function",pn=Array.isArray,jo=t=>pn(t)||typeof t?.[Symbol.iterator]=="function",on=`[ 	
\f\r]`,Ye=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ur=/-->/g,pr=/>/g,ve=RegExp(`>|${on}(?:([^\\s"'>=/]+)(${on}*=${on}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),mr=/'/g,hr=/"/g,vr=/^(?:script|style|textarea|title)$/i,mn=t=>(n,...e)=>({_$litType$:t,strings:n,values:e}),l=mn(1),Z=mn(2),ba=mn(3),xe=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),fr=new WeakMap,ye=$e.createTreeWalker($e,129);function yr(t,n){if(!pn(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return dr!==void 0?dr.createHTML(n):n}var Go=(t,n)=>{let e=t.length-1,r=[],i,o=n===2?"<svg>":n===3?"<math>":"",s=Ye;for(let a=0;a<e;a++){let c=t[a],d,u,m=-1,h=0;for(;h<c.length&&(s.lastIndex=h,u=s.exec(c),u!==null);)h=s.lastIndex,s===Ye?u[1]==="!--"?s=ur:u[1]!==void 0?s=pr:u[2]!==void 0?(vr.test(u[2])&&(i=RegExp("</"+u[2],"g")),s=ve):u[3]!==void 0&&(s=ve):s===ve?u[0]===">"?(s=i??Ye,m=-1):u[1]===void 0?m=-2:(m=s.lastIndex-u[2].length,d=u[1],s=u[3]===void 0?ve:u[3]==='"'?hr:mr):s===hr||s===mr?s=ve:s===ur||s===pr?s=Ye:(s=ve,i=void 0);let f=s===ve&&t[a+1].startsWith("/>")?" ":"";o+=s===Ye?c+Ko:m>=0?(r.push(d),c.slice(0,m)+gr+c.slice(m)+ae+f):c+ae+(m===-2?a:f)}return[yr(t,o+(t[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),r]},Qe=class t{constructor({strings:n,_$litType$:e},r){let i;this.parts=[];let o=0,s=0,a=n.length-1,c=this.parts,[d,u]=Go(n,e);if(this.el=t.createElement(d,r),ye.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=ye.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(gr)){let h=u[s++],f=i.getAttribute(m).split(ae),b=/([.?@])?(.*)/.exec(h);c.push({type:1,index:o,name:b[2],strings:f,ctor:b[1]==="."?an:b[1]==="?"?ln:b[1]==="@"?cn:Ae}),i.removeAttribute(m)}else m.startsWith(ae)&&(c.push({type:6,index:o}),i.removeAttribute(m));if(vr.test(i.tagName)){let m=i.textContent.split(ae),h=m.length-1;if(h>0){i.textContent=_t?_t.emptyScript:"";for(let f=0;f<h;f++)i.append(m[f],Je()),ye.nextNode(),c.push({type:2,index:++o});i.append(m[h],Je())}}}else if(i.nodeType===8)if(i.data===br)c.push({type:2,index:o});else{let m=-1;for(;(m=i.data.indexOf(ae,m+1))!==-1;)c.push({type:7,index:o}),m+=ae.length-1}o++}}static createElement(n,e){let r=$e.createElement("template");return r.innerHTML=n,r}};function De(t,n,e=t,r){if(n===xe)return n;let i=r!==void 0?e._$Co?.[r]:e._$Cl,o=Xe(n)?void 0:n._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(t),i._$AT(t,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(n=De(t,i._$AS(t,n.values),i,r)),n}var sn=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:r}=this._$AD,i=(n?.creationScope??$e).importNode(e,!0);ye.currentNode=i;let o=ye.nextNode(),s=0,a=0,c=r[0];for(;c!==void 0;){if(s===c.index){let d;c.type===2?d=new Ze(o,o.nextSibling,this,n):c.type===1?d=new c.ctor(o,c.name,c.strings,this,n):c.type===6&&(d=new dn(o,this,n)),this._$AV.push(d),c=r[++a]}s!==c?.index&&(o=ye.nextNode(),s++)}return ye.currentNode=$e,i}p(n){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(n,r,e),e+=r.strings.length-2):r._$AI(n[e])),e++}},Ze=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,r,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=De(this,n,e),Xe(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==xe&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):jo(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&Xe(this._$AH)?this._$AA.nextSibling.data=n:this.T($e.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:r}=n,i=typeof r=="number"?this._$AC(n):(r.el===void 0&&(r.el=Qe.createElement(yr(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new sn(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(n){let e=fr.get(n.strings);return e===void 0&&fr.set(n.strings,e=new Qe(n)),e}k(n){pn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let o of n)i===e.length?e.push(r=new t(this.O(Je()),this.O(Je()),this,this.options)):r=e[i],r._$AI(o),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let r=cr(n).nextSibling;cr(n).remove(),n=r}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},Ae=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,r,i,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(n,e=this,r,i){let o=this.strings,s=!1;if(o===void 0)n=De(this,n,e,0),s=!Xe(n)||n!==this._$AH&&n!==xe,s&&(this._$AH=n);else{let a=n,c,d;for(n=o[0],c=0;c<o.length-1;c++)d=De(this,a[r+c],e,c),d===xe&&(d=this._$AH[c]),s||=!Xe(d)||d!==this._$AH[c],d===p?n=p:n!==p&&(n+=(d??"")+o[c+1]),this._$AH[c]=d}s&&!i&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},an=class extends Ae{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},ln=class extends Ae{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},cn=class extends Ae{constructor(n,e,r,i,o){super(n,e,r,i,o),this.type=5}_$AI(n,e=this){if((n=De(this,n,e,0)??p)===xe)return;let r=this._$AH,i=n===p&&r!==p||n.capture!==r.capture||n.once!==r.once||n.passive!==r.passive,o=n!==p&&(r===p||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},dn=class{constructor(n,e,r){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(n){De(this,n)}};var Yo=un.litHtmlPolyfillSupport;Yo?.(Qe,Ze),(un.litHtmlVersions??=[]).push("3.3.3");var $r=(t,n,e)=>{let r=e?.renderBefore??n,i=r._$litPart$;if(i===void 0){let o=e?.renderBefore??null;r._$litPart$=i=new Ze(n.insertBefore(Je(),o),o,void 0,e??{})}return i._$AI(t),i};var hn=globalThis,k=class extends Q{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=$r(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return xe}};k._$litElement$=!0,k.finalized=!0,hn.litElementHydrateSupport?.({LitElement:k});var Jo=hn.litElementPolyfillSupport;Jo?.({LitElement:k});(hn.litElementVersions??=[]).push("4.2.2");function xr(t){let n=t();return{callWS:e=>t().callWS(e),connection:n.connection,language:n.language}}var ee="household_contracts";function fn(t){let n=t?.code;return typeof n=="string"&&n!==""?n:"unknown_error"}var Xo=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function _r(t,n){return{codes:Object.fromEntries(n.map(e=>[e,`${t}.${e}`])),other:`${t}.other`}}function L(t,n,e={}){let r=fn(t),i=e.codes?.[r];return i?n(i):Xo.includes(r)?n(`error.${r}`):n(e.other??"error.other",{message:Qo(t)})}function Qo(t){return t?.message??String(t)}function wt(t){return t.callWS({type:`${ee}/overview`})}function wr(t,n){return t.callWS({type:`${ee}/service`,service_id:n})}function kt(t){return t.language?{language:t.language}:{}}function kr(t,n,e){return t.callWS({type:`${ee}/validate`,service_id:n,data:e,...kt(t)})}function Cr(t,n,e,r){return t.callWS({type:`${ee}/save`,service_id:n,data:e,revision:r,...kt(t)})}function Sr(t,n){return t.callWS({type:`${ee}/costs`,year:n,...kt(t)})}function Ct(t,n,e,r){return t.callWS({type:`${ee}/compare_bill`,service_id:n,contract_id:e,bill:r,...kt(t)})}function Rr(t,n){return t.connection.subscribeMessage(n,{type:`${ee}/subscribe`})}function T(t,n){customElements.get(t)||customElements.define(t,n)}var Zo="component.household_contracts.config_panel.";function Tr(t){return(n,e)=>(t?t(Zo+n,e):"")||n}function Er(t,n){return!!n&&t!==n}function _e(t,n,e){if(e===1){let r=n.lastIndexOf("."),i=`${n.slice(0,r)}_one${n.slice(r)}`,o=t(i,{count:e});if(o!==i)return o}return t(n,{count:e})}var Me="2000-01-01",Pe="2099-12-31";var gn=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],es=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Dr=new Set(["internet","mobile"]),Ar=["indefinite","fixed","none"],Mr=["days","weeks","months"],Pr=["full","restricted","energy_only","fixed_price"],Fr=["energy_de","telecom_de","window","none"],Lr=["keep","switched","cancelled"],Or=["increase","decrease","terms"],Ir=["unit_price","base_fee","metering","grid_reduction","other_fixed"],ts=["per_day","per_month","per_year"],Br=[1,2,3,6,12];function le(t){return es.has(t)}function Nr(t,n){return t==="gas"?n||"kWh":t==="electricity"||t==="heat"?"kWh":null}function et(t){return t==="unit_price"?["per_unit"]:ts}function St(t){return le(t)?Ir:Ir.filter(n=>n!=="unit_price")}function bn(t){return t?.locale?.language||t?.language||"en"}function v(t,n){if(!t)return"–";let e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function S(t,n,e,r=2){if(t==null||t==="")return"–";let i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return String(t);let o={minimumFractionDigits:Math.min(2,r),maximumFractionDigits:r};n&&(o.style="currency",o.currency=n);try{return new Intl.NumberFormat(e,o).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(i)}}function Rt(t){return new Intl.NumberFormat(t).formatToParts(1.5).find(n=>n.type==="decimal")?.value??"."}function Ur(t,n,e){return S(t,n,e,0).replace(/[.,]00(?=\D*$)/,"")}function we(t,n){return[t,n].filter(Boolean).join(" ")||"–"}function q(t,n){if(t==null||t==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!e)return t;let r=new Intl.NumberFormat(n).formatToParts(1234.5),i=r.find(a=>a.type==="group")?.value??",",o=r.find(a=>a.type==="decimal")?.value??".",s=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${s}${e[3]?o+e[3]:""}`}function tt(t,n="short"){let e=new Intl.DateTimeFormat(t,{month:n,timeZone:"UTC"});return Array.from({length:12},(r,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function de(t,n){return t===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(t/100)}function Fe(t,n,e){if(t===null)return"–";let r=S(Math.abs(t),n,e);return Math.abs(t)<.005?r:`${t>0?"+":"−"}${r}`}function te(t,n,e){if(t===null)return"–";let r=Math.abs(t)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(t);return n?`${i} ${n}`:i}function Hr(t,n){if(!n.dirty||!t||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(t,n.origin)}catch{return!1}return e.origin!==n.origin?!1:qr(e.pathname)!==qr(n.currentPath)}function Wr(t,n,e){return t&&n!==null&&n!==e}function qr(t){return t.length>1&&t.endsWith("/")?t.slice(0,-1):t}var Et=`(max-width: ${599.98}px)`;function Tt(){return typeof matchMedia=="function"&&matchMedia(Et).matches}var j=class{constructor(n){this.narrow=Tt();this.query=null;this.onChange=()=>{let n=Tt();n!==this.narrow&&(this.narrow=n,this.host.requestUpdate())};this.host=n,n.addController(this)}hostConnected(){typeof matchMedia=="function"&&(this.query=matchMedia(Et),this.query.addEventListener("change",this.onChange),window.addEventListener("resize",this.onChange),this.onChange())}hostDisconnected(){this.query?.removeEventListener("change",this.onChange),window.removeEventListener("resize",this.onChange),this.query=null}};var E=_`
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
  @media ${$t(Et)} {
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
`;function G(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function $(t){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):null}function rt(t){return $(t)??0}function D(t){return typeof t=="string"&&t!==""?t:null}function Vr(t){let n=D(t);return n&&n.startsWith("/")&&!n.startsWith("//")&&!n.startsWith("/\\")?n:null}function zr(t,n=4){if(!(t>0))return 1;let e=t/n,r=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(o=>o*r>=e)??10)*r}function Kr(t){let n="",e=!1;for(let r of t){if(!r){e=!1;continue}n+=`${e?"L":"M"}${r.x} ${r.y}`,e=!0}return n}var jr=["energy_water","telecommunication","insurance","other"],xn="electricity_feed_in",_n={contract:0,price:0,meter:0};function wn(t){return le(t)?"energy_water":Dr.has(t)?"telecommunication":t==="insurance"?"insurance":"other"}function B(t,n,e=1){return t===null&&n===null?null:(t??0)+e*(n??0)}function ss(t){return{contract:rt(t.days_without_contract),price:rt(t.days_without_price),meter:rt(t.days_without_meter)}}function Gr(t){return t.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),_n)}function Yr(t){return t.contract+t.price+t.meter>0}function ot(t,n,e=_n){if(!t)return null;let r=$(t.fixed),i=$(t.consumption_costs),o=$(t.bonuses),s=$(t.total)??B(r,i),a=$(t.total_after_bonuses)??(s===null?null:s+(n?1:-1)*(o??0));return{fixed:r,consumptionCosts:i,bonuses:o,total:s,totalAfterBonuses:a,consumption:$(t.consumption),complete:typeof t.complete=="boolean"?t.complete:!Yr(e),missing:e}}function Jr(t,n,e,r,i){let o=$(e)??B(t.total,$(n?.total)),s=o===null||t.total===null?0:o-t.total;return{fixed:B(t.fixed,$(n?.fixed)),consumptionCosts:B(t.consumptionCosts,$(n?.consumption_costs)),bonuses:t.bonuses,total:o,totalAfterBonuses:$(r)??B(t.totalAfterBonuses,s),consumption:B(t.consumption,$(n?.consumption)),complete:i,missing:t.missing}}var st={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:_n};function it(t,n=[]){if(t.every(r=>r===null))return null;let e=st;return t.forEach((r,i)=>{let o=r??{...st,complete:!1},s=n[i]??1;e={fixed:B(e.fixed,o.fixed,s),consumptionCosts:B(e.consumptionCosts,o.consumptionCosts,s),bonuses:B(e.bonuses,o.bonuses),total:B(e.total,o.total,s),totalAfterBonuses:B(e.totalAfterBonuses,o.totalAfterBonuses,s),consumption:B(e.consumption,o.consumption,s),complete:e.complete&&o.complete,missing:Gr([e.missing,o.missing])}}),e}function yn(t,n=[]){return{expectedBonuses:t.reduce((e,r)=>e+r.expectedBonuses,0),year:it(t.map(e=>e.year),n)??st,soFar:it(t.map(e=>e.soFar),n),previous:it(t.map(e=>e.previous),n),previousSoFar:it(t.map(e=>e.previousSoFar),n)}}function It(t){return typeof t=="number"?t:Number(String(t).slice(5,7))}function kn(t,n){let e=t.kind==="mixed"||t.kind==="projected"?t.kind:"actual",r=ss(t),i={...ot(t,n,r)??st,complete:!Yr(r)},o=typeof t.complete=="boolean"?t.complete:i.complete,s=t.projected??null;return{month:It(t.month),kind:e,actual:i,figures:Jr(i,s,t.expected_total,t.expected_total_after_bonuses,o),consumption:B(i.consumption,$(s?.consumption)),projection:s?.projection??null,previous:ot(t.previous,n)}}function as(t,n){let e=t.income??t.category===xn,r=(t.months??[]).map(u=>kn(u,e)).sort((u,m)=>u.month-m.month),i=Gr(r.map(u=>u.actual.missing)),o=t.total??null,s=ot(o,e,i)??it(r.map(u=>u.actual))??st,a=n?Jr(s,o?.projected,o?.expected_total,o?.expected_total_after_bonuses,s.complete):s,c=n?{...s,complete:r.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(t.bonuses_expected??[]).reduce((u,m)=>u+rt(m.amount),0);return{id:t.service_id,name:t.name,category:t.category,group:e?"income":t.group??wn(t.category),unit:t.unit??null,meter:t.meter??r.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:n?$(o?.bonuses_expected)??d:0,soFar:c,previous:ot(o?.previous,e),previousSoFar:n?ot(o?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:$(t.average_unit_price),incompleteMonths:$(t.incomplete_months)??$(o?.incomplete_months)??r.filter(u=>!u.figures.complete).length,months:r}}function Xr(t){let n=!!t.current,e=(t.services??[]).map(h=>as(h,n)),r=(h,f)=>h.name.localeCompare(f.name),i=(h,f)=>({key:h,rows:f.sort(r),...yn(f)}),o=h=>{let f=jr.indexOf(h);return f<0?jr.length:f},s=new Map;for(let h of e.filter(f=>!f.income))s.set(h.group,[...s.get(h.group)??[],h]);let a=[...s.entries()].sort(([h],[f])=>o(h)-o(f)).map(([h,f])=>i(h,f)),c=e.filter(h=>h.income),d=c.length?i("income",c):null,u=yn(a),m=d?yn([u,d],[1,-1]):u;return{year:t.year,today:t.today,currency:t.currency??void 0,current:n,firstYear:Math.min($(t.first_year)??t.year,t.year),blocks:a,income:d,costs:u,net:m,services:e,errors:t.errors??[]}}function H(t,n){return t?n==="after"?t.totalAfterBonuses:t.total:null}function ne(t,n,e){let r=H(t,e),i=H(n,e);if(r===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let o=r-i;return{previous:i,delta:o,percent:Math.abs(i)<.005?null:o/Math.abs(i)*100,complete:!!(t?.complete&&n?.complete)}}function Qr(t,n){let e=[];for(let r=n;r>=Math.min(t,n);r-=1)e.push(r);return e}function A(t,n,e=0,r=!1){if(!n||n.complete)return"";let i=[];return r&&i.push(t("costs.missing.projection")),n.missing.contract&&i.push(_e(t,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(_e(t,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(_e(t,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(_e(t,"costs.missing.months",e)),i.length||i.push(t("costs.missing.other")),`${t("costs.incomplete")}: ${i.join(", ")}`}function Zr(t,n){let e=n?t.services.filter(i=>i.id===n):t.services,r=[];for(let i=1;i<=12;i+=1){let o=0,s=0,a=0,c=null,d=null,u="actual",m=!0;for(let h of e){let f=h.months.find(g=>g.month===i);if(!f)continue;(f.kind==="projected"||f.kind==="mixed"&&u==="actual")&&(u=f.kind),m&&=f.figures.complete,h.income?a+=f.figures.total??0:(o+=f.figures.fixed??0,s+=f.figures.consumptionCosts??0);let b=f.previous?.total;b!=null&&(h.income?d=(d??0)+b:c=(c??0)+b)}e.every(h=>h.income)&&d!==null&&(c=-d),r.push({month:i,fixed:o,consumption:s,income:a,previous:c,kind:u,complete:m})}return r}function ei(t,n=720,e=260){let r=64,i=12,o=24,s=n-r-8,a=e-i-o,c=Math.max(0,...t.map(w=>Math.max(w.fixed+w.consumption,w.previous??0))),d=Math.min(0,...t.map(w=>Math.min(-w.income,w.previous??0))),u=zr(c-d||1),m=Math.max(u,Math.ceil(c/u-1e-9)*u),h=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,f=a/(m-h),b=w=>i+(m-w)*f,g=[];for(let w=Math.ceil(h/u-1e-9)*u;w<=m+u/2;w+=u)g.push({value:O(w)||0,y:O(b(w))});let x=s/12,R=Math.max(4,x*.6),X=t.map((w,se)=>{let y=O(r+se*x+(x-R)/2),C=b(Math.max(0,w.fixed)),F=b(Math.max(0,w.fixed)+Math.max(0,w.consumption));return{month:w.month,x:y,width:O(R),fixed:{y:O(C),height:O(b(0)-C)},consumption:{y:O(F),height:O(C-F)},income:{y:O(b(0)),height:O(b(-Math.max(0,w.income))-b(0))},hatched:w.kind!=="actual",mixed:w.kind==="mixed"}}),Ie=t.map((w,se)=>w.previous===null?null:{x:O(r+se*x+x/2),y:O(b(w.previous))});return{width:n,height:e,left:r,top:i,plotWidth:s,plotHeight:a,zero:O(b(0)),ticks:g,bars:X,line:Ie}}function O(t){return Math.round(t*100)/100}var ls=320,cs=280;var Dt=class{constructor(n){this.measuredWidth=null;this.observer=null;this.observed=null;this.host=n,n.addController(this)}get width(){let n=this.measuredWidth??(Tt()?ls:720);return Math.max(cs,n)}measured(n){let e=Math.round(n);!(e>0)||e===this.measuredWidth||(this.measuredWidth=e,this.host.requestUpdate())}hostUpdated(){let n=this.host.renderRoot.querySelector("figure.chart");n!==this.observed&&(this.observer?.disconnect(),this.observed=n,!(!n||typeof ResizeObserver!="function")&&(this.observer??=new ResizeObserver(e=>{let r=e[e.length-1];r&&this.measured(r.contentRect.width)}),this.observer.observe(n)))}hostDisconnected(){this.observer?.disconnect(),this.observer=null,this.observed=null}};function ti(t){return t>=36?1:t>=24?2:3}var ni=_`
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
`;function Cn(t,n,e,r,i){return n.height<=0?p:Z`<rect class=${r} x=${t} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function At(t,n=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${t} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":p}></rect>
  </svg>`}function ds(){return Z`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function ri(t){let{months:n,t:e,locale:r,currency:i}=t,o=ei(n,t.width),s=tt(r),a=tt(r,"long"),c=g=>S(g,i,r),d=g=>Ur(g,i,r),u=n.some(g=>g.previous!==null),m=n.some(g=>g.kind!=="actual"),h=o.left+o.plotWidth,f=o.plotWidth/12,b=ti(f);return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:t.title})}</figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      <defs>${ds()}</defs>
      ${o.ticks.map(g=>Z`<line class=${g.value===0?"axis":"grid"} x1=${o.left} x2=${h} y1=${g.y} y2=${g.y}></line>
          <text x=${o.left-6} y=${g.y+4} text-anchor="end">${d(g.value)}</text>`)}
      ${o.bars.map((g,x)=>Z`<g>
          ${Cn(g.x,g.fixed,g.width,"fixed",g.hatched)}
          ${Cn(g.x,g.consumption,g.width,"consumption",g.hatched)}
          ${Cn(g.x,g.income,g.width,"income",g.hatched)}
          ${n[x].complete?p:Z`<circle class="incomplete" cx=${g.x+g.width/2} cy=${Math.min(g.consumption.y,g.fixed.y,o.zero)-6} r="3"></circle>`}
          ${x%b===0?Z`<text x=${o.left+x*f+f/2} y=${o.height-6} text-anchor="middle">${s[x]}</text>`:p}
        </g>`)}
      ${u?Z`<path class="previous" d=${Kr(o.line)}></path>
          ${o.line.map(g=>g?Z`<circle class="previous-dot" cx=${g.x} cy=${g.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${At("fixed")}${e("costs.column.fixed")}</li>
      <li>${At("consumption")}${e("costs.column.consumption_costs")}</li>
      ${t.hasIncome?l`<li>${At("income")}${e("costs.income")}</li>`:p}
      ${m?l`<li>${At("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${n.some(g=>!g.complete)?l`<li>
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
          ${t.hasIncome?l`<th scope="col">${e("costs.income")}</th>`:p}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${n.map((g,x)=>l`<tr>
            <th scope="row">${a[x]}</th>
            <td>${c(g.fixed)}</td>
            <td>${c(g.consumption)}</td>
            ${t.hasIncome?l`<td>${c(g.income)}</td>`:p}
            <td>${c(g.previous)}</td>
            <td>${[e(`costs.kind.${g.kind}`),g.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var ii=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function oi(t){return`household-costs-${t}.csv`}function si(t,n){let e=Rt(n),r=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return us(a).replace(".",e);let c=String(a),d=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},o=[ii.join(r)],s=[...t.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of s){let c=a.income??a.category===xn,d=[...a.months??[]].sort((u,m)=>It(u.month)-It(m.month));for(let u of d){let m=kn(u,c),h=u.projected??null,f=String(m.month).padStart(2,"0"),b={year:t.year,month:`${t.year}-${f}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??wn(a.category),kind:m.kind,complete:m.figures.complete?"yes":"no",days:$(u.days),days_without_contract:$(u.days_without_contract),days_without_price:$(u.days_without_price),days_without_meter:$(u.days_without_meter),fixed:m.actual.fixed,consumption_costs:m.actual.consumptionCosts,consumption:m.actual.consumption,unit:a.unit??null,bonuses:m.actual.bonuses,total:m.actual.total,total_after_bonuses:m.actual.totalAfterBonuses,projected_fixed:$(h?.fixed),projected_consumption_costs:$(h?.consumption_costs),projected_consumption:$(h?.consumption),projection:h?.projection??null,expected_total:m.kind==="actual"?null:m.figures.total,expected_total_after_bonuses:m.kind==="actual"?null:m.figures.totalAfterBonuses,previous_total:m.previous?.total??null,previous_total_after_bonuses:m.previous?.totalAfterBonuses??null,currency:t.currency??null};o.push(ii.map(g=>i(b[g])).join(r))}}return`${o.join(`\r
`)}\r
`}function us(t){let n=t.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var ps=/^(\d{4})-(\d{2})-(\d{2})$/;function Le(t){if(typeof t!="string")return!1;let n=ps.exec(t);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===t:!1}function Sn(t){let[n,e,r]=t.split("-").map(Number);return new Date(Date.UTC(n,e-1,r))}function ai(t){return t.toISOString().slice(0,10)}function W(t,n){let e=Sn(t);return e.setUTCDate(e.getUTCDate()+n),ai(e)}function at(t,n){let[e,r,i]=t.split("-").map(Number),o=e*12+(r-1)+n,s=Math.floor(o/12),a=o-s*12,c=new Date(Date.UTC(s,a+1,0)).getUTCDate();return ai(new Date(Date.UTC(s,a,Math.min(i,c))))}function Mt(t,n){return Math.round((Sn(n).getTime()-Sn(t).getTime())/864e5)}function Oe(t=new Date){let n=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${n}-${e}-${r}`}function Rn(...t){let n=null;for(let e of t)e&&(n===null||e>n)&&(n=e);return n}function li(...t){let n=null;for(let e of t)e&&(n===null||e<n)&&(n=e);return n}var ci=_`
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
`;var Be=_`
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
`;var di=["fixed","consumption_costs","bonuses","total"],ms=new Set(["unreadable","meter_unreadable","calculation_failed"]);function Tn(t,n,e){return t?n==="fixed"?t.fixed:n==="consumption_costs"?t.consumptionCosts:n==="bonuses"?t.bonuses:H(t,e):null}var En=class extends k{constructor(){super();this.request=0;this.viewport=new j(this);this.chartWidth=new Dt(this);this.t=e=>e,this.locale="en",this.currentYear=Number(Oe().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[E,Be,ue,ci,ni,_`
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
    `]}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let r=++this.request;this.loading=!0;try{let i=await Sr(this.ws,e);if(r!==this.request)return;this.result=i,this.view=Xr(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(o=>o.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(r!==this.request)return;this.error=i??new Error("unknown")}finally{r===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([si(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),r=URL.createObjectURL(e),i=document.createElement("a");i.href=r,i.download=oi(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),0)}money(e){return S(e,this.view?.currency??this.currency,this.locale)}mark(e){return e?l`<details class="mark"><summary aria-label=${e}>!</summary><span class="mark-note">${e}</span></details>`:p}render(){let e=this.t,r=this.view,i=Qr(r?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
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
      ${this.error?l`<div class="card error-text" role="alert">${L(this.error,e)}</div>`:p}
      ${r&&!this.error?this.renderYear(r):p}
    </div>`}renderYear(e){let r=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${r("costs.no_services")}</p>`;let i=e.services.find(o=>o.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p class="error-heading">${r("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(o=>{let s=ms.has(o.code)?o.code:"other";return l`<li>${r(`costs.error.${s}`,{name:o.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?l`<p class="muted flush">
            ${r("costs.current_note",{date:v(e.today,this.locale)})}
          </p>`:p}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${r("costs.table_title",{year:e.year})}</h2>
        ${this.viewport.narrow?this.renderCards(e):l`<div class="scroll">${this.renderTable(e)}</div>`}
      </section>
      ${i?this.renderMonths(e,i):p}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?r("costs.chart.service",{name:i.name}):r("costs.chart.household")}</h2>
          ${i?l`<button class="small" @click=${()=>this.selected=null}>${r("costs.chart.show_household")}</button>`:p}
        </div>
        ${ri({months:Zr(e,i?.id??null),t:r,locale:this.locale,currency:e.currency,title:i?.name??r("costs.household"),hasIncome:i?i.income:!!e.income,width:this.chartWidth.width})}
      </section>
    `}renderTable(e){let r=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${r("costs.column.service")}</th>
          ${di.map(o=>l`<th class="num" scope="col">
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
              ${te(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:S(a,e.currency,this.locale,4),unit:r.unit??""})}`:p}
            </span>`:p}
        ${r.incompleteMonths?l`<span class="sub">${_e(i,"costs.months.incomplete",r.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,r,r.incompleteMonths,r.income)}
    </tr>`}renderTotalRow(e,r,i,o,s=!1){return l`<tr class=${o}>
      <th class="name" scope="row">${r}</th>
      ${this.renderFigures(e,i,0,s)}
    </tr>`}renderFigures(e,r,i,o){let s=this.t,a=this.basis,c=di.map(m=>{let h=m==="total"?this.mark(A(s,e.current?r.soFar:r.year,i)):p;if(!e.current)return l`<td class="num">${this.money(Tn(r.year,m,a))}${h}</td>`;let f=m==="total"?this.mark(A(s,r.year,i)):p,b=m==="bonuses"?r.expectedBonuses||null:Tn(r.year,m,a),g=b===null?m==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${s(m==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(b)})}${f}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(Tn(r.soFar,m,a))}${h}</span>
        ${g}
      </td>`});if(!e.current){let m=ne(r.year,r.previous,a);return l`${c}
        <td class="num">${this.money(m.previous)}${this.mark(A(s,r.previous))}</td>
        <td class="num">${this.renderDelta(m,o)}</td>`}let d=ne(r.soFar,r.previousSoFar,a),u=ne(r.year,r.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(A(s,r.previousSoFar))}</span>
        <span class="line sub">${s("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(A(s,r.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,o)}</span>
        <span class="line sub expected">${this.renderDelta(u,o)}</span>
      </td>`}renderDelta(e,r=!1,i=!0){let o=this.t;if(e.delta===null)return l`–`;let s=r?-e.delta:e.delta,a=s>.005?"up":s<-.005?"down":"",c=de(e.percent,this.locale);return l`<span class=${a}>${Fe(e.delta,this.view?.currency,this.locale)}${c?` (${c})`:""}</span>${e.complete||!i?p:this.mark(o("costs.comparison_incomplete"))}`}renderCards(e){let r=this.t,i=(o,s,a,c=!1)=>l`
      <li><h3>${s}</h3></li>
      ${o.rows.map(d=>this.renderServiceCard(e,d))}
      ${o.rows.length>1?this.renderTotalCard(e,a,o,c):p}`;return l`<ul class="cost-cards">
      ${e.blocks.map(o=>i(o,r(`costs.group.${o.key}`),r("costs.subtotal",{name:r(`costs.group.${o.key}`)})))}
      ${e.income?i(e.income,r("costs.income"),r("costs.income_total"),!0):p}
      ${e.income?this.renderTotalCard(e,r("costs.household_costs"),e.costs,!1,"total"):p}
      ${e.income?this.renderTotalCard(e,r("costs.income"),e.income,!0,"total"):p}
      ${this.renderTotalCard(e,e.income?r("costs.household_net"):r("costs.household_total"),e.net,!1,"total")}
    </ul>`}renderServiceCard(e,r){let i=this.t,o=this.selected===r.id,s=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice,c=r.meter&&s!==null?`${te(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}${a!==null?` · ${i("costs.average_price",{price:S(a,e.currency,this.locale,4),unit:r.unit??""})}`:""}`:"";return l`<li class="cost-card ${o?"selected":""}">
      <button type="button" class="card-main" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
        <span class="card-primary">${r.name}</span>
        ${c?l`<span class="card-secondary">${c}</span>`:p}
      </button>
      ${this.renderCardFigures(e,r,r.incompleteMonths,r.income)}
    </li>`}renderTotalCard(e,r,i,o,s=""){return l`<li class="cost-card ${s}">
      <span class="card-primary">${r}</span>
      ${this.renderCardFigures(e,i,0,o)}
    </li>`}renderCardFigures(e,r,i,o){let s=this.t,a=this.basis,c=new Set,d=b=>b&&c.add(b),u=(b,g)=>l`<dt>${b}</dt><dd>${g}</dd>`,m=`${s("costs.column.previous")} (${e.year-1})`,h;if(e.current){let b=ne(r.soFar,r.previousSoFar,a),g=ne(r.year,r.previous,a);d(A(s,r.soFar,i)),d(A(s,r.year,i)),d(A(s,r.previousSoFar)),d(A(s,r.previous)),(!b.complete&&b.delta!==null||!g.complete&&g.delta!==null)&&d(s("costs.comparison_incomplete"));let x=H(r.year,a);h=l`${u(`${s("costs.column.total")} ${s("costs.so_far")}`,this.money(H(r.soFar,a)))}
        ${u(s("costs.expected_year_end"),l`<span class="expected">${x===null?"–":this.money(x)}</span>`)}
        ${u(m,l`${this.money(b.previous)}<span class="sub">${s("costs.whole_year",{amount:this.money(g.previous)})}</span>`)}
        ${u(s("costs.column.difference"),l`${this.renderDelta(b,o,!1)}<span class="sub expected">${this.renderDelta(g,o,!1)}</span>`)}`}else{let b=ne(r.year,r.previous,a);d(A(s,r.year,i)),d(A(s,r.previous)),!b.complete&&b.delta!==null&&d(s("costs.comparison_incomplete")),h=l`${u(s("costs.column.total"),this.money(H(r.year,a)))}
        ${u(m,this.money(b.previous))}
        ${u(s("costs.column.difference"),this.renderDelta(b,o,!1))}`}let f=e.current?r.expectedBonuses:0;return l`<dl class="figures">${h}
        ${f?u(s("costs.column.bonuses"),s("costs.expected_bonuses",{amount:this.money(f)})):p}</dl>
      ${c.size?l`<ul class="notes">${[...c].map(b=>l`<li>${b}</li>`)}</ul>`:p}`}renderMonthCard(e,r,i){let o=this.t,s=this.basis,a=r.figures,c=r.kind!=="actual",d=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete,u=ne(a,r.previous,s),m=[A(o,a,0,d),A(o,r.previous),!u.complete&&u.delta!==null?o("costs.comparison_incomplete"):""].filter(Boolean),h=[`${o("costs.column.fixed")} ${this.money(a.fixed)}`,`${o("costs.column.consumption_costs")} ${this.money(a.consumptionCosts)}`,...e.meter?[`${o("costs.column.consumption")} ${te(r.consumption,e.unit,this.locale)}`]:[],...a.bonuses?[`${o("costs.column.bonuses")} ${this.money(a.bonuses)}`]:[]];return l`<li class="cost-card">
      <span class="card-primary ${c?"expected":""}">${i}${c?` (${o(`costs.kind.${r.kind}`)})`:""} · ${this.money(H(a,s))}</span>
      <span class="card-secondary">${h.join(" · ")}</span>
      <dl class="figures">
        <dt>${o("costs.column.previous")}</dt><dd>${this.money(H(r.previous,s))}</dd>
        <dt>${o("costs.column.difference")}</dt><dd>${this.renderDelta(u,e.income,!1)}</dd>
      </dl>
      ${m.length?l`<ul class="notes">${m.map(f=>l`<li>${f}</li>`)}</ul>`:p}
    </li>`}renderMonths(e,r){let i=this.t,o=tt(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${i("costs.months_title",{name:r.name,year:e.year})}</h2>
        <button class="small" @click=${()=>this.selected=null}>${i("costs.close_months")}</button>
      </div>
      ${this.viewport.narrow?l`<ul class="cost-cards">${r.months.map(s=>this.renderMonthCard(r,s,o[s.month-1]))}</ul>`:l`<div class="scroll">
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
      </div>`}
    </section>`}renderMonth(e,r,i){let o=this.t,s=this.basis,a=r.figures,c=r.kind!=="actual",d=c?"num expected":"num",u=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${i}
        ${c?l`<span class="sub expected">${o(`costs.kind.${r.kind}`)}</span>`:p}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${d}>${te(r.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(H(a,s))}${this.mark(A(o,a,0,u))}</td>
      <td class="num">${this.money(H(r.previous,s))}${this.mark(A(o,r.previous))}</td>
      <td class="num">${this.renderDelta(ne(a,r.previous,s),e.income)}</td>
    </tr>`}};T("household-contracts-costs",En);var ui="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",pi="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",mi="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",hi="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",fi="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",ke="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";function M(t){return l`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${t}></path></svg>`}var hs=560,fs=860,In=class extends k{constructor(){super();this.viewport=new j(this);this.heading="",this.open=!1,this.wide=!1,this.compact=!1,this.t=e=>e}static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0},compact:{type:Boolean,reflect:!0},t:{attribute:!1}}}static{this.styles=[E,_`
      dialog {
        background: var(--ha-dialog-surface-background, var(--card-background-color));
        color: var(--primary-text-color);
        border: 0;
        border-radius: var(--ha-dialog-border-radius, 24px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 0;
        width: min(${hs}px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100vh - 32px);
        max-height: calc(100dvh - 32px);
        overflow: hidden;
      }
      /* Only the window is widened: ":host([wide]) dialog" would outrank
         "dialog.full" and leave a wide dialog short of the screen's edge. */
      :host([wide]) dialog.window {
        width: min(${fs}px, calc(100vw - 32px));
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
    `]}get fullScreen(){return this.viewport.narrow&&!this.compact}render(){return l`<dialog class=${this.fullScreen?"full":"window"} aria-labelledby="heading" @cancel=${this.onCancel}>
      <div class="frame">
        <header>
          <h2 id="heading">${this.heading}</h2>
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${M(mi)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>
    </dialog>`}updated(e){if(!e.has("open"))return;let r=this.renderRoot.querySelector("dialog");r&&(this.open&&!r.open&&r.showModal(),!this.open&&r.open&&r.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(e){e.preventDefault(),this.cancel()}cancel(){this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};T("household-contracts-dialog",In);function Ce(t){return l`<household-contracts-dialog open compact .heading=${t.heading} .t=${t.t??(n=>n)} @hc-dialog-cancel=${t.onCancel}>
    ${t.body}
    <button slot="footer" type="button" @click=${t.onCancel}>${t.cancel}</button>
    <button slot="footer" type="button" class=${t.danger?"primary danger":"primary"} @click=${t.onConfirm}>${t.confirm}</button>
  </household-contracts-dialog>`}function Ne(t,n,e){return Ce({heading:t("discard_form.title"),body:l`<p class="flush">${t("discard_form.question")}</p>`,cancel:t("action.keep_editing"),confirm:t("discard_form.confirm"),danger:!0,t,onCancel:n,onConfirm:e})}function gi(t){if(t==null||t==="")return"";let n=typeof t=="number"?t:Number(t);return Number.isFinite(n)?n<0?"back_payment":"refund":""}function lt(t,n){return t===""?null:n==="electricity_feed_in"?t==="refund"?"further_payment":"repayment":t}function Se(t,n,e,r,i,o){let s=lt(gi(t),n);if(s===null)return"–";let a=Math.abs(Number(t)),c=S(a,r,i,o);return a<.005?c:e("billing.balance.directed",{amount:c,direction:e(`billing.direction.${s}`)})}function Pt(t){let n=G(t),e=n?$(n.balance):null;if(!n||e===null)return null;let r=n.warning==="shortfall"||n.warning==="surplus"?n.warning:null;return{balance:e,low:$(n.balance_low),high:$(n.balance_high),advances:$(n.advances),threshold:$(n.warning_threshold),drift:$(n.consumption_drift),warning:r,projection:D(n.projection),assumedPrices:n.assumed_prices===!0,periodStart:D(n.period_start),periodEnd:D(n.period_end)}}var bi="/config/integrations/integration/household_contracts",Dn=class extends k{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[E,ue,_`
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
    `]}connectedCallback(){super.connectedCallback(),this.ws&&!this.result&&this.load()}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await wt(this.ws),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${L(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.result.services??[],i=bs(r);return l`<div class="page">
      <div class="head">
        <p class="muted flush">${e("overview.intro")}</p>
        <a class="button" href=${gs(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${r.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${i.map(([o,s])=>l`<section aria-labelledby="cat-${o}">
          <h2 id="cat-${o}">${e(`category.${o}`)}</h2>
          <div class="grid">${s.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let r=this.t,i=this.locale,o=this.result?.currency??this.currency,s=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(f=>f!=="period_gap"&&f!=="contract_gap").length,u=e.price,m=u?.unit??null,h=Pt(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${f=>this.open(f,e)}>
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
              <dd>${we(s.supplier,s.tariff)}</dd>
              <dt>${r("overview.runs")}</dt>
              <dd>${v(s.start,i)} – ${s.end?v(s.end,i):r("contract.open_ended")}</dd>
              ${s.next_possible_end?l`<dt>${r("overview.next_possible_end")}</dt><dd>${v(s.next_possible_end,i)}</dd>`:p}
              ${s.guarantee_until?l`<dt>${r("contract.guarantee")}</dt><dd>${r("common.until_date",{date:v(s.guarantee_until,i)})}</dd>`:p}`:p}
        ${a?l`<dt>${r("overview.next_deadline")}</dt>
              <dd>${v(a.date,i)}, ${r(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${r("deadline.overdue")}</span>`:p}</dd>`:p}
        ${typeof u?.gross_per_unit=="number"?l`<dt>${r("overview.price_unit")}</dt><dd>${S(u.gross_per_unit,o,i,4)}${m?` / ${m}`:""}</dd>`:p}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${r("overview.price_year")}</dt><dd>${S(u.fixed_per_year,o,i)}</dd>`:p}
        ${h?l`<dt>${r("overview.balance")}</dt>
              <dd>
                ${Se(h.balance,e.category,r,o,i)}
                ${h.low!==null&&h.high!==null?l`<br /><span class="muted">${r("billing.balance.between",{low:Se(h.low,e.category,r,o,i),high:Se(h.high,e.category,r,o,i)})}</span>`:p}
                ${h.warning?l`<br /><span class="badge warning">${r(`billing.warning.${h.warning}`)}</span>`:p}
              </dd>`:p}
      </dl>
    </a>`}open(e,r){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(r.service_id)}`},bubbles:!0,composed:!0})))}};function gs(t){return t?`${bi}#config_entry=${encodeURIComponent(t)}`:bi}function bs(t){let n=new Map;for(let r of t){let i=n.get(r.category)??[];i.push(r),n.set(r.category,i)}let e=r=>{let i=gn.indexOf(r);return i<0?gn.length:i};return[...n.entries()].sort(([r],[i])=>e(r)-e(i)).map(([r,i])=>[r,i.sort((o,s)=>o.name.localeCompare(s.name))])}T("household-contracts-overview",Dn);var vi=/^-?\d+(\.\d+)?$/;function N(t){if(!vi.test(t))return null;let n=t.startsWith("-"),e=n?t.slice(1):t,[r,i=""]=e.split("."),o=BigInt(r+i);return{coef:n?-o:o,scale:i.length}}function pe(t){let n=t.coef<0n,e=(n?-t.coef:t.coef).toString(),r=t.scale;for(;r>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),r-=1;r>0&&e==="0"&&(r=0),e=e.padStart(r+1,"0");let i=e.slice(0,e.length-r),o=e.slice(e.length-r);return(n&&e.replace(/0/g,"")!==""?"-":"")+(o?`${i}.${o}`:i)}function yi(t){let n=N(t);if(n===null)return 0;let e=pe(n),r=e.indexOf(".");return r<0?0:e.length-r-1}function re(t){return 10n**BigInt(t)}function An(t,n,e){let r=t*re(e),i=n;i<0n&&(r=-r,i=-i);let o=r<0n,s=o?-r:r,a=s/i,d=s%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:o?-a:a,scale:e}}function vs(t,n){return t.scale<=n?t:An(t.coef,re(t.scale),n)}function $i(t,n,e=6){let r=N(t),i=N(n);if(r===null||i===null)return null;let o=re(2+i.scale)+i.coef,s=r.coef*o,a=re(r.scale+i.scale+2);return pe(An(s,a,e))}function xi(t,n,e=10){let r=N(t),i=N(n);if(r===null||i===null)return null;let o=re(2+i.scale)+i.coef;if(o===0n)return null;let s=r.coef*re(2+i.scale),a=o*re(r.scale);return pe(An(s,a,e))}function ct(t){let n=t.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let r=n.replace(",","."),i=r.startsWith(".")?`0${r}`:r.replace(/^-\./,"-0.");if(!vi.test(i))return null;let o=N(i);return o===null?null:pe(o)}function _i(t,n){let e=N(t),r=N(n);if(e===null||r===null)return null;let i=Math.max(e.scale,r.scale),o=e.coef*re(i-e.scale),s=r.coef*re(i-r.scale);return o===s?0:o<s?-1:1}function Re(t,n=6){let e=N(t);return e===null?t:pe(vs(e,n))}function ys(t){return t.first_term_end?t.first_term_end:t.minimum_term&&t.start?W(at(t.start,t.minimum_term),-1):null}function U(t){return t.end?t.end:t.renewal==="none"?ys(t):null}function wi(t,n){let e=U(t);return!!(n&&e&&n>e)}function ki(t,n){let e=U(t);return!e||!n.valid_from?!1:(n.in_arrears?at(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}function Lt(t,n){if(!n)return null;let e=null;for(let r of t)r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e?e.rate:null}function me(t,n){let e=t.taxed!==!1;if(t.includes_tax&&t.gross!==void 0)return e?{net:n===null?null:xi(t.gross,n),gross:t.gross}:{net:t.gross,gross:t.gross};let r=t.net??null;return r===null?{net:null,gross:null}:e?{net:r,gross:n===null?null:$i(r,n,6)}:{net:r,gross:r}}function Mn(t){return t.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function Pn(t,n){let e=Mn(t);if(e.length===0)return null;let r=null;for(let i of e)t.contracts[i].start<=n&&(r=i);return r??e[0]}function $s(t,n){if(!t.start||t.start>n)return!1;let e=U(t);return!e||n<=e}function Ot(t,n){let e=null;return t.contracts.forEach((r,i)=>{$s(r,n)&&(e===null||r.start>t.contracts[e].start)&&(e=i)}),e}var Ci=["price_period","notice","bonus","advance","bill"],Ue={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function dt(t){return Ci.includes(t.kind)?`contract:${t.contract}/${t.kind}:${t.index}`:`${t.kind}:${t.index}`}function P(t){return JSON.parse(JSON.stringify(t))}function Bt(t){return Array.isArray(t)?`[${t.map(Bt).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[r])=>e<r?-1:e>r?1:0).map(([e,r])=>`${JSON.stringify(e)}:${Bt(r)}`).join(",")}}`:JSON.stringify(t)??"null"}function Si(t,n){return t===null||n===null?!1:Bt(t)!==Bt(n)}function Ri(t){return{...t,price_periods:t.price_periods??[],notices:t.notices??[],bonuses:t.bonuses??[],advances:t.advances??[],bills:t.bills??[]}}function Ti(t){let n=P(t);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(Ri),n}function Ln(t,n){let e=Ue[n.kind];if(Ci.includes(n.kind)){let r=t.contracts[n.contract??-1];if(!r)throw new RangeError(`no contract ${n.contract}`);return r[e]}return t[e]}function he(t,n){try{return Ln(t,n)[n.index]}catch{return}}function Te(t,n,e){let r=P(t),i=Ln(r,n),o=n.kind==="contract"?Ri(e):e,s=n.index;return s<0||s>=i.length?(i.push(P(o)),s=i.length-1):i[s]=P(o),{data:r,ref:{...n,index:s}}}function Ei(t,n){let e=he(t,n);if(!e)return{};if(n.kind==="contract"){let r=e;return{price_periods:r.price_periods.length,notices:r.notices.length,bonuses:r.bonuses.length,advances:r.advances.length,bills:(r.bills??[]).length}}if(n.kind==="price_period"){let r=e,i=t.contracts[n.contract??-1],o=r.period_id?i.notices.filter(s=>s.period_id===r.period_id).length:0;return{components:r.components.length,linked_notices:o}}return{}}function Ii(t,n){let e=P(t),r=Ln(e,n),[i]=r.splice(n.index,1);if(n.kind==="price_period"&&i){let o=i.period_id;if(o)for(let s of e.contracts[n.contract??-1].notices)s.period_id===o&&(s.period_id=null)}return e}var xs=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Di(t){return!U(t)}function _s(t,n){let e=n??U(t);if(!e)throw new Error("end_required");let r={supplier:t.supplier,start:W(e,1),renewal:t.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of xs){let o=t[i];o!=null&&(r[i]=P(o))}return r}function Ai(t,n,e){let r=P(t),i=r.contracts[n];if(!i)throw new RangeError(`no contract ${n}`);if(!U(i)){if(!e)throw new Error("end_required");i.end=e}let o=_s(i),s=Te(r,{kind:"contract",index:-1},o);return r=s.data,{data:r,ref:s.ref}}function ws(t,n){return{valid_from:n,valid_to:null,components:t.components.map(r=>{let{gross:i,includes_tax:o,...s}=P(r);return r.includes_tax&&r.gross!==void 0?{...s,gross:r.gross,includes_tax:!0}:s})}}function Mi(t,n,e,r){let i=he(t,{kind:"price_period",contract:n,index:e});if(!i)throw new RangeError(`no price period ${e}`);return Te(t,{kind:"price_period",contract:n,index:-1},ws(i,r))}function On(t,n,e){let r=me(t,e);return(n==="gross"?r.gross:r.net)??""}function Pi(t,n,e,r){let i=ct(e);if(i===null)return null;let{net:o,gross:s,includes_tax:a,...c}=t;return ct(On(t,n,r))===i?P(t):n==="gross"&&t.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function Bn(t){let n=P(t);Cs(n);for(let e of n.contracts)for(let r of e.price_periods)r.components=r.components.map(i=>{let{gross:o,includes_tax:s,net:a,...c}=i;return s&&o!==void 0?{...c,gross:o,includes_tax:!0}:a===void 0?c:{...c,net:a}});return n}var ks=["source_ref","lead_days"];function Fn(t){for(let n of ks)delete t[n]}function Cs(t){[...t.tax_periods??[],...t.conversion_periods??[]].forEach(Fn);for(let n of t.contracts??[]){Fn(n);for(let e of[n.price_periods,n.notices,n.bonuses,n.advances,n.bills??[]])(e??[]).forEach(Fn)}}function Fi(t,n){let e=t.trim();return{value:e===""?null:e,problem:n!==void 0&&e.length>n?"text_too_long":null}}function Nt(t){let n=t.trim();return n===""?{value:null,problem:null}:{value:n,problem:Le(n)?null:"invalid_value"}}function Nn(t,n=0,e=Number.MAX_SAFE_INTEGER){let r=t.trim();if(r==="")return{value:null,problem:null};if(!/^\d+$/.test(r))return{value:null,problem:"invalid_value"};let i=Number(r);return{value:i,problem:i<n||i>e?"invalid_value":null}}function ie(t,n){return t==null?"":String(t).replace(".",n)}function qe(t,n="any"){if(t.trim()==="")return{value:null,problem:null};let e=ct(t.trim());if(e===null)return{value:null,problem:"invalid_value"};if(yi(e)>6)return{value:e,problem:"too_many_decimals"};let r=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return n==="min0"&&r&&!i||n==="positive"&&(r||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Ut={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100}],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0}],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",group:"term",type:"select",required:!0,options:Ar},{name:"minimum_term",group:"term",type:"integer",min:1,max:1200},{name:"first_term_end",group:"term",type:"date"},{name:"notice_period",group:"term",type:"duration"},{name:"renewal_notice",group:"term",type:"duration",visible:t=>t.renewal==="indefinite"},{name:"renewal_months",group:"term",type:"integer",min:1,max:1200,visible:t=>t.renewal==="fixed"},{name:"guarantee_type",group:"guarantee",type:"select",options:Pr,empty:!0},{name:"guarantee_until",group:"guarantee",type:"date"},{name:"special_preset",group:"guarantee",type:"select",options:Fr,empty:!0},{name:"special_window",group:"guarantee",type:"duration",visible:t=>t.special_preset==="window"},{name:"billing_first_end",group:"billing",type:"date"},{name:"billing_months",group:"billing",type:"integer",min:1,max:12},{name:"outcome",group:"outcome",type:"select",options:Lr,empty:!0}],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"}],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:Or},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0}],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"}],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:Br},{name:"in_arrears",type:"boolean"}],bill:[]};function Oi(t,n={}){let e=n.day??"";switch(t){case"tax_period":return{valid_from:e,rate:""};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:""};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[]};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null};case"bonus":return{label:"",amount:"",expected:e,received:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1};case"bill":return{period_end:"",total:""}}}function Bi(t,n,e="."){let r={},i=n;for(let o of Ut[t]){let s=i[o.name];switch(o.type){case"boolean":r[o.name]=s===!0;break;case"tristate":r[o.name]=s===!0?"yes":s===!1?"no":"";break;case"decimal":r[o.name]=ie(s,e);break;case"duration":{let a=s;r[o.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"components":break;default:r[o.name]=s==null?"":String(s)}}return r}function Rs(t,n){return t.visible?t.visible(n):!0}function Ni(t,n,e){let r=P(n),i=[],o=(s,a)=>(a.problem&&i.push({field:s,code:a.problem}),a.value);for(let s of Ut[t]){if(s.type==="components")continue;if(!Rs(s,e)){r[s.name]=null;continue}let a=e[s.name];switch(s.type){case"text":r[s.name]=o(s.name,Fi(String(a??""),s.max));break;case"date":r[s.name]=o(s.name,Nt(String(a??"")));break;case"integer":r[s.name]=o(s.name,Nn(String(a??""),s.min,s.max));break;case"decimal":r[s.name]=o(s.name,qe(String(a??"")));break;case"select":{let c=String(a??""),d=s.options?.find(u=>String(u)===c);r[s.name]=c===""?null:d??c;break}case"boolean":r[s.name]=a===!0;break;case"tristate":r[s.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let c=a??{},d=o(s.name,Nn(String(c.number??"")));if(d===null&&String(c.number??"").trim()===""){r[s.name]=null;break}let u=n[s.name];r[s.name]={...u??{},number:d??0,unit:c.unit||"months"};break}}s.required&&(r[s.name]===null||r[s.name]==="")&&(i.some(c=>c.field===s.name)||i.push({field:s.name,code:"required"}))}return{item:r,problems:i}}var Ts=/^([^[\]]+)((?:\[\d+\])*)$/;function qn(t){let n=[];for(let e of t.split(".")){if(e==="")continue;let r=Ts.exec(e);if(!r){n.push({name:e});continue}let i=[...r[2].matchAll(/\[(\d+)\]/g)].map(o=>Number(o[1]));if(i.length===0)n.push({name:r[1]});else{n.push({name:r[1],index:i[0]});for(let o of i.slice(1))n.push({name:"",index:o})}}return n}var qt=Object.fromEntries(Object.entries(Ue).map(([t,n])=>[n,t])),Es=new Set(["net","gross","includes_tax"]);function Ui(t){if(t.length===0)return null;let[n,e]=t;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let r=Es.has(e.name)?"amount":e.name;return`components[${n.index}].${r}`}return n.name}function Ht(t){let n=qn(t),[e,r]=n;if(!e||e.index===void 0||!(e.name in qt))return{ref:null,field:e?e.name:null};let i=qt[e.name];if(i==="contract"&&r&&r.index!==void 0&&r.name in qt){let o=qt[r.name];if(o!=="contract"&&o!=="tax_period"&&o!=="conversion_period")return{ref:{kind:o,contract:e.index,index:r.index},field:Ui(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Ui(n.slice(1))}:{ref:null,field:e.name}}function qi(t){let n=new Map,e=[];for(let r of t){let{ref:i}=Ht(r.path??"");if(i===null){e.push(r);continue}let o=dt(i),s=n.get(o)??[];s.push(r),n.set(o,s)}return{byItem:n,general:e}}function Hi(t){let n=new Map;for(let e of t){let{field:r}=Ht(e.path??""),i=n.get(r)??[];i.push(e),n.set(r,i)}return n}function Wt(t,n,e=!1){let r=dt(n);if(t.byItem.has(r))return!0;if(!e||n.kind!=="contract")return!1;let i=`contract:${n.index}/`;for(let o of t.byItem.keys())if(o.startsWith(i))return!0;return!1}var Is=12;function Vi(t,n,e){let r=Mn(t),i=at(e,Is),o=r.map(y=>{let C=t.contracts[y],F=U(C);return{index:y,start:C.start,end:F??Rn(i,C.start)??i,openEnded:!F,supplier:C.supplier??"",tariff:C.tariff??null,outcome:C.outcome??null,guarantee:C.guarantee_until??null}}),s=[];for(let y of o)s.push(y.start,y.end);let a=new Map;t.contracts.forEach((y,C)=>y.contract_key&&a.set(y.contract_key,C));let c=new Map;t.contracts.forEach((y,C)=>y.contract_id&&c.set(y.contract_id,C));let d=n.filter(y=>!!y.date);for(let y of d)s.push(y.date);let u=li(...s)??e,m=Rn(...s,W(u,30))??W(e,30),h=Math.max(1,Mt(u,m)+1),f=y=>Wi(Mt(u,y)/h*100),b=(y,C)=>Wi((Mt(y,C)+1)/h*100,.4),g=o.map(y=>({index:y.index,start:y.start,end:y.end,openEnded:y.openEnded,left:f(y.start),width:b(y.start,y.end),supplier:y.supplier,tariff:y.tariff,outcome:y.outcome})),x=[];for(let y=1;y<o.length;y+=1){let C=o[y-1];if(C.openEnded)continue;let F=W(C.end,1),en=W(o[y].start,-1);F<=en&&x.push({first:F,last:en,left:f(F),width:b(F,en)})}let R=[];for(let y of o)y.guarantee&&R.push({kind:"guarantee",date:y.guarantee,left:f(y.guarantee),contract:y.index});for(let y of d){let C=(y.contract_id&&c.get(y.contract_id))??(y.contract_key&&a.get(y.contract_key))??null;R.push({kind:y.kind,date:y.date,left:f(y.date),contract:typeof C=="number"?C:null,key:y.key,state:y.state})}let X=[],Ie=Number(u.slice(0,4))+1,w=Number(m.slice(0,4)),se=Math.max(1,Math.ceil((w-Ie+1)/12));for(let y=Ie;y<=w;y+=se)X.push({label:String(y),left:f(`${y}-01-01`)});return{from:u,to:m,bars:g,gaps:x,marks:R,ticks:X,today:e>=u&&e<=m?f(e):null,todayDate:e}}function Wi(t,n=0){return Math.min(100,Math.max(n,Math.round(t*100)/100))}var Vt=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(r=>r!==n&&r!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var He=class{constructor(n){this.timer=null;this.sequence=0;this.answered="";this.running=0;this.request=n.request,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500,this.keyOf=n.keyOf??null}get answeredKey(){return this.answered}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let r=await this.request(n);return e===this.sequence&&this.answer(n,r),r}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let r=await this.request(n);e===this.sequence&&this.answer(n,r)}catch(r){e===this.sequence&&this.onError(r)}finally{this.running-=1}}answer(n,e){this.keyOf&&(this.answered=this.keyOf(n)),this.onResult(e)}};var Ds=3e4,As=3e5,zt=class{constructor(n){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenWs=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=n,n.addController(this),this.validator=new He({request:e=>(this.validating=!0,this.changed(),kr(this.host.ws,this.host.serviceId,Bn(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??Oe()}hostConnected(){this.host.ws&&this.subscribe()}hostUpdate(){this.host.ws!==this.seenWs&&this.host.ws&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenWs=this.host.ws}hostDisconnected(){this.validator.cancel();let n=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,n&&Promise.resolve(n()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let n=this.host.serviceId,e=++this.loadSequence;this.loadedId=n,this.validator.cancel(),this.loadError=null,this.changed();try{let[r,i]=await Promise.all([wr(this.host.ws,n),wt(this.host.ws).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=r,this.balance=Pt(i?.services?.find(o=>o.service_id===n)?.balance),this.original=Ti(r.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new Vt(r.revision),this.changed(),!0)}catch(r){return e!==this.loadSequence||(this.loadError=r??new Error("unknown"),this.changed()),!1}}setDraft(n){this.draft=n,this.candidate=null,this.dirty=Si(this.original,n),this.dirty?this.validator.schedule(n):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(n){this.candidate=n,this.validator.schedule(n)}dropCandidate(){let n=this.candidate!==null;this.candidate=null,!(!n||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let n=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),n===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),n===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let n=this.tracker;this.saving=!0,this.changed(),n.startSave();try{let e=await Cr(this.host.ws,this.host.serviceId,Bn(this.draft),n.revision);return e.saved?(n.saved(e.revision),{kind:"saved",stale:n.isStale}):(n.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return fn(e)==="stale"?(n.rejectedStale(),this.stale=!0,{kind:"stale"}):(n.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let n=await Rr(this.host.ws,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=n,this.subscribeFailures=0):Promise.resolve(n()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let n=Math.min(Ds*2**this.subscribeFailures,As);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.ws&&this.subscribe()},n)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let n=this.host.ws?.connection;!n||n===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),n.addEventListener?.("ready",this.onReady),this.readyConnection=n)}};function zi(t){return(t.advances??[]).length>0||!!t.billing_first_end}var Ms=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],jt=_r("billing.error",Ms);function Ps(t,n){return`${t}.bill_check.${n.replace(/-/g,"")}`}function Ki(t){let n=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(t.key??"");return n?`${n[1]}-${n[2]}-${n[3]}`:Le(t.effective)?t.effective:null}function ji(t,n,e,r){let i=t.contracts[n];if(!i)return{periods:[],unmatched:[]};let o=i.bills??[],s=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(s.map(u=>u.end)),c=s.map(u=>{let m=i.contract_key?Ps(i.contract_key,u.end):null,h=m?r.find(b=>b.key===m):void 0,f=o.findIndex(b=>b.period_end===u.end);return{start:u.start,end:u.end,check:h?h.state??(h.completed?"completed":"open"):null,bill:f<0?null:f}}),d=o.map((u,m)=>({bill:u,i:m})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,m)=>u.bill.period_end<m.bill.period_end?1:u.bill.period_end>m.bill.period_end?-1:u.i-m.i).map(({i:u})=>u);return{periods:c,unmatched:d}}function Gi(t,n){let e=t.contracts.findIndex(r=>n.contract_id&&r.contract_id===n.contract_id||n.contract_key&&r.contract_key===n.contract_key);return e<0?null:e}var Fs=["period_end","billed_from","billed_to","issued","new_advance_from"],Yi=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from"];function Vn(t){return t.category==="gas"&&t.gasUnit==="m³"}function zn(t,n="."){let e=t.balance===null||t.balance===void 0?"":String(t.balance),r=e.startsWith("-");return{period_end:t.period_end??"",billed_from:t.billed_from??"",billed_to:t.billed_to??"",issued:t.issued??"",consumption:ie(t.consumption,n),consumption_unit:t.consumption_unit==="kWh"?"kWh":"m3",total:ie(t.total,n),credits:ie(t.credits,n),advances:ie(t.advances,n),balance:ie(r?e.slice(1):e,n),direction:e===""?"":r?"back_payment":"refund",new_advance:ie(t.new_advance,n),new_advance_from:t.new_advance_from??""}}function fe(t,n,e,r){if(r==null&&!(e in n)){delete t[e];return}t[e]=r??null}function Ji(t,n,e){let r=t,i=P(t),o=[],s=(g,x)=>{o.some(R=>R.field===g)||o.push({field:g,code:x})},a=(g,x)=>(x.problem&&s(g,x.problem),x.value);for(let g of Fs){let x=a(g,Nt(n[g]));g==="period_end"?i[g]=x??"":fe(i,r,g,x)}n.period_end.trim()===""&&s("period_end","required");let c=(g,x,R)=>a(g,qe(x,R)),u=le(e.category)?c("consumption",n.consumption,"min0"):null;fe(i,r,"consumption",We(r.consumption,u)),Vn(e)&&u!==null?fe(i,r,"consumption_unit",n.consumption_unit==="kWh"?"kWh":r.consumption_unit?"m3":null):fe(i,r,"consumption_unit",null);let m=c("total",n.total,"min0");i.total=We(r.total,m)??"",n.total.trim()===""&&s("total","required"),fe(i,r,"credits",We(r.credits,c("credits",n.credits,"min0"))),fe(i,r,"advances",We(r.advances,c("advances",n.advances,"min0")));let h=c("balance",n.balance,"min0");h!==null&&n.direction===""&&s("balance","direction_required");let f=h!==null&&/^0*(\.0*)?$/.test(h),b=h===null?null:n.direction==="back_payment"&&!f?`-${h}`:h;return fe(i,r,"balance",We(r.balance,b)),fe(i,r,"new_advance",We(r.new_advance,c("new_advance",n.new_advance,"positive"))),{bill:i,problems:o}}function We(t,n){return n===null||typeof t!="string"&&typeof t!="number"?n:_i(String(t),n)===0?String(t):n}function Xi(t){return t===null?null:t==="consumption_unit"?"consumption":Yi.includes(t)&&t!=="bill_id"?t:null}function Qi(t){let n=new Map;for(let e of t){let r=qn(e.path??""),i=r[0]?.name==="bill"?r.slice(1):r,o=Xi(i[0]?.name??null),s=n.get(o)??[];s.push(e),n.set(o,s)}return n}function Zi(t){let n=new Map;for(let[e,r]of t){let i=Xi(e);n.set(i,[...n.get(i)??[],...r])}return n}function Kn(t){let n={},e=t;for(let r of Yi){let i=e[r];i!=null&&i!==""&&(n[r]=i)}return n}function eo(t,n,e,r){let i=Kn(t),o=JSON.stringify(i),s=!!e&&n.length===0&&o!==r;return{key:o,request:s?i:null}}function Kt(t){let n=G(t);if(!n)return null;let e=$(n.amount);return e===null?null:{amount:e,percent:$(n.percent)}}function Gt(t){let n=G(t)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=G(n.period),r=G(n.range),i=G(n.own)??{},o=G(n.bill)??{},s=G(n.deviation)??{},a=D(o.consumption_unit);return{valid:!0,today:D(n.today),currency:D(n.currency)??void 0,unit:D(n.unit),period:e?{start:D(e.start),end:D(e.end),matched:e.matched!==!1}:null,range:r&&(D(r.first)||D(r.last))?{first:D(r.first),last:D(r.last),billedDates:r.billed_dates===!0}:null,own:{consumption:$(i.consumption),consumptionKwh:$(i.consumption_kwh),costs:$(i.costs),costsAtBilled:$(i.costs_at_billed_consumption),scale:$(i.scale),scaleRefused:i.scale_refused===!0,advances:$(i.advances),instalments:$(i.instalments),credits:$(i.credits),balance:$(i.balance),balanceAtBilled:$(i.balance_at_billed_consumption),days:$(i.days),daysWithoutPrice:$(i.days_without_price)??0,daysWithoutMeter:$(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:$(o.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:$(o.consumption_in_unit),total:$(o.total),credits:$(o.credits),advances:$(o.advances),balance:$(o.balance),balanceDerived:o.balance_derived===!0},deviation:{consumption:Kt(s.consumption),total:Kt(s.total),advances:Kt(s.advances),balance:Kt(s.balance),consumptionEffect:$(s.consumption_effect),priceEffect:$(s.price_effect)}}}function to(t,n){let e=[];return(le(n)||t.bill.consumption!==null||t.own.consumption!==null)&&e.push({key:"consumption",bill:t.bill.consumptionInUnit??(t.bill.consumptionUnit?null:t.bill.consumption),own:t.own.consumption,deviation:t.deviation.consumption,quantity:!0}),e.push({key:"total",bill:t.bill.total,own:t.own.costs,deviation:t.deviation.total,quantity:!1}),t.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:t.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:t.bill.credits,own:t.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:t.bill.advances,own:t.own.advances,deviation:t.deviation.advances,quantity:!1}),e.push({key:"balance",bill:t.bill.balance,own:t.own.balanceAtBilled??t.own.balance,deviation:t.deviation.balance,quantity:!1}),e}function no(t){let n=[];return(t.period===null||!t.period.matched)&&n.push({key:"unmatched"}),t.range===null&&n.push({key:"no_range"}),t.own.daysWithoutPrice>0&&n.push({key:t.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:t.own.daysWithoutPrice}}),t.own.daysWithoutMeter>0&&n.push({key:t.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:t.own.daysWithoutMeter}}),!t.own.complete&&t.own.daysWithoutPrice===0&&t.own.daysWithoutMeter===0&&t.range!==null&&n.push({key:"incomplete"}),t.bill.balanceDerived&&n.push({key:"balance_derived"}),t.own.scaleRefused&&n.push({key:"scale_refused"}),n}function Ls(t,n){let e=t==null?null:N(String(t)),r=n==null?null:N(String(n));return e!==null&&r!==null&&pe(e)===pe(r)}function Os(t,n){let e=null;for(let r of t.advances??[])r.valid_from&&r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function Bs(t,n){if(!n?.valid_from||!Le(n.valid_from))return t;let e=Number(n.valid_from.slice(8,10)),[r,i]=t.split("-").map(Number),o=new Date(Date.UTC(r,i,0)).getUTCDate();return`${t.slice(0,8)}${String(Math.min(e,o)).padStart(2,"0")}`}function Yt(t,n,e){let r=e.new_advance,i=e.new_advance_from;if(!r||!i||!Le(i))return{state:"none",contract:null,advance:null};let o=Ot(t,i);if(o===null)return{state:"no_contract",contract:null,advance:null};let s=t.contracts[n],a=s?Os(s,e.period_end):null,c={valid_from:Bs(i,a),amount:String(r),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1},d=i.slice(0,7);return{state:(t.contracts[o].advances??[]).some(m=>m.valid_from?.slice(0,7)===d&&Ls(m.amount,r))?"taken":"ready",contract:o,advance:c}}function ro(t,n,e,r){if(!t)return null;if(!t.range)return n("billing.compare.no_own");let i=(c,d)=>c.percent===null?d:`${d} (${de(c.percent,e)})`,o=[],s=t.deviation.balance;s&&s.amount!==null&&o.push(n("billing.compare.line_balance",{amount:i(s,Fe(s.amount,t.currency??r,e))}));let a=t.deviation.consumption;if(a&&a.amount!==null){let c=a.amount,d=te(Math.abs(c),t.unit,e),u=Math.abs(c)<1e-9?d:`${c>0?"+":"−"}${d}`;o.push(n("billing.compare.line_consumption",{amount:i(a,u)}))}return o.length?o.join(" · "):n("billing.compare.line_none")}function io(t){return t.contractSaved?t.pending?"comparing":t.shown&&!t.current?"outdated":!t.shown&&!t.failed?"waiting":null:"contract_unsaved"}function oo(t,n,e){let r=(t.contracts[n]?.bills??[])[e];if(!r)return null;let i=Yt(t,n,r);if(i.state!=="ready"||i.contract===null||!i.advance)return null;let{data:o,ref:s}=Te(t,{kind:"advance",contract:i.contract,index:-1},i.advance);return{data:o,ref:s,contract:i.contract}}function so(t,n,e){let r=t.contracts[n];return!!(r?.contract_id&&(r.bills??[])[e])}async function ao(t,n,e,r,i){let o=e.contracts[r],s=(o.bills??[])[i];try{let a=Gt(await Ct(t,n,o.contract_id,Kn(s)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function lo(t,n){let e=t.t,r=t.draft,i=r.contracts[n.ref.contract??-1];return l`<household-contracts-bill-form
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
    .unit=${Nr(r.category,n.gasUnit)}
    .today=${t.today}
    .heading=${n.heading}
    .submitLabel=${e("action.apply")}
    @hc-form-input=${n.onInput}
    @hc-form-submit=${n.onSubmit}
    @hc-form-cancel=${n.onClose}
  ></household-contracts-bill-form>`}function co(t,n,e,r,i){let o=t.t,s={kind:"bill",contract:n,index:e},a=()=>r.error?l`<p class="error-text" role="alert">${L(r.error,o,jt)}</p>`:r.findings?l`<p class="error-text" role="alert">${o("billing.compare.invalid")}</p>
        <ul>${r.findings.map(c=>l`<li>${c.message||c.code}</li>`)}</ul>`:r.result?l`<household-contracts-bill-comparison
      .view=${r.result}
      .category=${t.draft.category}
      .t=${o}
      .locale=${t.locale}
      .currency=${t.currency}
    ></household-contracts-bill-comparison>`:l`<p class="muted" role="status">${o("billing.status.comparing")}</p>`;return l`<household-contracts-dialog open wide .heading=${o("billing.compare.heading",{bill:t.describe(s)})} .t=${o} @hc-dialog-cancel=${i}>
    ${a()}
    <button slot="footer" class="primary" @click=${i}>${o("billing.action.close")}</button>
  </household-contracts-dialog>`}var pt=8,Ns=0,jn=class extends k{constructor(){super();this.uid=`m${Ns+=1}`;this.focusOnOpen="first";this.onOutside=e=>{e.composedPath().includes(this)||this.close(!1)};this.onViewport=()=>this.close(!1);this.items=[],this.label="",this.open=!1}static{this.properties={items:{attribute:!1},label:{type:String},open:{state:!0}}}static{this.styles=[E,_`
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
        max-width: min(320px, calc(100vw - ${2*pt}px));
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
    `]}render(){let e=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;return l`<button
        type="button"
        class="icon trigger"
        aria-label=${this.label}
        aria-haspopup="menu"
        aria-expanded=${this.open?"true":"false"}
        aria-controls="${this.uid}-menu"
        @click=${this.toggle}
        @keydown=${this.onTriggerKey}
      >${M(hi)}</button>
      <div
        id="${this.uid}-menu"
        class="popup"
        role="menu"
        aria-label=${this.label}
        popover=${e?"manual":p}
        ?hidden=${!this.open}
        @keydown=${this.onMenuKey}
      >
        ${this.items.map((r,i)=>{let o=r.disabled&&r.reason?`${this.uid}-r${i}`:null;return l`<button
            type="button"
            role="menuitem"
            class=${r.danger?"danger":""}
            tabindex="-1"
            aria-disabled=${r.disabled?"true":"false"}
            aria-describedby=${o??p}
            @click=${()=>this.choose(r)}
          >
            <span class="item-label">${r.label}</span>
            ${o?l`<span class="reason" id=${o}>${r.reason}</span>`:p}
          </button>`})}
      </div>`}updated(e){if(!e.has("open"))return;let r=this.popup();if(r)if(this.open){r.showPopover&&!r.matches(":popover-open")&&r.showPopover(),this.place(r);let i=this.menuItems();(this.focusOnOpen==="last"?i[i.length-1]:i[0])?.focus(),window.addEventListener("pointerdown",this.onOutside,!0),window.addEventListener("resize",this.onViewport),window.addEventListener("scroll",this.onViewport,!0)}else r.hidePopover&&r.matches(":popover-open")&&r.hidePopover(),this.unlisten()}disconnectedCallback(){this.unlisten(),super.disconnectedCallback()}unlisten(){window.removeEventListener("pointerdown",this.onOutside,!0),window.removeEventListener("resize",this.onViewport),window.removeEventListener("scroll",this.onViewport,!0)}popup(){return this.renderRoot.querySelector(".popup")}trigger(){return this.renderRoot.querySelector(".trigger")}menuItems(){return[...this.renderRoot.querySelectorAll('[role="menuitem"]')]}place(e){let r=this.trigger()?.getBoundingClientRect();if(!r)return;let i=e.offsetWidth,o=e.offsetHeight,s=Math.max(pt,Math.min(r.right-i,window.innerWidth-i-pt)),a=r.bottom+4,c=a+o>window.innerHeight-pt?Math.max(pt,r.top-o-4):a;e.style.left=`${Math.round(s)}px`,e.style.top=`${Math.round(c)}px`}toggle(){this.open?this.close(!0):this.show("first")}show(e){this.focusOnOpen=e,this.open=!0}close(e){this.open&&(this.open=!1,e&&this.trigger()?.focus())}choose(e){e.disabled||(this.close(!0),e.run())}onTriggerKey(e){(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.show(e.key==="ArrowUp"?"last":"first"))}onMenuKey(e){let r=this.menuItems(),i=r.indexOf(this.renderRoot.querySelector('[role="menuitem"]:focus')),o=-1;switch(e.key){case"ArrowDown":o=(i+1)%r.length;break;case"ArrowUp":o=(i-1+r.length)%r.length;break;case"Home":o=0;break;case"End":o=r.length-1;break;case"Escape":e.preventDefault(),e.stopPropagation(),this.close(!0);return;case"Tab":this.close(!1);return;default:return}e.preventDefault(),r[o]?.focus()}};T("household-contracts-menu",jn);function Y(t,n,e=[]){let r=t.t;return[{label:r("action.edit"),run:()=>t.open(n)},...e,{label:r("action.delete"),run:()=>t.ask({type:"delete",ref:n}),danger:!0}]}function V(t,n){return`${t.t("common.actions")}: ${t.describe(n)}`}function Jt(t,n){return t.length?l`<household-contracts-menu .items=${t} label=${n}></household-contracts-menu>`:p}function z(t,n,e){return t.narrow?qs(e):Us(t,n,e)}function Us(t,n,e){return l`<div class="table-wrap"><table>
    <thead><tr>
      ${n.map(r=>l`<th class=${r.num?"num":""}>${r.hidden?l`<span class="visually-hidden">${r.label}</span>`:r.label}</th>`)}
      <th><span class="visually-hidden">${t.t("common.actions")}</span></th>
    </tr></thead>
    <tbody>
      ${e.map(r=>l`<tr class=${r.cls}>
        ${r.cells.map((i,o)=>{let a=o===r.cells.length-1&&r.span?r.span:1;return l`<td class=${n[o]?.num?"num":""} colspan=${a>1?a:p}>${i}</td>`})}
        <td class="actions-cell">${Jt(r.actions,r.actionsLabel)}</td>
      </tr>`)}
    </tbody>
  </table></div>`}function qs(t){return l`<ul class="cards">
    ${t.map(n=>{let e=l`<span class="card-primary">${n.primary}</span>
        ${n.secondary?l`<span class="card-secondary">${n.secondary}</span>`:p}`;return l`<li class="list-card ${n.cls}">
        ${n.open?l`<button type="button" class="card-main" @click=${n.open}>${e}</button>`:l`<div class="card-main">${e}</div>`}
        ${Jt(n.actions,n.actionsLabel)}
      </li>`})}
  </ul>`}function Ve(t){return we(t.supplier,t.tariff)}function Xt(t){return t.state?t.state:t.completed?"completed":"open"}function I(t,n){return l`<div><dt>${t}</dt><dd>${n}</dd></div>`}function ge(t,n){return t.map((e,r)=>({key:n(e)??"",index:r})).sort((e,r)=>e.key<r.key?-1:e.key>r.key?1:e.index-r.index).map(e=>e.index)}function J(t,n,e=!1){return[Wt(n,t)?"has-findings":"",e?"inactive":""].join(" ").trim()}function K(t,n,e,r,i){return l`<div class="section-head">
    <h3 id=${n}>${e}</h3>
    ${r?l`<button class="small" @click=${r}>${i??t.t("action.add")}</button>`:p}
  </div>`}function uo(t,n,e,r){let i=t.t,o=t.draft?Ot(t.draft,t.today)===e:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
    ${K(t,"bi-h",i("section.billing"))}
    <dl class="terms">
      ${I(i("field.billing_first_end"),n.billing_first_end?v(n.billing_first_end,t.locale):i("billing.from_start"))}
      ${I(i("field.billing_months"),String(n.billing_months??12))}
      ${I(i("billing.last_day"),U(n)?v(U(n),t.locale):i("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${()=>t.open({kind:"contract",index:e},!1,void 0,["billing"])}>${i("action.edit_billing")}</button></div>
    ${o&&t.balance?Hs(t,t.balance):p}
    ${Ws(t,n,e,r)}
  </div>`}function Hs(t,n){let e=t.t,r=t.locale,i=t.currency,o=t.draft?.category??"other",s=a=>Se(a,o,e,i,r);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${e("billing.balance.title")}</h4>
      ${n.warning?l`<span class="badge warning">${e(`billing.warning.${n.warning}`)}</span>`:p}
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
  </div>`}function Ws(t,n,e,r){let i=t.t,o=t.draft,s=n.bills??[];if(!zi(n)&&s.length===0)return p;let a=ji(o,e,t.result?.billing_periods??[],t.result?.deadlines??[]),c=t.locale,d=t.currency,u=(f="")=>t.open({kind:"bill",contract:e,index:-1},!0,{period_end:f,total:""}),m=(f,b,g,x)=>{let R=s[f],X={kind:"bill",contract:e,index:f},Ie=!(R.balance===null||R.balance===void 0||R.balance===""),w=Se(R.balance,o.category,i,d,c,6),se=S(R.total,d,c,6),{items:y,badge:C}=Vs(t,e,f),F=x?l`<span class="badge warning">${i("billing.bills.unmatched")}</span>`:p;return{key:`b${f}`,cls:J(X,r),cells:[l`${b} ${F}`,l`${g} ${C}`,se,w],primary:`${b} · ${se}`,secondary:l`${g}${Ie?` · ${i("billing.bills.balance")} ${w}`:""} ${F} ${C}`,open:()=>t.open(X),actions:y,actionsLabel:V(t,X)}},h=[...a.periods.map(f=>{let b=`${v(f.start,c)} – ${v(f.end,c)}`,g=f.check?i(`deadline_state.${f.check}`):"–";if(f.bill!==null)return m(f.bill,b,g,!1);let x=l`<span class="muted">${i("billing.bills.no_bill")}</span>`;return{key:`p${f.end}`,cls:"",cells:[b,g,x],span:2,primary:b,secondary:l`${g} · ${x}`,actions:[{label:i("billing.action.record"),run:()=>u(f.end)}],actionsLabel:`${i("common.actions")}: ${b}`}}),...a.unmatched.map(f=>m(f,i("billing.bills.ending",{date:v(s[f].period_end,c)}),"–",!0))];return l`<div class="subsection" role="group" aria-labelledby="bills-h">
    <div class="section-head">
      <h4 id="bills-h">${i("billing.bills.title")}</h4>
      <button class="small" @click=${()=>u()}>${i("billing.action.record")}</button>
    </div>
    ${h.length===0?l`<p class="muted flush">${i("billing.bills.none")}</p>`:z(t,[{label:i("billing.bills.period")},{label:i("billing.bills.check")},{label:i("billing.bills.total"),num:!0},{label:i("billing.bills.balance"),num:!0}],h)}
    ${a.unmatched.length?l`<p class="muted fine-print">${i("billing.bills.unmatched_hint")}</p>`:p}
  </div>`}function Vs(t,n,e){let r=t.t,i=t.draft,o=i.contracts[n],s=(o.bills??[])[e],a={kind:"bill",contract:n,index:e},c=Yt(i,n,s),d=[{label:r("billing.action.compare"),run:()=>t.compare(n,e),disabled:!o.contract_id,reason:o.contract_id?void 0:r("billing.status.contract_unsaved")}];c.state!=="none"&&d.push({label:r("billing.action.take"),run:()=>t.takeAdvance(n,e),disabled:c.state!=="ready",reason:c.state==="no_contract"?r("billing.take.no_contract"):c.state==="taken"?r("billing.take.taken"):void 0});let u=c.state==="taken"?l`<span class="badge success">${r("billing.take.taken")}</span>`:c.state==="no_contract"?l`<span class="badge">${r("billing.take.no_contract_short")}</span>`:p;return{items:Y(t,a,d),badge:u}}function po(t,n){if(n.kind!=="bill_check"||Xt(n)!=="open"||!t.draft)return[];let e=Gi(t.draft,n),r=Ki(n);return e===null||!r||(t.draft.contracts[e].bills??[]).some(i=>i.period_end===r)?[]:[{label:t.t("billing.action.record"),run:()=>{t.select(e),t.open({kind:"bill",contract:e,index:-1},!0,{period_end:r,total:""})}}]}function mo(t,n,e,r){let i=t.t,o={kind:"contract",index:e},s=t.locale,a=d=>d?`${d.number} ${i(d.number===1?`unit_one.${d.unit}`:`unit.${d.unit}`)}`:"–",c=n.first_term_end?v(n.first_term_end,s):n.minimum_term?n.minimum_term===1?i("contract.month_one"):i("contract.months",{count:n.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${Ve(n)}</h2>
        <span class="muted">${n.contract_key??i("contract.new_key")}</span>
        ${Wt(r,o)?l` <span class="badge error">${i("findings.badge")}</span>`:p}
        ${n.outcome?l` <span class="badge">${i(`outcome.${n.outcome}`)}</span>`:p}
      </div>
      <div class="actions">
        <button @click=${()=>t.open(o)}>${i("action.edit_contract")}</button>
        ${Jt([{label:i("action.follow_up"),run:()=>t.followUp(e)},{label:i("action.delete_contract"),run:()=>t.ask({type:"delete",ref:o}),danger:!0}],V(t,o))}
      </div>
    </div>
    <dl class="terms">
      ${I(i("field.start"),v(n.start,s))}
      ${I(i("field.end"),n.end?v(n.end,s):i("contract.open_ended"))}
      ${I(i("field.renewal"),i(`option.renewal.${n.renewal}`))}
      ${I(i("contract.term"),c)}
      ${I(i("field.notice_period"),a(n.notice_period))}
      ${n.renewal==="indefinite"?I(i("field.renewal_notice"),a(n.renewal_notice)):p}
      ${n.renewal==="fixed"?I(i("field.renewal_months"),String(n.renewal_months??"–")):p}
      ${I(i("contract.guarantee"),n.guarantee_until?`${n.guarantee_type?i(`option.guarantee_type.${n.guarantee_type}`)+", ":""}${i("common.until_date",{date:v(n.guarantee_until,s)})}`:"–")}
      ${I(i("field.special_preset"),n.special_preset?i(`option.special_preset.${n.special_preset}`):i("option.category_default"))}
    </dl>
    ${zs(t,n,e,r)} ${Ks(t,n,e,r)}
    ${js(t,n,e,r)} ${Gs(t,n,e,r)}
    ${uo(t,n,e,r)}
  </section>`}function zs(t,n,e,r){let i=t.t,o=t.draft?.tax_periods??[],s=t.locale,a=ge(n.price_periods,c=>c.valid_from).map(c=>{let d=n.price_periods[c],u={kind:"price_period",contract:e,index:c},m=wi(n,d.valid_from),h=Lt(o,d.valid_from),f=m?l`<span class="badge">${i("common.inactive")}</span>`:p,b=d.components.map(x=>{let R=me(x,h);return{label:`${x.kind==="other_fixed"&&x.label?x.label:i(`option.component_kind.${x.kind}`)}, ${i(`option.basis.${x.basis}`)}`,gross:R.gross===null?"–":q(R.gross,s),net:R.net===null?"–":q(Re(R.net),s),untaxed:x.taxed===!1}}),g=`${v(d.valid_from,s)} – ${d.valid_to?v(d.valid_to,s):"…"}`;return{key:String(c),cls:J(u,r,m),cells:[l`${v(d.valid_from,s)} ${f}`,d.valid_to?v(d.valid_to,s):"–",l`<ul class="components">
          ${b.map(x=>l`<li>${x.label}: ${i("price.gross")} ${x.gross} / ${i("price.net")} ${x.net}
            ${x.untaxed?l`<span class="badge">${i("price.untaxed")}</span>`:p}</li>`)}
        </ul>`],primary:g,secondary:l`${b.map((x,R)=>l`${R?l`<br />`:p}${x.label}: ${x.gross} ${i("price.gross_short")}${x.untaxed?` (${i("price.untaxed")})`:""}`)}
        ${m?l`<br />${f}`:p}`,open:()=>t.open(u),actions:Y(t,u,[{label:i("action.copy"),run:()=>t.ask({type:"copy_period",ref:u})}]),actionsLabel:V(t,u)}});return l`<div class="section" role="region" aria-labelledby="pp-h">
    ${K(t,"pp-h",i("section.price_periods"),()=>t.open({kind:"price_period",contract:e,index:-1},!0),i("action.add_price_period"))}
    ${a.length===0?l`<p class="muted">${i("common.none")}</p>`:z(t,[{label:i("field.valid_from")},{label:i("field.valid_to")},{label:i("field.components")}],a)}
  </div>`}function Ks(t,n,e,r){let i=t.t,o=t.locale,s=ge(n.notices,a=>a.effective).map(a=>{let c=n.notices[a],d={kind:"notice",contract:e,index:a},u=c.special_cancellation===!0?i("option.yes"):c.special_cancellation===!1?i("option.no"):i("option.default");return{key:String(a),cls:J(d,r),cells:[v(c.received,o),v(c.effective,o),i(`option.kind.${c.kind}`),u],primary:`${i("field.effective")} ${v(c.effective,o)}`,secondary:`${i("field.received")} ${v(c.received,o)} · ${i(`option.kind.${c.kind}`)} · ${i("field.special_cancellation")}: ${u}`,open:()=>t.open(d),actions:Y(t,d),actionsLabel:V(t,d)}});return l`<div class="section" role="region" aria-labelledby="no-h">
    ${K(t,"no-h",i("section.notices"),()=>t.open({kind:"notice",contract:e,index:-1},!0),i("action.add_notice"))}
    ${s.length===0?l`<p class="muted">${i("common.none")}</p>`:z(t,[{label:i("field.received")},{label:i("field.effective")},{label:i("field.kind")},{label:i("field.special_cancellation")}],s)}
  </div>`}function js(t,n,e,r){let i=t.t,o=t.currency,s=t.locale,a=ge(n.bonuses,c=>c.expected).map(c=>{let d=n.bonuses[c],u={kind:"bonus",contract:e,index:c},m=S(d.amount,o,s,6),h=d.received?v(d.received,s):l`<span class="badge warning">${i("bonus.pending")}</span>`;return{key:String(c),cls:J(u,r),cells:[d.label,m,v(d.expected,s),h],primary:`${d.label} · ${m}`,secondary:d.received?`${i("field.expected")} ${v(d.expected,s)} · ${i("field.received")} ${v(d.received,s)}`:l`${i("field.expected")} ${v(d.expected,s)} ${h}`,open:()=>t.open(u),actions:Y(t,u),actionsLabel:V(t,u)}});return l`<div class="section" role="region" aria-labelledby="bo-h">
    ${K(t,"bo-h",i("section.bonuses"),()=>t.open({kind:"bonus",contract:e,index:-1},!0),i("action.add_bonus"))}
    ${a.length===0?l`<p class="muted">${i("common.none")}</p>`:z(t,[{label:i("field.label")},{label:i("field.amount"),num:!0},{label:i("field.expected")},{label:i("field.received")}],a)}
  </div>`}function Gs(t,n,e,r){let i=t.t,o=t.currency,s=t.locale,a=ge(n.advances,c=>c.valid_from).map(c=>{let d=n.advances[c],u={kind:"advance",contract:e,index:c},m=ki(n,d),h=S(d.amount,o,s,6),f=i(`option.interval_months.${d.interval_months??1}`),b=l`${d.in_arrears?l`<span class="badge">${i("advance.in_arrears")}</span>`:p}
      ${m?l`<span class="badge">${i("common.inactive")}</span>`:p}`;return{key:String(c),cls:J(u,r,m),cells:[v(d.valid_from,s),h,f,b],primary:`${i("common.from_date",{date:v(d.valid_from,s)})} · ${h}`,secondary:l`${f} ${b}`,open:()=>t.open(u),actions:Y(t,u),actionsLabel:V(t,u)}});return l`<div class="section" role="region" aria-labelledby="ad-h">
    ${K(t,"ad-h",i("section.advances"),()=>t.open({kind:"advance",contract:e,index:-1},!0),i("action.add_advance"))}
    ${a.length===0?l`<p class="muted">${i("common.none")}</p>`:z(t,[{label:i("field.first_instalment")},{label:i("field.amount"),num:!0},{label:i("field.interval_months")},{label:i("common.state"),hidden:!0}],a)}
  </div>`}function ho(t,n,e,r){if(n)return l`<p class="error-text" role="alert">${L(n,e)}</p>`;if(!t)return l`<p class="muted" role="status">${e("status.checking")}</p>`;let i=t.findings??[],o=t.changes??[],s=t.deadlines??{},a=t.gaps??[],c=(d,u)=>u&&u.length?l`<h3>${d}</h3><ul>${u.map(m=>l`<li>${v(m.date,r)}: ${m.title??e(`deadline_kind.${m.kind}`)}</li>`)}</ul>`:p;return l`
      ${i.length?l`<p class="error-text" role="alert">${e("preview.invalid",{count:i.length})}</p>
            <ul>${i.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <h3>${e("preview.changes")}</h3>
      ${o.length?l`<ul>${o.map(d=>l`<li>${e(`change.${d.change}`)}: ${e(`kind.${d.type}`)}
              ${d.type==="contract"?d.id:d.contract_key?`(${d.contract_key})`:d.type==="tax_period"||d.type==="conversion_period"?v(d.id,r):""}</li>`)}</ul>`:l`<p class="muted">${e("preview.no_changes")}</p>`}
      ${c(e("preview.deadlines_added"),s.added)}
      ${c(e("preview.deadlines_changed"),s.changed)}
      ${c(e("preview.deadlines_removed"),s.removed)}
      ${a.length?l`<h3>${e("preview.gaps")}</h3><ul>${a.map(d=>l`<li>${e(`gap.${d.kind}`)}: ${v(d.first,r)} – ${d.last?v(d.last,r):e("contract.open_ended")}</li>`)}</ul>`:p}
    `}function oe(t,n,e){return n.length===0&&e.length===0?p:l`<ul class="messages" id=${t??p} role="alert">
    ${n.map(r=>l`<li>${r}</li>`)} ${e.map(r=>l`<li>${r.message||r.code}</li>`)}
  </ul>`}function ze(t){return t.own.length>0||t.found.length>0}function mt(t){let n=[ze(t)?`${t.id}-msg`:"",t.help?`${t.id}-help`:""].filter(Boolean);return n.length?n.join(" "):p}function ht(t){return t.help?t.helpVisible?l`<span class="hint" id="${t.id}-help">${t.help}</span>`:l`<span class="hint" id="${t.id}-help" hidden>${t.help}</span>`:p}function Ys(t){let n=t.currentTarget,r=n.getRootNode().getElementById(n.getAttribute("aria-controls")??"");if(!r)return;let i=r.hidden;r.hidden=!i,n.setAttribute("aria-expanded",i?"true":"false")}function Ke(t){return!t.help||t.helpVisible?p:l`<button
    type="button"
    class="icon info"
    aria-label=${t.helpLabel??"?"}
    aria-expanded="false"
    aria-controls="${t.id}-help"
    @click=${Ys}
  >${M(fi)}</button>`}function fo(t){return l`<div class="label-row">
    <label for=${t.id}>${t.label}${t.required?" *":""}</label>${Ke(t)}
  </div>`}function Qt(t){let n=ze(t),e=t.type==="integer"&&t.numberInput!==!1;return l`<div class="field">
    ${fo(t)}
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
      aria-describedby=${mt(t)}
      .value=${t.value}
      @input=${r=>t.onInput(r.target.value)}
    />
    ${ht(t)} ${oe(`${t.id}-msg`,t.own,t.found)}
  </div>`}function go(t){return l`<div class="field">
    ${fo(t)}
    <select
      id=${t.id}
      aria-invalid=${ze(t)?"true":"false"}
      aria-describedby=${mt(t)}
      @change=${n=>t.onChange(n.target.value)}
    >
      ${t.options.map(([n,e])=>l`<option value=${n} ?selected=${t.value===n}>${e}</option>`)}
    </select>
    ${ht(t)} ${oe(`${t.id}-msg`,t.own,t.found)}
  </div>`}function bo(t){let n=ze(t),e={number:t.number,unit:t.unit};return l`<fieldset aria-describedby=${mt(t)}>
    <legend><span class="label-row">${t.label}${t.required?" *":""}${Ke(t)}</span></legend>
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
    ${ht(t)} ${oe(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function vo(t){return l`<div class="field">
    <div class="label-row"><label class="check"
      ><input
        type="checkbox"
        id=${t.id}
        .checked=${t.checked}
        aria-invalid=${ze(t)?"true":"false"}
        aria-describedby=${mt(t)}
        @change=${n=>t.onChange(n.target.checked)}
      />${t.label}</label
    >${Ke(t)}</div>
    ${ht(t)} ${oe(`${t.id}-msg`,t.own,t.found)}
  </div>`}function ft(t){let n=t.invalid??ze(t);return l`<fieldset class="segmented-field" aria-describedby=${mt(t)}>
    <legend class=${t.hideLegend?"visually-hidden":""}>
      <span class="label-row">${t.label}${t.required?" *":""}${t.hideLegend?p:Ke(t)}</span>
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
    ${ht(t)} ${oe(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function Zt(t){return l`<details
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
  </details>`}var Ee=class{constructor(n=[]){this.open=new Map;this.withProblem=new Set;for(let e of n)this.open.set(e,!0)}isOpen(n,e=!1){return e&&!this.withProblem.has(n)?(this.withProblem.add(n),this.open.set(n,!0)):e||this.withProblem.delete(n),this.open.get(n)??!1}set(n,e){this.open.set(n,e)}};var $o=["term","guarantee","billing","outcome"],Js=" · ";function Xs(t,n){let e=n,r=(e?.number??"").trim();if(!r)return null;let i=e?.unit||"months";return`${r} ${t(r==="1"?`unit_one.${i}`:`unit.${i}`)}`}function yo(t,n){return n.trim()==="1"?t("contract.month_one"):t("contract.months",{count:n.trim()})}function xo(t,n,e,r){let i=a=>String(n[a]??"").trim(),o=a=>v(i(a),r),s=[];switch(t){case"term":{i("renewal")&&s.push(e(`option.renewal.${i("renewal")}`)),i("first_term_end")?s.push(e("common.until_date",{date:o("first_term_end")})):i("minimum_term")&&s.push(yo(e,i("minimum_term")));let a=Xs(e,n.notice_period);a&&s.push(e("summary.notice",{period:a}));break}case"guarantee":{let a=i("guarantee_type")?e(`option.guarantee_type.${i("guarantee_type")}`):"";i("guarantee_until")?s.push([a,e("common.until_date",{date:o("guarantee_until")})].filter(Boolean).join(" ")):s.push(a||e("summary.no_guarantee")),i("special_preset")&&s.push(e(`option.special_preset.${i("special_preset")}`));break}case"billing":i("billing_months")&&s.push(e("summary.billing_every",{period:yo(e,i("billing_months"))})),s.push(i("billing_first_end")?e("summary.first_end",{date:o("billing_first_end")}):e("billing.from_start"));break;case"outcome":s.push(i("outcome")?e(`option.outcome.${i("outcome")}`):e("option.not_set"));break}return s.join(Js)}function _o(t,n=et(t)[0]){return{kind:t,basis:n,taxed:!0,label:"",mode:"gross",text:"",edited:!0,open:!0}}function wo(t,n,e){let r=n===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:r,text:On(t,r,n).replace(".",e),edited:!1}}function Gn(t){return{...t.original,kind:t.kind,basis:t.basis,taxed:t.taxed,label:t.kind==="other_fixed"&&t.label.trim()?t.label.trim():null}}function gt(t,n){let e=Gn(t);return t.edited===!1?e:Pi(e,t.mode,t.text,n)}function Yn(t,n){let e=gt(t,n);if(!e)return null;let r=me(e,n);return t.mode==="gross"?r.net:r.gross}function ko(t,n,e,r){if(t.mode===n)return t;let i=Yn(t,e);return{...t,mode:n,text:i===null?t.text:Re(i).replace(".",r)}}function Co(t){return t.text.trim()===""?"required":qe(t.text).problem}function So(t,n){let e=St(t);return e.includes(n)?e:[...e,n]}function Ro(t,n){let e=et(t);return e.includes(n)?e:[...e,n]}function Qs(t,n,e,r,i){let o=t.kind==="other_fixed"&&t.label.trim()?t.label.trim():e(`option.component_kind.${t.kind}`),s=gt(t,n),a="–";if(s){let d=me(s,n),u=t.mode==="net"||!t.taxed?d.net:d.gross;u!==null&&(a=S(Re(u),i,r,6))}let c=t.taxed?e(t.mode==="gross"?"price.gross":"price.net"):e("price.untaxed");return[o,e(`option.basis.${t.basis}`),`${a} ${c}`].join(" · ")}function To(t){let n=t.t;return l`<div class="components-list">
    ${t.rows.map((e,r)=>{let i=t.idOf(r),o=t.messagesOf(r),s=o.amountInvalid||o.own.length>0||o.found.length>0,a=!!e.open||s,c=Yn(e,t.rate),d=u=>t.onChange(r,u);return l`<details
        class="component ${s?"has-problem":""}"
        ?open=${a}
        @toggle=${u=>{let m=u.currentTarget.open;m!==a&&d({open:m})}}
      >
        <summary>
          <span class="component-line">${Qs(e,t.rate,n,t.locale,t.currency)}</span>${M(ke)}
        </summary>
        <div class="component-body" role="group" aria-label=${n("price.component_n",{n:r+1})}>
          <div class="component-grid">
            <div class="field">
              <label for="${i}-kind">${n("field.kind")}</label>
              <select
                id="${i}-kind"
                @change=${u=>{let m=u.target.value,h=et(m);d({kind:m,basis:h.includes(e.basis)?e.basis:h[0]})}}
              >
                ${So(t.category,e.kind).map(u=>l`<option value=${u} ?selected=${e.kind===u}>${n(`option.component_kind.${u}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for="${i}-basis">${n("field.basis")}</label>
              <select id="${i}-basis" @change=${u=>d({basis:u.target.value})}>
                ${Ro(e.kind,e.basis).map(u=>l`<option value=${u} ?selected=${e.basis===u}>${n(`option.basis.${u}`)}</option>`)}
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
            ${ft({id:`${i}-mode`,label:n("field.entry_mode"),own:[],found:[],value:e.taxed?e.mode:"",disabled:!e.taxed,options:[["gross",n("price.gross_short")],["net",n("price.net_short")]],onChange:u=>t.onMode(r,u)})}
          </div>
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?l`${e.mode==="gross"?n("price.net"):n("price.gross")}:
                ${c===null?"–":q(Re(c),t.locale)}`:n("price.untaxed")}</span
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
              ${e.kind==="other_fixed"?l`<div class="field">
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
          ${oe(`${i}-amount-msg`,o.own,o.found)}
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
`;var Zs=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation"]),ea=0,Jn=class extends k{constructor(){super();this.uid=`f${ea+=1}`;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new Ee;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel="",this.heading="",this.wide=!1,this.openGroups=[],this.asking=!1}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},wide:{attribute:!1},openGroups:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0},asking:{state:!0}}}static{this.styles=[E,be,_`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)){if(this.initialized=!0,this.groups=new Ee(this.openGroups),this.values=Bi(this.kind,this.item,this.context.decimalSign),this.kind==="price_period"){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(r=>wo(r,e,this.context.decimalSign))}this.opened=this.snapshot()}}snapshot(){return JSON.stringify([this.values,this.rows.map(e=>[e.kind,e.basis,e.taxed,e.label,e.mode,e.text])])}get dirty(){return this.initialized&&this.snapshot()!==this.opened}rate(e){return Lt(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:r}=Ni(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),o=[];this.rows.forEach((s,a)=>{let c=s.edited===!1?null:Co(s);c&&r.push({field:`components[${a}].amount`,code:c}),o.push(gt(s,i)??Gn(s))}),e.components=o}return{item:e,problems:r}}changed(){let{item:e,problems:r}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:r},bubbles:!0,composed:!0}));let i=this.dirty;i!==this.reportedDirty&&(this.reportedDirty=i,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:i},bubbles:!0,composed:!0})))}setValue(e,r){this.values={...this.values,[e]:r},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.t,r=this.submitted?this.build().problems:[],i=`${this.uid}-form`;return l`<household-contracts-dialog open .heading=${this.heading} .t=${e} ?wide=${this.wide} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${i} @submit=${this.submit} novalidate>
          ${this.renderMessages(this.findings.get(null)??[],[])} ${this.renderFields(r)}
        </form>
        <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${i} class="primary">${this.submitLabel||e("action.apply")}</button>
      </household-contracts-dialog>
      ${this.asking?Ne(e,()=>this.asking=!1,()=>this.cancel()):p}`}renderFields(e){let r=this.t,i=Ut[this.kind].filter(d=>!d.visible||d.visible(this.values)),o=[],s=[],a=()=>{s.length&&o.push(l`<div class="grid">${s}</div>`),s=[]};for(let d of i.filter(u=>!u.group))d.type==="components"?(a(),o.push(this.renderField(d,e))):s.push(this.renderField(d,e));a();let c=$o.filter(d=>i.some(u=>u.group===d)).map(d=>{let u=i.filter(h=>h.group===d),m=u.some(h=>this.hasMessages(h.name,e));return Zt({id:d,title:r(`group.${d}`),summary:xo(d,this.values,r,this.context.locale),open:this.groups.isOpen(d,m),problem:m,onToggle:h=>{this.groups.set(d,h),this.requestUpdate()},content:l`<div class="grid">${u.map(h=>this.renderField(h,e))}</div>`})});return l`${o}${c}`}hasMessages(e,r){if(r.some(i=>i.field===e))return!0;for(let[i,o]of this.findings)if(o.length&&i!==null&&(i===e||i.startsWith(`${e}.`)||i.startsWith(`${e}[`)))return!0;return!1}messagesFor(e,r){return{server:this.findings.get(e)??[],own:r.filter(i=>i.field===e)}}renderMessages(e,r,i){return e.length===0&&r.length===0?p:l`<ul class="messages" id=${i??p} role="alert">
      ${r.map(o=>l`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${e.map(o=>l`<li>${o.message||o.code}</li>`)}
    </ul>`}renderField(e,r){let i=this.t,{server:o,own:s}=this.messagesFor(e.name,r),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:s.map(d=>i(`problem.${d.code}`)),found:o,help:Zs.has(e.name)?i(`help.${e.name}`):void 0,helpLabel:i("action.help")},c=this.values[e.name];switch(e.type){case"components":return this.renderComponents(r);case"boolean":return vo({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:c===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return go({...a,value:String(c??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=c??{number:"",unit:"months"};return bo({...a,number:d.number??"",unit:d.unit,units:Mr.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}default:return Qt({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(c??""),min:e.type==="date"?Me:e.type==="integer"?e.min:void 0,max:e.type==="date"?Pe:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let r=this.t;if(e.type==="tristate")return[["",r("option.default")],["yes",r("option.yes")],["no",r("option.no")]];if(e.name==="period_id"){let o=this.context.periods??[];return[["",r("option.none")],...o.filter(s=>s.period_id).map(s=>[s.period_id,r("notice.period_option",{from:s.valid_from})])]}let i=(e.options??[]).map(o=>[String(o),r(`option.${e.name}.${o}`)]);if(e.empty){let o=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",r(o)])}return i}setRow(e,r){let i=this.rows.slice();i[e]={...i[e],...r},this.rows=i,Object.keys(r).some(o=>o!=="open")&&this.changed()}switchMode(e,r){this.setRow(e,ko(this.rows[e],r,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,_o(St(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((r,i)=>i!==e),this.changed()}rowMessages(e,r){let i=`components[${e}]`,o=this.messagesFor(`${i}.amount`,r),s=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:o.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...s,...o.server],amountInvalid:o.own.length+o.server.length>0}}renderComponents(e){let r=this.t,i=this.rate(this.values),{server:o,own:s}=this.messagesFor("components",e);return l`<fieldset class="components">
      <legend>${r("field.components")}</legend>
      ${i===null?l`<p class="hint">${r("price.no_tax_rate")}</p>`:l`<p class="hint">${r("price.tax_rate",{rate:q(i,this.context.locale)})}</p>`}
      ${To({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,currency:this.context.currency,t:r,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setRow(a,c),onMode:(a,c)=>this.switchMode(a,c),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${r("action.add_component")}</button>
      </div>
      ${this.renderMessages(o,s)}
    </fieldset>`}};T("household-contracts-item-form",Jn);var ta=_`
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
`,Xn=class extends k{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=n=>n,this.locale="en"}static{this.styles=[E,Be,be,ta,_`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(n){return n===null?"–":S(n,this.view?.currency??this.currency,this.locale)}signed(n){return Fe(n,this.view?.currency??this.currency,this.locale)}quantity(n,e,r=!1){if(n===null)return"–";let i=te(Math.abs(n),e,this.locale);return!r||Math.abs(n)<1e-9?n<0?`−${i}`:i:`${n>0?"+":"−"}${i}`}deviation(n,e,r){if(!n||n.amount===null)return"–";let i=e?this.quantity(n.amount,r,!0):this.signed(n.amount);return n.percent===null?i:`${i} (${de(n.percent,this.locale)})`}render(){let n=this.view,e=this.t;if(!n)return p;let r=n.unit,i=to(n,this.category),o=no(n),s=this.locale,a=()=>{if(n.bill.consumptionUnit==="kWh"){let c=this.quantity(n.bill.consumption,"kWh");return n.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(n.bill.consumptionInUnit,r)}`}return this.quantity(n.bill.consumption,r)};return l`
      ${n.range?l`<p class="hint flush">
            ${e(n.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:v(n.range.first,s),last:v(n.range.last,s)})}
            ${n.own.instalments!==null?l` · ${e("billing.compare.instalments",{count:n.own.instalments})}`:p}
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
            ${i.map(c=>{let d=c.key==="consumption"?a():c.key==="balance"?this.signed(c.bill):c.key==="costs_at_billed_consumption"?"":this.money(c.bill),u=c.quantity?n.bill.consumptionUnit==="kWh"&&n.own.consumptionKwh!==null?`${this.quantity(c.own,r)} = ${this.quantity(n.own.consumptionKwh,"kWh")}`:this.quantity(c.own,r):c.key==="balance"?this.signed(c.own):this.money(c.own);return l`<tr>
                <th scope="row">${e(`billing.row.${c.key}`)}${c.key==="balance"&&n.bill.balanceDerived?l` <span class="badge">${e("billing.mark.derived_short")}</span>`:p}</th>
                <td class="num">${d}</td>
                <td class="num">${u}</td>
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
    `}};T("household-contracts-bill-comparison",Xn);var na=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),ra=new Set(["total","credits"]),ia=0,oa=_`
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
`,Qn=class extends k{constructor(){super();this.inputKey="";this.requested=null;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new Ee;this.uid=`b${ia+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.heading="",this.asking=!1,this.form=zn({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new He({request:e=>(this.requested=e,this.pending=!0,Ct(this.ws,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=L(e,this.t,jt)},keyOf:e=>e.key})}static{this.properties={ws:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},form:{state:!0},asking:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[E,be,oa]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=zn(this.item,this.decimalSign),this.opened=JSON.stringify(this.form))}get dirty(){return this.initialized&&JSON.stringify(this.form)!==this.opened}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return Ji(this.item,this.form,this.context)}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r]));let{bill:i,problems:o}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:o},bubbles:!0,composed:!0})),this.schedule(i,o);let s=this.dirty;s!==this.reportedDirty&&(this.reportedDirty=s,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:s},bubbles:!0,composed:!0})))}schedule(e,r){let{key:i,request:o}=eo(e,r,this.contractId,this.comparer.answeredKey);if(this.inputKey=i,o===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:o})}onResult(e){this.pending=!1,this.error=null;let r=Gt(e),i=this.requested?.key??"";if(!r.valid){this.compareFindings=Qi(r.findings);return}this.compareFindings=new Map,this.result=r,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(r=>this.touched.has(r.field)||r.code!=="required")}serverFindings(){let e=Zi(this.findings);for(let[r,i]of this.compareFindings)e.set(r,[...e.get(r)??[],...i]);return e}state(e,r,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:r.filter(o=>o.field===e).map(o=>this.t(o.code==="direction_required"?"billing.problem.direction_required":`problem.${o.code}`)),found:Io(i.get(e)??[]),help:na.has(e)?this.t(`billing.help.${e}`):void 0,helpVisible:ra.has(e),helpLabel:this.t("action.help")}}messages(e,r,i){let o=this.state(e,r,i);return oe(`${o.id}-msg`,o.own,o.found)}invalid(e,r,i){return r.some(o=>o.field===e)||(i.get(e)?.length??0)>0}input(e,r,i,o,s={}){let a=this.state(e,i,o);return Qt({...a,label:s.label??a.label,required:s.required,type:r,value:String(this.form[e]??""),min:r==="date"?s.min??Me:void 0,max:r==="date"?s.max??Pe:void 0,onInput:c=>this.change({[e]:c},e)})}render(){let e=this.t,r=this.problems(),i=this.serverFindings(),o=this.context.category,s=o==="electricity_feed_in",a=W(this.today??Oe(),-1),c=Io(i.get(null)??[]),d=Vn(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,m=`${this.uid}-form`,h=Eo.some(f=>this.invalid(f,r,i));return l`<household-contracts-dialog open wide .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
      <form id=${m} @submit=${this.submit} novalidate>
        ${c.length?l`<ul class="messages" role="alert">${c.map(f=>l`<li>${f.message||f.code}</li>`)}</ul>`:p}
        <p class="hint flush">${e("billing.form.intro")}</p>
        <div class="grid">
          ${this.input("period_end","date",r,i,{required:!0,max:a})}
          ${this.input("total","decimal",r,i,{required:!0,label:e(s?"billing.field.total_feed_in":"billing.field.total")})}
        </div>
        ${this.renderBalance(r,i,s)}
        ${le(o)?l`<div class="grid">
              ${this.input("consumption","decimal",r,i,{label:u?e("billing.field.consumption_in",{unit:u}):e("billing.field.consumption")})}
              ${d?ft({id:`${this.uid}-unit`,label:e("billing.field.consumption_unit"),own:[],found:[],help:e("billing.help.consumption_unit"),helpVisible:!0,value:this.form.consumption_unit==="kWh"?"kWh":"m3",options:[["m3","m³"],["kWh","kWh"]],onChange:f=>this.change({consumption_unit:f==="kWh"?"kWh":"m3"},"consumption")}):p}
            </div>`:p}
        ${Zt({id:"details",title:e("billing.group.details"),summary:this.detailsSummary(s),open:this.groups.isOpen("details",h),problem:h,onToggle:f=>{this.groups.set("details",f),this.requestUpdate()},content:l`<div class="grid">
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
    ${this.asking?Ne(e,()=>this.asking=!1,()=>this.cancel()):p}`}renderBalance(e,r,i){let o=this.t,s=this.context.category,a=this.state("balance",e,r),c=`${this.uid}-balance`,d=this.invalid("balance",e,r),u={...a,help:o(i?"billing.help.balance_feed_in":"billing.help.balance")};return l`<fieldset aria-describedby="${this.uid}-balance-help${d?` ${this.uid}-balance-msg`:""}">
      <legend><span class="label-row">${o("billing.field.balance")}${Ke(u)}</span></legend>
      <div class="amount-row">
        <div class="field">
          <label for=${c}>${o("billing.field.balance_amount")}</label>
          <input
            id=${c}
            inputmode="decimal"
            aria-invalid=${d?"true":"false"}
            .value=${this.form.balance}
            @input=${m=>this.change({balance:m.target.value},"balance")}
          />
        </div>
        ${ft({id:`${this.uid}-direction`,label:o("billing.field.direction"),own:[],found:[],invalid:e.some(m=>m.code==="direction_required"),value:this.form.direction,options:[["refund",o(`billing.direction.${lt("refund",s)}`)],["back_payment",o(`billing.direction.${lt("back_payment",s)}`)]],onChange:m=>this.change({direction:m},"balance")})}
      </div>
      <span class="hint" id="${this.uid}-balance-help" hidden>${u.help}</span>
      ${this.messages("balance",e,r)}
    </fieldset>`}detailsSummary(e){let r=this.t,i=s=>r(s==="advances"&&e?"billing.field.advances_feed_in":`billing.field.${s}`),o=Eo.filter(s=>String(this.form[s]??"").trim()!=="").map(i);return o.length?o.join(" · "):r("summary.none")}renderComparison(){let e=this.t,r=io({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=!!this.result&&this.resultKey!==this.inputKey,o=ro(this.result,e,this.locale,this.currency),s=r?e(`billing.status.${r}`):"",a=l`<span class="compare-title">${e("billing.compare.short")}</span>
      <span class="compare-text">${o??s}</span>
      ${o&&s?l`<span class="hint">${s}</span>`:p}`;return this.result?l`<details class="compare-line ${i?"outdated":""}">
      <summary role="status" aria-live="polite">${a}${M(ke)}</summary>
      ${this.error?l`<p class="error-text flush" role="alert">${this.error}</p>`:p}
      <household-contracts-bill-comparison
        class=${i?"outdated":""}
        .view=${this.result}
        .category=${this.context.category}
        .t=${e}
        .locale=${this.locale}
        .currency=${this.currency}
      ></household-contracts-bill-comparison>
    </details>`:l`<div class="compare-line" role="status" aria-live="polite">
        ${a} ${this.error?l`<span class="error-text" role="alert">${this.error}</span>`:p}
      </div>`}},Eo=["billed_from","billed_to","issued","credits","advances","new_advance","new_advance_from"];function Io(t){let n=new Set;return t.filter(e=>{let r=`${e.code}|${e.message??""}`;return n.has(r)?!1:(n.add(r),!0)})}T("household-contracts-bill-form",Qn);var sa=0,Zn=class extends k{constructor(){super();this.uid=`d${sa+=1}`;this.reportedDirty=!1;this.heading="",this.question="",this.label="",this.min="",this.value="",this.t=e=>e,this.typed=null,this.invalid=!1,this.asking=!1}static{this.properties={heading:{attribute:!1},question:{attribute:!1},label:{attribute:!1},min:{attribute:!1},value:{attribute:!1},t:{attribute:!1},typed:{state:!0},invalid:{state:!0},asking:{state:!0}}}static{this.styles=[E,be]}get dirty(){return this.typed!==null&&this.typed!==this.value}onInput(e){this.typed=e.target.value,this.invalid=!1;let r=this.dirty;r!==this.reportedDirty&&(this.reportedDirty=r,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:r},bubbles:!0,composed:!0})))}submit(e){e.preventDefault();let r=this.typed??this.value;if(!r){this.invalid=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus());return}this.dispatchEvent(new CustomEvent("hc-date-submit",{detail:{value:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=`${this.uid}-form`,i=`${this.uid}-date`;return l`<household-contracts-dialog open .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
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
              min=${this.min||Me}
              max=${Pe}
              .value=${this.typed??this.value}
              @input=${this.onInput}
            />
          </div>
        </form>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${r} class="primary">${e("action.continue")}</button>
      </household-contracts-dialog>
      ${this.asking?Ne(e,()=>this.asking=!1,()=>this.cancel()):p}`}};T("household-contracts-date-dialog",Zn);function Ao(t,n,e,r){let i=r.t,o=r.draft;switch(t.type){case"item":{let s=Hi(n.byItem.get(dt(t.ref))??[]),a=i(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return t.ref.kind==="bill"?lo(e,{ws:r.ws,serviceId:r.serviceId,gasUnit:r.gasUnit,decimalSign:r.formContext(t.ref).decimalSign,ref:t.ref,item:t.item,heading:a,findings:s,onInput:c=>r.formInput(c),onSubmit:c=>r.formSubmit(c),onClose:r.close}):l`<household-contracts-item-form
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
      ></household-contracts-item-form>`}case"delete":{let s=Ei(o,t.ref),a=Object.entries(s).filter(([,c])=>(c??0)>0).map(([c,d])=>i(`delete.with.${c}`,{count:d??0}));return Ce({heading:i("delete.title"),body:l`<p>${i("delete.question",{item:r.describe(t.ref)})}</p>
          ${a.length?l`<p>${i("delete.with_it")}</p><ul>${a.map(c=>l`<li>${c}</li>`)}</ul>`:p}
          <p class="muted">${i("dialog.draft_hint")}</p>`,cancel:i("action.cancel"),confirm:i("action.delete"),danger:!0,t:i,onCancel:r.close,onConfirm:()=>r.confirmDelete(t.ref)})}case"follow_up":return Do(r,{heading:i("follow_up.title"),question:i("follow_up.question",{contract:Ve(o.contracts[t.contract])}),label:i("follow_up.end"),min:o.contracts[t.contract].start,done:s=>r.followUp(t.contract,s)});case"copy_period":{let s=he(o,t.ref);return Do(r,{heading:i("copy.title"),question:i("copy.question",{date:v(s?.valid_from,r.locale)}),label:i("field.valid_from"),min:s?.valid_from??"",done:a=>r.copyPeriod(t.ref,a)})}case"compare":return co(e,t.contract,t.index,t,r.close);case"preview":return aa(r,t.result,t.error);case"discard":return Ce({heading:i("discard.title"),body:l`<p>${i("discard.question")}</p>`,cancel:i("action.keep_editing"),confirm:i("action.discard"),danger:!0,t:i,onCancel:r.close,onConfirm:r.discard});case"reload":return Ce({heading:i("reload.title"),body:l`<p>${i("reload.question")}</p>`,cancel:i("action.cancel"),confirm:i("action.reload"),t:i,onCancel:r.close,onConfirm:r.reload})}}function Do(t,n){return l`<household-contracts-date-dialog
    .heading=${n.heading}
    .question=${n.question}
    .label=${n.label}
    .min=${n.min}
    .value=${n.value??""}
    .t=${t.t}
    @hc-date-submit=${e=>{t.dateDone(),n.done(e.detail.value)}}
    @hc-form-cancel=${t.close}
  ></household-contracts-date-dialog>`}function aa(t,n,e){let r=t.t,i=!!n?.valid&&!e;return l`<household-contracts-dialog open wide .heading=${r("preview.title")} .t=${r} @hc-dialog-cancel=${t.close}>
    <div class="preview">${ho(n,e,r,t.locale)}</div>
    <button slot="footer" @click=${t.close} ?disabled=${t.saving}>${r("action.back")}</button>
    <button slot="footer" class="primary" ?disabled=${!i||t.saving||t.stale} @click=${t.save}>
      ${t.saving?r("status.saving"):r("action.confirm_save")}
    </button>
  </household-contracts-dialog>`}var Mo=_`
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
`;function Po(t,n){let e=t.t,r=t.draft?.tax_periods??[],i=ge(r,o=>o.valid_from).map(o=>{let s=r[o],a={kind:"tax_period",index:o},c=`${q(s.rate,t.locale)} %`;return{key:String(o),cls:J(a,n),cells:[v(s.valid_from,t.locale),c],primary:`${e("common.from_date",{date:v(s.valid_from,t.locale)})} · ${c}`,open:()=>t.open(a),actions:Y(t,a),actionsLabel:V(t,a)}});return l`<section class="card section" aria-labelledby="tax-h">
    ${K(t,"tax-h",e("section.tax_periods"),()=>t.open({kind:"tax_period",index:-1},!0),e("action.add_tax_period"))}
    ${i.length===0?l`<p class="muted">${e("common.none")}</p>`:z(t,[{label:e("field.valid_from")},{label:e("field.rate"),num:!0}],i)}
  </section>`}function Fo(t,n){let e=t.t,r=t.draft,i=r.conversion_periods??[],o=t.result?.gas_unit;if(r.category!=="gas"||o!=="m³"&&i.length===0)return p;let s=ge(i,a=>a.valid_from).map(a=>{let c=i[a],d={kind:"conversion_period",index:a},u=q(c.calorific_value,t.locale),m=q(c.z_number,t.locale);return{key:String(a),cls:J(d,n),cells:[v(c.valid_from,t.locale),u,m],primary:e("common.from_date",{date:v(c.valid_from,t.locale)}),secondary:`${e("field.calorific_value")} ${u} · ${e("field.z_number")} ${m}`,open:()=>t.open(d),actions:Y(t,d),actionsLabel:V(t,d)}});return l`<section class="card section" aria-labelledby="conv-h">
    ${K(t,"conv-h",e("section.conversion_periods"),()=>t.open({kind:"conversion_period",index:-1},!0),e("action.add_conversion_period"))}
    ${s.length===0?l`<p class="muted">${e("common.none")}</p>`:z(t,[{label:e("field.valid_from")},{label:e("field.calorific_value"),num:!0},{label:e("field.z_number"),num:!0}],s)}
  </section>`}function Lo(t){let n=t.t,e=t.locale,i=(t.result?.deadlines??[]).map((o,s)=>{let a=Xt(o),c=o.overdue&&a==="open"?l`<span class="badge error">${n("deadline.overdue")}</span>`:p,d=la(o),u=d?l`<span class="badge warning">${n(`billing.warning.${d}`)}</span>`:p,m=n(`deadline_kind.${o.kind}`),h=`${n(`deadline_state.${a}`)}${o.decision?`, ${n(`outcome.${o.decision}`)}`:""}`,f=o.remind_on?v(o.remind_on,e):"–",b=v(o.date,e);return{key:String(s),cls:a!=="open"?"inactive":"",cells:[l`${b} ${c}`,l`${m} ${u}`,o.contract_key??"–",f,h],primary:l`${b} · ${m}`,secondary:l`${h}${o.remind_on?` · ${n("deadline.remind_on")} ${f}`:""}${o.contract_key?` · ${o.contract_key}`:""} ${c} ${u}`,actions:po(t,o),actionsLabel:`${n("common.actions")}: ${m} ${b}`}});return l`<section class="card section" aria-labelledby="dl-h">
    ${K(t,"dl-h",n("section.deadlines"))}
    <p class="muted">${n("deadlines.read_only")}</p>
    ${t.dirty?l`<p class="muted">${n("deadlines.saved_state")}</p>`:p}
    ${i.length===0?l`<p class="muted">${n("common.none")}</p>`:z(t,[{label:n("deadline.date")},{label:n("deadline.kind")},{label:n("deadline.contract")},{label:n("deadline.remind_on")},{label:n("deadline.state")}],i)}
  </section>`}function la(t){let n=t.balance_direction;return t.kind==="advance_check"&&(n==="shortfall"||n==="surplus")?n:null}var ca=5,er=class extends k{constructor(){super();this.viewport=new j(this);this.timeline=null,this.selected=null,this.t=e=>e,this.locale="en",this.shown=null}static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},shown:{state:!0}}}static{this.styles=[E,ue,_`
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
    `]}render(){let e=this.timeline;if(!e||e.bars.length===0)return l`<p class="muted">${this.t("service.no_contracts")}</p>`;let r=this.t,i=this.viewport.narrow,o=i?Math.ceil(e.ticks.length/ca):1,s=e.ticks.filter((c,d)=>d%o===0),a=this.shownText(e);return l`<div class="scroll" role="group" aria-label=${r("timeline.title")}>
        <div class="track ${i?"fit":""}">
          ${s.map(c=>l`<div class="tick" style="left:${c.left}%">${c.label}</div>`)}
          <div class="axis"></div>
          ${e.gaps.map((c,d)=>this.markButton(`g${d}`,"gap",`left:${c.left}%;width:${c.width}%`,this.gapText(c.first,c.last)))}
          ${e.bars.map(c=>{let d=we(c.supplier,c.tariff),u=i&&c.supplier||d,m=`${v(c.start,this.locale)} – ${c.openEnded?r("timeline.open_ended"):v(c.end,this.locale)}`;return l`<button
              class="bar ${c.outcome??""} ${c.openEnded?"open":""}"
              style="left:${c.left}%;width:${c.width}%"
              aria-pressed=${this.selected===c.index?"true":"false"}
              aria-label="${d}, ${m}"
              @click=${()=>this.select(c.index)}
            >
              ${u}
            </button>`})}
          ${e.marks.map((c,d)=>this.markButton(`m${d}`,`mark ${c.kind==="guarantee"?"guarantee":c.state==="open"?"open-deadline":""}`,`left:${c.left}%`,this.markText(c)))}
          ${e.today!==null?this.markButton("today","today",`left:${e.today}%`,r("timeline.today_date",{date:v(e.todayDate,this.locale)})):p}
        </div>
      </div>
      ${a?l`<p class="mark-text" role="status">${a}</p>`:p}
      ${this.renderMarkList(e)}
      <ul class="legend" aria-label=${r("timeline.legend")}>
        <li class="swatch-none">${r("outcome.none")}</li>
        <li class="swatch-keep">${r("outcome.keep")}</li>
        <li class="swatch-switched">${r("outcome.switched")}</li>
        <li class="swatch-cancelled">${r("outcome.cancelled")}</li>
        <li class="swatch-gap">${r("timeline.gap_legend")}</li>
      </ul>`}markText(e){let r=this.t,i=e.kind==="guarantee"?r("timeline.guarantee_end"):r(`deadline_kind.${e.kind}`),o=e.kind!=="guarantee"&&e.state?` (${r(`deadline_state.${e.state}`)})`:"";return`${i}: ${v(e.date,this.locale)}${o}`}gapText(e,r){return this.t("timeline.gap",{first:v(e,this.locale),last:v(r,this.locale)})}markButton(e,r,i,o){let s=this.shown===e;return l`<button
      type="button"
      class=${r}
      style=${i}
      aria-label=${o}
      aria-pressed=${s?"true":"false"}
      @click=${()=>this.shown=s?null:e}
    ></button>`}shownText(e){let r=this.shown;if(!r)return null;if(r==="today")return e.today===null?null:this.t("timeline.today_date",{date:v(e.todayDate,this.locale)});let i=Number(r.slice(1));if(r.startsWith("g")){let s=e.gaps[i];return s?this.gapText(s.first,s.last):null}let o=e.marks[i];return o?this.markText(o):null}renderMarkList(e){let r=this.selected;if(r===null)return p;let i=e.marks.filter(a=>a.contract===r).sort((a,c)=>a.date<c.date?-1:a.date>c.date?1:0);if(i.length===0)return p;let o=e.bars.find(a=>a.index===r),s=this.t("timeline.marks_title",{name:o?we(o.supplier,o.tariff):""});return l`<ul class="mark-list" aria-label=${s}>
      ${i.map(a=>l`<li>${this.markText(a)}</li>`)}
    </ul>`}select(e){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:e},bubbles:!0,composed:!0}))}};T("household-contracts-timeline",er);var da={byItem:new Map,general:[]},ua={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},tr=class extends k{constructor(){super();this.data=new zt(this);this.viewport=new j(this);this.reported=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.formDirty=!1}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},formDirty:{state:!0}}}static{this.styles=[E,Be,ue,Mo]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}get unsaved(){return this.data.dirty||this.formDirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let e=this.unsaved;e!==this.reported&&(this.reported=e,this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:e},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.selected=null,this.dialog=null,this.formDirty=!1,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=Pn(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?qi(this.validation.findings??[]):da}openItem(e,r=!1,i,o=[]){if(!this.draft)return;let s=this.today(),a=i??he(this.draft,e),c=e;if(r){let d=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;a=i??Oi(e.kind,{day:e.kind==="contract"?s:d?.start??s});let u=e.contract!==void 0?this.draft.contracts[e.contract][Ue[e.kind]]:this.draft[Ue[e.kind]];c={...e,index:u.length}}a&&(this.dialog={type:"item",ref:c,item:a,isNew:r,groups:o})}onFormInput(e){let r=this.dialog;!this.draft||r?.type!=="item"||e.detail.problems.length>0||this.data.check(Te(this.draft,r.ref,e.detail.item).data)}onFormSubmit(e){let r=this.dialog;if(!this.draft||r?.type!=="item")return;let{data:i,ref:o}=Te(this.draft,r.ref,e.detail.item);this.dialog=null,this.formDirty=!1,o.kind==="contract"&&(this.selected=o.index),this.setDraft(i)}onFormDirty(e){this.formDirty=e.detail.dirty}closeDialog(){this.dialog=null,this.formDirty=!1,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let r=Ii(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=r.contracts.length?Pn(r,this.today()):null),this.setDraft(r)}followUp(e,r){if(!this.draft)return;let{data:i,ref:o}=Ai(this.draft,e,r);this.selected=o.index,this.setDraft(i),this.openItem(o)}startFollowUp(e){this.draft&&(Di(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,r){if(!this.draft||e.contract===void 0)return;let{data:i,ref:o}=Mi(this.draft,e.contract,e.index,r);this.setDraft(i),this.openItem(o)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return l`<div class="page"><div class="banner error" role="alert">${L(this.data.loadError,e,ua)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.placed(),i=this.draft,o=this.result,s=this.selected!==null?i.contracts[this.selected]:void 0,a=this.sectionContext(i);return l`<div class="page" @hc-form-dirty=${this.onFormDirty}>
      ${this.renderHead(o)} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${Vi(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${c=>this.selected=c.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?mo(a,s,this.selected,r):p}
      ${Po(a,r)} ${Fo(a,r)} ${Lo(a)}
      ${this.renderDialog(r,a)} ${this.renderDraftBar()}
    </div>`}renderHead(e){let r=this.t,i=Vr(e.link?.url),o=e.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1>${o}</h1>
        <div class="actions">
          <span class="badge">${r(`category.${e.category??pa(this.draft)}`)}</span>
          ${i?l`<a href=${i}>${r("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${this.dirty||this.data.saving?"":this.message??""}</span>
      </div>
    </div>`}draftState(){let e=this.t,r=this.validation?.findings?.length??0;return this.data.saving?e("status.saving"):this.data.validating?e("status.checking"):r>0?l`<span class="error-text">${e("status.findings",{count:r})}</span>`:this.validation&&!this.data.validateError?e("status.ready"):e("status.unsaved")}renderDraftBar(){if(!this.dirty&&!this.data.saving)return p;let e=this.t;return l`<div class="draft-bar" role="region" aria-label=${e("draft_bar.label")}>
      <span class="draft-state" role="status" aria-live="polite">${this.draftState()}</span>
      <div class="actions">
        <button ?disabled=${this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${this.data.saving||this.data.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,r=[];return this.data.stale&&r.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&r.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${L(this.data.validateError,e)}</div>`),r.length?l`${r}`:p}renderFindings(){let e=this.t,r=this.dirty?this.validation?.findings??[]:[];return r.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:r.length})}</h2>
      <ul>
        ${r.map(i=>{let{ref:o}=Ht(i.path??""),s=o?this.describeRef(o):e("findings.service");return l`<li>
            <span>${s}: ${i.message||i.code}</span>
            ${o&&this.draft&&he(this.draft,o)?l` <button class="small" @click=${()=>this.showRef(o)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let r=this.t,i=r(`kind.${e.kind}`),o=this.draft?he(this.draft,e):void 0;if(!o)return i;switch(e.kind){case"contract":return`${i} ${Ve(o)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${r("common.from_date",{date:v(o.valid_from,this.locale)})}`;case"notice":return`${i} ${v(o.effective,this.locale)}`;case"bonus":return`${i} ${o.label}`;case"bill":return`${i} ${v(o.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.shownCurrency(),draft:e,result:this.result,balance:this.balance,dirty:this.dirty,narrow:this.viewport.narrow,open:(r,i,o,s)=>this.openItem(r,i,o,s),ask:r=>this.dialog=r,select:r=>this.selected=r,describe:r=>this.describeRef(r),followUp:r=>this.startFollowUp(r),compare:(r,i)=>{this.compare(r,i)},takeAdvance:(r,i)=>this.takeNewAdvance(r,i)}}takeNewAdvance(e,r){let i=this.draft?oo(this.draft,e,r):null;i&&(this.selected=i.contract,this.setDraft(i.data),this.openItem(i.ref))}async compare(e,r){if(!this.draft||!so(this.draft,e,r))return;this.dialog={type:"compare",contract:e,index:r,result:null};let i=await ao(this.ws,this.serviceId,this.draft,e,r);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===r&&(this.dialog={type:"compare",contract:e,index:r,...i})}shownCurrency(){return this.result?.currency??this.currency}formContext(e,r){let i=Rt(this.locale);return{category:e.category,taxPeriods:e.tax_periods,periods:r.contract!==void 0?e.contracts[r.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i,currency:this.shownCurrency()}}renderDialog(e,r){if(!this.dialog||!this.draft)return p;let i=this.draft;return Ao(this.dialog,e,r,{t:this.t,locale:this.locale,ws:this.ws,serviceId:this.serviceId,gasUnit:this.result?.gas_unit??null,draft:i,saving:this.data.saving,stale:this.data.stale,formContext:o=>this.formContext(i,o),describe:o=>this.describeRef(o),close:()=>this.closeDialog(),formInput:o=>this.onFormInput(o),formSubmit:o=>this.onFormSubmit(o),dateDone:()=>{this.formDirty=!1,this.dialog=null},confirmDelete:o=>this.confirmDelete(o),followUp:(o,s)=>this.followUp(o,s),copyPeriod:(o,s)=>this.copyPeriod(o,s),save:()=>{this.save()},discard:()=>this.discard(),reload:()=>{this.load()}})}};function pa(t){return t?.category??"other"}T("household-contracts-service",tr);var bt=["contracts","costs"];function Oo(t){let n=(t??"").split("/").filter(Boolean)[0];if(!n)return null;try{return decodeURIComponent(n)}catch{return null}}var rr=class extends k{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.ws=null;this.locale="en";this.currency=void 0;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[E,_`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=Tr(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}shouldUpdate(e){return e.has("hass")?this.readContext()||e.size>1:!0}readContext(){let e=this.hass;if(!e)return!1;let r=e.language??bn(e);Er(this.loadedLanguage,r)&&(this.loadedLanguage=r,this.loadTranslations(r));let i=!1;(!this.ws||this.ws.connection!==e.connection||this.ws.language!==e.language)&&(this.ws=xr(()=>this.hass),i=!0);let o=bn(e);o!==this.locale&&(this.locale=o,i=!0);let s=e.config?.currency;return s!==this.currency&&(this.currency=s,i=!0),i}willUpdate(e){e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let r=await this.hass.loadBackendTranslation?.("config_panel",ee);if(this.loadedLanguage!==e)return;this.localize=r??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=Oo(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(Wr(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),nr(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let r=this.pathOf(this.serviceId);if(e!==r&&this.dirty){this.pendingPath=e;return}nr(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=Oo(e.slice(this.basePath().length))),nr(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.composedPath().find(s=>s instanceof HTMLAnchorElement&&s.hasAttribute("href"));if(!r)return;let i=r.getAttribute("href");if(!Hr(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:r.target}))return;e.preventDefault(),e.stopPropagation();let o=new URL(i,window.location.origin);this.pendingPath=o.pathname+o.search+o.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let r=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!r)return;e.preventDefault();let i=(bt.indexOf(this.tab)+r+bt.length)%bt.length;this.tab=bt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let r=this.t;return l`<div role="tablist" aria-label=${r("panel.title")} @keydown=${this.onTabKey}>
        ${bt.map(i=>l`<button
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
        ${this.tab==="costs"?l`<household-contracts-costs .ws=${this.ws} .currency=${this.currency} .t=${r} .locale=${e}></household-contracts-costs>`:l`<household-contracts-overview
              .ws=${this.ws}
              .currency=${this.currency}
              .t=${r}
              .locale=${e}
              .basePath=${this.basePath()}
            ></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=this.locale;return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} @click=${this.toggleMenu}>${M(ui)}</button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} @click=${()=>this.go(this.basePath())}>${M(pi)}</button>`:p}
        <h1>${e("panel.title")}</h1>
      </header>
      <main @hc-navigate=${i=>this.go(i.detail.path)}>
        ${this.serviceId?l`<household-contracts-service
              .ws=${this.ws}
              .currency=${this.currency}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${r}
              .narrow=${this.narrow}
              @hc-dirty=${i=>this.dirty=i.detail.dirty}
            ></household-contracts-service>`:this.renderStart(r)}
      </main>
      ${this.pendingPath?Ce({heading:e("leave.title"),body:l`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),danger:!0,t:e,onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):p}
    `}};function nr(t,n=!1){n?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}T("household-contracts-panel",rr);export{rr as HouseholdContractsPanel,bt as TABS,nr as navigate,Oo as serviceOf};
