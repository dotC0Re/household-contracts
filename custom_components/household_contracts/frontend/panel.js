/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var Nt=globalThis,Ut=Nt.ShadowRoot&&(Nt.ShadyCSS===void 0||Nt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,En=Symbol(),Br=new WeakMap,pt=class{constructor(r,e,n){if(this._$cssResult$=!0,n!==En)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if(Ut&&r===void 0){let n=e!==void 0&&e.length===1;n&&(r=Br.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),n&&Br.set(e,r))}return r}toString(){return this.cssText}},qt=t=>new pt(typeof t=="string"?t:t+"",void 0,En),k=(t,...r)=>{let e=t.length===1?t[0]:r.reduce((n,i,o)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new pt(e,t,En)},Nr=(t,r)=>{if(Ut)t.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let n=document.createElement("style"),i=Nt.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,t.appendChild(n)}},Tn=Ut?t=>t:t=>t instanceof CSSStyleSheet?(r=>{let e="";for(let n of r.cssRules)e+=n.cssText;return qt(e)})(t):t;var{is:Cs,defineProperty:Ss,getOwnPropertyDescriptor:Rs,getOwnPropertyNames:Es,getOwnPropertySymbols:Ts,getPrototypeOf:Ms}=Object,Ht=globalThis,Ur=Ht.trustedTypes,Ds=Ur?Ur.emptyScript:"",Is=Ht.reactiveElementPolyfillSupport,mt=(t,r)=>t,Mn={toAttribute(t,r){switch(r){case Boolean:t=t?Ds:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,r){let e=t;switch(r){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},Hr=(t,r)=>!Cs(t,r),qr={attribute:!0,type:String,converter:Mn,reflect:!1,useDefault:!1,hasChanged:Hr};Symbol.metadata??=Symbol("metadata"),Ht.litPropertyMetadata??=new WeakMap;var ue=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=qr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(r,n,e);i!==void 0&&Ss(this.prototype,r,i)}}static getPropertyDescriptor(r,e,n){let{get:i,set:o}=Rs(this.prototype,r)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);o?.call(this,s),this.requestUpdate(r,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??qr}static _$Ei(){if(this.hasOwnProperty(mt("elementProperties")))return;let r=Ms(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(mt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(mt("properties"))){let e=this.properties,n=[...Es(e),...Ts(e)];for(let i of n)this.createProperty(i,e[i])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let n=new Set(r.flat(1/0).reverse());for(let i of n)e.unshift(Tn(i))}else r!==void 0&&e.push(Tn(r));return e}static _$Eu(r,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(r.set(n,this[n]),delete this[n]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Nr(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,n){this._$AK(r,n)}_$ET(r,e){let n=this.constructor.elementProperties.get(r),i=this.constructor._$Eu(r,n);if(i!==void 0&&n.reflect===!0){let o=(n.converter?.toAttribute!==void 0?n.converter:Mn).toAttribute(e,n.type);this._$Em=r,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(r,e){let n=this.constructor,i=n._$Eh.get(r);if(i!==void 0&&this._$Em!==i){let o=n.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:Mn;this._$Em=i;let a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(r,e,n,i=!1,o){if(r!==void 0){let s=this.constructor;if(i===!1&&(o=this[r]),n??=s.getPropertyOptions(r),!((n.hasChanged??Hr)(o,e)||n.useDefault&&n.reflect&&o===this._$Ej?.get(r)&&!this.hasAttribute(s._$Eu(r,n))))return;this.C(r,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:n,reflect:i,wrapped:o},s){n&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,s??e??this[r]),o!==!0||s!==void 0)||(this._$AL.has(r)||(this.hasUpdated||n||(e=void 0),this._$AL.set(r,e)),i===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,o]of n){let{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw r=!1,this._$EM(),n}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};ue.elementStyles=[],ue.shadowRootOptions={mode:"open"},ue[mt("elementProperties")]=new Map,ue[mt("finalized")]=new Map,Is?.({ReactiveElement:ue}),(Ht.reactiveElementVersions??=[]).push("2.1.2");var Ln=globalThis,Wr=t=>t,Wt=Ln.trustedTypes,zr=Wt?Wt.createPolicy("lit-html",{createHTML:t=>t}):void 0,Xr="$lit$",_e=`lit$${Math.random().toFixed(9).slice(2)}$`,Jr="?"+_e,As=`<${Jr}>`,Le=document,ft=()=>Le.createComment(""),gt=t=>t===null||typeof t!="object"&&typeof t!="function",Bn=Array.isArray,Fs=t=>Bn(t)||typeof t?.[Symbol.iterator]=="function",Dn=`[ 	
\f\r]`,ht=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Vr=/-->/g,Kr=/>/g,Pe=RegExp(`>|${Dn}(?:([^\\s"'>=/]+)(${Dn}*=${Dn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),jr=/'/g,Gr=/"/g,Qr=/^(?:script|style|textarea|title)$/i,Nn=t=>(r,...e)=>({_$litType$:t,strings:r,values:e}),c=Nn(1),N=Nn(2),cl=Nn(3),Be=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Yr=new WeakMap,Oe=Le.createTreeWalker(Le,129);function Zr(t,r){if(!Bn(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return zr!==void 0?zr.createHTML(r):r}var Ps=(t,r)=>{let e=t.length-1,n=[],i,o=r===2?"<svg>":r===3?"<math>":"",s=ht;for(let a=0;a<e;a++){let l=t[a],d,u,p=-1,h=0;for(;h<l.length&&(s.lastIndex=h,u=s.exec(l),u!==null);)h=s.lastIndex,s===ht?u[1]==="!--"?s=Vr:u[1]!==void 0?s=Kr:u[2]!==void 0?(Qr.test(u[2])&&(i=RegExp("</"+u[2],"g")),s=Pe):u[3]!==void 0&&(s=Pe):s===Pe?u[0]===">"?(s=i??ht,p=-1):u[1]===void 0?p=-2:(p=s.lastIndex-u[2].length,d=u[1],s=u[3]===void 0?Pe:u[3]==='"'?Gr:jr):s===Gr||s===jr?s=Pe:s===Vr||s===Kr?s=ht:(s=Pe,i=void 0);let f=s===Pe&&t[a+1].startsWith("/>")?" ":"";o+=s===ht?l+As:p>=0?(n.push(d),l.slice(0,p)+Xr+l.slice(p)+_e+f):l+_e+(p===-2?a:f)}return[Zr(t,o+(t[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),n]},bt=class t{constructor({strings:r,_$litType$:e},n){let i;this.parts=[];let o=0,s=0,a=r.length-1,l=this.parts,[d,u]=Ps(r,e);if(this.el=t.createElement(d,n),Oe.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=Oe.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(Xr)){let h=u[s++],f=i.getAttribute(p).split(_e),g=/([.?@])?(.*)/.exec(h);l.push({type:1,index:o,name:g[2],strings:f,ctor:g[1]==="."?An:g[1]==="?"?Fn:g[1]==="@"?Pn:Ye}),i.removeAttribute(p)}else p.startsWith(_e)&&(l.push({type:6,index:o}),i.removeAttribute(p));if(Qr.test(i.tagName)){let p=i.textContent.split(_e),h=p.length-1;if(h>0){i.textContent=Wt?Wt.emptyScript:"";for(let f=0;f<h;f++)i.append(p[f],ft()),Oe.nextNode(),l.push({type:2,index:++o});i.append(p[h],ft())}}}else if(i.nodeType===8)if(i.data===Jr)l.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(_e,p+1))!==-1;)l.push({type:7,index:o}),p+=_e.length-1}o++}}static createElement(r,e){let n=Le.createElement("template");return n.innerHTML=r,n}};function Ge(t,r,e=t,n){if(r===Be)return r;let i=n!==void 0?e._$Co?.[n]:e._$Cl,o=gt(r)?void 0:r._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(t),i._$AT(t,e,n)),n!==void 0?(e._$Co??=[])[n]=i:e._$Cl=i),i!==void 0&&(r=Ge(t,i._$AS(t,r.values),i,n)),r}var In=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:n}=this._$AD,i=(r?.creationScope??Le).importNode(e,!0);Oe.currentNode=i;let o=Oe.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let d;l.type===2?d=new vt(o,o.nextSibling,this,r):l.type===1?d=new l.ctor(o,l.name,l.strings,this,r):l.type===6&&(d=new On(o,this,r)),this._$AV.push(d),l=n[++a]}s!==l?.index&&(o=Oe.nextNode(),s++)}return Oe.currentNode=Le,i}p(r){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(r,n,e),e+=n.strings.length-2):n._$AI(r[e])),e++}},vt=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,n,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=Ge(this,r,e),gt(r)?r===m||r==null||r===""?(this._$AH!==m&&this._$AR(),this._$AH=m):r!==this._$AH&&r!==Be&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):Fs(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==m&&gt(this._$AH)?this._$AA.nextSibling.data=r:this.T(Le.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:n}=r,i=typeof n=="number"?this._$AC(r):(n.el===void 0&&(n.el=bt.createElement(Zr(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new In(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(r){let e=Yr.get(r.strings);return e===void 0&&Yr.set(r.strings,e=new bt(r)),e}k(r){Bn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let o of r)i===e.length?e.push(n=new t(this.O(ft()),this.O(ft()),this,this.options)):n=e[i],n._$AI(o),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let n=Wr(r).nextSibling;Wr(r).remove(),r=n}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},Ye=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,n,i,o){this.type=1,this._$AH=m,this._$AN=void 0,this.element=r,this.name=e,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=m}_$AI(r,e=this,n,i){let o=this.strings,s=!1;if(o===void 0)r=Ge(this,r,e,0),s=!gt(r)||r!==this._$AH&&r!==Be,s&&(this._$AH=r);else{let a=r,l,d;for(r=o[0],l=0;l<o.length-1;l++)d=Ge(this,a[n+l],e,l),d===Be&&(d=this._$AH[l]),s||=!gt(d)||d!==this._$AH[l],d===m?r=m:r!==m&&(r+=(d??"")+o[l+1]),this._$AH[l]=d}s&&!i&&this.j(r)}j(r){r===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},An=class extends Ye{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===m?void 0:r}},Fn=class extends Ye{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==m)}},Pn=class extends Ye{constructor(r,e,n,i,o){super(r,e,n,i,o),this.type=5}_$AI(r,e=this){if((r=Ge(this,r,e,0)??m)===Be)return;let n=this._$AH,i=r===m&&n!==m||r.capture!==n.capture||r.once!==n.once||r.passive!==n.passive,o=r!==m&&(n===m||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},On=class{constructor(r,e,n){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(r){Ge(this,r)}};var Os=Ln.litHtmlPolyfillSupport;Os?.(bt,vt),(Ln.litHtmlVersions??=[]).push("3.3.3");var ei=(t,r,e)=>{let n=e?.renderBefore??r,i=n._$litPart$;if(i===void 0){let o=e?.renderBefore??null;n._$litPart$=i=new vt(r.insertBefore(ft(),o),o,void 0,e??{})}return i._$AI(t),i};var Un=globalThis,E=class extends ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=ei(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Be}};E._$litElement$=!0,E.finalized=!0,Un.litElementHydrateSupport?.({LitElement:E});var Ls=Un.litElementPolyfillSupport;Ls?.({LitElement:E});(Un.litElementVersions??=[]).push("4.2.2");function ti(t){let r=t();return{callWS:e=>t().callWS(e),connection:r.connection,language:r.language}}var ie="household_contracts";function qn(t){let r=t?.code;return typeof r=="string"&&r!==""?r:"unknown_error"}var Bs=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function zt(t,r){return{codes:Object.fromEntries(r.map(e=>[e,`${t}.${e}`])),other:`${t}.other`}}function B(t,r,e={}){let n=qn(t),i=e.codes?.[n];return i?r(i):Bs.includes(n)?r(`error.${n}`):r(e.other??"error.other",{message:Ns(t)})}function Ns(t){return t?.message??String(t)}function Vt(t){return t.callWS({type:`${ie}/overview`})}function ni(t,r){return t.callWS({type:`${ie}/service`,service_id:r})}function yt(t){return t.language?{language:t.language}:{}}function ri(t,r,e){return t.callWS({type:`${ie}/validate`,service_id:r,data:e,...yt(t)})}function ii(t,r,e,n){return t.callWS({type:`${ie}/save`,service_id:r,data:e,revision:n,...yt(t)})}function oi(t,r){return t.callWS({type:`${ie}/costs`,year:r,...yt(t)})}function si(t,r,e,n){return t.callWS({type:`${ie}/compare_offer`,service_id:r,offer:e,...n===null?{}:{consumption:n},...yt(t)})}function Kt(t,r,e,n){return t.callWS({type:`${ie}/compare_bill`,service_id:r,contract_id:e,bill:n,...yt(t)})}function ai(t,r){return t.connection.subscribeMessage(r,{type:`${ie}/subscribe`})}function D(t,r){customElements.get(t)||customElements.define(t,r)}var Us="component.household_contracts.config_panel.";function li(t){return(r,e)=>(t?t(Us+r,e):"")||r}function ci(t,r){return!!r&&t!==r}function Ne(t,r,e){if(e===1){let n=r.lastIndexOf("."),i=`${r.slice(0,n)}_one${r.slice(n)}`,o=t(i,{count:e});if(o!==i)return o}return t(r,{count:e})}var Xe="2000-01-01",Je="2099-12-31";var Hn=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],qs=new Set(["electricity","electricity_feed_in","gas","heat","water"]),ui=new Set(["internet","mobile"]),jt=["indefinite","fixed","none"],Gt=["days","weeks","months"],Yt=["full","restricted","energy_only","fixed_price"],pi=["energy_de","telecom_de","window","none"],mi=["keep","switched","cancelled"],hi=["increase","decrease","terms"],di=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Hs=["per_day","per_month","per_year"],fi=[1,2,3,6,12],Qe=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"];function q(t){return qs.has(t)}function Ue(t){return t==="unit_price"?["per_unit"]:Hs}function pe(t){return q(t)?di:di.filter(r=>r!=="unit_price")}function Wn(t){return t?.locale?.language||t?.language||"en"}function y(t,r){if(!t)return"–";let e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:new Intl.DateTimeFormat(r,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function T(t,r,e,n=2){if(t==null||t==="")return"–";let i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return String(t);let o={minimumFractionDigits:Math.min(2,n),maximumFractionDigits:n};r&&(o.style="currency",o.currency=r);try{return new Intl.NumberFormat(e,o).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:n}).format(i)}}function Ze(t){return new Intl.NumberFormat(t).formatToParts(1.5).find(r=>r.type==="decimal")?.value??"."}function Xt(t,r,e){return T(t,r,e,0).replace(/[.,]00(?=\D*$)/,"")}function oe(t,r){return[t,r].filter(Boolean).join(" ")||"–"}function H(t,r){if(t==null||t==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!e)return t;let n=new Intl.NumberFormat(r).formatToParts(1234.5),i=n.find(a=>a.type==="group")?.value??",",o=n.find(a=>a.type==="decimal")?.value??".",s=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${s}${e[3]?o+e[3]:""}`}function $t(t,r="short"){let e=new Intl.DateTimeFormat(t,{month:r,timeZone:"UTC"});return Array.from({length:12},(n,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function we(t,r){return t===null?"":new Intl.NumberFormat(r,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(t/100)}function Q(t,r,e){if(t===null)return"–";let n=T(Math.abs(t),r,e);return Math.abs(t)<.005?n:`${t>0?"+":"−"}${n}`}function Z(t,r,e){if(t===null)return"–";let n=Math.abs(t)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:n}).format(t);return r?`${i} ${r}`:i}function bi(t,r){if(!r.dirty||!t||r.target&&r.target!=="_self")return!1;let e;try{e=new URL(t,r.origin)}catch{return!1}return e.origin!==r.origin?!1:gi(e.pathname)!==gi(r.currentPath)}function vi(t,r,e){return t&&r!==null&&r!==e}function gi(t){return t.length>1&&t.endsWith("/")?t.slice(0,-1):t}var Qt=`(max-width: ${599.98}px)`;function Jt(){return typeof matchMedia=="function"&&matchMedia(Qt).matches}var se=class{constructor(r){this.narrow=Jt();this.query=null;this.onChange=()=>{let r=Jt();r!==this.narrow&&(this.narrow=r,this.host.requestUpdate())};this.host=r,r.addController(this)}hostConnected(){typeof matchMedia=="function"&&(this.query=matchMedia(Qt),this.query.addEventListener("change",this.onChange),window.addEventListener("resize",this.onChange),this.onChange())}hostDisconnected(){this.query?.removeEventListener("change",this.onChange),window.removeEventListener("resize",this.onChange),this.query=null}};var I=k`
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
  @media ${qt(Qt)} {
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
`;function M(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function v(t){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):null}function W(t){return v(t)??0}function _(t){return typeof t=="string"&&t!==""?t:null}function yi(t){let r=_(t);return r&&r.startsWith("/")&&!r.startsWith("//")&&!r.startsWith("/\\")?r:null}function Zt(t,r=4){if(!(t>0))return 1;let e=t/r,n=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(o=>o*n>=e)??10)*n}function en(t){let r="",e=!1;for(let n of t){if(!n){e=!1;continue}r+=`${e?"L":"M"}${n.x} ${n.y}`,e=!0}return r}var $i=["energy_water","telecommunication","insurance","other"],Gn="electricity_feed_in",Yn={contract:0,price:0,meter:0};function Xn(t){return q(t)?"energy_water":ui.has(t)?"telecommunication":t==="insurance"?"insurance":"other"}function V(t,r,e=1){return t===null&&r===null?null:(t??0)+e*(r??0)}function zs(t){return{contract:W(t.days_without_contract),price:W(t.days_without_price),meter:W(t.days_without_meter)}}function xi(t){return t.reduce((r,e)=>({contract:r.contract+e.contract,price:r.price+e.price,meter:r.meter+e.meter}),Yn)}function _i(t){return t.contract+t.price+t.meter>0}function wt(t,r,e=Yn){if(!t)return null;let n=v(t.fixed),i=v(t.consumption_costs),o=v(t.bonuses),s=v(t.total)??V(n,i),a=v(t.total_after_bonuses)??(s===null?null:s+(r?1:-1)*(o??0));return{fixed:n,consumptionCosts:i,bonuses:o,total:s,totalAfterBonuses:a,consumption:v(t.consumption),complete:typeof t.complete=="boolean"?t.complete:!_i(e),missing:e}}function wi(t,r,e,n,i){let o=v(e)??V(t.total,v(r?.total)),s=o===null||t.total===null?0:o-t.total;return{fixed:V(t.fixed,v(r?.fixed)),consumptionCosts:V(t.consumptionCosts,v(r?.consumption_costs)),bonuses:t.bonuses,total:o,totalAfterBonuses:v(n)??V(t.totalAfterBonuses,s),consumption:V(t.consumption,v(r?.consumption)),complete:i,missing:t.missing}}var kt={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Yn};function _t(t,r=[]){if(t.every(n=>n===null))return null;let e=kt;return t.forEach((n,i)=>{let o=n??{...kt,complete:!1},s=r[i]??1;e={fixed:V(e.fixed,o.fixed,s),consumptionCosts:V(e.consumptionCosts,o.consumptionCosts,s),bonuses:V(e.bonuses,o.bonuses),total:V(e.total,o.total,s),totalAfterBonuses:V(e.totalAfterBonuses,o.totalAfterBonuses,s),consumption:V(e.consumption,o.consumption,s),complete:e.complete&&o.complete,missing:xi([e.missing,o.missing])}}),e}function zn(t,r=[]){return{expectedBonuses:t.reduce((e,n)=>e+n.expectedBonuses,0),year:_t(t.map(e=>e.year),r)??kt,soFar:_t(t.map(e=>e.soFar),r),previous:_t(t.map(e=>e.previous),r),previousSoFar:_t(t.map(e=>e.previousSoFar),r)}}function tn(t){return typeof t=="number"?t:Number(String(t).slice(5,7))}function Jn(t,r){let e=t.kind==="mixed"||t.kind==="projected"?t.kind:"actual",n=zs(t),i={...wt(t,r,n)??kt,complete:!_i(n)},o=typeof t.complete=="boolean"?t.complete:i.complete,s=t.projected??null;return{month:tn(t.month),kind:e,actual:i,figures:wi(i,s,t.expected_total,t.expected_total_after_bonuses,o),consumption:V(i.consumption,v(s?.consumption)),projection:s?.projection??null,previous:wt(t.previous,r)}}function Vs(t,r){let e=t.income??t.category===Gn,n=(t.months??[]).map(u=>Jn(u,e)).sort((u,p)=>u.month-p.month),i=xi(n.map(u=>u.actual.missing)),o=t.total??null,s=wt(o,e,i)??_t(n.map(u=>u.actual))??kt,a=r?wi(s,o?.projected,o?.expected_total,o?.expected_total_after_bonuses,s.complete):s,l=r?{...s,complete:n.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(t.bonuses_expected??[]).reduce((u,p)=>u+W(p.amount),0);return{id:t.service_id,name:t.name,category:t.category,group:e?"income":t.group??Xn(t.category),unit:t.unit??null,meter:t.meter??n.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:r?v(o?.bonuses_expected)??d:0,soFar:l,previous:wt(o?.previous,e),previousSoFar:r?wt(o?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:v(t.average_unit_price),incompleteMonths:v(t.incomplete_months)??v(o?.incomplete_months)??n.filter(u=>!u.figures.complete).length,months:n}}function ki(t){let r=!!t.current,e=(t.services??[]).map(h=>Vs(h,r)),n=(h,f)=>h.name.localeCompare(f.name),i=(h,f)=>({key:h,rows:f.sort(n),...zn(f)}),o=h=>{let f=$i.indexOf(h);return f<0?$i.length:f},s=new Map;for(let h of e.filter(f=>!f.income))s.set(h.group,[...s.get(h.group)??[],h]);let a=[...s.entries()].sort(([h],[f])=>o(h)-o(f)).map(([h,f])=>i(h,f)),l=e.filter(h=>h.income),d=l.length?i("income",l):null,u=zn(a),p=d?zn([u,d],[1,-1]):u;return{year:t.year,today:t.today,currency:t.currency??void 0,current:r,firstYear:Math.min(v(t.first_year)??t.year,t.year),blocks:a,income:d,costs:u,net:p,services:e,errors:t.errors??[]}}function ee(t,r){return t?r==="after"?t.totalAfterBonuses:t.total:null}function me(t,r,e){let n=ee(t,e),i=ee(r,e);if(n===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let o=n-i;return{previous:i,delta:o,percent:Math.abs(i)<.005?null:o/Math.abs(i)*100,complete:!!(t?.complete&&r?.complete)}}function Ci(t,r){let e=[];for(let n=r;n>=Math.min(t,r);n-=1)e.push(n);return e}function O(t,r,e=0,n=!1){if(!r||r.complete)return"";let i=[];return n&&i.push(t("costs.missing.projection")),r.missing.contract&&i.push(Ne(t,"costs.missing.contract",r.missing.contract)),r.missing.price&&i.push(Ne(t,"costs.missing.price",r.missing.price)),r.missing.meter&&i.push(Ne(t,"costs.missing.meter",r.missing.meter)),!i.length&&e&&i.push(Ne(t,"costs.missing.months",e)),i.length||i.push(t("costs.missing.other")),`${t("costs.incomplete")}: ${i.join(", ")}`}function Si(t,r){let e=r?t.services.filter(i=>i.id===r):t.services,n=[];for(let i=1;i<=12;i+=1){let o=0,s=0,a=0,l=null,d=null,u="actual",p=!0;for(let h of e){let f=h.months.find(b=>b.month===i);if(!f)continue;(f.kind==="projected"||f.kind==="mixed"&&u==="actual")&&(u=f.kind),p&&=f.figures.complete,h.income?a+=f.figures.total??0:(o+=f.figures.fixed??0,s+=f.figures.consumptionCosts??0);let g=f.previous?.total;g!=null&&(h.income?d=(d??0)+g:l=(l??0)+g)}e.every(h=>h.income)&&d!==null&&(l=-d),n.push({month:i,fixed:o,consumption:s,income:a,previous:l,kind:u,complete:p})}return n}function Ri(t,r=720,e=260){let n=64,i=12,o=24,s=r-n-8,a=e-i-o,l=Math.max(0,...t.map(S=>Math.max(S.fixed+S.consumption,S.previous??0))),d=Math.min(0,...t.map(S=>Math.min(-S.income,S.previous??0))),u=Zt(l-d||1),p=Math.max(u,Math.ceil(l/u-1e-9)*u),h=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,f=a/(p-h),g=S=>i+(p-S)*f,b=[];for(let S=Math.ceil(h/u-1e-9)*u;S<=p+u/2;S+=u)b.push({value:z(S)||0,y:z(g(S))});let x=s/12,C=Math.max(4,x*.6),j=t.map((S,U)=>{let $=z(n+U*x+(x-C)/2),R=g(Math.max(0,S.fixed)),w=g(Math.max(0,S.fixed)+Math.max(0,S.consumption));return{month:S.month,x:$,width:z(C),fixed:{y:z(R),height:z(g(0)-R)},consumption:{y:z(w),height:z(R-w)},income:{y:z(g(0)),height:z(g(-Math.max(0,S.income))-g(0))},hatched:S.kind!=="actual",mixed:S.kind==="mixed"}}),xe=t.map((S,U)=>S.previous===null?null:{x:z(n+U*x+x/2),y:z(g(S.previous))});return{width:r,height:e,left:n,top:i,plotWidth:s,plotHeight:a,zero:z(g(0)),ticks:b,bars:j,line:xe}}function z(t){return Math.round(t*100)/100}var Ks=320,js=280;var tt=class{constructor(r){this.measuredWidth=null;this.observer=null;this.observed=null;this.host=r,r.addController(this)}get width(){let r=this.measuredWidth??(Jt()?Ks:720);return Math.max(js,r)}measured(r){let e=Math.round(r);!(e>0)||e===this.measuredWidth||(this.measuredWidth=e,this.host.requestUpdate())}hostUpdated(){let r=this.host.renderRoot.querySelector("figure.chart");r!==this.observed&&(this.observer?.disconnect(),this.observed=r,!(!r||typeof ResizeObserver!="function")&&(this.observer??=new ResizeObserver(e=>{let n=e[e.length-1];n&&this.measured(n.contentRect.width)}),this.observer.observe(r)))}hostDisconnected(){this.observer?.disconnect(),this.observer=null,this.observed=null}};function Ei(t){return t>=36?1:t>=24?2:3}var Ti=k`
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
`;function Qn(t,r,e,n,i){return r.height<=0?m:N`<rect class=${n} x=${t} y=${r.y} width=${e} height=${r.height} mask=${i?"url(#hc-hatch)":m}></rect>`}function nn(t,r=!1){return c`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${t} x="0" y="0" width="18" height="12" mask=${r?"url(#hc-hatch)":m}></rect>
  </svg>`}function Gs(){return N`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function Mi(t){let{months:r,t:e,locale:n,currency:i}=t,o=Ri(r,t.width),s=$t(n),a=$t(n,"long"),l=b=>T(b,i,n),d=b=>Xt(b,i,n),u=r.some(b=>b.previous!==null),p=r.some(b=>b.kind!=="actual"),h=o.left+o.plotWidth,f=o.plotWidth/12,g=Ei(f);return c`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:t.title})}</figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      <defs>${Gs()}</defs>
      ${o.ticks.map(b=>N`<line class=${b.value===0?"axis":"grid"} x1=${o.left} x2=${h} y1=${b.y} y2=${b.y}></line>
          <text x=${o.left-6} y=${b.y+4} text-anchor="end">${d(b.value)}</text>`)}
      ${o.bars.map((b,x)=>N`<g>
          ${Qn(b.x,b.fixed,b.width,"fixed",b.hatched)}
          ${Qn(b.x,b.consumption,b.width,"consumption",b.hatched)}
          ${Qn(b.x,b.income,b.width,"income",b.hatched)}
          ${r[x].complete?m:N`<circle class="incomplete" cx=${b.x+b.width/2} cy=${Math.min(b.consumption.y,b.fixed.y,o.zero)-6} r="3"></circle>`}
          ${x%g===0?N`<text x=${o.left+x*f+f/2} y=${o.height-6} text-anchor="middle">${s[x]}</text>`:m}
        </g>`)}
      ${u?N`<path class="previous" d=${en(o.line)}></path>
          ${o.line.map(b=>b?N`<circle class="previous-dot" cx=${b.x} cy=${b.y} r="2.5"></circle>`:m)}`:m}
    </svg>
    <ul class="legend">
      <li>${nn("fixed")}${e("costs.column.fixed")}</li>
      <li>${nn("consumption")}${e("costs.column.consumption_costs")}</li>
      ${t.hasIncome?c`<li>${nn("income")}${e("costs.income")}</li>`:m}
      ${p?c`<li>${nn("consumption",!0)}${e("costs.chart.projected")}</li>`:m}
      ${u?c`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${e("costs.column.previous")}
          </li>`:m}
      ${r.some(b=>!b.complete)?c`<li>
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
          ${t.hasIncome?c`<th scope="col">${e("costs.income")}</th>`:m}
          <th scope="col">${e("costs.column.previous")}</th>
          <th scope="col">${e("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${r.map((b,x)=>c`<tr>
            <th scope="row">${a[x]}</th>
            <td>${l(b.fixed)}</td>
            <td>${l(b.consumption)}</td>
            ${t.hasIncome?c`<td>${l(b.income)}</td>`:m}
            <td>${l(b.previous)}</td>
            <td>${[e(`costs.kind.${b.kind}`),b.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var Di=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function Ii(t){return`household-costs-${t}.csv`}function Ai(t,r){let e=Ze(r),n=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return Ys(a).replace(".",e);let l=String(a),d=/^[=+\-@\t\r]/.test(l)?`'${l}`:l;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},o=[Di.join(n)],s=[...t.services??[]].sort((a,l)=>a.name.localeCompare(l.name));for(let a of s){let l=a.income??a.category===Gn,d=[...a.months??[]].sort((u,p)=>tn(u.month)-tn(p.month));for(let u of d){let p=Jn(u,l),h=u.projected??null,f=String(p.month).padStart(2,"0"),g={year:t.year,month:`${t.year}-${f}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??Xn(a.category),kind:p.kind,complete:p.figures.complete?"yes":"no",days:v(u.days),days_without_contract:v(u.days_without_contract),days_without_price:v(u.days_without_price),days_without_meter:v(u.days_without_meter),fixed:p.actual.fixed,consumption_costs:p.actual.consumptionCosts,consumption:p.actual.consumption,unit:a.unit??null,bonuses:p.actual.bonuses,total:p.actual.total,total_after_bonuses:p.actual.totalAfterBonuses,projected_fixed:v(h?.fixed),projected_consumption_costs:v(h?.consumption_costs),projected_consumption:v(h?.consumption),projection:h?.projection??null,expected_total:p.kind==="actual"?null:p.figures.total,expected_total_after_bonuses:p.kind==="actual"?null:p.figures.totalAfterBonuses,previous_total:p.previous?.total??null,previous_total_after_bonuses:p.previous?.totalAfterBonuses??null,currency:t.currency??null};o.push(Di.map(b=>i(g[b])).join(n))}}return`${o.join(`\r
`)}\r
`}function Ys(t){let r=t.toFixed(6).replace(/\.?0+$/,"");return r==="-0"?"0":r}var Xs=/^(\d{4})-(\d{2})-(\d{2})$/;function nt(t){if(typeof t!="string")return!1;let r=Xs.exec(t);return r?new Date(Date.UTC(+r[1],+r[2]-1,+r[3])).toISOString().slice(0,10)===t:!1}function Zn(t){let[r,e,n]=t.split("-").map(Number);return new Date(Date.UTC(r,e-1,n))}function Fi(t){return t.toISOString().slice(0,10)}function L(t,r){let e=Zn(t);return e.setUTCDate(e.getUTCDate()+r),Fi(e)}function qe(t,r){let[e,n,i]=t.split("-").map(Number),o=e*12+(n-1)+r,s=Math.floor(o/12),a=o-s*12,l=new Date(Date.UTC(s,a+1,0)).getUTCDate();return Fi(new Date(Date.UTC(s,a,Math.min(i,l))))}function rn(t,r){return Math.round((Zn(r).getTime()-Zn(t).getTime())/864e5)}function ke(t=new Date){let r=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${r}-${e}-${n}`}function er(...t){let r=null;for(let e of t)e&&(r===null||e>r)&&(r=e);return r}function Pi(...t){let r=null;for(let e of t)e&&(r===null||e<r)&&(r=e);return r}var on=k`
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
`;var ae=k`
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
`;var Ce=k`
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
`;var Oi=["fixed","consumption_costs","bonuses","total"],Js=new Set(["unreadable","meter_unreadable","calculation_failed"]);function tr(t,r,e){return t?r==="fixed"?t.fixed:r==="consumption_costs"?t.consumptionCosts:r==="bonuses"?t.bonuses:ee(t,e):null}var nr=class extends E{constructor(){super();this.request=0;this.viewport=new se(this);this.chartWidth=new tt(this);this.t=e=>e,this.locale="en",this.currentYear=Number(ke().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[I,Ce,ae,on,Ti,k`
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
    `]}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let n=++this.request;this.loading=!0;try{let i=await oi(this.ws,e);if(n!==this.request)return;this.result=i,this.view=ki(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(o=>o.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(n!==this.request)return;this.error=i??new Error("unknown")}finally{n===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([Ai(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download=Ii(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),0)}money(e){return T(e,this.view?.currency??this.currency,this.locale)}mark(e){return e?c`<details class="mark"><summary aria-label=${e}>!</summary><span class="mark-note">${e}</span></details>`:m}render(){let e=this.t,n=this.view,i=Ci(n?.firstYear??this.year,Math.max(this.currentYear,this.year));return c`<div class="page">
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
      ${this.loading?c`<p class="muted flush" role="status">${e("common.loading")}</p>`:m}
      ${this.error?c`<div class="card error-text" role="alert">${B(this.error,e)}</div>`:m}
      ${n&&!this.error?this.renderYear(n):m}
    </div>`}renderYear(e){let n=this.t;if(!e.services.length&&!e.errors.length)return c`<p>${n("costs.no_services")}</p>`;let i=e.services.find(o=>o.id===this.selected)??null;return c`
      ${e.errors.length?c`<div class="card" role="alert">
            <p class="error-heading">${n("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(o=>{let s=Js.has(o.code)?o.code:"other";return c`<li>${n(`costs.error.${s}`,{name:o.name})}</li>`})}
            </ul>
          </div>`:m}
      ${e.current?c`<p class="muted flush">
            ${n("costs.current_note",{date:y(e.today,this.locale)})}
          </p>`:m}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${n("costs.table_title",{year:e.year})}</h2>
        ${this.viewport.narrow?this.renderCards(e):c`<div class="scroll">${this.renderTable(e)}</div>`}
      </section>
      ${i?this.renderMonths(e,i):m}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?n("costs.chart.service",{name:i.name}):n("costs.chart.household")}</h2>
          ${i?c`<button class="small" @click=${()=>this.selected=null}>${n("costs.chart.show_household")}</button>`:m}
        </div>
        ${Mi({months:Si(e,i?.id??null),t:n,locale:this.locale,currency:e.currency,title:i?.name??n("costs.household"),hasIncome:i?i.income:!!e.income,width:this.chartWidth.width})}
      </section>
    `}renderTable(e){let n=this.t,i=e.current;return c`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${n("costs.column.service")}</th>
          ${Oi.map(o=>c`<th class="num" scope="col">
              ${n(`costs.column.${o}`)}
              ${o==="total"&&i?c`<span class="sub">${n("costs.so_far")} / ${n("costs.expected_year_end")}</span>`:m}
            </th>`)}
          <th class="num" scope="col">${n("costs.column.previous")} (${e.year-1})</th>
          <th class="num" scope="col">${n("costs.column.difference")}</th>
        </tr>
      </thead>
      ${e.blocks.map(o=>this.renderBlock(e,o,n(`costs.group.${o.key}`),n("costs.subtotal",{name:n(`costs.group.${o.key}`)})))}
      ${e.income?this.renderBlock(e,e.income,n("costs.income"),n("costs.income_total"),!0):m}
      <tfoot>
        ${e.income?this.renderTotalRow(e,n("costs.household_costs"),e.costs,""):m}
        ${e.income?this.renderTotalRow(e,n("costs.income"),e.income,"",!0):m}
        ${this.renderTotalRow(e,e.income?n("costs.household_net"):n("costs.household_total"),e.net,"")}
      </tfoot>
    </table>`}renderBlock(e,n,i,o,s=!1){return c`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${n.rows.map(a=>this.renderServiceRow(e,a))}
      ${n.rows.length>1?this.renderTotalRow(e,o,n,"subtotal",s):m}
    </tbody>`}renderServiceRow(e,n){let i=this.t,o=this.selected===n.id,s=e.current?n.soFar?.consumption??null:n.consumption,a=n.averageUnitPrice;return c`<tr class=${o?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(n)}>
          ${n.name}
        </button>
        ${n.meter&&s!==null?c`<span class="sub">
              ${Z(s,n.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?c` · ${i("costs.average_price",{price:T(a,e.currency,this.locale,4),unit:n.unit??""})}`:m}
            </span>`:m}
        ${n.incompleteMonths?c`<span class="sub">${Ne(i,"costs.months.incomplete",n.incompleteMonths)}</span>`:m}
      </th>
      ${this.renderFigures(e,n,n.incompleteMonths,n.income)}
    </tr>`}renderTotalRow(e,n,i,o,s=!1){return c`<tr class=${o}>
      <th class="name" scope="row">${n}</th>
      ${this.renderFigures(e,i,0,s)}
    </tr>`}renderFigures(e,n,i,o){let s=this.t,a=this.basis,l=Oi.map(p=>{let h=p==="total"?this.mark(O(s,e.current?n.soFar:n.year,i)):m;if(!e.current)return c`<td class="num">${this.money(tr(n.year,p,a))}${h}</td>`;let f=p==="total"?this.mark(O(s,n.year,i)):m,g=p==="bonuses"?n.expectedBonuses||null:tr(n.year,p,a),b=g===null?p==="bonuses"?m:c`<span class="line sub expected">–</span>`:c`<span class="line sub expected"
              >${s(p==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(g)})}${f}</span
            >`;return c`<td class="num">
        <span class="line">${this.money(tr(n.soFar,p,a))}${h}</span>
        ${b}
      </td>`});if(!e.current){let p=me(n.year,n.previous,a);return c`${l}
        <td class="num">${this.money(p.previous)}${this.mark(O(s,n.previous))}</td>
        <td class="num">${this.renderDelta(p,o)}</td>`}let d=me(n.soFar,n.previousSoFar,a),u=me(n.year,n.previous,a);return c`${l}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(O(s,n.previousSoFar))}</span>
        <span class="line sub">${s("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(O(s,n.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,o)}</span>
        <span class="line sub expected">${this.renderDelta(u,o)}</span>
      </td>`}renderDelta(e,n=!1,i=!0){let o=this.t;if(e.delta===null)return c`–`;let s=n?-e.delta:e.delta,a=s>.005?"up":s<-.005?"down":"",l=we(e.percent,this.locale);return c`<span class=${a}>${Q(e.delta,this.view?.currency,this.locale)}${l?` (${l})`:""}</span>${e.complete||!i?m:this.mark(o("costs.comparison_incomplete"))}`}renderCards(e){let n=this.t,i=(o,s,a,l=!1)=>c`
      <li><h3>${s}</h3></li>
      ${o.rows.map(d=>this.renderServiceCard(e,d))}
      ${o.rows.length>1?this.renderTotalCard(e,a,o,l):m}`;return c`<ul class="cost-cards">
      ${e.blocks.map(o=>i(o,n(`costs.group.${o.key}`),n("costs.subtotal",{name:n(`costs.group.${o.key}`)})))}
      ${e.income?i(e.income,n("costs.income"),n("costs.income_total"),!0):m}
      ${e.income?this.renderTotalCard(e,n("costs.household_costs"),e.costs,!1,"total"):m}
      ${e.income?this.renderTotalCard(e,n("costs.income"),e.income,!0,"total"):m}
      ${this.renderTotalCard(e,e.income?n("costs.household_net"):n("costs.household_total"),e.net,!1,"total")}
    </ul>`}renderServiceCard(e,n){let i=this.t,o=this.selected===n.id,s=e.current?n.soFar?.consumption??null:n.consumption,a=n.averageUnitPrice,l=n.meter&&s!==null?`${Z(s,n.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}${a!==null?` · ${i("costs.average_price",{price:T(a,e.currency,this.locale,4),unit:n.unit??""})}`:""}`:"";return c`<li class="cost-card ${o?"selected":""}">
      <button type="button" class="card-main" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(n)}>
        <span class="card-primary">${n.name}</span>
        ${l?c`<span class="card-secondary">${l}</span>`:m}
      </button>
      ${this.renderCardFigures(e,n,n.incompleteMonths,n.income)}
    </li>`}renderTotalCard(e,n,i,o,s=""){return c`<li class="cost-card ${s}">
      <span class="card-primary">${n}</span>
      ${this.renderCardFigures(e,i,0,o)}
    </li>`}renderCardFigures(e,n,i,o){let s=this.t,a=this.basis,l=new Set,d=g=>g&&l.add(g),u=(g,b)=>c`<dt>${g}</dt><dd>${b}</dd>`,p=`${s("costs.column.previous")} (${e.year-1})`,h;if(e.current){let g=me(n.soFar,n.previousSoFar,a),b=me(n.year,n.previous,a);d(O(s,n.soFar,i)),d(O(s,n.year,i)),d(O(s,n.previousSoFar)),d(O(s,n.previous)),(!g.complete&&g.delta!==null||!b.complete&&b.delta!==null)&&d(s("costs.comparison_incomplete"));let x=ee(n.year,a);h=c`${u(`${s("costs.column.total")} ${s("costs.so_far")}`,this.money(ee(n.soFar,a)))}
        ${u(s("costs.expected_year_end"),c`<span class="expected">${x===null?"–":this.money(x)}</span>`)}
        ${u(p,c`${this.money(g.previous)}<span class="sub">${s("costs.whole_year",{amount:this.money(b.previous)})}</span>`)}
        ${u(s("costs.column.difference"),c`${this.renderDelta(g,o,!1)}<span class="sub expected">${this.renderDelta(b,o,!1)}</span>`)}`}else{let g=me(n.year,n.previous,a);d(O(s,n.year,i)),d(O(s,n.previous)),!g.complete&&g.delta!==null&&d(s("costs.comparison_incomplete")),h=c`${u(s("costs.column.total"),this.money(ee(n.year,a)))}
        ${u(p,this.money(g.previous))}
        ${u(s("costs.column.difference"),this.renderDelta(g,o,!1))}`}let f=e.current?n.expectedBonuses:0;return c`<dl class="figures">${h}
        ${f?u(s("costs.column.bonuses"),s("costs.expected_bonuses",{amount:this.money(f)})):m}</dl>
      ${l.size?c`<ul class="notes">${[...l].map(g=>c`<li>${g}</li>`)}</ul>`:m}`}renderMonthCard(e,n,i){let o=this.t,s=this.basis,a=n.figures,l=n.kind!=="actual",d=n.kind==="projected"&&(n.projection==="unavailable"||n.projection===null)&&!a.complete,u=me(a,n.previous,s),p=[O(o,a,0,d),O(o,n.previous),!u.complete&&u.delta!==null?o("costs.comparison_incomplete"):""].filter(Boolean),h=[`${o("costs.column.fixed")} ${this.money(a.fixed)}`,`${o("costs.column.consumption_costs")} ${this.money(a.consumptionCosts)}`,...e.meter?[`${o("costs.column.consumption")} ${Z(n.consumption,e.unit,this.locale)}`]:[],...a.bonuses?[`${o("costs.column.bonuses")} ${this.money(a.bonuses)}`]:[]];return c`<li class="cost-card">
      <span class="card-primary ${l?"expected":""}">${i}${l?` (${o(`costs.kind.${n.kind}`)})`:""} · ${this.money(ee(a,s))}</span>
      <span class="card-secondary">${h.join(" · ")}</span>
      <dl class="figures">
        <dt>${o("costs.column.previous")}</dt><dd>${this.money(ee(n.previous,s))}</dd>
        <dt>${o("costs.column.difference")}</dt><dd>${this.renderDelta(u,e.income,!1)}</dd>
      </dl>
      ${p.length?c`<ul class="notes">${p.map(f=>c`<li>${f}</li>`)}</ul>`:m}
    </li>`}renderMonths(e,n){let i=this.t,o=$t(this.locale,"long");return c`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${i("costs.months_title",{name:n.name,year:e.year})}</h2>
        <button class="small" @click=${()=>this.selected=null}>${i("costs.close_months")}</button>
      </div>
      ${this.viewport.narrow?c`<ul class="cost-cards">${n.months.map(s=>this.renderMonthCard(n,s,o[s.month-1]))}</ul>`:c`<div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="name" scope="col">${i("costs.column.month")}</th>
              <th class="num" scope="col">${i("costs.column.fixed")}</th>
              <th class="num" scope="col">${i("costs.column.consumption_costs")}</th>
              ${n.meter?c`<th class="num" scope="col">${i("costs.column.consumption")}</th>`:m}
              <th class="num" scope="col">${i("costs.column.bonuses")}</th>
              <th class="num" scope="col">${i("costs.column.total")}</th>
              <th class="num" scope="col">${i("costs.column.previous")} (${e.year-1})</th>
              <th class="num" scope="col">${i("costs.column.difference")}</th>
            </tr>
          </thead>
          <tbody>
            ${n.months.map(s=>this.renderMonth(n,s,o[s.month-1]))}
          </tbody>
        </table>
      </div>`}
    </section>`}renderMonth(e,n,i){let o=this.t,s=this.basis,a=n.figures,l=n.kind!=="actual",d=l?"num expected":"num",u=n.kind==="projected"&&(n.projection==="unavailable"||n.projection===null)&&!a.complete;return c`<tr>
      <th class="name" scope="row">
        ${i}
        ${l?c`<span class="sub expected">${o(`costs.kind.${n.kind}`)}</span>`:m}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?c`<td class=${d}>${Z(n.consumption,e.unit,this.locale)}</td>`:m}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(ee(a,s))}${this.mark(O(o,a,0,u))}</td>
      <td class="num">${this.money(ee(n.previous,s))}${this.mark(O(o,n.previous))}</td>
      <td class="num">${this.renderDelta(me(a,n.previous,s),e.income)}</td>
    </tr>`}};D("household-contracts-costs",nr);var Li="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Bi="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",Ni="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",Ui="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",qi="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",he="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";function F(t){return c`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${t}></path></svg>`}var Qs=560,Zs=860,rr=class extends E{constructor(){super();this.viewport=new se(this);this.heading="",this.open=!1,this.wide=!1,this.compact=!1,this.t=e=>e}static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0},compact:{type:Boolean,reflect:!0},t:{attribute:!1}}}static{this.styles=[I,k`
      dialog {
        background: var(--ha-dialog-surface-background, var(--card-background-color));
        color: var(--primary-text-color);
        border: 0;
        border-radius: var(--ha-dialog-border-radius, 24px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 0;
        width: min(${Qs}px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100vh - 32px);
        max-height: calc(100dvh - 32px);
        overflow: hidden;
      }
      /* Only the window is widened: ":host([wide]) dialog" would outrank
         "dialog.full" and leave a wide dialog short of the screen's edge. */
      :host([wide]) dialog.window {
        width: min(${Zs}px, calc(100vw - 32px));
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
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${F(Ni)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>
    </dialog>`}updated(e){if(!e.has("open"))return;let n=this.renderRoot.querySelector("dialog");n&&(this.open&&!n.open&&n.showModal(),!this.open&&n.open&&n.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(e){e.preventDefault(),this.cancel()}cancel(){this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};D("household-contracts-dialog",rr);function He(t){return c`<household-contracts-dialog open compact .heading=${t.heading} .t=${t.t??(r=>r)} @hc-dialog-cancel=${t.onCancel}>
    ${t.body}
    <button slot="footer" type="button" @click=${t.onCancel}>${t.cancel}</button>
    <button slot="footer" type="button" class=${t.danger?"primary danger":"primary"} @click=${t.onConfirm}>${t.confirm}</button>
  </household-contracts-dialog>`}function rt(t,r,e){return He({heading:t("discard_form.title"),body:c`<p class="flush">${t("discard_form.question")}</p>`,cancel:t("action.keep_editing"),confirm:t("discard_form.confirm"),danger:!0,t,onCancel:r,onConfirm:e})}function Hi(t){if(t==null||t==="")return"";let r=typeof t=="number"?t:Number(t);return Number.isFinite(r)?r<0?"back_payment":"refund":""}function St(t,r){return t===""?null:r==="electricity_feed_in"?t==="refund"?"further_payment":"repayment":t}function We(t,r,e,n,i,o){let s=St(Hi(t),r);if(s===null)return"–";let a=Math.abs(Number(t)),l=T(a,n,i,o);return a<.005?l:e("billing.balance.directed",{amount:l,direction:e(`billing.direction.${s}`)})}function sn(t){let r=M(t),e=r?v(r.balance):null;if(!r||e===null)return null;let n=r.warning==="shortfall"||r.warning==="surplus"?r.warning:null;return{balance:e,low:v(r.balance_low),high:v(r.balance_high),advances:v(r.advances),threshold:v(r.warning_threshold),drift:v(r.consumption_drift),warning:n,projection:_(r.projection),assumedPrices:r.assumed_prices===!0,periodStart:_(r.period_start),periodEnd:_(r.period_end)}}var Wi="/config/integrations/integration/household_contracts",ir=class extends E{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[I,ae,k`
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
    `]}connectedCallback(){super.connectedCallback(),this.ws&&!this.result&&this.load()}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Vt(this.ws),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return c`<div class="page"><div class="card error-text" role="alert">${B(this.error,e)}</div></div>`;if(!this.result)return c`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let n=this.result.services??[],i=ta(n);return c`<div class="page">
      <div class="head">
        <p class="muted flush">${e("overview.intro")}</p>
        <a class="button" href=${ea(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${n.length===0?c`<p>${e("overview.no_services")}</p>`:m}
      ${i.map(([o,s])=>c`<section aria-labelledby="cat-${o}">
          <h2 id="cat-${o}">${e(`category.${o}`)}</h2>
          <div class="grid">${s.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let n=this.t,i=this.locale,o=this.result?.currency??this.currency,s=e.contract,a=e.next_deadline,l=e.gaps?.length??0,d=(e.issues??[]).filter(f=>f!=="period_gap"&&f!=="contract_gap").length,u=e.price,p=u?.unit??null,h=sn(e.balance);return c`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${f=>this.open(f,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?c`<span class="badge">${n("overview.meter")}</span>`:m}
      </div>
      <div class="badges">
        ${e.readable===!1?c`<span class="badge error">${n("overview.unreadable")}</span>`:s?m:c`<span class="badge warning">${n("overview.no_contract")}</span>`}
        ${l>0?c`<span class="badge error">${n("overview.gaps",{count:l})}</span>`:m}
        ${d>0?c`<span class="badge error">${n("overview.issues",{count:d})}</span>`:m}
        ${e.open_deadlines?c`<span class="badge">${n("overview.open_deadlines",{count:e.open_deadlines})}</span>`:m}
      </div>
      <dl>
        ${s?c`<dt>${n("overview.contract")}</dt>
              <dd>${oe(s.supplier,s.tariff)}</dd>
              <dt>${n("overview.runs")}</dt>
              <dd>${y(s.start,i)} – ${s.end?y(s.end,i):n("contract.open_ended")}</dd>
              ${s.next_possible_end?c`<dt>${n("overview.next_possible_end")}</dt><dd>${y(s.next_possible_end,i)}</dd>`:m}
              ${s.guarantee_until?c`<dt>${n("contract.guarantee")}</dt><dd>${n("common.until_date",{date:y(s.guarantee_until,i)})}</dd>`:m}`:m}
        ${a?c`<dt>${n("overview.next_deadline")}</dt>
              <dd>${y(a.date,i)}, ${n(`deadline_kind.${a.kind}`)}
                ${a.overdue?c`<span class="badge error">${n("deadline.overdue")}</span>`:m}</dd>`:m}
        ${typeof u?.gross_per_unit=="number"?c`<dt>${n("overview.price_unit")}</dt><dd>${T(u.gross_per_unit,o,i,4)}${p?` / ${p}`:""}</dd>`:m}
        ${typeof u?.fixed_per_year=="number"?c`<dt>${n("overview.price_year")}</dt><dd>${T(u.fixed_per_year,o,i)}</dd>`:m}
        ${h?c`<dt>${n("overview.balance")}</dt>
              <dd>
                ${We(h.balance,e.category,n,o,i)}
                ${h.low!==null&&h.high!==null?c`<br /><span class="muted">${n("billing.balance.between",{low:We(h.low,e.category,n,o,i),high:We(h.high,e.category,n,o,i)})}</span>`:m}
                ${h.warning?c`<br /><span class="badge warning">${n(`billing.warning.${h.warning}`)}</span>`:m}
              </dd>`:m}
      </dl>
    </a>`}open(e,n){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(n.service_id)}`},bubbles:!0,composed:!0})))}};function ea(t){return t?`${Wi}#config_entry=${encodeURIComponent(t)}`:Wi}function ta(t){let r=new Map;for(let n of t){let i=r.get(n.category)??[];i.push(n),r.set(n.category,i)}let e=n=>{let i=Hn.indexOf(n);return i<0?Hn.length:i};return[...r.entries()].sort(([n],[i])=>e(n)-e(i)).map(([n,i])=>[n,i.sort((o,s)=>o.name.localeCompare(s.name))])}D("household-contracts-overview",ir);var zi=/^-?\d+(\.\d+)?$/;function G(t){if(!zi.test(t))return null;let r=t.startsWith("-"),e=r?t.slice(1):t,[n,i=""]=e.split("."),o=BigInt(n+i);return{coef:r?-o:o,scale:i.length}}function Se(t){let r=t.coef<0n,e=(r?-t.coef:t.coef).toString(),n=t.scale;for(;n>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),n-=1;n>0&&e==="0"&&(n=0),e=e.padStart(n+1,"0");let i=e.slice(0,e.length-n),o=e.slice(e.length-n);return(r&&e.replace(/0/g,"")!==""?"-":"")+(o?`${i}.${o}`:i)}function Vi(t){let r=G(t);if(r===null)return 0;let e=Se(r),n=e.indexOf(".");return n<0?0:e.length-n-1}function fe(t){return 10n**BigInt(t)}function or(t,r,e){let n=t*fe(e),i=r;i<0n&&(n=-n,i=-i);let o=n<0n,s=o?-n:n,a=s/i,d=s%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:o?-a:a,scale:e}}function na(t,r){return t.scale<=r?t:or(t.coef,fe(t.scale),r)}function Ki(t,r,e=6){let n=G(t),i=G(r);if(n===null||i===null)return null;let o=fe(2+i.scale)+i.coef,s=n.coef*o,a=fe(n.scale+i.scale+2);return Se(or(s,a,e))}function ji(t,r,e=10){let n=G(t),i=G(r);if(n===null||i===null)return null;let o=fe(2+i.scale)+i.coef;if(o===0n)return null;let s=n.coef*fe(2+i.scale),a=o*fe(n.scale);return Se(or(s,a,e))}function Rt(t){let r=t.trim().replace(/\s+/g,"").replace("−","-");if(r===""||(r.match(/[.,]/g)??[]).length>1)return null;let n=r.replace(",","."),i=n.startsWith(".")?`0${n}`:n.replace(/^-\./,"-0.");if(!zi.test(i))return null;let o=G(i);return o===null?null:Se(o)}function Gi(t,r){let e=G(t),n=G(r);if(e===null||n===null)return null;let i=Math.max(e.scale,n.scale),o=e.coef*fe(i-e.scale),s=n.coef*fe(i-n.scale);return o===s?0:o<s?-1:1}function ze(t,r=6){let e=G(t);return e===null?t:Se(na(e,r))}function ra(t){return t.first_term_end?t.first_term_end:t.minimum_term&&t.start?L(qe(t.start,t.minimum_term),-1):null}function Y(t){return t.end?t.end:t.renewal==="none"?ra(t):null}function Yi(t,r){let e=Y(t);return!!(r&&e&&r>e)}function Xi(t,r){let e=Y(t);return!e||!r.valid_from?!1:(r.in_arrears?qe(r.valid_from,-(r.interval_months??1)):r.valid_from)>e}function it(t,r){if(!r)return null;let e=null;for(let n of t)n.valid_from<=r&&(e===null||n.valid_from>e.valid_from)&&(e=n);return e?e.rate:null}function Re(t,r){let e=t.taxed!==!1;if(t.includes_tax&&t.gross!==void 0)return e?{net:r===null?null:ji(t.gross,r),gross:t.gross}:{net:t.gross,gross:t.gross};let n=t.net??null;return n===null?{net:null,gross:null}:e?{net:n,gross:r===null?null:Ki(n,r,6)}:{net:n,gross:n}}function sr(t){return t.contracts.map((r,e)=>({start:r.start??"",index:e})).sort((r,e)=>r.start<e.start?-1:r.start>e.start?1:r.index-e.index).map(r=>r.index)}function ar(t,r){let e=sr(t);if(e.length===0)return null;let n=null;for(let i of e)t.contracts[i].start<=r&&(n=i);return n??e[0]}function ia(t,r){if(!t.start||t.start>r)return!1;let e=Y(t);return!e||r<=e}function ln(t,r){let e=null;return t.contracts.forEach((n,i)=>{ia(n,r)&&(e===null||n.start>t.contracts[e].start)&&(e=i)}),e}function Et(t,r){if(!r)return null;let e=t.contracts.findIndex(n=>n.contract_key===r);return e>=0?e:null}var Ji=["price_period","notice","bonus","advance","bill"],ot={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function Tt(t){return Ji.includes(t.kind)?`contract:${t.contract}/${t.kind}:${t.index}`:`${t.kind}:${t.index}`}function P(t){return JSON.parse(JSON.stringify(t))}function cn(t){return Array.isArray(t)?`[${t.map(cn).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[n])=>e<n?-1:e>n?1:0).map(([e,n])=>`${JSON.stringify(e)}:${cn(n)}`).join(",")}}`:JSON.stringify(t)??"null"}function Qi(t,r){return t===null||r===null?!1:cn(t)!==cn(r)}function Zi(t){return{...t,price_periods:t.price_periods??[],notices:t.notices??[],bonuses:t.bonuses??[],advances:t.advances??[],bills:t.bills??[]}}function eo(t){let r=P(t);return r.tax_periods=r.tax_periods??[],r.conversion_periods=r.conversion_periods??[],r.contracts=(r.contracts??[]).map(Zi),r}function lr(t,r){let e=ot[r.kind];if(Ji.includes(r.kind)){let n=t.contracts[r.contract??-1];if(!n)throw new RangeError(`no contract ${r.contract}`);return n[e]}return t[e]}function Ee(t,r){try{return lr(t,r)[r.index]}catch{return}}function ge(t,r,e){let n=P(t),i=lr(n,r),o=r.kind==="contract"?Zi(e):e,s=r.index;return s<0||s>=i.length?(i.push(P(o)),s=i.length-1):i[s]=P(o),{data:n,ref:{...r,index:s}}}function to(t,r){let e=Ee(t,r);if(!e)return{};if(r.kind==="contract"){let n=e;return{price_periods:n.price_periods.length,notices:n.notices.length,bonuses:n.bonuses.length,advances:n.advances.length,bills:(n.bills??[]).length}}if(r.kind==="price_period"){let n=e,i=t.contracts[r.contract??-1],o=n.period_id?i.notices.filter(s=>s.period_id===n.period_id).length:0;return{components:n.components.length,linked_notices:o}}return{}}function no(t,r){let e=P(t),n=lr(e,r),[i]=n.splice(r.index,1);if(r.kind==="price_period"&&i){let o=i.period_id;if(o)for(let s of e.contracts[r.contract??-1].notices)s.period_id===o&&(s.period_id=null)}return e}var oa=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function ro(t){return!Y(t)}function sa(t,r){let e=r??Y(t);if(!e)throw new Error("end_required");let n={supplier:t.supplier,start:L(e,1),renewal:t.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of oa){let o=t[i];o!=null&&(n[i]=P(o))}return n}function io(t,r,e){let n=P(t),i=n.contracts[r];if(!i)throw new RangeError(`no contract ${r}`);if(!Y(i)){if(!e)throw new Error("end_required");i.end=e}let o=sa(i),s=ge(n,{kind:"contract",index:-1},o);return n=s.data,{data:n,ref:s.ref}}function aa(t,r){return{valid_from:r,valid_to:null,components:t.components.map(n=>{let{gross:i,includes_tax:o,...s}=P(n);return n.includes_tax&&n.gross!==void 0?{...s,gross:n.gross,includes_tax:!0}:s}),source_ref:null}}function oo(t,r,e,n){let i=Ee(t,{kind:"price_period",contract:r,index:e});if(!i)throw new RangeError(`no price period ${e}`);return ge(t,{kind:"price_period",contract:r,index:-1},aa(i,n))}function cr(t,r,e){let n=Re(t,e);return(r==="gross"?n.gross:n.net)??""}function so(t,r,e,n){let i=Rt(e);if(i===null)return null;let{net:o,gross:s,includes_tax:a,...l}=t;return Rt(cr(t,r,n))===i?P(t):r==="gross"&&t.taxed!==!1?{...l,gross:i,includes_tax:!0}:{...l,net:i}}function dr(t){let r=P(t);for(let e of r.contracts)for(let n of e.price_periods)n.components=n.components.map(i=>{let{gross:o,includes_tax:s,net:a,...l}=i;return s&&o!==void 0?{...l,gross:o,includes_tax:!0}:a===void 0?l:{...l,net:a}});return r}function st(t,r){let e=t.trim();return{value:e===""?null:e,problem:r!==void 0&&e.length>r?"text_too_long":null}}function at(t){let r=t.trim();return r===""?{value:null,problem:null}:{value:r,problem:nt(r)?null:"invalid_value"}}function lt(t,r=0,e=Number.MAX_SAFE_INTEGER){let n=t.trim();if(n==="")return{value:null,problem:null};if(!/^\d+$/.test(n))return{value:null,problem:"invalid_value"};let i=Number(n);return{value:i,problem:i<r||i>e?"invalid_value":null}}function be(t,r){return t==null?"":String(t).replace(".",r)}function Te(t,r="any"){if(t.trim()==="")return{value:null,problem:null};let e=Rt(t.trim());if(e===null)return{value:null,problem:"invalid_value"};if(Vi(e)>6)return{value:e,problem:"too_many_decimals"};let n=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return r==="min0"&&n&&!i||r==="positive"&&(n||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Ve={name:"source_ref",type:"text",max:200,group:"source"},dn={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},Ve],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},Ve],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",group:"term",type:"select",required:!0,options:jt},{name:"minimum_term",group:"term",type:"integer",min:1,max:1200},{name:"first_term_end",group:"term",type:"date"},{name:"notice_period",group:"term",type:"duration"},{name:"renewal_notice",group:"term",type:"duration",visible:t=>t.renewal==="indefinite"},{name:"renewal_months",group:"term",type:"integer",min:1,max:1200,visible:t=>t.renewal==="fixed"},{name:"guarantee_type",group:"guarantee",type:"select",options:Yt,empty:!0},{name:"guarantee_until",group:"guarantee",type:"date"},{name:"special_preset",group:"guarantee",type:"select",options:pi,empty:!0},{name:"special_window",group:"guarantee",type:"duration",visible:t=>t.special_preset==="window"},{name:"billing_first_end",group:"billing",type:"date"},{name:"billing_months",group:"billing",type:"integer",min:1,max:12},{name:"outcome",group:"outcome",type:"select",options:mi,empty:!0},{name:"lead_days",group:"reminders",type:"lead_days"},Ve],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},Ve],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:hi},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},Ve],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},Ve],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:fi},{name:"in_arrears",type:"boolean"},Ve],bill:[]};function ao(t,r={}){let e=r.day??"";switch(t){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function lo(t,r,e="."){let n={},i=r;for(let o of dn[t]){let s=i[o.name];switch(o.type){case"boolean":n[o.name]=s===!0;break;case"tristate":n[o.name]=s===!0?"yes":s===!1?"no":"";break;case"decimal":n[o.name]=be(s,e);break;case"duration":{let a=s;n[o.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=s??{};n[o.name]=Object.fromEntries(Qe.map(l=>[l,a[l]===void 0?"":String(a[l])]));break}case"components":break;default:n[o.name]=s==null?"":String(s)}}return n}function ca(t,r){return t.visible?t.visible(r):!0}function co(t,r,e){let n=P(r),i=[],o=(s,a)=>(a.problem&&i.push({field:s,code:a.problem}),a.value);for(let s of dn[t]){if(s.type==="components")continue;if(!ca(s,e)){n[s.name]=null;continue}let a=e[s.name];switch(s.type){case"text":n[s.name]=o(s.name,st(String(a??""),s.max));break;case"date":n[s.name]=o(s.name,at(String(a??"")));break;case"integer":n[s.name]=o(s.name,lt(String(a??""),s.min,s.max));break;case"decimal":n[s.name]=o(s.name,Te(String(a??"")));break;case"select":{let l=String(a??""),d=s.options?.find(u=>String(u)===l);n[s.name]=l===""?null:d??l;break}case"boolean":n[s.name]=a===!0;break;case"tristate":n[s.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let l=a??{},d=o(s.name,lt(String(l.number??"")));if(d===null&&String(l.number??"").trim()===""){n[s.name]=null;break}let u=r[s.name];n[s.name]={...u??{},number:d??0,unit:l.unit||"months"};break}case"lead_days":{let l=a??{},d=r[s.name]??{},u={};for(let[p,h]of Object.entries(d))Qe.includes(p)||(u[p]=h);for(let p of Qe){let h=lt(String(l[p]??""),0,3650);h.problem?i.push({field:s.name,code:h.problem}):h.value!==null&&(u[p]=h.value)}n[s.name]=u;break}}s.required&&(n[s.name]===null||n[s.name]==="")&&(i.some(l=>l.field===s.name)||i.push({field:s.name,code:"required"}))}return{item:n,problems:i}}var da=["electricity","gas","heat","internet","mobile","insurance","other"],ua=36,Me=60,fr=10,pa=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],fo=zt("offer.error",pa),ma=["previous_year","average","typed","fixed_only","unavailable"];function go(t){return!!(t&&da.includes(t))}function pn(t,r){return t==="gas"?r||"kWh":t==="electricity"||t==="heat"?"kWh":null}function gr(t){return{kind:t,basis:t==="base_fee"?"per_month":Ue(t)[0],taxed:!0,label:"",mode:"gross",text:"",open:!0}}function br(t){return{supplier:"",tariff:"",start:"",components:(pe(t).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(gr),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function At(t,r,e,n,i){let o=lt(t,e,n);return o.problem?(i.push({field:r,code:o.problem}),null):o.value}function mr(t,r,e,n=!1){if(t.trim()==="")return e.push({field:r,code:"required"}),null;let i=Te(t,n?"positive":"any");return i.problem&&e.push({field:r,code:i.problem}),i.value}function un(t,r,e,n){let i=st(t,100);return i.problem&&e.push({field:r,code:i.problem}),n&&i.value===null&&e.push({field:r,code:"required"}),i.value}function uo(t,r,e){let n=At(t.number,r,0,1200,e);return n===null?null:{number:n,unit:t.unit||"months"}}function mn(t,r){let e=[],n={};n.supplier=un(t.supplier,"supplier",e,!0);let i=un(t.tariff,"tariff",e,!1);i&&(n.tariff=i);let o=at(t.start);o.problem?e.push({field:"start",code:o.problem}):o.value!==null&&(n.start=o.value),t.components.length===0&&e.push({field:"components",code:"required"});let s=pe(r);n.components=t.components.map((p,h)=>{let f=`components[${h}]`;s.includes(p.kind)||e.push({field:f,code:"invalid_value"});let g={kind:p.kind,basis:p.basis,taxed:p.taxed};if(p.kind==="other_fixed"){let x=un(p.label,`${f}.label`,e,!1);x&&(g.label=x)}let b=mr(p.text,`${f}.amount`,e);return b!==null&&(p.mode==="gross"&&p.taxed?(g.gross=b,g.includes_tax=!0):g.net=b),g});let a=At(t.minimum_term,"minimum_term",0,Me,e);a!==null&&(n.minimum_term=a);let l=uo(t.notice_period,"notice_period",e);if(l&&(n.notice_period=l),n.renewal=t.renewal||"indefinite",n.renewal==="indefinite"){let p=uo(t.renewal_notice,"renewal_notice",e);p&&(n.renewal_notice=p)}if(n.renewal==="fixed"){let p=At(t.renewal_months,"renewal_months",1,1200,e);p!==null&&(n.renewal_months=p)}t.guarantee_type&&(n.guarantee_type=t.guarantee_type);let d=At(t.guarantee_months,"guarantee_months",0,Me,e);d!==null&&(n.guarantee_months=d),t.bonuses.length>fr&&e.push({field:"bonuses",code:"invalid_value"}),n.bonuses=t.bonuses.map((p,h)=>{let f=`bonuses[${h}]`,g={label:un(p.label,`${f}.label`,e,!0),amount:mr(p.amount,`${f}.amount`,e,!0)},b=At(p.after_months,`${f}.after_months`,0,Me,e);return b===null&&p.after_months.trim()===""&&e.push({field:`${f}.after_months`,code:"required"}),g.after_months=b,g});let u=null;if(t.consumption.trim()!==""){let p=mr(t.consumption,"consumption",e,!0);p!==null&&Number(p)>0&&(u=Number(p))}return{offer:n,consumption:u,problems:e}}function ha(t){let r=(t??"").split(".").filter(Boolean);r[0]==="offer"&&r.shift();let[e,n]=r;if(!e||e==="offer")return null;let i=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(i){let o=`${i[1]}[${i[2]}]`;return n?i[1]==="components"?["net","gross","includes_tax","amount"].includes(n)?`${o}.amount`:o:`${o}.${n}`:o}return e.replace(/\[\d+\]$/,"")}function bo(t){let r=new Map;for(let e of t){let n=ha(e.path),i=r.get(n)??[];i.push(e),r.set(n,i)}return r}function po(t,r){let e=M(t.first_year)??t;return{fixed:v(e.fixed),consumptionCosts:v(e.consumption_costs),total:v(e.total),termTotal:v(t.term_total)??r,guaranteeUntil:_(t.guarantee_until),daysBeyondGuarantee:W(t.days_beyond_guarantee),daysWithoutPrice:W(t.days_without_price)}}function fa(t){let r=M(t);return r?v(r.average):v(t)}function mo(t){if(t==null)return null;let r=v(t);if(r!==null)return{month:r,last:null};let e=M(t),n=v(e?.month);return e&&n!==null?{month:n,last:_(e.last)??_(e.date)}:null}function ga(t,r){let e=M(t)??{},n=Array.isArray(e.bonuses)?e.bonuses.reduce((i,o)=>i+(v(M(o)?.amount??o)??0),0):W(e.bonuses);return{month:v(e.month)??r+1,first:_(e.first),last:_(e.last),current:v(M(e.current)?.total??e.current),offer:v(M(e.offer)?.total??e.offer),bonuses:n,cumulative:v(e.cumulative??e.cumulative_saving)}}function ho(t,r,e){let n=t.filter(o=>o.month<=r);if(n.length<r)return null;let i=0;for(let o of n){let s=e(o);if(s===null)return null;i+=s}return i}function vo(t){let r=M(t)??{};if(r.valid===!1)return{valid:!1,findings:Array.isArray(r.findings)?r.findings:[]};let e=Array.isArray(r.months)?r.months.map(ga):[],n=Math.max(12,v(r.term_months)??12),i=M(r.basis)??{},o=M(r.current),s=M(r.offer)??{},a=M(r.switch)??{},l=M(a.special_cancellation),d=o?{...po(o,ho(e,n,h=>h.current)),contractKey:_(o.contract_key),supplier:_(o.supplier)??"",tariff:_(o.tariff),assumedPrices:o.assumed_prices===!0,assumedDays:W(o.assumed_days)}:null,u={...po(s,ho(e,n,h=>h.offer)),bonuses:(Array.isArray(s.bonuses)?s.bonuses:[]).map(h=>{let f=M(h)??{};return{label:_(f.label)??"",amount:v(f.amount)??0,expected:_(f.expected)}})},p=M(r.first_year)??{};return{valid:!0,today:_(r.today),currency:_(r.currency)??void 0,unit:_(r.unit),start:_(r.start)??"",firstYear:{first:_(p.first),last:_(p.last)},termMonths:n,horizonMonths:v(r.horizon_months)??Math.max(ua,n),basis:{source:_(i.source)??"unavailable",consumption:v(i.consumption),basisDays:fa(i.basis_days),scale:v(i.scale)},current:d,offer:u,savingPerYear:v(r.saving_per_year),bonusesInTerm:W(r.bonuses_in_term),savingOverTerm:v(r.saving_over_term),breakEven:mo(r.break_even),advantageEnds:mo(r.advantage_ends),complete:r.complete!==!1,months:e,switchDates:{currentEnd:_(a.current_end),lastCancelDay:_(a.last_cancel_day),earliestStart:_(a.earliest_start),gapDays:W(a.gap_days),overlapDays:W(a.overlap_days),specialCancellation:l?{key:_(l.key)??"",date:_(l.date)}:null,offerFirstEnd:_(a.offer_first_end),offerFirstCancelBy:_(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:M(r.contract)?r.contract:null}}function yo(t){return t===null?"none":t>=.005?"better":t<=-.005?"worse":"even"}function $o(t){return{current:t.current?.termTotal??null,offer:t.offer.termTotal===null?null:t.offer.termTotal-t.bonusesInTerm}}function xo(t,r){let e=[],n=q(r);if(t.current||e.push({key:"offer.mark.no_current",level:"info"}),!t.complete){let i=!1;t.current&&t.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:t.current.daysWithoutPrice,level:"warning"}),i=!0),t.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:t.offer.daysWithoutPrice,level:"warning"}),i=!0),n&&(t.basis.source==="fixed_only"||t.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),i=!0),i||e.push({key:"offer.mark.incomplete",level:"warning"})}if(t.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:t.current.assumedDays,level:"info"}),n)for(let[i,o]of[["current",t.current],["offer",t.offer]])!o||o.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${o.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${i}`,count:o.daysBeyondGuarantee,date:o.guaranteeUntil,level:"info"});return e}function _o(t,r){let e=ma.includes(t.basis.source)?t.basis.source:"unavailable";return e==="fixed_only"?q(r)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function wo(t){let r=t.switchDates,e=[];return t.current?(r.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:r.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),r.currentEnd&&e.push({key:"offer.switch.current_end",date:r.currentEnd})):e.push({key:"offer.switch.no_current"}),r.earliestStart&&e.push({key:"offer.switch.earliest_start",date:r.earliestStart}),e.push({key:"offer.switch.start",date:t.start}),r.gapDays>0&&e.push({key:"offer.switch.gap",count:r.gapDays}),r.overlapDays>0&&e.push({key:"offer.switch.overlap",count:r.overlapDays}),r.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:r.specialCancellation.date}),r.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:r.offerFirstCancelBy}),r.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:r.offerFirstEnd}),!r.offerFirstCancelBy&&!r.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function It(t){return Math.round(t*10)/10}function ko(t,r=720,e=240){let n=64,i=12,o=24,s=r-n-12,a=e-i-o,l=t.months,d=l.map(w=>w.cumulative).filter(w=>w!==null),u=Math.max(0,...d),p=Math.min(0,...d),h=Zt(u-p||1),f=Math.max(u>0?h:0,Math.ceil(u/h-1e-9)*h),g=Math.min(p<0?-h:0,Math.floor(p/h+1e-9)*h),b=f-g||h,x=a/b,C=w=>i+(f-w)*x,j=[];for(let w=g;w<=f+h/2;w+=h)j.push({value:It(w)||0,y:It(C(w))});let xe=Math.max(1,l.length),S=s/xe,U=w=>It(n+w*S+S/2),$=w=>l.findIndex(X=>X.month===w),R=t.breakEven?$(t.breakEven.month):-1;return{width:r,height:e,left:n,top:i,plotWidth:s,plotHeight:a,zero:It(C(0)),ticks:j,points:l.map((w,X)=>w.cumulative===null?null:{x:U(X),y:It(C(w.cumulative))}),bonuses:l.flatMap((w,X)=>w.bonuses>0?[{x:U(X),month:w.month}]:[]),labels:l.flatMap((w,X)=>w.month===1||w.month%6===0?[{x:U(X),month:w.month}]:[]),breakEven:R>=0?{x:U(R),month:l[R].month}:null}}var ba=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function hr(t){if(Array.isArray(t))return t.map(hr);let r=M(t);return r?Object.fromEntries(Object.entries(r).filter(([e])=>!ba.includes(e)).map(([e,n])=>[e,hr(n)])):t}function Co(t,r){let e=Et(t,r);return e!==null&&!t.contracts[e].end}function So(t){return L(t,-1)}function Ro(t,r,e,n){let i=t,o=Et(t,e);return o!==null&&n&&!t.contracts[o].end&&(i=P(t),i.contracts[o].end=n),ge(i,{kind:"contract",index:-1},hr(P(r)))}function Eo(t){return qe(t,Me)}function To(t){return t.pending?"computing":t.inputProblems>0?t.ownProblems>0?"findings":"incomplete_form":t.findings>0?"findings":t.shown&&!t.current?"outdated":null}var va=/^([^[\]]+)((?:\[\d+\])*)$/;function vr(t){let r=[];for(let e of t.split(".")){if(e==="")continue;let n=va.exec(e);if(!n){r.push({name:e});continue}let i=[...n[2].matchAll(/\[(\d+)\]/g)].map(o=>Number(o[1]));if(i.length===0)r.push({name:n[1]});else{r.push({name:n[1],index:i[0]});for(let o of i.slice(1))r.push({name:"",index:o})}}return r}var hn=Object.fromEntries(Object.entries(ot).map(([t,r])=>[r,t])),ya=new Set(["net","gross","includes_tax"]);function Mo(t){if(t.length===0)return null;let[r,e]=t;if(r.name==="components"&&r.index!==void 0){if(!e)return`components[${r.index}]`;let n=ya.has(e.name)?"amount":e.name;return`components[${r.index}].${n}`}return r.name}function fn(t){let r=vr(t),[e,n]=r;if(!e||e.index===void 0||!(e.name in hn))return{ref:null,field:e?e.name:null};let i=hn[e.name];if(i==="contract"&&n&&n.index!==void 0&&n.name in hn){let o=hn[n.name];if(o!=="contract"&&o!=="tax_period"&&o!=="conversion_period")return{ref:{kind:o,contract:e.index,index:n.index},field:Mo(r.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Mo(r.slice(1))}:{ref:null,field:e.name}}function Do(t){let r=new Map,e=[];for(let n of t){let{ref:i}=fn(n.path??"");if(i===null){e.push(n);continue}let o=Tt(i),s=r.get(o)??[];s.push(n),r.set(o,s)}return{byItem:r,general:e}}function Io(t){let r=new Map;for(let e of t){let{field:n}=fn(e.path??""),i=r.get(n)??[];i.push(e),r.set(n,i)}return r}function gn(t,r,e=!1){let n=Tt(r);if(t.byItem.has(n))return!0;if(!e||r.kind!=="contract")return!1;let i=`contract:${r.index}/`;for(let o of t.byItem.keys())if(o.startsWith(i))return!0;return!1}var $a=12;function Fo(t,r,e){let n=sr(t),i=qe(e,$a),o=n.map($=>{let R=t.contracts[$],w=Y(R);return{index:$,start:R.start,end:w??er(i,R.start)??i,openEnded:!w,supplier:R.supplier??"",tariff:R.tariff??null,outcome:R.outcome??null,guarantee:R.guarantee_until??null}}),s=[];for(let $ of o)s.push($.start,$.end);let a=new Map;t.contracts.forEach(($,R)=>$.contract_key&&a.set($.contract_key,R));let l=new Map;t.contracts.forEach(($,R)=>$.contract_id&&l.set($.contract_id,R));let d=r.filter($=>!!$.date);for(let $ of d)s.push($.date);let u=Pi(...s)??e,p=er(...s,L(u,30))??L(e,30),h=Math.max(1,rn(u,p)+1),f=$=>Ao(rn(u,$)/h*100),g=($,R)=>Ao((rn($,R)+1)/h*100,.4),b=o.map($=>({index:$.index,start:$.start,end:$.end,openEnded:$.openEnded,left:f($.start),width:g($.start,$.end),supplier:$.supplier,tariff:$.tariff,outcome:$.outcome})),x=[];for(let $=1;$<o.length;$+=1){let R=o[$-1];if(R.openEnded)continue;let w=L(R.end,1),X=L(o[$].start,-1);w<=X&&x.push({first:w,last:X,left:f(w),width:g(w,X)})}let C=[];for(let $ of o)$.guarantee&&C.push({kind:"guarantee",date:$.guarantee,left:f($.guarantee),contract:$.index});for(let $ of d){let R=($.contract_id&&l.get($.contract_id))??($.contract_key&&a.get($.contract_key))??null;C.push({kind:$.kind,date:$.date,left:f($.date),contract:typeof R=="number"?R:null,key:$.key,state:$.state})}let j=[],xe=Number(u.slice(0,4))+1,S=Number(p.slice(0,4)),U=Math.max(1,Math.ceil((S-xe+1)/12));for(let $=xe;$<=S;$+=U)j.push({label:String($),left:f(`${$}-01-01`)});return{from:u,to:p,bars:b,gaps:x,marks:C,ticks:j,today:e>=u&&e<=p?f(e):null,todayDate:e}}function Ao(t,r=0){return Math.min(100,Math.max(r,Math.round(t*100)/100))}var bn=class{constructor(r){this.saving=!1;this.queued=[];this.stale=!1;this.base=r}get revision(){return this.base}get isStale(){return this.stale}onMessage(r){return this.saving?(this.queued.push(r),this.stale):(r!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(r){let e=this.base;return this.saving=!1,this.base=r,this.queued.some(n=>n!==r&&n!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let r=this.queued;this.queued=[];for(let e of r)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var De=class{constructor(r){this.timer=null;this.sequence=0;this.answered="";this.running=0;this.request=r.request,this.onResult=r.onResult,this.onError=r.onError??(()=>{}),this.delay=r.delay??500,this.keyOf=r.keyOf??null}get answeredKey(){return this.answered}get pending(){return this.timer!==null||this.running>0}schedule(r){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(r)},this.delay)}async now(r){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let n=await this.request(r);return e===this.sequence&&this.answer(r,n),n}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(r){let e=this.sequence;this.running+=1;try{let n=await this.request(r);e===this.sequence&&this.answer(r,n)}catch(n){e===this.sequence&&this.onError(n)}finally{this.running-=1}}answer(r,e){this.keyOf&&(this.answered=this.keyOf(r)),this.onResult(e)}};var xa=3e4,_a=3e5,vn=class{constructor(r){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenWs=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=r,r.addController(this),this.validator=new De({request:e=>(this.validating=!0,this.changed(),ri(this.host.ws,this.host.serviceId,dr(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??ke()}hostConnected(){this.host.ws&&this.subscribe()}hostUpdate(){this.host.ws!==this.seenWs&&this.host.ws&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenWs=this.host.ws}hostDisconnected(){this.validator.cancel();let r=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,r&&Promise.resolve(r()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let r=this.host.serviceId,e=++this.loadSequence;this.loadedId=r,this.validator.cancel(),this.loadError=null,this.changed();try{let[n,i]=await Promise.all([ni(this.host.ws,r),Vt(this.host.ws).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=n,this.balance=sn(i?.services?.find(o=>o.service_id===r)?.balance),this.original=eo(n.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new bn(n.revision),this.changed(),!0)}catch(n){return e!==this.loadSequence||(this.loadError=n??new Error("unknown"),this.changed()),!1}}setDraft(r){this.draft=r,this.candidate=null,this.dirty=Qi(this.original,r),this.dirty?this.validator.schedule(r):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(r){this.candidate=r,this.validator.schedule(r)}dropCandidate(){let r=this.candidate!==null;this.candidate=null,!(!r||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let r=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),r===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),r===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let r=this.tracker;this.saving=!0,this.changed(),r.startSave();try{let e=await ii(this.host.ws,this.host.serviceId,dr(this.draft),r.revision);return e.saved?(r.saved(e.revision),{kind:"saved",stale:r.isStale}):(r.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return qn(e)==="stale"?(r.rejectedStale(),this.stale=!0,{kind:"stale"}):(r.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let r=await ai(this.host.ws,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=r,this.subscribeFailures=0):Promise.resolve(r()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let r=Math.min(xa*2**this.subscribeFailures,_a);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.ws&&this.subscribe()},r)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let r=this.host.ws?.connection;!r||r===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),r.addEventListener?.("ready",this.onReady),this.readyConnection=r)}};function Po(t){return(t.advances??[]).length>0||!!t.billing_first_end}var wa=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],$n=zt("billing.error",wa);function ka(t,r){return`${t}.bill_check.${r.replace(/-/g,"")}`}function Oo(t){let r=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(t.key??"");return r?`${r[1]}-${r[2]}-${r[3]}`:nt(t.effective)?t.effective:null}function Lo(t,r,e,n){let i=t.contracts[r];if(!i)return{periods:[],unmatched:[]};let o=i.bills??[],s=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(s.map(u=>u.end)),l=s.map(u=>{let p=i.contract_key?ka(i.contract_key,u.end):null,h=p?n.find(g=>g.key===p):void 0,f=o.findIndex(g=>g.period_end===u.end);return{start:u.start,end:u.end,check:h?h.state??(h.completed?"completed":"open"):null,bill:f<0?null:f}}),d=o.map((u,p)=>({bill:u,i:p})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,p)=>u.bill.period_end<p.bill.period_end?1:u.bill.period_end>p.bill.period_end?-1:u.i-p.i).map(({i:u})=>u);return{periods:l,unmatched:d}}function Bo(t,r){let e=t.contracts.findIndex(n=>r.contract_id&&n.contract_id===r.contract_id||r.contract_key&&n.contract_key===r.contract_key);return e<0?null:e}var Ca=["period_end","billed_from","billed_to","issued","new_advance_from"],No=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function xr(t){return t.category==="gas"&&t.gasUnit==="m³"}function _r(t,r="."){let e=t.balance===null||t.balance===void 0?"":String(t.balance),n=e.startsWith("-");return{period_end:t.period_end??"",billed_from:t.billed_from??"",billed_to:t.billed_to??"",issued:t.issued??"",consumption:be(t.consumption,r),consumption_unit:t.consumption_unit==="kWh"?"kWh":"m3",total:be(t.total,r),credits:be(t.credits,r),advances:be(t.advances,r),balance:be(n?e.slice(1):e,r),direction:e===""?"":n?"back_payment":"refund",new_advance:be(t.new_advance,r),new_advance_from:t.new_advance_from??"",source_ref:t.source_ref??""}}function ye(t,r,e,n){if(n==null&&!(e in r)){delete t[e];return}t[e]=n??null}function Uo(t,r,e){let n=t,i=P(t),o=[],s=(b,x)=>{o.some(C=>C.field===b)||o.push({field:b,code:x})},a=(b,x)=>(x.problem&&s(b,x.problem),x.value);for(let b of Ca){let x=a(b,at(r[b]));b==="period_end"?i[b]=x??"":ye(i,n,b,x)}r.period_end.trim()===""&&s("period_end","required");let l=(b,x,C)=>a(b,Te(x,C)),u=q(e.category)?l("consumption",r.consumption,"min0"):null;ye(i,n,"consumption",ct(n.consumption,u)),xr(e)&&u!==null?ye(i,n,"consumption_unit",r.consumption_unit==="kWh"?"kWh":n.consumption_unit?"m3":null):ye(i,n,"consumption_unit",null);let p=l("total",r.total,"min0");i.total=ct(n.total,p)??"",r.total.trim()===""&&s("total","required"),ye(i,n,"credits",ct(n.credits,l("credits",r.credits,"min0"))),ye(i,n,"advances",ct(n.advances,l("advances",r.advances,"min0")));let h=l("balance",r.balance,"min0");h!==null&&r.direction===""&&s("balance","direction_required");let f=h!==null&&/^0*(\.0*)?$/.test(h),g=h===null?null:r.direction==="back_payment"&&!f?`-${h}`:h;return ye(i,n,"balance",ct(n.balance,g)),ye(i,n,"new_advance",ct(n.new_advance,l("new_advance",r.new_advance,"positive"))),ye(i,n,"source_ref",a("source_ref",st(r.source_ref,200))),{bill:i,problems:o}}function ct(t,r){return r===null||typeof t!="string"&&typeof t!="number"?r:Gi(String(t),r)===0?String(t):r}function qo(t){return t===null?null:t==="consumption_unit"?"consumption":No.includes(t)&&t!=="bill_id"?t:null}function Ho(t){let r=new Map;for(let e of t){let n=vr(e.path??""),i=n[0]?.name==="bill"?n.slice(1):n,o=qo(i[0]?.name??null),s=r.get(o)??[];s.push(e),r.set(o,s)}return r}function Wo(t){let r=new Map;for(let[e,n]of t){let i=qo(e);r.set(i,[...r.get(i)??[],...n])}return r}function wr(t){let r={},e=t;for(let n of No){let i=e[n];i!=null&&i!==""&&(r[n]=i)}return r}function zo(t,r,e,n){let i=wr(t),o=JSON.stringify(i),s=!!e&&r.length===0&&o!==n;return{key:o,request:s?i:null}}function yn(t){let r=M(t);if(!r)return null;let e=v(r.amount);return e===null?null:{amount:e,percent:v(r.percent)}}function xn(t){let r=M(t)??{};if(r.valid===!1)return{valid:!1,findings:Array.isArray(r.findings)?r.findings:[]};let e=M(r.period),n=M(r.range),i=M(r.own)??{},o=M(r.bill)??{},s=M(r.deviation)??{},a=_(o.consumption_unit);return{valid:!0,today:_(r.today),currency:_(r.currency)??void 0,unit:_(r.unit),period:e?{start:_(e.start),end:_(e.end),matched:e.matched!==!1}:null,range:n&&(_(n.first)||_(n.last))?{first:_(n.first),last:_(n.last),billedDates:n.billed_dates===!0}:null,own:{consumption:v(i.consumption),consumptionKwh:v(i.consumption_kwh),costs:v(i.costs),costsAtBilled:v(i.costs_at_billed_consumption),scale:v(i.scale),scaleRefused:i.scale_refused===!0,advances:v(i.advances),instalments:v(i.instalments),credits:v(i.credits),balance:v(i.balance),balanceAtBilled:v(i.balance_at_billed_consumption),days:v(i.days),daysWithoutPrice:v(i.days_without_price)??0,daysWithoutMeter:v(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:v(o.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:v(o.consumption_in_unit),total:v(o.total),credits:v(o.credits),advances:v(o.advances),balance:v(o.balance),balanceDerived:o.balance_derived===!0},deviation:{consumption:yn(s.consumption),total:yn(s.total),advances:yn(s.advances),balance:yn(s.balance),consumptionEffect:v(s.consumption_effect),priceEffect:v(s.price_effect)}}}function Vo(t,r){let e=[];return(q(r)||t.bill.consumption!==null||t.own.consumption!==null)&&e.push({key:"consumption",bill:t.bill.consumptionInUnit??(t.bill.consumptionUnit?null:t.bill.consumption),own:t.own.consumption,deviation:t.deviation.consumption,quantity:!0}),e.push({key:"total",bill:t.bill.total,own:t.own.costs,deviation:t.deviation.total,quantity:!1}),t.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:t.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:t.bill.credits,own:t.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:t.bill.advances,own:t.own.advances,deviation:t.deviation.advances,quantity:!1}),e.push({key:"balance",bill:t.bill.balance,own:t.own.balanceAtBilled??t.own.balance,deviation:t.deviation.balance,quantity:!1}),e}function Ko(t){let r=[];return(t.period===null||!t.period.matched)&&r.push({key:"unmatched"}),t.range===null&&r.push({key:"no_range"}),t.own.daysWithoutPrice>0&&r.push({key:t.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:t.own.daysWithoutPrice}}),t.own.daysWithoutMeter>0&&r.push({key:t.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:t.own.daysWithoutMeter}}),!t.own.complete&&t.own.daysWithoutPrice===0&&t.own.daysWithoutMeter===0&&t.range!==null&&r.push({key:"incomplete"}),t.bill.balanceDerived&&r.push({key:"balance_derived"}),t.own.scaleRefused&&r.push({key:"scale_refused"}),r}function Sa(t,r){let e=t==null?null:G(String(t)),n=r==null?null:G(String(r));return e!==null&&n!==null&&Se(e)===Se(n)}function Ra(t,r){let e=null;for(let n of t.advances??[])n.valid_from&&n.valid_from<=r&&(e===null||n.valid_from>e.valid_from)&&(e=n);return e}function Ea(t,r){if(!r?.valid_from||!nt(r.valid_from))return t;let e=Number(r.valid_from.slice(8,10)),[n,i]=t.split("-").map(Number),o=new Date(Date.UTC(n,i,0)).getUTCDate();return`${t.slice(0,8)}${String(Math.min(e,o)).padStart(2,"0")}`}function _n(t,r,e){let n=e.new_advance,i=e.new_advance_from;if(!n||!i||!nt(i))return{state:"none",contract:null,advance:null};let o=ln(t,i);if(o===null)return{state:"no_contract",contract:null,advance:null};let s=t.contracts[r],a=s?Ra(s,e.period_end):null,l={valid_from:Ea(i,a),amount:String(n),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},d=i.slice(0,7);return{state:(t.contracts[o].advances??[]).some(p=>p.valid_from?.slice(0,7)===d&&Sa(p.amount,n))?"taken":"ready",contract:o,advance:l}}function jo(t,r,e,n){if(!t)return null;if(!t.range)return r("billing.compare.no_own");let i=(l,d)=>l.percent===null?d:`${d} (${we(l.percent,e)})`,o=[],s=t.deviation.balance;s&&s.amount!==null&&o.push(r("billing.compare.line_balance",{amount:i(s,Q(s.amount,t.currency??n,e))}));let a=t.deviation.consumption;if(a&&a.amount!==null){let l=a.amount,d=Z(Math.abs(l),t.unit,e),u=Math.abs(l)<1e-9?d:`${l>0?"+":"−"}${d}`;o.push(r("billing.compare.line_consumption",{amount:i(a,u)}))}return o.length?o.join(" · "):r("billing.compare.line_none")}function Go(t){return t.contractSaved?t.pending?"comparing":t.shown&&!t.current?"outdated":!t.shown&&!t.failed?"waiting":null:"contract_unsaved"}function Yo(t,r,e){let n=(t.contracts[r]?.bills??[])[e];if(!n)return null;let i=_n(t,r,n);if(i.state!=="ready"||i.contract===null||!i.advance)return null;let{data:o,ref:s}=ge(t,{kind:"advance",contract:i.contract,index:-1},i.advance);return{data:o,ref:s,contract:i.contract}}function Xo(t,r,e){let n=t.contracts[r];return!!(n?.contract_id&&(n.bills??[])[e])}async function Jo(t,r,e,n,i){let o=e.contracts[n],s=(o.bills??[])[i];try{let a=xn(await Kt(t,r,o.contract_id,wr(s)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function Qo(t,r){let e=t.t,n=t.draft,i=n.contracts[r.ref.contract??-1];return c`<household-contracts-bill-form
    .ws=${r.ws}
    .serviceId=${r.serviceId}
    .contractId=${i?.contract_id??null}
    .item=${r.item}
    .context=${{category:n.category,gasUnit:r.gasUnit}}
    .findings=${r.findings}
    .t=${e}
    .locale=${t.locale}
    .decimalSign=${r.decimalSign}
    .currency=${t.currency}
    .unit=${pn(n.category,r.gasUnit)}
    .today=${t.today}
    .heading=${r.heading}
    .submitLabel=${e("action.apply")}
    @hc-form-input=${r.onInput}
    @hc-form-submit=${r.onSubmit}
    @hc-form-cancel=${r.onClose}
  ></household-contracts-bill-form>`}function Zo(t,r,e,n,i){let o=t.t,s={kind:"bill",contract:r,index:e},a=()=>n.error?c`<p class="error-text" role="alert">${B(n.error,o,$n)}</p>`:n.findings?c`<p class="error-text" role="alert">${o("billing.compare.invalid")}</p>
        <ul>${n.findings.map(l=>c`<li>${l.message||l.code}</li>`)}</ul>`:n.result?c`<household-contracts-bill-comparison
      .view=${n.result}
      .category=${t.draft.category}
      .t=${o}
      .locale=${t.locale}
      .currency=${t.currency}
    ></household-contracts-bill-comparison>`:c`<p class="muted" role="status">${o("billing.status.comparing")}</p>`;return c`<household-contracts-dialog open wide .heading=${o("billing.compare.heading",{bill:t.describe(s)})} .t=${o} @hc-dialog-cancel=${i}>
    ${a()}
    <button slot="footer" class="primary" @click=${i}>${o("billing.action.close")}</button>
  </household-contracts-dialog>`}var Ft=8,Ta=0,kr=class extends E{constructor(){super();this.uid=`m${Ta+=1}`;this.focusOnOpen="first";this.onOutside=e=>{e.composedPath().includes(this)||this.close(!1)};this.onViewport=()=>this.close(!1);this.items=[],this.label="",this.open=!1}static{this.properties={items:{attribute:!1},label:{type:String},open:{state:!0}}}static{this.styles=[I,k`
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
        max-width: min(320px, calc(100vw - ${2*Ft}px));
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
      >${F(Ui)}</button>
      <div
        id="${this.uid}-menu"
        class="popup"
        role="menu"
        aria-label=${this.label}
        popover=${e?"manual":m}
        ?hidden=${!this.open}
        @keydown=${this.onMenuKey}
      >
        ${this.items.map((n,i)=>{let o=n.disabled&&n.reason?`${this.uid}-r${i}`:null;return c`<button
            type="button"
            role="menuitem"
            class=${n.danger?"danger":""}
            tabindex="-1"
            aria-disabled=${n.disabled?"true":"false"}
            aria-describedby=${o??m}
            @click=${()=>this.choose(n)}
          >
            <span class="item-label">${n.label}</span>
            ${o?c`<span class="reason" id=${o}>${n.reason}</span>`:m}
          </button>`})}
      </div>`}updated(e){if(!e.has("open"))return;let n=this.popup();if(n)if(this.open){n.showPopover&&!n.matches(":popover-open")&&n.showPopover(),this.place(n);let i=this.menuItems();(this.focusOnOpen==="last"?i[i.length-1]:i[0])?.focus(),window.addEventListener("pointerdown",this.onOutside,!0),window.addEventListener("resize",this.onViewport),window.addEventListener("scroll",this.onViewport,!0)}else n.hidePopover&&n.matches(":popover-open")&&n.hidePopover(),this.unlisten()}disconnectedCallback(){this.unlisten(),super.disconnectedCallback()}unlisten(){window.removeEventListener("pointerdown",this.onOutside,!0),window.removeEventListener("resize",this.onViewport),window.removeEventListener("scroll",this.onViewport,!0)}popup(){return this.renderRoot.querySelector(".popup")}trigger(){return this.renderRoot.querySelector(".trigger")}menuItems(){return[...this.renderRoot.querySelectorAll('[role="menuitem"]')]}place(e){let n=this.trigger()?.getBoundingClientRect();if(!n)return;let i=e.offsetWidth,o=e.offsetHeight,s=Math.max(Ft,Math.min(n.right-i,window.innerWidth-i-Ft)),a=n.bottom+4,l=a+o>window.innerHeight-Ft?Math.max(Ft,n.top-o-4):a;e.style.left=`${Math.round(s)}px`,e.style.top=`${Math.round(l)}px`}toggle(){this.open?this.close(!0):this.show("first")}show(e){this.focusOnOpen=e,this.open=!0}close(e){this.open&&(this.open=!1,e&&this.trigger()?.focus())}choose(e){e.disabled||(this.close(!0),e.run())}onTriggerKey(e){(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.show(e.key==="ArrowUp"?"last":"first"))}onMenuKey(e){let n=this.menuItems(),i=n.indexOf(this.renderRoot.querySelector('[role="menuitem"]:focus')),o=-1;switch(e.key){case"ArrowDown":o=(i+1)%n.length;break;case"ArrowUp":o=(i-1+n.length)%n.length;break;case"Home":o=0;break;case"End":o=n.length-1;break;case"Escape":e.preventDefault(),e.stopPropagation(),this.close(!0);return;case"Tab":this.close(!1);return;default:return}e.preventDefault(),n[o]?.focus()}};D("household-contracts-menu",kr);function le(t,r,e=[]){let n=t.t;return[{label:n("action.edit"),run:()=>t.open(r)},...e,{label:n("action.delete"),run:()=>t.ask({type:"delete",ref:r}),danger:!0}]}function te(t,r){return`${t.t("common.actions")}: ${t.describe(r)}`}function wn(t,r){return t.length?c`<household-contracts-menu .items=${t} label=${r}></household-contracts-menu>`:m}function ne(t,r,e){return t.narrow?Da(e):Ma(t,r,e)}function Ma(t,r,e){return c`<div class="table-wrap"><table>
    <thead><tr>
      ${r.map(n=>c`<th class=${n.num?"num":""}>${n.hidden?c`<span class="visually-hidden">${n.label}</span>`:n.label}</th>`)}
      <th><span class="visually-hidden">${t.t("common.actions")}</span></th>
    </tr></thead>
    <tbody>
      ${e.map(n=>c`<tr class=${n.cls}>
        ${n.cells.map((i,o)=>{let a=o===n.cells.length-1&&n.span?n.span:1;return c`<td class=${r[o]?.num?"num":""} colspan=${a>1?a:m}>${i}</td>`})}
        <td class="actions-cell">${wn(n.actions,n.actionsLabel)}</td>
      </tr>`)}
    </tbody>
  </table></div>`}function Da(t){return c`<ul class="cards">
    ${t.map(r=>{let e=c`<span class="card-primary">${r.primary}</span>
        ${r.secondary?c`<span class="card-secondary">${r.secondary}</span>`:m}`;return c`<li class="list-card ${r.cls}">
        ${r.open?c`<button type="button" class="card-main" @click=${r.open}>${e}</button>`:c`<div class="card-main">${e}</div>`}
        ${wn(r.actions,r.actionsLabel)}
      </li>`})}
  </ul>`}function Ke(t){return oe(t.supplier,t.tariff)}function kn(t){return t.state?t.state:t.completed?"completed":"open"}function A(t,r){return c`<div><dt>${t}</dt><dd>${r}</dd></div>`}function Ie(t,r){return t.map((e,n)=>({key:r(e)??"",index:n})).sort((e,n)=>e.key<n.key?-1:e.key>n.key?1:e.index-n.index).map(e=>e.index)}function ce(t,r,e=!1){return[gn(r,t)?"has-findings":"",e?"inactive":""].join(" ").trim()}function re(t,r,e,n,i){return c`<div class="section-head">
    <h3 id=${r}>${e}</h3>
    ${n?c`<button class="small" @click=${n}>${i??t.t("action.add")}</button>`:m}
  </div>`}function es(t,r,e,n){let i=t.t,o=t.draft?ln(t.draft,t.today)===e:!1;return c`<div class="section" role="region" aria-labelledby="bi-h">
    ${re(t,"bi-h",i("section.billing"))}
    <dl class="terms">
      ${A(i("field.billing_first_end"),r.billing_first_end?y(r.billing_first_end,t.locale):i("billing.from_start"))}
      ${A(i("field.billing_months"),String(r.billing_months??12))}
      ${A(i("billing.last_day"),Y(r)?y(Y(r),t.locale):i("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${()=>t.open({kind:"contract",index:e},!1,void 0,["billing"])}>${i("action.edit_billing")}</button></div>
    ${o&&t.balance?Ia(t,t.balance):m}
    ${Aa(t,r,e,n)}
  </div>`}function Ia(t,r){let e=t.t,n=t.locale,i=t.currency,o=t.draft?.category??"other",s=a=>We(a,o,e,i,n);return c`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${e("billing.balance.title")}</h4>
      ${r.warning?c`<span class="badge warning">${e(`billing.warning.${r.warning}`)}</span>`:m}
    </div>
    <dl class="terms">
      ${A(e("billing.balance.expected"),s(r.balance))}
      ${A(e("billing.balance.range"),r.low!==null&&r.high!==null?e("billing.balance.between",{low:s(r.low),high:s(r.high)}):e("billing.balance.no_range"))}
      ${A(e("billing.balance.period"),`${y(r.periodStart,n)} – ${y(r.periodEnd,n)}`)}
      ${A(e("billing.balance.advances"),T(r.advances,i,n))}
      ${A(e("billing.balance.threshold"),r.threshold===null?e("billing.balance.warning_off"):T(r.threshold,i,n))}
      ${A(e("billing.balance.drift"),r.drift===null?e("billing.balance.no_drift"):we(r.drift,n)||"0 %")}
      ${A(e("billing.balance.projection"),`${e(`billing.projection.${r.projection??"unavailable"}`)}${r.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`)}
    </dl>
    <p class="muted fine-print">${e("billing.balance.note")}</p>
  </div>`}function Aa(t,r,e,n){let i=t.t,o=t.draft,s=r.bills??[];if(!Po(r)&&s.length===0)return m;let a=Lo(o,e,t.result?.billing_periods??[],t.result?.deadlines??[]),l=t.locale,d=t.currency,u=(f="")=>t.open({kind:"bill",contract:e,index:-1},!0,{period_end:f,total:""}),p=(f,g,b,x)=>{let C=s[f],j={kind:"bill",contract:e,index:f},xe=!(C.balance===null||C.balance===void 0||C.balance===""),S=We(C.balance,o.category,i,d,l,6),U=T(C.total,d,l,6),{items:$,badge:R}=Fa(t,e,f),w=x?c`<span class="badge warning">${i("billing.bills.unmatched")}</span>`:m;return{key:`b${f}`,cls:ce(j,n),cells:[c`${g} ${w}`,c`${b} ${R}`,U,S],primary:`${g} · ${U}`,secondary:c`${b}${xe?` · ${i("billing.bills.balance")} ${S}`:""} ${w} ${R}`,open:()=>t.open(j),actions:$,actionsLabel:te(t,j)}},h=[...a.periods.map(f=>{let g=`${y(f.start,l)} – ${y(f.end,l)}`,b=f.check?i(`deadline_state.${f.check}`):"–";if(f.bill!==null)return p(f.bill,g,b,!1);let x=c`<span class="muted">${i("billing.bills.no_bill")}</span>`;return{key:`p${f.end}`,cls:"",cells:[g,b,x],span:2,primary:g,secondary:c`${b} · ${x}`,actions:[{label:i("billing.action.record"),run:()=>u(f.end)}],actionsLabel:`${i("common.actions")}: ${g}`}}),...a.unmatched.map(f=>p(f,i("billing.bills.ending",{date:y(s[f].period_end,l)}),"–",!0))];return c`<div class="subsection" role="group" aria-labelledby="bills-h">
    <div class="section-head">
      <h4 id="bills-h">${i("billing.bills.title")}</h4>
      <button class="small" @click=${()=>u()}>${i("billing.action.record")}</button>
    </div>
    ${h.length===0?c`<p class="muted flush">${i("billing.bills.none")}</p>`:ne(t,[{label:i("billing.bills.period")},{label:i("billing.bills.check")},{label:i("billing.bills.total"),num:!0},{label:i("billing.bills.balance"),num:!0}],h)}
    ${a.unmatched.length?c`<p class="muted fine-print">${i("billing.bills.unmatched_hint")}</p>`:m}
  </div>`}function Fa(t,r,e){let n=t.t,i=t.draft,o=i.contracts[r],s=(o.bills??[])[e],a={kind:"bill",contract:r,index:e},l=_n(i,r,s),d=[{label:n("billing.action.compare"),run:()=>t.compare(r,e),disabled:!o.contract_id,reason:o.contract_id?void 0:n("billing.status.contract_unsaved")}];l.state!=="none"&&d.push({label:n("billing.action.take"),run:()=>t.takeAdvance(r,e),disabled:l.state!=="ready",reason:l.state==="no_contract"?n("billing.take.no_contract"):l.state==="taken"?n("billing.take.taken"):void 0});let u=l.state==="taken"?c`<span class="badge success">${n("billing.take.taken")}</span>`:l.state==="no_contract"?c`<span class="badge">${n("billing.take.no_contract_short")}</span>`:m;return{items:le(t,a,d),badge:u}}function ts(t,r){if(r.kind!=="bill_check"||kn(r)!=="open"||!t.draft)return[];let e=Bo(t.draft,r),n=Oo(r);return e===null||!n||(t.draft.contracts[e].bills??[]).some(i=>i.period_end===n)?[]:[{label:t.t("billing.action.record"),run:()=>{t.select(e),t.open({kind:"bill",contract:e,index:-1},!0,{period_end:n,total:""})}}]}function ns(t,r,e,n){let i=t.t,o={kind:"contract",index:e},s=t.locale,a=d=>d?`${d.number} ${i(d.number===1?`unit_one.${d.unit}`:`unit.${d.unit}`)}`:"–",l=r.first_term_end?y(r.first_term_end,s):r.minimum_term?r.minimum_term===1?i("contract.month_one"):i("contract.months",{count:r.minimum_term}):"–";return c`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${Ke(r)}</h2>
        <span class="muted">${r.contract_key??i("contract.new_key")}</span>
        ${gn(n,o)?c` <span class="badge error">${i("findings.badge")}</span>`:m}
        ${r.outcome?c` <span class="badge">${i(`outcome.${r.outcome}`)}</span>`:m}
      </div>
      <div class="actions">
        <button @click=${()=>t.open(o)}>${i("action.edit_contract")}</button>
        ${wn([{label:i("action.follow_up"),run:()=>t.followUp(e)},{label:i("action.delete_contract"),run:()=>t.ask({type:"delete",ref:o}),danger:!0}],te(t,o))}
      </div>
    </div>
    <dl class="terms">
      ${A(i("field.start"),y(r.start,s))}
      ${A(i("field.end"),r.end?y(r.end,s):i("contract.open_ended"))}
      ${A(i("field.renewal"),i(`option.renewal.${r.renewal}`))}
      ${A(i("contract.term"),l)}
      ${A(i("field.notice_period"),a(r.notice_period))}
      ${r.renewal==="indefinite"?A(i("field.renewal_notice"),a(r.renewal_notice)):m}
      ${r.renewal==="fixed"?A(i("field.renewal_months"),String(r.renewal_months??"–")):m}
      ${A(i("contract.guarantee"),r.guarantee_until?`${r.guarantee_type?i(`option.guarantee_type.${r.guarantee_type}`)+", ":""}${i("common.until_date",{date:y(r.guarantee_until,s)})}`:"–")}
      ${A(i("field.special_preset"),r.special_preset?i(`option.special_preset.${r.special_preset}`):i("option.category_default"))}
      ${r.source_ref?A(i("field.source_ref"),r.source_ref):m}
    </dl>
    ${Pa(t,r,e,n)} ${Oa(t,r,e,n)}
    ${La(t,r,e,n)} ${Ba(t,r,e,n)}
    ${es(t,r,e,n)}
  </section>`}function Pa(t,r,e,n){let i=t.t,o=t.draft?.tax_periods??[],s=t.locale,a=Ie(r.price_periods,l=>l.valid_from).map(l=>{let d=r.price_periods[l],u={kind:"price_period",contract:e,index:l},p=Yi(r,d.valid_from),h=it(o,d.valid_from),f=p?c`<span class="badge">${i("common.inactive")}</span>`:m,g=d.components.map(x=>{let C=Re(x,h);return{label:`${x.kind==="other_fixed"&&x.label?x.label:i(`option.component_kind.${x.kind}`)}, ${i(`option.basis.${x.basis}`)}`,gross:C.gross===null?"–":H(C.gross,s),net:C.net===null?"–":H(ze(C.net),s),untaxed:x.taxed===!1}}),b=`${y(d.valid_from,s)} – ${d.valid_to?y(d.valid_to,s):"…"}`;return{key:String(l),cls:ce(u,n,p),cells:[c`${y(d.valid_from,s)} ${f}`,d.valid_to?y(d.valid_to,s):"–",c`<ul class="components">
          ${g.map(x=>c`<li>${x.label}: ${i("price.gross")} ${x.gross} / ${i("price.net")} ${x.net}
            ${x.untaxed?c`<span class="badge">${i("price.untaxed")}</span>`:m}</li>`)}
        </ul>`],primary:b,secondary:c`${g.map((x,C)=>c`${C?c`<br />`:m}${x.label}: ${x.gross} ${i("price.gross_short")}${x.untaxed?` (${i("price.untaxed")})`:""}`)}
        ${p?c`<br />${f}`:m}`,open:()=>t.open(u),actions:le(t,u,[{label:i("action.copy"),run:()=>t.ask({type:"copy_period",ref:u})}]),actionsLabel:te(t,u)}});return c`<div class="section" role="region" aria-labelledby="pp-h">
    ${re(t,"pp-h",i("section.price_periods"),()=>t.open({kind:"price_period",contract:e,index:-1},!0),i("action.add_price_period"))}
    ${a.length===0?c`<p class="muted">${i("common.none")}</p>`:ne(t,[{label:i("field.valid_from")},{label:i("field.valid_to")},{label:i("field.components")}],a)}
  </div>`}function Oa(t,r,e,n){let i=t.t,o=t.locale,s=Ie(r.notices,a=>a.effective).map(a=>{let l=r.notices[a],d={kind:"notice",contract:e,index:a},u=l.special_cancellation===!0?i("option.yes"):l.special_cancellation===!1?i("option.no"):i("option.default");return{key:String(a),cls:ce(d,n),cells:[y(l.received,o),y(l.effective,o),i(`option.kind.${l.kind}`),u],primary:`${i("field.effective")} ${y(l.effective,o)}`,secondary:`${i("field.received")} ${y(l.received,o)} · ${i(`option.kind.${l.kind}`)} · ${i("field.special_cancellation")}: ${u}`,open:()=>t.open(d),actions:le(t,d),actionsLabel:te(t,d)}});return c`<div class="section" role="region" aria-labelledby="no-h">
    ${re(t,"no-h",i("section.notices"),()=>t.open({kind:"notice",contract:e,index:-1},!0),i("action.add_notice"))}
    ${s.length===0?c`<p class="muted">${i("common.none")}</p>`:ne(t,[{label:i("field.received")},{label:i("field.effective")},{label:i("field.kind")},{label:i("field.special_cancellation")}],s)}
  </div>`}function La(t,r,e,n){let i=t.t,o=t.currency,s=t.locale,a=Ie(r.bonuses,l=>l.expected).map(l=>{let d=r.bonuses[l],u={kind:"bonus",contract:e,index:l},p=T(d.amount,o,s,6),h=d.received?y(d.received,s):c`<span class="badge warning">${i("bonus.pending")}</span>`;return{key:String(l),cls:ce(u,n),cells:[d.label,p,y(d.expected,s),h],primary:`${d.label} · ${p}`,secondary:d.received?`${i("field.expected")} ${y(d.expected,s)} · ${i("field.received")} ${y(d.received,s)}`:c`${i("field.expected")} ${y(d.expected,s)} ${h}`,open:()=>t.open(u),actions:le(t,u),actionsLabel:te(t,u)}});return c`<div class="section" role="region" aria-labelledby="bo-h">
    ${re(t,"bo-h",i("section.bonuses"),()=>t.open({kind:"bonus",contract:e,index:-1},!0),i("action.add_bonus"))}
    ${a.length===0?c`<p class="muted">${i("common.none")}</p>`:ne(t,[{label:i("field.label")},{label:i("field.amount"),num:!0},{label:i("field.expected")},{label:i("field.received")}],a)}
  </div>`}function Ba(t,r,e,n){let i=t.t,o=t.currency,s=t.locale,a=Ie(r.advances,l=>l.valid_from).map(l=>{let d=r.advances[l],u={kind:"advance",contract:e,index:l},p=Xi(r,d),h=T(d.amount,o,s,6),f=i(`option.interval_months.${d.interval_months??1}`),g=c`${d.in_arrears?c`<span class="badge">${i("advance.in_arrears")}</span>`:m}
      ${p?c`<span class="badge">${i("common.inactive")}</span>`:m}`;return{key:String(l),cls:ce(u,n,p),cells:[y(d.valid_from,s),h,f,g],primary:`${i("common.from_date",{date:y(d.valid_from,s)})} · ${h}`,secondary:c`${f} ${g}`,open:()=>t.open(u),actions:le(t,u),actionsLabel:te(t,u)}});return c`<div class="section" role="region" aria-labelledby="ad-h">
    ${re(t,"ad-h",i("section.advances"),()=>t.open({kind:"advance",contract:e,index:-1},!0),i("action.add_advance"))}
    ${a.length===0?c`<p class="muted">${i("common.none")}</p>`:ne(t,[{label:i("field.first_instalment")},{label:i("field.amount"),num:!0},{label:i("field.interval_months")},{label:i("common.state"),hidden:!0}],a)}
  </div>`}function rs(t,r,e,n){if(r)return c`<p class="error-text" role="alert">${B(r,e)}</p>`;if(!t)return c`<p class="muted" role="status">${e("status.checking")}</p>`;let i=t.findings??[],o=t.changes??[],s=t.deadlines??{},a=t.gaps??[],l=(d,u)=>u&&u.length?c`<h3>${d}</h3><ul>${u.map(p=>c`<li>${y(p.date,n)}: ${p.title??e(`deadline_kind.${p.kind}`)}</li>`)}</ul>`:m;return c`
      ${i.length?c`<p class="error-text" role="alert">${e("preview.invalid",{count:i.length})}</p>
            <ul>${i.map(d=>c`<li>${d.message||d.code}</li>`)}</ul>`:m}
      <h3>${e("preview.changes")}</h3>
      ${o.length?c`<ul>${o.map(d=>c`<li>${e(`change.${d.change}`)}: ${e(`kind.${d.type}`)}
              ${d.type==="contract"?d.id:d.contract_key?`(${d.contract_key})`:d.type==="tax_period"||d.type==="conversion_period"?y(d.id,n):""}</li>`)}</ul>`:c`<p class="muted">${e("preview.no_changes")}</p>`}
      ${l(e("preview.deadlines_added"),s.added)}
      ${l(e("preview.deadlines_changed"),s.changed)}
      ${l(e("preview.deadlines_removed"),s.removed)}
      ${a.length?c`<h3>${e("preview.gaps")}</h3><ul>${a.map(d=>c`<li>${e(`gap.${d.kind}`)}: ${y(d.first,n)} – ${d.last?y(d.last,n):e("contract.open_ended")}</li>`)}</ul>`:m}
    `}function K(t,r,e){return r.length===0&&e.length===0?m:c`<ul class="messages" id=${t??m} role="alert">
    ${r.map(n=>c`<li>${n}</li>`)} ${e.map(n=>c`<li>${n.message||n.code}</li>`)}
  </ul>`}function Ae(t){return t.own.length>0||t.found.length>0}function je(t){let r=[Ae(t)?`${t.id}-msg`:"",t.help?`${t.id}-help`:""].filter(Boolean);return r.length?r.join(" "):m}function Pt(t){return t.help?t.helpVisible?c`<span class="hint" id="${t.id}-help">${t.help}</span>`:c`<span class="hint" id="${t.id}-help" hidden>${t.help}</span>`:m}function Na(t){let r=t.currentTarget,n=r.getRootNode().getElementById(r.getAttribute("aria-controls")??"");if(!n)return;let i=n.hidden;n.hidden=!i,r.setAttribute("aria-expanded",i?"true":"false")}function Fe(t){return!t.help||t.helpVisible?m:c`<button
    type="button"
    class="icon info"
    aria-label=${t.helpLabel??"?"}
    aria-expanded="false"
    aria-controls="${t.id}-help"
    @click=${Na}
  >${F(qi)}</button>`}function is(t){return c`<div class="label-row">
    <label for=${t.id}>${t.label}${t.required?" *":""}</label>${Fe(t)}
  </div>`}function dt(t){let r=Ae(t),e=t.type==="integer"&&t.numberInput!==!1;return c`<div class="field">
    ${is(t)}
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
      aria-invalid=${r?"true":"false"}
      aria-describedby=${je(t)}
      .value=${t.value}
      @input=${n=>t.onInput(n.target.value)}
    />
    ${Pt(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </div>`}function os(t){return c`<div class="field">
    ${is(t)}
    <select
      id=${t.id}
      aria-invalid=${Ae(t)?"true":"false"}
      aria-describedby=${je(t)}
      @change=${r=>t.onChange(r.target.value)}
    >
      ${t.options.map(([r,e])=>c`<option value=${r} ?selected=${t.value===r}>${e}</option>`)}
    </select>
    ${Pt(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Cn(t){let r=Ae(t),e={number:t.number,unit:t.unit};return c`<fieldset aria-describedby=${je(t)}>
    <legend><span class="label-row">${t.label}${t.required?" *":""}${Fe(t)}</span></legend>
    <div class="pair">
      <input
        id=${t.id}
        type="number"
        min="0"
        step="1"
        inputmode="numeric"
        aria-label=${t.numberLabel}
        aria-invalid=${r?"true":"false"}
        .value=${t.number}
        @input=${n=>t.onChange({...e,number:n.target.value})}
      />
      <select aria-label=${t.unitLabel} @change=${n=>t.onChange({...e,unit:n.target.value})}>
        ${t.units.map(([n,i])=>c`<option value=${n} ?selected=${t.unit===n}>${i}</option>`)}
      </select>
    </div>
    ${Pt(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function ss(t){return c`<div class="field">
    <div class="label-row"><label class="check"
      ><input
        type="checkbox"
        id=${t.id}
        .checked=${t.checked}
        aria-invalid=${Ae(t)?"true":"false"}
        aria-describedby=${je(t)}
        @change=${r=>t.onChange(r.target.checked)}
      />${t.label}</label
    >${Fe(t)}</div>
    ${Pt(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Ot(t){let r=t.invalid??Ae(t);return c`<fieldset class="segmented-field" aria-describedby=${je(t)}>
    <legend class=${t.hideLegend?"visually-hidden":""}>
      <span class="label-row">${t.label}${t.required?" *":""}${t.hideLegend?m:Fe(t)}</span>
    </legend>
    <div class="segmented">
      ${t.options.map(([e,n],i)=>c`<label class="segment">
          <input
            type="radio"
            id=${i===0?t.id:`${t.id}-${i}`}
            name=${t.id}
            value=${e}
            ?disabled=${t.disabled}
            aria-invalid=${r?"true":"false"}
            .checked=${t.value===e}
            @change=${()=>t.onChange(e)}
          /><span>${n}</span>
        </label>`)}
    </div>
    ${Pt(t)} ${K(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function ut(t){return c`<details
    class="group ${t.problem?"has-problem":""}"
    data-group=${t.id}
    ?open=${t.open}
    @toggle=${r=>{let e=r.currentTarget.open;e!==t.open&&t.onToggle(e)}}
  >
    <summary>
      <span class="group-text"
        ><span class="group-title">${t.title}</span><span class="group-summary">${t.summary}</span></span
      >${F(he)}
    </summary>
    <div class="group-body">${t.content}</div>
  </details>`}var $e=class{constructor(r=[]){this.open=new Map;this.withProblem=new Set;for(let e of r)this.open.set(e,!0)}isOpen(r,e=!1){return e&&!this.withProblem.has(r)?(this.withProblem.add(r),this.open.set(r,!0)):e||this.withProblem.delete(r),this.open.get(r)??!1}set(r,e){this.open.set(r,e)}};var ls=["term","guarantee","billing","outcome","reminders","source"],Ua=" · ";function Cr(t,r){let e=r,n=(e?.number??"").trim();if(!n)return null;let i=e?.unit||"months";return`${n} ${t(n==="1"?`unit_one.${i}`:`unit.${i}`)}`}function as(t,r){return r.trim()==="1"?t("contract.month_one"):t("contract.months",{count:r.trim()})}function cs(t,r,e,n){let i=a=>String(r[a]??"").trim(),o=a=>y(i(a),n),s=[];switch(t){case"term":{i("renewal")&&s.push(e(`option.renewal.${i("renewal")}`)),i("first_term_end")?s.push(e("common.until_date",{date:o("first_term_end")})):i("minimum_term")&&s.push(as(e,i("minimum_term")));let a=Cr(e,r.notice_period);a&&s.push(e("summary.notice",{period:a}));break}case"guarantee":{let a=i("guarantee_type")?e(`option.guarantee_type.${i("guarantee_type")}`):"";i("guarantee_until")?s.push([a,e("common.until_date",{date:o("guarantee_until")})].filter(Boolean).join(" ")):s.push(a||e("summary.no_guarantee")),i("special_preset")&&s.push(e(`option.special_preset.${i("special_preset")}`));break}case"billing":i("billing_months")&&s.push(e("summary.billing_every",{period:as(e,i("billing_months"))})),s.push(i("billing_first_end")?e("summary.first_end",{date:o("billing_first_end")}):e("billing.from_start"));break;case"outcome":s.push(i("outcome")?e(`option.outcome.${i("outcome")}`):e("option.not_set"));break;case"reminders":{let a=r.lead_days??{},l=Object.values(a).filter(d=>String(d??"").trim()!=="").length;s.push(l===0?e("summary.default"):e("summary.lead_days",{count:l}));break}case"source":s.push(i("source_ref")||e("summary.none"));break}return s.join(Ua)}function ds(t,r=Ue(t)[0]){return{kind:t,basis:r,taxed:!0,label:"",mode:"gross",text:"",edited:!0,open:!0}}function us(t,r,e){let n=r===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:n,text:cr(t,n,r).replace(".",e),edited:!1}}function Sr(t){return{...t.original,kind:t.kind,basis:t.basis,taxed:t.taxed,label:t.kind==="other_fixed"&&t.label.trim()?t.label.trim():null}}function Lt(t,r){let e=Sr(t);return t.edited===!1?e:so(e,t.mode,t.text,r)}function Rr(t,r){let e=Lt(t,r);if(!e)return null;let n=Re(e,r);return t.mode==="gross"?n.net:n.gross}function Sn(t,r,e,n){if(t.mode===r)return t;let i=Rr(t,e);return{...t,mode:r,text:i===null?t.text:ze(i).replace(".",n)}}function ps(t){return t.text.trim()===""?"required":Te(t.text).problem}function ms(t,r){let e=pe(t);return e.includes(r)?e:[...e,r]}function hs(t,r){let e=Ue(t);return e.includes(r)?e:[...e,r]}function qa(t,r,e,n,i){let o=t.kind==="other_fixed"&&t.label.trim()?t.label.trim():e(`option.component_kind.${t.kind}`),s=Lt(t,r),a="–";if(s){let d=Re(s,r),u=t.mode==="net"||!t.taxed?d.net:d.gross;u!==null&&(a=T(ze(u),i,n,6))}let l=t.taxed?e(t.mode==="gross"?"price.gross":"price.net"):e("price.untaxed");return[o,e(`option.basis.${t.basis}`),`${a} ${l}`].join(" · ")}function Rn(t){let r=t.t;return c`<div class="components-list">
    ${t.rows.map((e,n)=>{let i=t.idOf(n),o=t.messagesOf(n),s=o.amountInvalid||o.own.length>0||o.found.length>0,a=!!e.open||s,l=Rr(e,t.rate),d=u=>t.onChange(n,u);return c`<details
        class="component ${s?"has-problem":""}"
        ?open=${a}
        @toggle=${u=>{let p=u.currentTarget.open;p!==a&&d({open:p})}}
      >
        <summary>
          <span class="component-line">${qa(e,t.rate,r,t.locale,t.currency)}</span>${F(he)}
        </summary>
        <div class="component-body" role="group" aria-label=${r("price.component_n",{n:n+1})}>
          <div class="component-grid">
            <div class="field">
              <label for="${i}-kind">${r("field.kind")}</label>
              <select
                id="${i}-kind"
                @change=${u=>{let p=u.target.value,h=Ue(p);d({kind:p,basis:h.includes(e.basis)?e.basis:h[0]})}}
              >
                ${ms(t.category,e.kind).map(u=>c`<option value=${u} ?selected=${e.kind===u}>${r(`option.component_kind.${u}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for="${i}-basis">${r("field.basis")}</label>
              <select id="${i}-basis" @change=${u=>d({basis:u.target.value})}>
                ${hs(e.kind,e.basis).map(u=>c`<option value=${u} ?selected=${e.basis===u}>${r(`option.basis.${u}`)}</option>`)}
              </select>
            </div>
          </div>
          <div class="amount-row">
            <div class="field">
              <label for="${i}-amount">${r("field.amount")} *</label>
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
            ${Ot({id:`${i}-mode`,label:r("field.entry_mode"),own:[],found:[],value:e.taxed?e.mode:"",disabled:!e.taxed,options:[["gross",r("price.gross_short")],["net",r("price.net_short")]],onChange:u=>t.onMode(n,u)})}
          </div>
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?c`${e.mode==="gross"?r("price.net"):r("price.gross")}:
                ${l===null?"–":H(ze(l),t.locale)}`:r("price.untaxed")}</span
          >
          <details class="more" ?open=${e.kind==="other_fixed"}>
            <summary>${r("group.more")}${F(he)}</summary>
            <div>
              <label class="check"
                ><input
                  type="checkbox"
                  id="${i}-taxed"
                  .checked=${e.taxed}
                  @change=${u=>d({taxed:u.target.checked})}
                />${r("field.taxed")}</label
              >
              ${e.kind==="other_fixed"?c`<div class="field">
                    <label for="${i}-label">${r("field.component_label")}</label>
                    <input
                      id="${i}-label"
                      maxlength=${100}
                      .value=${e.label}
                      @input=${u=>d({label:u.target.value})}
                    />
                  </div>`:m}
            </div>
          </details>
          <div class="actions">
            <button type="button" class="small danger" @click=${()=>t.onRemove(n)}>${r("action.remove_component")}</button>
          </div>
          ${K(`${i}-amount-msg`,o.own,o.found)}
        </div>
      </details>`})}
  </div>`}var de=k`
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
`;var Ha=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),Wa=new Set(["source_ref"]),za=0,Er=class extends E{constructor(){super();this.uid=`f${za+=1}`;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new $e;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel="",this.heading="",this.wide=!1,this.openGroups=[],this.asking=!1}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},wide:{attribute:!1},openGroups:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0},asking:{state:!0}}}static{this.styles=[I,de,k`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)){if(this.initialized=!0,this.groups=new $e(this.openGroups),this.values=lo(this.kind,this.item,this.context.decimalSign),this.kind==="price_period"){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(n=>us(n,e,this.context.decimalSign))}this.opened=this.snapshot()}}snapshot(){return JSON.stringify([this.values,this.rows.map(e=>[e.kind,e.basis,e.taxed,e.label,e.mode,e.text])])}get dirty(){return this.initialized&&this.snapshot()!==this.opened}rate(e){return it(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:n}=co(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),o=[];this.rows.forEach((s,a)=>{let l=s.edited===!1?null:ps(s);l&&n.push({field:`components[${a}].amount`,code:l}),o.push(Lt(s,i)??Sr(s))}),e.components=o}return{item:e,problems:n}}changed(){let{item:e,problems:n}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:n},bubbles:!0,composed:!0}));let i=this.dirty;i!==this.reportedDirty&&(this.reportedDirty=i,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:i},bubbles:!0,composed:!0})))}setValue(e,n){this.values={...this.values,[e]:n},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:n,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:n},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return m;let e=this.t,n=this.submitted?this.build().problems:[],i=`${this.uid}-form`;return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} ?wide=${this.wide} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${i} @submit=${this.submit} novalidate>
          ${this.renderMessages(this.findings.get(null)??[],[])} ${this.renderFields(n)}
        </form>
        <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${i} class="primary">${this.submitLabel||e("action.apply")}</button>
      </household-contracts-dialog>
      ${this.asking?rt(e,()=>this.asking=!1,()=>this.cancel()):m}`}renderFields(e){let n=this.t,i=dn[this.kind].filter(d=>!d.visible||d.visible(this.values)),o=[],s=[],a=()=>{s.length&&o.push(c`<div class="grid">${s}</div>`),s=[]};for(let d of i.filter(u=>!u.group))d.type==="components"?(a(),o.push(this.renderField(d,e))):s.push(this.renderField(d,e));a();let l=ls.filter(d=>i.some(u=>u.group===d)).map(d=>{let u=i.filter(h=>h.group===d),p=u.some(h=>this.hasMessages(h.name,e));return ut({id:d,title:n(`group.${d}`),summary:cs(d,this.values,n,this.context.locale),open:this.groups.isOpen(d,p),problem:p,onToggle:h=>{this.groups.set(d,h),this.requestUpdate()},content:c`<div class="grid">${u.map(h=>this.renderField(h,e))}</div>`})});return c`${o}${l}`}hasMessages(e,n){if(n.some(i=>i.field===e))return!0;for(let[i,o]of this.findings)if(o.length&&i!==null&&(i===e||i.startsWith(`${e}.`)||i.startsWith(`${e}[`)))return!0;return!1}messagesFor(e,n){return{server:this.findings.get(e)??[],own:n.filter(i=>i.field===e)}}renderMessages(e,n,i){return e.length===0&&n.length===0?m:c`<ul class="messages" id=${i??m} role="alert">
      ${n.map(o=>c`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${e.map(o=>c`<li>${o.message||o.code}</li>`)}
    </ul>`}renderField(e,n){let i=this.t,{server:o,own:s}=this.messagesFor(e.name,n),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:s.map(d=>i(`problem.${d.code}`)),found:o,help:Ha.has(e.name)?i(`help.${e.name}`):void 0,helpVisible:Wa.has(e.name),helpLabel:i("action.help")},l=this.values[e.name];switch(e.type){case"components":return this.renderComponents(n);case"boolean":return ss({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:l===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return os({...a,value:String(l??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=l??{number:"",unit:"months"};return Cn({...a,number:d.number??"",unit:d.unit,units:Gt.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}case"lead_days":{let d=l??{},u={...a,help:i("help.lead_days")},p=Ae(u)?"true":"false";return c`<fieldset class="wide-field" aria-describedby=${je(u)}>
          <legend><span class="label-row">${u.label}${Fe(u)}</span></legend>
          <span class="hint" id="${u.id}-help" hidden>${u.help}</span>
          <div class="lead">
            ${Qe.map(h=>{let f=this.fieldId(`lead_${h}`);return c`<div class="field">
                <label for=${f}>${i(`deadline_kind.${h}`)}</label>
                <input
                  id=${f}
                  type="number"
                  min="0"
                  max=${3650}
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${p}
                  .value=${d[h]??""}
                  @input=${g=>this.setValue(e.name,{...d,[h]:g.target.value})}
                />
              </div>`})}
          </div>
          ${K(`${u.id}-msg`,u.own,u.found)}
        </fieldset>`}default:return dt({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(l??""),min:e.type==="date"?Xe:e.type==="integer"?e.min:void 0,max:e.type==="date"?Je:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let n=this.t;if(e.type==="tristate")return[["",n("option.default")],["yes",n("option.yes")],["no",n("option.no")]];if(e.name==="period_id"){let o=this.context.periods??[];return[["",n("option.none")],...o.filter(s=>s.period_id).map(s=>[s.period_id,n("notice.period_option",{from:s.valid_from})])]}let i=(e.options??[]).map(o=>[String(o),n(`option.${e.name}.${o}`)]);if(e.empty){let o=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",n(o)])}return i}setRow(e,n){let i=this.rows.slice();i[e]={...i[e],...n},this.rows=i,Object.keys(n).some(o=>o!=="open")&&this.changed()}switchMode(e,n){this.setRow(e,Sn(this.rows[e],n,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,ds(pe(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((n,i)=>i!==e),this.changed()}rowMessages(e,n){let i=`components[${e}]`,o=this.messagesFor(`${i}.amount`,n),s=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:o.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...s,...o.server],amountInvalid:o.own.length+o.server.length>0}}renderComponents(e){let n=this.t,i=this.rate(this.values),{server:o,own:s}=this.messagesFor("components",e);return c`<fieldset class="components">
      <legend>${n("field.components")}</legend>
      ${i===null?c`<p class="hint">${n("price.no_tax_rate")}</p>`:c`<p class="hint">${n("price.tax_rate",{rate:H(i,this.context.locale)})}</p>`}
      ${Rn({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,currency:this.context.currency,t:n,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,l)=>this.setRow(a,l),onMode:(a,l)=>this.switchMode(a,l),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${n("action.add_component")}</button>
      </div>
      ${this.renderMessages(o,s)}
    </fieldset>`}};D("household-contracts-item-form",Er);var Va=k`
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
`,Tr=class extends E{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=r=>r,this.locale="en"}static{this.styles=[I,Ce,de,Va,k`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(r){return r===null?"–":T(r,this.view?.currency??this.currency,this.locale)}signed(r){return Q(r,this.view?.currency??this.currency,this.locale)}quantity(r,e,n=!1){if(r===null)return"–";let i=Z(Math.abs(r),e,this.locale);return!n||Math.abs(r)<1e-9?r<0?`−${i}`:i:`${r>0?"+":"−"}${i}`}deviation(r,e,n){if(!r||r.amount===null)return"–";let i=e?this.quantity(r.amount,n,!0):this.signed(r.amount);return r.percent===null?i:`${i} (${we(r.percent,this.locale)})`}render(){let r=this.view,e=this.t;if(!r)return m;let n=r.unit,i=Vo(r,this.category),o=Ko(r),s=this.locale,a=()=>{if(r.bill.consumptionUnit==="kWh"){let l=this.quantity(r.bill.consumption,"kWh");return r.bill.consumptionInUnit===null?l:`${l} = ${this.quantity(r.bill.consumptionInUnit,n)}`}return this.quantity(r.bill.consumption,n)};return c`
      ${r.range?c`<p class="hint flush">
            ${e(r.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:y(r.range.first,s),last:y(r.range.last,s)})}
            ${r.own.instalments!==null?c` · ${e("billing.compare.instalments",{count:r.own.instalments})}`:m}
          </p>`:m}
      ${o.length?c`<div class="marks">${o.map(l=>c`<span class="badge warning">${e(`billing.mark.${l.key}`,l.values)}</span>`)}</div>`:m}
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
            ${i.map(l=>{let d=l.key==="consumption"?a():l.key==="balance"?this.signed(l.bill):l.key==="costs_at_billed_consumption"?"":this.money(l.bill),u=l.quantity?r.bill.consumptionUnit==="kWh"&&r.own.consumptionKwh!==null?`${this.quantity(l.own,n)} = ${this.quantity(r.own.consumptionKwh,"kWh")}`:this.quantity(l.own,n):l.key==="balance"?this.signed(l.own):this.money(l.own);return c`<tr>
                <th scope="row">${e(`billing.row.${l.key}`)}${l.key==="balance"&&r.bill.balanceDerived?c` <span class="badge">${e("billing.mark.derived_short")}</span>`:m}</th>
                <td class="num">${d}</td>
                <td class="num">${u}</td>
                <td class="num">${l.key==="costs_at_billed_consumption"||l.key==="credits"?"":this.deviation(l.deviation,l.quantity,n)}</td>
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
      <p class="hint flush">${e("billing.compare.note")}</p>
    `}};D("household-contracts-bill-comparison",Tr);var Ka=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),ja=new Set(["total","credits","source_ref"]),Ga=0,Ya=k`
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
`,Mr=class extends E{constructor(){super();this.inputKey="";this.requested=null;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new $e;this.uid=`b${Ga+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.heading="",this.asking=!1,this.form=_r({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new De({request:e=>(this.requested=e,this.pending=!0,Kt(this.ws,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=B(e,this.t,$n)},keyOf:e=>e.key})}static{this.properties={ws:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},form:{state:!0},asking:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[I,de,Ya]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=_r(this.item,this.decimalSign),this.opened=JSON.stringify(this.form))}get dirty(){return this.initialized&&JSON.stringify(this.form)!==this.opened}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return Uo(this.item,this.form,this.context)}change(e,n){this.form={...this.form,...e},this.touched.has(n)||(this.touched=new Set([...this.touched,n]));let{bill:i,problems:o}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:o},bubbles:!0,composed:!0})),this.schedule(i,o);let s=this.dirty;s!==this.reportedDirty&&(this.reportedDirty=s,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:s},bubbles:!0,composed:!0})))}schedule(e,n){let{key:i,request:o}=zo(e,n,this.contractId,this.comparer.answeredKey);if(this.inputKey=i,o===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:o})}onResult(e){this.pending=!1,this.error=null;let n=xn(e),i=this.requested?.key??"";if(!n.valid){this.compareFindings=Ho(n.findings);return}this.compareFindings=new Map,this.result=n,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:n,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:n},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(n=>this.touched.has(n.field)||n.code!=="required")}serverFindings(){let e=Wo(this.findings);for(let[n,i]of this.compareFindings)e.set(n,[...e.get(n)??[],...i]);return e}state(e,n,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:n.filter(o=>o.field===e).map(o=>this.t(o.code==="direction_required"?"billing.problem.direction_required":`problem.${o.code}`)),found:gs(i.get(e)??[]),help:e==="source_ref"?this.t("help.source_ref"):Ka.has(e)?this.t(`billing.help.${e}`):void 0,helpVisible:ja.has(e),helpLabel:this.t("action.help")}}messages(e,n,i){let o=this.state(e,n,i);return K(`${o.id}-msg`,o.own,o.found)}invalid(e,n,i){return n.some(o=>o.field===e)||(i.get(e)?.length??0)>0}input(e,n,i,o,s={}){let a=this.state(e,i,o);return dt({...a,label:s.label??a.label,required:s.required,type:n,value:String(this.form[e]??""),min:n==="date"?s.min??Xe:void 0,max:n==="date"?s.max??Je:void 0,maxlength:e==="source_ref"?200:void 0,onInput:l=>this.change({[e]:l},e)})}render(){let e=this.t,n=this.problems(),i=this.serverFindings(),o=this.context.category,s=o==="electricity_feed_in",a=L(this.today??ke(),-1),l=gs(i.get(null)??[]),d=xr(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,p=`${this.uid}-form`,h=fs.some(f=>this.invalid(f,n,i));return c`<household-contracts-dialog open wide .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
      <form id=${p} @submit=${this.submit} novalidate>
        ${l.length?c`<ul class="messages" role="alert">${l.map(f=>c`<li>${f.message||f.code}</li>`)}</ul>`:m}
        <p class="hint flush">${e("billing.form.intro")}</p>
        <div class="grid">
          ${this.input("period_end","date",n,i,{required:!0,max:a})}
          ${this.input("total","decimal",n,i,{required:!0,label:e(s?"billing.field.total_feed_in":"billing.field.total")})}
        </div>
        ${this.renderBalance(n,i,s)}
        ${q(o)?c`<div class="grid">
              ${this.input("consumption","decimal",n,i,{label:u?e("billing.field.consumption_in",{unit:u}):e("billing.field.consumption")})}
              ${d?Ot({id:`${this.uid}-unit`,label:e("billing.field.consumption_unit"),own:[],found:[],help:e("billing.help.consumption_unit"),helpVisible:!0,value:this.form.consumption_unit==="kWh"?"kWh":"m3",options:[["m3","m³"],["kWh","kWh"]],onChange:f=>this.change({consumption_unit:f==="kWh"?"kWh":"m3"},"consumption")}):m}
            </div>`:m}
        ${ut({id:"details",title:e("billing.group.details"),summary:this.detailsSummary(s),open:this.groups.isOpen("details",h),problem:h,onToggle:f=>{this.groups.set("details",f),this.requestUpdate()},content:c`<div class="grid">
              ${this.input("billed_from","date",n,i,{max:a})}
              ${this.input("billed_to","date",n,i,{max:a})}
              ${this.input("issued","date",n,i)}
              ${this.input("credits","decimal",n,i)}
              ${this.input("advances","decimal",n,i,{label:e(s?"billing.field.advances_feed_in":"billing.field.advances")})}
              ${this.input("new_advance","decimal",n,i)}
              ${this.input("new_advance_from","date",n,i)}
            </div>
            ${this.input("source_ref","text",n,i,{label:e("field.source_ref")})}`})}
        ${this.renderComparison()}
      </form>
      <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
      <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
      <button slot="footer" type="submit" form=${p} class="primary">${this.submitLabel||e("action.apply")}</button>
    </household-contracts-dialog>
    ${this.asking?rt(e,()=>this.asking=!1,()=>this.cancel()):m}`}renderBalance(e,n,i){let o=this.t,s=this.context.category,a=this.state("balance",e,n),l=`${this.uid}-balance`,d=this.invalid("balance",e,n),u={...a,help:o(i?"billing.help.balance_feed_in":"billing.help.balance")};return c`<fieldset aria-describedby="${this.uid}-balance-help${d?` ${this.uid}-balance-msg`:""}">
      <legend><span class="label-row">${o("billing.field.balance")}${Fe(u)}</span></legend>
      <div class="amount-row">
        <div class="field">
          <label for=${l}>${o("billing.field.balance_amount")}</label>
          <input
            id=${l}
            inputmode="decimal"
            aria-invalid=${d?"true":"false"}
            .value=${this.form.balance}
            @input=${p=>this.change({balance:p.target.value},"balance")}
          />
        </div>
        ${Ot({id:`${this.uid}-direction`,label:o("billing.field.direction"),own:[],found:[],invalid:e.some(p=>p.code==="direction_required"),value:this.form.direction,options:[["refund",o(`billing.direction.${St("refund",s)}`)],["back_payment",o(`billing.direction.${St("back_payment",s)}`)]],onChange:p=>this.change({direction:p},"balance")})}
      </div>
      <span class="hint" id="${this.uid}-balance-help" hidden>${u.help}</span>
      ${this.messages("balance",e,n)}
    </fieldset>`}detailsSummary(e){let n=this.t,i=s=>n(s==="advances"&&e?"billing.field.advances_feed_in":s==="source_ref"?"field.source_ref":`billing.field.${s}`),o=fs.filter(s=>String(this.form[s]??"").trim()!=="").map(i);return o.length?o.join(" · "):n("summary.none")}renderComparison(){let e=this.t,n=Go({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=!!this.result&&this.resultKey!==this.inputKey,o=jo(this.result,e,this.locale,this.currency),s=n?e(`billing.status.${n}`):"",a=c`<span class="compare-title">${e("billing.compare.short")}</span>
      <span class="compare-text">${o??s}</span>
      ${o&&s?c`<span class="hint">${s}</span>`:m}`;return this.result?c`<details class="compare-line ${i?"outdated":""}">
      <summary role="status" aria-live="polite">${a}${F(he)}</summary>
      ${this.error?c`<p class="error-text flush" role="alert">${this.error}</p>`:m}
      <household-contracts-bill-comparison
        class=${i?"outdated":""}
        .view=${this.result}
        .category=${this.context.category}
        .t=${e}
        .locale=${this.locale}
        .currency=${this.currency}
      ></household-contracts-bill-comparison>
    </details>`:c`<div class="compare-line" role="status" aria-live="polite">
        ${a} ${this.error?c`<span class="error-text" role="alert">${this.error}</span>`:m}
      </div>`}},fs=["billed_from","billed_to","issued","credits","advances","new_advance","new_advance_from","source_ref"];function gs(t){let r=new Set;return t.filter(e=>{let n=`${e.code}|${e.message??""}`;return r.has(n)?!1:(r.add(n),!0)})}D("household-contracts-bill-form",Mr);var Xa=0,Dr=class extends E{constructor(){super();this.uid=`d${Xa+=1}`;this.reportedDirty=!1;this.heading="",this.question="",this.label="",this.min="",this.value="",this.t=e=>e,this.typed=null,this.invalid=!1,this.asking=!1}static{this.properties={heading:{attribute:!1},question:{attribute:!1},label:{attribute:!1},min:{attribute:!1},value:{attribute:!1},t:{attribute:!1},typed:{state:!0},invalid:{state:!0},asking:{state:!0}}}static{this.styles=[I,de]}get dirty(){return this.typed!==null&&this.typed!==this.value}onInput(e){this.typed=e.target.value,this.invalid=!1;let n=this.dirty;n!==this.reportedDirty&&(this.reportedDirty=n,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:n},bubbles:!0,composed:!0})))}submit(e){e.preventDefault();let n=this.typed??this.value;if(!n){this.invalid=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus());return}this.dispatchEvent(new CustomEvent("hc-date-submit",{detail:{value:n},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){let e=this.t,n=`${this.uid}-form`,i=`${this.uid}-date`;return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${n} @submit=${this.submit} novalidate>
          <p class="flush">${this.question}</p>
          <div class="field">
            <label for=${i}>${this.label} *</label>
            <input
              id=${i}
              type="date"
              required
              aria-required="true"
              aria-invalid=${this.invalid?"true":"false"}
              min=${this.min||Xe}
              max=${Je}
              .value=${this.typed??this.value}
              @input=${this.onInput}
            />
          </div>
        </form>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${n} class="primary">${e("action.continue")}</button>
      </household-contracts-dialog>
      ${this.asking?rt(e,()=>this.asking=!1,()=>this.cancel()):m}`}};D("household-contracts-date-dialog",Dr);function bs(t,r,e,n){let i=n.t,o=n.draft;switch(t.type){case"item":{let s=Io(r.byItem.get(Tt(t.ref))??[]),a=i(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return t.ref.kind==="bill"?Qo(e,{ws:n.ws,serviceId:n.serviceId,gasUnit:n.gasUnit,decimalSign:n.formContext(t.ref).decimalSign,ref:t.ref,item:t.item,heading:a,findings:s,onInput:l=>n.formInput(l),onSubmit:l=>n.formSubmit(l),onClose:n.close}):c`<household-contracts-item-form
        .kind=${t.ref.kind}
        .item=${t.item}
        .context=${n.formContext(t.ref)}
        .findings=${s}
        .t=${i}
        .heading=${a}
        .openGroups=${t.groups??[]}
        .wide=${t.ref.kind==="contract"||t.ref.kind==="price_period"}
        .submitLabel=${i("action.apply")}
        @hc-form-input=${n.formInput}
        @hc-form-submit=${n.formSubmit}
        @hc-form-cancel=${n.close}
      ></household-contracts-item-form>`}case"delete":{let s=to(o,t.ref),a=Object.entries(s).filter(([,l])=>(l??0)>0).map(([l,d])=>i(`delete.with.${l}`,{count:d??0}));return He({heading:i("delete.title"),body:c`<p>${i("delete.question",{item:n.describe(t.ref)})}</p>
          ${a.length?c`<p>${i("delete.with_it")}</p><ul>${a.map(l=>c`<li>${l}</li>`)}</ul>`:m}
          <p class="muted">${i("dialog.draft_hint")}</p>`,cancel:i("action.cancel"),confirm:i("action.delete"),danger:!0,t:i,onCancel:n.close,onConfirm:()=>n.confirmDelete(t.ref)})}case"follow_up":return Ir(n,{heading:i("follow_up.title"),question:i("follow_up.question",{contract:Ke(o.contracts[t.contract])}),label:i("follow_up.end"),min:o.contracts[t.contract].start,done:s=>n.followUp(t.contract,s)});case"copy_period":{let s=Ee(o,t.ref);return Ir(n,{heading:i("copy.title"),question:i("copy.question",{date:y(s?.valid_from,n.locale)}),label:i("field.valid_from"),min:s?.valid_from??"",done:a=>n.copyPeriod(t.ref,a)})}case"offer_end":return Ir(n,{heading:i("offer.end.title"),question:i("offer.end.question",{contract:Ke(o.contracts[t.contract])}),label:i("follow_up.end"),min:o.contracts[t.contract].start,done:s=>n.takeOffer(t.take,s),value:So(t.take.start)});case"compare":return Zo(e,t.contract,t.index,t,n.close);case"preview":return Ja(n,t.result,t.error);case"discard":return He({heading:i("discard.title"),body:c`<p>${i("discard.question")}</p>`,cancel:i("action.keep_editing"),confirm:i("action.discard"),danger:!0,t:i,onCancel:n.close,onConfirm:n.discard});case"reload":return He({heading:i("reload.title"),body:c`<p>${i("reload.question")}</p>`,cancel:i("action.cancel"),confirm:i("action.reload"),t:i,onCancel:n.close,onConfirm:n.reload})}}function Ir(t,r){return c`<household-contracts-date-dialog
    .heading=${r.heading}
    .question=${r.question}
    .label=${r.label}
    .min=${r.min}
    .value=${r.value??""}
    .t=${t.t}
    @hc-date-submit=${e=>{t.dateDone(),r.done(e.detail.value)}}
    @hc-form-cancel=${t.close}
  ></household-contracts-date-dialog>`}function Ja(t,r,e){let n=t.t,i=!!r?.valid&&!e;return c`<household-contracts-dialog open wide .heading=${n("preview.title")} .t=${n} @hc-dialog-cancel=${t.close}>
    <div class="preview">${rs(r,e,n,t.locale)}</div>
    <button slot="footer" @click=${t.close} ?disabled=${t.saving}>${n("action.back")}</button>
    <button slot="footer" class="primary" ?disabled=${!i||t.saving||t.stale} @click=${t.save}>
      ${t.saving?n("status.saving"):n("action.confirm_save")}
    </button>
  </household-contracts-dialog>`}var vs=k`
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
`;function ys(t,r){let e=t.t,n=t.draft?.tax_periods??[],i=Ie(n,o=>o.valid_from).map(o=>{let s=n[o],a={kind:"tax_period",index:o},l=`${H(s.rate,t.locale)} %`;return{key:String(o),cls:ce(a,r),cells:[y(s.valid_from,t.locale),l],primary:`${e("common.from_date",{date:y(s.valid_from,t.locale)})} · ${l}`,open:()=>t.open(a),actions:le(t,a),actionsLabel:te(t,a)}});return c`<section class="card section" aria-labelledby="tax-h">
    ${re(t,"tax-h",e("section.tax_periods"),()=>t.open({kind:"tax_period",index:-1},!0),e("action.add_tax_period"))}
    ${i.length===0?c`<p class="muted">${e("common.none")}</p>`:ne(t,[{label:e("field.valid_from")},{label:e("field.rate"),num:!0}],i)}
  </section>`}function $s(t,r){let e=t.t,n=t.draft,i=n.conversion_periods??[],o=t.result?.gas_unit;if(n.category!=="gas"||o!=="m³"&&i.length===0)return m;let s=Ie(i,a=>a.valid_from).map(a=>{let l=i[a],d={kind:"conversion_period",index:a},u=H(l.calorific_value,t.locale),p=H(l.z_number,t.locale);return{key:String(a),cls:ce(d,r),cells:[y(l.valid_from,t.locale),u,p],primary:e("common.from_date",{date:y(l.valid_from,t.locale)}),secondary:`${e("field.calorific_value")} ${u} · ${e("field.z_number")} ${p}`,open:()=>t.open(d),actions:le(t,d),actionsLabel:te(t,d)}});return c`<section class="card section" aria-labelledby="conv-h">
    ${re(t,"conv-h",e("section.conversion_periods"),()=>t.open({kind:"conversion_period",index:-1},!0),e("action.add_conversion_period"))}
    ${s.length===0?c`<p class="muted">${e("common.none")}</p>`:ne(t,[{label:e("field.valid_from")},{label:e("field.calorific_value"),num:!0},{label:e("field.z_number"),num:!0}],s)}
  </section>`}function xs(t){let r=t.t,e=t.locale,i=(t.result?.deadlines??[]).map((o,s)=>{let a=kn(o),l=o.overdue&&a==="open"?c`<span class="badge error">${r("deadline.overdue")}</span>`:m,d=Qa(o),u=d?c`<span class="badge warning">${r(`billing.warning.${d}`)}</span>`:m,p=r(`deadline_kind.${o.kind}`),h=`${r(`deadline_state.${a}`)}${o.decision?`, ${r(`outcome.${o.decision}`)}`:""}`,f=o.remind_on?y(o.remind_on,e):"–",g=y(o.date,e);return{key:String(s),cls:a!=="open"?"inactive":"",cells:[c`${g} ${l}`,c`${p} ${u}`,o.contract_key??"–",f,h],primary:c`${g} · ${p}`,secondary:c`${h}${o.remind_on?` · ${r("deadline.remind_on")} ${f}`:""}${o.contract_key?` · ${o.contract_key}`:""} ${l} ${u}`,actions:ts(t,o),actionsLabel:`${r("common.actions")}: ${p} ${g}`}});return c`<section class="card section" aria-labelledby="dl-h">
    ${re(t,"dl-h",r("section.deadlines"))}
    <p class="muted">${r("deadlines.read_only")}</p>
    ${t.dirty?c`<p class="muted">${r("deadlines.saved_state")}</p>`:m}
    ${i.length===0?c`<p class="muted">${r("common.none")}</p>`:ne(t,[{label:r("deadline.date")},{label:r("deadline.kind")},{label:r("deadline.contract")},{label:r("deadline.remind_on")},{label:r("deadline.state")}],i)}
  </section>`}function Qa(t){let r=t.balance_direction;return t.kind==="advance_check"&&(r==="shortfall"||r==="surplus")?r:null}var _s=k`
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
`;function ws(t,r){if(!t.current||t.months.length===0)return m;let{t:e,locale:n,currency:i}=r,o=ko(t,r.width),s=u=>T(u,i,n),a=u=>Xt(u,i,n),l=o.left+o.plotWidth,d=o.top+o.plotHeight;return c`<figure class="chart">
    <figcaption><h3>${e("offer.chart.title")}</h3></figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      ${o.ticks.map(u=>N`<line class=${u.value===0?"axis":"grid"} x1=${o.left} x2=${l} y1=${u.y} y2=${u.y}></line>
          <text x=${o.left-6} y=${u.y+4} text-anchor="end">${a(u.value)}</text>`)}
      ${o.bonuses.map(u=>N`<line class="bonus" x1=${u.x} x2=${u.x} y1=${o.top} y2=${d}></line>`)}
      <path class="line" d=${en(o.points)}></path>
      ${o.bonuses.map(u=>{let p=o.points[t.months.findIndex(h=>h.month===u.month)];return p?N`<circle class="bonus-dot" cx=${p.x} cy=${p.y} r="3.5"></circle>`:m})}
      ${o.labels.map(u=>N`<text x=${u.x} y=${o.height-6} text-anchor="middle">${u.month}</text>`)}
    </svg>
    <ul class="legend">
      <li>
        <svg viewBox="0 0 18 12" aria-hidden="true"><path class="line" d="M1 6H17"></path></svg>${e("offer.chart.line")}
      </li>
      ${o.bonuses.length?c`<li>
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
        ${t.months.map(u=>c`<tr>
            <th scope="row">${u.last?e("offer.result.month_ref",{month:u.month,date:y(u.last,n)}):u.month}</th>
            <td>${s(u.current)}</td>
            <td>${s(u.offer)}</td>
            <td>${u.bonuses?s(u.bonuses):"–"}</td>
            <td>${Q(u.cumulative,i,n)}</td>
          </tr>`)}
      </tbody>
      </table>
    </div>
  </figure>`}var Za=["minimum_term","renewal","notice_period","renewal_notice","renewal_months","guarantee_type","guarantee_months"],el=0,Ar=class extends E{constructor(){super();this.inputKey="";this.uid=`o${el+=1}`;this.groups=new $e;this.chartWidth=new tt(this);this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=br("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new De({request:e=>(this.requested=e,this.pending=!0,si(this.ws,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=B(e,this.t,fo)},keyOf:e=>e.key})}static{this.properties={ws:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=br(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[I,Ce,ae,de,on,_s,k`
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
    `]}todayDate(){return this.today??ke()}change(e,n){this.form={...this.form,...e},this.touched.has(n)||(this.touched=new Set([...this.touched,n])),this.schedule()}schedule(){let{offer:e,consumption:n,problems:i}=mn(this.form,this.category),o=JSON.stringify([e,n]);if(this.inputKey=o,i.length>0){this.comparer.cancel(),this.pending=!1;return}if(o===this.comparer.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:o,offer:e,consumption:n})}onResult(e){this.pending=!1,this.error=null;let n=vo(e),i=this.requested?.key??"";if(!n.valid){this.findings=bo(n.findings);return}this.findings=new Map,this.result=n,this.resultKey=i}setComponent(e,n){let i=this.form.components.slice();i[e]={...i[e],...n},Object.keys(n).every(o=>o==="open")?this.form={...this.form,components:i}:this.change({components:i},`components[${e}].amount`)}setBonus(e,n,i){let o=this.form.bonuses.slice();o[e]={...o[e],...n},this.change({bonuses:o},`bonuses[${e}].${i}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||L(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let n={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:n,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return mn(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}state(e,n,i){return{id:`${this.uid}-${e}`,label:n,own:i.filter(o=>o.field===e).map(o=>this.t(`problem.${o.code}`)),found:this.findings.get(e)??[],helpLabel:this.t("action.help")}}messages(e,n){let i=this.state(e,"",n);return K(`${i.id}-msg`,i.own,i.found)}invalid(e,n){return n.some(i=>i.field===e)||(this.findings.get(e)?.length??0)>0}input(e,n,i,o,s,a={}){let l=a.type==="date"?"date":a.decimal?"decimal":a.numeric?"integer":"text";return dt({...this.state(e,n,s),required:a.required,help:a.help,type:l,numberInput:a.type==="number",value:i,min:a.min,max:a.max,maxlength:l==="text"?100:void 0,onInput:o})}durationField(e,n){let i=this.t,o=this.form[e];return Cn({...this.state(e,i(`field.${e}`),n),number:o.number,unit:o.unit,units:Gt.map(s=>[s,i(`unit.${s}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:s=>this.change({[e]:s},e)})}renderForm(e){let n=this.t,i=this.form,o=this.todayDate(),s=q(this.category),a=this.result?.switchDates.earliestStart,l=this.findings.get(null)??[];return c`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${l.length?c`<ul class="messages" role="alert">${l.map(d=>c`<li>${d.message||d.code}</li>`)}</ul>`:m}
      <div class="grid">
        ${this.input("supplier",n("field.supplier"),i.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",n("field.tariff"),i.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",n("field.start"),i.start,d=>this.change({start:d},"start"),e,{type:"date",min:L(o,1),max:Eo(o),help:a?n("offer.help.start",{date:y(a,this.locale)}):n("offer.help.start_unknown")})}
        ${s?this.input("consumption",n("offer.field.consumption",{unit:this.unit??""}),i.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:n(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):m}
      </div>
      ${this.renderComponents(e)}
      ${this.group("terms",n("offer.group.terms"),this.termsSummary(),Za,e,c`<div class="grid">
        ${this.input("minimum_term",n("offer.field.minimum_term"),i.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(Me),numeric:!0,help:n("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${n("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${jt.map(d=>c`<option value=${d} ?selected=${i.renewal===d}>${n(`option.renewal.${d}`)}</option>`)}
          </select>
          ${this.messages("renewal",e)}
        </div>
        ${this.durationField("notice_period",e)}
        ${i.renewal==="indefinite"?this.durationField("renewal_notice",e):m}
        ${i.renewal==="fixed"?this.input("renewal_months",n("field.renewal_months"),i.renewal_months,d=>this.change({renewal_months:d},"renewal_months"),e,{type:"number",min:"1",numeric:!0}):m}
        <div class="field">
          <label for="${this.uid}-gt">${n("field.guarantee_type")}</label>
          <select id="${this.uid}-gt" @change=${d=>this.change({guarantee_type:d.target.value},"guarantee_type")}>
            <option value="" ?selected=${i.guarantee_type===""}>${n("option.not_set")}</option>
            ${Yt.map(d=>c`<option value=${d} ?selected=${i.guarantee_type===d}>${n(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",n("offer.field.guarantee_months"),i.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(Me),numeric:!0})}
      </div>`)}
      ${this.group("bonuses",n("section.bonuses"),this.bonusesSummary(),["bonuses"],e,this.renderBonuses(e))}
    </form>`}rowMessages(e,n){let i=`components[${e}]`,o=[i,`${i}.label`,`${i}.amount`];return{own:n.filter(s=>o.includes(s.field)).map(s=>this.t(`problem.${s.code}`)),found:o.flatMap(s=>this.findings.get(s)??[]),amountInvalid:this.invalid(`${i}.amount`,n)}}renderComponents(e){let n=this.t,i=this.rateDay(),o=it(this.taxPeriods,i),s=pe(this.category);return c`<fieldset>
      <legend>${n("field.components")} *</legend>
      <span class="hint"
        >${o===null?n("offer.help.no_tax_rate",{date:y(i,this.locale)}):n("offer.help.tax_rate",{date:y(i,this.locale),rate:H(o,this.locale)})}</span
      >
      ${Rn({rows:this.form.components,category:this.category,rate:o,locale:this.locale,t:n,idOf:a=>`${this.uid}-c${a}`,messagesOf:a=>this.rowMessages(a,e),onChange:(a,l)=>this.setComponent(a,l),onMode:(a,l)=>this.setComponent(a,Sn(this.form.components[a],l,o,Ze(this.locale))),onRemove:a=>this.change({components:this.form.components.filter((l,d)=>d!==a)},"components")})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,gr(s[0])]},"components")}>
          ${n("action.add_component")}
        </button>
      </div>
      ${this.messages("components",e)}
    </fieldset>`}renderBonuses(e){let n=this.t,i=this.form.bonuses;return c`<div class="bonuses">
      <span class="hint">${n("offer.help.bonuses")}</span>
      ${i.map((o,s)=>{let a=`bonuses[${s}]`;return c`<div class="row" role="group" aria-label=${n("offer.bonus_n",{n:s+1})}>
          ${this.input(`${a}.label`,n("field.label"),o.label,l=>this.setBonus(s,{label:l},"label"),e,{required:!0})}
          ${this.input(`${a}.amount`,n("field.amount"),o.amount,l=>this.setBonus(s,{amount:l},"amount"),e,{required:!0,decimal:!0})}
          ${this.input(`${a}.after_months`,n("offer.field.after_months"),o.after_months,l=>this.setBonus(s,{after_months:l},"after_months"),e,{type:"number",min:"0",max:String(Me),numeric:!0,required:!0})}
          <div class="field">
            <button type="button" class="small danger" @click=${()=>this.change({bonuses:i.filter((l,d)=>d!==s)},"bonuses")}>
              ${n("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(a,e)}
        </div>`})}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${i.length>=fr}
          @click=${()=>this.change({bonuses:[...i,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${n("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </div>`}group(e,n,i,o,s,a){let l=u=>u!==null&&o.some(p=>u===p||u.startsWith(`${p}[`)||u.startsWith(`${p}.`)),d=s.some(u=>l(u.field))||[...this.findings].some(([u,p])=>p.length>0&&l(u));return ut({id:e,title:n,summary:i,open:this.groups.isOpen(e,d),problem:d,onToggle:u=>{this.groups.set(e,u),this.requestUpdate()},content:a})}termsSummary(){let e=this.t,n=this.form,i=[e(`option.renewal.${n.renewal}`)],o=n.minimum_term.trim();i.push(o===""||/^0+$/.test(o)?e("offer.summary.no_minimum_term"):o==="1"?e("contract.month_one"):e("contract.months",{count:o}));let s=Cr(e,n.notice_period);s&&i.push(e("summary.notice",{period:s}));let a=n.guarantee_months.trim();return a&&!/^0+$/.test(a)&&i.push(e("offer.summary.guarantee",{period:a==="1"?e("contract.month_one"):e("contract.months",{count:a})})),i.join(" · ")}bonusesSummary(){let e=this.form.bonuses.map(n=>n.label.trim()).filter(Boolean);return this.form.bonuses.length===0?this.t("summary.none"):e.length?e.join(" · "):this.t("offer.summary.bonuses",{count:this.form.bonuses.length})}status(e){let n=To({pending:this.pending,inputProblems:mn(this.form,this.category).problems.length,ownProblems:e.length,findings:this.findings.size,shown:!!this.result,current:this.resultKey===this.inputKey});return n?this.t(`offer.status.${n}`):""}money(e){return T(e,this.result?.currency??this.currency,this.locale)}monthRef(e,n){let i=this.t;return e?e.last?i("offer.result.month_ref",{month:e.month,date:y(e.last,this.locale)}):i("offer.result.month_only",{month:e.month}):i("offer.result.none_within",{count:n})}renderResult(e){let n=this.t,i=this.locale,o=xo(e,this.category),s=$o(e),a=e.current,l=g=>c`<td class="num">${this.money(g)}</td>`,d=(g,b,x,C=!1)=>c`<tr>
        <th scope="row">${C?c`<strong>${n(g)}</strong>`:n(g)}</th>
        ${a?l(b):c`<td class="num">–</td>`} ${l(x)}
      </tr>`,u=g=>yo(g),p=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],h=e.currency??this.currency,f=this.resultKey!==this.inputKey;return c`<div class="section ${f?"outdated":""}">
      ${o.length?c`<ul class="marks">
            ${o.map(g=>c`<li class=${g.level}>${n(g.key,{count:g.count??0,date:g.date?y(g.date,i):"–"})}</li>`)}
          </ul>`:m}
      <details class="result-line">
        <summary><span>${this.resultLine(e)}</span>${F(he)}</summary>
        <div class="result-body">
          ${a?c`<dl class="terms">
                ${p.map(([g,b,x])=>{let C=u(b);return c`<div>
                    <dt>${n(g,x)}</dt>
                    <dd class="saving ${C}">${Q(b,h,i)}</dd>
                    <dd class="hint">${C==="none"?"–":n(`offer.result.${C}`)}</dd>
                  </div>`})}
                <div>
                  <dt>${n("offer.result.break_even")}</dt>
                  <dd>${this.monthRef(e.breakEven,e.horizonMonths)}</dd>
                </div>
                <div>
                  <dt>${n("offer.result.advantage_ends")}</dt>
                  <dd>${this.monthRef(e.advantageEnds,e.horizonMonths)}</dd>
                </div>
              </dl>`:m}
          <div class="table-wrap">
            <table>
              <caption class="hint">
                ${n("offer.result.first_year",{first:y(e.firstYear.first,i),last:y(e.firstYear.last,i)})}
                · ${n("offer.result.term",{count:e.termMonths})}
              </caption>
              <thead>
                <tr>
                  <th scope="col"><span class="visually-hidden">${n("offer.column.item")}</span></th>
                  <th scope="col" class="num">
                    ${n("offer.column.current")}${a?c`<br /><span class="hint">${oe(a.supplier,a.tariff)}</span>`:m}
                  </th>
                  <th scope="col" class="num">${n("offer.column.offer")}<br /><span class="hint">${oe(this.form.supplier.trim(),this.form.tariff.trim())}</span></th>
                </tr>
              </thead>
              <tbody>
                ${d("offer.row.fixed",a?.fixed??null,e.offer.fixed)}
                ${d("offer.row.consumption_costs",a?.consumptionCosts??null,e.offer.consumptionCosts)}
                ${d("offer.row.total",a?.total??null,e.offer.total,!0)}
                <tr>
                  <th scope="row">${n("offer.row.bonuses")}</th>
                  <td class="num">–</td>
                  <td class="num">${this.money(e.bonusesInTerm)}</td>
                </tr>
                ${d("offer.row.term_costs",s.current,s.offer,!0)}
              </tbody>
            </table>
          </div>
          <p class="flush">
            <strong>${n("offer.basis.label")}:</strong>
            ${n(_o(e,this.category),{count:e.basis.basisDays??0,consumption:Z(e.basis.consumption,e.unit??this.unit,i)})}
          </p>
          ${this.renderSwitch(e)} ${ws(e,{t:this.t,locale:this.locale,currency:e.currency??this.currency,width:this.chartWidth.width})}
          <p class="note">${n("offer.note")}</p>
        </div>
      </details>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||f} @click=${this.take}>${n("offer.action.take")}</button>
        <span class="hint">${n("offer.help.take")}</span>
      </div>
    </div>`}resultLine(e){let n=this.t,i=e.currency??this.currency;return e.current?[`${n("offer.result.saving_per_year")}: ${Q(e.savingPerYear,i,this.locale)}`,`${n("offer.result.break_even")}: ${this.monthRef(e.breakEven,e.horizonMonths)}`].join(" · "):`${n("offer.row.total")}: ${this.money(e.offer.total)}`}renderSwitch(e){let n=this.t,i=wo(e),o=i.filter(a=>a.date===void 0&&a.count===void 0),s=i.filter(a=>a.date!==void 0||a.count!==void 0);return c`<div class="section">
      <h3>${n("offer.switch.title")}</h3>
      <dl class="terms">
        ${s.map(a=>c`<div>
            <dt>${n(a.key)}</dt>
            <dd>${a.count!==void 0?n("offer.switch.days",{count:a.count}):y(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${o.map(a=>c`<p class="flush">${n(a.key)}</p>`)}
      <p class="note">${n("offer.switch.note")}</p>
    </div>`}render(){let e=this.t,n=this.problems(),i=this.status(n);return c`<section class="card section" aria-labelledby="${this.uid}-h">
        <div class="section-head">
          <h2 id="${this.uid}-h">${e("offer.title")}</h2>
          <button @click=${this.back}>${e("action.back")}</button>
        </div>
        <p class="muted flush">${e("offer.intro")}</p>
        ${this.renderForm(n)}
      </section>
      <section class="card section" aria-labelledby="${this.uid}-r">
        <div class="section-head">
          <h2 id="${this.uid}-r">${e("offer.result.title")}</h2>
          <span class="muted" role="status" aria-live="polite">${i}</span>
        </div>
        ${this.error?c`<p class="error-text" role="alert">${this.error}</p>`:m}
        ${this.result?this.renderResult(this.result):c`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};D("household-contracts-offer",Ar);var tl=5,Fr=class extends E{constructor(){super();this.viewport=new se(this);this.timeline=null,this.selected=null,this.t=e=>e,this.locale="en",this.shown=null}static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},shown:{state:!0}}}static{this.styles=[I,ae,k`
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
    `]}render(){let e=this.timeline;if(!e||e.bars.length===0)return c`<p class="muted">${this.t("service.no_contracts")}</p>`;let n=this.t,i=this.viewport.narrow,o=i?Math.ceil(e.ticks.length/tl):1,s=e.ticks.filter((l,d)=>d%o===0),a=this.shownText(e);return c`<div class="scroll" role="group" aria-label=${n("timeline.title")}>
        <div class="track ${i?"fit":""}">
          ${s.map(l=>c`<div class="tick" style="left:${l.left}%">${l.label}</div>`)}
          <div class="axis"></div>
          ${e.gaps.map((l,d)=>this.markButton(`g${d}`,"gap",`left:${l.left}%;width:${l.width}%`,this.gapText(l.first,l.last)))}
          ${e.bars.map(l=>{let d=oe(l.supplier,l.tariff),u=i&&l.supplier||d,p=`${y(l.start,this.locale)} – ${l.openEnded?n("timeline.open_ended"):y(l.end,this.locale)}`;return c`<button
              class="bar ${l.outcome??""} ${l.openEnded?"open":""}"
              style="left:${l.left}%;width:${l.width}%"
              aria-pressed=${this.selected===l.index?"true":"false"}
              aria-label="${d}, ${p}"
              @click=${()=>this.select(l.index)}
            >
              ${u}
            </button>`})}
          ${e.marks.map((l,d)=>this.markButton(`m${d}`,`mark ${l.kind==="guarantee"?"guarantee":l.state==="open"?"open-deadline":""}`,`left:${l.left}%`,this.markText(l)))}
          ${e.today!==null?this.markButton("today","today",`left:${e.today}%`,n("timeline.today_date",{date:y(e.todayDate,this.locale)})):m}
        </div>
      </div>
      ${a?c`<p class="mark-text" role="status">${a}</p>`:m}
      ${this.renderMarkList(e)}
      <ul class="legend" aria-label=${n("timeline.legend")}>
        <li class="swatch-none">${n("outcome.none")}</li>
        <li class="swatch-keep">${n("outcome.keep")}</li>
        <li class="swatch-switched">${n("outcome.switched")}</li>
        <li class="swatch-cancelled">${n("outcome.cancelled")}</li>
        <li class="swatch-gap">${n("timeline.gap_legend")}</li>
      </ul>`}markText(e){let n=this.t,i=e.kind==="guarantee"?n("timeline.guarantee_end"):n(`deadline_kind.${e.kind}`),o=e.kind!=="guarantee"&&e.state?` (${n(`deadline_state.${e.state}`)})`:"";return`${i}: ${y(e.date,this.locale)}${o}`}gapText(e,n){return this.t("timeline.gap",{first:y(e,this.locale),last:y(n,this.locale)})}markButton(e,n,i,o){let s=this.shown===e;return c`<button
      type="button"
      class=${n}
      style=${i}
      aria-label=${o}
      aria-pressed=${s?"true":"false"}
      @click=${()=>this.shown=s?null:e}
    ></button>`}shownText(e){let n=this.shown;if(!n)return null;if(n==="today")return e.today===null?null:this.t("timeline.today_date",{date:y(e.todayDate,this.locale)});let i=Number(n.slice(1));if(n.startsWith("g")){let s=e.gaps[i];return s?this.gapText(s.first,s.last):null}let o=e.marks[i];return o?this.markText(o):null}renderMarkList(e){let n=this.selected;if(n===null)return m;let i=e.marks.filter(a=>a.contract===n).sort((a,l)=>a.date<l.date?-1:a.date>l.date?1:0);if(i.length===0)return m;let o=e.bars.find(a=>a.index===n),s=this.t("timeline.marks_title",{name:o?oe(o.supplier,o.tariff):""});return c`<ul class="mark-list" aria-label=${s}>
      ${i.map(a=>c`<li>${this.markText(a)}</li>`)}
    </ul>`}select(e){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:e},bubbles:!0,composed:!0}))}};D("household-contracts-timeline",Fr);var nl={byItem:new Map,general:[]},rl={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},Pr=class extends E{constructor(){super();this.data=new vn(this);this.viewport=new se(this);this.reported=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.view="sections",this.formDirty=!1}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},view:{state:!0},formDirty:{state:!0}}}static{this.styles=[I,Ce,ae,vs]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}get unsaved(){return this.data.dirty||this.formDirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let e=this.unsaved;e!==this.reported&&(this.reported=e,this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:e},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.view="sections",this.selected=null,this.dialog=null,this.formDirty=!1,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=ar(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?Do(this.validation.findings??[]):nl}openItem(e,n=!1,i,o=[]){if(!this.draft)return;let s=this.today(),a=i??Ee(this.draft,e),l=e;if(n){let d=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;a=i??ao(e.kind,{day:e.kind==="contract"?s:d?.start??s});let u=e.contract!==void 0?this.draft.contracts[e.contract][ot[e.kind]]:this.draft[ot[e.kind]];l={...e,index:u.length}}a&&(this.dialog={type:"item",ref:l,item:a,isNew:n,groups:o})}onFormInput(e){let n=this.dialog;!this.draft||n?.type!=="item"||e.detail.problems.length>0||this.data.check(ge(this.draft,n.ref,e.detail.item).data)}onFormSubmit(e){let n=this.dialog;if(!this.draft||n?.type!=="item")return;let{data:i,ref:o}=ge(this.draft,n.ref,e.detail.item);this.dialog=null,this.formDirty=!1,o.kind==="contract"&&(this.selected=o.index),this.setDraft(i)}onFormDirty(e){this.formDirty=e.detail.dirty}closeDialog(){this.dialog=null,this.formDirty=!1,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let n=no(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=n.contracts.length?ar(n,this.today()):null),this.setDraft(n)}followUp(e,n){if(!this.draft)return;let{data:i,ref:o}=io(this.draft,e,n);this.selected=o.index,this.setDraft(i),this.openItem(o)}startFollowUp(e){this.draft&&(ro(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,n){if(!this.draft||e.contract===void 0)return;let{data:i,ref:o}=oo(this.draft,e.contract,e.index,n);this.setDraft(i),this.openItem(o)}onOfferTake(e){if(!this.draft)return;let n=e.detail,i=Et(this.draft,n.contractKey);i!==null&&Co(this.draft,n.contractKey)?this.dialog={type:"offer_end",contract:i,take:n}:this.takeOffer(n)}takeOffer(e,n){if(!this.draft)return;let{data:i,ref:o}=Ro(this.draft,e.contract,e.contractKey,n);this.view="sections",this.selected=o.index,this.setDraft(i),this.openItem(o)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return c`<div class="page"><div class="banner error" role="alert">${B(this.data.loadError,e,rl)}</div></div>`;if(!this.result||!this.draft)return c`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let n=this.placed(),i=this.draft,o=this.result,s=this.selected!==null?i.contracts[this.selected]:void 0,a=this.sectionContext(i);return this.view==="offer"?c`<div class="page" @hc-form-dirty=${this.onFormDirty}>
        ${this.renderHead(o)} ${this.renderBanners()}
        <household-contracts-offer
          .ws=${this.ws}
          .serviceId=${this.serviceId}
          .category=${i.category}
          .unit=${pn(i.category,o.gas_unit)}
          .meter=${!!o.meter}
          .taxPeriods=${i.tax_periods}
          .today=${o.today}
          .currency=${this.shownCurrency()}
          .t=${e}
          .locale=${this.locale}
          @hc-offer-back=${()=>this.view="sections"}
          @hc-offer-take=${this.onOfferTake}
        ></household-contracts-offer>
        ${this.renderDialog(n,a)} ${this.renderDraftBar()}
      </div>`:c`<div class="page" @hc-form-dirty=${this.onFormDirty}>
      ${this.renderHead(o)} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${Fo(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${l=>this.selected=l.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?ns(a,s,this.selected,n):m}
      ${ys(a,n)} ${$s(a,n)} ${xs(a)}
      ${this.renderDialog(n,a)} ${this.renderDraftBar()}
    </div>`}renderHead(e){let n=this.t,i=yi(e.link?.url),o=e.name??this.serviceId;return c`<div class="head">
      <div class="title">
        <h1>${o}</h1>
        <div class="actions">
          <span class="badge">${n(`category.${e.category??il(this.draft)}`)}</span>
          ${i?c`<a href=${i}>${n("service.manage_link")}</a>`:m}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${this.dirty||this.data.saving?"":this.message??""}</span>
        ${this.view==="sections"&&go(e.category??this.draft?.category)?c`<button @click=${()=>this.view="offer"}>${n("offer.action.open")}</button>`:m}
      </div>
    </div>`}draftState(){let e=this.t,n=this.validation?.findings?.length??0;return this.data.saving?e("status.saving"):this.data.validating?e("status.checking"):n>0?c`<span class="error-text">${e("status.findings",{count:n})}</span>`:this.validation&&!this.data.validateError?e("status.ready"):e("status.unsaved")}renderDraftBar(){if(!this.dirty&&!this.data.saving)return m;let e=this.t;return c`<div class="draft-bar" role="region" aria-label=${e("draft_bar.label")}>
      <span class="draft-state" role="status" aria-live="polite">${this.draftState()}</span>
      <div class="actions">
        <button ?disabled=${this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${this.data.saving||this.data.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,n=[];return this.data.stale&&n.push(c`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&n.push(c`<div class="banner error" role="alert">${e("status.validate_failed")}: ${B(this.data.validateError,e)}</div>`),n.length?c`${n}`:m}renderFindings(){let e=this.t,n=this.dirty?this.validation?.findings??[]:[];return n.length===0?m:c`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:n.length})}</h2>
      <ul>
        ${n.map(i=>{let{ref:o}=fn(i.path??""),s=o?this.describeRef(o):e("findings.service");return c`<li>
            <span>${s}: ${i.message||i.code}</span>
            ${o&&this.draft&&Ee(this.draft,o)?c` <button class="small" @click=${()=>this.showRef(o)}>${e("action.show")}</button>`:m}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let n=this.t,i=n(`kind.${e.kind}`),o=this.draft?Ee(this.draft,e):void 0;if(!o)return i;switch(e.kind){case"contract":return`${i} ${Ke(o)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${n("common.from_date",{date:y(o.valid_from,this.locale)})}`;case"notice":return`${i} ${y(o.effective,this.locale)}`;case"bonus":return`${i} ${o.label}`;case"bill":return`${i} ${y(o.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.shownCurrency(),draft:e,result:this.result,balance:this.balance,dirty:this.dirty,narrow:this.viewport.narrow,open:(n,i,o,s)=>this.openItem(n,i,o,s),ask:n=>this.dialog=n,select:n=>this.selected=n,describe:n=>this.describeRef(n),followUp:n=>this.startFollowUp(n),compare:(n,i)=>{this.compare(n,i)},takeAdvance:(n,i)=>this.takeNewAdvance(n,i)}}takeNewAdvance(e,n){let i=this.draft?Yo(this.draft,e,n):null;i&&(this.selected=i.contract,this.setDraft(i.data),this.openItem(i.ref))}async compare(e,n){if(!this.draft||!Xo(this.draft,e,n))return;this.dialog={type:"compare",contract:e,index:n,result:null};let i=await Jo(this.ws,this.serviceId,this.draft,e,n);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===n&&(this.dialog={type:"compare",contract:e,index:n,...i})}shownCurrency(){return this.result?.currency??this.currency}formContext(e,n){let i=Ze(this.locale);return{category:e.category,taxPeriods:e.tax_periods,periods:n.contract!==void 0?e.contracts[n.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i,currency:this.shownCurrency()}}renderDialog(e,n){if(!this.dialog||!this.draft)return m;let i=this.draft;return bs(this.dialog,e,n,{t:this.t,locale:this.locale,ws:this.ws,serviceId:this.serviceId,gasUnit:this.result?.gas_unit??null,draft:i,saving:this.data.saving,stale:this.data.stale,formContext:o=>this.formContext(i,o),describe:o=>this.describeRef(o),close:()=>this.closeDialog(),formInput:o=>this.onFormInput(o),formSubmit:o=>this.onFormSubmit(o),dateDone:()=>{this.formDirty=!1,this.dialog=null},confirmDelete:o=>this.confirmDelete(o),followUp:(o,s)=>this.followUp(o,s),copyPeriod:(o,s)=>this.copyPeriod(o,s),takeOffer:(o,s)=>this.takeOffer(o,s),save:()=>{this.save()},discard:()=>this.discard(),reload:()=>{this.load()}})}};function il(t){return t?.category??"other"}D("household-contracts-service",Pr);var Bt=["contracts","costs"];function ks(t){let r=(t??"").split("/").filter(Boolean)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return null}}var Lr=class extends E{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.ws=null;this.locale="en";this.currency=void 0;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[I,k`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=li(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}shouldUpdate(e){return e.has("hass")?this.readContext()||e.size>1:!0}readContext(){let e=this.hass;if(!e)return!1;let n=e.language??Wn(e);ci(this.loadedLanguage,n)&&(this.loadedLanguage=n,this.loadTranslations(n));let i=!1;(!this.ws||this.ws.connection!==e.connection||this.ws.language!==e.language)&&(this.ws=ti(()=>this.hass),i=!0);let o=Wn(e);o!==this.locale&&(this.locale=o,i=!0);let s=e.config?.currency;return s!==this.currency&&(this.currency=s,i=!0),i}willUpdate(e){e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let n=await this.hass.loadBackendTranslation?.("config_panel",ie);if(this.loadedLanguage!==e)return;this.localize=n??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=ks(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(vi(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),Or(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let n=this.pathOf(this.serviceId);if(e!==n&&this.dirty){this.pendingPath=e;return}Or(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=ks(e.slice(this.basePath().length))),Or(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=e.composedPath().find(s=>s instanceof HTMLAnchorElement&&s.hasAttribute("href"));if(!n)return;let i=n.getAttribute("href");if(!bi(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:n.target}))return;e.preventDefault(),e.stopPropagation();let o=new URL(i,window.location.origin);this.pendingPath=o.pathname+o.search+o.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let n=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!n)return;e.preventDefault();let i=(Bt.indexOf(this.tab)+n+Bt.length)%Bt.length;this.tab=Bt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let n=this.t;return c`<div role="tablist" aria-label=${n("panel.title")} @keydown=${this.onTabKey}>
        ${Bt.map(i=>c`<button
            role="tab"
            id="tab-${i}"
            aria-selected=${this.tab===i?"true":"false"}
            aria-controls="tabpanel"
            tabindex=${this.tab===i?"0":"-1"}
            @click=${()=>this.tab=i}
          >
            ${n(`tab.${i}`)}
          </button>`)}
      </div>
      <div role="tabpanel" id="tabpanel" aria-labelledby="tab-${this.tab}">
        ${this.tab==="costs"?c`<household-contracts-costs .ws=${this.ws} .currency=${this.currency} .t=${n} .locale=${e}></household-contracts-costs>`:c`<household-contracts-overview
              .ws=${this.ws}
              .currency=${this.currency}
              .t=${n}
              .locale=${e}
              .basePath=${this.basePath()}
            ></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,n=this.locale;return c`
      <header>
        ${this.narrow?c`<button class="icon" aria-label=${e("panel.menu")} @click=${this.toggleMenu}>${F(Li)}</button>`:m}
        ${this.serviceId?c`<button class="icon" aria-label=${e("panel.back")} @click=${()=>this.go(this.basePath())}>${F(Bi)}</button>`:m}
        <h1>${e("panel.title")}</h1>
      </header>
      <main @hc-navigate=${i=>this.go(i.detail.path)}>
        ${this.serviceId?c`<household-contracts-service
              .ws=${this.ws}
              .currency=${this.currency}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${n}
              .narrow=${this.narrow}
              @hc-dirty=${i=>this.dirty=i.detail.dirty}
            ></household-contracts-service>`:this.renderStart(n)}
      </main>
      ${this.pendingPath?He({heading:e("leave.title"),body:c`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),danger:!0,t:e,onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):m}
    `}};function Or(t,r=!1){r?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:r}}))}D("household-contracts-panel",Lr);export{Lr as HouseholdContractsPanel,Bt as TABS,Or as navigate,ks as serviceOf};
