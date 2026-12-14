/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var wt=globalThis,kt=wt.ShadowRoot&&(wt.ShadyCSS===void 0||wt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ln=Symbol(),gr=new WeakMap,tt=class{constructor(n,e,r){if(this._$cssResult$=!0,r!==ln)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(kt&&n===void 0){let r=e!==void 0&&e.length===1;r&&(n=gr.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),r&&gr.set(e,n))}return n}toString(){return this.cssText}},br=t=>new tt(typeof t=="string"?t:t+"",void 0,ln),x=(t,...n)=>{let e=t.length===1?t[0]:n.reduce((r,i,s)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new tt(e,t,ln)},vr=(t,n)=>{if(kt)t.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let r=document.createElement("style"),i=wt.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,t.appendChild(r)}},cn=kt?t=>t:t=>t instanceof CSSStyleSheet?(n=>{let e="";for(let r of n.cssRules)e+=r.cssText;return br(e)})(t):t;var{is:Ks,defineProperty:zs,getOwnPropertyDescriptor:Vs,getOwnPropertyNames:Ws,getOwnPropertySymbols:js,getPrototypeOf:Ys}=Object,St=globalThis,yr=St.trustedTypes,Xs=yr?yr.emptyScript:"",Js=St.reactiveElementPolyfillSupport,nt=(t,n)=>t,dn={toAttribute(t,n){switch(n){case Boolean:t=t?Xs:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,n){let e=t;switch(n){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},_r=(t,n)=>!Ks(t,n),$r={attribute:!0,type:String,converter:dn,reflect:!1,useDefault:!1,hasChanged:_r};Symbol.metadata??=Symbol("metadata"),St.litPropertyMetadata??=new WeakMap;var ee=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=$r){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(n,r,e);i!==void 0&&zs(this.prototype,n,i)}}static getPropertyDescriptor(n,e,r){let{get:i,set:s}=Vs(this.prototype,n)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let a=i?.call(this);s?.call(this,o),this.requestUpdate(n,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??$r}static _$Ei(){if(this.hasOwnProperty(nt("elementProperties")))return;let n=Ys(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(nt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(nt("properties"))){let e=this.properties,r=[...Ws(e),...js(e)];for(let i of r)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let r=new Set(n.flat(1/0).reverse());for(let i of r)e.unshift(cn(i))}else n!==void 0&&e.push(cn(n));return e}static _$Eu(n,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(n.set(r,this[r]),delete this[r]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return vr(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,r){this._$AK(n,r)}_$ET(n,e){let r=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,r);if(i!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:dn).toAttribute(e,r.type);this._$Em=n,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(n,e){let r=this.constructor,i=r._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let s=r.getPropertyOptions(i),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:dn;this._$Em=i;let a=o.fromAttribute(e,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,r,i=!1,s){if(n!==void 0){let o=this.constructor;if(i===!1&&(s=this[n]),r??=o.getPropertyOptions(n),!((r.hasChanged??_r)(s,e)||r.useDefault&&r.reflect&&s===this._$Ej?.get(n)&&!this.hasAttribute(o._$Eu(n,r))))return;this.C(n,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:r,reflect:i,wrapped:s},o){r&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,o??e??this[n]),s!==!0||o!==void 0)||(this._$AL.has(n)||(this.hasUpdated||r||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,s]of r){let{wrapped:o}=s,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw n=!1,this._$EM(),r}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};ee.elementStyles=[],ee.shadowRootOptions={mode:"open"},ee[nt("elementProperties")]=new Map,ee[nt("finalized")]=new Map,Js?.({ReactiveElement:ee}),(St.reactiveElementVersions??=[]).push("2.1.2");var bn=globalThis,xr=t=>t,Ct=bn.trustedTypes,wr=Ct?Ct.createPolicy("lit-html",{createHTML:t=>t}):void 0,Tr="$lit$",ce=`lit$${Math.random().toFixed(9).slice(2)}$`,Mr="?"+ce,Gs=`<${Mr}>`,xe=document,it=()=>xe.createComment(""),st=t=>t===null||typeof t!="object"&&typeof t!="function",vn=Array.isArray,Zs=t=>vn(t)||typeof t?.[Symbol.iterator]=="function",un=`[ 	
\f\r]`,rt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,kr=/-->/g,Sr=/>/g,$e=RegExp(`>|${un}(?:([^\\s"'>=/]+)(${un}*=${un}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Cr=/'/g,Rr=/"/g,Dr=/^(?:script|style|textarea|title)$/i,yn=t=>(n,...e)=>({_$litType$:t,strings:n,values:e}),l=yn(1),L=yn(2),ma=yn(3),we=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Er=new WeakMap,_e=xe.createTreeWalker(xe,129);function Ar(t,n){if(!vn(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return wr!==void 0?wr.createHTML(n):n}var Qs=(t,n)=>{let e=t.length-1,r=[],i,s=n===2?"<svg>":n===3?"<math>":"",o=rt;for(let a=0;a<e;a++){let c=t[a],d,u,m=-1,h=0;for(;h<c.length&&(o.lastIndex=h,u=o.exec(c),u!==null);)h=o.lastIndex,o===rt?u[1]==="!--"?o=kr:u[1]!==void 0?o=Sr:u[2]!==void 0?(Dr.test(u[2])&&(i=RegExp("</"+u[2],"g")),o=$e):u[3]!==void 0&&(o=$e):o===$e?u[0]===">"?(o=i??rt,m=-1):u[1]===void 0?m=-2:(m=o.lastIndex-u[2].length,d=u[1],o=u[3]===void 0?$e:u[3]==='"'?Rr:Cr):o===Rr||o===Cr?o=$e:o===kr||o===Sr?o=rt:(o=$e,i=void 0);let g=o===$e&&t[a+1].startsWith("/>")?" ":"";s+=o===rt?c+Gs:m>=0?(r.push(d),c.slice(0,m)+Tr+c.slice(m)+ce+g):c+ce+(m===-2?a:g)}return[Ar(t,s+(t[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),r]},ot=class t{constructor({strings:n,_$litType$:e},r){let i;this.parts=[];let s=0,o=0,a=n.length-1,c=this.parts,[d,u]=Qs(n,e);if(this.el=t.createElement(d,r),_e.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=_e.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Tr)){let h=u[o++],g=i.getAttribute(m).split(ce),f=/([.?@])?(.*)/.exec(h);c.push({type:1,index:s,name:f[2],strings:g,ctor:f[1]==="."?mn:f[1]==="?"?hn:f[1]==="@"?fn:Pe}),i.removeAttribute(m)}else m.startsWith(ce)&&(c.push({type:6,index:s}),i.removeAttribute(m));if(Dr.test(i.tagName)){let m=i.textContent.split(ce),h=m.length-1;if(h>0){i.textContent=Ct?Ct.emptyScript:"";for(let g=0;g<h;g++)i.append(m[g],it()),_e.nextNode(),c.push({type:2,index:++s});i.append(m[h],it())}}}else if(i.nodeType===8)if(i.data===Mr)c.push({type:2,index:s});else{let m=-1;for(;(m=i.data.indexOf(ce,m+1))!==-1;)c.push({type:7,index:s}),m+=ce.length-1}s++}}static createElement(n,e){let r=xe.createElement("template");return r.innerHTML=n,r}};function Ae(t,n,e=t,r){if(n===we)return n;let i=r!==void 0?e._$Co?.[r]:e._$Cl,s=st(n)?void 0:n._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(t),i._$AT(t,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(n=Ae(t,i._$AS(t,n.values),i,r)),n}var pn=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:r}=this._$AD,i=(n?.creationScope??xe).importNode(e,!0);_e.currentNode=i;let s=_e.nextNode(),o=0,a=0,c=r[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new at(s,s.nextSibling,this,n):c.type===1?d=new c.ctor(s,c.name,c.strings,this,n):c.type===6&&(d=new gn(s,this,n)),this._$AV.push(d),c=r[++a]}o!==c?.index&&(s=_e.nextNode(),o++)}return _e.currentNode=xe,i}p(n){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(n,r,e),e+=r.strings.length-2):r._$AI(n[e])),e++}},at=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,r,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=Ae(this,n,e),st(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==we&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):Zs(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&st(this._$AH)?this._$AA.nextSibling.data=n:this.T(xe.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:r}=n,i=typeof r=="number"?this._$AC(n):(r.el===void 0&&(r.el=ot.createElement(Ar(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new pn(i,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(n){let e=Er.get(n.strings);return e===void 0&&Er.set(n.strings,e=new ot(n)),e}k(n){vn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let s of n)i===e.length?e.push(r=new t(this.O(it()),this.O(it()),this,this.options)):r=e[i],r._$AI(s),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let r=xr(n).nextSibling;xr(n).remove(),n=r}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},Pe=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,r,i,s){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(n,e=this,r,i){let s=this.strings,o=!1;if(s===void 0)n=Ae(this,n,e,0),o=!st(n)||n!==this._$AH&&n!==we,o&&(this._$AH=n);else{let a=n,c,d;for(n=s[0],c=0;c<s.length-1;c++)d=Ae(this,a[r+c],e,c),d===we&&(d=this._$AH[c]),o||=!st(d)||d!==this._$AH[c],d===p?n=p:n!==p&&(n+=(d??"")+s[c+1]),this._$AH[c]=d}o&&!i&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},mn=class extends Pe{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},hn=class extends Pe{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},fn=class extends Pe{constructor(n,e,r,i,s){super(n,e,r,i,s),this.type=5}_$AI(n,e=this){if((n=Ae(this,n,e,0)??p)===we)return;let r=this._$AH,i=n===p&&r!==p||n.capture!==r.capture||n.once!==r.once||n.passive!==r.passive,s=n!==p&&(r===p||i);i&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},gn=class{constructor(n,e,r){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(n){Ae(this,n)}};var eo=bn.litHtmlPolyfillSupport;eo?.(ot,at),(bn.litHtmlVersions??=[]).push("3.3.3");var Pr=(t,n,e)=>{let r=e?.renderBefore??n,i=r._$litPart$;if(i===void 0){let s=e?.renderBefore??null;r._$litPart$=i=new at(n.insertBefore(it(),s),s,void 0,e??{})}return i._$AI(t),i};var $n=globalThis,T=class extends ee{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Pr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return we}};T._$litElement$=!0,T.finalized=!0,$n.litElementHydrateSupport?.({LitElement:T});var to=$n.litElementPolyfillSupport;to?.({LitElement:T});($n.litElementVersions??=[]).push("4.2.2");var G="household_contracts";function _n(t){let n=t?.code;return typeof n=="string"&&n!==""?n:"unknown_error"}var no=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function Rt(t,n){return{codes:Object.fromEntries(n.map(e=>[e,`${t}.${e}`])),other:`${t}.other`}}function I(t,n,e={}){let r=_n(t),i=e.codes?.[r];return i?n(i):no.includes(r)?n(`error.${r}`):n(e.other??"error.other",{message:ro(t)})}function ro(t){return t?.message??String(t)}function Et(t){return t.callWS({type:`${G}/overview`})}function Fr(t,n){return t.callWS({type:`${G}/service`,service_id:n})}function lt(t){return t.language?{language:t.language}:{}}function Ir(t,n,e){return t.callWS({type:`${G}/validate`,service_id:n,data:e,...lt(t)})}function Or(t,n,e,r){return t.callWS({type:`${G}/save`,service_id:n,data:e,revision:r,...lt(t)})}function Lr(t,n){return t.callWS({type:`${G}/costs`,year:n,...lt(t)})}function Br(t,n,e,r){return t.callWS({type:`${G}/compare_offer`,service_id:n,offer:e,...r===null?{}:{consumption:r},...lt(t)})}function Tt(t,n,e,r){return t.callWS({type:`${G}/compare_bill`,service_id:n,contract_id:e,bill:r,...lt(t)})}function Nr(t,n){return t.connection.subscribeMessage(n,{type:`${G}/subscribe`})}function D(t,n){customElements.get(t)||customElements.define(t,n)}var io="component.household_contracts.config_panel.";function Ur(t){return(n,e)=>(t?t(io+n,e):"")||n}function qr(t,n){return!!n&&t!==n}function ke(t,n,e){if(e===1){let r=n.lastIndexOf("."),i=`${n.slice(0,r)}_one${n.slice(r)}`,s=t(i,{count:e});if(s!==i)return s}return t(n,{count:e})}var Fe="2000-01-01",Ie="2099-12-31";var xn=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],so=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Kr=new Set(["internet","mobile"]),Mt=["indefinite","fixed","none"],Dt=["days","weeks","months"],At=["full","restricted","energy_only","fixed_price"],zr=["energy_de","telecom_de","window","none"],Vr=["keep","switched","cancelled"],Wr=["increase","decrease","terms"],Hr=["unit_price","base_fee","metering","grid_reduction","other_fixed"],oo=["per_day","per_month","per_year"],jr=[1,2,3,6,12],Oe=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"];function B(t){return so.has(t)}function Se(t){return t==="unit_price"?["per_unit"]:oo}function te(t){return B(t)?Hr:Hr.filter(n=>n!=="unit_price")}function wn(t){return t?.locale?.language||t?.language||"en"}function v(t,n){if(!t)return"–";let e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function E(t,n,e,r=2){if(t==null||t==="")return"–";let i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return String(t);let s={minimumFractionDigits:Math.min(2,r),maximumFractionDigits:r};n&&(s.style="currency",s.currency=n);try{return new Intl.NumberFormat(e,s).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(i)}}function Le(t){return new Intl.NumberFormat(t).formatToParts(1.5).find(n=>n.type==="decimal")?.value??"."}function Pt(t,n,e){return E(t,n,e,0).replace(/[.,]00(?=\D*$)/,"")}function re(t,n){return[t,n].filter(Boolean).join(" ")||"–"}function N(t,n){if(t==null||t==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!e)return t;let r=new Intl.NumberFormat(n).formatToParts(1234.5),i=r.find(a=>a.type==="group")?.value??",",s=r.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${o}${e[3]?s+e[3]:""}`}function ct(t,n="short"){let e=new Intl.DateTimeFormat(t,{month:n,timeZone:"UTC"});return Array.from({length:12},(r,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function Be(t,n){return t===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(t/100)}function K(t,n,e){if(t===null)return"–";let r=E(Math.abs(t),n,e);return Math.abs(t)<.005?r:`${t>0?"+":"−"}${r}`}function Ce(t,n,e){if(t===null)return"–";let r=Math.abs(t)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(t);return n?`${i} ${n}`:i}function Xr(t,n){if(!n.dirty||!t||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(t,n.origin)}catch{return!1}return e.origin!==n.origin?!1:Yr(e.pathname)!==Yr(n.currentPath)}function Jr(t,n,e){return t&&n!==null&&n!==e}function Yr(t){return t.length>1&&t.endsWith("/")?t.slice(0,-1):t}var A=x`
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
  /* The buttons at the end of a dialog or form. */
  .buttons {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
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
    font-size: 13px;
  }
  /* The line under a form dialog that nothing is stored before "Save". */
  .dialog-hint {
    margin: 8px 0 0;
    font-size: 12px;
  }
`;function C(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function b(t){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):null}function U(t){return b(t)??0}function _(t){return typeof t=="string"&&t!==""?t:null}function Gr(t){let n=_(t);return n&&n.startsWith("/")&&!n.startsWith("//")&&!n.startsWith("/\\")?n:null}function Ft(t,n=4){if(!(t>0))return 1;let e=t/n,r=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(s=>s*r>=e)??10)*r}function It(t){let n="",e=!1;for(let r of t){if(!r){e=!1;continue}n+=`${e?"L":"M"}${r.x} ${r.y}`,e=!0}return n}var Zr=["energy_water","telecommunication","insurance","other"],Tn="electricity_feed_in",Mn={contract:0,price:0,meter:0};function Dn(t){return B(t)?"energy_water":Kr.has(t)?"telecommunication":t==="insurance"?"insurance":"other"}function H(t,n,e=1){return t===null&&n===null?null:(t??0)+e*(n??0)}function ao(t){return{contract:U(t.days_without_contract),price:U(t.days_without_price),meter:U(t.days_without_meter)}}function Qr(t){return t.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),Mn)}function ei(t){return t.contract+t.price+t.meter>0}function ut(t,n,e=Mn){if(!t)return null;let r=b(t.fixed),i=b(t.consumption_costs),s=b(t.bonuses),o=b(t.total)??H(r,i),a=b(t.total_after_bonuses)??(o===null?null:o+(n?1:-1)*(s??0));return{fixed:r,consumptionCosts:i,bonuses:s,total:o,totalAfterBonuses:a,consumption:b(t.consumption),complete:typeof t.complete=="boolean"?t.complete:!ei(e),missing:e}}function ti(t,n,e,r,i){let s=b(e)??H(t.total,b(n?.total)),o=s===null||t.total===null?0:s-t.total;return{fixed:H(t.fixed,b(n?.fixed)),consumptionCosts:H(t.consumptionCosts,b(n?.consumption_costs)),bonuses:t.bonuses,total:s,totalAfterBonuses:b(r)??H(t.totalAfterBonuses,o),consumption:H(t.consumption,b(n?.consumption)),complete:i,missing:t.missing}}var pt={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Mn};function dt(t,n=[]){if(t.every(r=>r===null))return null;let e=pt;return t.forEach((r,i)=>{let s=r??{...pt,complete:!1},o=n[i]??1;e={fixed:H(e.fixed,s.fixed,o),consumptionCosts:H(e.consumptionCosts,s.consumptionCosts,o),bonuses:H(e.bonuses,s.bonuses),total:H(e.total,s.total,o),totalAfterBonuses:H(e.totalAfterBonuses,s.totalAfterBonuses,o),consumption:H(e.consumption,s.consumption,o),complete:e.complete&&s.complete,missing:Qr([e.missing,s.missing])}}),e}function kn(t,n=[]){return{expectedBonuses:t.reduce((e,r)=>e+r.expectedBonuses,0),year:dt(t.map(e=>e.year),n)??pt,soFar:dt(t.map(e=>e.soFar),n),previous:dt(t.map(e=>e.previous),n),previousSoFar:dt(t.map(e=>e.previousSoFar),n)}}function Ot(t){return typeof t=="number"?t:Number(String(t).slice(5,7))}function An(t,n){let e=t.kind==="mixed"||t.kind==="projected"?t.kind:"actual",r=ao(t),i={...ut(t,n,r)??pt,complete:!ei(r)},s=typeof t.complete=="boolean"?t.complete:i.complete,o=t.projected??null;return{month:Ot(t.month),kind:e,actual:i,figures:ti(i,o,t.expected_total,t.expected_total_after_bonuses,s),consumption:H(i.consumption,b(o?.consumption)),projection:o?.projection??null,previous:ut(t.previous,n)}}function lo(t,n){let e=t.income??t.category===Tn,r=(t.months??[]).map(u=>An(u,e)).sort((u,m)=>u.month-m.month),i=Qr(r.map(u=>u.actual.missing)),s=t.total??null,o=ut(s,e,i)??dt(r.map(u=>u.actual))??pt,a=n?ti(o,s?.projected,s?.expected_total,s?.expected_total_after_bonuses,o.complete):o,c=n?{...o,complete:r.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(t.bonuses_expected??[]).reduce((u,m)=>u+U(m.amount),0);return{id:t.service_id,name:t.name,category:t.category,group:e?"income":t.group??Dn(t.category),unit:t.unit??null,meter:t.meter??r.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:n?b(s?.bonuses_expected)??d:0,soFar:c,previous:ut(s?.previous,e),previousSoFar:n?ut(s?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:b(t.average_unit_price),incompleteMonths:b(t.incomplete_months)??b(s?.incomplete_months)??r.filter(u=>!u.figures.complete).length,months:r}}function ni(t){let n=!!t.current,e=(t.services??[]).map(h=>lo(h,n)),r=(h,g)=>h.name.localeCompare(g.name),i=(h,g)=>({key:h,rows:g.sort(r),...kn(g)}),s=h=>{let g=Zr.indexOf(h);return g<0?Zr.length:g},o=new Map;for(let h of e.filter(g=>!g.income))o.set(h.group,[...o.get(h.group)??[],h]);let a=[...o.entries()].sort(([h],[g])=>s(h)-s(g)).map(([h,g])=>i(h,g)),c=e.filter(h=>h.income),d=c.length?i("income",c):null,u=kn(a),m=d?kn([u,d],[1,-1]):u;return{year:t.year,today:t.today,currency:t.currency??void 0,current:n,firstYear:Math.min(b(t.first_year)??t.year,t.year),blocks:a,income:d,costs:u,net:m,services:e,errors:t.errors??[]}}function Ue(t,n){return t?n==="after"?t.totalAfterBonuses:t.total:null}function mt(t,n,e){let r=Ue(t,e),i=Ue(n,e);if(r===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let s=r-i;return{previous:i,delta:s,percent:Math.abs(i)<.005?null:s/Math.abs(i)*100,complete:!!(t?.complete&&n?.complete)}}function ri(t,n){let e=[];for(let r=n;r>=Math.min(t,n);r-=1)e.push(r);return e}function de(t,n,e=0,r=!1){if(!n||n.complete)return"";let i=[];return r&&i.push(t("costs.missing.projection")),n.missing.contract&&i.push(ke(t,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(ke(t,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(ke(t,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(ke(t,"costs.missing.months",e)),i.length||i.push(t("costs.missing.other")),`${t("costs.incomplete")}: ${i.join(", ")}`}function ii(t,n){let e=n?t.services.filter(i=>i.id===n):t.services,r=[];for(let i=1;i<=12;i+=1){let s=0,o=0,a=0,c=null,d=null,u="actual",m=!0;for(let h of e){let g=h.months.find($=>$.month===i);if(!g)continue;(g.kind==="projected"||g.kind==="mixed"&&u==="actual")&&(u=g.kind),m&&=g.figures.complete,h.income?a+=g.figures.total??0:(s+=g.figures.fixed??0,o+=g.figures.consumptionCosts??0);let f=g.previous?.total;f!=null&&(h.income?d=(d??0)+f:c=(c??0)+f)}e.every(h=>h.income)&&d!==null&&(c=-d),r.push({month:i,fixed:s,consumption:o,income:a,previous:c,kind:u,complete:m})}return r}function si(t,n=720,e=260){let r=64,i=12,s=24,o=n-r-8,a=e-i-s,c=Math.max(0,...t.map(S=>Math.max(S.fixed+S.consumption,S.previous??0))),d=Math.min(0,...t.map(S=>Math.min(-S.income,S.previous??0))),u=Ft(c-d||1),m=Math.max(u,Math.ceil(c/u-1e-9)*u),h=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,g=a/(m-h),f=S=>i+(m-S)*g,$=[];for(let S=Math.ceil(h/u-1e-9)*u;S<=m+u/2;S+=u)$.push({value:q(S)||0,y:q(f(S))});let k=o/12,O=Math.max(4,k*.6),ye=t.map((S,J)=>{let y=q(r+J*k+(k-O)/2),R=f(Math.max(0,S.fixed)),w=f(Math.max(0,S.fixed)+Math.max(0,S.consumption));return{month:S.month,x:y,width:q(O),fixed:{y:q(R),height:q(f(0)-R)},consumption:{y:q(w),height:q(R-w)},income:{y:q(f(0)),height:q(f(-Math.max(0,S.income))-f(0))},hatched:S.kind!=="actual",mixed:S.kind==="mixed"}}),De=t.map((S,J)=>S.previous===null?null:{x:q(r+J*k+k/2),y:q(f(S.previous))});return{width:n,height:e,left:r,top:i,plotWidth:o,plotHeight:a,zero:q(f(0)),ticks:$,bars:ye,line:De}}function q(t){return Math.round(t*100)/100}var oi=x`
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
`;function Pn(t,n,e,r,i){return n.height<=0?p:L`<rect class=${r} x=${t} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function Lt(t,n=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${t} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":p}></rect>
  </svg>`}function co(){return L`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function ai(t){let{months:n,t:e,locale:r,currency:i}=t,s=si(n),o=ct(r),a=ct(r,"long"),c=f=>E(f,i,r),d=f=>Pt(f,i,r),u=n.some(f=>f.previous!==null),m=n.some(f=>f.kind!=="actual"),h=s.left+s.plotWidth,g=s.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:t.title})}</figcaption>
    <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
      <defs>${co()}</defs>
      ${s.ticks.map(f=>L`<line class=${f.value===0?"axis":"grid"} x1=${s.left} x2=${h} y1=${f.y} y2=${f.y}></line>
          <text x=${s.left-6} y=${f.y+4} text-anchor="end">${d(f.value)}</text>`)}
      ${s.bars.map((f,$)=>L`<g>
          ${Pn(f.x,f.fixed,f.width,"fixed",f.hatched)}
          ${Pn(f.x,f.consumption,f.width,"consumption",f.hatched)}
          ${Pn(f.x,f.income,f.width,"income",f.hatched)}
          ${n[$].complete?p:L`<circle class="incomplete" cx=${f.x+f.width/2} cy=${Math.min(f.consumption.y,f.fixed.y,s.zero)-6} r="3"></circle>`}
          <text x=${s.left+$*g+g/2} y=${s.height-6} text-anchor="middle">${o[$]}</text>
        </g>`)}
      ${u?L`<path class="previous" d=${It(s.line)}></path>
          ${s.line.map(f=>f?L`<circle class="previous-dot" cx=${f.x} cy=${f.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${Lt("fixed")}${e("costs.column.fixed")}</li>
      <li>${Lt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${t.hasIncome?l`<li>${Lt("income")}${e("costs.income")}</li>`:p}
      ${m?l`<li>${Lt("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${n.some(f=>!f.complete)?l`<li>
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
        ${n.map((f,$)=>l`<tr>
            <th scope="row">${a[$]}</th>
            <td>${c(f.fixed)}</td>
            <td>${c(f.consumption)}</td>
            ${t.hasIncome?l`<td>${c(f.income)}</td>`:p}
            <td>${c(f.previous)}</td>
            <td>${[e(`costs.kind.${f.kind}`),f.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var li=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function ci(t){return`household-costs-${t}.csv`}function di(t,n){let e=Le(n),r=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return uo(a).replace(".",e);let c=String(a),d=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},s=[li.join(r)],o=[...t.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=a.income??a.category===Tn,d=[...a.months??[]].sort((u,m)=>Ot(u.month)-Ot(m.month));for(let u of d){let m=An(u,c),h=u.projected??null,g=String(m.month).padStart(2,"0"),f={year:t.year,month:`${t.year}-${g}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??Dn(a.category),kind:m.kind,complete:m.figures.complete?"yes":"no",days:b(u.days),days_without_contract:b(u.days_without_contract),days_without_price:b(u.days_without_price),days_without_meter:b(u.days_without_meter),fixed:m.actual.fixed,consumption_costs:m.actual.consumptionCosts,consumption:m.actual.consumption,unit:a.unit??null,bonuses:m.actual.bonuses,total:m.actual.total,total_after_bonuses:m.actual.totalAfterBonuses,projected_fixed:b(h?.fixed),projected_consumption_costs:b(h?.consumption_costs),projected_consumption:b(h?.consumption),projection:h?.projection??null,expected_total:m.kind==="actual"?null:m.figures.total,expected_total_after_bonuses:m.kind==="actual"?null:m.figures.totalAfterBonuses,previous_total:m.previous?.total??null,previous_total_after_bonuses:m.previous?.totalAfterBonuses??null,currency:t.currency??null};s.push(li.map($=>i(f[$])).join(r))}}return`${s.join(`\r
`)}\r
`}function uo(t){let n=t.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var po=/^(\d{4})-(\d{2})-(\d{2})$/;function qe(t){if(typeof t!="string")return!1;let n=po.exec(t);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===t:!1}function Fn(t){let[n,e,r]=t.split("-").map(Number);return new Date(Date.UTC(n,e-1,r))}function ui(t){return t.toISOString().slice(0,10)}function F(t,n){let e=Fn(t);return e.setUTCDate(e.getUTCDate()+n),ui(e)}function Re(t,n){let[e,r,i]=t.split("-").map(Number),s=e*12+(r-1)+n,o=Math.floor(s/12),a=s-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return ui(new Date(Date.UTC(o,a,Math.min(i,c))))}function Bt(t,n){return Math.round((Fn(n).getTime()-Fn(t).getTime())/864e5)}function ue(t=new Date){let n=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${n}-${e}-${r}`}function In(...t){let n=null;for(let e of t)e&&(n===null||e>n)&&(n=e);return n}function pi(...t){let n=null;for(let e of t)e&&(n===null||e<n)&&(n=e);return n}var Nt=x`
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
`;var mi=["fixed","consumption_costs","bonuses","total"],mo=new Set(["unreadable","meter_unreadable","calculation_failed"]);function On(t,n,e){return t?n==="fixed"?t.fixed:n==="consumption_costs"?t.consumptionCosts:n==="bonuses"?t.bonuses:Ue(t,e):null}var Ln=class extends T{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.currentYear=Number(ue().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[A,pe,Z,Nt,oi,x`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let r=++this.request;this.loading=!0;try{let i=await Lr(this.hass,e);if(r!==this.request)return;this.result=i,this.view=ni(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(s=>s.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(r!==this.request)return;this.error=i??new Error("unknown")}finally{r===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([di(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),r=URL.createObjectURL(e),i=document.createElement("a");i.href=r,i.download=ci(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),0)}money(e){return E(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:p}render(){let e=this.t,r=this.view,i=ri(r?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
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
      ${this.loading?l`<p class="muted flush" role="status">${e("common.loading")}</p>`:p}
      ${this.error?l`<div class="card error-text" role="alert">${I(this.error,e)}</div>`:p}
      ${r&&!this.error?this.renderYear(r):p}
    </div>`}renderYear(e){let r=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${r("costs.no_services")}</p>`;let i=e.services.find(s=>s.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p class="error-heading">${r("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(s=>{let o=mo.has(s.code)?s.code:"other";return l`<li>${r(`costs.error.${o}`,{name:s.name})}</li>`})}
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
        ${ai({months:ii(e,i?.id??null),t:r,locale:this.locale,currency:e.currency,title:i?.name??r("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let r=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${r("costs.column.service")}</th>
          ${mi.map(s=>l`<th class="num" scope="col">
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
              ${Ce(o,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:E(a,e.currency,this.locale,4),unit:r.unit??""})}`:p}
            </span>`:p}
        ${r.incompleteMonths?l`<span class="sub">${ke(i,"costs.months.incomplete",r.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,r,r.incompleteMonths,r.income)}
    </tr>`}renderTotalRow(e,r,i,s,o=!1){return l`<tr class=${s}>
      <th class="name" scope="row">${r}</th>
      ${this.renderFigures(e,i,0,o)}
    </tr>`}renderFigures(e,r,i,s){let o=this.t,a=this.basis,c=mi.map(m=>{let h=m==="total"?this.mark(de(o,e.current?r.soFar:r.year,i)):p;if(!e.current)return l`<td class="num">${this.money(On(r.year,m,a))}${h}</td>`;let g=m==="total"?this.mark(de(o,r.year,i)):p,f=m==="bonuses"?r.expectedBonuses||null:On(r.year,m,a),$=f===null?m==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(m==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(f)})}${g}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(On(r.soFar,m,a))}${h}</span>
        ${$}
      </td>`});if(!e.current){let m=mt(r.year,r.previous,a);return l`${c}
        <td class="num">${this.money(m.previous)}${this.mark(de(o,r.previous))}</td>
        <td class="num">${this.renderDelta(m,s)}</td>`}let d=mt(r.soFar,r.previousSoFar,a),u=mt(r.year,r.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(de(o,r.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(de(o,r.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,s)}</span>
        <span class="line sub expected">${this.renderDelta(u,s)}</span>
      </td>`}renderDelta(e,r=!1){let i=this.t;if(e.delta===null)return l`–`;let s=r?-e.delta:e.delta,o=s>.005?"up":s<-.005?"down":"",a=Be(e.percent,this.locale);return l`<span class=${o}>${K(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?p:this.mark(i("costs.comparison_incomplete"))}`}renderMonths(e,r){let i=this.t,s=ct(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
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
      ${e.meter?l`<td class=${d}>${Ce(r.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(Ue(a,o))}${this.mark(de(s,a,0,u))}</td>
      <td class="num">${this.money(Ue(r.previous,o))}${this.mark(de(s,r.previous))}</td>
      <td class="num">${this.renderDelta(mt(a,r.previous,o),e.income)}</td>
    </tr>`}};D("household-contracts-costs",Ln);var Bn=class extends T{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[A,x`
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
    </dialog>`}updated(n){if(!n.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(n){n.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};D("household-contracts-dialog",Bn);function He(t){return l`<household-contracts-dialog open .heading=${t.heading} @hc-dialog-cancel=${t.onCancel}>
    ${t.body}
    <div class="buttons">
      <button @click=${t.onCancel}>${t.cancel}</button>
      <button class="primary" @click=${t.onConfirm}>${t.confirm}</button>
    </div>
  </household-contracts-dialog>`}function Ut(t){let n=C(t),e=n?b(n.balance):null;if(!n||e===null)return null;let r=n.warning==="shortfall"||n.warning==="surplus"?n.warning:null;return{balance:e,low:b(n.balance_low),high:b(n.balance_high),advances:b(n.advances),threshold:b(n.warning_threshold),drift:b(n.consumption_drift),warning:r,projection:_(n.projection),assumedPrices:n.assumed_prices===!0,periodStart:_(n.period_start),periodEnd:_(n.period_end)}}var hi="/config/integrations/integration/household_contracts",Nn=class extends T{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[A,Z,x`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Et(this.hass),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${I(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.result.services??[],i=fo(r);return l`<div class="page">
      <div class="head">
        <p class="muted flush">${e("overview.intro")}</p>
        <a class="button" href=${ho(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${r.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${i.map(([s,o])=>l`<section aria-labelledby="cat-${s}">
          <h2 id="cat-${s}">${e(`category.${s}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let r=this.t,i=this.locale,s=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(g=>g!=="period_gap"&&g!=="contract_gap").length,u=e.price,m=u?.unit??null,h=Ut(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${g=>this.open(g,e)}>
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
        ${typeof u?.gross_per_unit=="number"?l`<dt>${r("overview.price_unit")}</dt><dd>${E(u.gross_per_unit,s,i,4)}${m?` / ${m}`:""}</dd>`:p}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${r("overview.price_year")}</dt><dd>${E(u.fixed_per_year,s,i)}</dd>`:p}
        ${h?l`<dt>${r("overview.balance")}</dt>
              <dd>
                ${E(h.balance,s,i)}
                ${h.low!==null&&h.high!==null?l`<br /><span class="muted">${r("billing.balance.between",{low:E(h.low,s,i),high:E(h.high,s,i)})}</span>`:p}
                ${h.warning?l`<br /><span class="badge warning">${r(`billing.warning.${h.warning}`)}</span>`:p}
              </dd>`:p}
      </dl>
    </a>`}open(e,r){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(r.service_id)}`},bubbles:!0,composed:!0})))}};function ho(t){return t?`${hi}#config_entry=${encodeURIComponent(t)}`:hi}function fo(t){let n=new Map;for(let r of t){let i=n.get(r.category)??[];i.push(r),n.set(r.category,i)}let e=r=>{let i=xn.indexOf(r);return i<0?xn.length:i};return[...n.entries()].sort(([r],[i])=>e(r)-e(i)).map(([r,i])=>[r,i.sort((s,o)=>s.name.localeCompare(o.name))])}D("household-contracts-overview",Nn);var fi=/^-?\d+(\.\d+)?$/;function z(t){if(!fi.test(t))return null;let n=t.startsWith("-"),e=n?t.slice(1):t,[r,i=""]=e.split("."),s=BigInt(r+i);return{coef:n?-s:s,scale:i.length}}function me(t){let n=t.coef<0n,e=(n?-t.coef:t.coef).toString(),r=t.scale;for(;r>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),r-=1;r>0&&e==="0"&&(r=0),e=e.padStart(r+1,"0");let i=e.slice(0,e.length-r),s=e.slice(e.length-r);return(n&&e.replace(/0/g,"")!==""?"-":"")+(s?`${i}.${s}`:i)}function gi(t){let n=z(t);if(n===null)return 0;let e=me(n),r=e.indexOf(".");return r<0?0:e.length-r-1}function ie(t){return 10n**BigInt(t)}function Un(t,n,e){let r=t*ie(e),i=n;i<0n&&(r=-r,i=-i);let s=r<0n,o=s?-r:r,a=o/i,d=o%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:s?-a:a,scale:e}}function go(t,n){return t.scale<=n?t:Un(t.coef,ie(t.scale),n)}function bi(t,n,e=6){let r=z(t),i=z(n);if(r===null||i===null)return null;let s=ie(2+i.scale)+i.coef,o=r.coef*s,a=ie(r.scale+i.scale+2);return me(Un(o,a,e))}function vi(t,n,e=10){let r=z(t),i=z(n);if(r===null||i===null)return null;let s=ie(2+i.scale)+i.coef;if(s===0n)return null;let o=r.coef*ie(2+i.scale),a=s*ie(r.scale);return me(Un(o,a,e))}function ht(t){let n=t.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let r=n.replace(",","."),i=r.startsWith(".")?`0${r}`:r.replace(/^-\./,"-0.");if(!fi.test(i))return null;let s=z(i);return s===null?null:me(s)}function yi(t,n){let e=z(t),r=z(n);if(e===null||r===null)return null;let i=Math.max(e.scale,r.scale),s=e.coef*ie(i-e.scale),o=r.coef*ie(i-r.scale);return s===o?0:s<o?-1:1}function Ke(t,n=6){let e=z(t);return e===null?t:me(go(e,n))}function bo(t){return t.first_term_end?t.first_term_end:t.minimum_term&&t.start?F(Re(t.start,t.minimum_term),-1):null}function V(t){return t.end?t.end:t.renewal==="none"?bo(t):null}function $i(t,n){let e=V(t);return!!(n&&e&&n>e)}function _i(t,n){let e=V(t);return!e||!n.valid_from?!1:(n.in_arrears?Re(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}function ze(t,n){if(!n)return null;let e=null;for(let r of t)r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e?e.rate:null}function Ve(t,n){let e=t.taxed!==!1;if(t.includes_tax&&t.gross!==void 0)return e?{net:n===null?null:vi(t.gross,n),gross:t.gross}:{net:t.gross,gross:t.gross};let r=t.net??null;return r===null?{net:null,gross:null}:e?{net:r,gross:n===null?null:bi(r,n,6)}:{net:r,gross:r}}function qn(t){return t.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function Hn(t,n){let e=qn(t);if(e.length===0)return null;let r=null;for(let i of e)t.contracts[i].start<=n&&(r=i);return r??e[0]}function vo(t,n){if(!t.start||t.start>n)return!1;let e=V(t);return!e||n<=e}function Ht(t,n){let e=null;return t.contracts.forEach((r,i)=>{vo(r,n)&&(e===null||r.start>t.contracts[e].start)&&(e=i)}),e}function ft(t,n){if(!n)return null;let e=t.contracts.findIndex(r=>r.contract_key===n);return e>=0?e:null}var xi=["price_period","notice","bonus","advance","bill"],We={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function gt(t){return xi.includes(t.kind)?`contract:${t.contract}/${t.kind}:${t.index}`:`${t.kind}:${t.index}`}function P(t){return JSON.parse(JSON.stringify(t))}function Kt(t){return Array.isArray(t)?`[${t.map(Kt).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[r])=>e<r?-1:e>r?1:0).map(([e,r])=>`${JSON.stringify(e)}:${Kt(r)}`).join(",")}}`:JSON.stringify(t)??"null"}function wi(t,n){return t===null||n===null?!1:Kt(t)!==Kt(n)}function ki(t){return{...t,price_periods:t.price_periods??[],notices:t.notices??[],bonuses:t.bonuses??[],advances:t.advances??[],bills:t.bills??[]}}function Si(t){let n=P(t);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(ki),n}function Kn(t,n){let e=We[n.kind];if(xi.includes(n.kind)){let r=t.contracts[n.contract??-1];if(!r)throw new RangeError(`no contract ${n.contract}`);return r[e]}return t[e]}function Ee(t,n){try{return Kn(t,n)[n.index]}catch{return}}function se(t,n,e){let r=P(t),i=Kn(r,n),s=n.kind==="contract"?ki(e):e,o=n.index;return o<0||o>=i.length?(i.push(P(s)),o=i.length-1):i[o]=P(s),{data:r,ref:{...n,index:o}}}function Ci(t,n){let e=Ee(t,n);if(!e)return{};if(n.kind==="contract"){let r=e;return{price_periods:r.price_periods.length,notices:r.notices.length,bonuses:r.bonuses.length,advances:r.advances.length,bills:(r.bills??[]).length}}if(n.kind==="price_period"){let r=e,i=t.contracts[n.contract??-1],s=r.period_id?i.notices.filter(o=>o.period_id===r.period_id).length:0;return{components:r.components.length,linked_notices:s}}return{}}function Ri(t,n){let e=P(t),r=Kn(e,n),[i]=r.splice(n.index,1);if(n.kind==="price_period"&&i){let s=i.period_id;if(s)for(let o of e.contracts[n.contract??-1].notices)o.period_id===s&&(o.period_id=null)}return e}var yo=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Ei(t){return!V(t)}function $o(t,n){let e=n??V(t);if(!e)throw new Error("end_required");let r={supplier:t.supplier,start:F(e,1),renewal:t.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of yo){let s=t[i];s!=null&&(r[i]=P(s))}return r}function Ti(t,n,e){let r=P(t),i=r.contracts[n];if(!i)throw new RangeError(`no contract ${n}`);if(!V(i)){if(!e)throw new Error("end_required");i.end=e}let s=$o(i),o=se(r,{kind:"contract",index:-1},s);return r=o.data,{data:r,ref:o.ref}}function _o(t,n){return{valid_from:n,valid_to:null,components:t.components.map(r=>{let{gross:i,includes_tax:s,...o}=P(r);return r.includes_tax&&r.gross!==void 0?{...o,gross:r.gross,includes_tax:!0}:o}),source_ref:null}}function Mi(t,n,e,r){let i=Ee(t,{kind:"price_period",contract:n,index:e});if(!i)throw new RangeError(`no price period ${e}`);return se(t,{kind:"price_period",contract:n,index:-1},_o(i,r))}function zn(t,n,e){let r=Ve(t,e);return(n==="gross"?r.gross:r.net)??""}function Di(t,n,e,r){let i=ht(e);if(i===null)return null;let{net:s,gross:o,includes_tax:a,...c}=t;return ht(zn(t,n,r))===i?P(t):n==="gross"&&t.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function Vn(t){let n=P(t);for(let e of n.contracts)for(let r of e.price_periods)r.components=r.components.map(i=>{let{gross:s,includes_tax:o,net:a,...c}=i;return o&&s!==void 0?{...c,gross:s,includes_tax:!0}:a===void 0?c:{...c,net:a}});return n}function je(t,n){let e=t.trim();return{value:e===""?null:e,problem:n!==void 0&&e.length>n?"text_too_long":null}}function Ye(t){let n=t.trim();return n===""?{value:null,problem:null}:{value:n,problem:qe(n)?null:"invalid_value"}}function Xe(t,n=0,e=Number.MAX_SAFE_INTEGER){let r=t.trim();if(r==="")return{value:null,problem:null};if(!/^\d+$/.test(r))return{value:null,problem:"invalid_value"};let i=Number(r);return{value:i,problem:i<n||i>e?"invalid_value":null}}function oe(t,n){return t==null?"":String(t).replace(".",n)}function he(t,n="any"){if(t.trim()==="")return{value:null,problem:null};let e=ht(t.trim());if(e===null)return{value:null,problem:"invalid_value"};if(gi(e)>6)return{value:e,problem:"too_many_decimals"};let r=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return n==="min0"&&r&&!i||n==="positive"&&(r||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Te={name:"source_ref",type:"text",max:200},zt={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},Te],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},Te],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:Mt},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:t=>t.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:t=>t.renewal==="fixed"},{name:"guarantee_type",type:"select",options:At,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:zr,empty:!0},{name:"special_window",type:"duration",visible:t=>t.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:Vr,empty:!0},{name:"lead_days",type:"lead_days"},Te],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},Te],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:Wr},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},Te],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},Te],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:jr},{name:"in_arrears",type:"boolean"},Te],bill:[]};function Ai(t,n={}){let e=n.day??"";switch(t){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function Pi(t,n,e="."){let r={},i=n;for(let s of zt[t]){let o=i[s.name];switch(s.type){case"boolean":r[s.name]=o===!0;break;case"tristate":r[s.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":r[s.name]=oe(o,e);break;case"duration":{let a=o;r[s.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};r[s.name]=Object.fromEntries(Oe.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:r[s.name]=o==null?"":String(o)}}return r}function wo(t,n){return t.visible?t.visible(n):!0}function Fi(t,n,e){let r=P(n),i=[],s=(o,a)=>(a.problem&&i.push({field:o,code:a.problem}),a.value);for(let o of zt[t]){if(o.type==="components")continue;if(!wo(o,e)){r[o.name]=null;continue}let a=e[o.name];switch(o.type){case"text":r[o.name]=s(o.name,je(String(a??""),o.max));break;case"date":r[o.name]=s(o.name,Ye(String(a??"")));break;case"integer":r[o.name]=s(o.name,Xe(String(a??""),o.min,o.max));break;case"decimal":r[o.name]=s(o.name,he(String(a??"")));break;case"select":{let c=String(a??""),d=o.options?.find(u=>String(u)===c);r[o.name]=c===""?null:d??c;break}case"boolean":r[o.name]=a===!0;break;case"tristate":r[o.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let c=a??{},d=s(o.name,Xe(String(c.number??"")));if(d===null&&String(c.number??"").trim()===""){r[o.name]=null;break}let u=n[o.name];r[o.name]={...u??{},number:d??0,unit:c.unit||"months"};break}case"lead_days":{let c=a??{},d=n[o.name]??{},u={};for(let[m,h]of Object.entries(d))Oe.includes(m)||(u[m]=h);for(let m of Oe){let h=Xe(String(c[m]??""),0,3650);h.problem?i.push({field:o.name,code:h.problem}):h.value!==null&&(u[m]=h.value)}r[o.name]=u;break}}o.required&&(r[o.name]===null||r[o.name]==="")&&(i.some(c=>c.field===o.name)||i.push({field:o.name,code:"required"}))}return{item:r,problems:i}}var ko=["electricity","gas","heat","internet","mobile","insurance","other"],So=36,fe=60,Jn=10,Co=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],Ni=Rt("offer.error",Co),Ro=["previous_year","average","typed","fixed_only","unavailable"];function Ui(t){return!!(t&&ko.includes(t))}function Wt(t,n){return t==="gas"?n||"kWh":t==="electricity"||t==="heat"?"kWh":null}function Gn(t){return{kind:t,basis:t==="base_fee"?"per_month":Se(t)[0],taxed:!0,label:"",mode:"gross",text:""}}function Zn(t){return{supplier:"",tariff:"",start:"",components:(te(t).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(Gn),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function $t(t,n,e,r,i){let s=Xe(t,e,r);return s.problem?(i.push({field:n,code:s.problem}),null):s.value}function Yn(t,n,e,r=!1){if(t.trim()==="")return e.push({field:n,code:"required"}),null;let i=he(t,r?"positive":"any");return i.problem&&e.push({field:n,code:i.problem}),i.value}function Vt(t,n,e,r){let i=je(t,100);return i.problem&&e.push({field:n,code:i.problem}),r&&i.value===null&&e.push({field:n,code:"required"}),i.value}function Ii(t,n,e){let r=$t(t.number,n,0,1200,e);return r===null?null:{number:r,unit:t.unit||"months"}}function jt(t,n){let e=[],r={};r.supplier=Vt(t.supplier,"supplier",e,!0);let i=Vt(t.tariff,"tariff",e,!1);i&&(r.tariff=i);let s=Ye(t.start);s.problem?e.push({field:"start",code:s.problem}):s.value!==null&&(r.start=s.value),t.components.length===0&&e.push({field:"components",code:"required"});let o=te(n);r.components=t.components.map((m,h)=>{let g=`components[${h}]`;o.includes(m.kind)||e.push({field:g,code:"invalid_value"});let f={kind:m.kind,basis:m.basis,taxed:m.taxed};if(m.kind==="other_fixed"){let k=Vt(m.label,`${g}.label`,e,!1);k&&(f.label=k)}let $=Yn(m.text,`${g}.amount`,e);return $!==null&&(m.mode==="gross"&&m.taxed?(f.gross=$,f.includes_tax=!0):f.net=$),f});let a=$t(t.minimum_term,"minimum_term",0,fe,e);a!==null&&(r.minimum_term=a);let c=Ii(t.notice_period,"notice_period",e);if(c&&(r.notice_period=c),r.renewal=t.renewal||"indefinite",r.renewal==="indefinite"){let m=Ii(t.renewal_notice,"renewal_notice",e);m&&(r.renewal_notice=m)}if(r.renewal==="fixed"){let m=$t(t.renewal_months,"renewal_months",1,1200,e);m!==null&&(r.renewal_months=m)}t.guarantee_type&&(r.guarantee_type=t.guarantee_type);let d=$t(t.guarantee_months,"guarantee_months",0,fe,e);d!==null&&(r.guarantee_months=d),t.bonuses.length>Jn&&e.push({field:"bonuses",code:"invalid_value"}),r.bonuses=t.bonuses.map((m,h)=>{let g=`bonuses[${h}]`,f={label:Vt(m.label,`${g}.label`,e,!0),amount:Yn(m.amount,`${g}.amount`,e,!0)},$=$t(m.after_months,`${g}.after_months`,0,fe,e);return $===null&&m.after_months.trim()===""&&e.push({field:`${g}.after_months`,code:"required"}),f.after_months=$,f});let u=null;if(t.consumption.trim()!==""){let m=Yn(t.consumption,"consumption",e,!0);m!==null&&Number(m)>0&&(u=Number(m))}return{offer:r,consumption:u,problems:e}}function Eo(t){let n=(t??"").split(".").filter(Boolean);n[0]==="offer"&&n.shift();let[e,r]=n;if(!e||e==="offer")return null;let i=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(i){let s=`${i[1]}[${i[2]}]`;return r?i[1]==="components"?["net","gross","includes_tax","amount"].includes(r)?`${s}.amount`:s:`${s}.${r}`:s}return e.replace(/\[\d+\]$/,"")}function qi(t){let n=new Map;for(let e of t){let r=Eo(e.path),i=n.get(r)??[];i.push(e),n.set(r,i)}return n}function Oi(t,n){let e=C(t.first_year)??t;return{fixed:b(e.fixed),consumptionCosts:b(e.consumption_costs),total:b(e.total),termTotal:b(t.term_total)??n,guaranteeUntil:_(t.guarantee_until),daysBeyondGuarantee:U(t.days_beyond_guarantee),daysWithoutPrice:U(t.days_without_price)}}function To(t){let n=C(t);return n?b(n.average):b(t)}function Li(t){if(t==null)return null;let n=b(t);if(n!==null)return{month:n,last:null};let e=C(t),r=b(e?.month);return e&&r!==null?{month:r,last:_(e.last)??_(e.date)}:null}function Mo(t,n){let e=C(t)??{},r=Array.isArray(e.bonuses)?e.bonuses.reduce((i,s)=>i+(b(C(s)?.amount??s)??0),0):U(e.bonuses);return{month:b(e.month)??n+1,first:_(e.first),last:_(e.last),current:b(C(e.current)?.total??e.current),offer:b(C(e.offer)?.total??e.offer),bonuses:r,cumulative:b(e.cumulative??e.cumulative_saving)}}function Bi(t,n,e){let r=t.filter(s=>s.month<=n);if(r.length<n)return null;let i=0;for(let s of r){let o=e(s);if(o===null)return null;i+=o}return i}function Hi(t){let n=C(t)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=Array.isArray(n.months)?n.months.map(Mo):[],r=Math.max(12,b(n.term_months)??12),i=C(n.basis)??{},s=C(n.current),o=C(n.offer)??{},a=C(n.switch)??{},c=C(a.special_cancellation),d=s?{...Oi(s,Bi(e,r,h=>h.current)),contractKey:_(s.contract_key),supplier:_(s.supplier)??"",tariff:_(s.tariff),assumedPrices:s.assumed_prices===!0,assumedDays:U(s.assumed_days)}:null,u={...Oi(o,Bi(e,r,h=>h.offer)),bonuses:(Array.isArray(o.bonuses)?o.bonuses:[]).map(h=>{let g=C(h)??{};return{label:_(g.label)??"",amount:b(g.amount)??0,expected:_(g.expected)}})},m=C(n.first_year)??{};return{valid:!0,today:_(n.today),currency:_(n.currency)??void 0,unit:_(n.unit),start:_(n.start)??"",firstYear:{first:_(m.first),last:_(m.last)},termMonths:r,horizonMonths:b(n.horizon_months)??Math.max(So,r),basis:{source:_(i.source)??"unavailable",consumption:b(i.consumption),basisDays:To(i.basis_days),scale:b(i.scale)},current:d,offer:u,savingPerYear:b(n.saving_per_year),bonusesInTerm:U(n.bonuses_in_term),savingOverTerm:b(n.saving_over_term),breakEven:Li(n.break_even),advantageEnds:Li(n.advantage_ends),complete:n.complete!==!1,months:e,switchDates:{currentEnd:_(a.current_end),lastCancelDay:_(a.last_cancel_day),earliestStart:_(a.earliest_start),gapDays:U(a.gap_days),overlapDays:U(a.overlap_days),specialCancellation:c?{key:_(c.key)??"",date:_(c.date)}:null,offerFirstEnd:_(a.offer_first_end),offerFirstCancelBy:_(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:C(n.contract)?n.contract:null}}function Ki(t){return t===null?"none":t>=.005?"better":t<=-.005?"worse":"even"}function zi(t){return{current:t.current?.termTotal??null,offer:t.offer.termTotal===null?null:t.offer.termTotal-t.bonusesInTerm}}function Vi(t,n){let e=[],r=B(n);if(t.current||e.push({key:"offer.mark.no_current",level:"info"}),!t.complete){let i=!1;t.current&&t.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:t.current.daysWithoutPrice,level:"warning"}),i=!0),t.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:t.offer.daysWithoutPrice,level:"warning"}),i=!0),r&&(t.basis.source==="fixed_only"||t.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),i=!0),i||e.push({key:"offer.mark.incomplete",level:"warning"})}if(t.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:t.current.assumedDays,level:"info"}),r)for(let[i,s]of[["current",t.current],["offer",t.offer]])!s||s.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${s.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${i}`,count:s.daysBeyondGuarantee,date:s.guaranteeUntil,level:"info"});return e}function Wi(t,n){let e=Ro.includes(t.basis.source)?t.basis.source:"unavailable";return e==="fixed_only"?B(n)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function ji(t){let n=t.switchDates,e=[];return t.current?(n.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:n.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),n.currentEnd&&e.push({key:"offer.switch.current_end",date:n.currentEnd})):e.push({key:"offer.switch.no_current"}),n.earliestStart&&e.push({key:"offer.switch.earliest_start",date:n.earliestStart}),e.push({key:"offer.switch.start",date:t.start}),n.gapDays>0&&e.push({key:"offer.switch.gap",count:n.gapDays}),n.overlapDays>0&&e.push({key:"offer.switch.overlap",count:n.overlapDays}),n.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:n.specialCancellation.date}),n.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:n.offerFirstCancelBy}),n.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:n.offerFirstEnd}),!n.offerFirstCancelBy&&!n.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function yt(t){return Math.round(t*10)/10}function Yi(t,n=720,e=240){let r=64,i=12,s=24,o=n-r-12,a=e-i-s,c=t.months,d=c.map(w=>w.cumulative).filter(w=>w!==null),u=Math.max(0,...d),m=Math.min(0,...d),h=Ft(u-m||1),g=Math.max(u>0?h:0,Math.ceil(u/h-1e-9)*h),f=Math.min(m<0?-h:0,Math.floor(m/h+1e-9)*h),$=g-f||h,k=a/$,O=w=>i+(g-w)*k,ye=[];for(let w=f;w<=g+h/2;w+=h)ye.push({value:yt(w)||0,y:yt(O(w))});let De=Math.max(1,c.length),S=o/De,J=w=>yt(r+w*S+S/2),y=w=>c.findIndex(j=>j.month===w),R=t.breakEven?y(t.breakEven.month):-1;return{width:n,height:e,left:r,top:i,plotWidth:o,plotHeight:a,zero:yt(O(0)),ticks:ye,points:c.map((w,j)=>w.cumulative===null?null:{x:J(j),y:yt(O(w.cumulative))}),bonuses:c.flatMap((w,j)=>w.bonuses>0?[{x:J(j),month:w.month}]:[]),labels:c.flatMap((w,j)=>w.month===1||w.month%6===0?[{x:J(j),month:w.month}]:[]),breakEven:R>=0?{x:J(R),month:c[R].month}:null}}var Do=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function Xn(t){if(Array.isArray(t))return t.map(Xn);let n=C(t);return n?Object.fromEntries(Object.entries(n).filter(([e])=>!Do.includes(e)).map(([e,r])=>[e,Xn(r)])):t}function Xi(t,n){let e=ft(t,n);return e!==null&&!t.contracts[e].end}function Ji(t){return F(t,-1)}function Gi(t,n,e,r){let i=t,s=ft(t,e);return s!==null&&r&&!t.contracts[s].end&&(i=P(t),i.contracts[s].end=r),se(i,{kind:"contract",index:-1},Xn(P(n)))}function Zi(t){return Re(t,fe)}function Qi(t){return t.pending?"computing":t.inputProblems>0?t.ownProblems>0?"findings":"incomplete_form":t.findings>0?"findings":t.shown&&!t.current?"outdated":null}var Ao=/^([^[\]]+)((?:\[\d+\])*)$/;function Qn(t){let n=[];for(let e of t.split(".")){if(e==="")continue;let r=Ao.exec(e);if(!r){n.push({name:e});continue}let i=[...r[2].matchAll(/\[(\d+)\]/g)].map(s=>Number(s[1]));if(i.length===0)n.push({name:r[1]});else{n.push({name:r[1],index:i[0]});for(let s of i.slice(1))n.push({name:"",index:s})}}return n}var Yt=Object.fromEntries(Object.entries(We).map(([t,n])=>[n,t])),Po=new Set(["net","gross","includes_tax"]);function es(t){if(t.length===0)return null;let[n,e]=t;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let r=Po.has(e.name)?"amount":e.name;return`components[${n.index}].${r}`}return n.name}function Xt(t){let n=Qn(t),[e,r]=n;if(!e||e.index===void 0||!(e.name in Yt))return{ref:null,field:e?e.name:null};let i=Yt[e.name];if(i==="contract"&&r&&r.index!==void 0&&r.name in Yt){let s=Yt[r.name];if(s!=="contract"&&s!=="tax_period"&&s!=="conversion_period")return{ref:{kind:s,contract:e.index,index:r.index},field:es(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:es(n.slice(1))}:{ref:null,field:e.name}}function ts(t){let n=new Map,e=[];for(let r of t){let{ref:i}=Xt(r.path??"");if(i===null){e.push(r);continue}let s=gt(i),o=n.get(s)??[];o.push(r),n.set(s,o)}return{byItem:n,general:e}}function ns(t){let n=new Map;for(let e of t){let{field:r}=Xt(e.path??""),i=n.get(r)??[];i.push(e),n.set(r,i)}return n}function Jt(t,n,e=!1){let r=gt(n);if(t.byItem.has(r))return!0;if(!e||n.kind!=="contract")return!1;let i=`contract:${n.index}/`;for(let s of t.byItem.keys())if(s.startsWith(i))return!0;return!1}var Fo=12;function is(t,n,e){let r=qn(t),i=Re(e,Fo),s=r.map(y=>{let R=t.contracts[y],w=V(R);return{index:y,start:R.start,end:w??In(i,R.start)??i,openEnded:!w,supplier:R.supplier??"",tariff:R.tariff??null,outcome:R.outcome??null,guarantee:R.guarantee_until??null}}),o=[];for(let y of s)o.push(y.start,y.end);let a=new Map;t.contracts.forEach((y,R)=>y.contract_key&&a.set(y.contract_key,R));let c=new Map;t.contracts.forEach((y,R)=>y.contract_id&&c.set(y.contract_id,R));let d=n.filter(y=>!!y.date);for(let y of d)o.push(y.date);let u=pi(...o)??e,m=In(...o,F(u,30))??F(e,30),h=Math.max(1,Bt(u,m)+1),g=y=>rs(Bt(u,y)/h*100),f=(y,R)=>rs((Bt(y,R)+1)/h*100,.4),$=s.map(y=>({index:y.index,start:y.start,end:y.end,openEnded:y.openEnded,left:g(y.start),width:f(y.start,y.end),supplier:y.supplier,tariff:y.tariff,outcome:y.outcome})),k=[];for(let y=1;y<s.length;y+=1){let R=s[y-1];if(R.openEnded)continue;let w=F(R.end,1),j=F(s[y].start,-1);w<=j&&k.push({first:w,last:j,left:g(w),width:f(w,j)})}let O=[];for(let y of s)y.guarantee&&O.push({kind:"guarantee",date:y.guarantee,left:g(y.guarantee),contract:y.index});for(let y of d){let R=(y.contract_id&&c.get(y.contract_id))??(y.contract_key&&a.get(y.contract_key))??null;O.push({kind:y.kind,date:y.date,left:g(y.date),contract:typeof R=="number"?R:null,key:y.key,state:y.state})}let ye=[],De=Number(u.slice(0,4))+1,S=Number(m.slice(0,4)),J=Math.max(1,Math.ceil((S-De+1)/12));for(let y=De;y<=S;y+=J)ye.push({label:String(y),left:g(`${y}-01-01`)});return{from:u,to:m,bars:$,gaps:k,marks:O,ticks:ye,today:e>=u&&e<=m?g(e):null}}function rs(t,n=0){return Math.min(100,Math.max(n,Math.round(t*100)/100))}function ss(t){return(t.advances??[]).length>0||!!t.billing_first_end}var Io=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],Zt=Rt("billing.error",Io);function Oo(t,n){return`${t}.bill_check.${n.replace(/-/g,"")}`}function os(t){let n=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(t.key??"");return n?`${n[1]}-${n[2]}-${n[3]}`:qe(t.effective)?t.effective:null}function as(t,n,e,r){let i=t.contracts[n];if(!i)return{periods:[],unmatched:[]};let s=i.bills??[],o=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(o.map(u=>u.end)),c=o.map(u=>{let m=i.contract_key?Oo(i.contract_key,u.end):null,h=m?r.find(f=>f.key===m):void 0,g=s.findIndex(f=>f.period_end===u.end);return{start:u.start,end:u.end,check:h?h.state??(h.completed?"completed":"open"):null,bill:g<0?null:g}}),d=s.map((u,m)=>({bill:u,i:m})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,m)=>u.bill.period_end<m.bill.period_end?1:u.bill.period_end>m.bill.period_end?-1:u.i-m.i).map(({i:u})=>u);return{periods:c,unmatched:d}}function ls(t,n){let e=t.contracts.findIndex(r=>n.contract_id&&r.contract_id===n.contract_id||n.contract_key&&r.contract_key===n.contract_key);return e<0?null:e}var Lo=["period_end","billed_from","billed_to","issued","new_advance_from"],cs=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function tr(t){return t.category==="gas"&&t.gasUnit==="m³"}function nr(t,n="."){let e=t.balance===null||t.balance===void 0?"":String(t.balance),r=e.startsWith("-");return{period_end:t.period_end??"",billed_from:t.billed_from??"",billed_to:t.billed_to??"",issued:t.issued??"",consumption:oe(t.consumption,n),consumption_unit:t.consumption_unit==="kWh"?"kWh":"m3",total:oe(t.total,n),credits:oe(t.credits,n),advances:oe(t.advances,n),balance:oe(r?e.slice(1):e,n),direction:e===""?"":r?"back_payment":"refund",new_advance:oe(t.new_advance,n),new_advance_from:t.new_advance_from??"",source_ref:t.source_ref??""}}function le(t,n,e,r){if(r==null&&!(e in n)){delete t[e];return}t[e]=r??null}function ds(t,n,e){let r=t,i=P(t),s=[],o=($,k)=>{s.some(O=>O.field===$)||s.push({field:$,code:k})},a=($,k)=>(k.problem&&o($,k.problem),k.value);for(let $ of Lo){let k=a($,Ye(n[$]));$==="period_end"?i[$]=k??"":le(i,r,$,k)}n.period_end.trim()===""&&o("period_end","required");let c=($,k,O)=>a($,he(k,O)),u=B(e.category)?c("consumption",n.consumption,"min0"):null;le(i,r,"consumption",Je(r.consumption,u)),tr(e)&&u!==null?le(i,r,"consumption_unit",n.consumption_unit==="kWh"?"kWh":r.consumption_unit?"m3":null):le(i,r,"consumption_unit",null);let m=c("total",n.total,"min0");i.total=Je(r.total,m)??"",n.total.trim()===""&&o("total","required"),le(i,r,"credits",Je(r.credits,c("credits",n.credits,"min0"))),le(i,r,"advances",Je(r.advances,c("advances",n.advances,"min0")));let h=c("balance",n.balance,"min0");h!==null&&n.direction===""&&o("balance","direction_required");let g=h!==null&&/^0*(\.0*)?$/.test(h),f=h===null?null:n.direction==="back_payment"&&!g?`-${h}`:h;return le(i,r,"balance",Je(r.balance,f)),le(i,r,"new_advance",Je(r.new_advance,c("new_advance",n.new_advance,"positive"))),le(i,r,"source_ref",a("source_ref",je(n.source_ref,200))),{bill:i,problems:s}}function Je(t,n){return n===null||typeof t!="string"&&typeof t!="number"?n:yi(String(t),n)===0?String(t):n}function us(t){return t===null?null:t==="consumption_unit"?"consumption":cs.includes(t)&&t!=="bill_id"?t:null}function ps(t){let n=new Map;for(let e of t){let r=Qn(e.path??""),i=r[0]?.name==="bill"?r.slice(1):r,s=us(i[0]?.name??null),o=n.get(s)??[];o.push(e),n.set(s,o)}return n}function ms(t){let n=new Map;for(let[e,r]of t){let i=us(e);n.set(i,[...n.get(i)??[],...r])}return n}function rr(t){let n={},e=t;for(let r of cs){let i=e[r];i!=null&&i!==""&&(n[r]=i)}return n}function hs(t,n,e,r){let i=rr(t),s=JSON.stringify(i),o=!!e&&n.length===0&&s!==r;return{key:s,request:o?i:null}}function Gt(t){let n=C(t);if(!n)return null;let e=b(n.amount);return e===null?null:{amount:e,percent:b(n.percent)}}function Qt(t){let n=C(t)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=C(n.period),r=C(n.range),i=C(n.own)??{},s=C(n.bill)??{},o=C(n.deviation)??{},a=_(s.consumption_unit);return{valid:!0,today:_(n.today),currency:_(n.currency)??void 0,unit:_(n.unit),period:e?{start:_(e.start),end:_(e.end),matched:e.matched!==!1}:null,range:r&&(_(r.first)||_(r.last))?{first:_(r.first),last:_(r.last),billedDates:r.billed_dates===!0}:null,own:{consumption:b(i.consumption),consumptionKwh:b(i.consumption_kwh),costs:b(i.costs),costsAtBilled:b(i.costs_at_billed_consumption),scale:b(i.scale),scaleRefused:i.scale_refused===!0,advances:b(i.advances),instalments:b(i.instalments),credits:b(i.credits),balance:b(i.balance),balanceAtBilled:b(i.balance_at_billed_consumption),days:b(i.days),daysWithoutPrice:b(i.days_without_price)??0,daysWithoutMeter:b(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:b(s.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:b(s.consumption_in_unit),total:b(s.total),credits:b(s.credits),advances:b(s.advances),balance:b(s.balance),balanceDerived:s.balance_derived===!0},deviation:{consumption:Gt(o.consumption),total:Gt(o.total),advances:Gt(o.advances),balance:Gt(o.balance),consumptionEffect:b(o.consumption_effect),priceEffect:b(o.price_effect)}}}function fs(t,n){let e=[];return(B(n)||t.bill.consumption!==null||t.own.consumption!==null)&&e.push({key:"consumption",bill:t.bill.consumptionInUnit??(t.bill.consumptionUnit?null:t.bill.consumption),own:t.own.consumption,deviation:t.deviation.consumption,quantity:!0}),e.push({key:"total",bill:t.bill.total,own:t.own.costs,deviation:t.deviation.total,quantity:!1}),t.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:t.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:t.bill.credits,own:t.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:t.bill.advances,own:t.own.advances,deviation:t.deviation.advances,quantity:!1}),e.push({key:"balance",bill:t.bill.balance,own:t.own.balanceAtBilled??t.own.balance,deviation:t.deviation.balance,quantity:!1}),e}function gs(t){let n=[];return(t.period===null||!t.period.matched)&&n.push({key:"unmatched"}),t.range===null&&n.push({key:"no_range"}),t.own.daysWithoutPrice>0&&n.push({key:t.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:t.own.daysWithoutPrice}}),t.own.daysWithoutMeter>0&&n.push({key:t.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:t.own.daysWithoutMeter}}),!t.own.complete&&t.own.daysWithoutPrice===0&&t.own.daysWithoutMeter===0&&t.range!==null&&n.push({key:"incomplete"}),t.bill.balanceDerived&&n.push({key:"balance_derived"}),t.own.scaleRefused&&n.push({key:"scale_refused"}),n}function Bo(t,n){let e=t==null?null:z(String(t)),r=n==null?null:z(String(n));return e!==null&&r!==null&&me(e)===me(r)}function No(t,n){let e=null;for(let r of t.advances??[])r.valid_from&&r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function Uo(t,n){if(!n?.valid_from||!qe(n.valid_from))return t;let e=Number(n.valid_from.slice(8,10)),[r,i]=t.split("-").map(Number),s=new Date(Date.UTC(r,i,0)).getUTCDate();return`${t.slice(0,8)}${String(Math.min(e,s)).padStart(2,"0")}`}function en(t,n,e){let r=e.new_advance,i=e.new_advance_from;if(!r||!i||!qe(i))return{state:"none",contract:null,advance:null};let s=Ht(t,i);if(s===null)return{state:"no_contract",contract:null,advance:null};let o=t.contracts[n],a=o?No(o,e.period_end):null,c={valid_from:Uo(i,a),amount:String(r),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},d=i.slice(0,7);return{state:(t.contracts[s].advances??[]).some(m=>m.valid_from?.slice(0,7)===d&&Bo(m.amount,r))?"taken":"ready",contract:s,advance:c}}function ir(t){if(t==null||t==="")return"";let n=typeof t=="number"?t:Number(t);return Number.isFinite(n)?n<0?"back_payment":"refund":""}function Ge(t,n){return t===""?null:n==="electricity_feed_in"?t==="refund"?"further_payment":"repayment":t}function bs(t){return t.contractSaved?t.pending?"comparing":t.shown&&!t.current?"outdated":!t.shown&&!t.failed?"waiting":null:"contract_unsaved"}function W(t,n,e){return n.length===0&&e.length===0?p:l`<ul class="messages" id=${t??p} role="alert">
    ${n.map(r=>l`<li>${r}</li>`)} ${e.map(r=>l`<li>${r.message||r.code}</li>`)}
  </ul>`}function Me(t){return t.own.length>0||t.found.length>0}function Ze(t){let n=[Me(t)?`${t.id}-msg`:"",t.help?`${t.id}-help`:""].filter(Boolean);return n.length?n.join(" "):p}function tn(t){return t.help?l`<span class="hint" id="${t.id}-help">${t.help}</span>`:p}function vs(t){return l`<label for=${t.id}>${t.label}${t.required?" *":""}</label>`}function Qe(t){let n=Me(t),e=t.type==="integer"&&t.numberInput!==!1;return l`<div class="field">
    ${vs(t)}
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
      aria-describedby=${Ze(t)}
      .value=${t.value}
      @input=${r=>t.onInput(r.target.value)}
    />
    ${tn(t)} ${W(`${t.id}-msg`,t.own,t.found)}
  </div>`}function ys(t){return l`<div class="field">
    ${vs(t)}
    <select
      id=${t.id}
      aria-invalid=${Me(t)?"true":"false"}
      aria-describedby=${Ze(t)}
      @change=${n=>t.onChange(n.target.value)}
    >
      ${t.options.map(([n,e])=>l`<option value=${n} ?selected=${t.value===n}>${e}</option>`)}
    </select>
    ${tn(t)} ${W(`${t.id}-msg`,t.own,t.found)}
  </div>`}function nn(t){let n=Me(t),e={number:t.number,unit:t.unit};return l`<fieldset aria-describedby=${Ze(t)}>
    <legend>${t.label}${t.required?" *":""}</legend>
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
    ${tn(t)} ${W(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function $s(t){return l`<div class="field">
    <label class="check"
      ><input
        type="checkbox"
        id=${t.id}
        .checked=${t.checked}
        aria-invalid=${Me(t)?"true":"false"}
        aria-describedby=${Ze(t)}
        @change=${n=>t.onChange(n.target.checked)}
      />${t.label}</label
    >
    ${tn(t)} ${W(`${t.id}-msg`,t.own,t.found)}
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
`;var be=class{constructor(n){this.timer=null;this.sequence=0;this.running=0;this.request=n.request,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let r=await this.request(n);return e===this.sequence&&this.onResult(r),r}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let r=await this.request(n);e===this.sequence&&this.onResult(r)}catch(r){e===this.sequence&&this.onError(r)}finally{this.running-=1}}};var Ho=x`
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
`,sr=class extends T{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=n=>n,this.locale="en"}static{this.styles=[A,pe,ge,Ho,x`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(n){return n===null?"–":E(n,this.view?.currency??this.currency,this.locale)}signed(n){return K(n,this.view?.currency??this.currency,this.locale)}quantity(n,e,r=!1){if(n===null)return"–";let i=Ce(Math.abs(n),e,this.locale);return!r||Math.abs(n)<1e-9?n<0?`−${i}`:i:`${n>0?"+":"−"}${i}`}deviation(n,e,r){if(!n||n.amount===null)return"–";let i=e?this.quantity(n.amount,r,!0):this.signed(n.amount);return n.percent===null?i:`${i} (${Be(n.percent,this.locale)})`}render(){let n=this.view,e=this.t;if(!n)return p;let r=n.unit,i=fs(n,this.category),s=gs(n),o=this.locale,a=()=>{if(n.bill.consumptionUnit==="kWh"){let c=this.quantity(n.bill.consumption,"kWh");return n.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(n.bill.consumptionInUnit,r)}`}return this.quantity(n.bill.consumption,r)};return l`
      ${n.range?l`<p class="hint flush">
            ${e(n.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:v(n.range.first,o),last:v(n.range.last,o)})}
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
    `}};D("household-contracts-bill-comparison",sr);var Ko=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),zo=0,Vo=x`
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
`,or=class extends T{constructor(){super();this.inputKey="";this.answeredKey="";this.requested=null;this.initialized=!1;this.uid=`b${zo+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.form=nr({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new be({request:e=>(this.requested=e,this.pending=!0,Tt(this.hass,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.answeredKey=this.requested?.key??"",this.error=I(e,this.t,Zt)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},form:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[A,ge,Vo,x`
      section {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 12px;
      }
    `]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=nr(this.item,this.decimalSign))}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return ds(this.item,this.form,this.context)}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r]));let{bill:i,problems:s}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:s},bubbles:!0,composed:!0})),this.schedule(i,s)}schedule(e,r){let{key:i,request:s}=hs(e,r,this.contractId,this.answeredKey);if(this.inputKey=i,s===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:s})}onResult(e){this.pending=!1,this.error=null;let r=Qt(e),i=this.requested?.key??"";if(this.answeredKey=i,!r.valid){this.compareFindings=ps(r.findings);return}this.compareFindings=new Map,this.result=r,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(r=>this.touched.has(r.field)||r.code!=="required")}serverFindings(){let e=ms(this.findings);for(let[r,i]of this.compareFindings)e.set(r,[...e.get(r)??[],...i]);return e}state(e,r,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:r.filter(s=>s.field===e).map(s=>this.t(s.code==="direction_required"?"billing.problem.direction_required":`problem.${s.code}`)),found:_s(i.get(e)??[]),help:Ko.has(e)?this.t(`billing.help.${e}`):void 0}}messages(e,r,i){let s=this.state(e,r,i);return W(`${s.id}-msg`,s.own,s.found)}invalid(e,r,i){return r.some(s=>s.field===e)||(i.get(e)?.length??0)>0}input(e,r,i,s,o={}){let a=this.state(e,i,s);return Qe({...a,label:o.label??a.label,required:o.required,type:r,value:String(this.form[e]??""),min:r==="date"?o.min??Fe:void 0,max:r==="date"?o.max??Ie:void 0,maxlength:e==="source_ref"?200:void 0,onInput:c=>this.change({[e]:c},e)})}render(){let e=this.t,r=this.problems(),i=this.serverFindings(),s=this.context.category,o=s==="electricity_feed_in",a=F(this.today??ue(),-1),c=_s(i.get(null)??[]),d=tr(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,m=`${this.uid}-balance`,h=`${this.uid}-direction`,g=this.invalid("balance",r,i);return l`<form @submit=${this.submit} novalidate>
      ${c.length?l`<ul class="messages" role="alert">${c.map(f=>l`<li>${f.message||f.code}</li>`)}</ul>`:p}
      <p class="hint flush">${e("billing.form.intro")}</p>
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
                    @change=${f=>this.change({consumption_unit:f.target.value==="kWh"?"kWh":"m3"},"consumption")}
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
              <option value="refund" ?selected=${this.form.direction==="refund"}>${e(`billing.direction.${Ge("refund",s)}`)}</option>
              <option value="back_payment" ?selected=${this.form.direction==="back_payment"}>
                ${e(`billing.direction.${Ge("back_payment",s)}`)}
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
      <span class="hint source-hint">${e("help.source_ref")}</span>
      ${this.renderComparison()}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${e("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||e("action.apply")}</button>
      </div>
    </form>`}renderComparison(){let e=this.t,r=bs({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=r?e(`billing.status.${r}`):"";return l`<section aria-labelledby="${this.uid}-cmp">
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
    </section>`}};function _s(t){let n=new Set;return t.filter(e=>{let r=`${e.code}|${e.message??""}`;return n.has(r)?!1:(n.add(r),!0)})}D("household-contracts-bill-form",or);var rn=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(r=>r!==n&&r!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var Wo=3e4,jo=3e5,sn=class{constructor(n){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenHass=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=n,n.addController(this),this.validator=new be({request:e=>(this.validating=!0,this.changed(),Ir(this.host.hass,this.host.serviceId,Vn(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??ue()}hostConnected(){this.host.hass&&this.subscribe()}hostUpdate(){this.host.hass!==this.seenHass&&this.host.hass&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenHass=this.host.hass}hostDisconnected(){this.validator.cancel();let n=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,n&&Promise.resolve(n()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let n=this.host.serviceId,e=++this.loadSequence;this.loadedId=n,this.validator.cancel(),this.loadError=null,this.changed();try{let[r,i]=await Promise.all([Fr(this.host.hass,n),Et(this.host.hass).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=r,this.balance=Ut(i?.services?.find(s=>s.service_id===n)?.balance),this.original=Si(r.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new rn(r.revision),this.changed(),!0)}catch(r){return e!==this.loadSequence||(this.loadError=r??new Error("unknown"),this.changed()),!1}}setDraft(n){this.draft=n,this.candidate=null,this.dirty=wi(this.original,n),this.dirty?this.validator.schedule(n):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(n){this.candidate=n,this.validator.schedule(n)}dropCandidate(){let n=this.candidate!==null;this.candidate=null,!(!n||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let n=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),n===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),n===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let n=this.tracker;this.saving=!0,this.changed(),n.startSave();try{let e=await Or(this.host.hass,this.host.serviceId,Vn(this.draft),n.revision);return e.saved?(n.saved(e.revision),{kind:"saved",stale:n.isStale}):(n.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return _n(e)==="stale"?(n.rejectedStale(),this.stale=!0,{kind:"stale"}):(n.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let n=await Nr(this.host.hass,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=n,this.subscribeFailures=0):Promise.resolve(n()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let n=Math.min(Wo*2**this.subscribeFailures,jo);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.hass&&this.subscribe()},n)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let n=this.host.hass?.connection;!n||n===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),n.addEventListener?.("ready",this.onReady),this.readyConnection=n)}};function xs(t,n,e){let r=(t.contracts[n]?.bills??[])[e];if(!r)return null;let i=en(t,n,r);if(i.state!=="ready"||i.contract===null||!i.advance)return null;let{data:s,ref:o}=se(t,{kind:"advance",contract:i.contract,index:-1},i.advance);return{data:s,ref:o,contract:i.contract}}function ws(t,n,e){let r=t.contracts[n];return!!(r?.contract_id&&(r.bills??[])[e])}async function ks(t,n,e,r,i){let s=e.contracts[r],o=(s.bills??[])[i];try{let a=Qt(await Tt(t,n,s.contract_id,rr(o)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function Ss(t,n){let e=t.t,r=t.draft,i=r.contracts[n.ref.contract??-1];return l`<household-contracts-dialog open wide .heading=${n.heading} @hc-dialog-cancel=${n.onClose}>
    <household-contracts-bill-form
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
      .unit=${Wt(r.category,n.gasUnit)}
      .today=${t.today}
      .submitLabel=${e("action.apply")}
      @hc-form-input=${n.onInput}
      @hc-form-submit=${n.onSubmit}
      @hc-form-cancel=${n.onClose}
    ></household-contracts-bill-form>
    <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
  </household-contracts-dialog>`}function Cs(t,n,e,r,i){let s=t.t,o={kind:"bill",contract:n,index:e},a=()=>r.error?l`<p class="error-text" role="alert">${I(r.error,s,Zt)}</p>`:r.findings?l`<p class="error-text" role="alert">${s("billing.compare.invalid")}</p>
        <ul>${r.findings.map(c=>l`<li>${c.message||c.code}</li>`)}</ul>`:r.result?l`<household-contracts-bill-comparison
      .view=${r.result}
      .category=${t.draft.category}
      .t=${s}
      .locale=${t.locale}
      .currency=${t.currency}
    ></household-contracts-bill-comparison>`:l`<p class="muted" role="status">${s("billing.status.comparing")}</p>`;return l`<household-contracts-dialog open wide .heading=${s("billing.compare.heading",{bill:t.describe(o)})} @hc-dialog-cancel=${i}>
    ${a()}
    <div class="buttons">
      <button class="primary" @click=${i}>${s("billing.action.close")}</button>
    </div>
  </household-contracts-dialog>`}function et(t){return re(t.supplier,t.tariff)}function _t(t){return t.state?t.state:t.completed?"completed":"open"}function M(t,n){return l`<div><dt>${t}</dt><dd>${n}</dd></div>`}function ve(t,n){return t.map((e,r)=>({key:n(e)??"",index:r})).sort((e,r)=>e.key<r.key?-1:e.key>r.key?1:e.index-r.index).map(e=>e.index)}function Y(t,n,e=!1){return[Jt(n,t)?"has-findings":"",e?"inactive":""].join(" ").trim()}function Q(t,n,e=p){let r=t.t,i=t.describe(n);return l`<td class="actions-cell">
    <div class="actions">
      <button class="small" aria-label="${r("action.edit")}: ${i}" @click=${()=>t.open(n)}>${r("action.edit")}</button>
      ${e}
      <button class="small danger" aria-label="${r("action.delete")}: ${i}" @click=${()=>t.ask({type:"delete",ref:n})}>
        ${r("action.delete")}
      </button>
    </div>
  </td>`}function X(t,n,e,r,i){return l`<div class="section-head">
    <h3 id=${n}>${e}</h3>
    ${r?l`<button class="small" @click=${r}>${i??t.t("action.add")}</button>`:p}
  </div>`}function Rs(t,n,e,r){let i=t.t,s=t.draft?Ht(t.draft,t.today)===e:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
    ${X(t,"bi-h",i("section.billing"))}
    <dl class="terms">
      ${M(i("field.billing_first_end"),n.billing_first_end?v(n.billing_first_end,t.locale):i("billing.from_start"))}
      ${M(i("field.billing_months"),String(n.billing_months??12))}
      ${M(i("billing.last_day"),V(n)?v(V(n),t.locale):i("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${()=>t.open({kind:"contract",index:e})}>${i("action.edit_billing")}</button></div>
    ${s&&t.balance?Yo(t,t.balance):p}
    ${Xo(t,n,e,r)}
  </div>`}function Yo(t,n){let e=t.t,r=t.locale,i=t.currency,s=t.draft?.category??"other",o=Ge(ir(n.balance),s);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${e("billing.balance.title")}</h4>
      ${n.warning?l`<span class="badge warning">${e(`billing.warning.${n.warning}`)}</span>`:p}
    </div>
    <dl class="terms">
      ${M(e("billing.balance.expected"),`${K(n.balance,i,r)}${o?` (${e(`billing.direction.${o}`)})`:""}`)}
      ${M(e("billing.balance.range"),n.low!==null&&n.high!==null?e("billing.balance.between",{low:K(n.low,i,r),high:K(n.high,i,r)}):e("billing.balance.no_range"))}
      ${M(e("billing.balance.period"),`${v(n.periodStart,r)} – ${v(n.periodEnd,r)}`)}
      ${M(e("billing.balance.advances"),E(n.advances,i,r))}
      ${M(e("billing.balance.threshold"),n.threshold===null?e("billing.balance.warning_off"):E(n.threshold,i,r))}
      ${M(e("billing.balance.drift"),n.drift===null?e("billing.balance.no_drift"):Be(n.drift,r)||"0 %")}
      ${M(e("billing.balance.projection"),`${e(`billing.projection.${n.projection??"unavailable"}`)}${n.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`)}
    </dl>
    <p class="muted fine-print">${e("billing.balance.note")}</p>
  </div>`}function Xo(t,n,e,r){let i=t.t,s=t.draft,o=n.bills??[];if(!ss(n)&&o.length===0)return p;let a=as(s,e,t.result?.billing_periods??[],t.result?.deadlines??[]),c=t.locale,d=t.currency,u=(h="")=>t.open({kind:"bill",contract:e,index:-1},!0,{period_end:h,total:""}),m=h=>{let g=o[h],f=Ge(ir(g.balance),s.category);return l`<td class="num">${E(g.total,d,c,6)}</td>
      <td class="num">${g.balance===null||g.balance===void 0||g.balance===""?"–":l`${E(String(g.balance).replace(/^-/,""),d,c,6)}${f?l`<br /><span class="muted">${i(`billing.direction.${f}`)}</span>`:p}`}</td>
      ${Jo(t,e,h)}`};return l`<div class="subsection" role="group" aria-labelledby="bills-h">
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
              <td>${i("billing.bills.ending",{date:v(o[h].period_end,c)})} <span class="badge warning">${i("billing.bills.unmatched")}</span></td>
              <td>–</td>
              ${m(h)}
            </tr>`)}
          </tbody></table></div>`}
    ${a.unmatched.length?l`<p class="muted fine-print">${i("billing.bills.unmatched_hint")}</p>`:p}
  </div>`}function Jo(t,n,e){let r=t.t,i=t.draft,s=i.contracts[n],o=(s.bills??[])[e],a={kind:"bill",contract:n,index:e},c=t.describe(a),d=en(i,n,o),u=l`<button
    class="small"
    ?disabled=${!s.contract_id}
    title=${s.contract_id?p:r("billing.status.contract_unsaved")}
    aria-label="${r("billing.action.compare")}: ${c}"
    @click=${()=>t.compare(n,e)}
  >${r("billing.action.compare")}</button>`,m=d.state==="none"?p:l`<button
            class="small"
            ?disabled=${d.state!=="ready"}
            title=${d.state==="no_contract"?r("billing.take.no_contract"):p}
            aria-label="${r("billing.action.take")}: ${c}"
            @click=${()=>t.takeAdvance(n,e)}
          >${r("billing.action.take")}</button>
          ${d.state==="taken"?l`<span class="badge success">${r("billing.take.taken")}</span>`:p}
          ${d.state==="no_contract"?l`<span class="badge">${r("billing.take.no_contract_short")}</span>`:p}`;return Q(t,a,l`${u}${m}`)}function Es(t,n){if(n.kind!=="bill_check"||_t(n)!=="open"||!t.draft)return p;let e=ls(t.draft,n),r=os(n);if(e===null||!r||(t.draft.contracts[e].bills??[]).some(s=>s.period_end===r))return p;let i=t.t;return l`<button
    class="small"
    aria-label="${i("billing.action.record")}: ${v(r,t.locale)}"
    @click=${()=>{t.select(e),t.open({kind:"bill",contract:e,index:-1},!0,{period_end:r,total:""})}}
  >${i("billing.action.record")}</button>`}function Ts(t,n,e,r){let i=t.t,s={kind:"contract",index:e},o=t.locale,a=d=>d?`${d.number} ${i(d.number===1?`unit_one.${d.unit}`:`unit.${d.unit}`)}`:"–",c=n.first_term_end?v(n.first_term_end,o):n.minimum_term?n.minimum_term===1?i("contract.month_one"):i("contract.months",{count:n.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${et(n)}</h2>
        <span class="muted">${n.contract_key??i("contract.new_key")}</span>
        ${Jt(r,s)?l` <span class="badge error">${i("findings.badge")}</span>`:p}
        ${n.outcome?l` <span class="badge">${i(`outcome.${n.outcome}`)}</span>`:p}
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
      ${n.renewal==="indefinite"?M(i("field.renewal_notice"),a(n.renewal_notice)):p}
      ${n.renewal==="fixed"?M(i("field.renewal_months"),String(n.renewal_months??"–")):p}
      ${M(i("contract.guarantee"),n.guarantee_until?`${n.guarantee_type?i(`option.guarantee_type.${n.guarantee_type}`)+", ":""}${i("common.until_date",{date:v(n.guarantee_until,o)})}`:"–")}
      ${M(i("field.special_preset"),n.special_preset?i(`option.special_preset.${n.special_preset}`):i("option.category_default"))}
      ${n.source_ref?M(i("field.source_ref"),n.source_ref):p}
    </dl>
    ${Go(t,n,e,r)} ${Zo(t,n,e,r)}
    ${Qo(t,n,e,r)} ${ea(t,n,e,r)}
    ${Rs(t,n,e,r)}
  </section>`}function Go(t,n,e,r){let i=t.t,s=t.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
    ${X(t,"pp-h",i("section.price_periods"),()=>t.open({kind:"price_period",contract:e,index:-1},!0),i("action.add_price_period"))}
    ${n.price_periods.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr>
            <th>${i("field.valid_from")}</th><th>${i("field.valid_to")}</th><th>${i("field.components")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th>
          </tr></thead>
          <tbody>
            ${ve(n.price_periods,o=>o.valid_from).map(o=>{let a=n.price_periods[o],c={kind:"price_period",contract:e,index:o},d=$i(n,a.valid_from),u=ze(s,a.valid_from);return l`<tr class=${Y(c,r,d)}>
                <td>${v(a.valid_from,t.locale)} ${d?l`<span class="badge">${i("common.inactive")}</span>`:p}</td>
                <td>${a.valid_to?v(a.valid_to,t.locale):"–"}</td>
                <td><ul class="components">
                  ${a.components.map(m=>{let h=Ve(m,u),g=m.kind==="other_fixed"&&m.label?m.label:i(`option.component_kind.${m.kind}`);return l`<li>${g}, ${i(`option.basis.${m.basis}`)}:
                      ${i("price.gross")} ${h.gross===null?"–":N(h.gross,t.locale)} /
                      ${i("price.net")} ${h.net===null?"–":N(Ke(h.net),t.locale)}
                      ${m.taxed===!1?l`<span class="badge">${i("price.untaxed")}</span>`:p}</li>`})}
                </ul></td>
                ${Q(t,c,l`<button class="small" aria-label="${i("action.copy")}: ${t.describe(c)}" @click=${()=>t.ask({type:"copy_period",ref:c})}>${i("action.copy")}</button>`)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Zo(t,n,e,r){let i=t.t;return l`<div class="section" role="region" aria-labelledby="no-h">
    ${X(t,"no-h",i("section.notices"),()=>t.open({kind:"notice",contract:e,index:-1},!0),i("action.add_notice"))}
    ${n.notices.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.received")}</th><th>${i("field.effective")}</th><th>${i("field.kind")}</th><th>${i("field.special_cancellation")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(n.notices,s=>s.effective).map(s=>{let o=n.notices[s],a={kind:"notice",contract:e,index:s},c=o.special_cancellation===!0?i("option.yes"):o.special_cancellation===!1?i("option.no"):i("option.default");return l`<tr class=${Y(a,r)}>
                <td>${v(o.received,t.locale)}</td>
                <td>${v(o.effective,t.locale)}</td>
                <td>${i(`option.kind.${o.kind}`)}</td>
                <td>${c}</td>
                ${Q(t,a)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Qo(t,n,e,r){let i=t.t,s=t.currency;return l`<div class="section" role="region" aria-labelledby="bo-h">
    ${X(t,"bo-h",i("section.bonuses"),()=>t.open({kind:"bonus",contract:e,index:-1},!0),i("action.add_bonus"))}
    ${n.bonuses.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.label")}</th><th class="num">${i("field.amount")}</th><th>${i("field.expected")}</th><th>${i("field.received")}</th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(n.bonuses,o=>o.expected).map(o=>{let a=n.bonuses[o],c={kind:"bonus",contract:e,index:o};return l`<tr class=${Y(c,r)}>
                <td>${a.label}</td>
                <td class="num">${E(a.amount,s,t.locale,6)}</td>
                <td>${v(a.expected,t.locale)}</td>
                <td>${a.received?v(a.received,t.locale):l`<span class="badge warning">${i("bonus.pending")}</span>`}</td>
                ${Q(t,c)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function ea(t,n,e,r){let i=t.t,s=t.currency;return l`<div class="section" role="region" aria-labelledby="ad-h">
    ${X(t,"ad-h",i("section.advances"),()=>t.open({kind:"advance",contract:e,index:-1},!0),i("action.add_advance"))}
    ${n.advances.length===0?l`<p class="muted">${i("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${i("field.first_instalment")}</th><th class="num">${i("field.amount")}</th><th>${i("field.interval_months")}</th><th><span class="visually-hidden">${i("common.state")}</span></th><th><span class="visually-hidden">${i("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(n.advances,o=>o.valid_from).map(o=>{let a=n.advances[o],c={kind:"advance",contract:e,index:o},d=_i(n,a);return l`<tr class=${Y(c,r,d)}>
                <td>${v(a.valid_from,t.locale)}</td>
                <td class="num">${E(a.amount,s,t.locale,6)}</td>
                <td>${i(`option.interval_months.${a.interval_months??1}`)}</td>
                <td>
                  ${a.in_arrears?l`<span class="badge">${i("advance.in_arrears")}</span>`:p}
                  ${d?l`<span class="badge">${i("common.inactive")}</span>`:p}
                </td>
                ${Q(t,c)}
              </tr>`})}
          </tbody></table></div>`}
  </div>`}function Ms(t,n,e,r){if(n)return l`<p class="error-text" role="alert">${I(n,e)}</p>`;if(!t)return l`<p class="muted" role="status">${e("status.checking")}</p>`;let i=t.findings??[],s=t.changes??[],o=t.deadlines??{},a=t.gaps??[],c=(d,u)=>u&&u.length?l`<h3>${d}</h3><ul>${u.map(m=>l`<li>${v(m.date,r)}: ${m.title??e(`deadline_kind.${m.kind}`)}</li>`)}</ul>`:p;return l`
      ${i.length?l`<p class="error-text" role="alert">${e("preview.invalid",{count:i.length})}</p>
            <ul>${i.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <h3>${e("preview.changes")}</h3>
      ${s.length?l`<ul>${s.map(d=>l`<li>${e(`change.${d.change}`)}: ${e(`kind.${d.type}`)}
              ${d.type==="contract"?d.id:d.contract_key?`(${d.contract_key})`:d.type==="tax_period"||d.type==="conversion_period"?v(d.id,r):""}</li>`)}</ul>`:l`<p class="muted">${e("preview.no_changes")}</p>`}
      ${c(e("preview.deadlines_added"),o.added)}
      ${c(e("preview.deadlines_changed"),o.changed)}
      ${c(e("preview.deadlines_removed"),o.removed)}
      ${a.length?l`<h3>${e("preview.gaps")}</h3><ul>${a.map(d=>l`<li>${e(`gap.${d.kind}`)}: ${v(d.first,r)} – ${d.last?v(d.last,r):e("contract.open_ended")}</li>`)}</ul>`:p}
    `}function As(t,n){let e=t.t,r=t.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
    ${X(t,"tax-h",e("section.tax_periods"),()=>t.open({kind:"tax_period",index:-1},!0),e("action.add_tax_period"))}
    ${r.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${e("field.valid_from")}</th><th class="num">${e("field.rate")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(r,i=>i.valid_from).map(i=>{let s=r[i],o={kind:"tax_period",index:i};return l`<tr class=${Y(o,n)}>
                <td>${v(s.valid_from,t.locale)}</td>
                <td class="num">${N(s.rate,t.locale)} %</td>
                ${Q(t,o)}
              </tr>`})}
          </tbody></table></div>`}
  </section>`}function Ps(t,n){let e=t.t,r=t.draft,i=r.conversion_periods??[],s=t.result?.gas_unit;return r.category!=="gas"||s!=="m³"&&i.length===0?p:l`<section class="card section" aria-labelledby="conv-h">
    ${X(t,"conv-h",e("section.conversion_periods"),()=>t.open({kind:"conversion_period",index:-1},!0),e("action.add_conversion_period"))}
    ${i.length===0?l`<p class="muted">${e("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${e("field.valid_from")}</th><th class="num">${e("field.calorific_value")}</th><th class="num">${e("field.z_number")}</th><th><span class="visually-hidden">${e("common.actions")}</span></th></tr></thead>
          <tbody>
            ${ve(i,o=>o.valid_from).map(o=>{let a=i[o],c={kind:"conversion_period",index:o};return l`<tr class=${Y(c,n)}>
                <td>${v(a.valid_from,t.locale)}</td>
                <td class="num">${N(a.calorific_value,t.locale)}</td>
                <td class="num">${N(a.z_number,t.locale)}</td>
                ${Q(t,c)}
              </tr>`})}
          </tbody></table></div>`}
  </section>`}function Fs(t){let n=t.t,e=t.result?.deadlines??[];return l`<section class="card section" aria-labelledby="dl-h">
    ${X(t,"dl-h",n("section.deadlines"))}
    <p class="muted">${n("deadlines.read_only")}</p>
    ${t.dirty?l`<p class="muted">${n("deadlines.saved_state")}</p>`:p}
    ${e.length===0?l`<p class="muted">${n("common.none")}</p>`:l`<div class="table-wrap"><table>
          <thead><tr><th>${n("deadline.date")}</th><th>${n("deadline.kind")}</th><th>${n("deadline.contract")}</th><th>${n("deadline.remind_on")}</th><th>${n("deadline.state")}</th><th><span class="visually-hidden">${n("common.actions")}</span></th></tr></thead>
          <tbody>
            ${e.map(r=>l`<tr class=${r.state&&r.state!=="open"?"inactive":""}>
              <td>${v(r.date,t.locale)} ${r.overdue&&_t(r)==="open"?l`<span class="badge error">${n("deadline.overdue")}</span>`:p}</td>
              <td>${n(`deadline_kind.${r.kind}`)}${Ds(r)?l` <span class="badge warning">${n(`billing.warning.${Ds(r)}`)}</span>`:p}</td>
              <td>${r.contract_key??"–"}</td>
              <td>${r.remind_on?v(r.remind_on,t.locale):"–"}</td>
              <td>${n(`deadline_state.${_t(r)}`)}${r.decision?l`, ${n(`outcome.${r.decision}`)}`:p}</td>
              <td class="actions-cell">${Es(t,r)}</td>
            </tr>`)}
          </tbody></table></div>`}
  </section>`}function Ds(t){let n=t.balance_direction;return t.kind==="advance_check"&&(n==="shortfall"||n==="surplus")?n:null}function Is(t,n=Se(t)[0]){return{kind:t,basis:n,taxed:!0,label:"",mode:"gross",text:"",edited:!0}}function Os(t,n,e){let r=n===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:r,text:zn(t,r,n).replace(".",e),edited:!1}}function ar(t){return{...t.original,kind:t.kind,basis:t.basis,taxed:t.taxed,label:t.kind==="other_fixed"&&t.label.trim()?t.label.trim():null}}function lr(t,n){let e=ar(t);return t.edited===!1?e:Di(e,t.mode,t.text,n)}function cr(t,n){let e=lr(t,n);if(!e)return null;let r=Ve(e,n);return t.mode==="gross"?r.net:r.gross}function on(t,n,e,r){if(t.mode===n)return t;let i=cr(t,e);return{...t,mode:n,text:i===null?t.text:Ke(i).replace(".",r)}}function Ls(t){return t.text.trim()===""?"required":he(t.text).problem}function Bs(t,n){let e=te(t);return e.includes(n)?e:[...e,n]}function Ns(t,n){let e=Se(t);return e.includes(n)?e:[...e,n]}function an(t){let n=t.t;return t.rows.map((e,r)=>{let i=t.idOf(r),s=t.messagesOf(r),o=cr(e,t.rate),a=c=>t.onChange(r,c);return l`<div class="component" role="group" aria-label=${n("price.component_n",{n:r+1})}>
      <div class="component-grid">
        <div class="field">
          <label for="${i}-kind">${n("field.kind")}</label>
          <select
            id="${i}-kind"
            @change=${c=>{let d=c.target.value,u=Se(d);a({kind:d,basis:u.includes(e.basis)?e.basis:u[0]})}}
          >
            ${Bs(t.category,e.kind).map(c=>l`<option value=${c} ?selected=${e.kind===c}>${n(`option.component_kind.${c}`)}</option>`)}
          </select>
        </div>
        <div class="field">
          <label for="${i}-basis">${n("field.basis")}</label>
          <select id="${i}-basis" @change=${c=>a({basis:c.target.value})}>
            ${Ns(e.kind,e.basis).map(c=>l`<option value=${c} ?selected=${e.basis===c}>${n(`option.basis.${c}`)}</option>`)}
          </select>
        </div>
        ${e.kind==="other_fixed"?l`<div class="field">
              <label for="${i}-label">${n("field.component_label")}</label>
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
          />${n("field.taxed")}</label
        >
      </div>
      <div class="component-grid">
        <div class="field">
          <label for="${i}-mode">${n("field.entry_mode")}</label>
          <select
            id="${i}-mode"
            ?disabled=${!e.taxed}
            @change=${c=>t.onMode(r,c.target.value)}
          >
            <option value="gross" ?selected=${e.mode==="gross"}>${n("price.includes_tax")}</option>
            <option value="net" ?selected=${e.mode==="net"}>${n("price.excludes_tax")}</option>
          </select>
        </div>
        <div class="field">
          <label for="${i}-amount">${n("field.amount")} *</label>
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
            >${e.taxed?l`${e.mode==="gross"?n("price.net"):n("price.gross")}:
                ${o===null?"–":N(Ke(o),t.locale)}`:n("price.untaxed")}</span
          >
          <button type="button" class="small danger" @click=${()=>t.onRemove(r)}>${n("action.remove_component")}</button>
        </div>
      </div>
      ${W(`${i}-amount-msg`,s.own,s.found)}
    </div>`})}var ta=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),na=0,dr=class extends T{constructor(){super();this.uid=`f${na+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[A,ge,x`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=Pi(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(r=>Os(r,e,this.context.decimalSign))}}rate(e){return ze(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:r}=Fi(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),s=[];this.rows.forEach((o,a)=>{let c=o.edited===!1?null:Ls(o);c&&r.push({field:`components[${a}].amount`,code:c}),s.push(lr(o,i)??ar(o))}),e.components=s}return{item:e,problems:r}}changed(){let{item:e,problems:r}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:r},bubbles:!0,composed:!0}))}setValue(e,r){this.values={...this.values,[e]:r},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${zt[this.kind].map(r=>r.visible&&!r.visible(this.values)?p:this.renderField(r,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,r){return{server:this.findings.get(e)??[],own:r.filter(i=>i.field===e)}}renderMessages(e,r,i){return e.length===0&&r.length===0?p:l`<ul class="messages" id=${i??p} role="alert">
      ${r.map(s=>l`<li>${this.t(`problem.${s.code}`)}</li>`)}
      ${e.map(s=>l`<li>${s.message||s.code}</li>`)}
    </ul>`}renderField(e,r){let i=this.t,{server:s,own:o}=this.messagesFor(e.name,r),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:o.map(d=>i(`problem.${d.code}`)),found:s,help:ta.has(e.name)?i(`help.${e.name}`):void 0},c=this.values[e.name];switch(e.type){case"components":return this.renderComponents(r);case"boolean":return $s({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:c===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return ys({...a,value:String(c??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=c??{number:"",unit:"months"};return nn({...a,number:d.number??"",unit:d.unit,units:Dt.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}case"lead_days":{let d=c??{},u={...a,help:i("help.lead_days")},m=Me(u)?"true":"false";return l`<fieldset aria-describedby=${Ze(u)}>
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
        </fieldset>`}default:return Qe({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(c??""),min:e.type==="date"?Fe:e.type==="integer"?e.min:void 0,max:e.type==="date"?Ie:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let r=this.t;if(e.type==="tristate")return[["",r("option.default")],["yes",r("option.yes")],["no",r("option.no")]];if(e.name==="period_id"){let s=this.context.periods??[];return[["",r("option.none")],...s.filter(o=>o.period_id).map(o=>[o.period_id,r("notice.period_option",{from:o.valid_from})])]}let i=(e.options??[]).map(s=>[String(s),r(`option.${e.name}.${s}`)]);if(e.empty){let s=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",r(s)])}return i}setRow(e,r){let i=this.rows.slice();i[e]={...i[e],...r},this.rows=i,this.changed()}switchMode(e,r){this.setRow(e,on(this.rows[e],r,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,Is(te(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((r,i)=>i!==e),this.changed()}rowMessages(e,r){let i=`components[${e}]`,s=this.messagesFor(`${i}.amount`,r),o=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:s.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...o,...s.server],amountInvalid:s.own.length+s.server.length>0}}renderComponents(e){let r=this.t,i=this.rate(this.values),{server:s,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${r("field.components")}</legend>
      ${i===null?l`<p class="hint">${r("price.no_tax_rate")}</p>`:l`<p class="hint">${r("price.tax_rate",{rate:N(i,this.context.locale)})}</p>`}
      ${an({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,t:r,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setRow(a,c),onMode:(a,c)=>this.switchMode(a,c),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${r("action.add_component")}</button>
      </div>
      ${this.renderMessages(s,o)}
    </fieldset>`}};D("household-contracts-item-form",dr);var Us=x`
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
`;function qs(t,n){if(!t.current||t.months.length===0)return p;let{t:e,locale:r,currency:i}=n,s=Yi(t),o=u=>E(u,i,r),a=u=>Pt(u,i,r),c=s.left+s.plotWidth,d=s.top+s.plotHeight;return l`<figure class="chart">
    <figcaption><h3>${e("offer.chart.title")}</h3></figcaption>
    <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
      ${s.ticks.map(u=>L`<line class=${u.value===0?"axis":"grid"} x1=${s.left} x2=${c} y1=${u.y} y2=${u.y}></line>
          <text x=${s.left-6} y=${u.y+4} text-anchor="end">${a(u.value)}</text>`)}
      ${s.bonuses.map(u=>L`<line class="bonus" x1=${u.x} x2=${u.x} y1=${s.top} y2=${d}></line>`)}
      <path class="line" d=${It(s.points)}></path>
      ${s.bonuses.map(u=>{let m=s.points[t.months.findIndex(h=>h.month===u.month)];return m?L`<circle class="bonus-dot" cx=${m.x} cy=${m.y} r="3.5"></circle>`:p})}
      ${s.labels.map(u=>L`<text x=${u.x} y=${s.height-6} text-anchor="middle">${u.month}</text>`)}
    </svg>
    <ul class="legend">
      <li>
        <svg viewBox="0 0 18 12" aria-hidden="true"><path class="line" d="M1 6H17"></path></svg>${e("offer.chart.line")}
      </li>
      ${s.bonuses.length?l`<li>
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
        ${t.months.map(u=>l`<tr>
            <th scope="row">${u.last?e("offer.result.month_ref",{month:u.month,date:v(u.last,r)}):u.month}</th>
            <td>${o(u.current)}</td>
            <td>${o(u.offer)}</td>
            <td>${u.bonuses?o(u.bonuses):"–"}</td>
            <td>${K(u.cumulative,i,r)}</td>
          </tr>`)}
      </tbody>
      </table>
    </div>
  </figure>`}var ra=0,ur=class extends T{constructor(){super();this.inputKey="";this.answeredKey="";this.uid=`o${ra+=1}`;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=Zn("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new be({request:e=>(this.requested=e,this.pending=!0,Br(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=I(e,this.t,Ni)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=Zn(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[A,pe,Z,ge,Nt,Us,x`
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
    `]}todayDate(){return this.today??ue()}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r])),this.schedule()}schedule(){let{offer:e,consumption:r,problems:i}=jt(this.form,this.category),s=JSON.stringify([e,r]);if(this.inputKey=s,i.length>0){this.comparer.cancel(),this.pending=!1;return}if(s===this.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:s,offer:e,consumption:r})}onResult(e){this.pending=!1,this.error=null;let r=Hi(e),i=this.requested?.key??"";if(this.answeredKey=i,!r.valid){this.findings=qi(r.findings);return}this.findings=new Map,this.result=r,this.resultKey=i}setComponent(e,r){let i=this.form.components.slice();i[e]={...i[e],...r},this.change({components:i},`components[${e}].amount`)}setBonus(e,r,i){let s=this.form.bonuses.slice();s[e]={...s[e],...r},this.change({bonuses:s},`bonuses[${e}].${i}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||F(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let r={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:r,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return jt(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}state(e,r,i){return{id:`${this.uid}-${e}`,label:r,own:i.filter(s=>s.field===e).map(s=>this.t(`problem.${s.code}`)),found:this.findings.get(e)??[]}}messages(e,r){let i=this.state(e,"",r);return W(`${i.id}-msg`,i.own,i.found)}invalid(e,r){return r.some(i=>i.field===e)||(this.findings.get(e)?.length??0)>0}input(e,r,i,s,o,a={}){let c=a.type==="date"?"date":a.decimal?"decimal":a.numeric?"integer":"text";return Qe({...this.state(e,r,o),required:a.required,help:a.help,type:c,numberInput:a.type==="number",value:i,min:a.min,max:a.max,maxlength:c==="text"?100:void 0,onInput:s})}durationField(e,r){let i=this.t,s=this.form[e];return nn({...this.state(e,i(`field.${e}`),r),number:s.number,unit:s.unit,units:Dt.map(o=>[o,i(`unit.${o}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:o=>this.change({[e]:o},e)})}renderForm(e){let r=this.t,i=this.form,s=this.todayDate(),o=B(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <div class="grid">
        ${this.input("supplier",r("field.supplier"),i.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",r("field.tariff"),i.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",r("field.start"),i.start,d=>this.change({start:d},"start"),e,{type:"date",min:F(s,1),max:Zi(s),help:a?r("offer.help.start",{date:v(a,this.locale)}):r("offer.help.start_unknown")})}
        ${o?this.input("consumption",r("offer.field.consumption",{unit:this.unit??""}),i.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:r(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):p}
      </div>
      ${this.renderComponents(e)}
      <div class="grid">
        ${this.input("minimum_term",r("offer.field.minimum_term"),i.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(fe),numeric:!0,help:r("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${r("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${Mt.map(d=>l`<option value=${d} ?selected=${i.renewal===d}>${r(`option.renewal.${d}`)}</option>`)}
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
            ${At.map(d=>l`<option value=${d} ?selected=${i.guarantee_type===d}>${r(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",r("offer.field.guarantee_months"),i.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(fe),numeric:!0})}
      </div>
      ${this.renderBonuses(e)}
    </form>`}rowMessages(e,r){let i=`components[${e}]`,s=[i,`${i}.label`,`${i}.amount`];return{own:r.filter(o=>s.includes(o.field)).map(o=>this.t(`problem.${o.code}`)),found:s.flatMap(o=>this.findings.get(o)??[]),amountInvalid:this.invalid(`${i}.amount`,r)}}renderComponents(e){let r=this.t,i=this.rateDay(),s=ze(this.taxPeriods,i),o=te(this.category);return l`<fieldset>
      <legend>${r("field.components")} *</legend>
      <span class="hint"
        >${s===null?r("offer.help.no_tax_rate",{date:v(i,this.locale)}):r("offer.help.tax_rate",{date:v(i,this.locale),rate:N(s,this.locale)})}</span
      >
      ${an({rows:this.form.components,category:this.category,rate:s,locale:this.locale,t:r,idOf:a=>`${this.uid}-c${a}`,messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setComponent(a,c),onMode:(a,c)=>this.setComponent(a,on(this.form.components[a],c,s,Le(this.locale))),onRemove:a=>this.change({components:this.form.components.filter((c,d)=>d!==a)},"components")})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,Gn(o[0])]},"components")}>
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
          ?disabled=${i.length>=Jn}
          @click=${()=>this.change({bonuses:[...i,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${r("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </fieldset>`}status(e){let r=Qi({pending:this.pending,inputProblems:jt(this.form,this.category).problems.length,ownProblems:e.length,findings:this.findings.size,shown:!!this.result,current:this.resultKey===this.inputKey});return r?this.t(`offer.status.${r}`):""}money(e){return E(e,this.result?.currency??this.currency,this.locale)}monthRef(e,r){let i=this.t;return e?e.last?i("offer.result.month_ref",{month:e.month,date:v(e.last,this.locale)}):i("offer.result.month_only",{month:e.month}):i("offer.result.none_within",{count:r})}renderResult(e){let r=this.t,i=this.locale,s=Vi(e,this.category),o=zi(e),a=e.current,c=g=>l`<td class="num">${this.money(g)}</td>`,d=(g,f,$,k=!1)=>l`<tr>
        <th scope="row">${k?l`<strong>${r(g)}</strong>`:r(g)}</th>
        ${a?c(f):l`<td class="num">–</td>`} ${c($)}
      </tr>`,u=g=>Ki(g),m=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],h=e.currency??this.currency;return l`<div class="section ${this.resultKey!==this.inputKey?"outdated":""}">
      ${s.length?l`<ul class="marks">
            ${s.map(g=>l`<li class=${g.level}>${r(g.key,{count:g.count??0,date:g.date?v(g.date,i):"–"})}</li>`)}
          </ul>`:p}
      ${a?l`<dl class="terms">
            ${m.map(([g,f,$])=>{let k=u(f);return l`<div>
                <dt>${r(g,$)}</dt>
                <dd class="saving ${k}">${K(f,h,i)}</dd>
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
            ${d("offer.row.term_costs",o.current,o.offer,!0)}
          </tbody>
        </table>
      </div>
      <p>
        <strong>${r("offer.basis.label")}:</strong>
        ${r(Wi(e,this.category),{count:e.basis.basisDays??0,consumption:Ce(e.basis.consumption,e.unit??this.unit,i)})}
      </p>
      ${this.renderSwitch(e)} ${qs(e,{t:this.t,locale:this.locale,currency:e.currency??this.currency})}
      <p class="note">${r("offer.note")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||this.resultKey!==this.inputKey} @click=${this.take}>${r("offer.action.take")}</button>
        <span class="hint">${r("offer.help.take")}</span>
      </div>
    </div>`}renderSwitch(e){let r=this.t,i=ji(e),s=i.filter(a=>a.date===void 0&&a.count===void 0),o=i.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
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
        ${this.error?l`<p class="error-text" role="alert">${this.error}</p>`:p}
        ${this.result?this.renderResult(this.result):l`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};D("household-contracts-offer",ur);var pr=class extends T{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=n=>n,this.locale="en"}static{this.styles=[A,Z,x`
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
          ${n.bars.map(r=>{let i=re(r.supplier,r.tariff),s=`${v(r.start,this.locale)} – ${r.openEnded?e("timeline.open_ended"):v(r.end,this.locale)}`;return l`<button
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
          ${n.today!==null?l`<div class="today" style="left:${n.today}%" title=${e("timeline.today")}></div>`:p}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span class="swatch-none">${e("outcome.none")}</span>
        <span class="swatch-keep">${e("outcome.keep")}</span>
        <span class="swatch-switched">${e("outcome.switched")}</span>
        <span class="swatch-cancelled">${e("outcome.cancelled")}</span>
        <span class="swatch-gap">${e("timeline.gap_legend")}</span>
      </div>`}select(n){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:n},bubbles:!0,composed:!0}))}};D("household-contracts-timeline",pr);var ia={byItem:new Map,general:[]},sa={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},mr=class extends T{constructor(){super();this.data=new sn(this);this.reported=[null,null];this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.view="sections"}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},view:{state:!0}}}static{this.styles=[A,pe,Z,x`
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
    `]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let[e,r]=this.reported;(e!==this.data.draft||r!==this.data.original)&&(this.reported=[this.data.draft,this.data.original],this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.view="sections",this.selected=null,this.dialog=null,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=Hn(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?ts(this.validation.findings??[]):ia}openItem(e,r=!1,i){if(!this.draft)return;let s=this.today(),o=i??Ee(this.draft,e),a=e;if(r){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=i??Ai(e.kind,{day:e.kind==="contract"?s:c?.start??s});let d=e.contract!==void 0?this.draft.contracts[e.contract][We[e.kind]]:this.draft[We[e.kind]];a={...e,index:d.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:r})}onFormInput(e){let r=this.dialog;!this.draft||r?.type!=="item"||e.detail.problems.length>0||this.data.check(se(this.draft,r.ref,e.detail.item).data)}onFormSubmit(e){let r=this.dialog;if(!this.draft||r?.type!=="item")return;let{data:i,ref:s}=se(this.draft,r.ref,e.detail.item);this.dialog=null,s.kind==="contract"&&(this.selected=s.index),this.setDraft(i)}closeDialog(){this.dialog=null,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let r=Ri(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=r.contracts.length?Hn(r,this.today()):null),this.setDraft(r)}followUp(e,r){if(!this.draft)return;let{data:i,ref:s}=Ti(this.draft,e,r);this.selected=s.index,this.setDraft(i),this.openItem(s)}startFollowUp(e){this.draft&&(Ei(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,r){if(!this.draft||e.contract===void 0)return;let{data:i,ref:s}=Mi(this.draft,e.contract,e.index,r);this.setDraft(i),this.openItem(s)}onOfferTake(e){if(!this.draft)return;let r=e.detail,i=ft(this.draft,r.contractKey);i!==null&&Xi(this.draft,r.contractKey)?this.dialog={type:"offer_end",contract:i,take:r}:this.takeOffer(r)}takeOffer(e,r){if(!this.draft)return;let{data:i,ref:s}=Gi(this.draft,e.contract,e.contractKey,r);this.view="sections",this.selected=s.index,this.setDraft(i),this.openItem(s)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return l`<div class="page"><div class="banner error" role="alert">${I(this.data.loadError,e,sa)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.placed(),i=this.draft,s=this.result,o=this.selected!==null?i.contracts[this.selected]:void 0,a=this.sectionContext(i);return this.view==="offer"?l`<div class="page">
        ${this.renderHead(s)} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${i.category}
          .unit=${Wt(i.category,s.gas_unit)}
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
      </div>`:l`<div class="page">
      ${this.renderHead(s)} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${is(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${c=>this.selected=c.detail.index}
        ></household-contracts-timeline>
      </section>
      ${o&&this.selected!==null?Ts(a,o,this.selected,r):p}
      ${As(a,r)} ${Ps(a,r)} ${Fs(a)}
      ${this.renderDialog(r,a)}
    </div>`}renderHead(e){let r=this.t,i=Gr(e.link?.url),s=this.dirty,o=this.validation?.findings?.length??0,a="";this.data.saving?a=r("status.saving"):s&&this.data.validating?a=r("status.checking"):s&&o>0?a=l`<span class="error-text">${r("status.findings",{count:o})}</span>`:s?a=r("status.unsaved"):this.message&&(a=this.message);let c=e.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1>${c}</h1>
        <div class="actions">
          <span class="badge">${r(`category.${e.category??oa(this.draft)}`)}</span>
          ${i?l`<a href=${i}>${r("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${a}</span>
        ${this.view==="sections"&&Ui(e.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${r("offer.action.open")}</button>`:p}
        <button ?disabled=${!s||this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${r("action.discard")}</button>
        <button class="primary" ?disabled=${!s||this.data.saving||this.data.stale} @click=${this.preview}>${r("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,r=[];return this.data.stale&&r.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&r.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${I(this.data.validateError,e)}</div>`),r.length?l`${r}`:p}renderFindings(){let e=this.t,r=this.dirty?this.validation?.findings??[]:[];return r.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:r.length})}</h2>
      <ul>
        ${r.map(i=>{let{ref:s}=Xt(i.path??""),o=s?this.describeRef(s):e("findings.service");return l`<li>
            <span>${o}: ${i.message||i.code}</span>
            ${s&&this.draft&&Ee(this.draft,s)?l` <button class="small" @click=${()=>this.showRef(s)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let r=this.t,i=r(`kind.${e.kind}`),s=this.draft?Ee(this.draft,e):void 0;if(!s)return i;switch(e.kind){case"contract":return`${i} ${et(s)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${r("common.from_date",{date:v(s.valid_from,this.locale)})}`;case"notice":return`${i} ${v(s.effective,this.locale)}`;case"bonus":return`${i} ${s.label}`;case"bill":return`${i} ${v(s.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.currency(),draft:e,result:this.result,balance:this.balance,dirty:this.dirty,open:(r,i,s)=>this.openItem(r,i,s),ask:r=>this.dialog=r,select:r=>this.selected=r,describe:r=>this.describeRef(r),followUp:r=>this.startFollowUp(r),compare:(r,i)=>{this.compare(r,i)},takeAdvance:(r,i)=>this.takeNewAdvance(r,i)}}takeNewAdvance(e,r){let i=this.draft?xs(this.draft,e,r):null;i&&(this.selected=i.contract,this.setDraft(i.data),this.openItem(i.ref))}async compare(e,r){if(!this.draft||!ws(this.draft,e,r))return;this.dialog={type:"compare",contract:e,index:r,result:null};let i=await ks(this.hass,this.serviceId,this.draft,e,r);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===r&&(this.dialog={type:"compare",contract:e,index:r,...i})}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e,r){let i=Le(this.locale);return{category:e.category,taxPeriods:e.tax_periods,periods:r.contract!==void 0?e.contracts[r.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i}}renderDialog(e,r){let i=this.dialog,s=this.t;if(!i||!this.draft)return p;switch(i.type){case"item":{let o=ns(e.byItem.get(gt(i.ref))??[]),a=s(i.isNew?`dialog.add.${i.ref.kind}`:`dialog.edit.${i.ref.kind}`);return i.ref.kind==="bill"?Ss(r,{hass:this.hass,serviceId:this.serviceId,gasUnit:this.result?.gas_unit??null,decimalSign:this.formContext(this.draft,i.ref).decimalSign,ref:i.ref,item:i.item,heading:a,findings:o,onInput:c=>this.onFormInput(c),onSubmit:c=>this.onFormSubmit(c),onClose:()=>this.closeDialog()}):l`<household-contracts-dialog
          open
          .heading=${a}
          ?wide=${i.ref.kind==="contract"||i.ref.kind==="price_period"}
          @hc-dialog-cancel=${this.closeDialog}
        >
          <household-contracts-item-form
            .kind=${i.ref.kind}
            .item=${i.item}
            .context=${this.formContext(this.draft,i.ref)}
            .findings=${o}
            .t=${s}
            .submitLabel=${s("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted dialog-hint">${s("dialog.draft_hint")}</p>
        </household-contracts-dialog>`}case"delete":{let o=Ci(this.draft,i.ref),a=Object.entries(o).filter(([,c])=>(c??0)>0).map(([c,d])=>s(`delete.with.${c}`,{count:d??0}));return He({heading:s("delete.title"),body:l`<p>${s("delete.question",{item:this.describeRef(i.ref)})}</p>
            ${a.length?l`<p>${s("delete.with_it")}</p><ul>${a.map(c=>l`<li>${c}</li>`)}</ul>`:p}
            <p class="muted">${s("dialog.draft_hint")}</p>`,cancel:s("action.cancel"),confirm:s("action.delete"),onCancel:()=>this.closeDialog(),onConfirm:()=>this.confirmDelete(i.ref)})}case"follow_up":return this.renderDateDialog(s("follow_up.title"),s("follow_up.question",{contract:et(this.draft.contracts[i.contract])}),s("follow_up.end"),this.draft.contracts[i.contract].start,o=>{this.dialog=null,this.followUp(i.contract,o)});case"copy_period":{let o=Ee(this.draft,i.ref);return this.renderDateDialog(s("copy.title"),s("copy.question",{date:v(o?.valid_from,this.locale)}),s("field.valid_from"),o?.valid_from??"",a=>{this.dialog=null,this.copyPeriod(i.ref,a)})}case"offer_end":return this.renderDateDialog(s("offer.end.title"),s("offer.end.question",{contract:et(this.draft.contracts[i.contract])}),s("follow_up.end"),this.draft.contracts[i.contract].start,o=>{this.dialog=null,this.takeOffer(i.take,o)},Ji(i.take.start));case"compare":return Cs(r,i.contract,i.index,i,()=>this.closeDialog());case"preview":return this.renderPreview(i.result,i.error);case"discard":return He({heading:s("discard.title"),body:l`<p>${s("discard.question")}</p>`,cancel:s("action.keep_editing"),confirm:s("action.discard"),onCancel:()=>this.closeDialog(),onConfirm:()=>this.discard()});case"reload":return He({heading:s("reload.title"),body:l`<p>${s("reload.question")}</p>`,cancel:s("action.cancel"),confirm:s("action.reload"),onCancel:()=>this.closeDialog(),onConfirm:()=>{this.load()}})}}renderDateDialog(e,r,i,s,o,a=""){let c=this.t,d=u=>{u.preventDefault();let m=u.target.querySelector("input");if(!m.value){m.setAttribute("aria-invalid","true"),m.focus();return}o(m.value)};return l`<household-contracts-dialog open .heading=${e} @hc-dialog-cancel=${this.closeDialog}>
      <form @submit=${d} novalidate>
        <p>${r}</p>
        <div class="field">
          <label for="date-input">${i} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${s||Fe} max=${Ie} .value=${a} />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${c("action.cancel")}</button>
          <button type="submit" class="primary">${c("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`}renderPreview(e,r){let i=this.t,s=!!e?.valid&&!r;return l`<household-contracts-dialog open wide .heading=${i("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${Ms(e,r,i,this.locale)}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.data.saving}>${i("action.back")}</button>
        <button class="primary" ?disabled=${!s||this.data.saving||this.data.stale} @click=${this.save}>
          ${this.data.saving?i("status.saving"):i("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function oa(t){return t?.category??"other"}D("household-contracts-service",mr);var xt=["contracts","costs"],aa="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",la="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function Hs(t){let n=(t??"").split("/").filter(Boolean)[0];if(!n)return null;try{return decodeURIComponent(n)}catch{return null}}var fr=class extends T{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[A,x`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=Ur(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let r=this.hass.language??wn(this.hass);qr(this.loadedLanguage,r)&&(this.loadedLanguage=r,this.loadTranslations(r))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let r=await this.hass.loadBackendTranslation?.("config_panel",G);if(this.loadedLanguage!==e)return;this.localize=r??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=Hs(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(Jr(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),hr(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let r=this.pathOf(this.serviceId);if(e!==r&&this.dirty){this.pendingPath=e;return}hr(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=Hs(e.slice(this.basePath().length))),hr(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!r)return;let i=r.getAttribute("href");if(!Xr(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:r.target}))return;e.preventDefault(),e.stopPropagation();let s=new URL(i,window.location.origin);this.pendingPath=s.pathname+s.search+s.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let r=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!r)return;e.preventDefault();let i=(xt.indexOf(this.tab)+r+xt.length)%xt.length;this.tab=xt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let r=this.t;return l`<div role="tablist" aria-label=${r("panel.title")} @keydown=${this.onTabKey}>
        ${xt.map(i=>l`<button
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
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=wn(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} title=${e("panel.menu")} @click=${this.toggleMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${aa}></path></svg>
            </button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${la}></path></svg>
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
      ${this.pendingPath?He({heading:e("leave.title"),body:l`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):p}
    `}};function hr(t,n=!1){n?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}D("household-contracts-panel",fr);export{fr as HouseholdContractsPanel,xt as TABS,hr as navigate,Hs as serviceOf};
