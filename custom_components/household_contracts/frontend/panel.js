/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var $t=globalThis,_t=$t.ShadowRoot&&($t.ShadyCSS===void 0||$t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Xt=Symbol(),mr=new WeakMap,Ye=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==Xt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(_t&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=mr.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&mr.set(e,n))}return n}toString(){return this.cssText}},hr=r=>new Ye(typeof r=="string"?r:r+"",void 0,Xt),R=(r,...n)=>{let e=r.length===1?r[0]:n.reduce((t,i,s)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[s+1],r[0]);return new Ye(e,r,Xt)},fr=(r,n)=>{if(_t)r.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),i=$t.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,r.appendChild(t)}},Jt=_t?r=>r:r=>r instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return hr(e)})(r):r;var{is:ks,defineProperty:Es,getOwnPropertyDescriptor:Cs,getOwnPropertyNames:Rs,getOwnPropertySymbols:Ss,getPrototypeOf:Ts}=Object,xt=globalThis,gr=xt.trustedTypes,Ms=gr?gr.emptyScript:"",As=xt.reactiveElementPolyfillSupport,Xe=(r,n)=>r,Gt={toAttribute(r,n){switch(n){case Boolean:r=r?Ms:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,n){let e=r;switch(n){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},vr=(r,n)=>!ks(r,n),br={attribute:!0,type:String,converter:Gt,reflect:!1,useDefault:!1,hasChanged:vr};Symbol.metadata??=Symbol("metadata"),xt.litPropertyMetadata??=new WeakMap;var Z=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=br){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(n,t,e);i!==void 0&&Es(this.prototype,n,i)}}static getPropertyDescriptor(n,e,t){let{get:i,set:s}=Cs(this.prototype,n)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let a=i?.call(this);s?.call(this,o),this.requestUpdate(n,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??br}static _$Ei(){if(this.hasOwnProperty(Xe("elementProperties")))return;let n=Ts(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(Xe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Xe("properties"))){let e=this.properties,t=[...Rs(e),...Ss(e)];for(let i of t)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let i of t)e.unshift(Jt(i))}else n!==void 0&&e.push(Jt(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return fr(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,t);if(i!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:Gt).toAttribute(e,t.type);this._$Em=n,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(n,e){let t=this.constructor,i=t._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let s=t.getPropertyOptions(i),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Gt;this._$Em=i;let a=o.fromAttribute(e,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,t,i=!1,s){if(n!==void 0){let o=this.constructor;if(i===!1&&(s=this[n]),t??=o.getPropertyOptions(n),!((t.hasChanged??vr)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(n)&&!this.hasAttribute(o._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:i,wrapped:s},o){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,o??e??this[n]),s!==!0||o!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,s]of t){let{wrapped:o}=s,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Z.elementStyles=[],Z.shadowRootOptions={mode:"open"},Z[Xe("elementProperties")]=new Map,Z[Xe("finalized")]=new Map,As?.({ReactiveElement:Z}),(xt.reactiveElementVersions??=[]).push("2.1.2");var sn=globalThis,yr=r=>r,wt=sn.trustedTypes,$r=wt?wt.createPolicy("lit-html",{createHTML:r=>r}):void 0,Cr="$lit$",ie=`lit$${Math.random().toFixed(9).slice(2)}$`,Rr="?"+ie,Ds=`<${Rr}>`,be=document,Ge=()=>be.createComment(""),Ze=r=>r===null||typeof r!="object"&&typeof r!="function",on=Array.isArray,Is=r=>on(r)||typeof r?.[Symbol.iterator]=="function",Zt=`[ 	
\f\r]`,Je=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_r=/-->/g,xr=/>/g,fe=RegExp(`>|${Zt}(?:([^\\s"'>=/]+)(${Zt}*=${Zt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),wr=/'/g,kr=/"/g,Sr=/^(?:script|style|textarea|title)$/i,an=r=>(n,...e)=>({_$litType$:r,strings:n,values:e}),l=an(1),O=an(2),Fo=an(3),ve=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Er=new WeakMap,ge=be.createTreeWalker(be,129);function Tr(r,n){if(!on(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return $r!==void 0?$r.createHTML(n):n}var Ps=(r,n)=>{let e=r.length-1,t=[],i,s=n===2?"<svg>":n===3?"<math>":"",o=Je;for(let a=0;a<e;a++){let c=r[a],d,u,m=-1,f=0;for(;f<c.length&&(o.lastIndex=f,u=o.exec(c),u!==null);)f=o.lastIndex,o===Je?u[1]==="!--"?o=_r:u[1]!==void 0?o=xr:u[2]!==void 0?(Sr.test(u[2])&&(i=RegExp("</"+u[2],"g")),o=fe):u[3]!==void 0&&(o=fe):o===fe?u[0]===">"?(o=i??Je,m=-1):u[1]===void 0?m=-2:(m=o.lastIndex-u[2].length,d=u[1],o=u[3]===void 0?fe:u[3]==='"'?kr:wr):o===kr||o===wr?o=fe:o===_r||o===xr?o=Je:(o=fe,i=void 0);let h=o===fe&&r[a+1].startsWith("/>")?" ":"";s+=o===Je?c+Ds:m>=0?(t.push(d),c.slice(0,m)+Cr+c.slice(m)+ie+h):c+ie+(m===-2?a:h)}return[Tr(r,s+(r[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},Qe=class r{constructor({strings:n,_$litType$:e},t){let i;this.parts=[];let s=0,o=0,a=n.length-1,c=this.parts,[d,u]=Ps(n,e);if(this.el=r.createElement(d,t),ge.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=ge.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Cr)){let f=u[o++],h=i.getAttribute(m).split(ie),g=/([.?@])?(.*)/.exec(f);c.push({type:1,index:s,name:g[2],strings:h,ctor:g[1]==="."?en:g[1]==="?"?tn:g[1]==="@"?nn:Re}),i.removeAttribute(m)}else m.startsWith(ie)&&(c.push({type:6,index:s}),i.removeAttribute(m));if(Sr.test(i.tagName)){let m=i.textContent.split(ie),f=m.length-1;if(f>0){i.textContent=wt?wt.emptyScript:"";for(let h=0;h<f;h++)i.append(m[h],Ge()),ge.nextNode(),c.push({type:2,index:++s});i.append(m[f],Ge())}}}else if(i.nodeType===8)if(i.data===Rr)c.push({type:2,index:s});else{let m=-1;for(;(m=i.data.indexOf(ie,m+1))!==-1;)c.push({type:7,index:s}),m+=ie.length-1}s++}}static createElement(n,e){let t=be.createElement("template");return t.innerHTML=n,t}};function Ce(r,n,e=r,t){if(n===ve)return n;let i=t!==void 0?e._$Co?.[t]:e._$Cl,s=Ze(n)?void 0:n._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(r),i._$AT(r,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(n=Ce(r,i._$AS(r,n.values),i,t)),n}var Qt=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,i=(n?.creationScope??be).importNode(e,!0);ge.currentNode=i;let s=ge.nextNode(),o=0,a=0,c=t[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new et(s,s.nextSibling,this,n):c.type===1?d=new c.ctor(s,c.name,c.strings,this,n):c.type===6&&(d=new rn(s,this,n)),this._$AV.push(d),c=t[++a]}o!==c?.index&&(s=ge.nextNode(),o++)}return ge.currentNode=be,i}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},et=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=Ce(this,n,e),Ze(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==ve&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):Is(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&Ze(this._$AH)?this._$AA.nextSibling.data=n:this.T(be.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,i=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=Qe.createElement(Tr(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new Qt(i,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(n){let e=Er.get(n.strings);return e===void 0&&Er.set(n.strings,e=new Qe(n)),e}k(n){on(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let s of n)i===e.length?e.push(t=new r(this.O(Ge()),this.O(Ge()),this,this.options)):t=e[i],t._$AI(s),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=yr(n).nextSibling;yr(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},Re=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,i,s){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=p}_$AI(n,e=this,t,i){let s=this.strings,o=!1;if(s===void 0)n=Ce(this,n,e,0),o=!Ze(n)||n!==this._$AH&&n!==ve,o&&(this._$AH=n);else{let a=n,c,d;for(n=s[0],c=0;c<s.length-1;c++)d=Ce(this,a[t+c],e,c),d===ve&&(d=this._$AH[c]),o||=!Ze(d)||d!==this._$AH[c],d===p?n=p:n!==p&&(n+=(d??"")+s[c+1]),this._$AH[c]=d}o&&!i&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},en=class extends Re{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},tn=class extends Re{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},nn=class extends Re{constructor(n,e,t,i,s){super(n,e,t,i,s),this.type=5}_$AI(n,e=this){if((n=Ce(this,n,e,0)??p)===ve)return;let t=this._$AH,i=n===p&&t!==p||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,s=n!==p&&(t===p||i);i&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},rn=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){Ce(this,n)}};var Fs=sn.litHtmlPolyfillSupport;Fs?.(Qe,et),(sn.litHtmlVersions??=[]).push("3.3.3");var Mr=(r,n,e)=>{let t=e?.renderBefore??n,i=t._$litPart$;if(i===void 0){let s=e?.renderBefore??null;t._$litPart$=i=new et(n.insertBefore(Ge(),s),s,void 0,e??{})}return i._$AI(r),i};var ln=globalThis,S=class extends Z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Mr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ve}};S._$litElement$=!0,S.finalized=!0,ln.litElementHydrateSupport?.({LitElement:S});var Os=ln.litElementPolyfillSupport;Os?.({LitElement:S});(ln.litElementVersions??=[]).push("4.2.2");var X="household_contracts";function cn(r){let n=r?.code;return typeof n=="string"&&n!==""?n:"unknown_error"}var Ls=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function kt(r,n){return{codes:Object.fromEntries(n.map(e=>[e,`${r}.${e}`])),other:`${r}.other`}}function L(r,n,e={}){let t=cn(r),i=e.codes?.[t];return i?n(i):Ls.includes(t)?n(`error.${t}`):n(e.other??"error.other",{message:Bs(r)})}function Bs(r){return r?.message??String(r)}function Et(r){return r.callWS({type:`${X}/overview`})}function Ar(r,n){return r.callWS({type:`${X}/service`,service_id:n})}function tt(r){return r.language?{language:r.language}:{}}function Dr(r,n,e){return r.callWS({type:`${X}/validate`,service_id:n,data:e,...tt(r)})}function Ir(r,n,e,t){return r.callWS({type:`${X}/save`,service_id:n,data:e,revision:t,...tt(r)})}function Pr(r,n){return r.callWS({type:`${X}/costs`,year:n,...tt(r)})}function Fr(r,n,e,t){return r.callWS({type:`${X}/compare_offer`,service_id:n,offer:e,...t===null?{}:{consumption:t},...tt(r)})}function Ct(r,n,e,t){return r.callWS({type:`${X}/compare_bill`,service_id:n,contract_id:e,bill:t,...tt(r)})}function Or(r,n){return r.connection.subscribeMessage(n,{type:`${X}/subscribe`})}function A(r,n){customElements.get(r)||customElements.define(r,n)}var Lr="component.household_contracts.config_panel.";function dn(r){return(n,e)=>(r?r(Lr+n,e):"")||n}function un(r,n){return!!n&&r!==n}function se(r,n,e){if(e===1){let t=n.lastIndexOf("."),i=`${n.slice(0,t)}_one${n.slice(t)}`,s=r(i,{count:e});if(s!==i)return s}return r(n,{count:e})}var Se="2000-01-01",Te="2099-12-31";var Rt=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],Br=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Nr=new Set(["internet","mobile"]),nt=["indefinite","fixed","none"],rt=["days","weeks","months"],it=["full","restricted","energy_only","fixed_price"],mn=["energy_de","telecom_de","window","none"],hn=["keep","switched","cancelled"],fn=["increase","decrease","terms"],pn=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Ur=["per_day","per_month","per_year"],gn=[1,2,3,6,12],ye=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"];function B(r){return Br.has(r)}function oe(r){return r==="unit_price"?["per_unit"]:Ur}function J(r){return B(r)?pn:pn.filter(n=>n!=="unit_price")}function bn(r){return r?.locale?.language||r?.language||"en"}function v(r,n){if(!r)return"–";let e=new Date(`${r}T00:00:00Z`);return Number.isNaN(e.getTime())?r:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function T(r,n,e,t=2){if(r==null||r==="")return"–";let i=typeof r=="number"?r:Number(r);if(!Number.isFinite(i))return String(r);let s={minimumFractionDigits:Math.min(2,t),maximumFractionDigits:t};n&&(s.style="currency",s.currency=n);try{return new Intl.NumberFormat(e,s).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(i)}}function Me(r){return new Intl.NumberFormat(r).formatToParts(1.5).find(n=>n.type==="decimal")?.value??"."}function St(r,n,e){return T(r,n,e,0).replace(/[.,]00(?=\D*$)/,"")}function ee(r,n){return[r,n].filter(Boolean).join(" ")||"–"}function H(r,n){if(r==null||r==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(r);if(!e)return r;let t=new Intl.NumberFormat(n).formatToParts(1234.5),i=t.find(a=>a.type==="group")?.value??",",s=t.find(a=>a.type==="decimal")?.value??".",o=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${o}${e[3]?s+e[3]:""}`}function st(r,n="short"){let e=new Intl.DateTimeFormat(r,{month:n,timeZone:"UTC"});return Array.from({length:12},(t,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function Ae(r,n){return r===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(r/100)}function j(r,n,e){if(r===null)return"–";let t=T(Math.abs(r),n,e);return Math.abs(r)<.005?t:`${r>0?"+":"−"}${t}`}function $e(r,n,e){if(r===null)return"–";let t=Math.abs(r)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:t}).format(r);return n?`${i} ${n}`:i}function Hr(r,n){if(!n.dirty||!r||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(r,n.origin)}catch{return!1}return e.origin!==n.origin?!1:qr(e.pathname)!==qr(n.currentPath)}function Kr(r,n,e){return r&&n!==null&&n!==e}function qr(r){return r.length>1&&r.endsWith("/")?r.slice(0,-1):r}var Tt=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(t=>t!==n&&t!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var D=R`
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
`;function E(r){return r!==null&&typeof r=="object"&&!Array.isArray(r)?r:null}function b(r){return typeof r=="number"&&Number.isFinite(r)?r:typeof r=="string"&&r.trim()!==""&&Number.isFinite(Number(r))?Number(r):null}function N(r){return b(r)??0}function _(r){return typeof r=="string"&&r!==""?r:null}function ot(r,n=4){if(!(r>0))return 1;let e=r/n,t=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(s=>s*t>=e)??10)*t}function at(r){let n="",e=!1;for(let t of r){if(!t){e=!1;continue}n+=`${e?"L":"M"}${t.x} ${t.y}`,e=!0}return n}var zr=["energy_water","telecommunication","insurance","other"],Wr="electricity_feed_in",kn={contract:0,price:0,meter:0};function jr(r){return B(r)?"energy_water":Nr.has(r)?"telecommunication":r==="insurance"?"insurance":"other"}function q(r,n,e=1){return r===null&&n===null?null:(r??0)+e*(n??0)}function Ns(r){return{contract:N(r.days_without_contract),price:N(r.days_without_price),meter:N(r.days_without_meter)}}function Yr(r){return r.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),kn)}function Xr(r){return r.contract+r.price+r.meter>0}function ct(r,n,e=kn){if(!r)return null;let t=b(r.fixed),i=b(r.consumption_costs),s=b(r.bonuses),o=b(r.total)??q(t,i),a=b(r.total_after_bonuses)??(o===null?null:o+(n?1:-1)*(s??0));return{fixed:t,consumptionCosts:i,bonuses:s,total:o,totalAfterBonuses:a,consumption:b(r.consumption),complete:typeof r.complete=="boolean"?r.complete:!Xr(e),missing:e}}function Jr(r,n,e,t,i){let s=b(e)??q(r.total,b(n?.total)),o=s===null||r.total===null?0:s-r.total;return{fixed:q(r.fixed,b(n?.fixed)),consumptionCosts:q(r.consumptionCosts,b(n?.consumption_costs)),bonuses:r.bonuses,total:s,totalAfterBonuses:b(t)??q(r.totalAfterBonuses,o),consumption:q(r.consumption,b(n?.consumption)),complete:i,missing:r.missing}}var dt={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:kn};function lt(r,n=[]){if(r.every(t=>t===null))return null;let e=dt;return r.forEach((t,i)=>{let s=t??{...dt,complete:!1},o=n[i]??1;e={fixed:q(e.fixed,s.fixed,o),consumptionCosts:q(e.consumptionCosts,s.consumptionCosts,o),bonuses:q(e.bonuses,s.bonuses),total:q(e.total,s.total,o),totalAfterBonuses:q(e.totalAfterBonuses,s.totalAfterBonuses,o),consumption:q(e.consumption,s.consumption,o),complete:e.complete&&s.complete,missing:Yr([e.missing,s.missing])}}),e}function vn(r,n=[]){return{expectedBonuses:r.reduce((e,t)=>e+t.expectedBonuses,0),year:lt(r.map(e=>e.year),n)??dt,soFar:lt(r.map(e=>e.soFar),n),previous:lt(r.map(e=>e.previous),n),previousSoFar:lt(r.map(e=>e.previousSoFar),n)}}function yn(r){return typeof r=="number"?r:Number(String(r).slice(5,7))}function Gr(r,n){let e=r.kind==="mixed"||r.kind==="projected"?r.kind:"actual",t=Ns(r),i={...ct(r,n,t)??dt,complete:!Xr(t)},s=typeof r.complete=="boolean"?r.complete:i.complete,o=r.projected??null;return{month:yn(r.month),kind:e,actual:i,figures:Jr(i,o,r.expected_total,r.expected_total_after_bonuses,s),consumption:q(i.consumption,b(o?.consumption)),projection:o?.projection??null,previous:ct(r.previous,n)}}function Us(r,n){let e=r.income??r.category===Wr,t=(r.months??[]).map(u=>Gr(u,e)).sort((u,m)=>u.month-m.month),i=Yr(t.map(u=>u.actual.missing)),s=r.total??null,o=ct(s,e,i)??lt(t.map(u=>u.actual))??dt,a=n?Jr(o,s?.projected,s?.expected_total,s?.expected_total_after_bonuses,o.complete):o,c=n?{...o,complete:t.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(r.bonuses_expected??[]).reduce((u,m)=>u+N(m.amount),0);return{id:r.service_id,name:r.name,category:r.category,group:e?"income":r.group??jr(r.category),unit:r.unit??null,meter:r.meter??t.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:n?b(s?.bonuses_expected)??d:0,soFar:c,previous:ct(s?.previous,e),previousSoFar:n?ct(s?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:b(r.average_unit_price),incompleteMonths:b(r.incomplete_months)??b(s?.incomplete_months)??t.filter(u=>!u.figures.complete).length,months:t}}function Zr(r){let n=!!r.current,e=(r.services??[]).map(f=>Us(f,n)),t=(f,h)=>f.name.localeCompare(h.name),i=(f,h)=>({key:f,rows:h.sort(t),...vn(h)}),s=f=>{let h=zr.indexOf(f);return h<0?zr.length:h},o=new Map;for(let f of e.filter(h=>!h.income))o.set(f.group,[...o.get(f.group)??[],f]);let a=[...o.entries()].sort(([f],[h])=>s(f)-s(h)).map(([f,h])=>i(f,h)),c=e.filter(f=>f.income),d=c.length?i("income",c):null,u=vn(a),m=d?vn([u,d],[1,-1]):u;return{year:r.year,today:r.today,currency:r.currency??void 0,current:n,firstYear:Math.min(b(r.first_year)??r.year,r.year),blocks:a,income:d,costs:u,net:m,services:e,errors:r.errors??[]}}function Ie(r,n){return r?n==="after"?r.totalAfterBonuses:r.total:null}function ut(r,n,e){let t=Ie(r,e),i=Ie(n,e);if(t===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let s=t-i;return{previous:i,delta:s,percent:Math.abs(i)<.005?null:s/Math.abs(i)*100,complete:!!(r?.complete&&n?.complete)}}function Qr(r,n){let e=[];for(let t=n;t>=Math.min(r,n);t-=1)e.push(t);return e}function ae(r,n,e=0,t=!1){if(!n||n.complete)return"";let i=[];return t&&i.push(r("costs.missing.projection")),n.missing.contract&&i.push(se(r,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(se(r,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(se(r,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(se(r,"costs.missing.months",e)),i.length||i.push(r("costs.missing.other")),`${r("costs.incomplete")}: ${i.join(", ")}`}function ei(r,n){let e=n?r.services.filter(i=>i.id===n):r.services,t=[];for(let i=1;i<=12;i+=1){let s=0,o=0,a=0,c=null,d=null,u="actual",m=!0;for(let f of e){let h=f.months.find($=>$.month===i);if(!h)continue;(h.kind==="projected"||h.kind==="mixed"&&u==="actual")&&(u=h.kind),m&&=h.figures.complete,f.income?a+=h.figures.total??0:(s+=h.figures.fixed??0,o+=h.figures.consumptionCosts??0);let g=h.previous?.total;g!=null&&(f.income?d=(d??0)+g:c=(c??0)+g)}e.every(f=>f.income)&&d!==null&&(c=-d),t.push({month:i,fixed:s,consumption:o,income:a,previous:c,kind:u,complete:m})}return t}function ti(r,n=720,e=260){let t=64,i=12,s=24,o=n-t-8,a=e-i-s,c=Math.max(0,...r.map(k=>Math.max(k.fixed+k.consumption,k.previous??0))),d=Math.min(0,...r.map(k=>Math.min(-k.income,k.previous??0))),u=ot(c-d||1),m=Math.max(u,Math.ceil(c/u-1e-9)*u),f=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,h=a/(m-f),g=k=>i+(m-k)*h,$=[];for(let k=Math.ceil(f/u-1e-9)*u;k<=m+u/2;k+=u)$.push({value:U(k)||0,y:U(g(k))});let w=o/12,F=Math.max(4,w*.6),he=r.map((k,Y)=>{let y=U(t+Y*w+(w-F)/2),C=g(Math.max(0,k.fixed)),x=g(Math.max(0,k.fixed)+Math.max(0,k.consumption));return{month:k.month,x:y,width:U(F),fixed:{y:U(C),height:U(g(0)-C)},consumption:{y:U(x),height:U(C-x)},income:{y:U(g(0)),height:U(g(-Math.max(0,k.income))-g(0))},hatched:k.kind!=="actual",mixed:k.kind==="mixed"}}),Ee=r.map((k,Y)=>k.previous===null?null:{x:U(t+Y*w+w/2),y:U(g(k.previous))});return{width:n,height:e,left:t,top:i,plotWidth:o,plotHeight:a,zero:U(g(0)),ticks:$,bars:he,line:Ee}}function U(r){return Math.round(r*100)/100}var Vr=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function ni(r){return`household-costs-${r}.csv`}function ri(r,n){let e=Me(n),t=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return qs(a).replace(".",e);let c=String(a),d=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},s=[Vr.join(t)],o=[...r.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of o){let c=a.income??a.category===Wr,d=[...a.months??[]].sort((u,m)=>yn(u.month)-yn(m.month));for(let u of d){let m=Gr(u,c),f=u.projected??null,h=String(m.month).padStart(2,"0"),g={year:r.year,month:`${r.year}-${h}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??jr(a.category),kind:m.kind,complete:m.figures.complete?"yes":"no",days:b(u.days),days_without_contract:b(u.days_without_contract),days_without_price:b(u.days_without_price),days_without_meter:b(u.days_without_meter),fixed:m.actual.fixed,consumption_costs:m.actual.consumptionCosts,consumption:m.actual.consumption,unit:a.unit??null,bonuses:m.actual.bonuses,total:m.actual.total,total_after_bonuses:m.actual.totalAfterBonuses,projected_fixed:b(f?.fixed),projected_consumption_costs:b(f?.consumption_costs),projected_consumption:b(f?.consumption),projection:f?.projection??null,expected_total:m.kind==="actual"?null:m.figures.total,expected_total_after_bonuses:m.kind==="actual"?null:m.figures.totalAfterBonuses,previous_total:m.previous?.total??null,previous_total_after_bonuses:m.previous?.totalAfterBonuses??null,currency:r.currency??null};s.push(Vr.map($=>i(g[$])).join(t))}}return`${s.join(`\r
`)}\r
`}function qs(r){let n=r.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var ii=R`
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
`;function En(r,n,e,t,i){return n.height<=0?p:O`<rect class=${t} x=${r} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function Mt(r,n=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${r} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":p}></rect>
  </svg>`}function Hs(){return O`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function si(r){let{months:n,t:e,locale:t,currency:i}=r,s=ti(n),o=st(t),a=st(t,"long"),c=g=>T(g,i,t),d=g=>St(g,i,t),u=n.some(g=>g.previous!==null),m=n.some(g=>g.kind!=="actual"),f=s.left+s.plotWidth,h=s.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:r.title})}</figcaption>
    <svg viewBox="0 0 ${s.width} ${s.height}" aria-hidden="true" focusable="false">
      <defs>${Hs()}</defs>
      ${s.ticks.map(g=>O`<line class=${g.value===0?"axis":"grid"} x1=${s.left} x2=${f} y1=${g.y} y2=${g.y}></line>
          <text x=${s.left-6} y=${g.y+4} text-anchor="end">${d(g.value)}</text>`)}
      ${s.bars.map((g,$)=>O`<g>
          ${En(g.x,g.fixed,g.width,"fixed",g.hatched)}
          ${En(g.x,g.consumption,g.width,"consumption",g.hatched)}
          ${En(g.x,g.income,g.width,"income",g.hatched)}
          ${n[$].complete?p:O`<circle class="incomplete" cx=${g.x+g.width/2} cy=${Math.min(g.consumption.y,g.fixed.y,s.zero)-6} r="3"></circle>`}
          <text x=${s.left+$*h+h/2} y=${s.height-6} text-anchor="middle">${o[$]}</text>
        </g>`)}
      ${u?O`<path class="previous" d=${at(s.line)}></path>
          ${s.line.map(g=>g?O`<circle class="previous-dot" cx=${g.x} cy=${g.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${Mt("fixed")}${e("costs.column.fixed")}</li>
      <li>${Mt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${r.hasIncome?l`<li>${Mt("income")}${e("costs.income")}</li>`:p}
      ${m?l`<li>${Mt("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17" style="stroke:var(--primary-text-color);stroke-width:2;stroke-dasharray:5 3;fill:none"></path></svg>${e("costs.column.previous")}
          </li>`:p}
      ${n.some(g=>!g.complete)?l`<li>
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
        ${n.map((g,$)=>l`<tr>
            <th scope="row">${a[$]}</th>
            <td>${c(g.fixed)}</td>
            <td>${c(g.consumption)}</td>
            ${r.hasIncome?l`<td>${c(g.income)}</td>`:p}
            <td>${c(g.previous)}</td>
            <td>${[e(`costs.kind.${g.kind}`),g.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var Ks=/^(\d{4})-(\d{2})-(\d{2})$/;function Pe(r){if(typeof r!="string")return!1;let n=Ks.exec(r);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===r:!1}function Cn(r){let[n,e,t]=r.split("-").map(Number);return new Date(Date.UTC(n,e-1,t))}function oi(r){return r.toISOString().slice(0,10)}function P(r,n){let e=Cn(r);return e.setUTCDate(e.getUTCDate()+n),oi(e)}function _e(r,n){let[e,t,i]=r.split("-").map(Number),s=e*12+(t-1)+n,o=Math.floor(s/12),a=s-o*12,c=new Date(Date.UTC(o,a+1,0)).getUTCDate();return oi(new Date(Date.UTC(o,a,Math.min(i,c))))}function At(r,n){return Math.round((Cn(n).getTime()-Cn(r).getTime())/864e5)}function le(r=new Date){let n=r.getFullYear(),e=String(r.getMonth()+1).padStart(2,"0"),t=String(r.getDate()).padStart(2,"0");return`${n}-${e}-${t}`}function Rn(...r){let n=null;for(let e of r)e&&(n===null||e>n)&&(n=e);return n}function ai(...r){let n=null;for(let e of r)e&&(n===null||e<n)&&(n=e);return n}var li=["fixed","consumption_costs","bonuses","total"],zs=new Set(["unreadable","meter_unreadable","calculation_failed"]);function Sn(r,n,e){return r?n==="fixed"?r.fixed:n==="consumption_costs"?r.consumptionCosts:n==="bonuses"?r.bonuses:Ie(r,e):null}var Tn=class extends S{constructor(){super();this.request=0;this.t=e=>e,this.locale="en",this.narrow=!1,this.currentYear=Number(le().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[D,ii,R`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let t=++this.request;this.loading=!0;try{let i=await Pr(this.hass,e);if(t!==this.request)return;this.result=i,this.view=Zr(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(s=>s.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(t!==this.request)return;this.error=i??new Error("unknown")}finally{t===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([ri(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=ni(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),0)}money(e){return T(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:p}render(){let e=this.t,t=this.view,i=Qr(t?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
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
      ${this.error?l`<div class="card error-text" role="alert">${L(this.error,e)}</div>`:p}
      ${t&&!this.error?this.renderYear(t):p}
    </div>`}renderYear(e){let t=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${t("costs.no_services")}</p>`;let i=e.services.find(s=>s.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p style="margin:0 0 4px">${t("costs.error.heading")}</p>
            <ul style="margin:0">
              ${e.errors.map(s=>{let o=zs.has(s.code)?s.code:"other";return l`<li>${t(`costs.error.${o}`,{name:s.name})}</li>`})}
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
        ${si({months:ei(e,i?.id??null),t,locale:this.locale,currency:e.currency,title:i?.name??t("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let t=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${t("costs.column.service")}</th>
          ${li.map(s=>l`<th class="num" scope="col">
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
              ${$e(o,t.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:T(a,e.currency,this.locale,4),unit:t.unit??""})}`:p}
            </span>`:p}
        ${t.incompleteMonths?l`<span class="sub">${se(i,"costs.months.incomplete",t.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,t,t.incompleteMonths,t.income)}
    </tr>`}renderTotalRow(e,t,i,s,o=!1){return l`<tr class=${s}>
      <th class="name" scope="row">${t}</th>
      ${this.renderFigures(e,i,0,o)}
    </tr>`}renderFigures(e,t,i,s){let o=this.t,a=this.basis,c=li.map(m=>{let f=m==="total"?this.mark(ae(o,e.current?t.soFar:t.year,i)):p;if(!e.current)return l`<td class="num">${this.money(Sn(t.year,m,a))}${f}</td>`;let h=m==="total"?this.mark(ae(o,t.year,i)):p,g=m==="bonuses"?t.expectedBonuses||null:Sn(t.year,m,a),$=g===null?m==="bonuses"?p:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${o(m==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(g)})}${h}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(Sn(t.soFar,m,a))}${f}</span>
        ${$}
      </td>`});if(!e.current){let m=ut(t.year,t.previous,a);return l`${c}
        <td class="num">${this.money(m.previous)}${this.mark(ae(o,t.previous))}</td>
        <td class="num">${this.renderDelta(m,s)}</td>`}let d=ut(t.soFar,t.previousSoFar,a),u=ut(t.year,t.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(ae(o,t.previousSoFar))}</span>
        <span class="line sub">${o("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(ae(o,t.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,s)}</span>
        <span class="line sub expected">${this.renderDelta(u,s)}</span>
      </td>`}renderDelta(e,t=!1){let i=this.t;if(e.delta===null)return l`–`;let s=t?-e.delta:e.delta,o=s>.005?"up":s<-.005?"down":"",a=Ae(e.percent,this.locale);return l`<span class=${o}>${j(e.delta,this.view?.currency,this.locale)}${a?` (${a})`:""}</span>${e.complete?p:this.mark(i("costs.comparison_incomplete"))}`}renderMonths(e,t){let i=this.t,s=st(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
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
      ${e.meter?l`<td class=${d}>${$e(t.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(Ie(a,o))}${this.mark(ae(s,a,0,u))}</td>
      <td class="num">${this.money(Ie(t.previous,o))}${this.mark(ae(s,t.previous))}</td>
      <td class="num">${this.renderDelta(ut(a,t.previous,o),e.income)}</td>
    </tr>`}};A("household-contracts-costs",Tn);var Mn=class extends S{static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0}}}constructor(){super(),this.heading="",this.open=!1,this.wide=!1}static{this.styles=[D,R`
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
    </dialog>`}updated(n){if(!n.has("open"))return;let e=this.renderRoot.querySelector("dialog");e&&(this.open&&!e.open&&e.showModal(),!this.open&&e.open&&e.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(n){n.preventDefault(),this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};A("household-contracts-dialog",Mn);function Fe(r){return l`<household-contracts-dialog open .heading=${r.heading} @hc-dialog-cancel=${r.onCancel}>
    ${r.body}
    <div class="buttons">
      <button @click=${r.onCancel}>${r.cancel}</button>
      <button class="primary" @click=${r.onConfirm}>${r.confirm}</button>
    </div>
  </household-contracts-dialog>`}function pt(r){let n=E(r),e=n?b(n.balance):null;if(!n||e===null)return null;let t=n.warning==="shortfall"||n.warning==="surplus"?n.warning:null;return{balance:e,low:b(n.balance_low),high:b(n.balance_high),advances:b(n.advances),threshold:b(n.warning_threshold),drift:b(n.consumption_drift),warning:t,projection:_(n.projection),assumedPrices:n.assumed_prices===!0,periodStart:_(n.period_start),periodEnd:_(n.period_end)}}var ci=/^-?\d+(\.\d+)?$/;function K(r){if(!ci.test(r))return null;let n=r.startsWith("-"),e=n?r.slice(1):r,[t,i=""]=e.split("."),s=BigInt(t+i);return{coef:n?-s:s,scale:i.length}}function ce(r){let n=r.coef<0n,e=(n?-r.coef:r.coef).toString(),t=r.scale;for(;t>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),t-=1;t>0&&e==="0"&&(t=0),e=e.padStart(t+1,"0");let i=e.slice(0,e.length-t),s=e.slice(e.length-t);return(n&&e.replace(/0/g,"")!==""?"-":"")+(s?`${i}.${s}`:i)}function di(r){let n=K(r);if(n===null)return 0;let e=ce(n),t=e.indexOf(".");return t<0?0:e.length-t-1}function te(r){return 10n**BigInt(r)}function An(r,n,e){let t=r*te(e),i=n;i<0n&&(t=-t,i=-i);let s=t<0n,o=s?-t:t,a=o/i,d=o%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:s?-a:a,scale:e}}function Vs(r,n){return r.scale<=n?r:An(r.coef,te(r.scale),n)}function ui(r,n,e=6){let t=K(r),i=K(n);if(t===null||i===null)return null;let s=te(2+i.scale)+i.coef,o=t.coef*s,a=te(t.scale+i.scale+2);return ce(An(o,a,e))}function pi(r,n,e=10){let t=K(r),i=K(n);if(t===null||i===null)return null;let s=te(2+i.scale)+i.coef;if(s===0n)return null;let o=t.coef*te(2+i.scale),a=s*te(t.scale);return ce(An(o,a,e))}function mt(r){let n=r.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let t=n.replace(",","."),i=t.startsWith(".")?`0${t}`:t.replace(/^-\./,"-0.");if(!ci.test(i))return null;let s=K(i);return s===null?null:ce(s)}function mi(r,n){let e=K(r),t=K(n);if(e===null||t===null)return null;let i=Math.max(e.scale,t.scale),s=e.coef*te(i-e.scale),o=t.coef*te(i-t.scale);return s===o?0:s<o?-1:1}function Oe(r,n=6){let e=K(r);return e===null?r:ce(Vs(e,n))}var hi=["price_period","notice","bonus","advance","bill"],Le={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function ht(r){return hi.includes(r.kind)?`contract:${r.contract}/${r.kind}:${r.index}`:`${r.kind}:${r.index}`}function I(r){return JSON.parse(JSON.stringify(r))}function Dt(r){return Array.isArray(r)?`[${r.map(Dt).join(",")}]`:r!==null&&typeof r=="object"?`{${Object.entries(r).filter(([,e])=>e!==void 0).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${JSON.stringify(e)}:${Dt(t)}`).join(",")}}`:JSON.stringify(r)??"null"}function fi(r,n){return r===null||n===null?!1:Dt(r)!==Dt(n)}function gi(r){return{...r,price_periods:r.price_periods??[],notices:r.notices??[],bonuses:r.bonuses??[],advances:r.advances??[],bills:r.bills??[]}}function bi(r){let n=I(r);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(gi),n}function In(r,n){let e=Le[n.kind];if(hi.includes(n.kind)){let t=r.contracts[n.contract??-1];if(!t)throw new RangeError(`no contract ${n.contract}`);return t[e]}return r[e]}function xe(r,n){try{return In(r,n)[n.index]}catch{return}}function de(r,n,e){let t=I(r),i=In(t,n),s=n.kind==="contract"?gi(e):e,o=n.index;return o<0||o>=i.length?(i.push(I(s)),o=i.length-1):i[o]=I(s),{data:t,ref:{...n,index:o}}}function vi(r,n){let e=xe(r,n);if(!e)return{};if(n.kind==="contract"){let t=e;return{price_periods:t.price_periods.length,notices:t.notices.length,bonuses:t.bonuses.length,advances:t.advances.length,bills:(t.bills??[]).length}}if(n.kind==="price_period"){let t=e,i=r.contracts[n.contract??-1],s=t.period_id?i.notices.filter(o=>o.period_id===t.period_id).length:0;return{components:t.components.length,linked_notices:s}}return{}}function yi(r,n){let e=I(r),t=In(e,n),[i]=t.splice(n.index,1);if(n.kind==="price_period"&&i){let s=i.period_id;if(s)for(let o of e.contracts[n.contract??-1].notices)o.period_id===s&&(o.period_id=null)}return e}function Ws(r){return r.first_term_end?r.first_term_end:r.minimum_term&&r.start?P(_e(r.start,r.minimum_term),-1):null}function z(r){return r.end?r.end:r.renewal==="none"?Ws(r):null}function $i(r,n){let e=z(r);return!!(n&&e&&n>e)}function _i(r,n){let e=z(r);return!e||!n.valid_from?!1:(n.in_arrears?_e(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}var js=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function xi(r){return!z(r)}function Ys(r,n){let e=n??z(r);if(!e)throw new Error("end_required");let t={supplier:r.supplier,start:P(e,1),renewal:r.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of js){let s=r[i];s!=null&&(t[i]=I(s))}return t}function wi(r,n,e){let t=I(r),i=t.contracts[n];if(!i)throw new RangeError(`no contract ${n}`);if(!z(i)){if(!e)throw new Error("end_required");i.end=e}let s=Ys(i),o=de(t,{kind:"contract",index:-1},s);return t=o.data,{data:t,ref:o.ref}}function Xs(r,n){return{valid_from:n,valid_to:null,components:r.components.map(t=>{let{gross:i,includes_tax:s,...o}=I(t);return t.includes_tax&&t.gross!==void 0?{...o,gross:t.gross,includes_tax:!0}:o}),source_ref:null}}function ki(r,n,e,t){let i=xe(r,{kind:"price_period",contract:n,index:e});if(!i)throw new RangeError(`no price period ${e}`);return de(r,{kind:"price_period",contract:n,index:-1},Xs(i,t))}function Be(r,n){if(!n)return null;let e=null;for(let t of r)t.valid_from<=n&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e?e.rate:null}function ft(r,n){let e=r.taxed!==!1;if(r.includes_tax&&r.gross!==void 0)return e?{net:n===null?null:pi(r.gross,n),gross:r.gross}:{net:r.gross,gross:r.gross};let t=r.net??null;return t===null?{net:null,gross:null}:e?{net:t,gross:n===null?null:ui(t,n,6)}:{net:t,gross:t}}function Pn(r,n,e){let t=ft(r,e);return(n==="gross"?t.gross:t.net)??""}function Ei(r,n,e,t){let i=mt(e);if(i===null)return null;let{net:s,gross:o,includes_tax:a,...c}=r;return mt(Pn(r,n,t))===i?I(r):n==="gross"&&r.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function Fn(r){let n=I(r);for(let e of n.contracts)for(let t of e.price_periods)t.components=t.components.map(i=>{let{gross:s,includes_tax:o,net:a,...c}=i;return o&&s!==void 0?{...c,gross:s,includes_tax:!0}:a===void 0?c:{...c,net:a}});return n}function On(r){return r.contracts.map((n,e)=>({start:n.start??"",index:e})).sort((n,e)=>n.start<e.start?-1:n.start>e.start?1:n.index-e.index).map(n=>n.index)}function Ln(r,n){let e=On(r);if(e.length===0)return null;let t=null;for(let i of e)r.contracts[i].start<=n&&(t=i);return t??e[0]}function Ne(r,n){let e=r.trim();return{value:e===""?null:e,problem:n!==void 0&&e.length>n?"text_too_long":null}}function Ue(r){let n=r.trim();return n===""?{value:null,problem:null}:{value:n,problem:Pe(n)?null:"invalid_value"}}function qe(r,n=0,e=Number.MAX_SAFE_INTEGER){let t=r.trim();if(t==="")return{value:null,problem:null};if(!/^\d+$/.test(t))return{value:null,problem:"invalid_value"};let i=Number(t);return{value:i,problem:i<n||i>e?"invalid_value":null}}function ne(r,n){return r==null?"":String(r).replace(".",n)}function ue(r,n="any"){if(r.trim()==="")return{value:null,problem:null};let e=mt(r.trim());if(e===null)return{value:null,problem:"invalid_value"};if(di(e)>6)return{value:e,problem:"too_many_decimals"};let t=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return n==="min0"&&t&&!i||n==="positive"&&(t||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var we={name:"source_ref",type:"text",max:200},Pt={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},we],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},we],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",type:"select",required:!0,options:nt},{name:"minimum_term",type:"integer",min:1,max:1200},{name:"first_term_end",type:"date"},{name:"notice_period",type:"duration"},{name:"renewal_notice",type:"duration",visible:r=>r.renewal==="indefinite"},{name:"renewal_months",type:"integer",min:1,max:1200,visible:r=>r.renewal==="fixed"},{name:"guarantee_type",type:"select",options:it,empty:!0},{name:"guarantee_until",type:"date"},{name:"special_preset",type:"select",options:mn,empty:!0},{name:"special_window",type:"duration",visible:r=>r.special_preset==="window"},{name:"billing_first_end",type:"date"},{name:"billing_months",type:"integer",min:1,max:12},{name:"outcome",type:"select",options:hn,empty:!0},{name:"lead_days",type:"lead_days"},we],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},we],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:fn},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},we],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},we],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:gn},{name:"in_arrears",type:"boolean"},we],bill:[]};function Ci(r,n={}){let e=n.day??"";switch(r){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function Ri(r,n,e="."){let t={},i=n;for(let s of Pt[r]){let o=i[s.name];switch(s.type){case"boolean":t[s.name]=o===!0;break;case"tristate":t[s.name]=o===!0?"yes":o===!1?"no":"";break;case"decimal":t[s.name]=ne(o,e);break;case"duration":{let a=o;t[s.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=o??{};t[s.name]=Object.fromEntries(ye.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:t[s.name]=o==null?"":String(o)}}return t}function Gs(r,n){return r.visible?r.visible(n):!0}function Si(r,n,e){let t=I(n),i=[],s=(o,a)=>(a.problem&&i.push({field:o,code:a.problem}),a.value);for(let o of Pt[r]){if(o.type==="components")continue;if(!Gs(o,e)){t[o.name]=null;continue}let a=e[o.name];switch(o.type){case"text":t[o.name]=s(o.name,Ne(String(a??""),o.max));break;case"date":t[o.name]=s(o.name,Ue(String(a??"")));break;case"integer":t[o.name]=s(o.name,qe(String(a??""),o.min,o.max));break;case"decimal":t[o.name]=s(o.name,ue(String(a??"")));break;case"select":{let c=String(a??""),d=o.options?.find(u=>String(u)===c);t[o.name]=c===""?null:d??c;break}case"boolean":t[o.name]=a===!0;break;case"tristate":t[o.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let c=a??{},d=s(o.name,qe(String(c.number??"")));if(d===null&&String(c.number??"").trim()===""){t[o.name]=null;break}let u=n[o.name];t[o.name]={...u??{},number:d??0,unit:c.unit||"months"};break}case"lead_days":{let c=a??{},d=n[o.name]??{},u={};for(let[m,f]of Object.entries(d))ye.includes(m)||(u[m]=f);for(let m of ye){let f=qe(String(c[m]??""),0,3650);f.problem?i.push({field:o.name,code:f.problem}):f.value!==null&&(u[m]=f.value)}t[o.name]=u;break}}o.required&&(t[o.name]===null||t[o.name]==="")&&(i.some(c=>c.field===o.name)||i.push({field:o.name,code:"required"}))}return{item:t,problems:i}}var Ti="/config/integrations/integration/household_contracts",Nn=class extends S{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[D,R`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Et(this.hass),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${L(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.result.services??[],i=Qs(t);return l`<div class="page">
      <div class="head">
        <p class="muted" style="margin:0">${e("overview.intro")}</p>
        <a class="button" href=${Zs(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${t.length===0?l`<p>${e("overview.no_services")}</p>`:p}
      ${i.map(([s,o])=>l`<section aria-labelledby="cat-${s}">
          <h2 id="cat-${s}" style="margin-bottom:8px">${e(`category.${s}`)}</h2>
          <div class="grid">${o.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let t=this.t,i=this.locale,s=this.result?.currency??this.hass?.config?.currency,o=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(h=>h!=="period_gap"&&h!=="contract_gap").length,u=e.price,m=u?.unit??null,f=pt(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${h=>this.open(h,e)}>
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
              <dd>${ee(o.supplier,o.tariff)}</dd>
              <dt>${t("overview.runs")}</dt>
              <dd>${v(o.start,i)} – ${o.end?v(o.end,i):t("contract.open_ended")}</dd>
              ${o.next_possible_end?l`<dt>${t("overview.next_possible_end")}</dt><dd>${v(o.next_possible_end,i)}</dd>`:p}
              ${o.guarantee_until?l`<dt>${t("contract.guarantee")}</dt><dd>${t("common.until_date",{date:v(o.guarantee_until,i)})}</dd>`:p}`:p}
        ${a?l`<dt>${t("overview.next_deadline")}</dt>
              <dd>${v(a.date,i)}, ${t(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${t("deadline.overdue")}</span>`:p}</dd>`:p}
        ${typeof u?.gross_per_unit=="number"?l`<dt>${t("overview.price_unit")}</dt><dd>${T(u.gross_per_unit,s,i,4)}${m?` / ${m}`:""}</dd>`:p}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${t("overview.price_year")}</dt><dd>${T(u.fixed_per_year,s,i)}</dd>`:p}
        ${f?l`<dt>${t("overview.balance")}</dt>
              <dd>
                ${T(f.balance,s,i)}
                ${f.low!==null&&f.high!==null?l`<br /><span class="muted">${t("billing.balance.between",{low:T(f.low,s,i),high:T(f.high,s,i)})}</span>`:p}
                ${f.warning?l`<br /><span class="badge warning">${t(`billing.warning.${f.warning}`)}</span>`:p}
              </dd>`:p}
      </dl>
    </a>`}open(e,t){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(t.service_id)}`},bubbles:!0,composed:!0})))}};function Zs(r){return r?`${Ti}#config_entry=${encodeURIComponent(r)}`:Ti}function Qs(r){let n=new Map;for(let t of r){let i=n.get(t.category)??[];i.push(t),n.set(t.category,i)}let e=t=>{let i=Rt.indexOf(t);return i<0?Rt.length:i};return[...n.entries()].sort(([t],[i])=>e(t)-e(i)).map(([t,i])=>[t,i.sort((s,o)=>s.name.localeCompare(o.name))])}A("household-contracts-overview",Nn);var eo=/^([^[\]]+)((?:\[\d+\])*)$/;function Un(r){let n=[];for(let e of r.split(".")){if(e==="")continue;let t=eo.exec(e);if(!t){n.push({name:e});continue}let i=[...t[2].matchAll(/\[(\d+)\]/g)].map(s=>Number(s[1]));if(i.length===0)n.push({name:t[1]});else{n.push({name:t[1],index:i[0]});for(let s of i.slice(1))n.push({name:"",index:s})}}return n}var Ft=Object.fromEntries(Object.entries(Le).map(([r,n])=>[n,r])),to=new Set(["net","gross","includes_tax"]);function Mi(r){if(r.length===0)return null;let[n,e]=r;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let t=to.has(e.name)?"amount":e.name;return`components[${n.index}].${t}`}return n.name}function Ot(r){let n=Un(r),[e,t]=n;if(!e||e.index===void 0||!(e.name in Ft))return{ref:null,field:e?e.name:null};let i=Ft[e.name];if(i==="contract"&&t&&t.index!==void 0&&t.name in Ft){let s=Ft[t.name];if(s!=="contract"&&s!=="tax_period"&&s!=="conversion_period")return{ref:{kind:s,contract:e.index,index:t.index},field:Mi(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Mi(n.slice(1))}:{ref:null,field:e.name}}function Ai(r){let n=new Map,e=[];for(let t of r){let{ref:i}=Ot(t.path??"");if(i===null){e.push(t);continue}let s=ht(i),o=n.get(s)??[];o.push(t),n.set(s,o)}return{byItem:n,general:e}}function Di(r){let n=new Map;for(let e of r){let{field:t}=Ot(e.path??""),i=n.get(t)??[];i.push(e),n.set(t,i)}return n}function qn(r,n,e=!1){let t=ht(n);if(r.byItem.has(t))return!0;if(!e||n.kind!=="contract")return!1;let i=`contract:${n.index}/`;for(let s of r.byItem.keys())if(s.startsWith(i))return!0;return!1}function no(r,n){if(!r.start||r.start>n)return!1;let e=z(r);return!e||n<=e}function Kn(r,n){let e=null;return r.contracts.forEach((t,i)=>{no(t,n)&&(e===null||t.start>r.contracts[e].start)&&(e=i)}),e}function Ii(r){return(r.advances??[]).length>0||!!r.billing_first_end}var Pi=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],Bt=kt("billing.error",Pi);function ro(r,n){return`${r}.bill_check.${n.replace(/-/g,"")}`}function Fi(r){let n=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(r.key??"");return n?`${n[1]}-${n[2]}-${n[3]}`:Pe(r.effective)?r.effective:null}function Oi(r,n,e,t){let i=r.contracts[n];if(!i)return{periods:[],unmatched:[]};let s=i.bills??[],o=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(o.map(u=>u.end)),c=o.map(u=>{let m=i.contract_key?ro(i.contract_key,u.end):null,f=m?t.find(g=>g.key===m):void 0,h=s.findIndex(g=>g.period_end===u.end);return{start:u.start,end:u.end,check:f?f.state??(f.completed?"completed":"open"):null,bill:h<0?null:h}}),d=s.map((u,m)=>({bill:u,i:m})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,m)=>u.bill.period_end<m.bill.period_end?1:u.bill.period_end>m.bill.period_end?-1:u.i-m.i).map(({i:u})=>u);return{periods:c,unmatched:d}}function Li(r,n){let e=r.contracts.findIndex(t=>n.contract_id&&t.contract_id===n.contract_id||n.contract_key&&t.contract_key===n.contract_key);return e<0?null:e}var io=["period_end","billed_from","billed_to","issued","new_advance_from"],Bi=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function zn(r){return r.category==="gas"&&r.gasUnit==="m³"}function Vn(r,n="."){let e=r.balance===null||r.balance===void 0?"":String(r.balance),t=e.startsWith("-");return{period_end:r.period_end??"",billed_from:r.billed_from??"",billed_to:r.billed_to??"",issued:r.issued??"",consumption:ne(r.consumption,n),consumption_unit:r.consumption_unit==="kWh"?"kWh":"m3",total:ne(r.total,n),credits:ne(r.credits,n),advances:ne(r.advances,n),balance:ne(t?e.slice(1):e,n),direction:e===""?"":t?"back_payment":"refund",new_advance:ne(r.new_advance,n),new_advance_from:r.new_advance_from??"",source_ref:r.source_ref??""}}function re(r,n,e,t){if(t==null&&!(e in n)){delete r[e];return}r[e]=t??null}function Ni(r,n,e){let t=r,i=I(r),s=[],o=($,w)=>{s.some(F=>F.field===$)||s.push({field:$,code:w})},a=($,w)=>(w.problem&&o($,w.problem),w.value);for(let $ of io){let w=a($,Ue(n[$]));$==="period_end"?i[$]=w??"":re(i,t,$,w)}n.period_end.trim()===""&&o("period_end","required");let c=($,w,F)=>a($,ue(w,F)),u=B(e.category)?c("consumption",n.consumption,"min0"):null;re(i,t,"consumption",Ke(t.consumption,u)),zn(e)&&u!==null?re(i,t,"consumption_unit",n.consumption_unit==="kWh"?"kWh":t.consumption_unit?"m3":null):re(i,t,"consumption_unit",null);let m=c("total",n.total,"min0");i.total=Ke(t.total,m)??"",n.total.trim()===""&&o("total","required"),re(i,t,"credits",Ke(t.credits,c("credits",n.credits,"min0"))),re(i,t,"advances",Ke(t.advances,c("advances",n.advances,"min0")));let f=c("balance",n.balance,"min0");f!==null&&n.direction===""&&o("balance","direction_required");let h=f!==null&&/^0*(\.0*)?$/.test(f),g=f===null?null:n.direction==="back_payment"&&!h?`-${f}`:f;return re(i,t,"balance",Ke(t.balance,g)),re(i,t,"new_advance",Ke(t.new_advance,c("new_advance",n.new_advance,"positive"))),re(i,t,"source_ref",a("source_ref",Ne(n.source_ref,200))),{bill:i,problems:s}}function Ke(r,n){return n===null||typeof r!="string"&&typeof r!="number"?n:mi(String(r),n)===0?String(r):n}function Ui(r){return r===null?null:r==="consumption_unit"?"consumption":Bi.includes(r)&&r!=="bill_id"?r:null}function qi(r){let n=new Map;for(let e of r){let t=Un(e.path??""),i=t[0]?.name==="bill"?t.slice(1):t,s=Ui(i[0]?.name??null),o=n.get(s)??[];o.push(e),n.set(s,o)}return n}function Hi(r){let n=new Map;for(let[e,t]of r){let i=Ui(e);n.set(i,[...n.get(i)??[],...t])}return n}function Wn(r){let n={},e=r;for(let t of Bi){let i=e[t];i!=null&&i!==""&&(n[t]=i)}return n}function Ki(r,n,e,t){let i=Wn(r),s=JSON.stringify(i),o=!!e&&n.length===0&&s!==t;return{key:s,request:o?i:null}}function Lt(r){let n=E(r);if(!n)return null;let e=b(n.amount);return e===null?null:{amount:e,percent:b(n.percent)}}function Nt(r){let n=E(r)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=E(n.period),t=E(n.range),i=E(n.own)??{},s=E(n.bill)??{},o=E(n.deviation)??{},a=_(s.consumption_unit);return{valid:!0,today:_(n.today),currency:_(n.currency)??void 0,unit:_(n.unit),period:e?{start:_(e.start),end:_(e.end),matched:e.matched!==!1}:null,range:t&&(_(t.first)||_(t.last))?{first:_(t.first),last:_(t.last),billedDates:t.billed_dates===!0}:null,own:{consumption:b(i.consumption),consumptionKwh:b(i.consumption_kwh),costs:b(i.costs),costsAtBilled:b(i.costs_at_billed_consumption),scale:b(i.scale),scaleRefused:i.scale_refused===!0,advances:b(i.advances),instalments:b(i.instalments),credits:b(i.credits),balance:b(i.balance),balanceAtBilled:b(i.balance_at_billed_consumption),days:b(i.days),daysWithoutPrice:b(i.days_without_price)??0,daysWithoutMeter:b(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:b(s.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:b(s.consumption_in_unit),total:b(s.total),credits:b(s.credits),advances:b(s.advances),balance:b(s.balance),balanceDerived:s.balance_derived===!0},deviation:{consumption:Lt(o.consumption),total:Lt(o.total),advances:Lt(o.advances),balance:Lt(o.balance),consumptionEffect:b(o.consumption_effect),priceEffect:b(o.price_effect)}}}function zi(r,n){let e=[];return(B(n)||r.bill.consumption!==null||r.own.consumption!==null)&&e.push({key:"consumption",bill:r.bill.consumptionInUnit??(r.bill.consumptionUnit?null:r.bill.consumption),own:r.own.consumption,deviation:r.deviation.consumption,quantity:!0}),e.push({key:"total",bill:r.bill.total,own:r.own.costs,deviation:r.deviation.total,quantity:!1}),r.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:r.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:r.bill.credits,own:r.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:r.bill.advances,own:r.own.advances,deviation:r.deviation.advances,quantity:!1}),e.push({key:"balance",bill:r.bill.balance,own:r.own.balanceAtBilled??r.own.balance,deviation:r.deviation.balance,quantity:!1}),e}function Vi(r){let n=[];return(r.period===null||!r.period.matched)&&n.push({key:"unmatched"}),r.range===null&&n.push({key:"no_range"}),r.own.daysWithoutPrice>0&&n.push({key:r.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:r.own.daysWithoutPrice}}),r.own.daysWithoutMeter>0&&n.push({key:r.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:r.own.daysWithoutMeter}}),!r.own.complete&&r.own.daysWithoutPrice===0&&r.own.daysWithoutMeter===0&&r.range!==null&&n.push({key:"incomplete"}),r.bill.balanceDerived&&n.push({key:"balance_derived"}),r.own.scaleRefused&&n.push({key:"scale_refused"}),n}function so(r,n){let e=r==null?null:K(String(r)),t=n==null?null:K(String(n));return e!==null&&t!==null&&ce(e)===ce(t)}function oo(r,n){let e=null;for(let t of r.advances??[])t.valid_from&&t.valid_from<=n&&(e===null||t.valid_from>e.valid_from)&&(e=t);return e}function ao(r,n){if(!n?.valid_from||!Pe(n.valid_from))return r;let e=Number(n.valid_from.slice(8,10)),[t,i]=r.split("-").map(Number),s=new Date(Date.UTC(t,i,0)).getUTCDate();return`${r.slice(0,8)}${String(Math.min(e,s)).padStart(2,"0")}`}function jn(r,n,e){let t=e.new_advance,i=e.new_advance_from;if(!t||!i||!Pe(i))return{state:"none",contract:null,advance:null};let s=Kn(r,i);if(s===null)return{state:"no_contract",contract:null,advance:null};let o=r.contracts[n],a=o?oo(o,e.period_end):null,c={valid_from:ao(i,a),amount:String(t),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},d=i.slice(0,7);return{state:(r.contracts[s].advances??[]).some(m=>m.valid_from?.slice(0,7)===d&&so(m.amount,t))?"taken":"ready",contract:s,advance:c}}function Yn(r){if(r==null||r==="")return"";let n=typeof r=="number"?r:Number(r);return Number.isFinite(n)?n<0?"back_payment":"refund":""}function ze(r,n){return r===""?null:n==="electricity_feed_in"?r==="refund"?"further_payment":"repayment":r}var lo=["electricity","gas","heat","internet","mobile","insurance","other"],co=36,pe=60,Gn=10,uo=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],Ji=kt("offer.error",uo),po=["previous_year","average","typed","fixed_only","unavailable"];function Gi(r){return!!(r&&lo.includes(r))}function Zn(r,n){return r==="gas"?n||"kWh":r==="electricity"||r==="heat"?"kWh":null}function Qn(r){return{kind:r,basis:r==="base_fee"?"per_month":oe(r)[0],taxed:!0,label:"",mode:"gross",text:""}}function er(r){return{supplier:"",tariff:"",start:"",components:(J(r).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(Qn),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function vt(r,n,e,t,i){let s=qe(r,e,t);return s.problem?(i.push({field:n,code:s.problem}),null):s.value}function Xn(r,n,e,t=!1){if(r.trim()==="")return e.push({field:n,code:"required"}),null;let i=ue(r,t?"positive":"any");return i.problem&&e.push({field:n,code:i.problem}),i.value}function Ut(r,n,e,t){let i=Ne(r,100);return i.problem&&e.push({field:n,code:i.problem}),t&&i.value===null&&e.push({field:n,code:"required"}),i.value}function Wi(r,n,e){let t=vt(r.number,n,0,1200,e);return t===null?null:{number:t,unit:r.unit||"months"}}function qt(r,n){let e=[],t={};t.supplier=Ut(r.supplier,"supplier",e,!0);let i=Ut(r.tariff,"tariff",e,!1);i&&(t.tariff=i);let s=Ue(r.start);s.problem?e.push({field:"start",code:s.problem}):s.value!==null&&(t.start=s.value),r.components.length===0&&e.push({field:"components",code:"required"});let o=J(n);t.components=r.components.map((m,f)=>{let h=`components[${f}]`;o.includes(m.kind)||e.push({field:h,code:"invalid_value"});let g={kind:m.kind,basis:m.basis,taxed:m.taxed};if(m.kind==="other_fixed"){let w=Ut(m.label,`${h}.label`,e,!1);w&&(g.label=w)}let $=Xn(m.text,`${h}.amount`,e);return $!==null&&(m.mode==="gross"&&m.taxed?(g.gross=$,g.includes_tax=!0):g.net=$),g});let a=vt(r.minimum_term,"minimum_term",0,pe,e);a!==null&&(t.minimum_term=a);let c=Wi(r.notice_period,"notice_period",e);if(c&&(t.notice_period=c),t.renewal=r.renewal||"indefinite",t.renewal==="indefinite"){let m=Wi(r.renewal_notice,"renewal_notice",e);m&&(t.renewal_notice=m)}if(t.renewal==="fixed"){let m=vt(r.renewal_months,"renewal_months",1,1200,e);m!==null&&(t.renewal_months=m)}r.guarantee_type&&(t.guarantee_type=r.guarantee_type);let d=vt(r.guarantee_months,"guarantee_months",0,pe,e);d!==null&&(t.guarantee_months=d),r.bonuses.length>Gn&&e.push({field:"bonuses",code:"invalid_value"}),t.bonuses=r.bonuses.map((m,f)=>{let h=`bonuses[${f}]`,g={label:Ut(m.label,`${h}.label`,e,!0),amount:Xn(m.amount,`${h}.amount`,e,!0)},$=vt(m.after_months,`${h}.after_months`,0,pe,e);return $===null&&m.after_months.trim()===""&&e.push({field:`${h}.after_months`,code:"required"}),g.after_months=$,g});let u=null;if(r.consumption.trim()!==""){let m=Xn(r.consumption,"consumption",e,!0);m!==null&&Number(m)>0&&(u=Number(m))}return{offer:t,consumption:u,problems:e}}function mo(r){let n=(r??"").split(".").filter(Boolean);n[0]==="offer"&&n.shift();let[e,t]=n;if(!e||e==="offer")return null;let i=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(i){let s=`${i[1]}[${i[2]}]`;return t?i[1]==="components"?["net","gross","includes_tax","amount"].includes(t)?`${s}.amount`:s:`${s}.${t}`:s}return e.replace(/\[\d+\]$/,"")}function Zi(r){let n=new Map;for(let e of r){let t=mo(e.path),i=n.get(t)??[];i.push(e),n.set(t,i)}return n}function ji(r,n){let e=E(r.first_year)??r;return{fixed:b(e.fixed),consumptionCosts:b(e.consumption_costs),total:b(e.total),termTotal:b(r.term_total)??n,guaranteeUntil:_(r.guarantee_until),daysBeyondGuarantee:N(r.days_beyond_guarantee),daysWithoutPrice:N(r.days_without_price)}}function ho(r){let n=E(r);return n?b(n.average):b(r)}function Yi(r){if(r==null)return null;let n=b(r);if(n!==null)return{month:n,last:null};let e=E(r),t=b(e?.month);return e&&t!==null?{month:t,last:_(e.last)??_(e.date)}:null}function fo(r,n){let e=E(r)??{},t=Array.isArray(e.bonuses)?e.bonuses.reduce((i,s)=>i+(b(E(s)?.amount??s)??0),0):N(e.bonuses);return{month:b(e.month)??n+1,first:_(e.first),last:_(e.last),current:b(E(e.current)?.total??e.current),offer:b(E(e.offer)?.total??e.offer),bonuses:t,cumulative:b(e.cumulative??e.cumulative_saving)}}function Xi(r,n,e){let t=r.filter(s=>s.month<=n);if(t.length<n)return null;let i=0;for(let s of t){let o=e(s);if(o===null)return null;i+=o}return i}function Qi(r){let n=E(r)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=Array.isArray(n.months)?n.months.map(fo):[],t=Math.max(12,b(n.term_months)??12),i=E(n.basis)??{},s=E(n.current),o=E(n.offer)??{},a=E(n.switch)??{},c=E(a.special_cancellation),d=s?{...ji(s,Xi(e,t,f=>f.current)),contractKey:_(s.contract_key),supplier:_(s.supplier)??"",tariff:_(s.tariff),assumedPrices:s.assumed_prices===!0,assumedDays:N(s.assumed_days)}:null,u={...ji(o,Xi(e,t,f=>f.offer)),bonuses:(Array.isArray(o.bonuses)?o.bonuses:[]).map(f=>{let h=E(f)??{};return{label:_(h.label)??"",amount:b(h.amount)??0,expected:_(h.expected)}})},m=E(n.first_year)??{};return{valid:!0,today:_(n.today),currency:_(n.currency)??void 0,unit:_(n.unit),start:_(n.start)??"",firstYear:{first:_(m.first),last:_(m.last)},termMonths:t,horizonMonths:b(n.horizon_months)??Math.max(co,t),basis:{source:_(i.source)??"unavailable",consumption:b(i.consumption),basisDays:ho(i.basis_days),scale:b(i.scale)},current:d,offer:u,savingPerYear:b(n.saving_per_year),bonusesInTerm:N(n.bonuses_in_term),savingOverTerm:b(n.saving_over_term),breakEven:Yi(n.break_even),advantageEnds:Yi(n.advantage_ends),complete:n.complete!==!1,months:e,switchDates:{currentEnd:_(a.current_end),lastCancelDay:_(a.last_cancel_day),earliestStart:_(a.earliest_start),gapDays:N(a.gap_days),overlapDays:N(a.overlap_days),specialCancellation:c?{key:_(c.key)??"",date:_(c.date)}:null,offerFirstEnd:_(a.offer_first_end),offerFirstCancelBy:_(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:E(n.contract)?n.contract:null}}function es(r){return r===null?"none":r>=.005?"better":r<=-.005?"worse":"even"}function ts(r){return{current:r.current?.termTotal??null,offer:r.offer.termTotal===null?null:r.offer.termTotal-r.bonusesInTerm}}function ns(r,n){let e=[],t=B(n);if(r.current||e.push({key:"offer.mark.no_current",level:"info"}),!r.complete){let i=!1;r.current&&r.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:r.current.daysWithoutPrice,level:"warning"}),i=!0),r.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:r.offer.daysWithoutPrice,level:"warning"}),i=!0),t&&(r.basis.source==="fixed_only"||r.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),i=!0),i||e.push({key:"offer.mark.incomplete",level:"warning"})}if(r.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:r.current.assumedDays,level:"info"}),t)for(let[i,s]of[["current",r.current],["offer",r.offer]])!s||s.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${s.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${i}`,count:s.daysBeyondGuarantee,date:s.guaranteeUntil,level:"info"});return e}function rs(r,n){let e=po.includes(r.basis.source)?r.basis.source:"unavailable";return e==="fixed_only"?B(n)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function is(r){let n=r.switchDates,e=[];return r.current?(n.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:n.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),n.currentEnd&&e.push({key:"offer.switch.current_end",date:n.currentEnd})):e.push({key:"offer.switch.no_current"}),n.earliestStart&&e.push({key:"offer.switch.earliest_start",date:n.earliestStart}),e.push({key:"offer.switch.start",date:r.start}),n.gapDays>0&&e.push({key:"offer.switch.gap",count:n.gapDays}),n.overlapDays>0&&e.push({key:"offer.switch.overlap",count:n.overlapDays}),n.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:n.specialCancellation.date}),n.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:n.offerFirstCancelBy}),n.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:n.offerFirstEnd}),!n.offerFirstCancelBy&&!n.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function bt(r){return Math.round(r*10)/10}function ss(r,n=720,e=240){let t=64,i=12,s=24,o=n-t-12,a=e-i-s,c=r.months,d=c.map(x=>x.cumulative).filter(x=>x!==null),u=Math.max(0,...d),m=Math.min(0,...d),f=ot(u-m||1),h=Math.max(u>0?f:0,Math.ceil(u/f-1e-9)*f),g=Math.min(m<0?-f:0,Math.floor(m/f+1e-9)*f),$=h-g||f,w=a/$,F=x=>i+(h-x)*w,he=[];for(let x=g;x<=h+f/2;x+=f)he.push({value:bt(x)||0,y:bt(F(x))});let Ee=Math.max(1,c.length),k=o/Ee,Y=x=>bt(t+x*k+k/2),y=x=>c.findIndex(W=>W.month===x),C=r.breakEven?y(r.breakEven.month):-1;return{width:n,height:e,left:t,top:i,plotWidth:o,plotHeight:a,zero:bt(F(0)),ticks:he,points:c.map((x,W)=>x.cumulative===null?null:{x:Y(W),y:bt(F(x.cumulative))}),bonuses:c.flatMap((x,W)=>x.bonuses>0?[{x:Y(W),month:x.month}]:[]),labels:c.flatMap((x,W)=>x.month===1||x.month%6===0?[{x:Y(W),month:x.month}]:[]),breakEven:C>=0?{x:Y(C),month:c[C].month}:null}}var go=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function Jn(r){if(Array.isArray(r))return r.map(Jn);let n=E(r);return n?Object.fromEntries(Object.entries(n).filter(([e])=>!go.includes(e)).map(([e,t])=>[e,Jn(t)])):r}function Ht(r,n){if(!n)return null;let e=r.contracts.findIndex(t=>t.contract_key===n);return e>=0?e:null}function os(r,n){let e=Ht(r,n);return e!==null&&!r.contracts[e].end}function as(r){return P(r,-1)}function ls(r,n,e,t){let i=r,s=Ht(r,e);return s!==null&&t&&!r.contracts[s].end&&(i=I(r),i.contracts[s].end=t),de(i,{kind:"contract",index:-1},Jn(I(n)))}function cs(r){return _e(r,pe)}var bo=12;function us(r,n,e){let t=On(r),i=_e(e,bo),s=t.map(y=>{let C=r.contracts[y],x=z(C);return{index:y,start:C.start,end:x??Rn(i,C.start)??i,openEnded:!x,supplier:C.supplier??"",tariff:C.tariff??null,outcome:C.outcome??null,guarantee:C.guarantee_until??null}}),o=[];for(let y of s)o.push(y.start,y.end);let a=new Map;r.contracts.forEach((y,C)=>y.contract_key&&a.set(y.contract_key,C));let c=new Map;r.contracts.forEach((y,C)=>y.contract_id&&c.set(y.contract_id,C));let d=n.filter(y=>!!y.date);for(let y of d)o.push(y.date);let u=ai(...o)??e,m=Rn(...o,P(u,30))??P(e,30),f=Math.max(1,At(u,m)+1),h=y=>ds(At(u,y)/f*100),g=(y,C)=>ds((At(y,C)+1)/f*100,.4),$=s.map(y=>({index:y.index,start:y.start,end:y.end,openEnded:y.openEnded,left:h(y.start),width:g(y.start,y.end),supplier:y.supplier,tariff:y.tariff,outcome:y.outcome})),w=[];for(let y=1;y<s.length;y+=1){let C=s[y-1];if(C.openEnded)continue;let x=P(C.end,1),W=P(s[y].start,-1);x<=W&&w.push({first:x,last:W,left:h(x),width:g(x,W)})}let F=[];for(let y of s)y.guarantee&&F.push({kind:"guarantee",date:y.guarantee,left:h(y.guarantee),contract:y.index});for(let y of d){let C=(y.contract_id&&c.get(y.contract_id))??(y.contract_key&&a.get(y.contract_key))??null;F.push({kind:y.kind,date:y.date,left:h(y.date),contract:typeof C=="number"?C:null,key:y.key,state:y.state})}let he=[],Ee=Number(u.slice(0,4))+1,k=Number(m.slice(0,4)),Y=Math.max(1,Math.ceil((k-Ee+1)/12));for(let y=Ee;y<=k;y+=Y)he.push({label:String(y),left:h(`${y}-01-01`)});return{from:u,to:m,bars:$,gaps:w,marks:F,ticks:he,today:e>=u&&e<=m?h(e):null}}function ds(r,n=0){return Math.min(100,Math.max(n,Math.round(r*100)/100))}function V(r,n,e){return n.length===0&&e.length===0?p:l`<ul class="messages" id=${r??p} role="alert">
    ${n.map(t=>l`<li>${t}</li>`)} ${e.map(t=>l`<li>${t.message||t.code}</li>`)}
  </ul>`}function ke(r){return r.own.length>0||r.found.length>0}function Ve(r){let n=[ke(r)?`${r.id}-msg`:"",r.help?`${r.id}-help`:""].filter(Boolean);return n.length?n.join(" "):p}function Kt(r){return r.help?l`<span class="hint" id="${r.id}-help">${r.help}</span>`:p}function ps(r){return l`<label for=${r.id}>${r.label}${r.required?" *":""}</label>`}function We(r){let n=ke(r),e=r.type==="integer"&&r.numberInput!==!1;return l`<div class="field">
    ${ps(r)}
    <input
      id=${r.id}
      type=${r.type==="date"?"date":e?"number":"text"}
      min=${r.min??p}
      max=${r.max??p}
      step=${e?"1":p}
      maxlength=${r.maxlength??p}
      inputmode=${r.type==="decimal"?"decimal":r.type==="integer"?"numeric":p}
      ?required=${r.required}
      aria-required=${r.required?"true":"false"}
      aria-invalid=${n?"true":"false"}
      aria-describedby=${Ve(r)}
      .value=${r.value}
      @input=${t=>r.onInput(t.target.value)}
    />
    ${Kt(r)} ${V(`${r.id}-msg`,r.own,r.found)}
  </div>`}function ms(r){return l`<div class="field">
    ${ps(r)}
    <select
      id=${r.id}
      aria-invalid=${ke(r)?"true":"false"}
      aria-describedby=${Ve(r)}
      @change=${n=>r.onChange(n.target.value)}
    >
      ${r.options.map(([n,e])=>l`<option value=${n} ?selected=${r.value===n}>${e}</option>`)}
    </select>
    ${Kt(r)} ${V(`${r.id}-msg`,r.own,r.found)}
  </div>`}function zt(r){let n=ke(r),e={number:r.number,unit:r.unit};return l`<fieldset aria-describedby=${Ve(r)}>
    <legend>${r.label}${r.required?" *":""}</legend>
    <div class="pair">
      <input
        id=${r.id}
        type="number"
        min="0"
        step="1"
        inputmode="numeric"
        aria-label=${r.numberLabel}
        aria-invalid=${n?"true":"false"}
        .value=${r.number}
        @input=${t=>r.onChange({...e,number:t.target.value})}
      />
      <select aria-label=${r.unitLabel} @change=${t=>r.onChange({...e,unit:t.target.value})}>
        ${r.units.map(([t,i])=>l`<option value=${t} ?selected=${r.unit===t}>${i}</option>`)}
      </select>
    </div>
    ${Kt(r)} ${V(`${r.id}-msg`,r.own,r.found)}
  </fieldset>`}function hs(r){return l`<div class="field">
    <label class="check"
      ><input
        type="checkbox"
        id=${r.id}
        .checked=${r.checked}
        aria-invalid=${ke(r)?"true":"false"}
        aria-describedby=${Ve(r)}
        @change=${n=>r.onChange(n.target.checked)}
      />${r.label}</label
    >
    ${Kt(r)} ${V(`${r.id}-msg`,r.own,r.found)}
  </div>`}var me=class{constructor(n){this.timer=null;this.sequence=0;this.running=0;this.validate=n.validate,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let t=await this.validate(n);return e===this.sequence&&this.onResult(t),t}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let t=await this.validate(n);e===this.sequence&&this.onResult(t)}catch(t){e===this.sequence&&this.onError(t)}finally{this.running-=1}}};var yo=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),$o=0,gs=R`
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
`,tr=class extends S{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=n=>n,this.locale="en"}static{this.styles=[D,gs,R`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(n){return n===null?"–":T(n,this.view?.currency??this.currency,this.locale)}signed(n){return j(n,this.view?.currency??this.currency,this.locale)}quantity(n,e,t=!1){if(n===null)return"–";let i=$e(Math.abs(n),e,this.locale);return!t||Math.abs(n)<1e-9?n<0?`−${i}`:i:`${n>0?"+":"−"}${i}`}deviation(n,e,t){if(!n||n.amount===null)return"–";let i=e?this.quantity(n.amount,t,!0):this.signed(n.amount);return n.percent===null?i:`${i} (${Ae(n.percent,this.locale)})`}render(){let n=this.view,e=this.t;if(!n)return p;let t=n.unit,i=zi(n,this.category),s=Vi(n),o=this.locale,a=()=>{if(n.bill.consumptionUnit==="kWh"){let c=this.quantity(n.bill.consumption,"kWh");return n.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(n.bill.consumptionInUnit,t)}`}return this.quantity(n.bill.consumption,t)};return l`
      ${n.range?l`<p class="hint" style="margin:0">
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
            ${i.map(c=>{let d=c.key==="consumption"?a():c.key==="balance"?this.signed(c.bill):c.key==="costs_at_billed_consumption"?"":this.money(c.bill),u=c.quantity?n.bill.consumptionUnit==="kWh"&&n.own.consumptionKwh!==null?`${this.quantity(c.own,t)} = ${this.quantity(n.own.consumptionKwh,"kWh")}`:this.quantity(c.own,t):c.key==="balance"?this.signed(c.own):this.money(c.own);return l`<tr>
                <th scope="row">${e(`billing.row.${c.key}`)}${c.key==="balance"&&n.bill.balanceDerived?l` <span class="badge">${e("billing.mark.derived_short")}</span>`:p}</th>
                <td class="num">${d}</td>
                <td class="num">${u}</td>
                <td class="num">${c.key==="costs_at_billed_consumption"||c.key==="credits"?"":this.deviation(c.deviation,c.quantity,t)}</td>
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
      <p class="hint" style="margin:0">${e("billing.compare.note")}</p>
    `}},nr=class extends S{constructor(){super();this.inputKey="";this.answeredKey="";this.requested=null;this.initialized=!1;this.uid=`b${$o+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.form=Vn({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new me({validate:e=>(this.requested=e,this.pending=!0,Ct(this.hass,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.answeredKey=this.requested?.key??"",this.error=L(e,this.t,Bt)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},form:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[D,gs,R`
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
    `]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=Vn(this.item,this.decimalSign))}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return Ni(this.item,this.form,this.context)}change(e,t){this.form={...this.form,...e},this.touched.has(t)||(this.touched=new Set([...this.touched,t]));let{bill:i,problems:s}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:s},bubbles:!0,composed:!0})),this.schedule(i,s)}schedule(e,t){let{key:i,request:s}=Ki(e,t,this.contractId,this.answeredKey);if(this.inputKey=i,s===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:s})}onResult(e){this.pending=!1,this.error=null;let t=Nt(e),i=this.requested?.key??"";if(this.answeredKey=i,!t.valid){this.compareFindings=qi(t.findings);return}this.compareFindings=new Map,this.result=t,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:t,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(t=>this.touched.has(t.field)||t.code!=="required")}serverFindings(){let e=Hi(this.findings);for(let[t,i]of this.compareFindings)e.set(t,[...e.get(t)??[],...i]);return e}state(e,t,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:t.filter(s=>s.field===e).map(s=>this.t(s.code==="direction_required"?"billing.problem.direction_required":`problem.${s.code}`)),found:fs(i.get(e)??[]),help:yo.has(e)?this.t(`billing.help.${e}`):void 0}}messages(e,t,i){let s=this.state(e,t,i);return V(`${s.id}-msg`,s.own,s.found)}invalid(e,t,i){return t.some(s=>s.field===e)||(i.get(e)?.length??0)>0}input(e,t,i,s,o={}){let a=this.state(e,i,s);return We({...a,label:o.label??a.label,required:o.required,type:t,value:String(this.form[e]??""),min:t==="date"?o.min??Se:void 0,max:t==="date"?o.max??Te:void 0,maxlength:e==="source_ref"?200:void 0,onInput:c=>this.change({[e]:c},e)})}render(){let e=this.t,t=this.problems(),i=this.serverFindings(),s=this.context.category,o=s==="electricity_feed_in",a=P(this.today??le(),-1),c=fs(i.get(null)??[]),d=zn(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,m=`${this.uid}-balance`,f=`${this.uid}-direction`,h=this.invalid("balance",t,i);return l`<form @submit=${this.submit} novalidate>
      ${c.length?l`<ul class="messages" role="alert">${c.map(g=>l`<li>${g.message||g.code}</li>`)}</ul>`:p}
      <p class="hint" style="margin:0">${e("billing.form.intro")}</p>
      <div class="grid">
        ${this.input("period_end","date",t,i,{required:!0,max:a})}
        ${this.input("issued","date",t,i)}
        ${this.input("billed_from","date",t,i,{max:a})}
        ${this.input("billed_to","date",t,i,{max:a})}
      </div>
      ${B(s)?l`<div class="grid">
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
              <option value="refund" ?selected=${this.form.direction==="refund"}>${e(`billing.direction.${ze("refund",s)}`)}</option>
              <option value="back_payment" ?selected=${this.form.direction==="back_payment"}>
                ${e(`billing.direction.${ze("back_payment",s)}`)}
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
    </section>`}};function fs(r){let n=new Set;return r.filter(e=>{let t=`${e.code}|${e.message??""}`;return n.has(t)?!1:(n.add(t),!0)})}A("household-contracts-bill-comparison",tr);A("household-contracts-bill-form",nr);var _o=3e4,xo=3e5,Vt=class{constructor(n){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenHass=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=n,n.addController(this),this.validator=new me({validate:e=>(this.validating=!0,this.changed(),Dr(this.host.hass,this.host.serviceId,Fn(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??le()}hostConnected(){this.host.hass&&this.subscribe()}hostUpdate(){this.host.hass!==this.seenHass&&this.host.hass&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenHass=this.host.hass}hostDisconnected(){this.validator.cancel();let n=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,n&&Promise.resolve(n()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let n=this.host.serviceId,e=++this.loadSequence;this.loadedId=n,this.validator.cancel(),this.loadError=null,this.changed();try{let[t,i]=await Promise.all([Ar(this.host.hass,n),Et(this.host.hass).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=t,this.balance=pt(i?.services?.find(s=>s.service_id===n)?.balance),this.original=bi(t.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new Tt(t.revision),this.changed(),!0)}catch(t){return e!==this.loadSequence||(this.loadError=t??new Error("unknown"),this.changed()),!1}}setDraft(n){this.draft=n,this.candidate=null,this.dirty=fi(this.original,n),this.dirty?this.validator.schedule(n):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(n){this.candidate=n,this.validator.schedule(n)}dropCandidate(){let n=this.candidate!==null;this.candidate=null,!(!n||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let n=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),n===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),n===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let n=this.tracker;this.saving=!0,this.changed(),n.startSave();try{let e=await Ir(this.host.hass,this.host.serviceId,Fn(this.draft),n.revision);return e.saved?(n.saved(e.revision),{kind:"saved",stale:n.isStale}):(n.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return cn(e)==="stale"?(n.rejectedStale(),this.stale=!0,{kind:"stale"}):(n.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let n=await Or(this.host.hass,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=n,this.subscribeFailures=0):Promise.resolve(n()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let n=Math.min(_o*2**this.subscribeFailures,xo);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.hass&&this.subscribe()},n)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let n=this.host.hass?.connection;!n||n===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),n.addEventListener?.("ready",this.onReady),this.readyConnection=n)}};function bs(r,n=oe(r)[0]){return{kind:r,basis:n,taxed:!0,label:"",mode:"gross",text:"",edited:!0}}function vs(r,n,e){let t=n===null&&r.taxed!==!1&&!r.includes_tax?"net":"gross";return{original:r,kind:r.kind,basis:r.basis,taxed:r.taxed!==!1,label:r.label??"",mode:t,text:Pn(r,t,n).replace(".",e),edited:!1}}function rr(r){return{...r.original,kind:r.kind,basis:r.basis,taxed:r.taxed,label:r.kind==="other_fixed"&&r.label.trim()?r.label.trim():null}}function ir(r,n){let e=rr(r);return r.edited===!1?e:Ei(e,r.mode,r.text,n)}function sr(r,n){let e=ir(r,n);if(!e)return null;let t=ft(e,n);return r.mode==="gross"?t.net:t.gross}function Wt(r,n,e,t){if(r.mode===n)return r;let i=sr(r,e);return{...r,mode:n,text:i===null?r.text:Oe(i).replace(".",t)}}function ys(r){return r.text.trim()===""?"required":ue(r.text).problem}function $s(r,n){let e=J(r);return e.includes(n)?e:[...e,n]}function _s(r,n){let e=oe(r);return e.includes(n)?e:[...e,n]}function jt(r){let n=r.t;return r.rows.map((e,t)=>{let i=r.idOf(t),s=r.messagesOf(t),o=sr(e,r.rate),a=c=>r.onChange(t,c);return l`<div class="component" role="group" aria-label=${n("price.component_n",{n:t+1})}>
      <div class="component-grid">
        <div class="field">
          <label for="${i}-kind">${n("field.kind")}</label>
          <select
            id="${i}-kind"
            @change=${c=>{let d=c.target.value,u=oe(d);a({kind:d,basis:u.includes(e.basis)?e.basis:u[0]})}}
          >
            ${$s(r.category,e.kind).map(c=>l`<option value=${c} ?selected=${e.kind===c}>${n(`option.component_kind.${c}`)}</option>`)}
          </select>
        </div>
        <div class="field">
          <label for="${i}-basis">${n("field.basis")}</label>
          <select id="${i}-basis" @change=${c=>a({basis:c.target.value})}>
            ${_s(e.kind,e.basis).map(c=>l`<option value=${c} ?selected=${e.basis===c}>${n(`option.basis.${c}`)}</option>`)}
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
            @change=${c=>r.onMode(t,c.target.value)}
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
                ${o===null?"–":H(Oe(o),r.locale)}`:n("price.untaxed")}</span
          >
          <button type="button" class="small danger" @click=${()=>r.onRemove(t)}>${n("action.remove_component")}</button>
        </div>
      </div>
      ${V(`${i}-amount-msg`,s.own,s.found)}
    </div>`})}var wo=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),ko=0,or=class extends S{constructor(){super();this.uid=`f${ko+=1}`;this.initialized=!1;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel=""}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0}}}static{this.styles=[D,R`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)&&(this.initialized=!0,this.values=Ri(this.kind,this.item,this.context.decimalSign),this.kind==="price_period")){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(t=>vs(t,e,this.context.decimalSign))}}rate(e){return Be(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:t}=Si(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),s=[];this.rows.forEach((o,a)=>{let c=o.edited===!1?null:ys(o);c&&t.push({field:`components[${a}].amount`,code:c}),s.push(ir(o,i)??rr(o))}),e.components=s}return{item:e,problems:t}}changed(){let{item:e,problems:t}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:t},bubbles:!0,composed:!0}))}setValue(e,t){this.values={...this.values,[e]:t},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:t,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:t},bubbles:!0,composed:!0}))}cancel(){this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.submitted?this.build().problems:[];return l`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null)??[],[])}
      ${Pt[this.kind].map(t=>t.visible&&!t.visible(this.values)?p:this.renderField(t,e))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel||this.t("action.apply")}</button>
      </div>
    </form>`}messagesFor(e,t){return{server:this.findings.get(e)??[],own:t.filter(i=>i.field===e)}}renderMessages(e,t,i){return e.length===0&&t.length===0?p:l`<ul class="messages" id=${i??p} role="alert">
      ${t.map(s=>l`<li>${this.t(`problem.${s.code}`)}</li>`)}
      ${e.map(s=>l`<li>${s.message||s.code}</li>`)}
    </ul>`}renderField(e,t){let i=this.t,{server:s,own:o}=this.messagesFor(e.name,t),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:o.map(d=>i(`problem.${d.code}`)),found:s,help:wo.has(e.name)?i(`help.${e.name}`):void 0},c=this.values[e.name];switch(e.type){case"components":return this.renderComponents(t);case"boolean":return hs({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:c===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return ms({...a,value:String(c??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=c??{number:"",unit:"months"};return zt({...a,number:d.number??"",unit:d.unit,units:rt.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}case"lead_days":{let d=c??{},u={...a,help:i("help.lead_days")},m=ke(u)?"true":"false";return l`<fieldset aria-describedby=${Ve(u)}>
          <legend>${u.label}</legend>
          <span class="hint" id="${u.id}-help">${u.help}</span>
          <div class="lead">
            ${ye.map(f=>{let h=this.fieldId(`lead_${f}`);return l`<div class="field">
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
          ${V(`${u.id}-msg`,u.own,u.found)}
        </fieldset>`}default:return We({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(c??""),min:e.type==="date"?Se:e.type==="integer"?e.min:void 0,max:e.type==="date"?Te:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let t=this.t;if(e.type==="tristate")return[["",t("option.default")],["yes",t("option.yes")],["no",t("option.no")]];if(e.name==="period_id"){let s=this.context.periods??[];return[["",t("option.none")],...s.filter(o=>o.period_id).map(o=>[o.period_id,t("notice.period_option",{from:o.valid_from})])]}let i=(e.options??[]).map(s=>[String(s),t(`option.${e.name}.${s}`)]);if(e.empty){let s=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",t(s)])}return i}setRow(e,t){let i=this.rows.slice();i[e]={...i[e],...t},this.rows=i,this.changed()}switchMode(e,t){this.setRow(e,Wt(this.rows[e],t,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,bs(J(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((t,i)=>i!==e),this.changed()}rowMessages(e,t){let i=`components[${e}]`,s=this.messagesFor(`${i}.amount`,t),o=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:s.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...o,...s.server],amountInvalid:s.own.length+s.server.length>0}}renderComponents(e){let t=this.t,i=this.rate(this.values),{server:s,own:o}=this.messagesFor("components",e);return l`<fieldset>
      <legend>${t("field.components")}</legend>
      ${i===null?l`<p class="hint">${t("price.no_tax_rate")}</p>`:l`<p class="hint">${t("price.tax_rate",{rate:H(i,this.context.locale)})}</p>`}
      ${jt({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,t,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setRow(a,c),onMode:(a,c)=>this.switchMode(a,c),onRemove:a=>this.removeComponent(a)})}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(s,o)}
    </fieldset>`}};A("household-contracts-item-form",or);var Eo=0,ar=class extends S{constructor(){super();this.inputKey="";this.answeredKey="";this.uid=`o${Eo+=1}`;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=er("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new me({validate:e=>(this.requested=e,this.pending=!0,Fr(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=L(e,this.t,Ji)}})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=er(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[D,R`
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
    `]}todayDate(){return this.today??le()}change(e,t){this.form={...this.form,...e},this.touched.has(t)||(this.touched=new Set([...this.touched,t])),this.schedule()}schedule(){let{offer:e,consumption:t,problems:i}=qt(this.form,this.category),s=JSON.stringify([e,t]);if(this.inputKey=s,i.length>0){this.comparer.cancel(),this.pending=!1;return}if(s===this.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:s,offer:e,consumption:t})}onResult(e){this.pending=!1,this.error=null;let t=Qi(e),i=this.requested?.key??"";if(this.answeredKey=i,!t.valid){this.findings=Zi(t.findings);return}this.findings=new Map,this.result=t,this.resultKey=i}setComponent(e,t){let i=this.form.components.slice();i[e]={...i[e],...t},this.change({components:i},`components[${e}].amount`)}setBonus(e,t,i){let s=this.form.bonuses.slice();s[e]={...s[e],...t},this.change({bonuses:s},`bonuses[${e}].${i}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||P(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let t={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:t,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return qt(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}state(e,t,i){return{id:`${this.uid}-${e}`,label:t,own:i.filter(s=>s.field===e).map(s=>this.t(`problem.${s.code}`)),found:this.findings.get(e)??[]}}messages(e,t){let i=this.state(e,"",t);return V(`${i.id}-msg`,i.own,i.found)}invalid(e,t){return t.some(i=>i.field===e)||(this.findings.get(e)?.length??0)>0}input(e,t,i,s,o,a={}){let c=a.type==="date"?"date":a.decimal?"decimal":a.numeric?"integer":"text";return We({...this.state(e,t,o),required:a.required,help:a.help,type:c,numberInput:a.type==="number",value:i,min:a.min,max:a.max,maxlength:c==="text"?100:void 0,onInput:s})}durationField(e,t){let i=this.t,s=this.form[e];return zt({...this.state(e,i(`field.${e}`),t),number:s.number,unit:s.unit,units:rt.map(o=>[o,i(`unit.${o}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:o=>this.change({[e]:o},e)})}renderForm(e){let t=this.t,i=this.form,s=this.todayDate(),o=B(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:p}
      <div class="grid">
        ${this.input("supplier",t("field.supplier"),i.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",t("field.tariff"),i.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",t("field.start"),i.start,d=>this.change({start:d},"start"),e,{type:"date",min:P(s,1),max:cs(s),help:a?t("offer.help.start",{date:v(a,this.locale)}):t("offer.help.start_unknown")})}
        ${o?this.input("consumption",t("offer.field.consumption",{unit:this.unit??""}),i.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:t(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):p}
      </div>
      ${this.renderComponents(e)}
      <div class="grid">
        ${this.input("minimum_term",t("offer.field.minimum_term"),i.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(pe),numeric:!0,help:t("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${t("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${nt.map(d=>l`<option value=${d} ?selected=${i.renewal===d}>${t(`option.renewal.${d}`)}</option>`)}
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
            ${it.map(d=>l`<option value=${d} ?selected=${i.guarantee_type===d}>${t(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",t("offer.field.guarantee_months"),i.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(pe),numeric:!0})}
      </div>
      ${this.renderBonuses(e)}
    </form>`}rowMessages(e,t){let i=`components[${e}]`,s=[i,`${i}.label`,`${i}.amount`];return{own:t.filter(o=>s.includes(o.field)).map(o=>this.t(`problem.${o.code}`)),found:s.flatMap(o=>this.findings.get(o)??[]),amountInvalid:this.invalid(`${i}.amount`,t)}}renderComponents(e){let t=this.t,i=this.rateDay(),s=Be(this.taxPeriods,i),o=J(this.category);return l`<fieldset>
      <legend>${t("field.components")} *</legend>
      <span class="hint"
        >${s===null?t("offer.help.no_tax_rate",{date:v(i,this.locale)}):t("offer.help.tax_rate",{date:v(i,this.locale),rate:H(s,this.locale)})}</span
      >
      ${jt({rows:this.form.components,category:this.category,rate:s,locale:this.locale,t,idOf:a=>`${this.uid}-c${a}`,messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setComponent(a,c),onMode:(a,c)=>this.setComponent(a,Wt(this.form.components[a],c,s,Me(this.locale))),onRemove:a=>this.change({components:this.form.components.filter((c,d)=>d!==a)},"components")})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,Qn(o[0])]},"components")}>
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
          ${this.input(`${a}.after_months`,t("offer.field.after_months"),s.after_months,c=>this.setBonus(o,{after_months:c},"after_months"),e,{type:"number",min:"0",max:String(pe),numeric:!0,required:!0})}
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
          ?disabled=${i.length>=Gn}
          @click=${()=>this.change({bonuses:[...i,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${t("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </fieldset>`}status(e){let t=this.t;return this.pending?t("offer.status.computing"):qt(this.form,this.category).problems.length>0?e.length>0?t("offer.status.findings"):t("offer.status.incomplete_form"):this.findings.size>0?t("offer.status.findings"):this.result&&this.resultKey!==this.inputKey?t("offer.status.outdated"):""}money(e){return T(e,this.result?.currency??this.currency,this.locale)}monthRef(e,t){let i=this.t;return e?e.last?i("offer.result.month_ref",{month:e.month,date:v(e.last,this.locale)}):i("offer.result.month_only",{month:e.month}):i("offer.result.none_within",{count:t})}renderResult(e){let t=this.t,i=this.locale,s=ns(e,this.category),o=ts(e),a=e.current,c=h=>l`<td class="num">${this.money(h)}</td>`,d=(h,g,$,w=!1)=>l`<tr>
        <th scope="row">${w?l`<strong>${t(h)}</strong>`:t(h)}</th>
        ${a?c(g):l`<td class="num">–</td>`} ${c($)}
      </tr>`,u=h=>es(h),m=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],f=e.currency??this.currency;return l`<div class="section ${this.resultKey!==this.inputKey?"outdated":""}">
      ${s.length?l`<ul class="marks">
            ${s.map(h=>l`<li class=${h.level}>${t(h.key,{count:h.count??0,date:h.date?v(h.date,i):"–"})}</li>`)}
          </ul>`:p}
      ${a?l`<dl class="terms">
            ${m.map(([h,g,$])=>{let w=u(g);return l`<div>
                <dt>${t(h,$)}</dt>
                <dd class="saving ${w}">${j(g,f,i)}</dd>
                <dd class="hint">${w==="none"?"–":t(`offer.result.${w}`)}</dd>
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
                ${t("offer.column.current")}${a?l`<br /><span class="hint">${ee(a.supplier,a.tariff)}</span>`:p}
              </th>
              <th scope="col" class="num">${t("offer.column.offer")}<br /><span class="hint">${ee(this.form.supplier.trim(),this.form.tariff.trim())}</span></th>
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
        ${t(rs(e,this.category),{count:e.basis.basisDays??0,consumption:$e(e.basis.consumption,e.unit??this.unit,i)})}
      </p>
      ${this.renderSwitch(e)} ${this.renderChart(e)}
      <p class="note">${t("offer.note")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||this.resultKey!==this.inputKey} @click=${this.take}>${t("offer.action.take")}</button>
        <span class="hint">${t("offer.help.take")}</span>
      </div>
    </div>`}renderSwitch(e){let t=this.t,i=is(e),s=i.filter(a=>a.date===void 0&&a.count===void 0),o=i.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
      <h3>${t("offer.switch.title")}</h3>
      <dl class="terms">
        ${o.map(a=>l`<div>
            <dt>${t(a.key)}</dt>
            <dd>${a.count!==void 0?t("offer.switch.days",{count:a.count}):v(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${s.map(a=>l`<p style="margin:0">${t(a.key)}</p>`)}
      <p class="note">${t("offer.switch.note")}</p>
    </div>`}renderChart(e){if(!e.current||e.months.length===0)return p;let t=this.t,i=ss(e),s=e.currency??this.currency,o=d=>St(d,s,this.locale),a=i.left+i.plotWidth,c=i.top+i.plotHeight;return l`<figure class="chart">
      <figcaption><h3>${t("offer.chart.title")}</h3></figcaption>
      <svg viewBox="0 0 ${i.width} ${i.height}" aria-hidden="true" focusable="false">
        ${i.ticks.map(d=>O`<line class=${d.value===0?"axis":"grid"} x1=${i.left} x2=${a} y1=${d.y} y2=${d.y}></line>
            <text x=${i.left-6} y=${d.y+4} text-anchor="end">${o(d.value)}</text>`)}
        ${i.bonuses.map(d=>O`<line class="bonus" x1=${d.x} x2=${d.x} y1=${i.top} y2=${c}></line>`)}
        <path class="line" d=${at(i.points)}></path>
        ${i.bonuses.map(d=>{let u=i.points[e.months.findIndex(m=>m.month===d.month)];return u?O`<circle class="bonus-dot" cx=${u.x} cy=${u.y} r="3.5"></circle>`:p})}
        ${i.labels.map(d=>O`<text x=${d.x} y=${i.height-6} text-anchor="middle">${d.month}</text>`)}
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
              <td>${j(d.cumulative,s,this.locale)}</td>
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
      </section>`}};A("household-contracts-offer",ar);var lr=class extends S{static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}constructor(){super(),this.timeline=null,this.selected=null,this.t=n=>n,this.locale="en"}static{this.styles=[D,R`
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
              title=${e("timeline.gap",{first:v(t.first,this.locale),last:v(t.last,this.locale)})}
            ></div>`)}
          ${n.bars.map(t=>{let i=ee(t.supplier,t.tariff),s=`${v(t.start,this.locale)} – ${t.openEnded?e("timeline.open_ended"):v(t.end,this.locale)}`;return l`<button
              class="bar ${t.outcome??""} ${t.openEnded?"open":""}"
              style="left:${t.left}%;width:${t.width}%"
              aria-pressed=${this.selected===t.index?"true":"false"}
              title="${i}, ${s}"
              aria-label="${i}, ${s}"
              @click=${()=>this.select(t.index)}
            >
              ${i}
            </button>`})}
          ${n.marks.map(t=>l`<div
              class="mark ${t.kind==="guarantee"?"guarantee":t.state==="open"?"open-deadline":""}"
              style="left:${t.left}%"
              title="${t.kind==="guarantee"?e("timeline.guarantee_end"):e(`deadline_kind.${t.kind}`)}: ${v(t.date,this.locale)}"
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
      </div>`}select(n){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:n},bubbles:!0,composed:!0}))}};A("household-contracts-timeline",lr);var Co={byItem:new Map,general:[]},Ro={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},dr=class extends S{constructor(){super();this.data=new Vt(this);this.reported=[null,null];this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.view="sections"}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},view:{state:!0}}}static{this.styles=[D,R`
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
    `]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let[e,t]=this.reported;(e!==this.data.draft||t!==this.data.original)&&(this.reported=[this.data.draft,this.data.original],this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:this.dirty},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.view="sections",this.selected=null,this.dialog=null,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=Ln(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?Ai(this.validation.findings??[]):Co}openItem(e,t=!1,i){if(!this.draft)return;let s=this.today(),o=i??xe(this.draft,e),a=e;if(t){let c=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;o=i??Ci(e.kind,{day:e.kind==="contract"?s:c?.start??s});let d=e.contract!==void 0?this.draft.contracts[e.contract][Le[e.kind]]:this.draft[Le[e.kind]];a={...e,index:d.length}}o&&(this.dialog={type:"item",ref:a,item:o,isNew:t})}onFormInput(e){let t=this.dialog;!this.draft||t?.type!=="item"||e.detail.problems.length>0||this.data.check(de(this.draft,t.ref,e.detail.item).data)}onFormSubmit(e){let t=this.dialog;if(!this.draft||t?.type!=="item")return;let{data:i,ref:s}=de(this.draft,t.ref,e.detail.item);this.dialog=null,s.kind==="contract"&&(this.selected=s.index),this.setDraft(i)}closeDialog(){this.dialog=null,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let t=yi(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=t.contracts.length?Ln(t,this.today()):null),this.setDraft(t)}followUp(e,t){if(!this.draft)return;let{data:i,ref:s}=wi(this.draft,e,t);this.selected=s.index,this.setDraft(i),this.openItem(s)}startFollowUp(e){this.draft&&(xi(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,t){if(!this.draft||e.contract===void 0)return;let{data:i,ref:s}=ki(this.draft,e.contract,e.index,t);this.setDraft(i),this.openItem(s)}onOfferTake(e){if(!this.draft)return;let t=e.detail,i=Ht(this.draft,t.contractKey);i!==null&&os(this.draft,t.contractKey)?this.dialog={type:"offer_end",contract:i,take:t}:this.takeOffer(t)}takeOffer(e,t){if(!this.draft)return;let{data:i,ref:s}=ls(this.draft,e.contract,e.contractKey,t);this.view="sections",this.selected=s.index,this.setDraft(i),this.openItem(s)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return l`<div class="page"><div class="banner error" role="alert">${L(this.data.loadError,e,Ro)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let t=this.placed(),i=this.draft,s=this.selected!==null?i.contracts[this.selected]:void 0;if(this.view==="offer"){let o=this.result;return l`<div class="page">
        ${this.renderHead()} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${i.category}
          .unit=${Zn(i.category,o.gas_unit)}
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
          .timeline=${us(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${o=>this.selected=o.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?this.renderContract(s,this.selected,t):p}
      ${this.renderTaxPeriods(t)} ${this.renderConversionPeriods(t)} ${this.renderDeadlines()}
      ${this.renderDialog(t)}
    </div>`}renderHead(){let e=this.t,t=this.result,i=this.dirty,s=this.validation?.findings?.length??0,o="";this.data.saving?o=e("status.saving"):i&&this.data.validating?o=e("status.checking"):i&&s>0?o=l`<span class="error-text">${e("status.findings",{count:s})}</span>`:i?o=e("status.unsaved"):this.message&&(o=this.message);let a=t.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${a}</h1>
        <div class="actions">
          <span class="badge">${e(`category.${t.category??So(this.draft)}`)}</span>
          ${t.link?.url?l`<a href=${t.link.url}>${e("service.manage_link")}</a>`:p}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${o}</span>
        ${this.view==="sections"&&Gi(t.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${e("offer.action.open")}</button>`:p}
        <button ?disabled=${!i||this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${!i||this.data.saving||this.data.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,t=[];return this.data.stale&&t.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&t.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${L(this.data.validateError,e)}</div>`),t.length?l`${t}`:p}renderFindings(){let e=this.t,t=this.dirty?this.validation?.findings??[]:[];return t.length===0?p:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:t.length})}</h2>
      <ul>
        ${t.map(i=>{let{ref:s}=Ot(i.path??""),o=s?this.describeRef(s):e("findings.service");return l`<li>
            <span>${o}: ${i.message||i.code}</span>
            ${s&&this.draft&&xe(this.draft,s)?l` <button class="small" @click=${()=>this.showRef(s)}>${e("action.show")}</button>`:p}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let t=this.t,i=this.draft,s=xe(i,e),o=t(`kind.${e.kind}`);if(!s)return o;switch(e.kind){case"contract":return`${o} ${Yt(s)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${o} ${t("common.from_date",{date:v(s.valid_from,this.locale)})}`;case"notice":return`${o} ${v(s.effective,this.locale)}`;case"bonus":return`${o} ${s.label}`;case"bill":return`${o} ${v(s.period_end,this.locale)}`}}rowClass(e,t,i=!1){return[qn(t,e)?"has-findings":"",i?"inactive":""].join(" ").trim()}rowActions(e,t=p){let i=this.t,s=this.describeRef(e);return l`<td class="actions-cell">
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
          <h2 id="contract-h">${Yt(e)}</h2>
          <span class="muted">${e.contract_key??s("contract.new_key")}</span>
          ${qn(i,o)?l` <span class="badge error">${s("findings.badge")}</span>`:p}
          ${e.outcome?l` <span class="badge">${s(`outcome.${e.outcome}`)}</span>`:p}
        </div>
        <div class="actions">
          <button @click=${()=>this.openItem(o)}>${s("action.edit_contract")}</button>
          <button @click=${()=>this.startFollowUp(t)}>${s("action.follow_up")}</button>
          <button class="danger" @click=${()=>this.dialog={type:"delete",ref:o}}>${s("action.delete_contract")}</button>
        </div>
      </div>
      <dl class="terms">
        ${M(s("field.start"),v(e.start,a))}
        ${M(s("field.end"),e.end?v(e.end,a):s("contract.open_ended"))}
        ${M(s("field.renewal"),s(`option.renewal.${e.renewal}`))}
        ${M(s("contract.term"),d)}
        ${M(s("field.notice_period"),c(e.notice_period))}
        ${e.renewal==="indefinite"?M(s("field.renewal_notice"),c(e.renewal_notice)):p}
        ${e.renewal==="fixed"?M(s("field.renewal_months"),String(e.renewal_months??"–")):p}
        ${M(s("contract.guarantee"),e.guarantee_until?`${e.guarantee_type?s(`option.guarantee_type.${e.guarantee_type}`)+", ":""}${s("common.until_date",{date:v(e.guarantee_until,a)})}`:"–")}
        ${M(s("field.special_preset"),e.special_preset?s(`option.special_preset.${e.special_preset}`):s("option.category_default"))}
        ${e.source_ref?M(s("field.source_ref"),e.source_ref):p}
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
              ${je(e.price_periods,a=>a.valid_from).map(a=>{let c=e.price_periods[a],d={kind:"price_period",contract:t,index:a},u=$i(e,c.valid_from),m=Be(o,c.valid_from);return l`<tr class=${this.rowClass(d,i,u)}>
                  <td>${v(c.valid_from,this.locale)} ${u?l`<span class="badge">${s("common.inactive")}</span>`:p}</td>
                  <td>${c.valid_to?v(c.valid_to,this.locale):"–"}</td>
                  <td><ul class="components">
                    ${c.components.map(f=>{let h=ft(f,m),g=f.kind==="other_fixed"&&f.label?f.label:s(`option.component_kind.${f.kind}`);return l`<li>${g}, ${s(`option.basis.${f.basis}`)}:
                        ${s("price.gross")} ${h.gross===null?"–":H(h.gross,this.locale)} /
                        ${s("price.net")} ${h.net===null?"–":H(Oe(h.net),this.locale)}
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
              ${je(e.notices,o=>o.effective).map(o=>{let a=e.notices[o],c={kind:"notice",contract:t,index:o},d=a.special_cancellation===!0?s("option.yes"):a.special_cancellation===!1?s("option.no"):s("option.default");return l`<tr class=${this.rowClass(c,i)}>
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
              ${je(e.bonuses,a=>a.expected).map(a=>{let c=e.bonuses[a],d={kind:"bonus",contract:t,index:a};return l`<tr class=${this.rowClass(d,i)}>
                  <td>${c.label}</td>
                  <td class="num">${T(c.amount,o,this.locale,6)}</td>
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
              ${je(e.advances,a=>a.valid_from).map(a=>{let c=e.advances[a],d={kind:"advance",contract:t,index:a},u=_i(e,c);return l`<tr class=${this.rowClass(d,i,u)}>
                  <td>${v(c.valid_from,this.locale)}</td>
                  <td class="num">${T(c.amount,o,this.locale,6)}</td>
                  <td>${s(`option.interval_months.${c.interval_months??1}`)}</td>
                  <td>
                    ${c.in_arrears?l`<span class="badge">${s("advance.in_arrears")}</span>`:p}
                    ${u?l`<span class="badge">${s("common.inactive")}</span>`:p}
                  </td>
                  ${this.rowActions(d)}
                </tr>`})}
            </tbody></table></div>`}
    </div>`}renderBilling(e,t,i){let s=this.t,o=this.draft?Kn(this.draft,this.today())===t:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
      ${this.sectionHead("bi-h",s("section.billing"))}
      <dl class="terms">
        ${M(s("field.billing_first_end"),e.billing_first_end?v(e.billing_first_end,this.locale):s("billing.from_start"))}
        ${M(s("field.billing_months"),String(e.billing_months??12))}
        ${M(s("billing.last_day"),z(e)?v(z(e),this.locale):s("contract.open_ended"))}
      </dl>
      <div><button class="small" @click=${()=>this.openItem({kind:"contract",index:t})}>${s("action.edit_billing")}</button></div>
      ${o&&this.balance?this.renderBalance(this.balance):p}
      ${this.renderBills(e,t,i)}
    </div>`}renderBalance(e){let t=this.t,i=this.locale,s=this.currency(),o=this.draft?.category??"other",a=ze(Yn(e.balance),o);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
      <div class="section-head">
        <h4 id="bal-h">${t("billing.balance.title")}</h4>
        ${e.warning?l`<span class="badge warning">${t(`billing.warning.${e.warning}`)}</span>`:p}
      </div>
      <dl class="terms">
        ${M(t("billing.balance.expected"),`${j(e.balance,s,i)}${a?` (${t(`billing.direction.${a}`)})`:""}`)}
        ${M(t("billing.balance.range"),e.low!==null&&e.high!==null?t("billing.balance.between",{low:j(e.low,s,i),high:j(e.high,s,i)}):t("billing.balance.no_range"))}
        ${M(t("billing.balance.period"),`${v(e.periodStart,i)} – ${v(e.periodEnd,i)}`)}
        ${M(t("billing.balance.advances"),T(e.advances,s,i))}
        ${M(t("billing.balance.threshold"),e.threshold===null?t("billing.balance.warning_off"):T(e.threshold,s,i))}
        ${M(t("billing.balance.drift"),e.drift===null?t("billing.balance.no_drift"):Ae(e.drift,i)||"0 %")}
        ${M(t("billing.balance.projection"),`${t(`billing.projection.${e.projection??"unavailable"}`)}${e.assumedPrices?`, ${t("billing.projection.assumed_prices")}`:""}`)}
      </dl>
      <p class="muted" style="margin:0;font-size:13px">${t("billing.balance.note")}</p>
    </div>`}renderBills(e,t,i){let s=this.t,o=this.draft,a=e.bills??[];if(!Ii(e)&&a.length===0)return p;let c=Oi(o,t,this.result?.billing_periods??[],this.result?.deadlines??[]),d=this.locale,u=this.currency(),m=(h="")=>this.openItem({kind:"bill",contract:t,index:-1},!0,{period_end:h,total:""}),f=h=>{let g=a[h],$=ze(Yn(g.balance),o.category);return l`<td class="num">${T(g.total,u,d,6)}</td>
        <td class="num">${g.balance===null||g.balance===void 0||g.balance===""?"–":l`${T(String(g.balance).replace(/^-/,""),u,d,6)}${$?l`<br /><span class="muted">${s(`billing.direction.${$}`)}</span>`:p}`}</td>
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
    </div>`}billActions(e,t){let i=this.t,s=this.draft,o=s.contracts[e],a=(o.bills??[])[t],c={kind:"bill",contract:e,index:t},d=this.describeRef(c),u=jn(s,e,a),m=l`<button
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
            ${u.state==="no_contract"?l`<span class="badge">${i("billing.take.no_contract_short")}</span>`:p}`;return this.rowActions(c,l`${m}${f}`)}takeNewAdvance(e,t){if(!this.draft)return;let i=(this.draft.contracts[e].bills??[])[t];if(!i)return;let s=jn(this.draft,e,i);if(s.state!=="ready"||s.contract===null||!s.advance)return;let{data:o,ref:a}=de(this.draft,{kind:"advance",contract:s.contract,index:-1},s.advance);this.selected=s.contract,this.setDraft(o),this.openItem(a)}async compare(e,t){if(!this.draft)return;let i=this.draft.contracts[e],s=(i.bills??[])[t];if(!i.contract_id||!s)return;this.dialog={type:"compare",contract:e,index:t,result:null};let o=()=>this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===t;try{let a=Nt(await Ct(this.hass,this.serviceId,i.contract_id,Wn(s)));if(!o())return;this.dialog=a.valid?{type:"compare",contract:e,index:t,result:a}:{type:"compare",contract:e,index:t,result:null,findings:a.findings}}catch(a){if(!o())return;this.dialog={type:"compare",contract:e,index:t,result:null,error:a??new Error("unknown")}}}renderTaxPeriods(e){let t=this.t,i=this.draft?.tax_periods??[];return l`<section class="card section" aria-labelledby="tax-h">
      ${this.sectionHead("tax-h",t("section.tax_periods"),()=>this.openItem({kind:"tax_period",index:-1},!0),t("action.add_tax_period"))}
      ${i.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${je(i,s=>s.valid_from).map(s=>{let o=i[s],a={kind:"tax_period",index:s};return l`<tr class=${this.rowClass(a,e)}>
                  <td>${v(o.valid_from,this.locale)}</td>
                  <td class="num">${H(o.rate,this.locale)} %</td>
                  ${this.rowActions(a)}
                </tr>`})}
            </tbody></table></div>`}
    </section>`}renderConversionPeriods(e){let t=this.t,i=this.draft,s=i.conversion_periods??[],o=this.result?.gas_unit??i.gas_unit;return i.category!=="gas"||o!=="m³"&&s.length===0?p:l`<section class="card section" aria-labelledby="conv-h">
      ${this.sectionHead("conv-h",t("section.conversion_periods"),()=>this.openItem({kind:"conversion_period",index:-1},!0),t("action.add_conversion_period"))}
      ${s.length===0?l`<p class="muted">${t("common.none")}</p>`:l`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${je(s,a=>a.valid_from).map(a=>{let c=s[a],d={kind:"conversion_period",index:a};return l`<tr class=${this.rowClass(d,e)}>
                  <td>${v(c.valid_from,this.locale)}</td>
                  <td class="num">${H(c.calorific_value,this.locale)}</td>
                  <td class="num">${H(c.z_number,this.locale)}</td>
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
                <td>${v(i.date,this.locale)} ${i.overdue&&cr(i)==="open"?l`<span class="badge error">${e("deadline.overdue")}</span>`:p}</td>
                <td>${e(`deadline_kind.${i.kind}`)}${xs(i)?l` <span class="badge warning">${e(`billing.warning.${xs(i)}`)}</span>`:p}</td>
                <td>${i.contract_key??"–"}</td>
                <td>${i.remind_on?v(i.remind_on,this.locale):"–"}</td>
                <td>${e(`deadline_state.${cr(i)}`)}${i.decision?l`, ${e(`outcome.${i.decision}`)}`:p}</td>
                <td class="actions-cell">${this.recordFromCheck(i)}</td>
              </tr>`)}
            </tbody></table></div>`}
    </section>`}recordFromCheck(e){if(e.kind!=="bill_check"||cr(e)!=="open"||!this.draft)return p;let t=Li(this.draft,e),i=Fi(e);if(t===null||!i||(this.draft.contracts[t].bills??[]).some(o=>o.period_end===i))return p;let s=this.t;return l`<button
      class="small"
      aria-label="${s("billing.action.record")}: ${v(i,this.locale)}"
      @click=${()=>{this.selected=t,this.openItem({kind:"bill",contract:t,index:-1},!0,{period_end:i,total:""})}}
    >${s("billing.action.record")}</button>`}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e){let t=this.draft,i=Me(this.locale);return{category:t.category,taxPeriods:t.tax_periods,periods:e.contract!==void 0?t.contracts[e.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i}}renderDialog(e){let t=this.dialog,i=this.t;if(!t||!this.draft)return p;switch(t.type){case"item":{let s=Di(e.byItem.get(ht(t.ref))??[]),o=i(t.isNew?`dialog.add.${t.ref.kind}`:`dialog.edit.${t.ref.kind}`);return t.ref.kind==="bill"?this.renderBillForm(t.ref,t.item,o,s):l`<household-contracts-dialog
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
        </household-contracts-dialog>`}case"delete":{let s=vi(this.draft,t.ref),o=Object.entries(s).filter(([,a])=>(a??0)>0).map(([a,c])=>i(`delete.with.${a}`,{count:c??0}));return Fe({heading:i("delete.title"),body:l`<p>${i("delete.question",{item:this.describeRef(t.ref)})}</p>
            ${o.length?l`<p>${i("delete.with_it")}</p><ul>${o.map(a=>l`<li>${a}</li>`)}</ul>`:p}
            <p class="muted">${i("dialog.draft_hint")}</p>`,cancel:i("action.cancel"),confirm:i("action.delete"),onCancel:()=>this.closeDialog(),onConfirm:()=>this.confirmDelete(t.ref)})}case"follow_up":return this.renderDateDialog(i("follow_up.title"),i("follow_up.question",{contract:Yt(this.draft.contracts[t.contract])}),i("follow_up.end"),this.draft.contracts[t.contract].start,s=>{this.dialog=null,this.followUp(t.contract,s)});case"copy_period":{let s=xe(this.draft,t.ref);return this.renderDateDialog(i("copy.title"),i("copy.question",{date:v(s?.valid_from,this.locale)}),i("field.valid_from"),s?.valid_from??"",o=>{this.dialog=null,this.copyPeriod(t.ref,o)})}case"offer_end":return this.renderDateDialog(i("offer.end.title"),i("offer.end.question",{contract:Yt(this.draft.contracts[t.contract])}),i("follow_up.end"),this.draft.contracts[t.contract].start,s=>{this.dialog=null,this.takeOffer(t.take,s)},as(t.take.start));case"compare":return this.renderCompare(t);case"preview":return this.renderPreview(t.result,t.error);case"discard":return Fe({heading:i("discard.title"),body:l`<p>${i("discard.question")}</p>`,cancel:i("action.keep_editing"),confirm:i("action.discard"),onCancel:()=>this.closeDialog(),onConfirm:()=>this.discard()});case"reload":return Fe({heading:i("reload.title"),body:l`<p>${i("reload.question")}</p>`,cancel:i("action.cancel"),confirm:i("action.reload"),onCancel:()=>this.closeDialog(),onConfirm:()=>{this.load()}})}}renderBillForm(e,t,i,s){let o=this.t,a=this.draft,c=this.result,d=a.contracts[e.contract??-1];return l`<household-contracts-dialog open wide .heading=${i} @hc-dialog-cancel=${this.closeDialog}>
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
        .unit=${Zn(a.category,c.gas_unit)}
        .today=${this.today()}
        .submitLabel=${o("action.apply")}
        @hc-form-input=${this.onFormInput}
        @hc-form-submit=${this.onFormSubmit}
        @hc-form-cancel=${this.closeDialog}
      ></household-contracts-bill-form>
      <p class="muted" style="margin:8px 0 0;font-size:12px">${o("dialog.draft_hint")}</p>
    </household-contracts-dialog>`}renderCompare(e){let t=this.t,i=this.draft,s={kind:"bill",contract:e.contract,index:e.index},o=()=>e.error?l`<p class="error-text" role="alert">${L(e.error,t,Bt)}</p>`:e.findings?l`<p class="error-text" role="alert">${t("billing.compare.invalid")}</p>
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
          <input id="date-input" type="date" required aria-required="true" min=${s||Se} max=${Te} .value=${a} />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${c("action.cancel")}</button>
          <button type="submit" class="primary">${c("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`}renderPreview(e,t){let i=this.t,s=this.locale,o=()=>{if(t)return l`<p class="error-text" role="alert">${L(t,i)}</p>`;if(!e)return l`<p class="muted" role="status">${i("status.checking")}</p>`;let c=e.findings??[],d=e.changes??[],u=e.deadlines??{},m=e.gaps??[],f=(h,g)=>g&&g.length?l`<h3>${h}</h3><ul>${g.map($=>l`<li>${v($.date,s)}: ${$.title??i(`deadline_kind.${$.kind}`)}</li>`)}</ul>`:p;return l`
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
        <button @click=${this.closeDialog} ?disabled=${this.data.saving}>${i("action.back")}</button>
        <button class="primary" ?disabled=${!a||this.data.saving||this.data.stale} @click=${this.save}>
          ${this.data.saving?i("status.saving"):i("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`}};function Yt(r){return ee(r.supplier,r.tariff)}function So(r){return r?.category??"other"}function xs(r){let n=r.balance_direction;return r.kind==="advance_check"&&(n==="shortfall"||n==="surplus")?n:null}function cr(r){return r.state?r.state:r.completed?"completed":"open"}function M(r,n){return l`<div><dt>${r}</dt><dd>${n}</dd></div>`}function je(r,n){return r.map((e,t)=>({key:n(e)??"",index:t})).sort((e,t)=>e.key<t.key?-1:e.key>t.key?1:e.index-t.index).map(e=>e.index)}A("household-contracts-service",dr);var yt=["contracts","costs"],To="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Mo="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";function ws(r){let n=(r??"").split("/").filter(Boolean)[0];if(!n)return null;try{return decodeURIComponent(n)}catch{return null}}var pr=class extends S{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[D,R`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=dn(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let t=this.hass.language??bn(this.hass);un(this.loadedLanguage,t)&&(this.loadedLanguage=t,this.loadTranslations(t))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let t=await this.hass.loadBackendTranslation?.("config_panel",X);if(this.loadedLanguage!==e)return;this.localize=t??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=ws(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(Kr(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),ur(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let t=this.pathOf(this.serviceId);if(e!==t&&this.dirty){this.pendingPath=e;return}ur(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=ws(e.slice(this.basePath().length))),ur(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.composedPath().find(o=>o instanceof HTMLAnchorElement&&o.hasAttribute("href"));if(!t)return;let i=t.getAttribute("href");if(!Hr(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:t.target}))return;e.preventDefault(),e.stopPropagation();let s=new URL(i,window.location.origin);this.pendingPath=s.pathname+s.search+s.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let t=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!t)return;e.preventDefault();let i=(yt.indexOf(this.tab)+t+yt.length)%yt.length;this.tab=yt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let t=this.t;return l`<div role="tablist" aria-label=${t("panel.title")} @keydown=${this.onTabKey}>
        ${yt.map(i=>l`<button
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
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,t=bn(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} title=${e("panel.menu")} @click=${this.toggleMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${To}></path></svg>
            </button>`:p}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} title=${e("panel.back")} @click=${()=>this.go(this.basePath())}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${Mo}></path></svg>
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
      ${this.pendingPath?Fe({heading:e("leave.title"),body:l`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):p}
    `}};function ur(r,n=!1){n?window.history.replaceState(window.history.state,"",r):window.history.pushState(null,"",r),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}A("household-contracts-panel",pr);export{pr as HouseholdContractsPanel,yt as TABS,ur as navigate,ws as serviceOf};
