/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var yt=globalThis,$t=yt.ShadowRoot&&(yt.ShadyCSS===void 0||yt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Vt=Symbol(),dr=new WeakMap,Xe=class{constructor(r,e,t){if(this._$cssResult$=!0,t!==Vt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if($t&&r===void 0){let t=e!==void 0&&e.length===1;t&&(r=dr.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),t&&dr.set(e,r))}return r}toString(){return this.cssText}},ur=n=>new Xe(typeof n=="string"?n:n+"",void 0,Vt),R=(n,...r)=>{let e=n.length===1?n[0]:r.reduce((t,i,s)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[s+1],n[0]);return new Xe(e,n,Vt)},pr=(n,r)=>{if($t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let t=document.createElement("style"),i=yt.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,n.appendChild(t)}},Wt=$t?n=>n:n=>n instanceof CSSStyleSheet?(r=>{let e="";for(let t of r.cssRules)e+=t.cssText;return ur(e)})(n):n;var{is:xs,defineProperty:ws,getOwnPropertyDescriptor:ks,getOwnPropertyNames:Es,getOwnPropertySymbols:Cs,getPrototypeOf:Ss}=Object,_t=globalThis,mr=_t.trustedTypes,Rs=mr?mr.emptyScript:"",Ts=_t.reactiveElementPolyfillSupport,Je=(n,r)=>n,jt={toAttribute(n,r){switch(r){case Boolean:n=n?Rs:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,r){let e=n;switch(r){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},fr=(n,r)=>!xs(n,r),hr={attribute:!0,type:String,converter:jt,reflect:!1,useDefault:!1,hasChanged:fr};Symbol.metadata??=Symbol("metadata"),_t.litPropertyMetadata??=new WeakMap;var te=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=hr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(r,t,e);i!==void 0&&ws(this.prototype,r,i)}}static getPropertyDescriptor(r,e,t){let{get:i,set:s}=ks(this.prototype,r)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let a=i?.call(this);s?.call(this,o),this.requestUpdate(r,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??hr}static _$Ei(){if(this.hasOwnProperty(Je("elementProperties")))return;let r=Ss(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(Je("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Je("properties"))){let e=this.properties,t=[...Es(e),...Cs(e)];for(let i of t)this.createProperty(i,e[i])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let t=new Set(r.flat(1/0).reverse());for(let i of t)e.unshift(Wt(i))}else r!==void 0&&e.push(Wt(r));return e}static _$Eu(r,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(r.set(t,this[t]),delete this[t]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return pr(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,t){this._$AK(r,t)}_$ET(r,e){let t=this.constructor.elementProperties.get(r),i=this.constructor._$Eu(r,t);if(i!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:jt).toAttribute(e,t.type);this._$Em=r,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(r,e){let t=this.constructor,i=t._$Eh.get(r);if(i!==void 0&&this._$Em!==i){let s=t.getPropertyOptions(i),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:jt;this._$Em=i;let a=o.fromAttribute(e,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(r,e,t,i=!1,s){if(r!==void 0){let o=this.constructor;if(i===!1&&(s=this[r]),t??=o.getPropertyOptions(r),!((t.hasChanged??fr)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(r)&&!this.hasAttribute(o._$Eu(r,t))))return;this.C(r,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:t,reflect:i,wrapped:s},o){t&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,o??e??this[r]),s!==!0||o!==void 0)||(this._$AL.has(r)||(this.hasUpdated||t||(e=void 0),this._$AL.set(r,e)),i===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,s]of t){let{wrapped:o}=s,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw r=!1,this._$EM(),t}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};te.elementStyles=[],te.shadowRootOptions={mode:"open"},te[Je("elementProperties")]=new Map,te[Je("finalized")]=new Map,Ts?.({ReactiveElement:te}),(_t.reactiveElementVersions??=[]).push("2.1.2");var en=globalThis,gr=n=>n,xt=en.trustedTypes,br=xt?xt.createPolicy("lit-html",{createHTML:n=>n}):void 0,wr="$lit$",le=`lit$${Math.random().toFixed(9).slice(2)}$`,kr="?"+le,Ms=`<${kr}>`,ye=document,Ze=()=>ye.createComment(""),Qe=n=>n===null||typeof n!="object"&&typeof n!="function",tn=Array.isArray,As=n=>tn(n)||typeof n?.[Symbol.iterator]=="function",Yt=`[ 	
\f\r]`,Ge=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,vr=/-->/g,yr=/>/g,be=RegExp(`>|${Yt}(?:([^\\s"'>=/]+)(${Yt}*=${Yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$r=/'/g,_r=/"/g,Er=/^(?:script|style|textarea|title)$/i,nn=n=>(r,...e)=>({_$litType$:n,strings:r,values:e}),l=nn(1),L=nn(2),Io=nn(3),$e=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),xr=new WeakMap,ve=ye.createTreeWalker(ye,129);function Cr(n,r){if(!tn(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return br!==void 0?br.createHTML(r):r}var Ds=(n,r)=>{let e=n.length-1,t=[],i,s=r===2?"<svg>":r===3?"<math>":"",o=Ge;for(let a=0;a<e;a++){let c=n[a],d,u,m=-1,f=0;for(;f<c.length&&(o.lastIndex=f,u=o.exec(c),u!==null);)f=o.lastIndex,o===Ge?u[1]==="!--"?o=vr:u[1]!==void 0?o=yr:u[2]!==void 0?(Er.test(u[2])&&(i=RegExp("</"+u[2],"g")),o=be):u[3]!==void 0&&(o=be):o===be?u[0]===">"?(o=i??Ge,m=-1):u[1]===void 0?m=-2:(m=o.lastIndex-u[2].length,d=u[1],o=u[3]===void 0?be:u[3]==='"'?_r:$r):o===_r||o===$r?o=be:o===vr||o===yr?o=Ge:(o=be,i=void 0);let h=o===be&&n[a+1].startsWith("/>")?" ":"";s+=o===Ge?c+Ms:m>=0?(t.push(d),c.slice(0,m)+wr+c.slice(m)+le+h):c+le+(m===-2?a:h)}return[Cr(n,s+(n[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),t]},et=class n{constructor({strings:r,_$litType$:e},t){let i;this.parts=[];let s=0,o=0,a=r.length-1,c=this.parts,[d,u]=Ds(r,e);if(this.el=n.createElement(d,t),ve.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=ve.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(wr)){let f=u[o++],h=i.getAttribute(m).split(le),g=/([.?@])?(.*)/.exec(f);c.push({type:1,index:s,name:g[2],strings:h,ctor:g[1]==="."?Jt:g[1]==="?"?Gt:g[1]==="@"?Zt:Me}),i.removeAttribute(m)}else m.startsWith(le)&&(c.push({type:6,index:s}),i.removeAttribute(m));if(Er.test(i.tagName)){let m=i.textContent.split(le),f=m.length-1;if(f>0){i.textContent=xt?xt.emptyScript:"";for(let h=0;h<f;h++)i.append(m[h],Ze()),ve.nextNode(),c.push({type:2,index:++s});i.append(m[f],Ze())}}}else if(i.nodeType===8)if(i.data===kr)c.push({type:2,index:s});else{let m=-1;for(;(m=i.data.indexOf(le,m+1))!==-1;)c.push({type:7,index:s}),m+=le.length-1}s++}}static createElement(r,e){let t=ye.createElement("template");return t.innerHTML=r,t}};function Te(n,r,e=n,t){if(r===$e)return r;let i=t!==void 0?e._$Co?.[t]:e._$Cl,s=Qe(r)?void 0:r._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(n),i._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(r=Te(n,i._$AS(n,r.values),i,t)),r}var Xt=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:t}=this._$AD,i=(r?.creationScope??ye).importNode(e,!0);ve.currentNode=i;let s=ve.nextNode(),o=0,a=0,c=t[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new tt(s,s.nextSibling,this,r):c.type===1?d=new c.ctor(s,c.name,c.strings,this,r):c.type===6&&(d=new Qt(s,this,r)),this._$AV.push(d),c=t[++a]}o!==c?.index&&(s=ve.nextNode(),o++)}return ve.currentNode=ye,i}p(r){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(r,t,e),e+=t.strings.length-2):t._$AI(r[e])),e++}},tt=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,t,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=Te(this,r,e),Qe(r)?r===p||r==null||r===""?(this._$AH!==p&&this._$AR(),this._$AH=p):r!==this._$AH&&r!==$e&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):As(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==p&&Qe(this._$AH)?this._$AA.nextSibling.data=r:this.T(ye.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:t}=r,i=typeof t=="number"?this._$AC(r):(t.el===void 0&&(t.el=et.createElement(Cr(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new Xt(i,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(r){let e=xr.get(r.strings);return e===void 0&&xr.set(r.strings,e=new et(r)),e}k(r){tn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let s of r)i===e.length?e.push(t=new n(this.O(Ze()),this.O(Ze()),this,this.options)):t=e[i],t._$AI(s),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let t=gr(r).nextSibling;gr(r).remove(),r=t}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},Me=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,t,i,s){this.type=1,this._$AH=p,this._$AN=void 0,this.element=r,this.name=e,this._$AM=i,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=p}_$AI(r,e=this,t,i){let s=this.strings,o=!1;if(s===void 0)r=Te(this,r,e,0),o=!Qe(r)||r!==this._$AH&&r!==$e,o&&(this._$AH=r);else{let a=r,c,d;for(r=s[0],c=0;c<s.length-1;c++)d=Te(this,a[t+c],e,c),d===$e&&(d=this._$AH[c]),o||=!Qe(d)||d!==this._$AH[c],d===p?r=p:r!==p&&(r+=(d??"")+s[c+1]),this._$AH[c]=d}o&&!i&&this.j(r)}j(r){r===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},Jt=class extends Me{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===p?void 0:r}},Gt=class extends Me{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==p)}},Zt=class extends Me{constructor(r,e,t,i,s){super(r,e,t,i,s),this.type=5}_$AI(r,e=this){if((r=Te(this,r,e,0)??p)===$e)return;let t=this._$AH,i=r===p&&t!==p||r.capture!==t.capture||r.once!==t.once||r.passive!==t.passive,s=r!==p&&(t===p||i);i&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},Qt=class{constructor(r,e,t){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(r){Te(this,r)}};var Is=en.litHtmlPolyfillSupport;Is?.(et,tt),(en.litHtmlVersions??=[]).push("3.3.3");var Sr=(n,r,e)=>{let t=e?.renderBefore??r,i=t._$litPart$;if(i===void 0){let s=e?.renderBefore??null;t._$litPart$=i=new tt(r.insertBefore(Ze(),s),s,void 0,e??{})}return i._$AI(n),i};var rn=globalThis,T=class extends te{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=Sr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $e}};T._$litElement$=!0,T.finalized=!0,rn.litElementHydrateSupport?.({LitElement:T});var Fs=rn.litElementPolyfillSupport;Fs?.({LitElement:T});(rn.litElementVersions??=[]).push("4.2.2");var Q="household_contracts";function sn(n){let r=n?.code;return typeof r=="string"&&r!==""?r:"unknown_error"}var Ps=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function wt(n,r){return{codes:Object.fromEntries(r.map(e=>[e,`${n}.${e}`])),other:`${n}.other`}}function B(n,r,e={}){let t=sn(n),i=e.codes?.[t];return i?r(i):Ps.includes(t)?r(`error.${t}`):r(e.other??"error.other",{message:Os(n)})}function Os(n){return n?.message??String(n)}function kt(n){return n.callWS({type:`${Q}/overview`})}function Rr(n,r){return n.callWS({type:`${Q}/service`,service_id:r})}function nt(n){return n.language?{language:n.language}:{}}function Tr(n,r,e){return n.callWS({type:`${Q}/validate`,service_id:r,data:e,...nt(n)})}function Mr(n,r,e,t){return n.callWS({type:`${Q}/save`,service_id:r,data:e,revision:t,...nt(n)})}function Ar(n,r){return n.callWS({type:`${Q}/costs`,year:r,...nt(n)})}function Dr(n,r,e,t){return n.callWS({type:`${Q}/compare_offer`,service_id:r,offer:e,...t===null?{}:{consumption:t},...nt(n)})}function Et(n,r,e,t){return n.callWS({type:`${Q}/compare_bill`,service_id:r,contract_id:e,bill:t,...nt(n)})}function Ir(n,r){return n.connection.subscribeMessage(r,{type:`${Q}/subscribe`})}function D(n,r){customElements.get(n)||customElements.define(n,r)}var Fr="component.household_contracts.config_panel.";function on(n){return(r,e)=>(n?n(Fr+r,e):"")||r}function an(n,r){return!!r&&n!==r}function ce(n,r,e){if(e===1){let t=r.lastIndexOf("."),i=`${r.slice(0,t)}_one${r.slice(t)}`,s=n(i,{count:e});if(s!==i)return s}return n(r,{count:e})}var Ae="2000-01-01",De="2099-12-31";var Ct=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],Pr=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Or=new Set(["internet","mobile"]),rt=["indefinite","fixed","none"],it=["days","weeks","months"],st=["full","restricted","energy_only","fixed_price"],cn=["energy_de","telecom_de","window","none"],dn=["keep","switched","cancelled"],un=["increase","decrease","terms"],ln=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Lr=["per_day","per_month","per_year"],pn=[1,2,3,6,12],_e=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"];function N(n){return Pr.has(n)}function X(n){return n==="unit_price"?["per_unit"]:Lr}function ee(n){return N(n)?ln:ln.filter(r=>r!=="unit_price")}function mn(n){return n?.locale?.language||n?.language||"en"}function v(n,r){if(!n)return"–";let e=new Date(`${n}T00:00:00Z`);return Number.isNaN(e.getTime())?n:new Intl.DateTimeFormat(r,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function M(n,r,e,t=2){if(n==null||n==="")return"–";let i=typeof n=="number"?n:Number(n);if(!Number.isFinite(i))return String(n);let s={minimumFractionDigits:Math.min(2,t),maximumFractionDigits:t};r&&(s.style="currency",s.currency=r);try{return new Intl.NumberFormat(e,s).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(i)}}function Ie(n){return new Intl.NumberFormat(n).formatToParts(1.5).find(r=>r.type==="decimal")?.value??"."}function St(n,r,e){return M(n,r,e,0).replace(/[.,]00(?=\D*$)/,"")}function re(n,r){return[n,r].filter(Boolean).join(" ")||"–"}function U(n,r){if(n==null||n==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(n);if(!e)return n;let t=new Intl.NumberFormat(r).formatToParts(1234.5),i=t.find(a=>a.type==="group")?.value??",",s=t.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${o}${e[3]?s+e[3]:""}`}function ot(n,r="short"){let e=new Intl.DateTimeFormat(n,{month:r,timeZone:"UTC"});return Array.from({length:12},(t,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function Fe(n,r){return n===null?"":new Intl.NumberFormat(r,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(n/100)}function J(n,r,e){if(n===null)return"–";let t=M(Math.abs(n),r,e);return Math.abs(n)<.005?t:`${n>0?"+":"−"}${t}`}function xe(n,r,e){if(n===null)return"–";let t=Math.abs(n)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(n);return r?`${i} ${r}`:i}function Nr(n,r){if(!r.dirty||!n||r.target&&r.target!=="_self")return!1;let e;try{e=new URL(n,r.origin)}catch{return!1}return e.origin!==r.origin?!1:Br(e.pathname)!==Br(r.currentPath)}function Ur(n,r,e){return n&&r!==null&&r!==e}function Br(n){return n.length>1&&n.endsWith("/")?n.slice(0,-1):n}var Rt=class{constructor(r){this.saving=!1;this.queued=[];this.stale=!1;this.base=r}get revision(){return this.base}get isStale(){return this.stale}onMessage(r){return this.saving?(this.queued.push(r),this.stale):(r!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(r){let e=this.base;return this.saving=!1,this.base=r,this.queued.some(t=>t!==r&&t!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let r=this.queued;this.queued=[];for(let e of r)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var I=R`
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
`;function C(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)?n:null}function b(n){return typeof n=="number"&&Number.isFinite(n)?n:typeof n=="string"&&n.trim()!==""&&Number.isFinite(Number(n))?Number(n):null}function q(n){return b(n)??0}function _(n){return typeof n=="string"&&n!==""?n:null}function at(n,r=4){if(!(n>0))return 1;let e=n/r,t=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(s=>s*t>=e)??10)*t}function lt(n){let r="",e=!1;for(let t of n){if(!t){e=!1;continue}r+=`${e?"L":"M"}${t.x} ${t.y}`,e=!0}return r}var qr=["energy_water","telecommunication","insurance","other"],Kr="electricity_feed_in",$n={contract:0,price:0,meter:0};function zr(n){return N(n)?"energy_water":Or.has(n)?"telecommunication":n==="insurance"?"insurance":"other"}function K(n,r,e=1){return n===null&&r===null?null:(n??0)+e*(r??0)}function Ls(n){return{contract:q(n.days_without_contract),price:q(n.days_without_price),meter:q(n.days_without_meter)}}function Vr(n){return n.reduce((r,e)=>({contract:r.contract+e.contract,price:r.price+e.price,meter:r.meter+e.meter}),$n)}function Wr(n){return n.contract+n.price+n.meter>0}function dt(n,r,e=$n){if(!n)return null;let t=b(n.fixed),i=b(n.consumption_costs),s=b(n.bonuses),o=b(n.total)??K(t,i),a=b(n.total_after_bonuses)??(o===null?null:o+(r?1:-1)*(s??0));return{fixed:t,consumptionCosts:i,bonuses:s,total:o,totalAfterBonuses:a,consumption:b(n.consumption),complete:typeof n.complete=="boolean"?n.complete:!Wr(e),missing:e}}function jr(n,r,e,t,i){let s=b(e)??K(n.total,b(r?.total)),o=s===null||n.total===null?0:s-n.total;return{fixed:K(n.fixed,b(r?.fixed)),consumptionCosts:K(n.consumptionCosts,b(r?.consumption_costs)),bonuses:n.bonuses,total:s,totalAfterBonuses:b(t)??K(n.totalAfterBonuses,o),consumption:K(n.consumption,b(r?.consumption)),complete:i,missing:n.missing}}var ut={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:$n};function ct(n,r=[]){if(n.every(t=>t===null))return null;let e=ut;return n.forEach((t,i)=>{let s=t??{...ut,complete:!1},o=r[i]??1;e={fixed:K(e.fixed,s.fixed,o),consumptionCosts:K(e.consumptionCosts,s.consumptionCosts,o),bonuses:K(e.bonuses,s.bonuses),total:K(e.total,s.total,o),totalAfterBonuses:K(e.totalAfterBonuses,s.totalAfterBonuses,o),consumption:K(e.consumption,s.consumption,o),complete:e.complete&&s.complete,missing:Vr([e.missing,s.missing])}}),e}function hn(n,r=[]){return{expectedBonuses:n.reduce((e,t)=>e+t.expectedBonuses,0),year:ct(n.map(e=>e.year),r)??ut,soFar:ct(n.map(e=>e.soFar),r),previous:ct(n.map(e=>e.previous),r),previousSoFar:ct(n.map(e=>e.previousSoFar),r)}}function fn(n){return typeof n=="number"?n:Number(String(n).slice(5,7))}function Yr(n,r){let e=n.kind==="mixed"||n.kind==="projected"?n.kind:"actual",t=Ls(n),i={...dt(n,r,t)??ut,complete:!Wr(t)},s=typeof n.complete=="boolean"?n.complete:i.complete,o=n.projected??null;return{month:fn(n.month),kind:e,actual:i,figures:jr(i,o,n.expected_total,n.expected_total_after_bonuses,s),consumption:K(i.consumption,b(o?.consumption)),projection:o?.projection??null,previous:dt(n.previous,r)}}function Bs(n,r){let e=n.income??n.category===Kr,t=(n.months??[]).map(u=>Yr(u,e)).sort((u,m)=>u.month-m.month),i=Vr(t.map(u=>u.actual.missing)),s=n.total??null,o=dt(s,e,i)??ct(t.map(u=>u.actual))??ut,a=r?jr(o,s?.projected,s?.expected_total,s?.expected_total_after_bonuses,o.complete):o,c=r?{...o,complete:t.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(n.bonuses_expected??[]).reduce((u,m)=>u+q(m.amount),0);return{id:n.service_id,name:n.name,category:n.category,group:e?"income":n.group??zr(n.category),unit:n.unit??null,meter:n.meter??t.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:r?b(s?.bonuses_expected)??d:0,soFar:c,previous:dt(s?.previous,e),previousSoFar:r?dt(s?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:b(n.average_unit_price),incompleteMonths:b(n.incomplete_months)??b(s?.incomplete_months)??t.filter(u=>!u.figures.complete).length,months:t}}function Xr(n){let r=!!n.current,e=(n.services??[]).map(f=>Bs(f,r)),t=(f,h)=>f.name.localeCompare(h.name),i=(f,h)=>({key:f,rows:h.sort(t),...hn(h)}),s=f=>{let h=qr.indexOf(f);return h<0?qr.length:h},o=new Map;for(let f of e.filter(h=>!h.income))o.set(f.group,[...o.get(f.group)??[],f]);let a=[...o.entries()].sort(([f],[h])=>s(f)-s(h)).map(([f,h])=>i(f,h)),c=e.filter(f=>f.income),d=c.length?i("income",c):null,u=hn(a),m=d?hn([u,d],[1,-1]):u;return{year:n.year,today:n.today,currency:n.currency??void 0,current:r,firstYear:Math.min(b(n.first_year)??n.year,n.year),blocks:a,income:d,costs:u,net:m,services:e,errors:n.errors??[]}}function Oe(n,r){return n?r==="after"?n.totalAfterBonuses:n.total:null}function pt(n,r,e){let t=Oe(n,e),i=Oe(r,e);if(t===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let s=t-i;return{previous:i,delta:s,percent:Math.abs(i)<.005?null:s/Math.abs(i)*100,complete:!!(n?.complete&&r?.complete)}}function Jr(n,r){let e=[];for(let t=r;t>=Math.min(n,r);t-=1)e.push(t);return e}function de(n,r,e=0,t=!1){if(!r||r.complete)return"";let i=[];return t&&i.push(n("costs.missing.projection")),r.missing.contract&&i.push(ce(n,"costs.missing.contract",r.missing.contract)),r.missing.price&&i.push(ce(n,"costs.missing.price",r.missing.price)),r.missing.meter&&i.push(ce(n,"costs.missing.meter",r.missing.meter)),!i.length&&e&&i.push(ce(n,"costs.missing.months",e)),i.length||i.push(n("costs.missing.other")),`${n("costs.incomplete")}: ${i.join(", ")}`}function Gr(n,r){let e=r?n.services.filter(i=>i.id===r):n.services,t=[];for(let i=1;i<=12;i+=1){let s=0,o=0,a=0,c=null,d=null,u="actual",m=!0;for(let f of e){let h=f.months.find($=>$.month===i);if(!h)continue;(h.kind==="projected"||h.kind==="mixed"&&u==="actual")&&(u=h.kind),m&&=h.figures.complete,f.income?a+=h.figures.total??0:(s+=h.figures.fixed??0,o+=h.figures.consumptionCosts??0);let g=h.previous?.total;g!=null&&(f.income?d=(d??0)+g:c=(c??0)+g)}e.every(f=>f.income)&&d!==null&&(c=-d),t.push({month:i,fixed:s,consumption:o,income:a,previous:c,kind:u,complete:m})}return t}function Zr(n,r=720,e=260){let t=64,i=12,s=24,o=r-t-8,a=e-i-s,c=Math.max(0,...n.map(E=>Math.max(E.fixed+E.consumption,E.previous??0))),d=Math.min(0,...n.map(E=>Math.min(-E.income,E.previous??0))),u=at(c-d||1),m=Math.max(u,Math.ceil(c/u-1e-9)*u),f=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,h=a/(m-f),g=E=>i+(m-E)*h,$=[];for(let E=Math.ceil(f/u-1e-9)*u;E<=m+u/2;E+=u)$.push({value:H(E)||0,y:H(g(E))});let k=o/12,x=Math.max(4,k*.6),O=n.map((E,Z)=>{let y=H(t+Z*k+(k-x)/2),S=g(Math.max(0,E.fixed)),w=g(Math.max(0,E.fixed)+Math.max(0,E.consumption));return{month:E.month,x:y,width:H(x),fixed:{y:H(S),height:H(g(0)-S)},consumption:{y:H(w),height:H(S-w)},income:{y:H(g(0)),height:H(g(-Math.max(0,E.income))-g(0))},hatched:E.kind!=="actual",mixed:E.kind==="mixed"}}),j=n.map((E,Z)=>E.previous===null?null:{x:H(t+Z*k+k/2),y:H(g(E.previous))});return{width:r,height:e,left:t,top:i,plotWidth:o,plotHeight:a,zero:H(g(0)),ticks:$,bars:O,line:j}}function H(n){return Math.round(n*100)/100}var Hr=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function Qr(n){return`household-costs-${n}.csv`}function ei(n,r){let e=Ie(r),t=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return Ns(a).replace(".",e);let c=String(a),d=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},s=[Hr.join(t)],o=[...n.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=a.income??a.category===Kr,d=[...a.months??[]].sort((u,m)=>fn(u.month)-fn(m.month));for(let u of d){let m=Yr(u,c),f=u.projected??null,h=String(m.month).padStart(2,"0"),g={year:n.year,month:`${n.year}-${h}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??zr(a.category),kind:m.kind,complete:m.figures.complete?"yes":"no",days:b(u.days),days_without_contract:b(u.days_without_contract),days_without_price:b(u.days_without_price),days_without_meter:b(u.days_without_meter),fixed:m.actual.fixed,consumption_costs:m.actual.consumptionCosts,consumption:m.actual.consumption,unit:a.unit??null,bonuses:m.actual.bonuses,total:m.actual.total,total_after_bonuses:m.actual.totalAfterBonuses,projected_fixed:b(f?.fixed),projected_consumption_costs:b(f?.consumption_costs),projected_consumption:b(f?.consumption),projection:f?.projection??null,expected_total:m.kind==="actual"?null:m.figures.total,expected_total_after_bonuses:m.kind==="actual"?null:m.figures.totalAfterBonuses,previous_total:m.previous?.total??null,previous_total_after_bonuses:m.previous?.totalAfterBonuses??null,currency:n.currency??null};s.push(Hr.map($=>i(g[$])).join(t))}}return`${s.join(`\r
`)}\r
`}function Ns(n){let r=n.toFixed(6).replace(/\.?0+$/,"");return r==="-0"?"0":r}var ti=R`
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
`;function _n(n,r,e,t,i){return r.height<=0?p:L`<rect class=${t} x=${n} y=${r.y} width=${e} height=${r.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function Tt(n,r=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${n} x="0" y="0" width="18" height="12" mask=${r?"url(#hc-hatch)":p}></rect>
  </svg>`}function Us(){return L`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function ni(n){let{months:r,t:e,locale:t,currency:i}=n,s=Zr(r),o=ot(t),a=ot(t,"long"),c=g=>M(g,i,t),d=g=>St(g,i,t),u=r.some(g=>g.previous!==null),m=r.some(g=>g.kind!=="actual"),f=s.left+s.plotWidth,h=s.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:n.title})}</figcaption>
    <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
      <defs>${Us()}</defs>
      ${s.ticks.map(g=>L`<line class=${g.value===0?"axis":"grid"} x1=${s.left} x2=${f} y1=${g.y} y2=${g.y}></line>
          <text x=${s.left-6} y=${g.y+4} text-anchor="end">${d(g.value)}</text>`)}
      ${s.bars.map((g,$)=>L`<g>
          ${_n(g.x,g.fixed,g.width,"fixed",g.hatched)}
          ${_n(g.x,g.consumption,g.width,"consumption",g.hatched)}
          ${_n(g.x,g.income,g.width,"income",g.hatched)}
          ${r[$].complete?p:L`<circle class="incomplete" cx=${g.x+g.width/2} cy=${Math.min(g.consumption.y,g.fixed.y,s.zero)-6} r="3"></circle>`}
          <text x=${s.left+$*h+h/2} y=${s.height-6} text-anchor="middle">${o[$]}</text>
        </g>`)}
      ${u?L`<path class="previous" d=${lt(s.line)}></path>
          ${s.line.map(g=>g?L`<circle class="previous-dot" cx=${g.x} cy=${g.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${Tt("fixed")}${e("costs.column.fixed")}</li>
      <li>${Tt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${n.hasIncome?l`<li>${Tt("income")}${e("costs.income")}</li>`:p}
      ${m?l`<li>${Tt("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17" style="stroke:var(--primary-text-color);stroke-width:2;stroke-dasharray:5 3;fill:none"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${r.some(g=>!g.complete)?l`<li>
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
        ${r.map((g,$)=>l`<tr>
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
  </figure>`}var qs=/^(\d{4})-(\d{2})-(\d{2})$/;function Le(n){if(typeof n!="string")return!1;let r=qs.exec(n);return r?new Date(Date.UTC(+r[1],+r[2]-1,+r[3])).toISOString().slice(0,10)===n:!1}function xn(n){let[r,e,t]=n.split("-").map(Number);return new Date(Date.UTC(r,e-1,t))}function ri(n){return n.toISOString().slice(0,10)}function P(n,r){let e=xn(n);return e.setUTCDate(e.getUTCDate()+r),ri(e)}function we(n,r){let[e,t,i]=n.split("-").map(Number),s=e*12+(t-1)+r,o=Math.floor(s/12),a=s-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return ri(new Date(Date.UTC(o,a,Math.min(i,c))))}function Mt(n,r){return Math.round((xn(r).getTime()-xn(n).getTime())/864e5)}function ue(n=new Date){let r=n.getFullYear(),e=String(n.getMonth()+1).padStart(2,"0"),t=String(n.getDate()).padStart(2,"0");return`${r}-${e}-${t}`}function wn(...n){let r=null;for(let e of n)e&&(r===null||e>r)&&(r=e);return r}function ii(...n){let r=null;for(let e of n)e&&(r===null||e<r)&&(r=e);return r}var si=["fixed","consumption_costs","bonuses","total"],Hs=new Set(["unreadable","meter_unreadable","calculation_failed"]);function kn(n,r,e){return n?r==="fixed"?n.fixed:r==="consumption_costs"?n.consumptionCosts:r==="bonuses"?n.bonuses:Oe(n,e):null}var En=class extends T{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.narrow=!1,this.currentYear=Number(ue().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[I,ti,R`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let t=++this.request;this.loading=!0;try{let i=await Ar(this.hass,e);if(t!==this.request)return;this.result=i,this.view=Xr(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(s=>s.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(t!==this.request)return;this.error=i??new Error("unknown")}finally{t===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([ei(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=Qr(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),0)}money(e){return M(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:p}render(){let e=this.t,t=this.view,i=Jr(t?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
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
      ${this.error?l`<div class="card error-text" role="alert">${B(this.error,e)}</div>`:p}
      ${t&&!this.error?this.renderYear(t):p}
    </div>`}renderYear(e){let t=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${t("costs.no_services")}</p>`;let i=e.services.find(s=>s.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p style="margin:0 0 4px">${t("costs.error.heading")}</p>
            <ul style="margin:0">
              ${e.errors.map(s=>{let o=Hs.has(s.code)?s.code:"other";return l`<li>${t(`costs.error.${o}`,{name:s.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?l`<p class="muted" style="margin:0">
            ${t("costs.current_note",{date:v(e.today,this.locale)})}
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
        ${ni({months:Gr(e,i?.id??null),t,locale:this.locale,currency:e.currency,title:i?.name??t("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let t=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${t("costs.column.service")}</th>
          ${si.map(s=>l`<th class="num" scope="col">
              ${t(`costs.column.${s}`)}
              ${s==="total"&&i?l`<span class="sub">${t("costs.so_far")} / ${t("costs.expected_year_end")}</span>`:p}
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
    </table>`}renderBlock(e,t,i,s,o=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${t.rows.map(a=>this.renderServiceRow(e,a))}
      ${t.rows.length>1?this.renderTotalRow(e,s,t,"subtotal",o):p}
    </tbody>`}renderServiceRow(e,t){let i=this.t,s=this.selected===t.id,o=e.current?t.soFar?.consumption??null:t.consumption,a=t.averageUnitPrice;return l`<tr class=${s?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${s?"true":"false"} aria-controls="months" @click=${()=>this.toggle(t)}>
          ${t.name}
        </button>
        ${t.meter&&o!==null?l`<span class="sub">
              ${xe(o,t.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:M(a,e.currency,this.locale,4),unit:t.unit??""})}`:p}
            </span>`:p}
        ${t.incompleteMonths?l`<span class="sub">${ce(i,"costs.months.incomplete",t.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,t,t.incompleteMonths,t.income)}
    </tr>`}renderTotalRow(e,t,i,s,o=!1){return l`<tr class=${s}>
      <th class="name" scope="row">${t}</th>
      ${this.renderFigures(e,i,0,o)}
    </tr>`}renderFigures(e,t,i,s){let o=this.t,a=this.basis,c=si.map(m=>{let f=m==="total"?this.mark(de(o,e.current?t.soFar:t.year,i)):p;if(!e.current)return l`<td class="num">${this.money(kn(t.year,m,a))}${f}</td>`;let h=m==="total"?this.mark(de(o,t.year,i)):p,g=m==="bonuses"?t.expectedBonuses||null:kn(t.year,m,a),$=g===null?m==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(m==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(g)})}${h}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(kn(t.soFar,m,a))}${f}</span>
        ${$}
      </td>`});if(!e.current){let m=pt(t.year,t.previous,a);return l`${c}
        <td class="num">${this.money(m.previous)}${this.mark(de(o,t.previous))}</td>
        <td class="num">${this.renderDelta(m,s)}</td>`}let d=pt(t.soFar,t.previousSoFar,a),u=pt(t.year,t.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(de(o,t.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(de(o,t.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,s)}</span>
        <span class="line sub expected">${this.renderDelta(u,s)}</span>
      </td>`}renderDelta(e,t=!1){let i=this.t;if(e.delta===null)return l`–`;let s=t?-e.delta:e.delta,o=s>.005?"up":s<-.005?"down":"",a=Fe(e.percent,this.locale);return l`<span class=${o}>${J(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?p:this.mark(i("costs.comparison_incomplete"))}`}renderMonths(e,t){let i=this.t,s=ot(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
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
            ${t.months.map(o=>this.renderMonth(t,o,s[o.month-1]))}
          </tbody>
        </table>
      </div>
    </section>`}renderMonth(e,t,i){let s=this.t,o=this.basis,a=t.figures,c=t.kind!=="actual",d=c?"num expected":"num",u=t.kind==="projected"&&(t.projection==="unavailable"||t.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${i}
        ${c?l`<span class="sub expected">${s(`costs.kind.${t.kind}`)}</span>`:p}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${d}>${xe(t.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(Oe(a,o))}${this.mark(de(s,a,0,u))}</td>
      <td class="num">${this.money(Oe(t.previous,o))}${this.mark(de(s,t.previous))}</td>
      <td class="num">${this.renderDelta(pt(a,t.previous,o),e.income)}</td>
    </tr>`}};D("household-contracts-costs",En);var Cn=class extends T{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[I,R`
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
    </dialog>`}updated(r){if(!r.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(r){r.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};D("household-contracts-dialog",Cn);function mt(n){let r=C(n),e=r?b(r.balance):null;if(!r||e===null)return null;let t=r.warning==="shortfall"||r.warning==="surplus"?r.warning:null;return{balance:e,low:b(r.balance_low),high:b(r.balance_high),advances:b(r.advances),threshold:b(r.warning_threshold),drift:b(r.consumption_drift),warning:t,projection:_(r.projection),assumedPrices:r.assumed_prices===!0,periodStart:_(r.period_start),periodEnd:_(r.period_end)}}var oi=/^-?\d+(\.\d+)?$/;function z(n){if(!oi.test(n))return null;let r=n.startsWith("-"),e=r?n.slice(1):n,[t,i=""]=e.split("."),s=BigInt(t+i);return{coef:r?-s:s,scale:i.length}}function pe(n){let r=n.coef<0n,e=(r?-n.coef:n.coef).toString(),t=n.scale;for(;t>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),t-=1;t>0&&e==="0"&&(t=0),e=e.padStart(t+1,"0");let i=e.slice(0,e.length-t),s=e.slice(e.length-t);return(r&&e.replace(/0/g,"")!==""?"-":"")+(s?`${i}.${s}`:i)}function ai(n){let r=z(n);if(r===null)return 0;let e=pe(r),t=e.indexOf(".");return t<0?0:e.length-t-1}function ie(n){return 10n**BigInt(n)}function Sn(n,r,e){let t=n*ie(e),i=r;i<0n&&(t=-t,i=-i);let s=t<0n,o=s?-t:t,a=o/i,d=o%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:s?-a:a,scale:e}}function Ks(n,r){return n.scale<=r?n:Sn(n.coef,ie(n.scale),r)}function li(n,r,e=6){let t=z(n),i=z(r);if(t===null||i===null)return null;let s=ie(2+i.scale)+i.coef,o=t.coef*s,a=ie(t.scale+i.scale+2);return pe(Sn(o,a,e))}function ci(n,r,e=10){let t=z(n),i=z(r);if(t===null||i===null)return null;let s=ie(2+i.scale)+i.coef;if(s===0n)return null;let o=t.coef*ie(2+i.scale),a=s*ie(t.scale);return pe(Sn(o,a,e))}function ke(n){let r=n.trim().replace(/\s+/g,"").replace("−","-");if(r===""||(r.match(/[.,]/g)??[]).length>1)return null;let t=r.replace(",","."),i=t.startsWith(".")?`0${t}`:t.replace(/^-\./,"-0.");if(!oi.test(i))return null;let s=z(i);return s===null?null:pe(s)}function di(n,r){let e=z(n),t=z(r);if(e===null||t===null)return null;let i=Math.max(e.scale,t.scale),s=e.coef*ie(i-e.scale),o=t.coef*ie(i-t.scale);return s===o?0:s<o?-1:1}function se(n,r=6){let e=z(n);return e===null?n:pe(Ks(e,r))}var ui=["price_period","notice","bonus","advance","bill"],Be={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function ht(n){return ui.includes(n.kind)?`contract:${n.contract}/${n.kind}:${n.index}`:`${n.kind}:${n.index}`}function F(n){return JSON.parse(JSON.stringify(n))}function At(n){return Array.isArray(n)?`[${n.map(At).join(",")}]`:n!==null&&typeof n=="object"?`{${Object.entries(n).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${JSON.stringify(e)}:${At(t)}`).join(",")}}`:JSON.stringify(n)??"null"}function Tn(n,r){return n===null||r===null?!1:At(n)!==At(r)}function pi(n){return{...n,price_periods:n.price_periods??[],notices:n.notices??[],bonuses:n.bonuses??[],advances:n.advances??[],bills:n.bills??[]}}function mi(n){let r=F(n);return r.tax_periods=r.tax_periods??[],r.conversion_periods=r.conversion_periods??[],r.contracts=(r.contracts??[]).map(pi),r}function Mn(n,r){let e=Be[r.kind];if(ui.includes(r.kind)){let t=n.contracts[r.contract??-1];if(!t)throw new RangeError(`no contract ${r.contract}`);return t[e]}return n[e]}function Ee(n,r){try{return Mn(n,r)[r.index]}catch{return}}function me(n,r,e){let t=F(n),i=Mn(t,r),s=r.kind==="contract"?pi(e):e,o=r.index;return o<0||o>=i.length?(i.push(F(s)),o=i.length-1):i[o]=F(s),{data:t,ref:{...r,index:o}}}function hi(n,r){let e=Ee(n,r);if(!e)return{};if(r.kind==="contract"){let t=e;return{price_periods:t.price_periods.length,notices:t.notices.length,bonuses:t.bonuses.length,advances:t.advances.length,bills:(t.bills??[]).length}}if(r.kind==="price_period"){let t=e,i=n.contracts[r.contract??-1],s=t.period_id?i.notices.filter(o=>o.period_id===t.period_id).length:0;return{components:t.components.length,linked_notices:s}}return{}}function fi(n,r){let e=F(n),t=Mn(e,r),[i]=t.splice(r.index,1);if(r.kind==="price_period"&&i){let s=i.period_id;if(s)for(let o of e.contracts[r.contract??-1].notices)o.period_id===s&&(o.period_id=null)}return e}function zs(n){return n.first_term_end?n.first_term_end:n.minimum_term&&n.start?P(we(n.start,n.minimum_term),-1):null}function V(n){return n.end?n.end:n.renewal==="none"?zs(n):null}function gi(n,r){let e=V(n);return!!(r&&e&&r>e)}function bi(n,r){let e=V(n);return!e||!r.valid_from?!1:(r.in_arrears?we(r.valid_from,-(r.interval_months??1)):r.valid_from)>e}var Vs=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function vi(n){return!V(n)}function Ws(n,r){let e=r??V(n);if(!e)throw new Error("end_required");let t={supplier:n.supplier,start:P(e,1),renewal:n.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of Vs){let s=n[i];s!=null&&(t[i]=F(s))}return t}function yi(n,r,e){let t=F(n),i=t.contracts[r];if(!i)throw new RangeError(`no contract ${r}`);if(!V(i)){if(!e)throw new Error("end_required");i.end=e}let s=Ws(i),o=me(t,{kind:"contract",index:-1},s);return t=o.data,{data:t,ref:o.ref}}function js(n,r){return{valid_from:r,valid_to:null,components:n.components.map(t=>{let{gross:i,includes_tax:s,...o}=F(t);return t.includes_tax&&t.gross!==void 0?{...o,gross:t.gross,includes_tax:!0}:o}),source_ref:null}}function $i(n,r,e,t){let i=Ee(n,{kind:"price_period",contract:r,index:e});if(!i)throw new RangeError(`no price period ${e}`);return me(n,{kind:"price_period",contract:r,index:-1},js(i,t))}function Ne(n,r){if(!r)return null;let e=null;for(let t of n)t.valid_from<=r&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e?e.rate:null}function Ce(n,r){let e=n.taxed!==!1;if(n.includes_tax&&n.gross!==void 0)return e?{net:r===null?null:ci(n.gross,r),gross:n.gross}:{net:n.gross,gross:n.gross};let t=n.net??null;return t===null?{net:null,gross:null}:e?{net:t,gross:r===null?null:li(t,r,6)}:{net:t,gross:t}}function An(n,r,e){let t=Ce(n,e);return(r==="gross"?t.gross:t.net)??""}function _i(n,r,e,t){let i=ke(e);if(i===null)return null;let{net:s,gross:o,includes_tax:a,...c}=n;return ke(An(n,r,t))===i?F(n):r==="gross"&&n.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function Dn(n){let r=F(n);for(let e of r.contracts)for(let t of e.price_periods)t.components=t.components.map(i=>{let{gross:s,includes_tax:o,net:a,...c}=i;return o&&s!==void 0?{...c,gross:s,includes_tax:!0}:a===void 0?c:{...c,net:a}});return r}function In(n){return n.contracts.map((r,e)=>({start:r.start??"",index:e})).sort((r,e)=>r.start<e.start?-1:r.start>e.start?1:r.index-e.index).map(r=>r.index)}function Fn(n,r){let e=In(n);if(e.length===0)return null;let t=null;for(let i of e)n.contracts[i].start<=r&&(t=i);return t??e[0]}function Ue(n,r){let e=n.trim();return{value:e===""?null:e,problem:r!==void 0&&e.length>r?"text_too_long":null}}function qe(n){let r=n.trim();return r===""?{value:null,problem:null}:{value:r,problem:Le(r)?null:"invalid_value"}}function He(n,r=0,e=Number.MAX_SAFE_INTEGER){let t=n.trim();if(t==="")return{value:null,problem:null};if(!/^\d+$/.test(t))return{value:null,problem:"invalid_value"};let i=Number(t);return{value:i,problem:i<r||i>e?"invalid_value":null}}function oe(n,r){return n==null?"":String(n).replace(".",r)}function he(n,r="any"){if(n.trim()==="")return{value:null,problem:null};let e=ke(n.trim());if(e===null)return{value:null,problem:"invalid_value"};if(ai(e)>6)return{value:e,problem:"too_many_decimals"};let t=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return r==="min0"&&t&&!i||r==="positive"&&(t||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Se={name:"source_ref",type:"text",max:200},It={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},Se],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},Se],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:rt},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:n=>n.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:n=>n.renewal==="fixed"},{name:"guarantee_type",type:"select",options:st,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:cn,empty:!0},{name:"special_window",type:"duration",visible:n=>n.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:dn,empty:!0},{name:"lead_days",type:"lead_days"},Se],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},Se],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:un},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},Se],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},Se],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:pn},{name:"in_arrears",type:"boolean"},Se],bill:[]};function xi(n,r={}){let e=r.day??"";switch(n){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function wi(n,r,e="."){let t={},i=r;for(let s of It[n]){let o=i[s.name];switch(s.type){case"boolean":t[s.name]=o===!0;break;case"tristate":t[s.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":t[s.name]=oe(o,e);break;case"duration":{let a=o;t[s.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};t[s.name]=Object.fromEntries(_e.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:t[s.name]=o==null?"":String(o)}}return t}function Xs(n,r){return n.visible?n.visible(r):!0}function ki(n,r,e){let t=F(r),i=[],s=(o,a)=>(a.problem&&i.push({field:o,code:a.problem}),a.value);for(let o of It[n]){if(o.type==="components")continue;if(!Xs(o,e)){t[o.name]=null;continue}let a=e[o.name];switch(o.type){case"text":t[o.name]=s(o.name,Ue(String(a??""),o.max));break;case"date":t[o.name]=s(o.name,qe(String(a??"")));break;case"integer":t[o.name]=s(o.name,He(String(a??""),o.min,o.max));break;case"decimal":t[o.name]=s(o.name,he(String(a??"")));break;case"select":{let c=String(a??""),d=o.options?.find(u=>String(u)===c);t[o.name]=c===""?null:d??c;break}case"boolean":t[o.name]=a===!0;break;case"tristate":t[o.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let c=a??{},d=s(o.name,He(String(c.number??"")));if(d===null&&String(c.number??"").trim()===""){t[o.name]=null;break}let u=r[o.name];t[o.name]={...u??{},number:d??0,unit:c.unit||"months"};break}case"lead_days":{let c=a??{},d=r[o.name]??{},u={};for(let[m,f]of Object.entries(d))_e.includes(m)||(u[m]=f);for(let m of _e){let f=He(String(c[m]??""),0,3650);f.problem?i.push({field:o.name,code:f.problem}):f.value!==null&&(u[m]=f.value)}t[o.name]=u;break}}o.required&&(t[o.name]===null||t[o.name]==="")&&(i.some(c=>c.field===o.name)||i.push({field:o.name,code:"required"}))}return{item:t,problems:i}}var Ei="/config/integrations/integration/household_contracts",On=class extends T{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[I,R`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await kt(this.hass),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${B(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.result.services??[],i=Gs(t);return l`<div class="page">
      <div class="head">
        <p class="muted" style="margin:0">${e("overview.intro")}</p>
        <a class="button" href=${Js(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${t.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${i.map(([s,o])=>l`<section aria-labelledby="cat-${s}">
          <h2 id="cat-${s}" style="margin-bottom:8px">${e(`category.${s}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let t=this.t,i=this.locale,s=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(h=>h!=="period_gap"&&h!=="contract_gap").length,u=e.price,m=u?.unit??null,f=mt(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${h=>this.open(h,e)}>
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
              <dd>${re(o.supplier,o.tariff)}</dd>
              <dt>${t("overview.runs")}</dt>
              <dd>${v(o.start,i)} – ${o.end?v(o.end,i):t("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${t("overview.next_possible_end")}</dt><dd>${v(o.next_possible_end,i)}</dd>`:p}
              ${o.guarantee_until?l`<dt>${t("contract.guarantee")}</dt><dd>${t("common.until_date",{date:v(o.guarantee_until,i)})}</dd>`:p}`:p}
        ${a?l`<dt>${t("overview.next_deadline")}</dt>
              <dd>${v(a.date,i)}, ${t(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${t("deadline.overdue")}</span>`:p}</dd>`:p}
        ${typeof u?.gross_per_unit=="number"?l`<dt>${t("overview.price_unit")}</dt><dd>${M(u.gross_per_unit,s,i,4)}${m?` / ${m}`:""}</dd>`:p}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${t("overview.price_year")}</dt><dd>${M(u.fixed_per_year,s,i)}</dd>`:p}
        ${f?l`<dt>${t("overview.balance")}</dt>
              <dd>
                ${M(f.balance,s,i)}
                ${f.low!==null&&f.high!==null?l`<br /><span class="muted">${t("billing.balance.between",{low:M(f.low,s,i),high:M(f.high,s,i)})}</span>`:p}
                ${f.warning?l`<br /><span class="badge warning">${t(`billing.warning.${f.warning}`)}</span>`:p}
              </dd>`:p}
      </dl>
    </a>`}open(e,t){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(t.service_id)}`},bubbles:!0,composed:!0})))}};function Js(n){return n?`${Ei}#config_entry=${encodeURIComponent(n)}`:Ei}function Gs(n){let r=new Map;for(let t of n){let i=r.get(t.category)??[];i.push(t),r.set(t.category,i)}let e=t=>{let i=Ct.indexOf(t);return i<0?Ct.length:i};return[...r.entries()].sort(([t],[i])=>e(t)-e(i)).map(([t,i])=>[t,i.sort((s,o)=>s.name.localeCompare(o.name))])}D("household-contracts-overview",On);var Zs=/^([^[\]]+)((?:\[\d+\])*)$/;function Ln(n){let r=[];for(let e of n.split(".")){if(e==="")continue;let t=Zs.exec(e);if(!t){r.push({name:e});continue}let i=[...t[2].matchAll(/\[(\d+)\]/g)].map(s=>Number(s[1]));if(i.length===0)r.push({name:t[1]});else{r.push({name:t[1],index:i[0]});for(let s of i.slice(1))r.push({name:"",index:s})}}return r}var Ft=Object.fromEntries(Object.entries(Be).map(([n,r])=>[r,n])),Qs=new Set(["net","gross","includes_tax"]);function Ci(n){if(n.length===0)return null;let[r,e]=n;if(r.name==="components"&&r.index!==void 0){if(!e)return`components[${r.index}]`;let t=Qs.has(e.name)?"amount":e.name;return`components[${r.index}].${t}`}return r.name}function Pt(n){let r=Ln(n),[e,t]=r;if(!e||e.index===void 0||!(e.name in Ft))return{ref:null,field:e?e.name:null};let i=Ft[e.name];if(i==="contract"&&t&&t.index!==void 0&&t.name in Ft){let s=Ft[t.name];if(s!=="contract"&&s!=="tax_period"&&s!=="conversion_period")return{ref:{kind:s,contract:e.index,index:t.index},field:Ci(r.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Ci(r.slice(1))}:{ref:null,field:e.name}}function Si(n){let r=new Map,e=[];for(let t of n){let{ref:i}=Pt(t.path??"");if(i===null){e.push(t);continue}let s=ht(i),o=r.get(s)??[];o.push(t),r.set(s,o)}return{byItem:r,general:e}}function Ri(n){let r=new Map;for(let e of n){let{field:t}=Pt(e.path??""),i=r.get(t)??[];i.push(e),r.set(t,i)}return r}function Bn(n,r,e=!1){let t=ht(r);if(n.byItem.has(t))return!0;if(!e||r.kind!=="contract")return!1;let i=`contract:${r.index}/`;for(let s of n.byItem.keys())if(s.startsWith(i))return!0;return!1}function eo(n,r){if(!n.start||n.start>r)return!1;let e=V(n);return!e||r<=e}function Un(n,r){let e=null;return n.contracts.forEach((t,i)=>{eo(t,r)&&(e===null||t.start>n.contracts[e].start)&&(e=i)}),e}function Ti(n){return(n.advances??[]).length>0||!!n.billing_first_end}var Mi=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],Lt=wt("billing.error",Mi);function to(n,r){return`${n}.bill_check.${r.replace(/-/g,"")}`}function Ai(n){let r=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(n.key??"");return r?`${r[1]}-${r[2]}-${r[3]}`:Le(n.effective)?n.effective:null}function Di(n,r,e,t){let i=n.contracts[r];if(!i)return{periods:[],unmatched:[]};let s=i.bills??[],o=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(o.map(u=>u.end)),c=o.map(u=>{let m=i.contract_key?to(i.contract_key,u.end):null,f=m?t.find(g=>g.key===m):void 0,h=s.findIndex(g=>g.period_end===u.end);return{start:u.start,end:u.end,check:f?f.state??(f.completed?"completed":"open"):null,bill:h<0?null:h}}),d=s.map((u,m)=>({bill:u,i:m})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,m)=>u.bill.period_end<m.bill.period_end?1:u.bill.period_end>m.bill.period_end?-1:u.i-m.i).map(({i:u})=>u);return{periods:c,unmatched:d}}function Ii(n,r){let e=n.contracts.findIndex(t=>r.contract_id&&t.contract_id===r.contract_id||r.contract_key&&t.contract_key===r.contract_key);return e<0?null:e}var no=["period_end","billed_from","billed_to","issued","new_advance_from"],Fi=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function qn(n){return n.category==="gas"&&n.gasUnit==="m³"}function Hn(n,r="."){let e=n.balance===null||n.balance===void 0?"":String(n.balance),t=e.startsWith("-");return{period_end:n.period_end??"",billed_from:n.billed_from??"",billed_to:n.billed_to??"",issued:n.issued??"",consumption:oe(n.consumption,r),consumption_unit:n.consumption_unit==="kWh"?"kWh":"m3",total:oe(n.total,r),credits:oe(n.credits,r),advances:oe(n.advances,r),balance:oe(t?e.slice(1):e,r),direction:e===""?"":t?"back_payment":"refund",new_advance:oe(n.new_advance,r),new_advance_from:n.new_advance_from??"",source_ref:n.source_ref??""}}function ae(n,r,e,t){if(t==null&&!(e in r)){delete n[e];return}n[e]=t??null}function Pi(n,r,e){let t=n,i=F(n),s=[],o=($,k)=>{s.some(x=>x.field===$)||s.push({field:$,code:k})},a=($,k)=>(k.problem&&o($,k.problem),k.value);for(let $ of no){let k=a($,qe(r[$]));$==="period_end"?i[$]=k??"":ae(i,t,$,k)}r.period_end.trim()===""&&o("period_end","required");let c=($,k,x)=>a($,he(k,x)),u=N(e.category)?c("consumption",r.consumption,"min0"):null;ae(i,t,"consumption",ze(t.consumption,u)),qn(e)&&u!==null?ae(i,t,"consumption_unit",r.consumption_unit==="kWh"?"kWh":t.consumption_unit?"m3":null):ae(i,t,"consumption_unit",null);let m=c("total",r.total,"min0");i.total=ze(t.total,m)??"",r.total.trim()===""&&o("total","required"),ae(i,t,"credits",ze(t.credits,c("credits",r.credits,"min0"))),ae(i,t,"advances",ze(t.advances,c("advances",r.advances,"min0")));let f=c("balance",r.balance,"min0");f!==null&&r.direction===""&&o("balance","direction_required");let h=f!==null&&/^0*(\.0*)?$/.test(f),g=f===null?null:r.direction==="back_payment"&&!h?`-${f}`:f;return ae(i,t,"balance",ze(t.balance,g)),ae(i,t,"new_advance",ze(t.new_advance,c("new_advance",r.new_advance,"positive"))),ae(i,t,"source_ref",a("source_ref",Ue(r.source_ref,200))),{bill:i,problems:s}}function ze(n,r){return r===null||typeof n!="string"&&typeof n!="number"?r:di(String(n),r)===0?String(n):r}function Oi(n){return n===null?null:n==="consumption_unit"?"consumption":Fi.includes(n)&&n!=="bill_id"?n:null}function Li(n){let r=new Map;for(let e of n){let t=Ln(e.path??""),i=t[0]?.name==="bill"?t.slice(1):t,s=Oi(i[0]?.name??null),o=r.get(s)??[];o.push(e),r.set(s,o)}return r}function Bi(n){let r=new Map;for(let[e,t]of n){let i=Oi(e);r.set(i,[...r.get(i)??[],...t])}return r}function Kn(n){let r={},e=n;for(let t of Fi){let i=e[t];i!=null&&i!==""&&(r[t]=i)}return r}function Ni(n,r,e,t){let i=Kn(n),s=JSON.stringify(i),o=!!e&&r.length===0&&s!==t;return{key:s,request:o?i:null}}function Ot(n){let r=C(n);if(!r)return null;let e=b(r.amount);return e===null?null:{amount:e,percent:b(r.percent)}}function Bt(n){let r=C(n)??{};if(r.valid===!1)return{valid:!1,findings:Array.isArray(r.findings)?r.findings:[]};let e=C(r.period),t=C(r.range),i=C(r.own)??{},s=C(r.bill)??{},o=C(r.deviation)??{},a=_(s.consumption_unit);return{valid:!0,today:_(r.today),currency:_(r.currency)??void 0,unit:_(r.unit),period:e?{start:_(e.start),end:_(e.end),matched:e.matched!==!1}:null,range:t&&(_(t.first)||_(t.last))?{first:_(t.first),last:_(t.last),billedDates:t.billed_dates===!0}:null,own:{consumption:b(i.consumption),consumptionKwh:b(i.consumption_kwh),costs:b(i.costs),costsAtBilled:b(i.costs_at_billed_consumption),scale:b(i.scale),scaleRefused:i.scale_refused===!0,advances:b(i.advances),instalments:b(i.instalments),credits:b(i.credits),balance:b(i.balance),balanceAtBilled:b(i.balance_at_billed_consumption),days:b(i.days),daysWithoutPrice:b(i.days_without_price)??0,daysWithoutMeter:b(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:b(s.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:b(s.consumption_in_unit),total:b(s.total),credits:b(s.credits),advances:b(s.advances),balance:b(s.balance),balanceDerived:s.balance_derived===!0},deviation:{consumption:Ot(o.consumption),total:Ot(o.total),advances:Ot(o.advances),balance:Ot(o.balance),consumptionEffect:b(o.consumption_effect),priceEffect:b(o.price_effect)}}}function Ui(n,r){let e=[];return(N(r)||n.bill.consumption!==null||n.own.consumption!==null)&&e.push({key:"consumption",bill:n.bill.consumptionInUnit??(n.bill.consumptionUnit?null:n.bill.consumption),own:n.own.consumption,deviation:n.deviation.consumption,quantity:!0}),e.push({key:"total",bill:n.bill.total,own:n.own.costs,deviation:n.deviation.total,quantity:!1}),n.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:n.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:n.bill.credits,own:n.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:n.bill.advances,own:n.own.advances,deviation:n.deviation.advances,quantity:!1}),e.push({key:"balance",bill:n.bill.balance,own:n.own.balanceAtBilled??n.own.balance,deviation:n.deviation.balance,quantity:!1}),e}function qi(n){let r=[];return(n.period===null||!n.period.matched)&&r.push({key:"unmatched"}),n.range===null&&r.push({key:"no_range"}),n.own.daysWithoutPrice>0&&r.push({key:n.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:n.own.daysWithoutPrice}}),n.own.daysWithoutMeter>0&&r.push({key:n.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:n.own.daysWithoutMeter}}),!n.own.complete&&n.own.daysWithoutPrice===0&&n.own.daysWithoutMeter===0&&n.range!==null&&r.push({key:"incomplete"}),n.bill.balanceDerived&&r.push({key:"balance_derived"}),n.own.scaleRefused&&r.push({key:"scale_refused"}),r}function ro(n,r){let e=n==null?null:z(String(n)),t=r==null?null:z(String(r));return e!==null&&t!==null&&pe(e)===pe(t)}function io(n,r){let e=null;for(let t of n.advances??[])t.valid_from&&t.valid_from<=r&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e}function so(n,r){if(!r?.valid_from||!Le(r.valid_from))return n;let e=Number(r.valid_from.slice(8,10)),[t,i]=n.split("-").map(Number),s=new Date(Date.UTC(t,i,0)).getUTCDate();return`${n.slice(0,8)}${String(Math.min(e,s)).padStart(2,"0")}`}function zn(n,r,e){let t=e.new_advance,i=e.new_advance_from;if(!t||!i||!Le(i))return{state:"none",contract:null,advance:null};let s=Un(n,i);if(s===null)return{state:"no_contract",contract:null,advance:null};let o=n.contracts[r],a=o?io(o,e.period_end):null,c={valid_from:so(i,a),amount:String(t),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},d=i.slice(0,7);return{state:(n.contracts[s].advances??[]).some(m=>m.valid_from?.slice(0,7)===d&&ro(m.amount,t))?"taken":"ready",contract:s,advance:c}}function Vn(n){if(n==null||n==="")return"";let r=typeof n=="number"?n:Number(n);return Number.isFinite(r)?r<0?"back_payment":"refund":""}function Ve(n,r){return n===""?null:r==="electricity_feed_in"?n==="refund"?"further_payment":"repayment":n}var oo=["electricity","gas","heat","internet","mobile","insurance","other"],ao=36,fe=60,Yn=10,lo=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],Wi=wt("offer.error",lo),co=["previous_year","average","typed","fixed_only","unavailable"];function ji(n){return!!(n&&oo.includes(n))}function Xn(n,r){return n==="gas"?r||"kWh":n==="electricity"||n==="heat"?"kWh":null}function Jn(n){return{kind:n,basis:n==="base_fee"?"per_month":X(n)[0],taxed:!0,label:"",mode:"gross",text:""}}function Gn(n){return{supplier:"",tariff:"",start:"",components:(ee(n).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(Jn),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function bt(n,r,e,t,i){let s=He(n,e,t);return s.problem?(i.push({field:r,code:s.problem}),null):s.value}function Wn(n,r,e,t=!1){if(n.trim()==="")return e.push({field:r,code:"required"}),null;let i=he(n,t?"positive":"any");return i.problem&&e.push({field:r,code:i.problem}),i.value}function Nt(n,r,e,t){let i=Ue(n,100);return i.problem&&e.push({field:r,code:i.problem}),t&&i.value===null&&e.push({field:r,code:"required"}),i.value}function Hi(n,r,e){let t=bt(n.number,r,0,1200,e);return t===null?null:{number:t,unit:n.unit||"months"}}function Ut(n,r){let e=[],t={};t.supplier=Nt(n.supplier,"supplier",e,!0);let i=Nt(n.tariff,"tariff",e,!1);i&&(t.tariff=i);let s=qe(n.start);s.problem?e.push({field:"start",code:s.problem}):s.value!==null&&(t.start=s.value),n.components.length===0&&e.push({field:"components",code:"required"});let o=ee(r);t.components=n.components.map((m,f)=>{let h=`components[${f}]`;o.includes(m.kind)||e.push({field:h,code:"invalid_value"});let g={kind:m.kind,basis:m.basis,taxed:m.taxed};if(m.kind==="other_fixed"){let k=Nt(m.label,`${h}.label`,e,!1);k&&(g.label=k)}let $=Wn(m.text,`${h}.amount`,e);return $!==null&&(m.mode==="gross"&&m.taxed?(g.gross=$,g.includes_tax=!0):g.net=$),g});let a=bt(n.minimum_term,"minimum_term",0,fe,e);a!==null&&(t.minimum_term=a);let c=Hi(n.notice_period,"notice_period",e);if(c&&(t.notice_period=c),t.renewal=n.renewal||"indefinite",t.renewal==="indefinite"){let m=Hi(n.renewal_notice,"renewal_notice",e);m&&(t.renewal_notice=m)}if(t.renewal==="fixed"){let m=bt(n.renewal_months,"renewal_months",1,1200,e);m!==null&&(t.renewal_months=m)}n.guarantee_type&&(t.guarantee_type=n.guarantee_type);let d=bt(n.guarantee_months,"guarantee_months",0,fe,e);d!==null&&(t.guarantee_months=d),n.bonuses.length>Yn&&e.push({field:"bonuses",code:"invalid_value"}),t.bonuses=n.bonuses.map((m,f)=>{let h=`bonuses[${f}]`,g={label:Nt(m.label,`${h}.label`,e,!0),amount:Wn(m.amount,`${h}.amount`,e,!0)},$=bt(m.after_months,`${h}.after_months`,0,fe,e);return $===null&&m.after_months.trim()===""&&e.push({field:`${h}.after_months`,code:"required"}),g.after_months=$,g});let u=null;if(n.consumption.trim()!==""){let m=Wn(n.consumption,"consumption",e,!0);m!==null&&Number(m)>0&&(u=Number(m))}return{offer:t,consumption:u,problems:e}}function uo(n){let r=(n??"").split(".").filter(Boolean);r[0]==="offer"&&r.shift();let[e,t]=r;if(!e||e==="offer")return null;let i=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(i){let s=`${i[1]}[${i[2]}]`;return t?i[1]==="components"?["net","gross","includes_tax","amount"].includes(t)?`${s}.amount`:s:`${s}.${t}`:s}return e.replace(/\[\d+\]$/,"")}function Yi(n){let r=new Map;for(let e of n){let t=uo(e.path),i=r.get(t)??[];i.push(e),r.set(t,i)}return r}function Ki(n,r){let e=C(n.first_year)??n;return{fixed:b(e.fixed),consumptionCosts:b(e.consumption_costs),total:b(e.total),termTotal:b(n.term_total)??r,guaranteeUntil:_(n.guarantee_until),daysBeyondGuarantee:q(n.days_beyond_guarantee),daysWithoutPrice:q(n.days_without_price)}}function po(n){let r=C(n);return r?b(r.average):b(n)}function zi(n){if(n==null)return null;let r=b(n);if(r!==null)return{month:r,last:null};let e=C(n),t=b(e?.month);return e&&t!==null?{month:t,last:_(e.last)??_(e.date)}:null}function mo(n,r){let e=C(n)??{},t=Array.isArray(e.bonuses)?e.bonuses.reduce((i,s)=>i+(b(C(s)?.amount??s)??0),0):q(e.bonuses);return{month:b(e.month)??r+1,first:_(e.first),last:_(e.last),current:b(C(e.current)?.total??e.current),offer:b(C(e.offer)?.total??e.offer),bonuses:t,cumulative:b(e.cumulative??e.cumulative_saving)}}function Vi(n,r,e){let t=n.filter(s=>s.month<=r);if(t.length<r)return null;let i=0;for(let s of t){let o=e(s);if(o===null)return null;i+=o}return i}function Xi(n){let r=C(n)??{};if(r.valid===!1)return{valid:!1,findings:Array.isArray(r.findings)?r.findings:[]};let e=Array.isArray(r.months)?r.months.map(mo):[],t=Math.max(12,b(r.term_months)??12),i=C(r.basis)??{},s=C(r.current),o=C(r.offer)??{},a=C(r.switch)??{},c=C(a.special_cancellation),d=s?{...Ki(s,Vi(e,t,f=>f.current)),contractKey:_(s.contract_key),supplier:_(s.supplier)??"",tariff:_(s.tariff),assumedPrices:s.assumed_prices===!0,assumedDays:q(s.assumed_days)}:null,u={...Ki(o,Vi(e,t,f=>f.offer)),bonuses:(Array.isArray(o.bonuses)?o.bonuses:[]).map(f=>{let h=C(f)??{};return{label:_(h.label)??"",amount:b(h.amount)??0,expected:_(h.expected)}})},m=C(r.first_year)??{};return{valid:!0,today:_(r.today),currency:_(r.currency)??void 0,unit:_(r.unit),start:_(r.start)??"",firstYear:{first:_(m.first),last:_(m.last)},termMonths:t,horizonMonths:b(r.horizon_months)??Math.max(ao,t),basis:{source:_(i.source)??"unavailable",consumption:b(i.consumption),basisDays:po(i.basis_days),scale:b(i.scale)},current:d,offer:u,savingPerYear:b(r.saving_per_year),bonusesInTerm:q(r.bonuses_in_term),savingOverTerm:b(r.saving_over_term),breakEven:zi(r.break_even),advantageEnds:zi(r.advantage_ends),complete:r.complete!==!1,months:e,switchDates:{currentEnd:_(a.current_end),lastCancelDay:_(a.last_cancel_day),earliestStart:_(a.earliest_start),gapDays:q(a.gap_days),overlapDays:q(a.overlap_days),specialCancellation:c?{key:_(c.key)??"",date:_(c.date)}:null,offerFirstEnd:_(a.offer_first_end),offerFirstCancelBy:_(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:C(r.contract)?r.contract:null}}function Ji(n){return n===null?"none":n>=.005?"better":n<=-.005?"worse":"even"}function Gi(n){return{current:n.current?.termTotal??null,offer:n.offer.termTotal===null?null:n.offer.termTotal-n.bonusesInTerm}}function Zi(n,r){let e=[],t=N(r);if(n.current||e.push({key:"offer.mark.no_current",level:"info"}),!n.complete){let i=!1;n.current&&n.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:n.current.daysWithoutPrice,level:"warning"}),i=!0),n.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:n.offer.daysWithoutPrice,level:"warning"}),i=!0),t&&(n.basis.source==="fixed_only"||n.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),i=!0),i||e.push({key:"offer.mark.incomplete",level:"warning"})}if(n.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:n.current.assumedDays,level:"info"}),t)for(let[i,s]of[["current",n.current],["offer",n.offer]])!s||s.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${s.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${i}`,count:s.daysBeyondGuarantee,date:s.guaranteeUntil,level:"info"});return e}function Qi(n,r){let e=co.includes(n.basis.source)?n.basis.source:"unavailable";return e==="fixed_only"?N(r)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function es(n){let r=n.switchDates,e=[];return n.current?(r.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:r.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),r.currentEnd&&e.push({key:"offer.switch.current_end",date:r.currentEnd})):e.push({key:"offer.switch.no_current"}),r.earliestStart&&e.push({key:"offer.switch.earliest_start",date:r.earliestStart}),e.push({key:"offer.switch.start",date:n.start}),r.gapDays>0&&e.push({key:"offer.switch.gap",count:r.gapDays}),r.overlapDays>0&&e.push({key:"offer.switch.overlap",count:r.overlapDays}),r.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:r.specialCancellation.date}),r.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:r.offerFirstCancelBy}),r.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:r.offerFirstEnd}),!r.offerFirstCancelBy&&!r.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function gt(n){return Math.round(n*10)/10}function ts(n,r=720,e=240){let t=64,i=12,s=24,o=r-t-12,a=e-i-s,c=n.months,d=c.map(w=>w.cumulative).filter(w=>w!==null),u=Math.max(0,...d),m=Math.min(0,...d),f=at(u-m||1),h=Math.max(u>0?f:0,Math.ceil(u/f-1e-9)*f),g=Math.min(m<0?-f:0,Math.floor(m/f+1e-9)*f),$=h-g||f,k=a/$,x=w=>i+(h-w)*k,O=[];for(let w=g;w<=h+f/2;w+=f)O.push({value:gt(w)||0,y:gt(x(w))});let j=Math.max(1,c.length),E=o/j,Z=w=>gt(t+w*E+E/2),y=w=>c.findIndex(Y=>Y.month===w),S=n.breakEven?y(n.breakEven.month):-1;return{width:r,height:e,left:t,top:i,plotWidth:o,plotHeight:a,zero:gt(x(0)),ticks:O,points:c.map((w,Y)=>w.cumulative===null?null:{x:Z(Y),y:gt(x(w.cumulative))}),bonuses:c.flatMap((w,Y)=>w.bonuses>0?[{x:Z(Y),month:w.month}]:[]),labels:c.flatMap((w,Y)=>w.month===1||w.month%6===0?[{x:Z(Y),month:w.month}]:[]),breakEven:S>=0?{x:Z(S),month:c[S].month}:null}}var ho=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function jn(n){if(Array.isArray(n))return n.map(jn);let r=C(n);return r?Object.fromEntries(Object.entries(r).filter(([e])=>!ho.includes(e)).map(([e,t])=>[e,jn(t)])):n}function qt(n,r){if(!r)return null;let e=n.contracts.findIndex(t=>t.contract_key===r);return e>=0?e:null}function ns(n,r){let e=qt(n,r);return e!==null&&!n.contracts[e].end}function rs(n){return P(n,-1)}function is(n,r,e,t){let i=n,s=qt(n,e);return s!==null&&t&&!n.contracts[s].end&&(i=F(n),i.contracts[s].end=t),me(i,{kind:"contract",index:-1},jn(F(r)))}function ss(n){return we(n,fe)}var fo=12;function as(n,r,e){let t=In(n),i=we(e,fo),s=t.map(y=>{let S=n.contracts[y],w=V(S);return{index:y,start:S.start,end:w??wn(i,S.start)??i,openEnded:!w,supplier:S.supplier??"",tariff:S.tariff??null,outcome:S.outcome??null,guarantee:S.guarantee_until??null}}),o=[];for(let y of s)o.push(y.start,y.end);let a=new Map;n.contracts.forEach((y,S)=>y.contract_key&&a.set(y.contract_key,S));let c=new Map;n.contracts.forEach((y,S)=>y.contract_id&&c.set(y.contract_id,S));let d=r.filter(y=>!!y.date);for(let y of d)o.push(y.date);let u=ii(...o)??e,m=wn(...o,P(u,30))??P(e,30),f=Math.max(1,Mt(u,m)+1),h=y=>os(Mt(u,y)/f*100),g=(y,S)=>os((Mt(y,S)+1)/f*100,.4),$=s.map(y=>({index:y.index,start:y.start,end:y.end,openEnded:y.openEnded,left:h(y.start),width:g(y.start,y.end),supplier:y.supplier,tariff:y.tariff,outcome:y.outcome})),k=[];for(let y=1;y<s.length;y+=1){let S=s[y-1];if(S.openEnded)continue;let w=P(S.end,1),Y=P(s[y].start,-1);w<=Y&&k.push({first:w,last:Y,left:h(w),width:g(w,Y)})}let x=[];for(let y of s)y.guarantee&&x.push({kind:"guarantee",date:y.guarantee,left:h(y.guarantee),contract:y.index});for(let y of d){let S=(y.contract_id&&c.get(y.contract_id))??(y.contract_key&&a.get(y.contract_key))??null;x.push({kind:y.kind,date:y.date,left:h(y.date),contract:typeof S=="number"?S:null,key:y.key,state:y.state})}let O=[],j=Number(u.slice(0,4))+1,E=Number(m.slice(0,4)),Z=Math.max(1,Math.ceil((E-j+1)/12));for(let y=j;y<=E;y+=Z)O.push({label:String(y),left:h(`${y}-01-01`)});return{from:u,to:m,bars:$,gaps:k,marks:x,ticks:O,today:e>=u&&e<=m?h(e):null}}function os(n,r=0){return Math.min(100,Math.max(r,Math.round(n*100)/100))}var ge=class{constructor(r){this.timer=null;this.sequence=0;this.running=0;this.validate=r.validate,this.onResult=r.onResult,this.onError=r.onError??(()=>{}),this.delay=r.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(r){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(r)},this.delay)}async now(r){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let t=await this.validate(r);return e===this.sequence&&this.onResult(t),t}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(r){let e=this.sequence;this.running+=1;try{let t=await this.validate(r);e===this.sequence&&this.onResult(t)}catch(t){e===this.sequence&&this.onError(t)}finally{this.running-=1}}};function W(n,r,e){return r.length===0&&e.length===0?p:l`<ul class="messages" id=${n??p} role="alert">
    ${r.map(t=>l`<li>${t}</li>`)} ${e.map(t=>l`<li>${t.message||t.code}</li>`)}
  </ul>`}function Re(n){return n.own.length>0||n.found.length>0}function We(n){let r=[Re(n)?`${n.id}-msg`:"",n.help?`${n.id}-help`:""].filter(Boolean);return r.length?r.join(" "):p}function Ht(n){return n.help?l`<span class="hint" id="${n.id}-help">${n.help}</span>`:p}function ls(n){return l`<label for=${n.id}>${n.label}${n.required?" *":""}</label>`}function je(n){let r=Re(n),e=n.type==="integer"&&n.numberInput!==!1;return l`<div class="field">
    ${ls(n)}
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
      aria-invalid=${r?"true":"false"}
      aria-describedby=${We(n)}
      .value=${n.value}
      @input=${t=>n.onInput(t.target.value)}
    />
    ${Ht(n)} ${W(`${n.id}-msg`,n.own,n.found)}
  </div>`}function cs(n){return l`<div class="field">
    ${ls(n)}
    <select
      id=${n.id}
      aria-invalid=${Re(n)?"true":"false"}
      aria-describedby=${We(n)}
      @change=${r=>n.onChange(r.target.value)}
    >
      ${n.options.map(([r,e])=>l`<option value=${r} ?selected=${n.value===r}>${e}</option>`)}
    </select>
    ${Ht(n)} ${W(`${n.id}-msg`,n.own,n.found)}
  </div>`}function Kt(n){let r=Re(n),e={number:n.number,unit:n.unit};return l`<fieldset aria-describedby=${We(n)}>
    <legend>${n.label}${n.required?" *":""}</legend>
    <div class="pair">
      <input
        id=${n.id}
        type="number"
        min="0"
        step="1"
        inputmode="numeric"
        aria-label=${n.numberLabel}
        aria-invalid=${r?"true":"false"}
        .value=${n.number}
        @input=${t=>n.onChange({...e,number:t.target.value})}
      />
      <select aria-label=${n.unitLabel} @change=${t=>n.onChange({...e,unit:t.target.value})}>
        ${n.units.map(([t,i])=>l`<option value=${t} ?selected=${n.unit===t}>${i}</option>`)}
      </select>
    </div>
    ${Ht(n)} ${W(`${n.id}-msg`,n.own,n.found)}
  </fieldset>`}function ds(n){return l`<div class="field">
    <label class="check"
      ><input
        type="checkbox"
        id=${n.id}
        .checked=${n.checked}
        aria-invalid=${Re(n)?"true":"false"}
        aria-describedby=${We(n)}
        @change=${r=>n.onChange(r.target.checked)}
      />${n.label}</label
    >
    ${Ht(n)} ${W(`${n.id}-msg`,n.own,n.found)}
  </div>`}var bo=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),vo=0,ps=R`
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
`,Zn=class extends T{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=r=>r,this.locale="en"}static{this.styles=[I,ps,R`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(r){return r===null?"–":M(r,this.view?.currency??this.currency,this.locale)}signed(r){return J(r,this.view?.currency??this.currency,this.locale)}quantity(r,e,t=!1){if(r===null)return"–";let i=xe(Math.abs(r),e,this.locale);return!t||Math.abs(r)<1e-9?r<0?`−${i}`:i:`${r>0?"+":"−"}${i}`}deviation(r,e,t){if(!r||r.amount===null)return"–";let i=e?this.quantity(r.amount,t,!0):this.signed(r.amount);return r.percent===null?i:`${i} (${Fe(r.percent,this.locale)})`}render(){let r=this.view,e=this.t;if(!r)return p;let t=r.unit,i=Ui(r,this.category),s=qi(r),o=this.locale,a=()=>{if(r.bill.consumptionUnit==="kWh"){let c=this.quantity(r.bill.consumption,"kWh");return r.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(r.bill.consumptionInUnit,t)}`}return this.quantity(r.bill.consumption,t)};return l`
      ${r.range?l`<p class="hint" style="margin:0">
            ${e(r.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:v(r.range.first,o),last:v(r.range.last,o)})}
            ${r.own.instalments!==null?l` · ${e("billing.compare.instalments",{count:r.own.instalments})}`:p}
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
            ${i.map(c=>{let d=c.key==="consumption"?a():c.key==="balance"?this.signed(c.bill):c.key==="costs_at_billed_consumption"?"":this.money(c.bill),u=c.quantity?r.bill.consumptionUnit==="kWh"&&r.own.consumptionKwh!==null?`${this.quantity(c.own,t)} = ${this.quantity(r.own.consumptionKwh,"kWh")}`:this.quantity(c.own,t):c.key==="balance"?this.signed(c.own):this.money(c.own);return l`<tr>
                <th scope="row">${e(`billing.row.${c.key}`)}${c.key==="balance"&&r.bill.balanceDerived?l` <span class="badge">${e("billing.mark.derived_short")}</span>`:p}</th>
                <td class="num">${d}</td>
                <td class="num">${u}</td>
                <td class="num">${c.key==="costs_at_billed_consumption"||c.key==="credits"?"":this.deviation(c.deviation,c.quantity,t)}</td>
              </tr>`})}
          </tbody>
        </table>
      </div>
      <dl class="effects">
        <dt>${e("billing.compare.consumption_effect")}</dt>
        <dd>${this.signed(r.deviation.consumptionEffect)}</dd>
        <dt>${e("billing.compare.price_effect")}</dt>
        <dd>${this.signed(r.deviation.priceEffect)}</dd>
      </dl>
      <p class="hint" style="margin:0">${e("billing.compare.note")}</p>
    `}},Qn=class extends T{constructor(){super();this.inputKey="";this.answeredKey="";this.requested=null;this.initialized=!1;this.uid=`b${vo+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.form=Hn({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new ge({validate:e=>(this.requested=e,this.pending=!0,Et(this.hass,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.answeredKey=this.requested?.key??"",this.error=B(e,this.t,Lt)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},form:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[I,ps,R`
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
    `]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=Hn(this.item,this.decimalSign))}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return Pi(this.item,this.form,this.context)}change(e,t){this.form={...this.form,...e},this.touched.has(t)||(this.touched=new Set([...this.touched,t]));let{bill:i,problems:s}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:s},bubbles:!0,composed:!0})),this.schedule(i,s)}schedule(e,t){let{key:i,request:s}=Ni(e,t,this.contractId,this.answeredKey);if(this.inputKey=i,s===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:s})}onResult(e){this.pending=!1,this.error=null;let t=Bt(e),i=this.requested?.key??"";if(this.answeredKey=i,!t.valid){this.compareFindings=Li(t.findings);return}this.compareFindings=new Map,this.result=t,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:t,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(t=>this.touched.has(t.field)||t.code!=="required")}serverFindings(){let e=Bi(this.findings);for(let[t,i]of this.compareFindings)e.set(t,[...e.get(t)??[],...i]);return e}state(e,t,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:t.filter(s=>s.field===e).map(s=>this.t(s.code==="direction_required"?"billing.problem.direction_required":`problem.${s.code}`)),found:us(i.get(e)??[]),help:bo.has(e)?this.t(`billing.help.${e}`):void 0}}messages(e,t,i){let s=this.state(e,t,i);return W(`${s.id}-msg`,s.own,s.found)}invalid(e,t,i){return t.some(s=>s.field===e)||(i.get(e)?.length??0)>0}input(e,t,i,s,o={}){let a=this.state(e,i,s);return je({...a,label:o.label??a.label,required:o.required,type:t,value:String(this.form[e]??""),min:t==="date"?o.min??Ae:void 0,max:t==="date"?o.max??De:void 0,maxlength:e==="source_ref"?200:void 0,onInput:c=>this.change({[e]:c},e)})}render(){let e=this.t,t=this.problems(),i=this.serverFindings(),s=this.context.category,o=s==="electricity_feed_in",a=P(this.today??ue(),-1),c=us(i.get(null)??[]),d=qn(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,m=`${this.uid}-balance`,f=`${this.uid}-direction`,h=this.invalid("balance",t,i);return l`<form @submit=${this.submit} novalidate>
      ${c.length?l`<ul class="messages" role="alert">${c.map(g=>l`<li>${g.message||g.code}</li>`)}</ul>`:p}
      <p class="hint" style="margin:0">${e("billing.form.intro")}</p>
      <div class="grid">
        ${this.input("period_end","date",t,i,{required:!0,max:a})}
        ${this.input("issued","date",t,i)}
        ${this.input("billed_from","date",t,i,{max:a})}
        ${this.input("billed_to","date",t,i,{max:a})}
      </div>
      ${N(s)?l`<div class="grid">
            ${this.input("consumption","decimal",t,i,{label:u?e("billing.field.consumption_in",{unit:u}):e("billing.field.consumption")})}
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
        ${this.input("total","decimal",t,i,{required:!0,label:e(o?"billing.field.total_feed_in":"billing.field.total")})}
        ${this.input("credits","decimal",t,i)}
        ${this.input("advances","decimal",t,i,{label:e(o?"billing.field.advances_feed_in":"billing.field.advances")})}
      </div>
      <fieldset aria-describedby="${this.uid}-balance-help${h?` ${this.uid}-balance-msg`:""}">
        <legend>${e("billing.field.balance")}</legend>
        <div class="row">
          <div class="field">
            <label for=${m}>${e("billing.field.balance_amount")}</label>
            <input
              id=${m}
              inputmode="decimal"
              aria-invalid=${h?"true":"false"}
              .value=${this.form.balance}
              @input=${g=>this.change({balance:g.target.value},"balance")}
            />
          </div>
          <div class="field">
            <label for=${f}>${e("billing.field.direction")}</label>
            <select
              id=${f}
              aria-invalid=${t.some(g=>g.code==="direction_required")?"true":"false"}
              @change=${g=>this.change({direction:g.target.value},"balance")}
            >
              <option value="" ?selected=${this.form.direction===""}>${e("option.not_set")}</option>
              <option value="refund" ?selected=${this.form.direction==="refund"}>${e(`billing.direction.${Ve("refund",s)}`)}</option>
              <option value="back_payment" ?selected=${this.form.direction==="back_payment"}>
                ${e(`billing.direction.${Ve("back_payment",s)}`)}
              </option>
            </select>
          </div>
        </div>
        <span class="hint" id="${this.uid}-balance-help">${e(o?"billing.help.balance_feed_in":"billing.help.balance")}</span>
        ${this.messages("balance",t,i)}
      </fieldset>
      <div class="grid">
        ${this.input("new_advance","decimal",t,i)}
        ${this.input("new_advance_from","date",t,i)}
      </div>
      ${this.input("source_ref","text",t,i,{label:e("field.source_ref")})}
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
    </section>`}};function us(n){let r=new Set;return n.filter(e=>{let t=`${e.code}|${e.message??""}`;return r.has(t)?!1:(r.add(t),!0)})}D("household-contracts-bill-comparison",Zn);D("household-contracts-bill-form",Qn);function ms(n,r=X(n)[0]){return{kind:n,basis:r,taxed:!0,label:"",mode:"gross",text:"",edited:!0}}function hs(n,r,e){let t=r===null&&n.taxed!==!1&&!n.includes_tax?"net":"gross";return{original:n,kind:n.kind,basis:n.basis,taxed:n.taxed!==!1,label:n.label??"",mode:t,text:An(n,t,r).replace(".",e),edited:!1}}function er(n){return{...n.original,kind:n.kind,basis:n.basis,taxed:n.taxed,label:n.kind==="other_fixed"&&n.label.trim()?n.label.trim():null}}function tr(n,r){let e=er(n);return n.edited===!1?e:_i(e,n.mode,n.text,r)}function nr(n,r){let e=tr(n,r);if(!e)return null;let t=Ce(e,r);return n.mode==="gross"?t.net:t.gross}function fs(n,r,e,t){if(n.mode===r)return n;let i=nr(n,e);return{...n,mode:r,text:i===null?n.text:se(i).replace(".",t)}}function gs(n){return n.text.trim()===""?"required":he(n.text).problem}function bs(n,r){let e=ee(n);return e.includes(r)?e:[...e,r]}function vs(n,r){let e=X(n);return e.includes(r)?e:[...e,r]}function ys(n){let r=n.t;return n.rows.map((e,t)=>{let i=n.idOf(t),s=n.messagesOf(t),o=nr(e,n.rate),a=c=>n.onChange(t,c);return l`<div class="component" role="group" aria-label=${r("price.component_n",{n:t+1})}>
      <div class="component-grid">
        <div class="field">
          <label for="${i}-kind">${r("field.kind")}</label>
          <select
            id="${i}-kind"
            @change=${c=>{let d=c.target.value,u=X(d);a({kind:d,basis:u.includes(e.basis)?e.basis:u[0]})}}
          >
            ${bs(n.category,e.kind).map(c=>l`<option value=${c} ?selected=${e.kind===c}>${r(`option.component_kind.${c}`)}</option>`)}
          </select>
        </div>
        <div class="field">
          <label for="${i}-basis">${r("field.basis")}</label>
          <select id="${i}-basis" @change=${c=>a({basis:c.target.value})}>
            ${vs(e.kind,e.basis).map(c=>l`<option value=${c} ?selected=${e.basis===c}>${r(`option.basis.${c}`)}</option>`)}
          </select>
        </div>
        ${e.kind==="other_fixed"?l`<div class="field">
              <label for="${i}-label">${r("field.component_label")}</label>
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
          />${r("field.taxed")}</label
        >
      </div>
      <div class="component-grid">
        <div class="field">
          <label for="${i}-mode">${r("field.entry_mode")}</label>
          <select
            id="${i}-mode"
            ?disabled=${!e.taxed}
            @change=${c=>n.onMode(t,c.target.value)}
          >
            <option value="gross" ?selected=${e.mode==="gross"}>${r("price.includes_tax")}</option>
            <option value="net" ?selected=${e.mode==="net"}>${r("price.excludes_tax")}</option>
          </select>
        </div>
        <div class="field">
          <label for="${i}-amount">${r("field.amount")} *</label>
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
            >${e.taxed?l`${e.mode==="gross"?r("price.net"):r("price.gross")}:
                ${o===null?"–":U(se(o),n.locale)}`:r("price.untaxed")}</span
          >
          <button type="button" class="small danger" @click=${()=>n.onRemove(t)}>${r("action.remove_component")}</button>
        </div>
      </div>
      ${W(`${i}-amount-msg`,s.own,s.found)}
    </div>`})}var yo=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),$o=0,rr=class extends T{constructor(){super();this.uid=`f${$o+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[I,R`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=wi(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(t=>hs(t,e,this.context.decimalSign))}}rate(e){return Ne(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:t}=ki(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),s=[];this.rows.forEach((o,a)=>{let c=o.edited===!1?null:gs(o);c&&t.push({field:`components[${a}].amount`,code:c}),s.push(tr(o,i)??er(o))}),e.components=s}return{item:e,problems:t}}changed(){let{item:e,problems:t}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:t},bubbles:!0,composed:!0}))}setValue(e,t){this.values={...this.values,[e]:t},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:t,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${It[this.kind].map(t=>t.visible&&!t.visible(this.values)?p:this.renderField(t,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,t){return{server:this.findings.get(e)??[],own:t.filter(i=>i.field===e)}}renderMessages(e,t,i){return e.length===0&&t.length===0?p:l`<ul class="messages" id=${i??p} role="alert">
      ${t.map(s=>l`<li>${this.t(`problem.${s.code}`)}</li>`)}
      ${e.map(s=>l`<li>${s.message||s.code}</li>`)}
    </ul>`}renderField(e,t){let i=this.t,{server:s,own:o}=this.messagesFor(e.name,t),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:o.map(d=>i(`problem.${d.code}`)),found:s,help:yo.has(e.name)?i(`help.${e.name}`):void 0},c=this.values[e.name];switch(e.type){case"components":return this.renderComponents(t);case"boolean":return ds({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:c===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return cs({...a,value:String(c??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=c??{number:"",unit:"months"};return Kt({...a,number:d.number??"",unit:d.unit,units:it.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}case"lead_days":{let d=c??{},u={...a,help:i("help.lead_days")},m=Re(u)?"true":"false";return l`<fieldset aria-describedby=${We(u)}>
          <legend>${u.label}</legend>
          <span class="hint" id="${u.id}-help">${u.help}</span>
          <div class="lead">
            ${_e.map(f=>{let h=this.fieldId(`lead_${f}`);return l`<div class="field">
                <label for=${h}>${i(`deadline_kind.${f}`)}</label>
                <input
                  id=${h}
                  type="number"
                  min="0"
                  max=${3650}
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${m}
                  .value=${d[f]??""}
                  @input=${g=>this.setValue(e.name,{...d,[f]:g.target.value})}
                />
              </div>`})}
          </div>
          ${W(`${u.id}-msg`,u.own,u.found)}
        </fieldset>`}default:return je({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(c??""),min:e.type==="date"?Ae:e.type==="integer"?e.min:void 0,max:e.type==="date"?De:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let t=this.t;if(e.type==="tristate")return[["",t("option.default")],["yes",t("option.yes")],["no",t("option.no")]];if(e.name==="period_id"){let s=this.context.periods??[];return[["",t("option.none")],...s.filter(o=>o.period_id).map(o=>[o.period_id,t("notice.period_option",{from:o.valid_from})])]}let i=(e.options??[]).map(s=>[String(s),t(`option.${e.name}.${s}`)]);if(e.empty){let s=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",t(s)])}return i}setRow(e,t){let i=this.rows.slice();i[e]={...i[e],...t},this.rows=i,this.changed()}switchMode(e,t){this.setRow(e,fs(this.rows[e],t,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,ms(ee(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((t,i)=>i!==e),this.changed()}rowMessages(e,t){let i=`components[${e}]`,s=this.messagesFor(`${i}.amount`,t),o=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:s.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...o,...s.server],amountInvalid:s.own.length+s.server.length>0}}renderComponents(e){let t=this.t,i=this.rate(this.values),{server:s,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${t("field.components")}</legend>
      ${i===null?l`<p class="hint">${t("price.no_tax_rate")}</p>`:l`<p class="hint">${t("price.tax_rate",{rate:U(i,this.context.locale)})}</p>`}
      ${ys({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,t,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setRow(a,c),onMode:(a,c)=>this.switchMode(a,c),onRemove:a=>this.removeComponent(a)})}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(s,o)}
    </fieldset>`}};D("household-contracts-item-form",rr);var _o=0,ir=class extends T{constructor(){super();this.inputKey="";this.answeredKey="";this.uid=`o${_o+=1}`;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=Gn("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new ge({validate:e=>(this.requested=e,this.pending=!0,Dr(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=B(e,this.t,Wi)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=Gn(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[I,R`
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
    `]}todayDate(){return this.today??ue()}change(e,t){this.form={...this.form,...e},this.touched.has(t)||(this.touched=new Set([...this.touched,t])),this.schedule()}schedule(){let{offer:e,consumption:t,problems:i}=Ut(this.form,this.category),s=JSON.stringify([e,t]);if(this.inputKey=s,i.length>0){this.comparer.cancel(),this.pending=!1;return}if(s===this.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:s,offer:e,consumption:t})}onResult(e){this.pending=!1,this.error=null;let t=Xi(e),i=this.requested?.key??"";if(this.answeredKey=i,!t.valid){this.findings=Yi(t.findings);return}this.findings=new Map,this.result=t,this.resultKey=i}setComponent(e,t){let i=this.form.components.slice();i[e]={...i[e],...t},this.change({components:i},`components[${e}].amount`)}setBonus(e,t,i){let s=this.form.bonuses.slice();s[e]={...s[e],...t},this.change({bonuses:s},`bonuses[${e}].${i}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||P(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let t={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:t,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return Ut(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}state(e,t,i){return{id:`${this.uid}-${e}`,label:t,own:i.filter(s=>s.field===e).map(s=>this.t(`problem.${s.code}`)),found:this.findings.get(e)??[]}}messages(e,t){let i=this.state(e,"",t);return W(`${i.id}-msg`,i.own,i.found)}invalid(e,t){return t.some(i=>i.field===e)||(this.findings.get(e)?.length??0)>0}input(e,t,i,s,o,a={}){let c=a.type==="date"?"date":a.decimal?"decimal":a.numeric?"integer":"text";return je({...this.state(e,t,o),required:a.required,help:a.help,type:c,numberInput:a.type==="number",value:i,min:a.min,max:a.max,maxlength:c==="text"?100:void 0,onInput:s})}durationField(e,t){let i=this.t,s=this.form[e];return Kt({...this.state(e,i(`field.${e}`),t),number:s.number,unit:s.unit,units:it.map(o=>[o,i(`unit.${o}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:o=>this.change({[e]:o},e)})}renderForm(e){let t=this.t,i=this.form,s=this.todayDate(),o=N(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <div class="grid">
        ${this.input("supplier",t("field.supplier"),i.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",t("field.tariff"),i.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",t("field.start"),i.start,d=>this.change({start:d},"start"),e,{type:"date",min:P(s,1),max:ss(s),help:a?t("offer.help.start",{date:v(a,this.locale)}):t("offer.help.start_unknown")})}
        ${o?this.input("consumption",t("offer.field.consumption",{unit:this.unit??""}),i.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:t(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):p}
      </div>
      ${this.renderComponents(e)}
      <div class="grid">
        ${this.input("minimum_term",t("offer.field.minimum_term"),i.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(fe),numeric:!0,help:t("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${t("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${rt.map(d=>l`<option value=${d} ?selected=${i.renewal===d}>${t(`option.renewal.${d}`)}</option>`)}
          </select>
          ${this.messages("renewal",e)}
        </div>
        ${this.durationField("notice_period",e)}
        ${i.renewal==="indefinite"?this.durationField("renewal_notice",e):p}
        ${i.renewal==="fixed"?this.input("renewal_months",t("field.renewal_months"),i.renewal_months,d=>this.change({renewal_months:d},"renewal_months"),e,{type:"number",min:"1",numeric:!0}):p}
        <div class="field">
          <label for="${this.uid}-gt">${t("field.guarantee_type")}</label>
          <select id="${this.uid}-gt" @change=${d=>this.change({guarantee_type:d.target.value},"guarantee_type")}>
            <option value="" ?selected=${i.guarantee_type===""}>${t("option.not_set")}</option>
            ${st.map(d=>l`<option value=${d} ?selected=${i.guarantee_type===d}>${t(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",t("offer.field.guarantee_months"),i.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(fe),numeric:!0})}
      </div>
      ${this.renderBonuses(e)}
    </form>`}renderComponents(e){let t=this.t,i=this.rateDay(),s=Ne(this.taxPeriods,i),o=ee(this.category);return l`<fieldset>
      <legend>${t("field.components")} *</legend>
      <span class="hint"
        >${s===null?t("offer.help.no_tax_rate",{date:v(i,this.locale)}):t("offer.help.tax_rate",{date:v(i,this.locale),rate:U(s,this.locale)})}</span
      >
      ${this.form.components.map((a,c)=>{let d=`components[${c}]`,u=`${this.uid}-c${c}`,m=`${d}.amount`,f=ke(a.text),h=f===null?null:a.mode==="gross"&&a.taxed?{kind:a.kind,basis:a.basis,taxed:!0,gross:f,includes_tax:!0}:{kind:a.kind,basis:a.basis,taxed:a.taxed,net:f},g=h?Ce(h,s):{net:null,gross:null},$=a.mode==="gross"?g.net:g.gross,k=this.invalid(m,e);return l`<div class="row" role="group" aria-label=${t("price.component_n",{n:c+1})}>
          <div class="field">
            <label for="${u}-kind">${t("field.kind")}</label>
            <select
              id="${u}-kind"
              @change=${x=>{let O=x.target.value,j=X(O);this.setComponent(c,{kind:O,basis:j.includes(a.basis)?a.basis:j[0]})}}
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
                <input id="${u}-label" maxlength=${100} .value=${a.label} @input=${x=>this.setComponent(c,{label:x.target.value})} />
              </div>`:p}
          <div class="field">
            <label for="${u}-mode">${t("field.entry_mode")}</label>
            <select
              id="${u}-mode"
              ?disabled=${!a.taxed}
              @change=${x=>{let O=x.target.value,j=$===null?a.text:se($).replace(".",Ie(this.locale));this.setComponent(c,{mode:O,text:j})}}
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
              aria-describedby=${k?`${this.uid}-${m}-msg`:`${u}-other`}
              .value=${a.text}
              @input=${x=>this.setComponent(c,{text:x.target.value})}
            />
            <span class="hint" id="${u}-other"
              >${a.taxed?l`${a.mode==="gross"?t("price.net"):t("price.gross")}:
                  ${$===null?"–":U(se($),this.locale)}`:t("price.untaxed")}</span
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
            <button type="button" class="small danger" @click=${()=>this.change({components:this.form.components.filter((x,O)=>O!==c)},"components")}>
              ${t("action.remove_component")}
            </button>
          </div>
          ${this.messages(d,e)} ${this.messages(`${d}.label`,e)} ${this.messages(m,e)}
        </div>`})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,Jn(o[0])]},"components")}>
          ${t("action.add_component")}
        </button>
      </div>
      ${this.messages("components",e)}
    </fieldset>`}renderBonuses(e){let t=this.t,i=this.form.bonuses;return l`<fieldset>
      <legend>${t("section.bonuses")}</legend>
      <span class="hint">${t("offer.help.bonuses")}</span>
      ${i.map((s,o)=>{let a=`bonuses[${o}]`;return l`<div class="row" role="group" aria-label=${t("offer.bonus_n",{n:o+1})}>
          ${this.input(`${a}.label`,t("field.label"),s.label,c=>this.setBonus(o,{label:c},"label"),e,{required:!0})}
          ${this.input(`${a}.amount`,t("field.amount"),s.amount,c=>this.setBonus(o,{amount:c},"amount"),e,{required:!0,decimal:!0})}
          ${this.input(`${a}.after_months`,t("offer.field.after_months"),s.after_months,c=>this.setBonus(o,{after_months:c},"after_months"),e,{type:"number",min:"0",max:String(fe),numeric:!0,required:!0})}
          <div class="field">
            <button type="button" class="small danger" @click=${()=>this.change({bonuses:i.filter((c,d)=>d!==o)},"bonuses")}>
              ${t("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(a,e)}
        </div>`})}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${i.length>=Yn}
          @click=${()=>this.change({bonuses:[...i,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${t("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </fieldset>`}status(e){let t=this.t;return this.pending?t("offer.status.computing"):Ut(this.form,this.category).problems.length>0?e.length>0?t("offer.status.findings"):t("offer.status.incomplete_form"):this.findings.size>0?t("offer.status.findings"):this.result&&this.resultKey!==this.inputKey?t("offer.status.outdated"):""}money(e){return M(e,this.result?.currency??this.currency,this.locale)}monthRef(e,t){let i=this.t;return e?e.last?i("offer.result.month_ref",{month:e.month,date:v(e.last,this.locale)}):i("offer.result.month_only",{month:e.month}):i("offer.result.none_within",{count:t})}renderResult(e){let t=this.t,i=this.locale,s=Zi(e,this.category),o=Gi(e),a=e.current,c=h=>l`<td class="num">${this.money(h)}</td>`,d=(h,g,$,k=!1)=>l`<tr>
        <th scope="row">${k?l`<strong>${t(h)}</strong>`:t(h)}</th>
        ${a?c(g):l`<td class="num">–</td>`} ${c($)}
      </tr>`,u=h=>Ji(h),m=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],f=e.currency??this.currency;return l`<div class="section ${this.resultKey!==this.inputKey?"outdated":""}">
      ${s.length?l`<ul class="marks">
            ${s.map(h=>l`<li class=${h.level}>${t(h.key,{count:h.count??0,date:h.date?v(h.date,i):"–"})}</li>`)}
          </ul>`:p}
      ${a?l`<dl class="terms">
            ${m.map(([h,g,$])=>{let k=u(g);return l`<div>
                <dt>${t(h,$)}</dt>
                <dd class="saving ${k}">${J(g,f,i)}</dd>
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
            ${t("offer.result.first_year",{first:v(e.firstYear.first,i),last:v(e.firstYear.last,i)})}
            · ${t("offer.result.term",{count:e.termMonths})}
          </caption>
          <thead>
            <tr>
              <th scope="col"><span class="visually-hidden">${t("offer.column.item")}</span></th>
              <th scope="col" class="num">
                ${t("offer.column.current")}${a?l`<br /><span class="hint">${re(a.supplier,a.tariff)}</span>`:p}
              </th>
              <th scope="col" class="num">${t("offer.column.offer")}<br /><span class="hint">${re(this.form.supplier.trim(),this.form.tariff.trim())}</span></th>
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
        ${t(Qi(e,this.category),{count:e.basis.basisDays??0,consumption:xe(e.basis.consumption,e.unit??this.unit,i)})}
      </p>
      ${this.renderSwitch(e)} ${this.renderChart(e)}
      <p class="note">${t("offer.note")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||this.resultKey!==this.inputKey} @click=${this.take}>${t("offer.action.take")}</button>
        <span class="hint">${t("offer.help.take")}</span>
      </div>
    </div>`}renderSwitch(e){let t=this.t,i=es(e),s=i.filter(a=>a.date===void 0&&a.count===void 0),o=i.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
      <h3>${t("offer.switch.title")}</h3>
      <dl class="terms">
        ${o.map(a=>l`<div>
            <dt>${t(a.key)}</dt>
            <dd>${a.count!==void 0?t("offer.switch.days",{count:a.count}):v(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${s.map(a=>l`<p style="margin:0">${t(a.key)}</p>`)}
      <p class="note">${t("offer.switch.note")}</p>
    </div>`}renderChart(e){if(!e.current||e.months.length===0)return p;let t=this.t,i=ts(e),s=e.currency??this.currency,o=d=>St(d,s,this.locale),a=i.left+i.plotWidth,c=i.top+i.plotHeight;return l`<figure class="chart">
      <figcaption><h3>${t("offer.chart.title")}</h3></figcaption>
      <svg viewBox="0 0 ${i.width} ${i.height}" aria-hidden="true" focusable="false">
        ${i.ticks.map(d=>L`<line class=${d.value===0?"axis":"grid"} x1=${i.left} x2=${a} y1=${d.y} y2=${d.y}></line>
            <text x=${i.left-6} y=${d.y+4} text-anchor="end">${o(d.value)}</text>`)}
        ${i.bonuses.map(d=>L`<line class="bonus" x1=${d.x} x2=${d.x} y1=${i.top} y2=${c}></line>`)}
        <path class="line" d=${lt(i.points)}></path>
        ${i.bonuses.map(d=>{let u=i.points[e.months.findIndex(m=>m.month===d.month)];return u?L`<circle class="bonus-dot" cx=${u.x} cy=${u.y} r="3.5"></circle>`:p})}
        ${i.labels.map(d=>L`<text x=${d.x} y=${i.height-6} text-anchor="middle">${d.month}</text>`)}
      </svg>
      <ul class="legend">
        <li>
          <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6H17" style="stroke:var(--primary-color);stroke-width:2;fill:none"></path></svg>${t("offer.chart.line")}
        </li>
        ${i.bonuses.length?l`<li>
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
              <th scope="row">${d.last?t("offer.result.month_ref",{month:d.month,date:v(d.last,this.locale)}):d.month}</th>
              <td>${this.money(d.current)}</td>
              <td>${this.money(d.offer)}</td>
              <td>${d.bonuses?this.money(d.bonuses):"–"}</td>
              <td>${J(d.cumulative,s,this.locale)}</td>
            </tr>`)}
        </tbody>
        </table>
      </div>
    </figure>`}render(){let e=this.t,t=this.problems(),i=this.status(t);return l`<section class="card section" aria-labelledby="${this.uid}-h">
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
          <span class="muted" role="status" aria-live="polite">${i}</span>
        </div>
        ${this.error?l`<p class="error-text" role="alert">${this.error}</p>`:p}
        ${this.result?this.renderResult(this.result):l`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};D("household-contracts-offer",ir);var sr=class extends T{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=r=>r,this.locale="en"}static{this.styles=[I,R`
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
    `]}render(){let r=this.timeline;if(!r||r.bars.length===0)return l`<p class="muted">${this.t("service.no_contracts")}</p>`;let e=this.t;return l`<div class="scroll" role="group" aria-label=${e("timeline.title")}>
        <div class="track">
          ${r.ticks.map(t=>l`<div class="tick" style="left:${t.left}%;top:76px;height:20px">${t.label}</div>`)}
          <div class="axis"></div>
          ${r.gaps.map(t=>l`<div
              class="gap"
              style="left:${t.left}%;width:${t.width}%"
              title=${e("timeline.gap",{first:v(t.first,this.locale),last:v(t.last,this.locale)})}
            ></div>`)}
          ${r.bars.map(t=>{let i=re(t.supplier,t.tariff),s=`${v(t.start,this.locale)} – ${t.openEnded?e("timeline.open_ended"):v(t.end,this.locale)}`;return l`<button
              class="bar ${t.outcome??""} ${t.openEnded?"open":""}"
              style="left:${t.left}%;width:${t.width}%"
              aria-pressed=${this.selected===t.index?"true":"false"}
              title="${i}, ${s}"
              aria-label="${i}, ${s}"
              @click=${()=>this.select(t.index)}
            >
              ${i}
            </button>`})}
          ${r.marks.map(t=>l`<div
              class="mark ${t.kind==="guarantee"?"guarantee":t.state==="open"?"open-deadline":""}"
              style="left:${t.left}%"
              title="${t.kind==="guarantee"?e("timeline.guarantee_end"):e(`deadline_kind.${t.kind}`)}: ${v(t.date,this.locale)}"
            ></div>`)}
          ${r.today!==null?l`<div class="today" style="left:${r.today}%" title=${e("timeline.today")}></div>`:p}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span style="--swatch: var(--primary-color)">${e("outcome.none")}</span>
        <span style="--swatch: var(--success-color)">${e("outcome.keep")}</span>
        <span style="--swatch: var(--secondary-text-color)">${e("outcome.switched")}</span>
        <span style="--swatch: var(--warning-color)">${e("outcome.cancelled")}</span>
        <span style="--swatch: var(--error-color)">${e("timeline.gap_legend")}</span>
      </div>`}select(r){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:r},bubbles:!0,composed:!0}))}};D("household-contracts-timeline",sr);var xo={byItem:new Map,general:[]},wo=3e4,ko=3e5,Eo={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},ar=class extends T{constructor(){super();this.tracker=null;this.unsubscribe=null;this.subscribing=!1;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.loadedId=null;this.loadSequence=0;this.previewSequence=0;this.candidate=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.result=null,this.draft=null,this.original=null,this.validation=null,this.validating=!1,this.selected=null,this.dialog=null,this.stale=!1,this.saving=!1,this.message=null,this.loadError=null,this.validateError=null,this.view="sections",this.balance=null,this.validator=new ge({validate:e=>(this.validating=!0,Tr(this.hass,this.serviceId,Dn(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown")}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},result:{state:!0},draft:{state:!0},original:{state:!0},validation:{state:!0},validating:{state:!0},selected:{state:!0},dialog:{state:!0},stale:{state:!0},saving:{state:!0},message:{state:!0},loadError:{state:!0},validateError:{state:!0},view:{state:!0},balance:{state:!0}}}static{this.styles=[I,R`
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
    `]}today(){return this.result?.today??ue()}get dirty(){return Tn(this.original,this.draft)}connectedCallback(){super.connectedCallback(),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.validator.cancel();let e=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,e&&Promise.resolve(e()).catch(()=>{})}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.loadedId&&(this.reset(),this.load()),e.has("hass")&&this.hass&&this.isConnected&&this.retryTimer===null&&this.subscribe(),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(e){(e.has("draft")||e.has("original"))&&this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0}))}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let e=await Ir(this.hass,t=>{t.service_id!==this.serviceId||!this.tracker||this.tracker.onMessage(t.revision)&&(this.stale=!0)});this.isConnected&&this.subscribing?(this.unsubscribe=e,this.subscribeFailures=0):Promise.resolve(e()).catch(()=>{})}catch{this.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let e=Math.min(wo*2**this.subscribeFailures,ko);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.isConnected&&this.hass&&this.subscribe()},e)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let e=this.hass?.connection;!e||e===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),e.addEventListener?.("ready",this.onReady),this.readyConnection=e)}reset(){this.validator.cancel(),this.view="sections",this.result=null,this.draft=null,this.original=null,this.validation=null,this.validating=!1,this.validateError=null,this.selected=null,this.dialog=null,this.stale=!1,this.message=null,this.balance=null,this.tracker=null,this.candidate=null}async load(){let e=this.serviceId,t=++this.loadSequence;this.loadedId=e,this.validator.cancel(),this.loadError=null,this.message=null;try{let[i,s]=await Promise.all([Rr(this.hass,e),kt(this.hass).catch(()=>null)]);if(t!==this.loadSequence)return;this.result=i,this.balance=mt(s?.services?.find(a=>a.service_id===e)?.balance),this.original=mi(i.data),this.draft=this.original,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.dialog=null,this.tracker=new Rt(i.revision);let o=this.today();(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=Fn(this.draft,o))}catch(i){if(t!==this.loadSequence)return;this.loadError=i??new Error("unknown")}}setDraft(e){this.draft=e,this.candidate=null,this.message=null,Tn(this.original,e)?this.validator.schedule(e):(this.validator.cancel(),this.validation=null,this.validating=!1)}placed(){return this.validation?Si(this.validation.findings??[]):xo}openItem(e,t=!1,i){if(!this.draft)return;let s=this.today(),o=i??Ee(this.draft,e),a=e;if(t){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=i??xi(e.kind,{day:e.kind==="contract"?s:c?.start??s});let d=e.contract!==void 0?this.draft.contracts[e.contract][Be[e.kind]]:this.draft[Be[e.kind]];a={...e,index:d.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:t})}onFormInput(e){let t=this.dialog;!this.draft||t?.type!=="item"||e.detail.problems.length>0||(this.candidate=me(this.draft,t.ref,e.detail.item).data,this.validator.schedule(this.candidate))}onFormSubmit(e){let t=this.dialog;if(!this.draft||t?.type!=="item")return;let{data:i,ref:s}=me(this.draft,t.ref,e.detail.item);this.dialog=null,s.kind==="contract"&&(this.selected=s.index),this.setDraft(i)}closeDialog(){let e=this.candidate!==null;this.dialog=null,this.candidate=null,e&&this.draft&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1))}confirmDelete(e){if(!this.draft)return;let t=fi(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=t.contracts.length?Fn(t,this.today()):null),this.setDraft(t)}followUp(e,t){if(!this.draft)return;let{data:i,ref:s}=yi(this.draft,e,t);this.selected=s.index,this.setDraft(i),this.openItem(s)}startFollowUp(e){this.draft&&(vi(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,t){if(!this.draft||e.contract===void 0)return;let{data:i,ref:s}=$i(this.draft,e.contract,e.index,t);this.setDraft(i),this.openItem(s)}onOfferTake(e){if(!this.draft)return;let t=e.detail,i=qt(this.draft,t.contractKey);i!==null&&ns(this.draft,t.contractKey)?this.dialog={type:"offer_end",contract:i,take:t}:this.takeOffer(t)}takeOffer(e,t){if(!this.draft)return;let{data:i,ref:s}=is(this.draft,e.contract,e.contractKey,t);this.view="sections",this.selected=s.index,this.setDraft(i),this.openItem(s)}async preview(){if(!this.draft)return;let e=++this.previewSequence;this.dialog={type:"preview",result:null};let t=()=>e===this.previewSequence&&this.dialog?.type==="preview";try{let i=await this.validator.now(this.draft);this.validating=!1,t()&&(this.dialog={type:"preview",result:i})}catch(i){this.validating=!1,t()&&(this.dialog={type:"preview",result:null,error:i??new Error("unknown")})}}async save(){if(!(!this.draft||!this.tracker||this.saving)){this.saving=!0,this.tracker.startSave();try{let e=await Mr(this.hass,this.serviceId,Dn(this.draft),this.tracker.revision);if(!e.saved){this.tracker.failed()&&(this.stale=!0),this.validation=e,this.dialog={type:"preview",result:e};return}this.tracker.saved(e.revision),this.dialog=null;let t=this.tracker.isStale;await this.load(),t&&(this.stale=!0),this.message=this.t("service.saved")}catch(e){sn(e)==="stale"?(this.tracker.rejectedStale(),this.stale=!0,this.dialog=null):(this.tracker.failed()&&(this.stale=!0),this.dialog={type:"preview",result:null,error:e??new Error("unknown")},this.draft&&this.validator.schedule(this.draft))}finally{this.saving=!1}}}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.dialog=null,this.draft=this.original}render(){let e=this.t;if(this.loadError)return l`<div class="page"><div class="banner error" role="alert">${B(this.loadError,e,Eo)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.placed(),i=this.draft,s=this.selected!==null?i.contracts[this.selected]:void 0;if(this.view==="offer"){let o=this.result;return l`<div class="page">
        ${this.renderHead()} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${i.category}
          .unit=${Xn(i.category,o.gas_unit)}
          .meter=${!!o.meter}
          .taxPeriods=${i.tax_periods}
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
          .timeline=${as(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${o=>this.selected=o.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?this.renderContract(s,this.selected,t):p}
      ${this.renderTaxPeriods(t)} ${this.renderConversionPeriods(t)} ${this.renderDeadlines()}
      ${this.renderDialog(t)}
    </div>`}renderHead(){let e=this.t,t=this.result,i=this.dirty,s=this.validation?.findings?.length??0,o="";this.saving?o=e("status.saving"):i&&this.validating?o=e("status.checking"):i&&s>0?o=l`<span class="error-text">${e("status.findings",{count:s})}</span>`:i?o=e("status.unsaved"):this.message&&(o=this.message);let a=t.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${a}</h1>
        <div class="actions">
          <span class="badge">${e(`category.${t.category??Co(this.draft)}`)}</span>
          ${t.link?.url?l`<a href=${t.link.url}>${e("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${o}</span>
        ${this.view==="sections"&&ji(t.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${e("offer.action.open")}</button>`:p}
        <button ?disabled=${!i||this.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${!i||this.saving||this.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,t=[];return this.stale&&t.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.validateError&&t.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${B(this.validateError,e)}</div>`),t.length?l`${t}`:p}renderFindings(){let e=this.t,t=this.dirty?this.validation?.findings??[]:[];return t.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:t.length})}</h2>
      <ul>
        ${t.map(i=>{let{ref:s}=Pt(i.path??""),o=s?this.describeRef(s):e("findings.service");return l`<li>
            <span>${o}: ${i.message||i.code}</span>
            ${s&&this.draft&&Ee(this.draft,s)?l` <button class="small" @click=${()=>this.showRef(s)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let t=this.t,i=this.draft,s=Ee(i,e),o=t(`kind.${e.kind}`);if(!s)return o;switch(e.kind){case"contract":return`${o} ${zt(s)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${o} ${t("common.from_date",{date:v(s.valid_from,this.locale)})}`;case"notice":return`${o} ${v(s.effective,this.locale)}`;case"bonus":return`${o} ${s.label}`;case"bill":return`${o} ${v(s.period_end,this.locale)}`}}rowClass(e,t,i=!1){return[Bn(t,e)?"has-findings":"",i?"inactive":""].join(" ").trim()}rowActions(e,t=p){let i=this.t,s=this.describeRef(e);return l`<td class="actions-cell">
      <div class="actions">
        <button class="small" aria-label="${i("action.edit")}: ${s}" @click=${()=>this.openItem(e)}>${i("action.edit")}</button>
        ${t}
        <button class="small danger" aria-label="${i("action.delete")}: ${s}" @click=${()=>this.dialog={type:"delete",ref:e}}>
          ${i("action.delete")}
        </button>
      </div>
    </td>`}renderContract(e,t,i){let s=this.t,o={kind:"contract",index:t},a=this.locale,c=u=>u?`${u.number} ${s(u.number===1?`unit_one.${u.unit}`:`unit.${u.unit}`)}`:"–",d=e.first_term_end?v(e.first_term_end,a):e.minimum_term?e.minimum_term===1?s("contract.month_one"):s("contract.months",{count:e.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
      <div class="section-head">
        <div>
          <h2 id="contract-h">${zt(e)}</h2>
          <span class="muted">${e.contract_key??s("contract.new_key")}</span>
          ${Bn(i,o)?l` <span class="badge error">${s("findings.badge")}</span>`:p}
          ${e.outcome?l` <span class="badge">${s(`outcome.${e.outcome}`)}</span>`:p}
        </div>
        <div class="actions">
          <button @click=${()=>this.openItem(o)}>${s("action.edit_contract")}</button>
          <button @click=${()=>this.startFollowUp(t)}>${s("action.follow_up")}</button>
          <button class="danger" @click=${()=>this.dialog={type:"delete",ref:o}}>${s("action.delete_contract")}</button>
        </div>
      </div>
      <dl class="terms">
        ${A(s("field.start"),v(e.start,a))}
        ${A(s("field.end"),e.end?v(e.end,a):s("contract.open_ended"))}
        ${A(s("field.renewal"),s(`option.renewal.${e.renewal}`))}
        ${A(s("contract.term"),d)}
        ${A(s("field.notice_period"),c(e.notice_period))}
        ${e.renewal==="indefinite"?A(s("field.renewal_notice"),c(e.renewal_notice)):p}
        ${e.renewal==="fixed"?A(s("field.renewal_months"),String(e.renewal_months??"–")):p}
        ${A(s("contract.guarantee"),e.guarantee_until?`${e.guarantee_type?s(`option.guarantee_type.${e.guarantee_type}`)+", ":""}${s("common.until_date",{date:v(e.guarantee_until,a)})}`:"–")}
        ${A(s("field.special_preset"),e.special_preset?s(`option.special_preset.${e.special_preset}`):s("option.category_default"))}
        ${e.source_ref?A(s("field.source_ref"),e.source_ref):p}
      </dl>
      ${this.renderPricePeriods(e,t,i)} ${this.renderNotices(e,t,i)}
      ${this.renderBonuses(e,t,i)} ${this.renderAdvances(e,t,i)}
      ${this.renderBilling(e,t,i)}
    </section>`}sectionHead(e,t,i,s){return l`<div class="section-head">
      <h3 id=${e}>${t}</h3>
      ${i?l`<button class="small" @click=${i}>${s??this.t("action.add")}</button>`:p}
    </div>`}renderPricePeriods(e,t,i){let s=this.t,o=this.draft?.tax_periods??[];return l`<div class="section" role="region" aria-labelledby="pp-h">
      ${this.sectionHead("pp-h",s("section.price_periods"),()=>this.openItem({kind:"price_period",contract:t,index:-1},!0),s("action.add_price_period"))}
      ${e.price_periods.length===0?l`<p class="muted">${s("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr>
              <th>${s("field.valid_from")}</th><th>${s("field.valid_to")}</th><th>${s("field.components")}</th><th><span class="visually-hidden">${s("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${Ye(e.price_periods,a=>a.valid_from).map(a=>{let c=e.price_periods[a],d={kind:"price_period",contract:t,index:a},u=gi(e,c.valid_from),m=Ne(o,c.valid_from);return l`<tr class=${this.rowClass(d,i,u)}>
                  <td>${v(c.valid_from,this.locale)} ${u?l`<span class="badge">${s("common.inactive")}</span>`:p}</td>
                  <td>${c.valid_to?v(c.valid_to,this.locale):"–"}</td>
                  <td><ul class="components">
                    ${c.components.map(f=>{let h=Ce(f,m),g=f.kind==="other_fixed"&&f.label?f.label:s(`option.component_kind.${f.kind}`);return l`<li>${g}, ${s(`option.basis.${f.basis}`)}:
                        ${s("price.gross")} ${h.gross===null?"–":U(h.gross,this.locale)} /
                        ${s("price.net")} ${h.net===null?"–":U(se(h.net),this.locale)}
                        ${f.taxed===!1?l`<span class="badge">${s("price.untaxed")}</span>`:p}</li>`})}
                  </ul></td>
                  ${this.rowActions(d,l`<button class="small" aria-label="${s("action.copy")}: ${this.describeRef(d)}" @click=${()=>this.dialog={type:"copy_period",ref:d}}>${s("action.copy")}</button>`)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderNotices(e,t,i){let s=this.t;return l`<div class="section" role="region" aria-labelledby="no-h">
      ${this.sectionHead("no-h",s("section.notices"),()=>this.openItem({kind:"notice",contract:t,index:-1},!0),s("action.add_notice"))}
      ${e.notices.length===0?l`<p class="muted">${s("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${s("field.received")}</th><th>${s("field.effective")}</th><th>${s("field.kind")}</th><th>${s("field.special_cancellation")}</th><th><span class="visually-hidden">${s("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Ye(e.notices,o=>o.effective).map(o=>{let a=e.notices[o],c={kind:"notice",contract:t,index:o},d=a.special_cancellation===!0?s("option.yes"):a.special_cancellation===!1?s("option.no"):s("option.default");return l`<tr class=${this.rowClass(c,i)}>
                  <td>${v(a.received,this.locale)}</td>
                  <td>${v(a.effective,this.locale)}</td>
                  <td>${s(`option.kind.${a.kind}`)}</td>
                  <td>${d}</td>
                  ${this.rowActions(c)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBonuses(e,t,i){let s=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="bo-h">
      ${this.sectionHead("bo-h",s("section.bonuses"),()=>this.openItem({kind:"bonus",contract:t,index:-1},!0),s("action.add_bonus"))}
      ${e.bonuses.length===0?l`<p class="muted">${s("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${s("field.label")}</th><th class="num">${s("field.amount")}</th><th>${s("field.expected")}</th><th>${s("field.received")}</th><th><span class="visually-hidden">${s("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Ye(e.bonuses,a=>a.expected).map(a=>{let c=e.bonuses[a],d={kind:"bonus",contract:t,index:a};return l`<tr class=${this.rowClass(d,i)}>
                  <td>${c.label}</td>
                  <td class="num">${M(c.amount,o,this.locale,6)}</td>
                  <td>${v(c.expected,this.locale)}</td>
                  <td>${c.received?v(c.received,this.locale):l`<span class="badge warning">${s("bonus.pending")}</span>`}</td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderAdvances(e,t,i){let s=this.t,o=this.currency();return l`<div class="section" role="region" aria-labelledby="ad-h">
      ${this.sectionHead("ad-h",s("section.advances"),()=>this.openItem({kind:"advance",contract:t,index:-1},!0),s("action.add_advance"))}
      ${e.advances.length===0?l`<p class="muted">${s("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${s("field.first_instalment")}</th><th class="num">${s("field.amount")}</th><th>${s("field.interval_months")}</th><th><span class="visually-hidden">${s("common.state")}</span></th><th><span class="visually-hidden">${s("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Ye(e.advances,a=>a.valid_from).map(a=>{let c=e.advances[a],d={kind:"advance",contract:t,index:a},u=bi(e,c);return l`<tr class=${this.rowClass(d,i,u)}>
                  <td>${v(c.valid_from,this.locale)}</td>
                  <td class="num">${M(c.amount,o,this.locale,6)}</td>
                  <td>${s(`option.interval_months.${c.interval_months??1}`)}</td>
                  <td>
                    ${c.in_arrears?l`<span class="badge">${s("advance.in_arrears")}</span>`:p}
                    ${u?l`<span class="badge">${s("common.inactive")}</span>`:p}
                  </td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBilling(e,t,i){let s=this.t,o=this.draft?Un(this.draft,this.today())===t:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
      ${this.sectionHead("bi-h",s("section.billing"))}
      <dl class="terms">
        ${A(s("field.billing_first_end"),e.billing_first_end?v(e.billing_first_end,this.locale):s("billing.from_start"))}
        ${A(s("field.billing_months"),String(e.billing_months??12))}
        ${A(s("billing.last_day"),V(e)?v(V(e),this.locale):s("contract.open_ended"))}
      </dl>
      <div><button class="small" @click=${()=>this.openItem({kind:"contract",index:t})}>${s("action.edit_billing")}</button></div>
      ${o&&this.balance?this.renderBalance(this.balance):p}
      ${this.renderBills(e,t,i)}
    </div>`}renderBalance(e){let t=this.t,i=this.locale,s=this.currency(),o=this.draft?.category??"other",a=Ve(Vn(e.balance),o);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
      <div class="section-head">
        <h4 id="bal-h">${t("billing.balance.title")}</h4>
        ${e.warning?l`<span class="badge warning">${t(`billing.warning.${e.warning}`)}</span>`:p}
      </div>
      <dl class="terms">
        ${A(t("billing.balance.expected"),`${J(e.balance,s,i)}${a?` (${t(`billing.direction.${a}`)})`:""}`)}
        ${A(t("billing.balance.range"),e.low!==null&&e.high!==null?t("billing.balance.between",{low:J(e.low,s,i),high:J(e.high,s,i)}):t("billing.balance.no_range"))}
        ${A(t("billing.balance.period"),`${v(e.periodStart,i)} – ${v(e.periodEnd,i)}`)}
        ${A(t("billing.balance.advances"),M(e.advances,s,i))}
        ${A(t("billing.balance.threshold"),e.threshold===null?t("billing.balance.warning_off"):M(e.threshold,s,i))}
        ${A(t("billing.balance.drift"),e.drift===null?t("billing.balance.no_drift"):Fe(e.drift,i)||"0 %")}
        ${A(t("billing.balance.projection"),`${t(`billing.projection.${e.projection??"unavailable"}`)}${e.assumedPrices?`, ${t("billing.projection.assumed_prices")}`:""}`)}
      </dl>
      <p class="muted" style="margin:0;font-size:13px">${t("billing.balance.note")}</p>
    </div>`}renderBills(e,t,i){let s=this.t,o=this.draft,a=e.bills??[];if(!Ti(e)&&a.length===0)return p;let c=Di(o,t,this.result?.billing_periods??[],this.result?.deadlines??[]),d=this.locale,u=this.currency(),m=(h="")=>this.openItem({kind:"bill",contract:t,index:-1},!0,{period_end:h,total:""}),f=h=>{let g=a[h],$=Ve(Vn(g.balance),o.category);return l`<td class="num">${M(g.total,u,d,6)}</td>
        <td class="num">${g.balance===null||g.balance===void 0||g.balance===""?"–":l`${M(String(g.balance).replace(/^-/,""),u,d,6)}${$?l`<br /><span class="muted">${s(`billing.direction.${$}`)}</span>`:p}`}</td>
        ${this.billActions(t,h)}`};return l`<div class="subsection" role="group" aria-labelledby="bills-h">
      <div class="section-head">
        <h4 id="bills-h">${s("billing.bills.title")}</h4>
        <button class="small" @click=${()=>m()}>${s("billing.action.record")}</button>
      </div>
      ${c.periods.length===0&&c.unmatched.length===0?l`<p class="muted" style="margin:0">${s("billing.bills.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr>
              <th>${s("billing.bills.period")}</th><th>${s("billing.bills.check")}</th>
              <th class="num">${s("billing.bills.total")}</th><th class="num">${s("billing.bills.balance")}</th>
              <th><span class="visually-hidden">${s("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${c.periods.map(h=>{let g=h.bill===null?null:{kind:"bill",contract:t,index:h.bill};return l`<tr class=${g?this.rowClass(g,i):""}>
                  <td>${v(h.start,d)} – ${v(h.end,d)}</td>
                  <td>${h.check?s(`deadline_state.${h.check}`):"–"}</td>
                  ${h.bill===null?l`<td colspan="2" class="muted">${s("billing.bills.no_bill")}</td>
                        <td class="actions-cell"><div class="actions">
                          <button class="small" aria-label="${s("billing.action.record")}: ${v(h.end,d)}" @click=${()=>m(h.end)}>${s("billing.action.record")}</button>
                        </div></td>`:f(h.bill)}
                </tr>`})}
              ${c.unmatched.map(h=>l`<tr class=${this.rowClass({kind:"bill",contract:t,index:h},i)}>
                <td>${s("billing.bills.ending",{date:v(a[h].period_end,d)})} <span class="badge warning">${s("billing.bills.unmatched")}</span></td>
                <td>–</td>
                ${f(h)}
              </tr>`)}
            </tbody></table></div>`}
      ${c.unmatched.length?l`<p class="muted" style="margin:0;font-size:13px">${s("billing.bills.unmatched_hint")}</p>`:p}
    </div>`}billActions(e,t){let i=this.t,s=this.draft,o=s.contracts[e],a=(o.bills??[])[t],c={kind:"bill",contract:e,index:t},d=this.describeRef(c),u=zn(s,e,a),m=l`<button
      class="small"
      ?disabled=${!o.contract_id}
      title=${o.contract_id?p:i("billing.status.contract_unsaved")}
      aria-label="${i("billing.action.compare")}: ${d}"
      @click=${()=>this.compare(e,t)}
    >${i("billing.action.compare")}</button>`,f=u.state==="none"?p:l`<button
              class="small"
              ?disabled=${u.state!=="ready"}
              title=${u.state==="no_contract"?i("billing.take.no_contract"):p}
              aria-label="${i("billing.action.take")}: ${d}"
              @click=${()=>this.takeNewAdvance(e,t)}
            >${i("billing.action.take")}</button>
            ${u.state==="taken"?l`<span class="badge success">${i("billing.take.taken")}</span>`:p}
            ${u.state==="no_contract"?l`<span class="badge">${i("billing.take.no_contract_short")}</span>`:p}`;return this.rowActions(c,l`${m}${f}`)}takeNewAdvance(e,t){if(!this.draft)return;let i=(this.draft.contracts[e].bills??[])[t];if(!i)return;let s=zn(this.draft,e,i);if(s.state!=="ready"||s.contract===null||!s.advance)return;let{data:o,ref:a}=me(this.draft,{kind:"advance",contract:s.contract,index:-1},s.advance);this.selected=s.contract,this.setDraft(o),this.openItem(a)}async compare(e,t){if(!this.draft)return;let i=this.draft.contracts[e],s=(i.bills??[])[t];if(!i.contract_id||!s)return;this.dialog={type:"compare",contract:e,index:t,result:null};let o=()=>this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===t;try{let a=Bt(await Et(this.hass,this.serviceId,i.contract_id,Kn(s)));if(!o())return;this.dialog=a.valid?{type:"compare",contract:e,index:t,result:a}:{type:"compare",contract:e,index:t,result:null,findings:a.findings}}catch(a){if(!o())return;this.dialog={type:"compare",contract:e,index:t,result:null,error:a??new Error("unknown")}}}renderTaxPeriods(e){let t=this.t,i=this.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
      ${this.sectionHead("tax-h",t("section.tax_periods"),()=>this.openItem({kind:"tax_period",index:-1},!0),t("action.add_tax_period"))}
      ${i.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Ye(i,s=>s.valid_from).map(s=>{let o=i[s],a={kind:"tax_period",index:s};return l`<tr class=${this.rowClass(a,e)}>
                  <td>${v(o.valid_from,this.locale)}</td>
                  <td class="num">${U(o.rate,this.locale)} %</td>
                  ${this.rowActions(a)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderConversionPeriods(e){let t=this.t,i=this.draft,s=i.conversion_periods??[],o=this.result?.gas_unit??i.gas_unit;return i.category!=="gas"||o!=="m³"&&s.length===0?p:l`<section class="card section" aria-labelledby="conv-h">
      ${this.sectionHead("conv-h",t("section.conversion_periods"),()=>this.openItem({kind:"conversion_period",index:-1},!0),t("action.add_conversion_period"))}
      ${s.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${Ye(s,a=>a.valid_from).map(a=>{let c=s[a],d={kind:"conversion_period",index:a};return l`<tr class=${this.rowClass(d,e)}>
                  <td>${v(c.valid_from,this.locale)}</td>
                  <td class="num">${U(c.calorific_value,this.locale)}</td>
                  <td class="num">${U(c.z_number,this.locale)}</td>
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
              ${t.map(i=>l`<tr class=${i.state&&i.state!=="open"?"inactive":""}>
                <td>${v(i.date,this.locale)} ${i.overdue&&or(i)==="open"?l`<span class="badge error">${e("deadline.overdue")}</span>`:p}</td>
                <td>${e(`deadline_kind.${i.kind}`)}${$s(i)?l` <span class="badge warning">${e(`billing.warning.${$s(i)}`)}</span>`:p}</td>
                <td>${i.contract_key??"–"}</td>
                <td>${i.remind_on?v(i.remind_on,this.locale):"–"}</td>
                <td>${e(`deadline_state.${or(i)}`)}${i.decision?l`, ${e(`outcome.${i.decision}`)}`:p}</td>
                <td class="actions-cell">${this.recordFromCheck(i)}</td>
              </tr>`)}
            </tbody></table></div>`}
    </section>`}recordFromCheck(e){if(e.kind!=="bill_check"||or(e)!=="open"||!this.draft)return p;let t=Ii(this.draft,e),i=Ai(e);if(t===null||!i||(this.draft.contracts[t].bills??[]).some(o=>o.period_end===i))return p;let s=this.t;return l`<button
      class="small"
      aria-label="${s("billing.action.record")}: ${v(i,this.locale)}"
      @click=${()=>{this.selected=t,this.openItem({kind:"bill",contract:t,index:-1},!0,{period_end:i,total:""})}}
    >${s("billing.action.record")}</button>`}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e){let t=this.draft,i=Ie(this.locale);return{category:t.category,taxPeriods:t.tax_periods,periods:e.contract!==void 0?t.contracts[e.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i}}renderDialog(e){let t=this.dialog,i=this.t;if(!t||!this.draft)return p;switch(t.type){case"item":{let s=Ri(e.byItem.get(ht(t.ref))??[]),o=i(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return t.ref.kind==="bill"?this.renderBillForm(t.ref,t.item,o,s):l`<household-contracts-dialog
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
            .t=${i}
            .submitLabel=${i("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted" style="margin:8px 0 0;font-size:12px">${i("dialog.draft_hint")}</p>
        </household-contracts-dialog>`}case"delete":{let s=hi(this.draft,t.ref),o=Object.entries(s).filter(([,a])=>(a??0)>0).map(([a,c])=>i(`delete.with.${a}`,{count:c??0}));return l`<household-contracts-dialog open .heading=${i("delete.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${i("delete.question",{item:this.describeRef(t.ref)})}</p>
          ${o.length?l`<p>${i("delete.with_it")}</p><ul>${o.map(a=>l`<li>${a}</li>`)}</ul>`:p}
          <p class="muted">${i("dialog.draft_hint")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${i("action.cancel")}</button>
            <button class="primary" @click=${()=>this.confirmDelete(t.ref)}>${i("action.delete")}</button>
          </div>
        </household-contracts-dialog>`}case"follow_up":return this.renderDateDialog(i("follow_up.title"),i("follow_up.question",{contract:zt(this.draft.contracts[t.contract])}),i("follow_up.end"),this.draft.contracts[t.contract].start,s=>{this.dialog=null,this.followUp(t.contract,s)});case"copy_period":{let s=Ee(this.draft,t.ref);return this.renderDateDialog(i("copy.title"),i("copy.question",{date:v(s?.valid_from,this.locale)}),i("field.valid_from"),s?.valid_from??"",o=>{this.dialog=null,this.copyPeriod(t.ref,o)})}case"offer_end":return this.renderDateDialog(i("offer.end.title"),i("offer.end.question",{contract:zt(this.draft.contracts[t.contract])}),i("follow_up.end"),this.draft.contracts[t.contract].start,s=>{this.dialog=null,this.takeOffer(t.take,s)},rs(t.take.start));case"compare":return this.renderCompare(t);case"preview":return this.renderPreview(t.result,t.error);case"discard":return l`<household-contracts-dialog open .heading=${i("discard.title")} @hc-dialog-cancel=${this.closeDialog}>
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
        </household-contracts-dialog>`}}renderBillForm(e,t,i,s){let o=this.t,a=this.draft,c=this.result,d=a.contracts[e.contract??-1];return l`<household-contracts-dialog open wide .heading=${i} @hc-dialog-cancel=${this.closeDialog}>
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
        .unit=${Xn(a.category,c.gas_unit)}
        .today=${this.today()}
        .submitLabel=${o("action.apply")}
        @hc-form-input=${this.onFormInput}
        @hc-form-submit=${this.onFormSubmit}
        @hc-form-cancel=${this.closeDialog}
      ></household-contracts-bill-form>
      <p class="muted" style="margin:8px 0 0;font-size:12px">${o("dialog.draft_hint")}</p>
    </household-contracts-dialog>`}renderCompare(e){let t=this.t,i=this.draft,s={kind:"bill",contract:e.contract,index:e.index},o=()=>e.error?l`<p class="error-text" role="alert">${B(e.error,t,Lt)}</p>`:e.findings?l`<p class="error-text" role="alert">${t("billing.compare.invalid")}</p>
          <ul>${e.findings.map(a=>l`<li>${a.message||a.code}</li>`)}</ul>`:e.result?l`<household-contracts-bill-comparison
        .view=${e.result}
        .category=${i.category}
        .t=${t}
        .locale=${this.locale}
        .currency=${this.currency()}
      ></household-contracts-bill-comparison>`:l`<p class="muted" role="status">${t("billing.status.comparing")}</p>`;return l`<household-contracts-dialog open wide .heading=${t("billing.compare.heading",{bill:this.describeRef(s)})} @hc-dialog-cancel=${this.closeDialog}>
      ${o()}
      <div class="buttons">
        <button class="primary" @click=${this.closeDialog}>${t("billing.action.close")}</button>
      </div>
    </household-contracts-dialog>`}renderDateDialog(e,t,i,s,o,a=""){let c=this.t,d=u=>{u.preventDefault();let m=u.target.querySelector("input");if(!m.value){m.setAttribute("aria-invalid","true"),m.focus();return}o(m.value)};return l`<household-contracts-dialog open .heading=${e} @hc-dialog-cancel=${this.closeDialog}>
      <form @submit=${d} novalidate>
        <p>${t}</p>
        <div class="field">
          <label for="date-input">${i} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${s||Ae} max=${De} .value=${a} />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${c("action.cancel")}</button>
          <button type="submit" class="primary">${c("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`}renderPreview(e,t){let i=this.t,s=this.locale,o=()=>{if(t)return l`<p class="error-text" role="alert">${B(t,i)}</p>`;if(!e)return l`<p class="muted" role="status">${i("status.checking")}</p>`;let c=e.findings??[],d=e.changes??[],u=e.deadlines??{},m=e.gaps??[],f=(h,g)=>g&&g.length?l`<h3>${h}</h3><ul>${g.map($=>l`<li>${v($.date,s)}: ${$.title??i(`deadline_kind.${$.kind}`)}</li>`)}</ul>`:p;return l`
        ${c.length?l`<p class="error-text" role="alert">${i("preview.invalid",{count:c.length})}</p>
              <ul>${c.map(h=>l`<li>${h.message||h.code}</li>`)}</ul>`:p}
        <h3>${i("preview.changes")}</h3>
        ${d.length?l`<ul>${d.map(h=>l`<li>${i(`change.${h.change}`)}: ${i(`kind.${h.type}`)}
                ${h.type==="contract"?h.id:h.contract_key?`(${h.contract_key})`:h.type==="tax_period"||h.type==="conversion_period"?v(h.id,s):""}</li>`)}</ul>`:l`<p class="muted">${i("preview.no_changes")}</p>`}
        ${f(i("preview.deadlines_added"),u.added)}
        ${f(i("preview.deadlines_changed"),u.changed)}
        ${f(i("preview.deadlines_removed"),u.removed)}
        ${m.length?l`<h3>${i("preview.gaps")}</h3><ul>${m.map(h=>l`<li>${i(`gap.${h.kind}`)}: ${v(h.first,s)} – ${h.last?v(h.last,s):i("contract.open_ended")}</li>`)}</ul>`:p}
      `},a=!!e?.valid&&!t;return l`<household-contracts-dialog open wide .heading=${i("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${o()}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.saving}>${i("action.back")}</button>
        <button class="primary" ?disabled=${!a||this.saving||this.stale} @click=${this.save}>
          ${this.saving?i("status.saving"):i("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function zt(n){return re(n.supplier,n.tariff)}function Co(n){return n?.category??"other"}function $s(n){let r=n.balance_direction;return n.kind==="advance_check"&&(r==="shortfall"||r==="surplus")?r:null}function or(n){return n.state?n.state:n.completed?"completed":"open"}function A(n,r){return l`<div><dt>${n}</dt><dd>${r}</dd></div>`}function Ye(n,r){return n.map((e,t)=>({key:r(e)??"",index:t})).sort((e,t)=>e.key<t.key?-1:e.key>t.key?1:e.index-t.index).map(e=>e.index)}D("household-contracts-service",ar);var vt=["contracts","costs"],So="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Ro="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function _s(n){let r=(n??"").split("/").filter(Boolean)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return null}}var cr=class extends T{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[I,R`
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
    `]}get t(){return on(this.localize)}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let t=this.hass.language??mn(this.hass);an(this.loadedLanguage,t)&&(this.loadedLanguage=t,this.loadTranslations(t))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let t=await this.hass.loadBackendTranslation?.("config_panel",Q);if(this.loadedLanguage!==e)return;this.localize=t??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=_s(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(Ur(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),lr(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let t=this.pathOf(this.serviceId);if(e!==t&&this.dirty){this.pendingPath=e;return}lr(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=_s(e.slice(this.basePath().length))),lr(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!t)return;let i=t.getAttribute("href");if(!Nr(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:t.target}))return;e.preventDefault(),e.stopPropagation();let s=new URL(i,window.location.origin);this.pendingPath=s.pathname+s.search+s.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let t=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!t)return;e.preventDefault();let i=(vt.indexOf(this.tab)+t+vt.length)%vt.length;this.tab=vt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let t=this.t;return l`<div role="tablist" aria-label=${t("panel.title")} @keydown=${this.onTabKey}>
        ${vt.map(i=>l`<button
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
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,t=mn(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} title=${e("panel.menu")} @click=${this.toggleMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${So}></path></svg>
            </button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${Ro}></path></svg>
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
    `}};function lr(n,r=!1){r?window.history.replaceState(window.history.state,"",n):window.history.pushState(null,"",n),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:r}}))}D("household-contracts-panel",cr);export{cr as HouseholdContractsPanel,vt as TABS,lr as navigate,_s as serviceOf};
