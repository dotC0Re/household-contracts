/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var Lt=globalThis,Ot=Lt.ShadowRoot&&(Lt.ShadyCSS===void 0||Lt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,kn=Symbol(),Lr=new WeakMap,ut=class{constructor(r,e,n){if(this._$cssResult$=!0,n!==kn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if(Ot&&r===void 0){let n=e!==void 0&&e.length===1;n&&(r=Lr.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),n&&Lr.set(e,r))}return r}toString(){return this.cssText}},Bt=t=>new ut(typeof t=="string"?t:t+"",void 0,kn),w=(t,...r)=>{let e=t.length===1?t[0]:r.reduce((n,i,o)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new ut(e,t,kn)},Or=(t,r)=>{if(Ot)t.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let n=document.createElement("style"),i=Lt.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,t.appendChild(n)}},Cn=Ot?t=>t:t=>t instanceof CSSStyleSheet?(r=>{let e="";for(let n of r.cssRules)e+=n.cssText;return Bt(e)})(t):t;var{is:ys,defineProperty:$s,getOwnPropertyDescriptor:xs,getOwnPropertyNames:_s,getOwnPropertySymbols:ws,getPrototypeOf:ks}=Object,Nt=globalThis,Br=Nt.trustedTypes,Cs=Br?Br.emptyScript:"",Ss=Nt.reactiveElementPolyfillSupport,pt=(t,r)=>t,Sn={toAttribute(t,r){switch(r){case Boolean:t=t?Cs:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,r){let e=t;switch(r){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},Ur=(t,r)=>!ys(t,r),Nr={attribute:!0,type:String,converter:Sn,reflect:!1,useDefault:!1,hasChanged:Ur};Symbol.metadata??=Symbol("metadata"),Nt.litPropertyMetadata??=new WeakMap;var de=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=Nr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(r,n,e);i!==void 0&&$s(this.prototype,r,i)}}static getPropertyDescriptor(r,e,n){let{get:i,set:o}=xs(this.prototype,r)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);o?.call(this,s),this.requestUpdate(r,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??Nr}static _$Ei(){if(this.hasOwnProperty(pt("elementProperties")))return;let r=ks(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(pt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(pt("properties"))){let e=this.properties,n=[..._s(e),...ws(e)];for(let i of n)this.createProperty(i,e[i])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let n=new Set(r.flat(1/0).reverse());for(let i of n)e.unshift(Cn(i))}else r!==void 0&&e.push(Cn(r));return e}static _$Eu(r,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(r.set(n,this[n]),delete this[n]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Or(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,n){this._$AK(r,n)}_$ET(r,e){let n=this.constructor.elementProperties.get(r),i=this.constructor._$Eu(r,n);if(i!==void 0&&n.reflect===!0){let o=(n.converter?.toAttribute!==void 0?n.converter:Sn).toAttribute(e,n.type);this._$Em=r,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(r,e){let n=this.constructor,i=n._$Eh.get(r);if(i!==void 0&&this._$Em!==i){let o=n.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:Sn;this._$Em=i;let a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(r,e,n,i=!1,o){if(r!==void 0){let s=this.constructor;if(i===!1&&(o=this[r]),n??=s.getPropertyOptions(r),!((n.hasChanged??Ur)(o,e)||n.useDefault&&n.reflect&&o===this._$Ej?.get(r)&&!this.hasAttribute(s._$Eu(r,n))))return;this.C(r,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:n,reflect:i,wrapped:o},s){n&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,s??e??this[r]),o!==!0||s!==void 0)||(this._$AL.has(r)||(this.hasUpdated||n||(e=void 0),this._$AL.set(r,e)),i===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,o]of n){let{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw r=!1,this._$EM(),n}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};de.elementStyles=[],de.shadowRootOptions={mode:"open"},de[pt("elementProperties")]=new Map,de[pt("finalized")]=new Map,Ss?.({ReactiveElement:de}),(Nt.reactiveElementVersions??=[]).push("2.1.2");var An=globalThis,qr=t=>t,Ut=An.trustedTypes,Hr=Ut?Ut.createPolicy("lit-html",{createHTML:t=>t}):void 0,Gr="$lit$",_e=`lit$${Math.random().toFixed(9).slice(2)}$`,Yr="?"+_e,Es=`<${Yr}>`,Le=document,ht=()=>Le.createComment(""),ft=t=>t===null||typeof t!="object"&&typeof t!="function",Fn=Array.isArray,Rs=t=>Fn(t)||typeof t?.[Symbol.iterator]=="function",En=`[ 	
\f\r]`,mt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Vr=/-->/g,zr=/>/g,Fe=RegExp(`>|${En}(?:([^\\s"'>=/]+)(${En}*=${En}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Kr=/'/g,Wr=/"/g,Xr=/^(?:script|style|textarea|title)$/i,Pn=t=>(r,...e)=>({_$litType$:t,strings:r,values:e}),l=Pn(1),H=Pn(2),el=Pn(3),Oe=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),jr=new WeakMap,Pe=Le.createTreeWalker(Le,129);function Jr(t,r){if(!Fn(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Hr!==void 0?Hr.createHTML(r):r}var Ts=(t,r)=>{let e=t.length-1,n=[],i,o=r===2?"<svg>":r===3?"<math>":"",s=mt;for(let a=0;a<e;a++){let c=t[a],d,u,p=-1,f=0;for(;f<c.length&&(s.lastIndex=f,u=s.exec(c),u!==null);)f=s.lastIndex,s===mt?u[1]==="!--"?s=Vr:u[1]!==void 0?s=zr:u[2]!==void 0?(Xr.test(u[2])&&(i=RegExp("</"+u[2],"g")),s=Fe):u[3]!==void 0&&(s=Fe):s===Fe?u[0]===">"?(s=i??mt,p=-1):u[1]===void 0?p=-2:(p=s.lastIndex-u[2].length,d=u[1],s=u[3]===void 0?Fe:u[3]==='"'?Wr:Kr):s===Wr||s===Kr?s=Fe:s===Vr||s===zr?s=mt:(s=Fe,i=void 0);let g=s===Fe&&t[a+1].startsWith("/>")?" ":"";o+=s===mt?c+Es:p>=0?(n.push(d),c.slice(0,p)+Gr+c.slice(p)+_e+g):c+_e+(p===-2?a:g)}return[Jr(t,o+(t[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),n]},gt=class t{constructor({strings:r,_$litType$:e},n){let i;this.parts=[];let o=0,s=0,a=r.length-1,c=this.parts,[d,u]=Ts(r,e);if(this.el=t.createElement(d,n),Pe.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=Pe.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(Gr)){let f=u[s++],g=i.getAttribute(p).split(_e),h=/([.?@])?(.*)/.exec(f);c.push({type:1,index:o,name:h[2],strings:g,ctor:h[1]==="."?Tn:h[1]==="?"?Mn:h[1]==="@"?Dn:je}),i.removeAttribute(p)}else p.startsWith(_e)&&(c.push({type:6,index:o}),i.removeAttribute(p));if(Xr.test(i.tagName)){let p=i.textContent.split(_e),f=p.length-1;if(f>0){i.textContent=Ut?Ut.emptyScript:"";for(let g=0;g<f;g++)i.append(p[g],ht()),Pe.nextNode(),c.push({type:2,index:++o});i.append(p[f],ht())}}}else if(i.nodeType===8)if(i.data===Yr)c.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(_e,p+1))!==-1;)c.push({type:7,index:o}),p+=_e.length-1}o++}}static createElement(r,e){let n=Le.createElement("template");return n.innerHTML=r,n}};function We(t,r,e=t,n){if(r===Oe)return r;let i=n!==void 0?e._$Co?.[n]:e._$Cl,o=ft(r)?void 0:r._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(t),i._$AT(t,e,n)),n!==void 0?(e._$Co??=[])[n]=i:e._$Cl=i),i!==void 0&&(r=We(t,i._$AS(t,r.values),i,n)),r}var Rn=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:n}=this._$AD,i=(r?.creationScope??Le).importNode(e,!0);Pe.currentNode=i;let o=Pe.nextNode(),s=0,a=0,c=n[0];for(;c!==void 0;){if(s===c.index){let d;c.type===2?d=new bt(o,o.nextSibling,this,r):c.type===1?d=new c.ctor(o,c.name,c.strings,this,r):c.type===6&&(d=new In(o,this,r)),this._$AV.push(d),c=n[++a]}s!==c?.index&&(o=Pe.nextNode(),s++)}return Pe.currentNode=Le,i}p(r){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(r,n,e),e+=n.strings.length-2):n._$AI(r[e])),e++}},bt=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,n,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=We(this,r,e),ft(r)?r===m||r==null||r===""?(this._$AH!==m&&this._$AR(),this._$AH=m):r!==this._$AH&&r!==Oe&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):Rs(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==m&&ft(this._$AH)?this._$AA.nextSibling.data=r:this.T(Le.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:n}=r,i=typeof n=="number"?this._$AC(r):(n.el===void 0&&(n.el=gt.createElement(Jr(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new Rn(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(r){let e=jr.get(r.strings);return e===void 0&&jr.set(r.strings,e=new gt(r)),e}k(r){Fn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let o of r)i===e.length?e.push(n=new t(this.O(ht()),this.O(ht()),this,this.options)):n=e[i],n._$AI(o),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let n=qr(r).nextSibling;qr(r).remove(),r=n}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},je=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,n,i,o){this.type=1,this._$AH=m,this._$AN=void 0,this.element=r,this.name=e,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=m}_$AI(r,e=this,n,i){let o=this.strings,s=!1;if(o===void 0)r=We(this,r,e,0),s=!ft(r)||r!==this._$AH&&r!==Oe,s&&(this._$AH=r);else{let a=r,c,d;for(r=o[0],c=0;c<o.length-1;c++)d=We(this,a[n+c],e,c),d===Oe&&(d=this._$AH[c]),s||=!ft(d)||d!==this._$AH[c],d===m?r=m:r!==m&&(r+=(d??"")+o[c+1]),this._$AH[c]=d}s&&!i&&this.j(r)}j(r){r===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},Tn=class extends je{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===m?void 0:r}},Mn=class extends je{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==m)}},Dn=class extends je{constructor(r,e,n,i,o){super(r,e,n,i,o),this.type=5}_$AI(r,e=this){if((r=We(this,r,e,0)??m)===Oe)return;let n=this._$AH,i=r===m&&n!==m||r.capture!==n.capture||r.once!==n.once||r.passive!==n.passive,o=r!==m&&(n===m||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},In=class{constructor(r,e,n){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(r){We(this,r)}};var Ms=An.litHtmlPolyfillSupport;Ms?.(gt,bt),(An.litHtmlVersions??=[]).push("3.3.3");var Zr=(t,r,e)=>{let n=e?.renderBefore??r,i=n._$litPart$;if(i===void 0){let o=e?.renderBefore??null;n._$litPart$=i=new bt(r.insertBefore(ht(),o),o,void 0,e??{})}return i._$AI(t),i};var Ln=globalThis,R=class extends de{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=Zr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Oe}};R._$litElement$=!0,R.finalized=!0,Ln.litElementHydrateSupport?.({LitElement:R});var Ds=Ln.litElementPolyfillSupport;Ds?.({LitElement:R});(Ln.litElementVersions??=[]).push("4.2.2");var ie="household_contracts";function On(t){let r=t?.code;return typeof r=="string"&&r!==""?r:"unknown_error"}var Is=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function qt(t,r){return{codes:Object.fromEntries(r.map(e=>[e,`${t}.${e}`])),other:`${t}.other`}}function B(t,r,e={}){let n=On(t),i=e.codes?.[n];return i?r(i):Is.includes(n)?r(`error.${n}`):r(e.other??"error.other",{message:As(t)})}function As(t){return t?.message??String(t)}function Ht(t){return t.callWS({type:`${ie}/overview`})}function Qr(t,r){return t.callWS({type:`${ie}/service`,service_id:r})}function vt(t){return t.language?{language:t.language}:{}}function ei(t,r,e){return t.callWS({type:`${ie}/validate`,service_id:r,data:e,...vt(t)})}function ti(t,r,e,n){return t.callWS({type:`${ie}/save`,service_id:r,data:e,revision:n,...vt(t)})}function ni(t,r){return t.callWS({type:`${ie}/costs`,year:r,...vt(t)})}function ri(t,r,e,n){return t.callWS({type:`${ie}/compare_offer`,service_id:r,offer:e,...n===null?{}:{consumption:n},...vt(t)})}function Vt(t,r,e,n){return t.callWS({type:`${ie}/compare_bill`,service_id:r,contract_id:e,bill:n,...vt(t)})}function ii(t,r){return t.connection.subscribeMessage(r,{type:`${ie}/subscribe`})}function D(t,r){customElements.get(t)||customElements.define(t,r)}var Fs="component.household_contracts.config_panel.";function oi(t){return(r,e)=>(t?t(Fs+r,e):"")||r}function si(t,r){return!!r&&t!==r}function Be(t,r,e){if(e===1){let n=r.lastIndexOf("."),i=`${r.slice(0,n)}_one${r.slice(n)}`,o=t(i,{count:e});if(o!==i)return o}return t(r,{count:e})}var Ge="2000-01-01",Ye="2099-12-31";var Bn=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],Ps=new Set(["electricity","electricity_feed_in","gas","heat","water"]),li=new Set(["internet","mobile"]),zt=["indefinite","fixed","none"],Kt=["days","weeks","months"],Wt=["full","restricted","energy_only","fixed_price"],ci=["energy_de","telecom_de","window","none"],di=["keep","switched","cancelled"],ui=["increase","decrease","terms"],ai=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Ls=["per_day","per_month","per_year"],pi=[1,2,3,6,12],Xe=["cancel_by","special_cancel_by","price_guarantee_end","term_end","bonus_check","bill_check","advance_check"];function V(t){return Ps.has(t)}function Ne(t){return t==="unit_price"?["per_unit"]:Ls}function ue(t){return V(t)?ai:ai.filter(r=>r!=="unit_price")}function Nn(t){return t?.locale?.language||t?.language||"en"}function v(t,r){if(!t)return"–";let e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:new Intl.DateTimeFormat(r,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function T(t,r,e,n=2){if(t==null||t==="")return"–";let i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return String(t);let o={minimumFractionDigits:Math.min(2,n),maximumFractionDigits:n};r&&(o.style="currency",o.currency=r);try{return new Intl.NumberFormat(e,o).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:n}).format(i)}}function Je(t){return new Intl.NumberFormat(t).formatToParts(1.5).find(r=>r.type==="decimal")?.value??"."}function jt(t,r,e){return T(t,r,e,0).replace(/[.,]00(?=\D*$)/,"")}function me(t,r){return[t,r].filter(Boolean).join(" ")||"–"}function z(t,r){if(t==null||t==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!e)return t;let n=new Intl.NumberFormat(r).formatToParts(1234.5),i=n.find(a=>a.type==="group")?.value??",",o=n.find(a=>a.type==="decimal")?.value??".",s=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${s}${e[3]?o+e[3]:""}`}function yt(t,r="short"){let e=new Intl.DateTimeFormat(t,{month:r,timeZone:"UTC"});return Array.from({length:12},(n,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function we(t,r){return t===null?"":new Intl.NumberFormat(r,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(t/100)}function N(t,r,e){if(t===null)return"–";let n=T(Math.abs(t),r,e);return Math.abs(t)<.005?n:`${t>0?"+":"−"}${n}`}function Z(t,r,e){if(t===null)return"–";let n=Math.abs(t)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:n}).format(t);return r?`${i} ${r}`:i}function hi(t,r){if(!r.dirty||!t||r.target&&r.target!=="_self")return!1;let e;try{e=new URL(t,r.origin)}catch{return!1}return e.origin!==r.origin?!1:mi(e.pathname)!==mi(r.currentPath)}function fi(t,r,e){return t&&r!==null&&r!==e}function mi(t){return t.length>1&&t.endsWith("/")?t.slice(0,-1):t}var Gt=`(max-width: ${599.98}px)`;function gi(){return typeof matchMedia=="function"&&matchMedia(Gt).matches}var oe=class{constructor(r){this.narrow=gi();this.query=null;this.onChange=()=>{let r=gi();r!==this.narrow&&(this.narrow=r,this.host.requestUpdate())};this.host=r,r.addController(this)}hostConnected(){typeof matchMedia=="function"&&(this.query=matchMedia(Gt),this.query.addEventListener("change",this.onChange),window.addEventListener("resize",this.onChange),this.onChange())}hostDisconnected(){this.query?.removeEventListener("change",this.onChange),window.removeEventListener("resize",this.onChange),this.query=null}};var I=w`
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
  @media ${Bt(Gt)} {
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
`;function M(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function b(t){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):null}function K(t){return b(t)??0}function _(t){return typeof t=="string"&&t!==""?t:null}function bi(t){let r=_(t);return r&&r.startsWith("/")&&!r.startsWith("//")&&!r.startsWith("/\\")?r:null}function Yt(t,r=4){if(!(t>0))return 1;let e=t/r,n=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(o=>o*n>=e)??10)*n}function Xt(t){let r="",e=!1;for(let n of t){if(!n){e=!1;continue}r+=`${e?"L":"M"}${n.x} ${n.y}`,e=!0}return r}var vi=["energy_water","telecommunication","insurance","other"],Kn="electricity_feed_in",Wn={contract:0,price:0,meter:0};function jn(t){return V(t)?"energy_water":li.has(t)?"telecommunication":t==="insurance"?"insurance":"other"}function j(t,r,e=1){return t===null&&r===null?null:(t??0)+e*(r??0)}function Bs(t){return{contract:K(t.days_without_contract),price:K(t.days_without_price),meter:K(t.days_without_meter)}}function yi(t){return t.reduce((r,e)=>({contract:r.contract+e.contract,price:r.price+e.price,meter:r.meter+e.meter}),Wn)}function $i(t){return t.contract+t.price+t.meter>0}function _t(t,r,e=Wn){if(!t)return null;let n=b(t.fixed),i=b(t.consumption_costs),o=b(t.bonuses),s=b(t.total)??j(n,i),a=b(t.total_after_bonuses)??(s===null?null:s+(r?1:-1)*(o??0));return{fixed:n,consumptionCosts:i,bonuses:o,total:s,totalAfterBonuses:a,consumption:b(t.consumption),complete:typeof t.complete=="boolean"?t.complete:!$i(e),missing:e}}function xi(t,r,e,n,i){let o=b(e)??j(t.total,b(r?.total)),s=o===null||t.total===null?0:o-t.total;return{fixed:j(t.fixed,b(r?.fixed)),consumptionCosts:j(t.consumptionCosts,b(r?.consumption_costs)),bonuses:t.bonuses,total:o,totalAfterBonuses:b(n)??j(t.totalAfterBonuses,s),consumption:j(t.consumption,b(r?.consumption)),complete:i,missing:t.missing}}var wt={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Wn};function xt(t,r=[]){if(t.every(n=>n===null))return null;let e=wt;return t.forEach((n,i)=>{let o=n??{...wt,complete:!1},s=r[i]??1;e={fixed:j(e.fixed,o.fixed,s),consumptionCosts:j(e.consumptionCosts,o.consumptionCosts,s),bonuses:j(e.bonuses,o.bonuses),total:j(e.total,o.total,s),totalAfterBonuses:j(e.totalAfterBonuses,o.totalAfterBonuses,s),consumption:j(e.consumption,o.consumption,s),complete:e.complete&&o.complete,missing:yi([e.missing,o.missing])}}),e}function Un(t,r=[]){return{expectedBonuses:t.reduce((e,n)=>e+n.expectedBonuses,0),year:xt(t.map(e=>e.year),r)??wt,soFar:xt(t.map(e=>e.soFar),r),previous:xt(t.map(e=>e.previous),r),previousSoFar:xt(t.map(e=>e.previousSoFar),r)}}function Jt(t){return typeof t=="number"?t:Number(String(t).slice(5,7))}function Gn(t,r){let e=t.kind==="mixed"||t.kind==="projected"?t.kind:"actual",n=Bs(t),i={..._t(t,r,n)??wt,complete:!$i(n)},o=typeof t.complete=="boolean"?t.complete:i.complete,s=t.projected??null;return{month:Jt(t.month),kind:e,actual:i,figures:xi(i,s,t.expected_total,t.expected_total_after_bonuses,o),consumption:j(i.consumption,b(s?.consumption)),projection:s?.projection??null,previous:_t(t.previous,r)}}function Ns(t,r){let e=t.income??t.category===Kn,n=(t.months??[]).map(u=>Gn(u,e)).sort((u,p)=>u.month-p.month),i=yi(n.map(u=>u.actual.missing)),o=t.total??null,s=_t(o,e,i)??xt(n.map(u=>u.actual))??wt,a=r?xi(s,o?.projected,o?.expected_total,o?.expected_total_after_bonuses,s.complete):s,c=r?{...s,complete:n.every(u=>u.kind==="projected"||u.actual.complete)}:null,d=(t.bonuses_expected??[]).reduce((u,p)=>u+K(p.amount),0);return{id:t.service_id,name:t.name,category:t.category,group:e?"income":t.group??jn(t.category),unit:t.unit??null,meter:t.meter??n.some(u=>u.consumption!==null),income:e,year:a,expectedBonuses:r?b(o?.bonuses_expected)??d:0,soFar:c,previous:_t(o?.previous,e),previousSoFar:r?_t(o?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:b(t.average_unit_price),incompleteMonths:b(t.incomplete_months)??b(o?.incomplete_months)??n.filter(u=>!u.figures.complete).length,months:n}}function _i(t){let r=!!t.current,e=(t.services??[]).map(f=>Ns(f,r)),n=(f,g)=>f.name.localeCompare(g.name),i=(f,g)=>({key:f,rows:g.sort(n),...Un(g)}),o=f=>{let g=vi.indexOf(f);return g<0?vi.length:g},s=new Map;for(let f of e.filter(g=>!g.income))s.set(f.group,[...s.get(f.group)??[],f]);let a=[...s.entries()].sort(([f],[g])=>o(f)-o(g)).map(([f,g])=>i(f,g)),c=e.filter(f=>f.income),d=c.length?i("income",c):null,u=Un(a),p=d?Un([u,d],[1,-1]):u;return{year:t.year,today:t.today,currency:t.currency??void 0,current:r,firstYear:Math.min(b(t.first_year)??t.year,t.year),blocks:a,income:d,costs:u,net:p,services:e,errors:t.errors??[]}}function Q(t,r){return t?r==="after"?t.totalAfterBonuses:t.total:null}function he(t,r,e){let n=Q(t,e),i=Q(r,e);if(n===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let o=n-i;return{previous:i,delta:o,percent:Math.abs(i)<.005?null:o/Math.abs(i)*100,complete:!!(t?.complete&&r?.complete)}}function wi(t,r){let e=[];for(let n=r;n>=Math.min(t,r);n-=1)e.push(n);return e}function L(t,r,e=0,n=!1){if(!r||r.complete)return"";let i=[];return n&&i.push(t("costs.missing.projection")),r.missing.contract&&i.push(Be(t,"costs.missing.contract",r.missing.contract)),r.missing.price&&i.push(Be(t,"costs.missing.price",r.missing.price)),r.missing.meter&&i.push(Be(t,"costs.missing.meter",r.missing.meter)),!i.length&&e&&i.push(Be(t,"costs.missing.months",e)),i.length||i.push(t("costs.missing.other")),`${t("costs.incomplete")}: ${i.join(", ")}`}function ki(t,r){let e=r?t.services.filter(i=>i.id===r):t.services,n=[];for(let i=1;i<=12;i+=1){let o=0,s=0,a=0,c=null,d=null,u="actual",p=!0;for(let f of e){let g=f.months.find($=>$.month===i);if(!g)continue;(g.kind==="projected"||g.kind==="mixed"&&u==="actual")&&(u=g.kind),p&&=g.figures.complete,f.income?a+=g.figures.total??0:(o+=g.figures.fixed??0,s+=g.figures.consumptionCosts??0);let h=g.previous?.total;h!=null&&(f.income?d=(d??0)+h:c=(c??0)+h)}e.every(f=>f.income)&&d!==null&&(c=-d),n.push({month:i,fixed:o,consumption:s,income:a,previous:c,kind:u,complete:p})}return n}function Ci(t,r=720,e=260){let n=64,i=12,o=24,s=r-n-8,a=e-i-o,c=Math.max(0,...t.map(S=>Math.max(S.fixed+S.consumption,S.previous??0))),d=Math.min(0,...t.map(S=>Math.min(-S.income,S.previous??0))),u=Yt(c-d||1),p=Math.max(u,Math.ceil(c/u-1e-9)*u),f=d<0?Math.max(Math.floor(d/u+1e-9)*u,d-u/4):0,g=a/(p-f),h=S=>i+(p-S)*g,$=[];for(let S=Math.ceil(f/u-1e-9)*u;S<=p+u/2;S+=u)$.push({value:W(S)||0,y:W(h(S))});let x=s/12,C=Math.max(4,x*.6),Y=t.map((S,q)=>{let y=W(n+q*x+(x-C)/2),E=h(Math.max(0,S.fixed)),k=h(Math.max(0,S.fixed)+Math.max(0,S.consumption));return{month:S.month,x:y,width:W(C),fixed:{y:W(E),height:W(h(0)-E)},consumption:{y:W(k),height:W(E-k)},income:{y:W(h(0)),height:W(h(-Math.max(0,S.income))-h(0))},hatched:S.kind!=="actual",mixed:S.kind==="mixed"}}),re=t.map((S,q)=>S.previous===null?null:{x:W(n+q*x+x/2),y:W(h(S.previous))});return{width:r,height:e,left:n,top:i,plotWidth:s,plotHeight:a,zero:W(h(0)),ticks:$,bars:Y,line:re}}function W(t){return Math.round(t*100)/100}var Si=w`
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
`;function Yn(t,r,e,n,i){return r.height<=0?m:H`<rect class=${n} x=${t} y=${r.y} width=${e} height=${r.height} mask=${i?"url(#hc-hatch)":m}></rect>`}function Zt(t,r=!1){return l`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${t} x="0" y="0" width="18" height="12" mask=${r?"url(#hc-hatch)":m}></rect>
  </svg>`}function Us(){return H`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function Ei(t){let{months:r,t:e,locale:n,currency:i}=t,o=Ci(r),s=yt(n),a=yt(n,"long"),c=h=>T(h,i,n),d=h=>jt(h,i,n),u=r.some(h=>h.previous!==null),p=r.some(h=>h.kind!=="actual"),f=o.left+o.plotWidth,g=o.plotWidth/12;return l`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:t.title})}</figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      <defs>${Us()}</defs>
      ${o.ticks.map(h=>H`<line class=${h.value===0?"axis":"grid"} x1=${o.left} x2=${f} y1=${h.y} y2=${h.y}></line>
          <text x=${o.left-6} y=${h.y+4} text-anchor="end">${d(h.value)}</text>`)}
      ${o.bars.map((h,$)=>H`<g>
          ${Yn(h.x,h.fixed,h.width,"fixed",h.hatched)}
          ${Yn(h.x,h.consumption,h.width,"consumption",h.hatched)}
          ${Yn(h.x,h.income,h.width,"income",h.hatched)}
          ${r[$].complete?m:H`<circle class="incomplete" cx=${h.x+h.width/2} cy=${Math.min(h.consumption.y,h.fixed.y,o.zero)-6} r="3"></circle>`}
          <text x=${o.left+$*g+g/2} y=${o.height-6} text-anchor="middle">${s[$]}</text>
        </g>`)}
      ${u?H`<path class="previous" d=${Xt(o.line)}></path>
          ${o.line.map(h=>h?H`<circle class="previous-dot" cx=${h.x} cy=${h.y} r="2.5"></circle>`:m)}`:m}
    </svg>
    <ul class="legend">
      <li>${Zt("fixed")}${e("costs.column.fixed")}</li>
      <li>${Zt("consumption")}${e("costs.column.consumption_costs")}</li>
      ${t.hasIncome?l`<li>${Zt("income")}${e("costs.income")}</li>`:m}
      ${p?l`<li>${Zt("consumption",!0)}${e("costs.chart.projected")}</li>`:m}
      ${u?l`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${e("costs.column.previous")}
          </li>`:m}
      ${r.some(h=>!h.complete)?l`<li>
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
        ${r.map((h,$)=>l`<tr>
            <th scope="row">${a[$]}</th>
            <td>${c(h.fixed)}</td>
            <td>${c(h.consumption)}</td>
            ${t.hasIncome?l`<td>${c(h.income)}</td>`:m}
            <td>${c(h.previous)}</td>
            <td>${[e(`costs.kind.${h.kind}`),h.complete?"":e("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`)}
      </tbody>
    </table>
    </div>
  </figure>`}var Ri=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function Ti(t){return`household-costs-${t}.csv`}function Mi(t,r){let e=Je(r),n=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return qs(a).replace(".",e);let c=String(a),d=/^[=+\-@\t\r]/.test(c)?`'${c}`:c;return/[",;\r\n]/.test(d)?`"${d.replace(/"/g,'""')}"`:d},o=[Ri.join(n)],s=[...t.services??[]].sort((a,c)=>a.name.localeCompare(c.name));for(let a of s){let c=a.income??a.category===Kn,d=[...a.months??[]].sort((u,p)=>Jt(u.month)-Jt(p.month));for(let u of d){let p=Gn(u,c),f=u.projected??null,g=String(p.month).padStart(2,"0"),h={year:t.year,month:`${t.year}-${g}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??jn(a.category),kind:p.kind,complete:p.figures.complete?"yes":"no",days:b(u.days),days_without_contract:b(u.days_without_contract),days_without_price:b(u.days_without_price),days_without_meter:b(u.days_without_meter),fixed:p.actual.fixed,consumption_costs:p.actual.consumptionCosts,consumption:p.actual.consumption,unit:a.unit??null,bonuses:p.actual.bonuses,total:p.actual.total,total_after_bonuses:p.actual.totalAfterBonuses,projected_fixed:b(f?.fixed),projected_consumption_costs:b(f?.consumption_costs),projected_consumption:b(f?.consumption),projection:f?.projection??null,expected_total:p.kind==="actual"?null:p.figures.total,expected_total_after_bonuses:p.kind==="actual"?null:p.figures.totalAfterBonuses,previous_total:p.previous?.total??null,previous_total_after_bonuses:p.previous?.totalAfterBonuses??null,currency:t.currency??null};o.push(Ri.map($=>i(h[$])).join(n))}}return`${o.join(`\r
`)}\r
`}function qs(t){let r=t.toFixed(6).replace(/\.?0+$/,"");return r==="-0"?"0":r}var Hs=/^(\d{4})-(\d{2})-(\d{2})$/;function Qe(t){if(typeof t!="string")return!1;let r=Hs.exec(t);return r?new Date(Date.UTC(+r[1],+r[2]-1,+r[3])).toISOString().slice(0,10)===t:!1}function Xn(t){let[r,e,n]=t.split("-").map(Number);return new Date(Date.UTC(r,e-1,n))}function Di(t){return t.toISOString().slice(0,10)}function O(t,r){let e=Xn(t);return e.setUTCDate(e.getUTCDate()+r),Di(e)}function Ue(t,r){let[e,n,i]=t.split("-").map(Number),o=e*12+(n-1)+r,s=Math.floor(o/12),a=o-s*12,c=new Date(Date.UTC(s,a+1,0)).getUTCDate();return Di(new Date(Date.UTC(s,a,Math.min(i,c))))}function Qt(t,r){return Math.round((Xn(r).getTime()-Xn(t).getTime())/864e5)}function ke(t=new Date){let r=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${r}-${e}-${n}`}function Jn(...t){let r=null;for(let e of t)e&&(r===null||e>r)&&(r=e);return r}function Ii(...t){let r=null;for(let e of t)e&&(r===null||e<r)&&(r=e);return r}var en=w`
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
`;var se=w`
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
`;var Ce=w`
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
`;var Ai=["fixed","consumption_costs","bonuses","total"],Vs=new Set(["unreadable","meter_unreadable","calculation_failed"]);function Zn(t,r,e){return t?r==="fixed"?t.fixed:r==="consumption_costs"?t.consumptionCosts:r==="bonuses"?t.bonuses:Q(t,e):null}var Qn=class extends R{constructor(){super();this.request=0;this.viewport=new oe(this);this.t=e=>e,this.locale="en",this.currentYear=Number(ke().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[I,Ce,se,en,Si,w`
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
    `]}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let n=++this.request;this.loading=!0;try{let i=await ni(this.hass,e);if(n!==this.request)return;this.result=i,this.view=_i(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(o=>o.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(n!==this.request)return;this.error=i??new Error("unknown")}finally{n===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([Mi(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),n=URL.createObjectURL(e),i=document.createElement("a");i.href=n,i.download=Ti(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),0)}money(e){return T(e,this.view?.currency??this.hass?.config?.currency,this.locale)}mark(e){return e?l`<span class="mark" title=${e} aria-label=${e} role="img">!</span>`:m}render(){let e=this.t,n=this.view,i=wi(n?.firstYear??this.year,Math.max(this.currentYear,this.year));return l`<div class="page">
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
      ${this.loading?l`<p class="muted flush" role="status">${e("common.loading")}</p>`:m}
      ${this.error?l`<div class="card error-text" role="alert">${B(this.error,e)}</div>`:m}
      ${n&&!this.error?this.renderYear(n):m}
    </div>`}renderYear(e){let n=this.t;if(!e.services.length&&!e.errors.length)return l`<p>${n("costs.no_services")}</p>`;let i=e.services.find(o=>o.id===this.selected)??null;return l`
      ${e.errors.length?l`<div class="card" role="alert">
            <p class="error-heading">${n("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(o=>{let s=Vs.has(o.code)?o.code:"other";return l`<li>${n(`costs.error.${s}`,{name:o.name})}</li>`})}
            </ul>
          </div>`:m}
      ${e.current?l`<p class="muted flush">
            ${n("costs.current_note",{date:v(e.today,this.locale)})}
          </p>`:m}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${n("costs.table_title",{year:e.year})}</h2>
        ${this.viewport.narrow?this.renderCards(e):l`<div class="scroll">${this.renderTable(e)}</div>`}
      </section>
      ${i?this.renderMonths(e,i):m}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${i?n("costs.chart.service",{name:i.name}):n("costs.chart.household")}</h2>
          ${i?l`<button class="small" @click=${()=>this.selected=null}>${n("costs.chart.show_household")}</button>`:m}
        </div>
        ${Ei({months:ki(e,i?.id??null),t:n,locale:this.locale,currency:e.currency,title:i?.name??n("costs.household"),hasIncome:i?i.income:!!e.income})}
      </section>
    `}renderTable(e){let n=this.t,i=e.current;return l`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${n("costs.column.service")}</th>
          ${Ai.map(o=>l`<th class="num" scope="col">
              ${n(`costs.column.${o}`)}
              ${o==="total"&&i?l`<span class="sub">${n("costs.so_far")} / ${n("costs.expected_year_end")}</span>`:m}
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
    </table>`}renderBlock(e,n,i,o,s=!1){return l`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${i}</th>
      </tr>
      ${n.rows.map(a=>this.renderServiceRow(e,a))}
      ${n.rows.length>1?this.renderTotalRow(e,o,n,"subtotal",s):m}
    </tbody>`}renderServiceRow(e,n){let i=this.t,o=this.selected===n.id,s=e.current?n.soFar?.consumption??null:n.consumption,a=n.averageUnitPrice;return l`<tr class=${o?"selected":""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(n)}>
          ${n.name}
        </button>
        ${n.meter&&s!==null?l`<span class="sub">
              ${Z(s,n.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?l` · ${i("costs.average_price",{price:T(a,e.currency,this.locale,4),unit:n.unit??""})}`:m}
            </span>`:m}
        ${n.incompleteMonths?l`<span class="sub">${Be(i,"costs.months.incomplete",n.incompleteMonths)}</span>`:m}
      </th>
      ${this.renderFigures(e,n,n.incompleteMonths,n.income)}
    </tr>`}renderTotalRow(e,n,i,o,s=!1){return l`<tr class=${o}>
      <th class="name" scope="row">${n}</th>
      ${this.renderFigures(e,i,0,s)}
    </tr>`}renderFigures(e,n,i,o){let s=this.t,a=this.basis,c=Ai.map(p=>{let f=p==="total"?this.mark(L(s,e.current?n.soFar:n.year,i)):m;if(!e.current)return l`<td class="num">${this.money(Zn(n.year,p,a))}${f}</td>`;let g=p==="total"?this.mark(L(s,n.year,i)):m,h=p==="bonuses"?n.expectedBonuses||null:Zn(n.year,p,a),$=h===null?p==="bonuses"?m:l`<span class="line sub expected">–</span>`:l`<span class="line sub expected"
              >${s(p==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(h)})}${g}</span
            >`;return l`<td class="num">
        <span class="line">${this.money(Zn(n.soFar,p,a))}${f}</span>
        ${$}
      </td>`});if(!e.current){let p=he(n.year,n.previous,a);return l`${c}
        <td class="num">${this.money(p.previous)}${this.mark(L(s,n.previous))}</td>
        <td class="num">${this.renderDelta(p,o)}</td>`}let d=he(n.soFar,n.previousSoFar,a),u=he(n.year,n.previous,a);return l`${c}
      <td class="num">
        <span class="line">${this.money(d.previous)}${this.mark(L(s,n.previousSoFar))}</span>
        <span class="line sub">${s("costs.whole_year",{amount:this.money(u.previous)})}${this.mark(L(s,n.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(d,o)}</span>
        <span class="line sub expected">${this.renderDelta(u,o)}</span>
      </td>`}renderDelta(e,n=!1,i=!0){let o=this.t;if(e.delta===null)return l`–`;let s=n?-e.delta:e.delta,a=s>.005?"up":s<-.005?"down":"",c=we(e.percent,this.locale);return l`<span class=${a}>${N(e.delta,this.view?.currency,this.locale)}${c?` (${c})`:""}</span>${e.complete||!i?m:this.mark(o("costs.comparison_incomplete"))}`}renderCards(e){let n=this.t,i=(o,s,a,c=!1)=>l`
      <li><h3>${s}</h3></li>
      ${o.rows.map(d=>this.renderServiceCard(e,d))}
      ${o.rows.length>1?this.renderTotalCard(e,a,o,c):m}`;return l`<ul class="cost-cards">
      ${e.blocks.map(o=>i(o,n(`costs.group.${o.key}`),n("costs.subtotal",{name:n(`costs.group.${o.key}`)})))}
      ${e.income?i(e.income,n("costs.income"),n("costs.income_total"),!0):m}
      ${e.income?this.renderTotalCard(e,n("costs.household_costs"),e.costs,!1,"total"):m}
      ${e.income?this.renderTotalCard(e,n("costs.income"),e.income,!0,"total"):m}
      ${this.renderTotalCard(e,e.income?n("costs.household_net"):n("costs.household_total"),e.net,!1,"total")}
    </ul>`}renderServiceCard(e,n){let i=this.t,o=this.selected===n.id,s=e.current?n.soFar?.consumption??null:n.consumption,a=n.averageUnitPrice,c=n.meter&&s!==null?`${Z(s,n.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}${a!==null?` · ${i("costs.average_price",{price:T(a,e.currency,this.locale,4),unit:n.unit??""})}`:""}`:"";return l`<li class="cost-card ${o?"selected":""}">
      <button type="button" class="card-main" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(n)}>
        <span class="card-primary">${n.name}</span>
        ${c?l`<span class="card-secondary">${c}</span>`:m}
      </button>
      ${this.renderCardFigures(e,n,n.incompleteMonths,n.income)}
    </li>`}renderTotalCard(e,n,i,o,s=""){return l`<li class="cost-card ${s}">
      <span class="card-primary">${n}</span>
      ${this.renderCardFigures(e,i,0,o)}
    </li>`}renderCardFigures(e,n,i,o){let s=this.t,a=this.basis,c=new Set,d=h=>h&&c.add(h),u=(h,$)=>l`<dt>${h}</dt><dd>${$}</dd>`,p=`${s("costs.column.previous")} (${e.year-1})`,f;if(e.current){let h=he(n.soFar,n.previousSoFar,a),$=he(n.year,n.previous,a);d(L(s,n.soFar,i)),d(L(s,n.year,i)),d(L(s,n.previousSoFar)),d(L(s,n.previous)),(!h.complete&&h.delta!==null||!$.complete&&$.delta!==null)&&d(s("costs.comparison_incomplete"));let x=Q(n.year,a);f=l`${u(`${s("costs.column.total")} ${s("costs.so_far")}`,this.money(Q(n.soFar,a)))}
        ${u(s("costs.expected_year_end"),l`<span class="expected">${x===null?"–":this.money(x)}</span>`)}
        ${u(p,l`${this.money(h.previous)}<span class="sub">${s("costs.whole_year",{amount:this.money($.previous)})}</span>`)}
        ${u(s("costs.column.difference"),l`${this.renderDelta(h,o,!1)}<span class="sub expected">${this.renderDelta($,o,!1)}</span>`)}`}else{let h=he(n.year,n.previous,a);d(L(s,n.year,i)),d(L(s,n.previous)),!h.complete&&h.delta!==null&&d(s("costs.comparison_incomplete")),f=l`${u(s("costs.column.total"),this.money(Q(n.year,a)))}
        ${u(p,this.money(h.previous))}
        ${u(s("costs.column.difference"),this.renderDelta(h,o,!1))}`}let g=e.current?n.expectedBonuses:0;return l`<dl class="figures">${f}
        ${g?u(s("costs.column.bonuses"),s("costs.expected_bonuses",{amount:this.money(g)})):m}</dl>
      ${c.size?l`<ul class="notes">${[...c].map(h=>l`<li>${h}</li>`)}</ul>`:m}`}renderMonthCard(e,n,i){let o=this.t,s=this.basis,a=n.figures,c=n.kind!=="actual",d=n.kind==="projected"&&(n.projection==="unavailable"||n.projection===null)&&!a.complete,u=he(a,n.previous,s),p=[L(o,a,0,d),L(o,n.previous),!u.complete&&u.delta!==null?o("costs.comparison_incomplete"):""].filter(Boolean),f=[`${o("costs.column.fixed")} ${this.money(a.fixed)}`,`${o("costs.column.consumption_costs")} ${this.money(a.consumptionCosts)}`,...e.meter?[`${o("costs.column.consumption")} ${Z(n.consumption,e.unit,this.locale)}`]:[],...a.bonuses?[`${o("costs.column.bonuses")} ${this.money(a.bonuses)}`]:[]];return l`<li class="cost-card">
      <span class="card-primary ${c?"expected":""}">${i}${c?` (${o(`costs.kind.${n.kind}`)})`:""} · ${this.money(Q(a,s))}</span>
      <span class="card-secondary">${f.join(" · ")}</span>
      <dl class="figures">
        <dt>${o("costs.column.previous")}</dt><dd>${this.money(Q(n.previous,s))}</dd>
        <dt>${o("costs.column.difference")}</dt><dd>${this.renderDelta(u,e.income,!1)}</dd>
      </dl>
      ${p.length?l`<ul class="notes">${p.map(g=>l`<li>${g}</li>`)}</ul>`:m}
    </li>`}renderMonths(e,n){let i=this.t,o=yt(this.locale,"long");return l`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${i("costs.months_title",{name:n.name,year:e.year})}</h2>
        <button class="small" @click=${()=>this.selected=null}>${i("costs.close_months")}</button>
      </div>
      ${this.viewport.narrow?l`<ul class="cost-cards">${n.months.map(s=>this.renderMonthCard(n,s,o[s.month-1]))}</ul>`:l`<div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="name" scope="col">${i("costs.column.month")}</th>
              <th class="num" scope="col">${i("costs.column.fixed")}</th>
              <th class="num" scope="col">${i("costs.column.consumption_costs")}</th>
              ${n.meter?l`<th class="num" scope="col">${i("costs.column.consumption")}</th>`:m}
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
    </section>`}renderMonth(e,n,i){let o=this.t,s=this.basis,a=n.figures,c=n.kind!=="actual",d=c?"num expected":"num",u=n.kind==="projected"&&(n.projection==="unavailable"||n.projection===null)&&!a.complete;return l`<tr>
      <th class="name" scope="row">
        ${i}
        ${c?l`<span class="sub expected">${o(`costs.kind.${n.kind}`)}</span>`:m}
      </th>
      <td class=${d}>${this.money(a.fixed)}</td>
      <td class=${d}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?l`<td class=${d}>${Z(n.consumption,e.unit,this.locale)}</td>`:m}
      <td class=${d}>${this.money(a.bonuses)}</td>
      <td class=${d}>${this.money(Q(a,s))}${this.mark(L(o,a,0,u))}</td>
      <td class="num">${this.money(Q(n.previous,s))}${this.mark(L(o,n.previous))}</td>
      <td class="num">${this.renderDelta(he(a,n.previous,s),e.income)}</td>
    </tr>`}};D("household-contracts-costs",Qn);var Fi="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Pi="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",Li="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",Oi="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",Bi="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",fe="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";function F(t){return l`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${t}></path></svg>`}var zs=560,Ks=860,er=class extends R{constructor(){super();this.viewport=new oe(this);this.heading="",this.open=!1,this.wide=!1,this.t=e=>e}static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0},t:{attribute:!1}}}static{this.styles=[I,w`
      dialog {
        background: var(--ha-dialog-surface-background, var(--card-background-color));
        color: var(--primary-text-color);
        border: 0;
        border-radius: var(--ha-dialog-border-radius, 24px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 0;
        width: min(${zs}px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100vh - 32px);
        max-height: calc(100dvh - 32px);
        overflow: hidden;
      }
      :host([wide]) dialog {
        width: min(${Ks}px, calc(100vw - 32px));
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
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${F(Li)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>
    </dialog>`}updated(e){if(!e.has("open"))return;let n=this.renderRoot.querySelector("dialog");n&&(this.open&&!n.open&&n.showModal(),!this.open&&n.open&&n.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(e){e.preventDefault(),this.cancel()}cancel(){this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};D("household-contracts-dialog",er);function qe(t){return l`<household-contracts-dialog open .heading=${t.heading} .t=${t.t??(r=>r)} @hc-dialog-cancel=${t.onCancel}>
    ${t.body}
    <button slot="footer" type="button" @click=${t.onCancel}>${t.cancel}</button>
    <button slot="footer" type="button" class=${t.danger?"primary danger":"primary"} @click=${t.onConfirm}>${t.confirm}</button>
  </household-contracts-dialog>`}function et(t,r,e){return qe({heading:t("discard_form.title"),body:l`<p class="flush">${t("discard_form.question")}</p>`,cancel:t("action.keep_editing"),confirm:t("discard_form.confirm"),danger:!0,t,onCancel:r,onConfirm:e})}function tn(t){let r=M(t),e=r?b(r.balance):null;if(!r||e===null)return null;let n=r.warning==="shortfall"||r.warning==="surplus"?r.warning:null;return{balance:e,low:b(r.balance_low),high:b(r.balance_high),advances:b(r.advances),threshold:b(r.warning_threshold),drift:b(r.consumption_drift),warning:n,projection:_(r.projection),assumedPrices:r.assumed_prices===!0,periodStart:_(r.period_start),periodEnd:_(r.period_end)}}var Ni="/config/integrations/integration/household_contracts",tr=class extends R{constructor(){super();this.loading=!1;this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={hass:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[I,se,w`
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
    `]}connectedCallback(){super.connectedCallback(),this.hass&&!this.result&&this.load()}willUpdate(){this.hass&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Ht(this.hass),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}render(){let e=this.t;if(this.error)return l`<div class="page"><div class="card error-text" role="alert">${B(this.error,e)}</div></div>`;if(!this.result)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let n=this.result.services??[],i=js(n);return l`<div class="page">
      <div class="head">
        <p class="muted flush">${e("overview.intro")}</p>
        <a class="button" href=${Ws(this.result.entry_id)}>${e("overview.add_service")}</a>
      </div>
      ${n.length===0?l`<p>${e("overview.no_services")}</p>`:m}
      ${i.map(([o,s])=>l`<section aria-labelledby="cat-${o}">
          <h2 id="cat-${o}">${e(`category.${o}`)}</h2>
          <div class="grid">${s.map(a=>this.renderCard(a))}</div>
        </section>`)}
    </div>`}renderCard(e){let n=this.t,i=this.locale,o=this.result?.currency??this.hass?.config?.currency,s=e.contract,a=e.next_deadline,c=e.gaps?.length??0,d=(e.issues??[]).filter(g=>g!=="period_gap"&&g!=="contract_gap").length,u=e.price,p=u?.unit??null,f=tn(e.balance);return l`<a class="card" href="${this.basePath}/${encodeURIComponent(e.service_id)}" @click=${g=>this.open(g,e)}>
      <div class="name">
        <h3>${e.name}</h3>
        ${e.meter?l`<span class="badge">${n("overview.meter")}</span>`:m}
      </div>
      <div class="badges">
        ${e.readable===!1?l`<span class="badge error">${n("overview.unreadable")}</span>`:s?m:l`<span class="badge warning">${n("overview.no_contract")}</span>`}
        ${c>0?l`<span class="badge error">${n("overview.gaps",{count:c})}</span>`:m}
        ${d>0?l`<span class="badge error">${n("overview.issues",{count:d})}</span>`:m}
        ${e.open_deadlines?l`<span class="badge">${n("overview.open_deadlines",{count:e.open_deadlines})}</span>`:m}
      </div>
      <dl>
        ${s?l`<dt>${n("overview.contract")}</dt>
              <dd>${me(s.supplier,s.tariff)}</dd>
              <dt>${n("overview.runs")}</dt>
              <dd>${v(s.start,i)} – ${s.end?v(s.end,i):n("contract.open_ended")}</dd>
              ${s.next_possible_end?l`<dt>${n("overview.next_possible_end")}</dt><dd>${v(s.next_possible_end,i)}</dd>`:m}
              ${s.guarantee_until?l`<dt>${n("contract.guarantee")}</dt><dd>${n("common.until_date",{date:v(s.guarantee_until,i)})}</dd>`:m}`:m}
        ${a?l`<dt>${n("overview.next_deadline")}</dt>
              <dd>${v(a.date,i)}, ${n(`deadline_kind.${a.kind}`)}
                ${a.overdue?l`<span class="badge error">${n("deadline.overdue")}</span>`:m}</dd>`:m}
        ${typeof u?.gross_per_unit=="number"?l`<dt>${n("overview.price_unit")}</dt><dd>${T(u.gross_per_unit,o,i,4)}${p?` / ${p}`:""}</dd>`:m}
        ${typeof u?.fixed_per_year=="number"?l`<dt>${n("overview.price_year")}</dt><dd>${T(u.fixed_per_year,o,i)}</dd>`:m}
        ${f?l`<dt>${n("overview.balance")}</dt>
              <dd>
                ${T(f.balance,o,i)}
                ${f.low!==null&&f.high!==null?l`<br /><span class="muted">${n("billing.balance.between",{low:T(f.low,o,i),high:T(f.high,o,i)})}</span>`:m}
                ${f.warning?l`<br /><span class="badge warning">${n(`billing.warning.${f.warning}`)}</span>`:m}
              </dd>`:m}
      </dl>
    </a>`}open(e,n){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(n.service_id)}`},bubbles:!0,composed:!0})))}};function Ws(t){return t?`${Ni}#config_entry=${encodeURIComponent(t)}`:Ni}function js(t){let r=new Map;for(let n of t){let i=r.get(n.category)??[];i.push(n),r.set(n.category,i)}let e=n=>{let i=Bn.indexOf(n);return i<0?Bn.length:i};return[...r.entries()].sort(([n],[i])=>e(n)-e(i)).map(([n,i])=>[n,i.sort((o,s)=>o.name.localeCompare(s.name))])}D("household-contracts-overview",tr);var Ui=/^-?\d+(\.\d+)?$/;function X(t){if(!Ui.test(t))return null;let r=t.startsWith("-"),e=r?t.slice(1):t,[n,i=""]=e.split("."),o=BigInt(n+i);return{coef:r?-o:o,scale:i.length}}function Se(t){let r=t.coef<0n,e=(r?-t.coef:t.coef).toString(),n=t.scale;for(;n>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),n-=1;n>0&&e==="0"&&(n=0),e=e.padStart(n+1,"0");let i=e.slice(0,e.length-n),o=e.slice(e.length-n);return(r&&e.replace(/0/g,"")!==""?"-":"")+(o?`${i}.${o}`:i)}function qi(t){let r=X(t);if(r===null)return 0;let e=Se(r),n=e.indexOf(".");return n<0?0:e.length-n-1}function ge(t){return 10n**BigInt(t)}function nr(t,r,e){let n=t*ge(e),i=r;i<0n&&(n=-n,i=-i);let o=n<0n,s=o?-n:n,a=s/i,d=s%i*2n;return(d>i||d===i&&a%2n===1n)&&(a+=1n),{coef:o?-a:a,scale:e}}function Gs(t,r){return t.scale<=r?t:nr(t.coef,ge(t.scale),r)}function Hi(t,r,e=6){let n=X(t),i=X(r);if(n===null||i===null)return null;let o=ge(2+i.scale)+i.coef,s=n.coef*o,a=ge(n.scale+i.scale+2);return Se(nr(s,a,e))}function Vi(t,r,e=10){let n=X(t),i=X(r);if(n===null||i===null)return null;let o=ge(2+i.scale)+i.coef;if(o===0n)return null;let s=n.coef*ge(2+i.scale),a=o*ge(n.scale);return Se(nr(s,a,e))}function kt(t){let r=t.trim().replace(/\s+/g,"").replace("−","-");if(r===""||(r.match(/[.,]/g)??[]).length>1)return null;let n=r.replace(",","."),i=n.startsWith(".")?`0${n}`:n.replace(/^-\./,"-0.");if(!Ui.test(i))return null;let o=X(i);return o===null?null:Se(o)}function zi(t,r){let e=X(t),n=X(r);if(e===null||n===null)return null;let i=Math.max(e.scale,n.scale),o=e.coef*ge(i-e.scale),s=n.coef*ge(i-n.scale);return o===s?0:o<s?-1:1}function He(t,r=6){let e=X(t);return e===null?t:Se(Gs(e,r))}function Ys(t){return t.first_term_end?t.first_term_end:t.minimum_term&&t.start?O(Ue(t.start,t.minimum_term),-1):null}function J(t){return t.end?t.end:t.renewal==="none"?Ys(t):null}function Ki(t,r){let e=J(t);return!!(r&&e&&r>e)}function Wi(t,r){let e=J(t);return!e||!r.valid_from?!1:(r.in_arrears?Ue(r.valid_from,-(r.interval_months??1)):r.valid_from)>e}function tt(t,r){if(!r)return null;let e=null;for(let n of t)n.valid_from<=r&&(e===null||n.valid_from>e.valid_from)&&(e=n);return e?e.rate:null}function Ee(t,r){let e=t.taxed!==!1;if(t.includes_tax&&t.gross!==void 0)return e?{net:r===null?null:Vi(t.gross,r),gross:t.gross}:{net:t.gross,gross:t.gross};let n=t.net??null;return n===null?{net:null,gross:null}:e?{net:n,gross:r===null?null:Hi(n,r,6)}:{net:n,gross:n}}function rr(t){return t.contracts.map((r,e)=>({start:r.start??"",index:e})).sort((r,e)=>r.start<e.start?-1:r.start>e.start?1:r.index-e.index).map(r=>r.index)}function ir(t,r){let e=rr(t);if(e.length===0)return null;let n=null;for(let i of e)t.contracts[i].start<=r&&(n=i);return n??e[0]}function Xs(t,r){if(!t.start||t.start>r)return!1;let e=J(t);return!e||r<=e}function rn(t,r){let e=null;return t.contracts.forEach((n,i)=>{Xs(n,r)&&(e===null||n.start>t.contracts[e].start)&&(e=i)}),e}function Ct(t,r){if(!r)return null;let e=t.contracts.findIndex(n=>n.contract_key===r);return e>=0?e:null}var ji=["price_period","notice","bonus","advance","bill"],nt={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function St(t){return ji.includes(t.kind)?`contract:${t.contract}/${t.kind}:${t.index}`:`${t.kind}:${t.index}`}function P(t){return JSON.parse(JSON.stringify(t))}function on(t){return Array.isArray(t)?`[${t.map(on).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[n])=>e<n?-1:e>n?1:0).map(([e,n])=>`${JSON.stringify(e)}:${on(n)}`).join(",")}}`:JSON.stringify(t)??"null"}function Gi(t,r){return t===null||r===null?!1:on(t)!==on(r)}function Yi(t){return{...t,price_periods:t.price_periods??[],notices:t.notices??[],bonuses:t.bonuses??[],advances:t.advances??[],bills:t.bills??[]}}function Xi(t){let r=P(t);return r.tax_periods=r.tax_periods??[],r.conversion_periods=r.conversion_periods??[],r.contracts=(r.contracts??[]).map(Yi),r}function or(t,r){let e=nt[r.kind];if(ji.includes(r.kind)){let n=t.contracts[r.contract??-1];if(!n)throw new RangeError(`no contract ${r.contract}`);return n[e]}return t[e]}function Ve(t,r){try{return or(t,r)[r.index]}catch{return}}function be(t,r,e){let n=P(t),i=or(n,r),o=r.kind==="contract"?Yi(e):e,s=r.index;return s<0||s>=i.length?(i.push(P(o)),s=i.length-1):i[s]=P(o),{data:n,ref:{...r,index:s}}}function Ji(t,r){let e=Ve(t,r);if(!e)return{};if(r.kind==="contract"){let n=e;return{price_periods:n.price_periods.length,notices:n.notices.length,bonuses:n.bonuses.length,advances:n.advances.length,bills:(n.bills??[]).length}}if(r.kind==="price_period"){let n=e,i=t.contracts[r.contract??-1],o=n.period_id?i.notices.filter(s=>s.period_id===n.period_id).length:0;return{components:n.components.length,linked_notices:o}}return{}}function Zi(t,r){let e=P(t),n=or(e,r),[i]=n.splice(r.index,1);if(r.kind==="price_period"&&i){let o=i.period_id;if(o)for(let s of e.contracts[r.contract??-1].notices)s.period_id===o&&(s.period_id=null)}return e}var Js=["supplier","tariff","minimum_term","notice_period","renewal","renewal_notice","renewal_months","special_preset","special_window"];function Qi(t){return!J(t)}function Zs(t,r){let e=r??J(t);if(!e)throw new Error("end_required");let n={supplier:t.supplier,start:O(e,1),renewal:t.renewal,price_periods:[],notices:[],bonuses:[],advances:[],bills:[]};for(let i of Js){let o=t[i];o!=null&&(n[i]=P(o))}return n}function eo(t,r,e){let n=P(t),i=n.contracts[r];if(!i)throw new RangeError(`no contract ${r}`);if(!J(i)){if(!e)throw new Error("end_required");i.end=e}let o=Zs(i),s=be(n,{kind:"contract",index:-1},o);return n=s.data,{data:n,ref:s.ref}}function Qs(t,r){return{valid_from:r,valid_to:null,components:t.components.map(n=>{let{gross:i,includes_tax:o,...s}=P(n);return n.includes_tax&&n.gross!==void 0?{...s,gross:n.gross,includes_tax:!0}:s}),source_ref:null}}function to(t,r,e,n){let i=Ve(t,{kind:"price_period",contract:r,index:e});if(!i)throw new RangeError(`no price period ${e}`);return be(t,{kind:"price_period",contract:r,index:-1},Qs(i,n))}function sr(t,r,e){let n=Ee(t,e);return(r==="gross"?n.gross:n.net)??""}function no(t,r,e,n){let i=kt(e);if(i===null)return null;let{net:o,gross:s,includes_tax:a,...c}=t;return kt(sr(t,r,n))===i?P(t):r==="gross"&&t.taxed!==!1?{...c,gross:i,includes_tax:!0}:{...c,net:i}}function ar(t){let r=P(t);for(let e of r.contracts)for(let n of e.price_periods)n.components=n.components.map(i=>{let{gross:o,includes_tax:s,net:a,...c}=i;return s&&o!==void 0?{...c,gross:o,includes_tax:!0}:a===void 0?c:{...c,net:a}});return r}function rt(t,r){let e=t.trim();return{value:e===""?null:e,problem:r!==void 0&&e.length>r?"text_too_long":null}}function it(t){let r=t.trim();return r===""?{value:null,problem:null}:{value:r,problem:Qe(r)?null:"invalid_value"}}function ot(t,r=0,e=Number.MAX_SAFE_INTEGER){let n=t.trim();if(n==="")return{value:null,problem:null};if(!/^\d+$/.test(n))return{value:null,problem:"invalid_value"};let i=Number(n);return{value:i,problem:i<r||i>e?"invalid_value":null}}function ve(t,r){return t==null?"":String(t).replace(".",r)}function Re(t,r="any"){if(t.trim()==="")return{value:null,problem:null};let e=kt(t.trim());if(e===null)return{value:null,problem:"invalid_value"};if(qi(e)>6)return{value:e,problem:"too_many_decimals"};let n=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return r==="min0"&&n&&!i||r==="positive"&&(n||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var ze={name:"source_ref",type:"text",max:200,group:"source"},sn={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100},ze],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0},ze],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",group:"term",type:"select",required:!0,options:zt},{name:"minimum_term",group:"term",type:"integer",min:1,max:1200},{name:"first_term_end",group:"term",type:"date"},{name:"notice_period",group:"term",type:"duration"},{name:"renewal_notice",group:"term",type:"duration",visible:t=>t.renewal==="indefinite"},{name:"renewal_months",group:"term",type:"integer",min:1,max:1200,visible:t=>t.renewal==="fixed"},{name:"guarantee_type",group:"guarantee",type:"select",options:Wt,empty:!0},{name:"guarantee_until",group:"guarantee",type:"date"},{name:"special_preset",group:"guarantee",type:"select",options:ci,empty:!0},{name:"special_window",group:"guarantee",type:"duration",visible:t=>t.special_preset==="window"},{name:"billing_first_end",group:"billing",type:"date"},{name:"billing_months",group:"billing",type:"integer",min:1,max:12},{name:"outcome",group:"outcome",type:"select",options:di,empty:!0},{name:"lead_days",group:"reminders",type:"lead_days"},ze],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"},ze],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:ui},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0},ze],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"},ze],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:pi},{name:"in_arrears",type:"boolean"},ze],bill:[]};function ro(t,r={}){let e=r.day??"";switch(t){case"tax_period":return{valid_from:e,rate:"",source_ref:null};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:"",source_ref:null};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[],source_ref:null};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null,source_ref:null};case"bonus":return{label:"",amount:"",expected:e,received:null,source_ref:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1,source_ref:null};case"bill":return{period_end:"",total:""}}}function io(t,r,e="."){let n={},i=r;for(let o of sn[t]){let s=i[o.name];switch(o.type){case"boolean":n[o.name]=s===!0;break;case"tristate":n[o.name]=s===!0?"yes":s===!1?"no":"";break;case"decimal":n[o.name]=ve(s,e);break;case"duration":{let a=s;n[o.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"lead_days":{let a=s??{};n[o.name]=Object.fromEntries(Xe.map(c=>[c,a[c]===void 0?"":String(a[c])]));break}case"components":break;default:n[o.name]=s==null?"":String(s)}}return n}function ta(t,r){return t.visible?t.visible(r):!0}function oo(t,r,e){let n=P(r),i=[],o=(s,a)=>(a.problem&&i.push({field:s,code:a.problem}),a.value);for(let s of sn[t]){if(s.type==="components")continue;if(!ta(s,e)){n[s.name]=null;continue}let a=e[s.name];switch(s.type){case"text":n[s.name]=o(s.name,rt(String(a??""),s.max));break;case"date":n[s.name]=o(s.name,it(String(a??"")));break;case"integer":n[s.name]=o(s.name,ot(String(a??""),s.min,s.max));break;case"decimal":n[s.name]=o(s.name,Re(String(a??"")));break;case"select":{let c=String(a??""),d=s.options?.find(u=>String(u)===c);n[s.name]=c===""?null:d??c;break}case"boolean":n[s.name]=a===!0;break;case"tristate":n[s.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let c=a??{},d=o(s.name,ot(String(c.number??"")));if(d===null&&String(c.number??"").trim()===""){n[s.name]=null;break}let u=r[s.name];n[s.name]={...u??{},number:d??0,unit:c.unit||"months"};break}case"lead_days":{let c=a??{},d=r[s.name]??{},u={};for(let[p,f]of Object.entries(d))Xe.includes(p)||(u[p]=f);for(let p of Xe){let f=ot(String(c[p]??""),0,3650);f.problem?i.push({field:s.name,code:f.problem}):f.value!==null&&(u[p]=f.value)}n[s.name]=u;break}}s.required&&(n[s.name]===null||n[s.name]==="")&&(i.some(c=>c.field===s.name)||i.push({field:s.name,code:"required"}))}return{item:n,problems:i}}var na=["electricity","gas","heat","internet","mobile","insurance","other"],ra=36,Te=60,pr=10,ia=["offer_not_possible","meter_unreadable","scale_not_possible","calculation_failed","unknown_service"],uo=qt("offer.error",ia),oa=["previous_year","average","typed","fixed_only","unavailable"];function po(t){return!!(t&&na.includes(t))}function ln(t,r){return t==="gas"?r||"kWh":t==="electricity"||t==="heat"?"kWh":null}function mr(t){return{kind:t,basis:t==="base_fee"?"per_month":Ne(t)[0],taxed:!0,label:"",mode:"gross",text:"",open:!0}}function hr(t){return{supplier:"",tariff:"",start:"",components:(ue(t).includes("unit_price")?["unit_price","base_fee"]:["base_fee"]).map(mr),minimum_term:"",notice_period:{number:"1",unit:"months"},renewal:"indefinite",renewal_notice:{number:"1",unit:"months"},renewal_months:"",guarantee_type:"",guarantee_months:"",bonuses:[],consumption:""}}function Mt(t,r,e,n,i){let o=ot(t,e,n);return o.problem?(i.push({field:r,code:o.problem}),null):o.value}function dr(t,r,e,n=!1){if(t.trim()==="")return e.push({field:r,code:"required"}),null;let i=Re(t,n?"positive":"any");return i.problem&&e.push({field:r,code:i.problem}),i.value}function an(t,r,e,n){let i=rt(t,100);return i.problem&&e.push({field:r,code:i.problem}),n&&i.value===null&&e.push({field:r,code:"required"}),i.value}function so(t,r,e){let n=Mt(t.number,r,0,1200,e);return n===null?null:{number:n,unit:t.unit||"months"}}function cn(t,r){let e=[],n={};n.supplier=an(t.supplier,"supplier",e,!0);let i=an(t.tariff,"tariff",e,!1);i&&(n.tariff=i);let o=it(t.start);o.problem?e.push({field:"start",code:o.problem}):o.value!==null&&(n.start=o.value),t.components.length===0&&e.push({field:"components",code:"required"});let s=ue(r);n.components=t.components.map((p,f)=>{let g=`components[${f}]`;s.includes(p.kind)||e.push({field:g,code:"invalid_value"});let h={kind:p.kind,basis:p.basis,taxed:p.taxed};if(p.kind==="other_fixed"){let x=an(p.label,`${g}.label`,e,!1);x&&(h.label=x)}let $=dr(p.text,`${g}.amount`,e);return $!==null&&(p.mode==="gross"&&p.taxed?(h.gross=$,h.includes_tax=!0):h.net=$),h});let a=Mt(t.minimum_term,"minimum_term",0,Te,e);a!==null&&(n.minimum_term=a);let c=so(t.notice_period,"notice_period",e);if(c&&(n.notice_period=c),n.renewal=t.renewal||"indefinite",n.renewal==="indefinite"){let p=so(t.renewal_notice,"renewal_notice",e);p&&(n.renewal_notice=p)}if(n.renewal==="fixed"){let p=Mt(t.renewal_months,"renewal_months",1,1200,e);p!==null&&(n.renewal_months=p)}t.guarantee_type&&(n.guarantee_type=t.guarantee_type);let d=Mt(t.guarantee_months,"guarantee_months",0,Te,e);d!==null&&(n.guarantee_months=d),t.bonuses.length>pr&&e.push({field:"bonuses",code:"invalid_value"}),n.bonuses=t.bonuses.map((p,f)=>{let g=`bonuses[${f}]`,h={label:an(p.label,`${g}.label`,e,!0),amount:dr(p.amount,`${g}.amount`,e,!0)},$=Mt(p.after_months,`${g}.after_months`,0,Te,e);return $===null&&p.after_months.trim()===""&&e.push({field:`${g}.after_months`,code:"required"}),h.after_months=$,h});let u=null;if(t.consumption.trim()!==""){let p=dr(t.consumption,"consumption",e,!0);p!==null&&Number(p)>0&&(u=Number(p))}return{offer:n,consumption:u,problems:e}}function sa(t){let r=(t??"").split(".").filter(Boolean);r[0]==="offer"&&r.shift();let[e,n]=r;if(!e||e==="offer")return null;let i=/^(components|bonuses)\[(\d+)\]$/.exec(e);if(i){let o=`${i[1]}[${i[2]}]`;return n?i[1]==="components"?["net","gross","includes_tax","amount"].includes(n)?`${o}.amount`:o:`${o}.${n}`:o}return e.replace(/\[\d+\]$/,"")}function mo(t){let r=new Map;for(let e of t){let n=sa(e.path),i=r.get(n)??[];i.push(e),r.set(n,i)}return r}function ao(t,r){let e=M(t.first_year)??t;return{fixed:b(e.fixed),consumptionCosts:b(e.consumption_costs),total:b(e.total),termTotal:b(t.term_total)??r,guaranteeUntil:_(t.guarantee_until),daysBeyondGuarantee:K(t.days_beyond_guarantee),daysWithoutPrice:K(t.days_without_price)}}function aa(t){let r=M(t);return r?b(r.average):b(t)}function lo(t){if(t==null)return null;let r=b(t);if(r!==null)return{month:r,last:null};let e=M(t),n=b(e?.month);return e&&n!==null?{month:n,last:_(e.last)??_(e.date)}:null}function la(t,r){let e=M(t)??{},n=Array.isArray(e.bonuses)?e.bonuses.reduce((i,o)=>i+(b(M(o)?.amount??o)??0),0):K(e.bonuses);return{month:b(e.month)??r+1,first:_(e.first),last:_(e.last),current:b(M(e.current)?.total??e.current),offer:b(M(e.offer)?.total??e.offer),bonuses:n,cumulative:b(e.cumulative??e.cumulative_saving)}}function co(t,r,e){let n=t.filter(o=>o.month<=r);if(n.length<r)return null;let i=0;for(let o of n){let s=e(o);if(s===null)return null;i+=s}return i}function ho(t){let r=M(t)??{};if(r.valid===!1)return{valid:!1,findings:Array.isArray(r.findings)?r.findings:[]};let e=Array.isArray(r.months)?r.months.map(la):[],n=Math.max(12,b(r.term_months)??12),i=M(r.basis)??{},o=M(r.current),s=M(r.offer)??{},a=M(r.switch)??{},c=M(a.special_cancellation),d=o?{...ao(o,co(e,n,f=>f.current)),contractKey:_(o.contract_key),supplier:_(o.supplier)??"",tariff:_(o.tariff),assumedPrices:o.assumed_prices===!0,assumedDays:K(o.assumed_days)}:null,u={...ao(s,co(e,n,f=>f.offer)),bonuses:(Array.isArray(s.bonuses)?s.bonuses:[]).map(f=>{let g=M(f)??{};return{label:_(g.label)??"",amount:b(g.amount)??0,expected:_(g.expected)}})},p=M(r.first_year)??{};return{valid:!0,today:_(r.today),currency:_(r.currency)??void 0,unit:_(r.unit),start:_(r.start)??"",firstYear:{first:_(p.first),last:_(p.last)},termMonths:n,horizonMonths:b(r.horizon_months)??Math.max(ra,n),basis:{source:_(i.source)??"unavailable",consumption:b(i.consumption),basisDays:aa(i.basis_days),scale:b(i.scale)},current:d,offer:u,savingPerYear:b(r.saving_per_year),bonusesInTerm:K(r.bonuses_in_term),savingOverTerm:b(r.saving_over_term),breakEven:lo(r.break_even),advantageEnds:lo(r.advantage_ends),complete:r.complete!==!1,months:e,switchDates:{currentEnd:_(a.current_end),lastCancelDay:_(a.last_cancel_day),earliestStart:_(a.earliest_start),gapDays:K(a.gap_days),overlapDays:K(a.overlap_days),specialCancellation:c?{key:_(c.key)??"",date:_(c.date)}:null,offerFirstEnd:_(a.offer_first_end),offerFirstCancelBy:_(a.offer_first_cancel_by),cancelled:a.cancelled===!0},contract:M(r.contract)?r.contract:null}}function fo(t){return t===null?"none":t>=.005?"better":t<=-.005?"worse":"even"}function go(t){return{current:t.current?.termTotal??null,offer:t.offer.termTotal===null?null:t.offer.termTotal-t.bonusesInTerm}}function bo(t,r){let e=[],n=V(r);if(t.current||e.push({key:"offer.mark.no_current",level:"info"}),!t.complete){let i=!1;t.current&&t.current.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_current",count:t.current.daysWithoutPrice,level:"warning"}),i=!0),t.offer.daysWithoutPrice>0&&(e.push({key:"offer.mark.no_price_offer",count:t.offer.daysWithoutPrice,level:"warning"}),i=!0),n&&(t.basis.source==="fixed_only"||t.basis.source==="unavailable")&&(e.push({key:"offer.mark.no_consumption",level:"warning"}),i=!0),i||e.push({key:"offer.mark.incomplete",level:"warning"})}if(t.current?.assumedPrices&&e.push({key:"offer.mark.assumed_prices",count:t.current.assumedDays,level:"info"}),n)for(let[i,o]of[["current",t.current],["offer",t.offer]])!o||o.daysBeyondGuarantee<=0||e.push({key:`offer.mark.${o.guaranteeUntil?"beyond_guarantee":"no_guarantee"}_${i}`,count:o.daysBeyondGuarantee,date:o.guaranteeUntil,level:"info"});return e}function vo(t,r){let e=oa.includes(t.basis.source)?t.basis.source:"unavailable";return e==="fixed_only"?V(r)?"offer.basis.fixed_only_unit":"offer.basis.fixed_only":`offer.basis.${e}`}function yo(t){let r=t.switchDates,e=[];return t.current?(r.lastCancelDay?e.push({key:"offer.switch.last_cancel_day",date:r.lastCancelDay}):e.push({key:"offer.switch.already_ends"}),r.currentEnd&&e.push({key:"offer.switch.current_end",date:r.currentEnd})):e.push({key:"offer.switch.no_current"}),r.earliestStart&&e.push({key:"offer.switch.earliest_start",date:r.earliestStart}),e.push({key:"offer.switch.start",date:t.start}),r.gapDays>0&&e.push({key:"offer.switch.gap",count:r.gapDays}),r.overlapDays>0&&e.push({key:"offer.switch.overlap",count:r.overlapDays}),r.specialCancellation&&e.push({key:"offer.switch.special_cancellation",date:r.specialCancellation.date}),r.offerFirstCancelBy&&e.push({key:"offer.switch.offer_first_cancel_by",date:r.offerFirstCancelBy}),r.offerFirstEnd&&e.push({key:"offer.switch.offer_first_end",date:r.offerFirstEnd}),!r.offerFirstCancelBy&&!r.offerFirstEnd&&e.push({key:"offer.switch.offer_no_term"}),e}function Tt(t){return Math.round(t*10)/10}function $o(t,r=720,e=240){let n=64,i=12,o=24,s=r-n-12,a=e-i-o,c=t.months,d=c.map(k=>k.cumulative).filter(k=>k!==null),u=Math.max(0,...d),p=Math.min(0,...d),f=Yt(u-p||1),g=Math.max(u>0?f:0,Math.ceil(u/f-1e-9)*f),h=Math.min(p<0?-f:0,Math.floor(p/f+1e-9)*f),$=g-h||f,x=a/$,C=k=>i+(g-k)*x,Y=[];for(let k=h;k<=g+f/2;k+=f)Y.push({value:Tt(k)||0,y:Tt(C(k))});let re=Math.max(1,c.length),S=s/re,q=k=>Tt(n+k*S+S/2),y=k=>c.findIndex(U=>U.month===k),E=t.breakEven?y(t.breakEven.month):-1;return{width:r,height:e,left:n,top:i,plotWidth:s,plotHeight:a,zero:Tt(C(0)),ticks:Y,points:c.map((k,U)=>k.cumulative===null?null:{x:q(U),y:Tt(C(k.cumulative))}),bonuses:c.flatMap((k,U)=>k.bonuses>0?[{x:q(U),month:k.month}]:[]),labels:c.flatMap((k,U)=>k.month===1||k.month%6===0?[{x:q(U),month:k.month}]:[]),breakEven:E>=0?{x:q(E),month:c[E].month}:null}}var ca=["contract_id","contract_key","period_id","bonus_id","notice_id","advance_id"];function ur(t){if(Array.isArray(t))return t.map(ur);let r=M(t);return r?Object.fromEntries(Object.entries(r).filter(([e])=>!ca.includes(e)).map(([e,n])=>[e,ur(n)])):t}function xo(t,r){let e=Ct(t,r);return e!==null&&!t.contracts[e].end}function _o(t){return O(t,-1)}function wo(t,r,e,n){let i=t,o=Ct(t,e);return o!==null&&n&&!t.contracts[o].end&&(i=P(t),i.contracts[o].end=n),be(i,{kind:"contract",index:-1},ur(P(r)))}function ko(t){return Ue(t,Te)}function Co(t){return t.pending?"computing":t.inputProblems>0?t.ownProblems>0?"findings":"incomplete_form":t.findings>0?"findings":t.shown&&!t.current?"outdated":null}var da=/^([^[\]]+)((?:\[\d+\])*)$/;function fr(t){let r=[];for(let e of t.split(".")){if(e==="")continue;let n=da.exec(e);if(!n){r.push({name:e});continue}let i=[...n[2].matchAll(/\[(\d+)\]/g)].map(o=>Number(o[1]));if(i.length===0)r.push({name:n[1]});else{r.push({name:n[1],index:i[0]});for(let o of i.slice(1))r.push({name:"",index:o})}}return r}var dn=Object.fromEntries(Object.entries(nt).map(([t,r])=>[r,t])),ua=new Set(["net","gross","includes_tax"]);function So(t){if(t.length===0)return null;let[r,e]=t;if(r.name==="components"&&r.index!==void 0){if(!e)return`components[${r.index}]`;let n=ua.has(e.name)?"amount":e.name;return`components[${r.index}].${n}`}return r.name}function un(t){let r=fr(t),[e,n]=r;if(!e||e.index===void 0||!(e.name in dn))return{ref:null,field:e?e.name:null};let i=dn[e.name];if(i==="contract"&&n&&n.index!==void 0&&n.name in dn){let o=dn[n.name];if(o!=="contract"&&o!=="tax_period"&&o!=="conversion_period")return{ref:{kind:o,contract:e.index,index:n.index},field:So(r.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:So(r.slice(1))}:{ref:null,field:e.name}}function Eo(t){let r=new Map,e=[];for(let n of t){let{ref:i}=un(n.path??"");if(i===null){e.push(n);continue}let o=St(i),s=r.get(o)??[];s.push(n),r.set(o,s)}return{byItem:r,general:e}}function Ro(t){let r=new Map;for(let e of t){let{field:n}=un(e.path??""),i=r.get(n)??[];i.push(e),r.set(n,i)}return r}function pn(t,r,e=!1){let n=St(r);if(t.byItem.has(n))return!0;if(!e||r.kind!=="contract")return!1;let i=`contract:${r.index}/`;for(let o of t.byItem.keys())if(o.startsWith(i))return!0;return!1}var pa=12;function Mo(t,r,e){let n=rr(t),i=Ue(e,pa),o=n.map(y=>{let E=t.contracts[y],k=J(E);return{index:y,start:E.start,end:k??Jn(i,E.start)??i,openEnded:!k,supplier:E.supplier??"",tariff:E.tariff??null,outcome:E.outcome??null,guarantee:E.guarantee_until??null}}),s=[];for(let y of o)s.push(y.start,y.end);let a=new Map;t.contracts.forEach((y,E)=>y.contract_key&&a.set(y.contract_key,E));let c=new Map;t.contracts.forEach((y,E)=>y.contract_id&&c.set(y.contract_id,E));let d=r.filter(y=>!!y.date);for(let y of d)s.push(y.date);let u=Ii(...s)??e,p=Jn(...s,O(u,30))??O(e,30),f=Math.max(1,Qt(u,p)+1),g=y=>To(Qt(u,y)/f*100),h=(y,E)=>To((Qt(y,E)+1)/f*100,.4),$=o.map(y=>({index:y.index,start:y.start,end:y.end,openEnded:y.openEnded,left:g(y.start),width:h(y.start,y.end),supplier:y.supplier,tariff:y.tariff,outcome:y.outcome})),x=[];for(let y=1;y<o.length;y+=1){let E=o[y-1];if(E.openEnded)continue;let k=O(E.end,1),U=O(o[y].start,-1);k<=U&&x.push({first:k,last:U,left:g(k),width:h(k,U)})}let C=[];for(let y of o)y.guarantee&&C.push({kind:"guarantee",date:y.guarantee,left:g(y.guarantee),contract:y.index});for(let y of d){let E=(y.contract_id&&c.get(y.contract_id))??(y.contract_key&&a.get(y.contract_key))??null;C.push({kind:y.kind,date:y.date,left:g(y.date),contract:typeof E=="number"?E:null,key:y.key,state:y.state})}let Y=[],re=Number(u.slice(0,4))+1,S=Number(p.slice(0,4)),q=Math.max(1,Math.ceil((S-re+1)/12));for(let y=re;y<=S;y+=q)Y.push({label:String(y),left:g(`${y}-01-01`)});return{from:u,to:p,bars:$,gaps:x,marks:C,ticks:Y,today:e>=u&&e<=p?g(e):null}}function To(t,r=0){return Math.min(100,Math.max(r,Math.round(t*100)/100))}function Do(t){return(t.advances??[]).length>0||!!t.billing_first_end}var ma=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],hn=qt("billing.error",ma);function ha(t,r){return`${t}.bill_check.${r.replace(/-/g,"")}`}function Io(t){let r=/\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(t.key??"");return r?`${r[1]}-${r[2]}-${r[3]}`:Qe(t.effective)?t.effective:null}function Ao(t,r,e,n){let i=t.contracts[r];if(!i)return{periods:[],unmatched:[]};let o=i.bills??[],s=i.contract_id?e.filter(u=>u.contract_id===i.contract_id):[],a=new Set(s.map(u=>u.end)),c=s.map(u=>{let p=i.contract_key?ha(i.contract_key,u.end):null,f=p?n.find(h=>h.key===p):void 0,g=o.findIndex(h=>h.period_end===u.end);return{start:u.start,end:u.end,check:f?f.state??(f.completed?"completed":"open"):null,bill:g<0?null:g}}),d=o.map((u,p)=>({bill:u,i:p})).filter(({bill:u})=>!a.has(u.period_end)).sort((u,p)=>u.bill.period_end<p.bill.period_end?1:u.bill.period_end>p.bill.period_end?-1:u.i-p.i).map(({i:u})=>u);return{periods:c,unmatched:d}}function Fo(t,r){let e=t.contracts.findIndex(n=>r.contract_id&&n.contract_id===r.contract_id||r.contract_key&&n.contract_key===r.contract_key);return e<0?null:e}var fa=["period_end","billed_from","billed_to","issued","new_advance_from"],Po=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from","source_ref"];function vr(t){return t.category==="gas"&&t.gasUnit==="m³"}function yr(t,r="."){let e=t.balance===null||t.balance===void 0?"":String(t.balance),n=e.startsWith("-");return{period_end:t.period_end??"",billed_from:t.billed_from??"",billed_to:t.billed_to??"",issued:t.issued??"",consumption:ve(t.consumption,r),consumption_unit:t.consumption_unit==="kWh"?"kWh":"m3",total:ve(t.total,r),credits:ve(t.credits,r),advances:ve(t.advances,r),balance:ve(n?e.slice(1):e,r),direction:e===""?"":n?"back_payment":"refund",new_advance:ve(t.new_advance,r),new_advance_from:t.new_advance_from??"",source_ref:t.source_ref??""}}function $e(t,r,e,n){if(n==null&&!(e in r)){delete t[e];return}t[e]=n??null}function Lo(t,r,e){let n=t,i=P(t),o=[],s=($,x)=>{o.some(C=>C.field===$)||o.push({field:$,code:x})},a=($,x)=>(x.problem&&s($,x.problem),x.value);for(let $ of fa){let x=a($,it(r[$]));$==="period_end"?i[$]=x??"":$e(i,n,$,x)}r.period_end.trim()===""&&s("period_end","required");let c=($,x,C)=>a($,Re(x,C)),u=V(e.category)?c("consumption",r.consumption,"min0"):null;$e(i,n,"consumption",st(n.consumption,u)),vr(e)&&u!==null?$e(i,n,"consumption_unit",r.consumption_unit==="kWh"?"kWh":n.consumption_unit?"m3":null):$e(i,n,"consumption_unit",null);let p=c("total",r.total,"min0");i.total=st(n.total,p)??"",r.total.trim()===""&&s("total","required"),$e(i,n,"credits",st(n.credits,c("credits",r.credits,"min0"))),$e(i,n,"advances",st(n.advances,c("advances",r.advances,"min0")));let f=c("balance",r.balance,"min0");f!==null&&r.direction===""&&s("balance","direction_required");let g=f!==null&&/^0*(\.0*)?$/.test(f),h=f===null?null:r.direction==="back_payment"&&!g?`-${f}`:f;return $e(i,n,"balance",st(n.balance,h)),$e(i,n,"new_advance",st(n.new_advance,c("new_advance",r.new_advance,"positive"))),$e(i,n,"source_ref",a("source_ref",rt(r.source_ref,200))),{bill:i,problems:o}}function st(t,r){return r===null||typeof t!="string"&&typeof t!="number"?r:zi(String(t),r)===0?String(t):r}function Oo(t){return t===null?null:t==="consumption_unit"?"consumption":Po.includes(t)&&t!=="bill_id"?t:null}function Bo(t){let r=new Map;for(let e of t){let n=fr(e.path??""),i=n[0]?.name==="bill"?n.slice(1):n,o=Oo(i[0]?.name??null),s=r.get(o)??[];s.push(e),r.set(o,s)}return r}function No(t){let r=new Map;for(let[e,n]of t){let i=Oo(e);r.set(i,[...r.get(i)??[],...n])}return r}function $r(t){let r={},e=t;for(let n of Po){let i=e[n];i!=null&&i!==""&&(r[n]=i)}return r}function Uo(t,r,e,n){let i=$r(t),o=JSON.stringify(i),s=!!e&&r.length===0&&o!==n;return{key:o,request:s?i:null}}function mn(t){let r=M(t);if(!r)return null;let e=b(r.amount);return e===null?null:{amount:e,percent:b(r.percent)}}function fn(t){let r=M(t)??{};if(r.valid===!1)return{valid:!1,findings:Array.isArray(r.findings)?r.findings:[]};let e=M(r.period),n=M(r.range),i=M(r.own)??{},o=M(r.bill)??{},s=M(r.deviation)??{},a=_(o.consumption_unit);return{valid:!0,today:_(r.today),currency:_(r.currency)??void 0,unit:_(r.unit),period:e?{start:_(e.start),end:_(e.end),matched:e.matched!==!1}:null,range:n&&(_(n.first)||_(n.last))?{first:_(n.first),last:_(n.last),billedDates:n.billed_dates===!0}:null,own:{consumption:b(i.consumption),consumptionKwh:b(i.consumption_kwh),costs:b(i.costs),costsAtBilled:b(i.costs_at_billed_consumption),scale:b(i.scale),scaleRefused:i.scale_refused===!0,advances:b(i.advances),instalments:b(i.instalments),credits:b(i.credits),balance:b(i.balance),balanceAtBilled:b(i.balance_at_billed_consumption),days:b(i.days),daysWithoutPrice:b(i.days_without_price)??0,daysWithoutMeter:b(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:b(o.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:b(o.consumption_in_unit),total:b(o.total),credits:b(o.credits),advances:b(o.advances),balance:b(o.balance),balanceDerived:o.balance_derived===!0},deviation:{consumption:mn(s.consumption),total:mn(s.total),advances:mn(s.advances),balance:mn(s.balance),consumptionEffect:b(s.consumption_effect),priceEffect:b(s.price_effect)}}}function qo(t,r){let e=[];return(V(r)||t.bill.consumption!==null||t.own.consumption!==null)&&e.push({key:"consumption",bill:t.bill.consumptionInUnit??(t.bill.consumptionUnit?null:t.bill.consumption),own:t.own.consumption,deviation:t.deviation.consumption,quantity:!0}),e.push({key:"total",bill:t.bill.total,own:t.own.costs,deviation:t.deviation.total,quantity:!1}),t.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:t.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:t.bill.credits,own:t.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:t.bill.advances,own:t.own.advances,deviation:t.deviation.advances,quantity:!1}),e.push({key:"balance",bill:t.bill.balance,own:t.own.balanceAtBilled??t.own.balance,deviation:t.deviation.balance,quantity:!1}),e}function Ho(t){let r=[];return(t.period===null||!t.period.matched)&&r.push({key:"unmatched"}),t.range===null&&r.push({key:"no_range"}),t.own.daysWithoutPrice>0&&r.push({key:t.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:t.own.daysWithoutPrice}}),t.own.daysWithoutMeter>0&&r.push({key:t.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:t.own.daysWithoutMeter}}),!t.own.complete&&t.own.daysWithoutPrice===0&&t.own.daysWithoutMeter===0&&t.range!==null&&r.push({key:"incomplete"}),t.bill.balanceDerived&&r.push({key:"balance_derived"}),t.own.scaleRefused&&r.push({key:"scale_refused"}),r}function ga(t,r){let e=t==null?null:X(String(t)),n=r==null?null:X(String(r));return e!==null&&n!==null&&Se(e)===Se(n)}function ba(t,r){let e=null;for(let n of t.advances??[])n.valid_from&&n.valid_from<=r&&(e===null||n.valid_from>e.valid_from)&&(e=n);return e}function va(t,r){if(!r?.valid_from||!Qe(r.valid_from))return t;let e=Number(r.valid_from.slice(8,10)),[n,i]=t.split("-").map(Number),o=new Date(Date.UTC(n,i,0)).getUTCDate();return`${t.slice(0,8)}${String(Math.min(e,o)).padStart(2,"0")}`}function gn(t,r,e){let n=e.new_advance,i=e.new_advance_from;if(!n||!i||!Qe(i))return{state:"none",contract:null,advance:null};let o=rn(t,i);if(o===null)return{state:"no_contract",contract:null,advance:null};let s=t.contracts[r],a=s?ba(s,e.period_end):null,c={valid_from:va(i,a),amount:String(n),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1,source_ref:null},d=i.slice(0,7);return{state:(t.contracts[o].advances??[]).some(p=>p.valid_from?.slice(0,7)===d&&ga(p.amount,n))?"taken":"ready",contract:o,advance:c}}function xr(t){if(t==null||t==="")return"";let r=typeof t=="number"?t:Number(t);return Number.isFinite(r)?r<0?"back_payment":"refund":""}function at(t,r){return t===""?null:r==="electricity_feed_in"?t==="refund"?"further_payment":"repayment":t}function Vo(t,r,e,n){if(!t)return null;if(!t.range)return r("billing.compare.no_own");let i=(c,d)=>c.percent===null?d:`${d} (${we(c.percent,e)})`,o=[],s=t.deviation.balance;s&&s.amount!==null&&o.push(r("billing.compare.line_balance",{amount:i(s,N(s.amount,t.currency??n,e))}));let a=t.deviation.consumption;if(a&&a.amount!==null){let c=a.amount,d=Z(Math.abs(c),t.unit,e),u=Math.abs(c)<1e-9?d:`${c>0?"+":"−"}${d}`;o.push(r("billing.compare.line_consumption",{amount:i(a,u)}))}return o.length?o.join(" · "):r("billing.compare.line_none")}function zo(t){return t.contractSaved?t.pending?"comparing":t.shown&&!t.current?"outdated":!t.shown&&!t.failed?"waiting":null:"contract_unsaved"}function G(t,r,e){return r.length===0&&e.length===0?m:l`<ul class="messages" id=${t??m} role="alert">
    ${r.map(n=>l`<li>${n}</li>`)} ${e.map(n=>l`<li>${n.message||n.code}</li>`)}
  </ul>`}function Me(t){return t.own.length>0||t.found.length>0}function Ke(t){let r=[Me(t)?`${t.id}-msg`:"",t.help?`${t.id}-help`:""].filter(Boolean);return r.length?r.join(" "):m}function Dt(t){return t.help?t.helpVisible?l`<span class="hint" id="${t.id}-help">${t.help}</span>`:l`<span class="hint" id="${t.id}-help" hidden>${t.help}</span>`:m}function ya(t){let r=t.currentTarget,n=r.getRootNode().getElementById(r.getAttribute("aria-controls")??"");if(!n)return;let i=n.hidden;n.hidden=!i,r.setAttribute("aria-expanded",i?"true":"false")}function De(t){return!t.help||t.helpVisible?m:l`<button
    type="button"
    class="icon info"
    aria-label=${t.helpLabel??"?"}
    aria-expanded="false"
    aria-controls="${t.id}-help"
    @click=${ya}
  >${F(Bi)}</button>`}function Ko(t){return l`<div class="label-row">
    <label for=${t.id}>${t.label}${t.required?" *":""}</label>${De(t)}
  </div>`}function lt(t){let r=Me(t),e=t.type==="integer"&&t.numberInput!==!1;return l`<div class="field">
    ${Ko(t)}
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
      aria-describedby=${Ke(t)}
      .value=${t.value}
      @input=${n=>t.onInput(n.target.value)}
    />
    ${Dt(t)} ${G(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Wo(t){return l`<div class="field">
    ${Ko(t)}
    <select
      id=${t.id}
      aria-invalid=${Me(t)?"true":"false"}
      aria-describedby=${Ke(t)}
      @change=${r=>t.onChange(r.target.value)}
    >
      ${t.options.map(([r,e])=>l`<option value=${r} ?selected=${t.value===r}>${e}</option>`)}
    </select>
    ${Dt(t)} ${G(`${t.id}-msg`,t.own,t.found)}
  </div>`}function bn(t){let r=Me(t),e={number:t.number,unit:t.unit};return l`<fieldset aria-describedby=${Ke(t)}>
    <legend><span class="label-row">${t.label}${t.required?" *":""}${De(t)}</span></legend>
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
        ${t.units.map(([n,i])=>l`<option value=${n} ?selected=${t.unit===n}>${i}</option>`)}
      </select>
    </div>
    ${Dt(t)} ${G(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function jo(t){return l`<div class="field">
    <div class="label-row"><label class="check"
      ><input
        type="checkbox"
        id=${t.id}
        .checked=${t.checked}
        aria-invalid=${Me(t)?"true":"false"}
        aria-describedby=${Ke(t)}
        @change=${r=>t.onChange(r.target.checked)}
      />${t.label}</label
    >${De(t)}</div>
    ${Dt(t)} ${G(`${t.id}-msg`,t.own,t.found)}
  </div>`}function It(t){let r=t.invalid??Me(t);return l`<fieldset class="segmented-field" aria-describedby=${Ke(t)}>
    <legend class=${t.hideLegend?"visually-hidden":""}>
      <span class="label-row">${t.label}${t.required?" *":""}${t.hideLegend?m:De(t)}</span>
    </legend>
    <div class="segmented">
      ${t.options.map(([e,n],i)=>l`<label class="segment">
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
    ${Dt(t)} ${G(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function ct(t){return l`<details
    class="group ${t.problem?"has-problem":""}"
    data-group=${t.id}
    ?open=${t.open}
    @toggle=${r=>{let e=r.currentTarget.open;e!==t.open&&t.onToggle(e)}}
  >
    <summary>
      <span class="group-text"
        ><span class="group-title">${t.title}</span><span class="group-summary">${t.summary}</span></span
      >${F(fe)}
    </summary>
    <div class="group-body">${t.content}</div>
  </details>`}var xe=class{constructor(r=[]){this.open=new Map;this.withProblem=new Set;for(let e of r)this.open.set(e,!0)}isOpen(r,e=!1){return e&&!this.withProblem.has(r)?(this.withProblem.add(r),this.open.set(r,!0)):e||this.withProblem.delete(r),this.open.get(r)??!1}set(r,e){this.open.set(r,e)}};var ae=w`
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
`;var Ie=class{constructor(r){this.timer=null;this.sequence=0;this.answered="";this.running=0;this.request=r.request,this.onResult=r.onResult,this.onError=r.onError??(()=>{}),this.delay=r.delay??500,this.keyOf=r.keyOf??null}get answeredKey(){return this.answered}get pending(){return this.timer!==null||this.running>0}schedule(r){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(r)},this.delay)}async now(r){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let n=await this.request(r);return e===this.sequence&&this.answer(r,n),n}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(r){let e=this.sequence;this.running+=1;try{let n=await this.request(r);e===this.sequence&&this.answer(r,n)}catch(n){e===this.sequence&&this.onError(n)}finally{this.running-=1}}answer(r,e){this.keyOf&&(this.answered=this.keyOf(r)),this.onResult(e)}};var $a=w`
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
`,_r=class extends R{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=r=>r,this.locale="en"}static{this.styles=[I,Ce,ae,$a,w`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(r){return r===null?"–":T(r,this.view?.currency??this.currency,this.locale)}signed(r){return N(r,this.view?.currency??this.currency,this.locale)}quantity(r,e,n=!1){if(r===null)return"–";let i=Z(Math.abs(r),e,this.locale);return!n||Math.abs(r)<1e-9?r<0?`−${i}`:i:`${r>0?"+":"−"}${i}`}deviation(r,e,n){if(!r||r.amount===null)return"–";let i=e?this.quantity(r.amount,n,!0):this.signed(r.amount);return r.percent===null?i:`${i} (${we(r.percent,this.locale)})`}render(){let r=this.view,e=this.t;if(!r)return m;let n=r.unit,i=qo(r,this.category),o=Ho(r),s=this.locale,a=()=>{if(r.bill.consumptionUnit==="kWh"){let c=this.quantity(r.bill.consumption,"kWh");return r.bill.consumptionInUnit===null?c:`${c} = ${this.quantity(r.bill.consumptionInUnit,n)}`}return this.quantity(r.bill.consumption,n)};return l`
      ${r.range?l`<p class="hint flush">
            ${e(r.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:v(r.range.first,s),last:v(r.range.last,s)})}
            ${r.own.instalments!==null?l` · ${e("billing.compare.instalments",{count:r.own.instalments})}`:m}
          </p>`:m}
      ${o.length?l`<div class="marks">${o.map(c=>l`<span class="badge warning">${e(`billing.mark.${c.key}`,c.values)}</span>`)}</div>`:m}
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
            ${i.map(c=>{let d=c.key==="consumption"?a():c.key==="balance"?this.signed(c.bill):c.key==="costs_at_billed_consumption"?"":this.money(c.bill),u=c.quantity?r.bill.consumptionUnit==="kWh"&&r.own.consumptionKwh!==null?`${this.quantity(c.own,n)} = ${this.quantity(r.own.consumptionKwh,"kWh")}`:this.quantity(c.own,n):c.key==="balance"?this.signed(c.own):this.money(c.own);return l`<tr>
                <th scope="row">${e(`billing.row.${c.key}`)}${c.key==="balance"&&r.bill.balanceDerived?l` <span class="badge">${e("billing.mark.derived_short")}</span>`:m}</th>
                <td class="num">${d}</td>
                <td class="num">${u}</td>
                <td class="num">${c.key==="costs_at_billed_consumption"||c.key==="credits"?"":this.deviation(c.deviation,c.quantity,n)}</td>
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
    `}};D("household-contracts-bill-comparison",_r);var xa=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),_a=new Set(["total","credits","source_ref"]),wa=0,ka=w`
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
`,wr=class extends R{constructor(){super();this.inputKey="";this.requested=null;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new xe;this.uid=`b${wa+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.heading="",this.asking=!1,this.form=yr({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new Ie({request:e=>(this.requested=e,this.pending=!0,Vt(this.hass,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=B(e,this.t,hn)},keyOf:e=>e.key})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},form:{state:!0},asking:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[I,ae,ka]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=yr(this.item,this.decimalSign),this.opened=JSON.stringify(this.form))}get dirty(){return this.initialized&&JSON.stringify(this.form)!==this.opened}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return Lo(this.item,this.form,this.context)}change(e,n){this.form={...this.form,...e},this.touched.has(n)||(this.touched=new Set([...this.touched,n]));let{bill:i,problems:o}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:o},bubbles:!0,composed:!0})),this.schedule(i,o);let s=this.dirty;s!==this.reportedDirty&&(this.reportedDirty=s,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:s},bubbles:!0,composed:!0})))}schedule(e,n){let{key:i,request:o}=Uo(e,n,this.contractId,this.comparer.answeredKey);if(this.inputKey=i,o===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:o})}onResult(e){this.pending=!1,this.error=null;let n=fn(e),i=this.requested?.key??"";if(!n.valid){this.compareFindings=Bo(n.findings);return}this.compareFindings=new Map,this.result=n,this.resultKey=i}submit(e){e.preventDefault(),this.submitted=!0;let{bill:n,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:n},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(n=>this.touched.has(n.field)||n.code!=="required")}serverFindings(){let e=No(this.findings);for(let[n,i]of this.compareFindings)e.set(n,[...e.get(n)??[],...i]);return e}state(e,n,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:n.filter(o=>o.field===e).map(o=>this.t(o.code==="direction_required"?"billing.problem.direction_required":`problem.${o.code}`)),found:Yo(i.get(e)??[]),help:e==="source_ref"?this.t("help.source_ref"):xa.has(e)?this.t(`billing.help.${e}`):void 0,helpVisible:_a.has(e),helpLabel:this.t("action.help")}}messages(e,n,i){let o=this.state(e,n,i);return G(`${o.id}-msg`,o.own,o.found)}invalid(e,n,i){return n.some(o=>o.field===e)||(i.get(e)?.length??0)>0}input(e,n,i,o,s={}){let a=this.state(e,i,o);return lt({...a,label:s.label??a.label,required:s.required,type:n,value:String(this.form[e]??""),min:n==="date"?s.min??Ge:void 0,max:n==="date"?s.max??Ye:void 0,maxlength:e==="source_ref"?200:void 0,onInput:c=>this.change({[e]:c},e)})}render(){let e=this.t,n=this.problems(),i=this.serverFindings(),o=this.context.category,s=o==="electricity_feed_in",a=O(this.today??ke(),-1),c=Yo(i.get(null)??[]),d=vr(this.context),u=d&&this.form.consumption_unit==="kWh"?"kWh":this.unit,p=`${this.uid}-form`,f=Go.some(g=>this.invalid(g,n,i));return l`<household-contracts-dialog open wide .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
      <form id=${p} @submit=${this.submit} novalidate>
        ${c.length?l`<ul class="messages" role="alert">${c.map(g=>l`<li>${g.message||g.code}</li>`)}</ul>`:m}
        <p class="hint flush">${e("billing.form.intro")}</p>
        <div class="grid">
          ${this.input("period_end","date",n,i,{required:!0,max:a})}
          ${this.input("total","decimal",n,i,{required:!0,label:e(s?"billing.field.total_feed_in":"billing.field.total")})}
        </div>
        ${this.renderBalance(n,i,s)}
        ${V(o)?l`<div class="grid">
              ${this.input("consumption","decimal",n,i,{label:u?e("billing.field.consumption_in",{unit:u}):e("billing.field.consumption")})}
              ${d?It({id:`${this.uid}-unit`,label:e("billing.field.consumption_unit"),own:[],found:[],help:e("billing.help.consumption_unit"),helpVisible:!0,value:this.form.consumption_unit==="kWh"?"kWh":"m3",options:[["m3","m³"],["kWh","kWh"]],onChange:g=>this.change({consumption_unit:g==="kWh"?"kWh":"m3"},"consumption")}):m}
            </div>`:m}
        ${ct({id:"details",title:e("billing.group.details"),summary:this.detailsSummary(s),open:this.groups.isOpen("details",f),problem:f,onToggle:g=>{this.groups.set("details",g),this.requestUpdate()},content:l`<div class="grid">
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
    ${this.asking?et(e,()=>this.asking=!1,()=>this.cancel()):m}`}renderBalance(e,n,i){let o=this.t,s=this.context.category,a=this.state("balance",e,n),c=`${this.uid}-balance`,d=this.invalid("balance",e,n),u={...a,help:o(i?"billing.help.balance_feed_in":"billing.help.balance")};return l`<fieldset aria-describedby="${this.uid}-balance-help${d?` ${this.uid}-balance-msg`:""}">
      <legend><span class="label-row">${o("billing.field.balance")}${De(u)}</span></legend>
      <div class="amount-row">
        <div class="field">
          <label for=${c}>${o("billing.field.balance_amount")}</label>
          <input
            id=${c}
            inputmode="decimal"
            aria-invalid=${d?"true":"false"}
            .value=${this.form.balance}
            @input=${p=>this.change({balance:p.target.value},"balance")}
          />
        </div>
        ${It({id:`${this.uid}-direction`,label:o("billing.field.direction"),own:[],found:[],invalid:e.some(p=>p.code==="direction_required"),value:this.form.direction,options:[["refund",o(`billing.direction.${at("refund",s)}`)],["back_payment",o(`billing.direction.${at("back_payment",s)}`)]],onChange:p=>this.change({direction:p},"balance")})}
      </div>
      <span class="hint" id="${this.uid}-balance-help" hidden>${u.help}</span>
      ${this.messages("balance",e,n)}
    </fieldset>`}detailsSummary(e){let n=this.t,i=s=>n(s==="advances"&&e?"billing.field.advances_feed_in":s==="source_ref"?"field.source_ref":`billing.field.${s}`),o=Go.filter(s=>String(this.form[s]??"").trim()!=="").map(i);return o.length?o.join(" · "):n("summary.none")}renderComparison(){let e=this.t,n=zo({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=!!this.result&&this.resultKey!==this.inputKey,o=Vo(this.result,e,this.locale,this.currency),s=n?e(`billing.status.${n}`):"",a=l`<span class="compare-title">${e("billing.compare.short")}</span>
      <span class="compare-text">${o??s}</span>
      ${o&&s?l`<span class="hint">${s}</span>`:m}`;return this.result?l`<details class="compare-line ${i?"outdated":""}">
      <summary role="status" aria-live="polite">${a}${F(fe)}</summary>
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
      </div>`}},Go=["billed_from","billed_to","issued","credits","advances","new_advance","new_advance_from","source_ref"];function Yo(t){let r=new Set;return t.filter(e=>{let n=`${e.code}|${e.message??""}`;return r.has(n)?!1:(r.add(n),!0)})}D("household-contracts-bill-form",wr);var vn=class{constructor(r){this.saving=!1;this.queued=[];this.stale=!1;this.base=r}get revision(){return this.base}get isStale(){return this.stale}onMessage(r){return this.saving?(this.queued.push(r),this.stale):(r!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(r){let e=this.base;return this.saving=!1,this.base=r,this.queued.some(n=>n!==r&&n!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let r=this.queued;this.queued=[];for(let e of r)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var Ca=3e4,Sa=3e5,yn=class{constructor(r){this.result=null;this.draft=null;this.original=null;this.dirty=!1;this.validation=null;this.validating=!1;this.validateError=null;this.loadError=null;this.stale=!1;this.saving=!1;this.balance=null;this.loadedId=null;this.tracker=null;this.candidate=null;this.loadSequence=0;this.previewSequence=0;this.unsubscribe=null;this.subscribing=!1;this.seenHass=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=r,r.addController(this),this.validator=new Ie({request:e=>(this.validating=!0,this.changed(),ei(this.host.hass,this.host.serviceId,ar(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()}})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??ke()}hostConnected(){this.host.hass&&this.subscribe()}hostUpdate(){this.host.hass!==this.seenHass&&this.host.hass&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenHass=this.host.hass}hostDisconnected(){this.validator.cancel();let r=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,r&&Promise.resolve(r()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.draft=null,this.original=null,this.dirty=!1,this.validation=null,this.validating=!1,this.validateError=null,this.stale=!1,this.balance=null,this.tracker=null,this.candidate=null,this.changed()}async load(){let r=this.host.serviceId,e=++this.loadSequence;this.loadedId=r,this.validator.cancel(),this.loadError=null,this.changed();try{let[n,i]=await Promise.all([Qr(this.host.hass,r),Ht(this.host.hass).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=n,this.balance=tn(i?.services?.find(o=>o.service_id===r)?.balance),this.original=Xi(n.data),this.draft=this.original,this.dirty=!1,this.validation=null,this.validateError=null,this.validating=!1,this.stale=!1,this.candidate=null,this.tracker=new vn(n.revision),this.changed(),!0)}catch(n){return e!==this.loadSequence||(this.loadError=n??new Error("unknown"),this.changed()),!1}}setDraft(r){this.draft=r,this.candidate=null,this.dirty=Gi(this.original,r),this.dirty?this.validator.schedule(r):(this.validator.cancel(),this.validation=null,this.validating=!1),this.changed()}check(r){this.candidate=r,this.validator.schedule(r)}dropCandidate(){let r=this.candidate!==null;this.candidate=null,!(!r||!this.draft)&&(this.dirty?this.validator.schedule(this.draft):(this.validator.cancel(),this.validation=null,this.validating=!1,this.changed()))}discard(){this.validator.cancel(),this.validation=null,this.validating=!1,this.draft=this.original,this.dirty=!1,this.changed()}markStale(){this.stale=!0,this.changed()}async preview(){if(!this.draft)return null;let r=++this.previewSequence;try{let e=await this.validator.now(this.draft);return this.validating=!1,this.changed(),r===this.previewSequence?{result:e}:null}catch(e){return this.validating=!1,this.changed(),r===this.previewSequence?{result:null,error:e??new Error("unknown")}:null}}async save(){if(!this.draft||!this.tracker||this.saving)return{kind:"skipped"};let r=this.tracker;this.saving=!0,this.changed(),r.startSave();try{let e=await ti(this.host.hass,this.host.serviceId,ar(this.draft),r.revision);return e.saved?(r.saved(e.revision),{kind:"saved",stale:r.isStale}):(r.failed()&&(this.stale=!0),this.validation=e,{kind:"invalid",result:e})}catch(e){return On(e)==="stale"?(r.rejectedStale(),this.stale=!0,{kind:"stale"}):(r.failed()&&(this.stale=!0),this.draft&&this.validator.schedule(this.draft),{kind:"failed",error:e??new Error("unknown")})}finally{this.saving=!1,this.changed()}}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let r=await ii(this.host.hass,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.markStale()});this.host.isConnected&&this.subscribing?(this.unsubscribe=r,this.subscribeFailures=0):Promise.resolve(r()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let r=Math.min(Ca*2**this.subscribeFailures,Sa);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.hass&&this.subscribe()},r)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let r=this.host.hass?.connection;!r||r===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),r.addEventListener?.("ready",this.onReady),this.readyConnection=r)}};function Xo(t,r,e){let n=(t.contracts[r]?.bills??[])[e];if(!n)return null;let i=gn(t,r,n);if(i.state!=="ready"||i.contract===null||!i.advance)return null;let{data:o,ref:s}=be(t,{kind:"advance",contract:i.contract,index:-1},i.advance);return{data:o,ref:s,contract:i.contract}}function Jo(t,r,e){let n=t.contracts[r];return!!(n?.contract_id&&(n.bills??[])[e])}async function Zo(t,r,e,n,i){let o=e.contracts[n],s=(o.bills??[])[i];try{let a=fn(await Vt(t,r,o.contract_id,$r(s)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function Qo(t,r){let e=t.t,n=t.draft,i=n.contracts[r.ref.contract??-1];return l`<household-contracts-bill-form
    .hass=${r.hass}
    .serviceId=${r.serviceId}
    .contractId=${i?.contract_id??null}
    .item=${r.item}
    .context=${{category:n.category,gasUnit:r.gasUnit}}
    .findings=${r.findings}
    .t=${e}
    .locale=${t.locale}
    .decimalSign=${r.decimalSign}
    .currency=${t.currency}
    .unit=${ln(n.category,r.gasUnit)}
    .today=${t.today}
    .heading=${r.heading}
    .submitLabel=${e("action.apply")}
    @hc-form-input=${r.onInput}
    @hc-form-submit=${r.onSubmit}
    @hc-form-cancel=${r.onClose}
  ></household-contracts-bill-form>`}function es(t,r,e,n,i){let o=t.t,s={kind:"bill",contract:r,index:e},a=()=>n.error?l`<p class="error-text" role="alert">${B(n.error,o,hn)}</p>`:n.findings?l`<p class="error-text" role="alert">${o("billing.compare.invalid")}</p>
        <ul>${n.findings.map(c=>l`<li>${c.message||c.code}</li>`)}</ul>`:n.result?l`<household-contracts-bill-comparison
      .view=${n.result}
      .category=${t.draft.category}
      .t=${o}
      .locale=${t.locale}
      .currency=${t.currency}
    ></household-contracts-bill-comparison>`:l`<p class="muted" role="status">${o("billing.status.comparing")}</p>`;return l`<household-contracts-dialog open wide .heading=${o("billing.compare.heading",{bill:t.describe(s)})} .t=${o} @hc-dialog-cancel=${i}>
    ${a()}
    <button slot="footer" class="primary" @click=${i}>${o("billing.action.close")}</button>
  </household-contracts-dialog>`}var At=8,Ea=0,kr=class extends R{constructor(){super();this.uid=`m${Ea+=1}`;this.focusOnOpen="first";this.onOutside=e=>{e.composedPath().includes(this)||this.close(!1)};this.onViewport=()=>this.close(!1);this.items=[],this.label="",this.open=!1}static{this.properties={items:{attribute:!1},label:{type:String},open:{state:!0}}}static{this.styles=[I,w`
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
        max-width: min(320px, calc(100vw - ${2*At}px));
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
      >${F(Oi)}</button>
      <div
        id="${this.uid}-menu"
        class="popup"
        role="menu"
        aria-label=${this.label}
        popover=${e?"manual":m}
        ?hidden=${!this.open}
        @keydown=${this.onMenuKey}
      >
        ${this.items.map((n,i)=>{let o=n.disabled&&n.reason?`${this.uid}-r${i}`:null;return l`<button
            type="button"
            role="menuitem"
            class=${n.danger?"danger":""}
            tabindex="-1"
            aria-disabled=${n.disabled?"true":"false"}
            aria-describedby=${o??m}
            @click=${()=>this.choose(n)}
          >
            <span class="item-label">${n.label}</span>
            ${o?l`<span class="reason" id=${o}>${n.reason}</span>`:m}
          </button>`})}
      </div>`}updated(e){if(!e.has("open"))return;let n=this.popup();if(n)if(this.open){n.showPopover&&!n.matches(":popover-open")&&n.showPopover(),this.place(n);let i=this.menuItems();(this.focusOnOpen==="last"?i[i.length-1]:i[0])?.focus(),window.addEventListener("pointerdown",this.onOutside,!0),window.addEventListener("resize",this.onViewport),window.addEventListener("scroll",this.onViewport,!0)}else n.hidePopover&&n.matches(":popover-open")&&n.hidePopover(),this.unlisten()}disconnectedCallback(){this.unlisten(),super.disconnectedCallback()}unlisten(){window.removeEventListener("pointerdown",this.onOutside,!0),window.removeEventListener("resize",this.onViewport),window.removeEventListener("scroll",this.onViewport,!0)}popup(){return this.renderRoot.querySelector(".popup")}trigger(){return this.renderRoot.querySelector(".trigger")}menuItems(){return[...this.renderRoot.querySelectorAll('[role="menuitem"]')]}place(e){let n=this.trigger()?.getBoundingClientRect();if(!n)return;let i=e.offsetWidth,o=e.offsetHeight,s=Math.max(At,Math.min(n.right-i,window.innerWidth-i-At)),a=n.bottom+4,c=a+o>window.innerHeight-At?Math.max(At,n.top-o-4):a;e.style.left=`${Math.round(s)}px`,e.style.top=`${Math.round(c)}px`}toggle(){this.open?this.close(!0):this.show("first")}show(e){this.focusOnOpen=e,this.open=!0}close(e){this.open&&(this.open=!1,e&&this.trigger()?.focus())}choose(e){e.disabled||(this.close(!0),e.run())}onTriggerKey(e){(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.show(e.key==="ArrowUp"?"last":"first"))}onMenuKey(e){let n=this.menuItems(),i=n.indexOf(this.renderRoot.querySelector('[role="menuitem"]:focus')),o=-1;switch(e.key){case"ArrowDown":o=(i+1)%n.length;break;case"ArrowUp":o=(i-1+n.length)%n.length;break;case"Home":o=0;break;case"End":o=n.length-1;break;case"Escape":e.preventDefault(),e.stopPropagation(),this.close(!0);return;case"Tab":this.close(!1);return;default:return}e.preventDefault(),n[o]?.focus()}};D("household-contracts-menu",kr);function le(t,r,e=[]){let n=t.t;return[{label:n("action.edit"),run:()=>t.open(r)},...e,{label:n("action.delete"),run:()=>t.ask({type:"delete",ref:r}),danger:!0}]}function ee(t,r){return`${t.t("common.actions")}: ${t.describe(r)}`}function $n(t,r){return t.length?l`<household-contracts-menu .items=${t} label=${r}></household-contracts-menu>`:m}function te(t,r,e){return t.narrow?Ta(e):Ra(t,r,e)}function Ra(t,r,e){return l`<div class="table-wrap"><table>
    <thead><tr>
      ${r.map(n=>l`<th class=${n.num?"num":""}>${n.hidden?l`<span class="visually-hidden">${n.label}</span>`:n.label}</th>`)}
      <th><span class="visually-hidden">${t.t("common.actions")}</span></th>
    </tr></thead>
    <tbody>
      ${e.map(n=>l`<tr class=${n.cls}>
        ${n.cells.map((i,o)=>{let a=o===n.cells.length-1&&n.span?n.span:1;return l`<td class=${r[o]?.num?"num":""} colspan=${a>1?a:m}>${i}</td>`})}
        <td class="actions-cell">${$n(n.actions,n.actionsLabel)}</td>
      </tr>`)}
    </tbody>
  </table></div>`}function Ta(t){return l`<ul class="cards">
    ${t.map(r=>{let e=l`<span class="card-primary">${r.primary}</span>
        ${r.secondary?l`<span class="card-secondary">${r.secondary}</span>`:m}`;return l`<li class="list-card ${r.cls}">
        ${r.open?l`<button type="button" class="card-main" @click=${r.open}>${e}</button>`:l`<div class="card-main">${e}</div>`}
        ${$n(r.actions,r.actionsLabel)}
      </li>`})}
  </ul>`}function dt(t){return me(t.supplier,t.tariff)}function xn(t){return t.state?t.state:t.completed?"completed":"open"}function A(t,r){return l`<div><dt>${t}</dt><dd>${r}</dd></div>`}function Ae(t,r){return t.map((e,n)=>({key:r(e)??"",index:n})).sort((e,n)=>e.key<n.key?-1:e.key>n.key?1:e.index-n.index).map(e=>e.index)}function ce(t,r,e=!1){return[pn(r,t)?"has-findings":"",e?"inactive":""].join(" ").trim()}function ne(t,r,e,n,i){return l`<div class="section-head">
    <h3 id=${r}>${e}</h3>
    ${n?l`<button class="small" @click=${n}>${i??t.t("action.add")}</button>`:m}
  </div>`}function ts(t,r,e,n){let i=t.t,o=t.draft?rn(t.draft,t.today)===e:!1;return l`<div class="section" role="region" aria-labelledby="bi-h">
    ${ne(t,"bi-h",i("section.billing"))}
    <dl class="terms">
      ${A(i("field.billing_first_end"),r.billing_first_end?v(r.billing_first_end,t.locale):i("billing.from_start"))}
      ${A(i("field.billing_months"),String(r.billing_months??12))}
      ${A(i("billing.last_day"),J(r)?v(J(r),t.locale):i("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${()=>t.open({kind:"contract",index:e},!1,void 0,["billing"])}>${i("action.edit_billing")}</button></div>
    ${o&&t.balance?Ma(t,t.balance):m}
    ${Da(t,r,e,n)}
  </div>`}function Ma(t,r){let e=t.t,n=t.locale,i=t.currency,o=t.draft?.category??"other",s=at(xr(r.balance),o);return l`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${e("billing.balance.title")}</h4>
      ${r.warning?l`<span class="badge warning">${e(`billing.warning.${r.warning}`)}</span>`:m}
    </div>
    <dl class="terms">
      ${A(e("billing.balance.expected"),`${N(r.balance,i,n)}${s?` (${e(`billing.direction.${s}`)})`:""}`)}
      ${A(e("billing.balance.range"),r.low!==null&&r.high!==null?e("billing.balance.between",{low:N(r.low,i,n),high:N(r.high,i,n)}):e("billing.balance.no_range"))}
      ${A(e("billing.balance.period"),`${v(r.periodStart,n)} – ${v(r.periodEnd,n)}`)}
      ${A(e("billing.balance.advances"),T(r.advances,i,n))}
      ${A(e("billing.balance.threshold"),r.threshold===null?e("billing.balance.warning_off"):T(r.threshold,i,n))}
      ${A(e("billing.balance.drift"),r.drift===null?e("billing.balance.no_drift"):we(r.drift,n)||"0 %")}
      ${A(e("billing.balance.projection"),`${e(`billing.projection.${r.projection??"unavailable"}`)}${r.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`)}
    </dl>
    <p class="muted fine-print">${e("billing.balance.note")}</p>
  </div>`}function Da(t,r,e,n){let i=t.t,o=t.draft,s=r.bills??[];if(!Do(r)&&s.length===0)return m;let a=Ao(o,e,t.result?.billing_periods??[],t.result?.deadlines??[]),c=t.locale,d=t.currency,u=(g="")=>t.open({kind:"bill",contract:e,index:-1},!0,{period_end:g,total:""}),p=(g,h,$,x)=>{let C=s[g],Y={kind:"bill",contract:e,index:g},re=at(xr(C.balance),o.category),S=!(C.balance===null||C.balance===void 0||C.balance===""),q=S?T(String(C.balance).replace(/^-/,""),d,c,6):"–",y=re?i(`billing.direction.${re}`):"",E=T(C.total,d,c,6),{items:k,badge:U}=Ia(t,e,g),Pr=x?l`<span class="badge warning">${i("billing.bills.unmatched")}</span>`:m;return{key:`b${g}`,cls:ce(Y,n),cells:[l`${h} ${Pr}`,l`${$} ${U}`,E,S?l`${q}${re?l`<br /><span class="muted">${y}</span>`:m}`:"–"],primary:`${h} · ${E}`,secondary:l`${$}${S?` · ${i("billing.bills.balance")} ${q}${y?` ${y}`:""}`:""} ${Pr} ${U}`,open:()=>t.open(Y),actions:k,actionsLabel:ee(t,Y)}},f=[...a.periods.map(g=>{let h=`${v(g.start,c)} – ${v(g.end,c)}`,$=g.check?i(`deadline_state.${g.check}`):"–";if(g.bill!==null)return p(g.bill,h,$,!1);let x=l`<span class="muted">${i("billing.bills.no_bill")}</span>`;return{key:`p${g.end}`,cls:"",cells:[h,$,x],span:2,primary:h,secondary:l`${$} · ${x}`,actions:[{label:i("billing.action.record"),run:()=>u(g.end)}],actionsLabel:`${i("common.actions")}: ${h}`}}),...a.unmatched.map(g=>p(g,i("billing.bills.ending",{date:v(s[g].period_end,c)}),"–",!0))];return l`<div class="subsection" role="group" aria-labelledby="bills-h">
    <div class="section-head">
      <h4 id="bills-h">${i("billing.bills.title")}</h4>
      <button class="small" @click=${()=>u()}>${i("billing.action.record")}</button>
    </div>
    ${f.length===0?l`<p class="muted flush">${i("billing.bills.none")}</p>`:te(t,[{label:i("billing.bills.period")},{label:i("billing.bills.check")},{label:i("billing.bills.total"),num:!0},{label:i("billing.bills.balance"),num:!0}],f)}
    ${a.unmatched.length?l`<p class="muted fine-print">${i("billing.bills.unmatched_hint")}</p>`:m}
  </div>`}function Ia(t,r,e){let n=t.t,i=t.draft,o=i.contracts[r],s=(o.bills??[])[e],a={kind:"bill",contract:r,index:e},c=gn(i,r,s),d=[{label:n("billing.action.compare"),run:()=>t.compare(r,e),disabled:!o.contract_id,reason:o.contract_id?void 0:n("billing.status.contract_unsaved")}];c.state!=="none"&&d.push({label:n("billing.action.take"),run:()=>t.takeAdvance(r,e),disabled:c.state!=="ready",reason:c.state==="no_contract"?n("billing.take.no_contract"):c.state==="taken"?n("billing.take.taken"):void 0});let u=c.state==="taken"?l`<span class="badge success">${n("billing.take.taken")}</span>`:c.state==="no_contract"?l`<span class="badge">${n("billing.take.no_contract_short")}</span>`:m;return{items:le(t,a,d),badge:u}}function ns(t,r){if(r.kind!=="bill_check"||xn(r)!=="open"||!t.draft)return[];let e=Fo(t.draft,r),n=Io(r);return e===null||!n||(t.draft.contracts[e].bills??[]).some(i=>i.period_end===n)?[]:[{label:t.t("billing.action.record"),run:()=>{t.select(e),t.open({kind:"bill",contract:e,index:-1},!0,{period_end:n,total:""})}}]}function rs(t,r,e,n){let i=t.t,o={kind:"contract",index:e},s=t.locale,a=d=>d?`${d.number} ${i(d.number===1?`unit_one.${d.unit}`:`unit.${d.unit}`)}`:"–",c=r.first_term_end?v(r.first_term_end,s):r.minimum_term?r.minimum_term===1?i("contract.month_one"):i("contract.months",{count:r.minimum_term}):"–";return l`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${dt(r)}</h2>
        <span class="muted">${r.contract_key??i("contract.new_key")}</span>
        ${pn(n,o)?l` <span class="badge error">${i("findings.badge")}</span>`:m}
        ${r.outcome?l` <span class="badge">${i(`outcome.${r.outcome}`)}</span>`:m}
      </div>
      <div class="actions">
        <button @click=${()=>t.open(o)}>${i("action.edit_contract")}</button>
        ${$n([{label:i("action.follow_up"),run:()=>t.followUp(e)},{label:i("action.delete_contract"),run:()=>t.ask({type:"delete",ref:o}),danger:!0}],ee(t,o))}
      </div>
    </div>
    <dl class="terms">
      ${A(i("field.start"),v(r.start,s))}
      ${A(i("field.end"),r.end?v(r.end,s):i("contract.open_ended"))}
      ${A(i("field.renewal"),i(`option.renewal.${r.renewal}`))}
      ${A(i("contract.term"),c)}
      ${A(i("field.notice_period"),a(r.notice_period))}
      ${r.renewal==="indefinite"?A(i("field.renewal_notice"),a(r.renewal_notice)):m}
      ${r.renewal==="fixed"?A(i("field.renewal_months"),String(r.renewal_months??"–")):m}
      ${A(i("contract.guarantee"),r.guarantee_until?`${r.guarantee_type?i(`option.guarantee_type.${r.guarantee_type}`)+", ":""}${i("common.until_date",{date:v(r.guarantee_until,s)})}`:"–")}
      ${A(i("field.special_preset"),r.special_preset?i(`option.special_preset.${r.special_preset}`):i("option.category_default"))}
      ${r.source_ref?A(i("field.source_ref"),r.source_ref):m}
    </dl>
    ${Aa(t,r,e,n)} ${Fa(t,r,e,n)}
    ${Pa(t,r,e,n)} ${La(t,r,e,n)}
    ${ts(t,r,e,n)}
  </section>`}function Aa(t,r,e,n){let i=t.t,o=t.draft?.tax_periods??[],s=t.locale,a=Ae(r.price_periods,c=>c.valid_from).map(c=>{let d=r.price_periods[c],u={kind:"price_period",contract:e,index:c},p=Ki(r,d.valid_from),f=tt(o,d.valid_from),g=p?l`<span class="badge">${i("common.inactive")}</span>`:m,h=d.components.map(x=>{let C=Ee(x,f);return{label:`${x.kind==="other_fixed"&&x.label?x.label:i(`option.component_kind.${x.kind}`)}, ${i(`option.basis.${x.basis}`)}`,gross:C.gross===null?"–":z(C.gross,s),net:C.net===null?"–":z(He(C.net),s),untaxed:x.taxed===!1}}),$=`${v(d.valid_from,s)} – ${d.valid_to?v(d.valid_to,s):"…"}`;return{key:String(c),cls:ce(u,n,p),cells:[l`${v(d.valid_from,s)} ${g}`,d.valid_to?v(d.valid_to,s):"–",l`<ul class="components">
          ${h.map(x=>l`<li>${x.label}: ${i("price.gross")} ${x.gross} / ${i("price.net")} ${x.net}
            ${x.untaxed?l`<span class="badge">${i("price.untaxed")}</span>`:m}</li>`)}
        </ul>`],primary:$,secondary:l`${h.map((x,C)=>l`${C?l`<br />`:m}${x.label}: ${x.gross} ${i("price.gross_short")}${x.untaxed?` (${i("price.untaxed")})`:""}`)}
        ${p?l`<br />${g}`:m}`,open:()=>t.open(u),actions:le(t,u,[{label:i("action.copy"),run:()=>t.ask({type:"copy_period",ref:u})}]),actionsLabel:ee(t,u)}});return l`<div class="section" role="region" aria-labelledby="pp-h">
    ${ne(t,"pp-h",i("section.price_periods"),()=>t.open({kind:"price_period",contract:e,index:-1},!0),i("action.add_price_period"))}
    ${a.length===0?l`<p class="muted">${i("common.none")}</p>`:te(t,[{label:i("field.valid_from")},{label:i("field.valid_to")},{label:i("field.components")}],a)}
  </div>`}function Fa(t,r,e,n){let i=t.t,o=t.locale,s=Ae(r.notices,a=>a.effective).map(a=>{let c=r.notices[a],d={kind:"notice",contract:e,index:a},u=c.special_cancellation===!0?i("option.yes"):c.special_cancellation===!1?i("option.no"):i("option.default");return{key:String(a),cls:ce(d,n),cells:[v(c.received,o),v(c.effective,o),i(`option.kind.${c.kind}`),u],primary:`${i("field.effective")} ${v(c.effective,o)}`,secondary:`${i("field.received")} ${v(c.received,o)} · ${i(`option.kind.${c.kind}`)} · ${i("field.special_cancellation")}: ${u}`,open:()=>t.open(d),actions:le(t,d),actionsLabel:ee(t,d)}});return l`<div class="section" role="region" aria-labelledby="no-h">
    ${ne(t,"no-h",i("section.notices"),()=>t.open({kind:"notice",contract:e,index:-1},!0),i("action.add_notice"))}
    ${s.length===0?l`<p class="muted">${i("common.none")}</p>`:te(t,[{label:i("field.received")},{label:i("field.effective")},{label:i("field.kind")},{label:i("field.special_cancellation")}],s)}
  </div>`}function Pa(t,r,e,n){let i=t.t,o=t.currency,s=t.locale,a=Ae(r.bonuses,c=>c.expected).map(c=>{let d=r.bonuses[c],u={kind:"bonus",contract:e,index:c},p=T(d.amount,o,s,6),f=d.received?v(d.received,s):l`<span class="badge warning">${i("bonus.pending")}</span>`;return{key:String(c),cls:ce(u,n),cells:[d.label,p,v(d.expected,s),f],primary:`${d.label} · ${p}`,secondary:d.received?`${i("field.expected")} ${v(d.expected,s)} · ${i("field.received")} ${v(d.received,s)}`:l`${i("field.expected")} ${v(d.expected,s)} ${f}`,open:()=>t.open(u),actions:le(t,u),actionsLabel:ee(t,u)}});return l`<div class="section" role="region" aria-labelledby="bo-h">
    ${ne(t,"bo-h",i("section.bonuses"),()=>t.open({kind:"bonus",contract:e,index:-1},!0),i("action.add_bonus"))}
    ${a.length===0?l`<p class="muted">${i("common.none")}</p>`:te(t,[{label:i("field.label")},{label:i("field.amount"),num:!0},{label:i("field.expected")},{label:i("field.received")}],a)}
  </div>`}function La(t,r,e,n){let i=t.t,o=t.currency,s=t.locale,a=Ae(r.advances,c=>c.valid_from).map(c=>{let d=r.advances[c],u={kind:"advance",contract:e,index:c},p=Wi(r,d),f=T(d.amount,o,s,6),g=i(`option.interval_months.${d.interval_months??1}`),h=l`${d.in_arrears?l`<span class="badge">${i("advance.in_arrears")}</span>`:m}
      ${p?l`<span class="badge">${i("common.inactive")}</span>`:m}`;return{key:String(c),cls:ce(u,n,p),cells:[v(d.valid_from,s),f,g,h],primary:`${i("common.from_date",{date:v(d.valid_from,s)})} · ${f}`,secondary:l`${g} ${h}`,open:()=>t.open(u),actions:le(t,u),actionsLabel:ee(t,u)}});return l`<div class="section" role="region" aria-labelledby="ad-h">
    ${ne(t,"ad-h",i("section.advances"),()=>t.open({kind:"advance",contract:e,index:-1},!0),i("action.add_advance"))}
    ${a.length===0?l`<p class="muted">${i("common.none")}</p>`:te(t,[{label:i("field.first_instalment")},{label:i("field.amount"),num:!0},{label:i("field.interval_months")},{label:i("common.state"),hidden:!0}],a)}
  </div>`}function is(t,r,e,n){if(r)return l`<p class="error-text" role="alert">${B(r,e)}</p>`;if(!t)return l`<p class="muted" role="status">${e("status.checking")}</p>`;let i=t.findings??[],o=t.changes??[],s=t.deadlines??{},a=t.gaps??[],c=(d,u)=>u&&u.length?l`<h3>${d}</h3><ul>${u.map(p=>l`<li>${v(p.date,n)}: ${p.title??e(`deadline_kind.${p.kind}`)}</li>`)}</ul>`:m;return l`
      ${i.length?l`<p class="error-text" role="alert">${e("preview.invalid",{count:i.length})}</p>
            <ul>${i.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:m}
      <h3>${e("preview.changes")}</h3>
      ${o.length?l`<ul>${o.map(d=>l`<li>${e(`change.${d.change}`)}: ${e(`kind.${d.type}`)}
              ${d.type==="contract"?d.id:d.contract_key?`(${d.contract_key})`:d.type==="tax_period"||d.type==="conversion_period"?v(d.id,n):""}</li>`)}</ul>`:l`<p class="muted">${e("preview.no_changes")}</p>`}
      ${c(e("preview.deadlines_added"),s.added)}
      ${c(e("preview.deadlines_changed"),s.changed)}
      ${c(e("preview.deadlines_removed"),s.removed)}
      ${a.length?l`<h3>${e("preview.gaps")}</h3><ul>${a.map(d=>l`<li>${e(`gap.${d.kind}`)}: ${v(d.first,n)} – ${d.last?v(d.last,n):e("contract.open_ended")}</li>`)}</ul>`:m}
    `}function os(t,r){let e=t.t,n=t.draft?.tax_periods??[],i=Ae(n,o=>o.valid_from).map(o=>{let s=n[o],a={kind:"tax_period",index:o},c=`${z(s.rate,t.locale)} %`;return{key:String(o),cls:ce(a,r),cells:[v(s.valid_from,t.locale),c],primary:`${e("common.from_date",{date:v(s.valid_from,t.locale)})} · ${c}`,open:()=>t.open(a),actions:le(t,a),actionsLabel:ee(t,a)}});return l`<section class="card section" aria-labelledby="tax-h">
    ${ne(t,"tax-h",e("section.tax_periods"),()=>t.open({kind:"tax_period",index:-1},!0),e("action.add_tax_period"))}
    ${i.length===0?l`<p class="muted">${e("common.none")}</p>`:te(t,[{label:e("field.valid_from")},{label:e("field.rate"),num:!0}],i)}
  </section>`}function ss(t,r){let e=t.t,n=t.draft,i=n.conversion_periods??[],o=t.result?.gas_unit;if(n.category!=="gas"||o!=="m³"&&i.length===0)return m;let s=Ae(i,a=>a.valid_from).map(a=>{let c=i[a],d={kind:"conversion_period",index:a},u=z(c.calorific_value,t.locale),p=z(c.z_number,t.locale);return{key:String(a),cls:ce(d,r),cells:[v(c.valid_from,t.locale),u,p],primary:e("common.from_date",{date:v(c.valid_from,t.locale)}),secondary:`${e("field.calorific_value")} ${u} · ${e("field.z_number")} ${p}`,open:()=>t.open(d),actions:le(t,d),actionsLabel:ee(t,d)}});return l`<section class="card section" aria-labelledby="conv-h">
    ${ne(t,"conv-h",e("section.conversion_periods"),()=>t.open({kind:"conversion_period",index:-1},!0),e("action.add_conversion_period"))}
    ${s.length===0?l`<p class="muted">${e("common.none")}</p>`:te(t,[{label:e("field.valid_from")},{label:e("field.calorific_value"),num:!0},{label:e("field.z_number"),num:!0}],s)}
  </section>`}function as(t){let r=t.t,e=t.locale,i=(t.result?.deadlines??[]).map((o,s)=>{let a=xn(o),c=o.overdue&&a==="open"?l`<span class="badge error">${r("deadline.overdue")}</span>`:m,d=Oa(o),u=d?l`<span class="badge warning">${r(`billing.warning.${d}`)}</span>`:m,p=r(`deadline_kind.${o.kind}`),f=`${r(`deadline_state.${a}`)}${o.decision?`, ${r(`outcome.${o.decision}`)}`:""}`,g=o.remind_on?v(o.remind_on,e):"–",h=v(o.date,e);return{key:String(s),cls:a!=="open"?"inactive":"",cells:[l`${h} ${c}`,l`${p} ${u}`,o.contract_key??"–",g,f],primary:l`${h} · ${p}`,secondary:l`${f}${o.remind_on?` · ${r("deadline.remind_on")} ${g}`:""}${o.contract_key?` · ${o.contract_key}`:""} ${c} ${u}`,actions:ns(t,o),actionsLabel:`${r("common.actions")}: ${p} ${h}`}});return l`<section class="card section" aria-labelledby="dl-h">
    ${ne(t,"dl-h",r("section.deadlines"))}
    <p class="muted">${r("deadlines.read_only")}</p>
    ${t.dirty?l`<p class="muted">${r("deadlines.saved_state")}</p>`:m}
    ${i.length===0?l`<p class="muted">${r("common.none")}</p>`:te(t,[{label:r("deadline.date")},{label:r("deadline.kind")},{label:r("deadline.contract")},{label:r("deadline.remind_on")},{label:r("deadline.state")}],i)}
  </section>`}function Oa(t){let r=t.balance_direction;return t.kind==="advance_check"&&(r==="shortfall"||r==="surplus")?r:null}var cs=["term","guarantee","billing","outcome","reminders","source"],Ba=" · ";function Cr(t,r){let e=r,n=(e?.number??"").trim();if(!n)return null;let i=e?.unit||"months";return`${n} ${t(n==="1"?`unit_one.${i}`:`unit.${i}`)}`}function ls(t,r){return r.trim()==="1"?t("contract.month_one"):t("contract.months",{count:r.trim()})}function ds(t,r,e,n){let i=a=>String(r[a]??"").trim(),o=a=>v(i(a),n),s=[];switch(t){case"term":{i("renewal")&&s.push(e(`option.renewal.${i("renewal")}`)),i("first_term_end")?s.push(e("common.until_date",{date:o("first_term_end")})):i("minimum_term")&&s.push(ls(e,i("minimum_term")));let a=Cr(e,r.notice_period);a&&s.push(e("summary.notice",{period:a}));break}case"guarantee":{let a=i("guarantee_type")?e(`option.guarantee_type.${i("guarantee_type")}`):"";i("guarantee_until")?s.push([a,e("common.until_date",{date:o("guarantee_until")})].filter(Boolean).join(" ")):s.push(a||e("summary.no_guarantee")),i("special_preset")&&s.push(e(`option.special_preset.${i("special_preset")}`));break}case"billing":i("billing_months")&&s.push(e("summary.billing_every",{period:ls(e,i("billing_months"))})),s.push(i("billing_first_end")?e("summary.first_end",{date:o("billing_first_end")}):e("billing.from_start"));break;case"outcome":s.push(i("outcome")?e(`option.outcome.${i("outcome")}`):e("option.not_set"));break;case"reminders":{let a=r.lead_days??{},c=Object.values(a).filter(d=>String(d??"").trim()!=="").length;s.push(c===0?e("summary.default"):e("summary.lead_days",{count:c}));break}case"source":s.push(i("source_ref")||e("summary.none"));break}return s.join(Ba)}function us(t,r=Ne(t)[0]){return{kind:t,basis:r,taxed:!0,label:"",mode:"gross",text:"",edited:!0,open:!0}}function ps(t,r,e){let n=r===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:n,text:sr(t,n,r).replace(".",e),edited:!1}}function Sr(t){return{...t.original,kind:t.kind,basis:t.basis,taxed:t.taxed,label:t.kind==="other_fixed"&&t.label.trim()?t.label.trim():null}}function Ft(t,r){let e=Sr(t);return t.edited===!1?e:no(e,t.mode,t.text,r)}function Er(t,r){let e=Ft(t,r);if(!e)return null;let n=Ee(e,r);return t.mode==="gross"?n.net:n.gross}function _n(t,r,e,n){if(t.mode===r)return t;let i=Er(t,e);return{...t,mode:r,text:i===null?t.text:He(i).replace(".",n)}}function ms(t){return t.text.trim()===""?"required":Re(t.text).problem}function hs(t,r){let e=ue(t);return e.includes(r)?e:[...e,r]}function fs(t,r){let e=Ne(t);return e.includes(r)?e:[...e,r]}function Na(t,r,e,n,i){let o=t.kind==="other_fixed"&&t.label.trim()?t.label.trim():e(`option.component_kind.${t.kind}`),s=Ft(t,r),a="–";if(s){let d=Ee(s,r),u=t.mode==="net"||!t.taxed?d.net:d.gross;u!==null&&(a=T(He(u),i,n,6))}let c=t.taxed?e(t.mode==="gross"?"price.gross":"price.net"):e("price.untaxed");return[o,e(`option.basis.${t.basis}`),`${a} ${c}`].join(" · ")}function wn(t){let r=t.t;return l`<div class="components-list">
    ${t.rows.map((e,n)=>{let i=t.idOf(n),o=t.messagesOf(n),s=o.amountInvalid||o.own.length>0||o.found.length>0,a=!!e.open||s,c=Er(e,t.rate),d=u=>t.onChange(n,u);return l`<details
        class="component ${s?"has-problem":""}"
        ?open=${a}
        @toggle=${u=>{let p=u.currentTarget.open;p!==a&&d({open:p})}}
      >
        <summary>
          <span class="component-line">${Na(e,t.rate,r,t.locale,t.currency)}</span>${F(fe)}
        </summary>
        <div class="component-body" role="group" aria-label=${r("price.component_n",{n:n+1})}>
          <div class="component-grid">
            <div class="field">
              <label for="${i}-kind">${r("field.kind")}</label>
              <select
                id="${i}-kind"
                @change=${u=>{let p=u.target.value,f=Ne(p);d({kind:p,basis:f.includes(e.basis)?e.basis:f[0]})}}
              >
                ${hs(t.category,e.kind).map(u=>l`<option value=${u} ?selected=${e.kind===u}>${r(`option.component_kind.${u}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for="${i}-basis">${r("field.basis")}</label>
              <select id="${i}-basis" @change=${u=>d({basis:u.target.value})}>
                ${fs(e.kind,e.basis).map(u=>l`<option value=${u} ?selected=${e.basis===u}>${r(`option.basis.${u}`)}</option>`)}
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
            ${It({id:`${i}-mode`,label:r("field.entry_mode"),own:[],found:[],value:e.taxed?e.mode:"",disabled:!e.taxed,options:[["gross",r("price.gross_short")],["net",r("price.net_short")]],onChange:u=>t.onMode(n,u)})}
          </div>
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?l`${e.mode==="gross"?r("price.net"):r("price.gross")}:
                ${c===null?"–":z(He(c),t.locale)}`:r("price.untaxed")}</span
          >
          <details class="more" ?open=${e.kind==="other_fixed"}>
            <summary>${r("group.more")}${F(fe)}</summary>
            <div>
              <label class="check"
                ><input
                  type="checkbox"
                  id="${i}-taxed"
                  .checked=${e.taxed}
                  @change=${u=>d({taxed:u.target.checked})}
                />${r("field.taxed")}</label
              >
              ${e.kind==="other_fixed"?l`<div class="field">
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
          ${G(`${i}-amount-msg`,o.own,o.found)}
        </div>
      </details>`})}
  </div>`}var Ua=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation","source_ref"]),qa=new Set(["source_ref"]),Ha=0,Rr=class extends R{constructor(){super();this.uid=`f${Ha+=1}`;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new xe;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel="",this.heading="",this.wide=!1,this.openGroups=[],this.asking=!1}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},wide:{attribute:!1},openGroups:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0},asking:{state:!0}}}static{this.styles=[I,ae,w`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)){if(this.initialized=!0,this.groups=new xe(this.openGroups),this.values=io(this.kind,this.item,this.context.decimalSign),this.kind==="price_period"){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(n=>ps(n,e,this.context.decimalSign))}this.opened=this.snapshot()}}snapshot(){return JSON.stringify([this.values,this.rows.map(e=>[e.kind,e.basis,e.taxed,e.label,e.mode,e.text])])}get dirty(){return this.initialized&&this.snapshot()!==this.opened}rate(e){return tt(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:n}=oo(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),o=[];this.rows.forEach((s,a)=>{let c=s.edited===!1?null:ms(s);c&&n.push({field:`components[${a}].amount`,code:c}),o.push(Ft(s,i)??Sr(s))}),e.components=o}return{item:e,problems:n}}changed(){let{item:e,problems:n}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:n},bubbles:!0,composed:!0}));let i=this.dirty;i!==this.reportedDirty&&(this.reportedDirty=i,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:i},bubbles:!0,composed:!0})))}setValue(e,n){this.values={...this.values,[e]:n},this.changed()}submit(e){e.preventDefault(),this.submitted=!0;let{item:n,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:n},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return m;let e=this.t,n=this.submitted?this.build().problems:[],i=`${this.uid}-form`;return l`<household-contracts-dialog open .heading=${this.heading} .t=${e} ?wide=${this.wide} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${i} @submit=${this.submit} novalidate>
          ${this.renderMessages(this.findings.get(null)??[],[])} ${this.renderFields(n)}
        </form>
        <p class="muted dialog-hint">${e("dialog.draft_hint")}</p>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${i} class="primary">${this.submitLabel||e("action.apply")}</button>
      </household-contracts-dialog>
      ${this.asking?et(e,()=>this.asking=!1,()=>this.cancel()):m}`}renderFields(e){let n=this.t,i=sn[this.kind].filter(d=>!d.visible||d.visible(this.values)),o=[],s=[],a=()=>{s.length&&o.push(l`<div class="grid">${s}</div>`),s=[]};for(let d of i.filter(u=>!u.group))d.type==="components"?(a(),o.push(this.renderField(d,e))):s.push(this.renderField(d,e));a();let c=cs.filter(d=>i.some(u=>u.group===d)).map(d=>{let u=i.filter(f=>f.group===d),p=u.some(f=>this.hasMessages(f.name,e));return ct({id:d,title:n(`group.${d}`),summary:ds(d,this.values,n,this.context.locale),open:this.groups.isOpen(d,p),problem:p,onToggle:f=>{this.groups.set(d,f),this.requestUpdate()},content:l`<div class="grid">${u.map(f=>this.renderField(f,e))}</div>`})});return l`${o}${c}`}hasMessages(e,n){if(n.some(i=>i.field===e))return!0;for(let[i,o]of this.findings)if(o.length&&i!==null&&(i===e||i.startsWith(`${e}.`)||i.startsWith(`${e}[`)))return!0;return!1}messagesFor(e,n){return{server:this.findings.get(e)??[],own:n.filter(i=>i.field===e)}}renderMessages(e,n,i){return e.length===0&&n.length===0?m:l`<ul class="messages" id=${i??m} role="alert">
      ${n.map(o=>l`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${e.map(o=>l`<li>${o.message||o.code}</li>`)}
    </ul>`}renderField(e,n){let i=this.t,{server:o,own:s}=this.messagesFor(e.name,n),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:s.map(d=>i(`problem.${d.code}`)),found:o,help:Ua.has(e.name)?i(`help.${e.name}`):void 0,helpVisible:qa.has(e.name),helpLabel:i("action.help")},c=this.values[e.name];switch(e.type){case"components":return this.renderComponents(n);case"boolean":return jo({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:c===!0,onChange:d=>this.setValue(e.name,d)});case"select":case"tristate":return Wo({...a,value:String(c??""),options:this.optionsFor(e),onChange:d=>this.setValue(e.name,d)});case"duration":{let d=c??{number:"",unit:"months"};return bn({...a,number:d.number??"",unit:d.unit,units:Kt.map(u=>[u,i(`unit.${u}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:u=>this.setValue(e.name,{...d,...u})})}case"lead_days":{let d=c??{},u={...a,help:i("help.lead_days")},p=Me(u)?"true":"false";return l`<fieldset class="wide-field" aria-describedby=${Ke(u)}>
          <legend><span class="label-row">${u.label}${De(u)}</span></legend>
          <span class="hint" id="${u.id}-help" hidden>${u.help}</span>
          <div class="lead">
            ${Xe.map(f=>{let g=this.fieldId(`lead_${f}`);return l`<div class="field">
                <label for=${g}>${i(`deadline_kind.${f}`)}</label>
                <input
                  id=${g}
                  type="number"
                  min="0"
                  max=${3650}
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${p}
                  .value=${d[f]??""}
                  @input=${h=>this.setValue(e.name,{...d,[f]:h.target.value})}
                />
              </div>`})}
          </div>
          ${G(`${u.id}-msg`,u.own,u.found)}
        </fieldset>`}default:return lt({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(c??""),min:e.type==="date"?Ge:e.type==="integer"?e.min:void 0,max:e.type==="date"?Ye:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:d=>this.setValue(e.name,d)})}}optionsFor(e){let n=this.t;if(e.type==="tristate")return[["",n("option.default")],["yes",n("option.yes")],["no",n("option.no")]];if(e.name==="period_id"){let o=this.context.periods??[];return[["",n("option.none")],...o.filter(s=>s.period_id).map(s=>[s.period_id,n("notice.period_option",{from:s.valid_from})])]}let i=(e.options??[]).map(o=>[String(o),n(`option.${e.name}.${o}`)]);if(e.empty){let o=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",n(o)])}return i}setRow(e,n){let i=this.rows.slice();i[e]={...i[e],...n},this.rows=i,Object.keys(n).some(o=>o!=="open")&&this.changed()}switchMode(e,n){this.setRow(e,_n(this.rows[e],n,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,us(ue(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((n,i)=>i!==e),this.changed()}rowMessages(e,n){let i=`components[${e}]`,o=this.messagesFor(`${i}.amount`,n),s=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:o.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...s,...o.server],amountInvalid:o.own.length+o.server.length>0}}renderComponents(e){let n=this.t,i=this.rate(this.values),{server:o,own:s}=this.messagesFor("components",e);return l`<fieldset class="components">
      <legend>${n("field.components")}</legend>
      ${i===null?l`<p class="hint">${n("price.no_tax_rate")}</p>`:l`<p class="hint">${n("price.tax_rate",{rate:z(i,this.context.locale)})}</p>`}
      ${wn({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,currency:this.context.currency,t:n,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setRow(a,c),onMode:(a,c)=>this.switchMode(a,c),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${n("action.add_component")}</button>
      </div>
      ${this.renderMessages(o,s)}
    </fieldset>`}};D("household-contracts-item-form",Rr);var gs=w`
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
`;function bs(t,r){if(!t.current||t.months.length===0)return m;let{t:e,locale:n,currency:i}=r,o=$o(t),s=u=>T(u,i,n),a=u=>jt(u,i,n),c=o.left+o.plotWidth,d=o.top+o.plotHeight;return l`<figure class="chart">
    <figcaption><h3>${e("offer.chart.title")}</h3></figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      ${o.ticks.map(u=>H`<line class=${u.value===0?"axis":"grid"} x1=${o.left} x2=${c} y1=${u.y} y2=${u.y}></line>
          <text x=${o.left-6} y=${u.y+4} text-anchor="end">${a(u.value)}</text>`)}
      ${o.bonuses.map(u=>H`<line class="bonus" x1=${u.x} x2=${u.x} y1=${o.top} y2=${d}></line>`)}
      <path class="line" d=${Xt(o.points)}></path>
      ${o.bonuses.map(u=>{let p=o.points[t.months.findIndex(f=>f.month===u.month)];return p?H`<circle class="bonus-dot" cx=${p.x} cy=${p.y} r="3.5"></circle>`:m})}
      ${o.labels.map(u=>H`<text x=${u.x} y=${o.height-6} text-anchor="middle">${u.month}</text>`)}
    </svg>
    <ul class="legend">
      <li>
        <svg viewBox="0 0 18 12" aria-hidden="true"><path class="line" d="M1 6H17"></path></svg>${e("offer.chart.line")}
      </li>
      ${o.bonuses.length?l`<li>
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
        ${t.months.map(u=>l`<tr>
            <th scope="row">${u.last?e("offer.result.month_ref",{month:u.month,date:v(u.last,n)}):u.month}</th>
            <td>${s(u.current)}</td>
            <td>${s(u.offer)}</td>
            <td>${u.bonuses?s(u.bonuses):"–"}</td>
            <td>${N(u.cumulative,i,n)}</td>
          </tr>`)}
      </tbody>
      </table>
    </div>
  </figure>`}var Va=["minimum_term","renewal","notice_period","renewal_notice","renewal_months","guarantee_type","guarantee_months"],za=0,Tr=class extends R{constructor(){super();this.inputKey="";this.uid=`o${za+=1}`;this.groups=new xe;this.requested=null;this.initialized=!1;this.t=e=>e,this.locale="en",this.category="other",this.unit=null,this.meter=!1,this.taxPeriods=[],this.form=hr("other"),this.touched=new Set,this.result=null,this.resultKey="",this.findings=new Map,this.pending=!1,this.error=null,this.comparer=new Ie({request:e=>(this.requested=e,this.pending=!0,ri(this.hass,this.serviceId,e.offer,e.consumption)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=B(e,this.t,uo)},keyOf:e=>e.key})}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},category:{attribute:!1},unit:{attribute:!1},meter:{attribute:!1},taxPeriods:{attribute:!1},today:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},form:{state:!0},touched:{state:!0},result:{state:!0},resultKey:{state:!0},findings:{state:!0},pending:{state:!0},error:{state:!0}}}willUpdate(){!this.initialized&&this.category&&(this.initialized=!0,this.form=hr(this.category))}disconnectedCallback(){this.comparer.cancel(),super.disconnectedCallback()}static{this.styles=[I,Ce,se,ae,en,gs,w`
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
    `]}todayDate(){return this.today??ke()}change(e,n){this.form={...this.form,...e},this.touched.has(n)||(this.touched=new Set([...this.touched,n])),this.schedule()}schedule(){let{offer:e,consumption:n,problems:i}=cn(this.form,this.category),o=JSON.stringify([e,n]);if(this.inputKey=o,i.length>0){this.comparer.cancel(),this.pending=!1;return}if(o===this.comparer.answeredKey){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:o,offer:e,consumption:n})}onResult(e){this.pending=!1,this.error=null;let n=ho(e),i=this.requested?.key??"";if(!n.valid){this.findings=mo(n.findings);return}this.findings=new Map,this.result=n,this.resultKey=i}setComponent(e,n){let i=this.form.components.slice();i[e]={...i[e],...n},Object.keys(n).every(o=>o==="open")?this.form={...this.form,components:i}:this.change({components:i},`components[${e}].amount`)}setBonus(e,n,i){let o=this.form.bonuses.slice();o[e]={...o[e],...n},this.change({bonuses:o},`bonuses[${e}].${i}`)}rateDay(){return this.form.start||this.result?.switchDates.earliestStart||O(this.todayDate(),1)}take(){let e=this.result;if(!e?.contract)return;let n={contract:e.contract,contractKey:e.current?.contractKey??null,start:e.start};this.dispatchEvent(new CustomEvent("hc-offer-take",{detail:n,bubbles:!0,composed:!0}))}back(){this.dispatchEvent(new CustomEvent("hc-offer-back",{bubbles:!0,composed:!0}))}problems(){return cn(this.form,this.category).problems.filter(e=>this.touched.has(e.field)||e.code!=="required")}state(e,n,i){return{id:`${this.uid}-${e}`,label:n,own:i.filter(o=>o.field===e).map(o=>this.t(`problem.${o.code}`)),found:this.findings.get(e)??[],helpLabel:this.t("action.help")}}messages(e,n){let i=this.state(e,"",n);return G(`${i.id}-msg`,i.own,i.found)}invalid(e,n){return n.some(i=>i.field===e)||(this.findings.get(e)?.length??0)>0}input(e,n,i,o,s,a={}){let c=a.type==="date"?"date":a.decimal?"decimal":a.numeric?"integer":"text";return lt({...this.state(e,n,s),required:a.required,help:a.help,type:c,numberInput:a.type==="number",value:i,min:a.min,max:a.max,maxlength:c==="text"?100:void 0,onInput:o})}durationField(e,n){let i=this.t,o=this.form[e];return bn({...this.state(e,i(`field.${e}`),n),number:o.number,unit:o.unit,units:Kt.map(s=>[s,i(`unit.${s}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:s=>this.change({[e]:s},e)})}renderForm(e){let n=this.t,i=this.form,o=this.todayDate(),s=V(this.category),a=this.result?.switchDates.earliestStart,c=this.findings.get(null)??[];return l`<form class="section" novalidate @submit=${d=>d.preventDefault()}>
      ${c.length?l`<ul class="messages" role="alert">${c.map(d=>l`<li>${d.message||d.code}</li>`)}</ul>`:m}
      <div class="grid">
        ${this.input("supplier",n("field.supplier"),i.supplier,d=>this.change({supplier:d},"supplier"),e,{required:!0})}
        ${this.input("tariff",n("field.tariff"),i.tariff,d=>this.change({tariff:d},"tariff"),e)}
        ${this.input("start",n("field.start"),i.start,d=>this.change({start:d},"start"),e,{type:"date",min:O(o,1),max:ko(o),help:a?n("offer.help.start",{date:v(a,this.locale)}):n("offer.help.start_unknown")})}
        ${s?this.input("consumption",n("offer.field.consumption",{unit:this.unit??""}),i.consumption,d=>this.change({consumption:d},"consumption"),e,{decimal:!0,help:n(this.meter?"offer.help.consumption_meter":"offer.help.consumption_no_meter")}):m}
      </div>
      ${this.renderComponents(e)}
      ${this.group("terms",n("offer.group.terms"),this.termsSummary(),Va,e,l`<div class="grid">
        ${this.input("minimum_term",n("offer.field.minimum_term"),i.minimum_term,d=>this.change({minimum_term:d},"minimum_term"),e,{type:"number",min:"0",max:String(Te),numeric:!0,help:n("offer.help.minimum_term")})}
        <div class="field">
          <label for="${this.uid}-renewal">${n("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${d=>this.change({renewal:d.target.value},"renewal")}>
            ${zt.map(d=>l`<option value=${d} ?selected=${i.renewal===d}>${n(`option.renewal.${d}`)}</option>`)}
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
            ${Wt.map(d=>l`<option value=${d} ?selected=${i.guarantee_type===d}>${n(`option.guarantee_type.${d}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type",e)}
        </div>
        ${this.input("guarantee_months",n("offer.field.guarantee_months"),i.guarantee_months,d=>this.change({guarantee_months:d},"guarantee_months"),e,{type:"number",min:"0",max:String(Te),numeric:!0})}
      </div>`)}
      ${this.group("bonuses",n("section.bonuses"),this.bonusesSummary(),["bonuses"],e,this.renderBonuses(e))}
    </form>`}rowMessages(e,n){let i=`components[${e}]`,o=[i,`${i}.label`,`${i}.amount`];return{own:n.filter(s=>o.includes(s.field)).map(s=>this.t(`problem.${s.code}`)),found:o.flatMap(s=>this.findings.get(s)??[]),amountInvalid:this.invalid(`${i}.amount`,n)}}renderComponents(e){let n=this.t,i=this.rateDay(),o=tt(this.taxPeriods,i),s=ue(this.category);return l`<fieldset>
      <legend>${n("field.components")} *</legend>
      <span class="hint"
        >${o===null?n("offer.help.no_tax_rate",{date:v(i,this.locale)}):n("offer.help.tax_rate",{date:v(i,this.locale),rate:z(o,this.locale)})}</span
      >
      ${wn({rows:this.form.components,category:this.category,rate:o,locale:this.locale,t:n,idOf:a=>`${this.uid}-c${a}`,messagesOf:a=>this.rowMessages(a,e),onChange:(a,c)=>this.setComponent(a,c),onMode:(a,c)=>this.setComponent(a,_n(this.form.components[a],c,o,Je(this.locale))),onRemove:a=>this.change({components:this.form.components.filter((c,d)=>d!==a)},"components")})}
      <div class="actions">
        <button type="button" class="small" @click=${()=>this.change({components:[...this.form.components,mr(s[0])]},"components")}>
          ${n("action.add_component")}
        </button>
      </div>
      ${this.messages("components",e)}
    </fieldset>`}renderBonuses(e){let n=this.t,i=this.form.bonuses;return l`<div class="bonuses">
      <span class="hint">${n("offer.help.bonuses")}</span>
      ${i.map((o,s)=>{let a=`bonuses[${s}]`;return l`<div class="row" role="group" aria-label=${n("offer.bonus_n",{n:s+1})}>
          ${this.input(`${a}.label`,n("field.label"),o.label,c=>this.setBonus(s,{label:c},"label"),e,{required:!0})}
          ${this.input(`${a}.amount`,n("field.amount"),o.amount,c=>this.setBonus(s,{amount:c},"amount"),e,{required:!0,decimal:!0})}
          ${this.input(`${a}.after_months`,n("offer.field.after_months"),o.after_months,c=>this.setBonus(s,{after_months:c},"after_months"),e,{type:"number",min:"0",max:String(Te),numeric:!0,required:!0})}
          <div class="field">
            <button type="button" class="small danger" @click=${()=>this.change({bonuses:i.filter((c,d)=>d!==s)},"bonuses")}>
              ${n("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(a,e)}
        </div>`})}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${i.length>=pr}
          @click=${()=>this.change({bonuses:[...i,{label:"",amount:"",after_months:"0"}]},"bonuses")}
        >
          ${n("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses",e)}
    </div>`}group(e,n,i,o,s,a){let c=u=>u!==null&&o.some(p=>u===p||u.startsWith(`${p}[`)||u.startsWith(`${p}.`)),d=s.some(u=>c(u.field))||[...this.findings].some(([u,p])=>p.length>0&&c(u));return ct({id:e,title:n,summary:i,open:this.groups.isOpen(e,d),problem:d,onToggle:u=>{this.groups.set(e,u),this.requestUpdate()},content:a})}termsSummary(){let e=this.t,n=this.form,i=[e(`option.renewal.${n.renewal}`)],o=n.minimum_term.trim();i.push(o===""||/^0+$/.test(o)?e("offer.summary.no_minimum_term"):o==="1"?e("contract.month_one"):e("contract.months",{count:o}));let s=Cr(e,n.notice_period);s&&i.push(e("summary.notice",{period:s}));let a=n.guarantee_months.trim();return a&&!/^0+$/.test(a)&&i.push(e("offer.summary.guarantee",{period:a==="1"?e("contract.month_one"):e("contract.months",{count:a})})),i.join(" · ")}bonusesSummary(){let e=this.form.bonuses.map(n=>n.label.trim()).filter(Boolean);return this.form.bonuses.length===0?this.t("summary.none"):e.length?e.join(" · "):this.t("offer.summary.bonuses",{count:this.form.bonuses.length})}status(e){let n=Co({pending:this.pending,inputProblems:cn(this.form,this.category).problems.length,ownProblems:e.length,findings:this.findings.size,shown:!!this.result,current:this.resultKey===this.inputKey});return n?this.t(`offer.status.${n}`):""}money(e){return T(e,this.result?.currency??this.currency,this.locale)}monthRef(e,n){let i=this.t;return e?e.last?i("offer.result.month_ref",{month:e.month,date:v(e.last,this.locale)}):i("offer.result.month_only",{month:e.month}):i("offer.result.none_within",{count:n})}renderResult(e){let n=this.t,i=this.locale,o=bo(e,this.category),s=go(e),a=e.current,c=h=>l`<td class="num">${this.money(h)}</td>`,d=(h,$,x,C=!1)=>l`<tr>
        <th scope="row">${C?l`<strong>${n(h)}</strong>`:n(h)}</th>
        ${a?c($):l`<td class="num">–</td>`} ${c(x)}
      </tr>`,u=h=>fo(h),p=[["offer.result.saving_per_year",e.savingPerYear,{}],["offer.result.saving_over_term",e.savingOverTerm,{count:e.termMonths}]],f=e.currency??this.currency,g=this.resultKey!==this.inputKey;return l`<div class="section ${g?"outdated":""}">
      ${o.length?l`<ul class="marks">
            ${o.map(h=>l`<li class=${h.level}>${n(h.key,{count:h.count??0,date:h.date?v(h.date,i):"–"})}</li>`)}
          </ul>`:m}
      <details class="result-line">
        <summary><span>${this.resultLine(e)}</span>${F(fe)}</summary>
        <div class="result-body">
          ${a?l`<dl class="terms">
                ${p.map(([h,$,x])=>{let C=u($);return l`<div>
                    <dt>${n(h,x)}</dt>
                    <dd class="saving ${C}">${N($,f,i)}</dd>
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
                ${n("offer.result.first_year",{first:v(e.firstYear.first,i),last:v(e.firstYear.last,i)})}
                · ${n("offer.result.term",{count:e.termMonths})}
              </caption>
              <thead>
                <tr>
                  <th scope="col"><span class="visually-hidden">${n("offer.column.item")}</span></th>
                  <th scope="col" class="num">
                    ${n("offer.column.current")}${a?l`<br /><span class="hint">${me(a.supplier,a.tariff)}</span>`:m}
                  </th>
                  <th scope="col" class="num">${n("offer.column.offer")}<br /><span class="hint">${me(this.form.supplier.trim(),this.form.tariff.trim())}</span></th>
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
            ${n(vo(e,this.category),{count:e.basis.basisDays??0,consumption:Z(e.basis.consumption,e.unit??this.unit,i)})}
          </p>
          ${this.renderSwitch(e)} ${bs(e,{t:this.t,locale:this.locale,currency:e.currency??this.currency})}
          <p class="note">${n("offer.note")}</p>
        </div>
      </details>
      <div class="actions">
        <button class="primary" ?disabled=${!e.contract||g} @click=${this.take}>${n("offer.action.take")}</button>
        <span class="hint">${n("offer.help.take")}</span>
      </div>
    </div>`}resultLine(e){let n=this.t,i=e.currency??this.currency;return e.current?[`${n("offer.result.saving_per_year")}: ${N(e.savingPerYear,i,this.locale)}`,`${n("offer.result.break_even")}: ${this.monthRef(e.breakEven,e.horizonMonths)}`].join(" · "):`${n("offer.row.total")}: ${this.money(e.offer.total)}`}renderSwitch(e){let n=this.t,i=yo(e),o=i.filter(a=>a.date===void 0&&a.count===void 0),s=i.filter(a=>a.date!==void 0||a.count!==void 0);return l`<div class="section">
      <h3>${n("offer.switch.title")}</h3>
      <dl class="terms">
        ${s.map(a=>l`<div>
            <dt>${n(a.key)}</dt>
            <dd>${a.count!==void 0?n("offer.switch.days",{count:a.count}):v(a.date,this.locale)}</dd>
          </div>`)}
      </dl>
      ${o.map(a=>l`<p class="flush">${n(a.key)}</p>`)}
      <p class="note">${n("offer.switch.note")}</p>
    </div>`}render(){let e=this.t,n=this.problems(),i=this.status(n);return l`<section class="card section" aria-labelledby="${this.uid}-h">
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
        ${this.error?l`<p class="error-text" role="alert">${this.error}</p>`:m}
        ${this.result?this.renderResult(this.result):l`<p class="muted">${e("offer.result.empty")}</p>`}
      </section>`}};D("household-contracts-offer",Tr);var Ka=0,Mr=class extends R{constructor(){super();this.uid=`d${Ka+=1}`;this.reportedDirty=!1;this.heading="",this.question="",this.label="",this.min="",this.value="",this.t=e=>e,this.typed=null,this.invalid=!1,this.asking=!1}static{this.properties={heading:{attribute:!1},question:{attribute:!1},label:{attribute:!1},min:{attribute:!1},value:{attribute:!1},t:{attribute:!1},typed:{state:!0},invalid:{state:!0},asking:{state:!0}}}static{this.styles=[I,ae]}get dirty(){return this.typed!==null&&this.typed!==this.value}onInput(e){this.typed=e.target.value,this.invalid=!1;let n=this.dirty;n!==this.reportedDirty&&(this.reportedDirty=n,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:n},bubbles:!0,composed:!0})))}submit(e){e.preventDefault();let n=this.typed??this.value;if(!n){this.invalid=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus());return}this.dispatchEvent(new CustomEvent("hc-date-submit",{detail:{value:n},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){let e=this.t,n=`${this.uid}-form`,i=`${this.uid}-date`;return l`<household-contracts-dialog open .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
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
              min=${this.min||Ge}
              max=${Ye}
              .value=${this.typed??this.value}
              @input=${this.onInput}
            />
          </div>
        </form>
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${n} class="primary">${e("action.continue")}</button>
      </household-contracts-dialog>
      ${this.asking?et(e,()=>this.asking=!1,()=>this.cancel()):m}`}};D("household-contracts-date-dialog",Mr);var Wa=5,Dr=class extends R{constructor(){super();this.viewport=new oe(this);this.timeline=null,this.selected=null,this.t=e=>e,this.locale="en"}static{this.properties={timeline:{attribute:!1},selected:{attribute:!1},t:{attribute:!1},locale:{attribute:!1}}}static{this.styles=[I,se,w`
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
    `]}render(){let e=this.timeline;if(!e||e.bars.length===0)return l`<p class="muted">${this.t("service.no_contracts")}</p>`;let n=this.t,i=this.viewport.narrow,o=i?Math.ceil(e.ticks.length/Wa):1,s=e.ticks.filter((a,c)=>c%o===0);return l`<div class="scroll" role="group" aria-label=${n("timeline.title")}>
        <div class="track ${i?"fit":""}">
          ${s.map(a=>l`<div class="tick" style="left:${a.left}%">${a.label}</div>`)}
          <div class="axis"></div>
          ${e.gaps.map(a=>l`<div
              class="gap"
              style="left:${a.left}%;width:${a.width}%"
              title=${n("timeline.gap",{first:v(a.first,this.locale),last:v(a.last,this.locale)})}
            ></div>`)}
          ${e.bars.map(a=>{let c=me(a.supplier,a.tariff),d=i&&a.supplier||c,u=`${v(a.start,this.locale)} – ${a.openEnded?n("timeline.open_ended"):v(a.end,this.locale)}`;return l`<button
              class="bar ${a.outcome??""} ${a.openEnded?"open":""}"
              style="left:${a.left}%;width:${a.width}%"
              aria-pressed=${this.selected===a.index?"true":"false"}
              title="${c}, ${u}"
              aria-label="${c}, ${u}"
              @click=${()=>this.select(a.index)}
            >
              ${d}
            </button>`})}
          ${e.marks.map(a=>l`<div
              class="mark ${a.kind==="guarantee"?"guarantee":a.state==="open"?"open-deadline":""}"
              style="left:${a.left}%"
              title="${a.kind==="guarantee"?n("timeline.guarantee_end"):n(`deadline_kind.${a.kind}`)}: ${v(a.date,this.locale)}"
            ></div>`)}
          ${e.today!==null?l`<div class="today" style="left:${e.today}%" title=${n("timeline.today")}></div>`:m}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span class="swatch-none">${n("outcome.none")}</span>
        <span class="swatch-keep">${n("outcome.keep")}</span>
        <span class="swatch-switched">${n("outcome.switched")}</span>
        <span class="swatch-cancelled">${n("outcome.cancelled")}</span>
        <span class="swatch-gap">${n("timeline.gap_legend")}</span>
      </div>`}select(e){this.dispatchEvent(new CustomEvent("hc-select",{detail:{index:e},bubbles:!0,composed:!0}))}};D("household-contracts-timeline",Dr);var ja={byItem:new Map,general:[]},Ga={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},Ir=class extends R{constructor(){super();this.data=new yn(this);this.viewport=new oe(this);this.reported=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.selected=null,this.dialog=null,this.message=null,this.view="sections",this.formDirty=!1}static{this.properties={hass:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},selected:{state:!0},dialog:{state:!0},message:{state:!0},view:{state:!0},formDirty:{state:!0}}}static{this.styles=[I,Ce,se,w`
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
    `]}get result(){return this.data.result}get draft(){return this.data.draft}get validation(){return this.data.validation}get balance(){return this.data.balance}today(){return this.data.today()}get dirty(){return this.data.dirty}get unsaved(){return this.data.dirty||this.formDirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let e=this.unsaved;e!==this.reported&&(this.reported=e,this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:e},bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.view="sections",this.selected=null,this.dialog=null,this.formDirty=!1,this.message=null}async load(){this.message=null,!(!await this.data.load()||!this.draft)&&(this.dialog=null,(this.selected===null||!this.draft.contracts[this.selected])&&(this.selected=ir(this.draft,this.today())))}setDraft(e){this.message=null,this.data.setDraft(e)}placed(){return this.validation?Eo(this.validation.findings??[]):ja}openItem(e,n=!1,i,o=[]){if(!this.draft)return;let s=this.today(),a=i??Ve(this.draft,e),c=e;if(n){let d=e.contract!==void 0?this.draft.contracts[e.contract]:void 0;a=i??ro(e.kind,{day:e.kind==="contract"?s:d?.start??s});let u=e.contract!==void 0?this.draft.contracts[e.contract][nt[e.kind]]:this.draft[nt[e.kind]];c={...e,index:u.length}}a&&(this.dialog={type:"item",ref:c,item:a,isNew:n,groups:o})}onFormInput(e){let n=this.dialog;!this.draft||n?.type!=="item"||e.detail.problems.length>0||this.data.check(be(this.draft,n.ref,e.detail.item).data)}onFormSubmit(e){let n=this.dialog;if(!this.draft||n?.type!=="item")return;let{data:i,ref:o}=be(this.draft,n.ref,e.detail.item);this.dialog=null,this.formDirty=!1,o.kind==="contract"&&(this.selected=o.index),this.setDraft(i)}onFormDirty(e){this.formDirty=e.detail.dirty}closeDialog(){this.dialog=null,this.formDirty=!1,this.data.dropCandidate()}confirmDelete(e){if(!this.draft)return;let n=Zi(this.draft,e);this.dialog=null,e.kind==="contract"&&(this.selected=n.contracts.length?ir(n,this.today()):null),this.setDraft(n)}followUp(e,n){if(!this.draft)return;let{data:i,ref:o}=eo(this.draft,e,n);this.selected=o.index,this.setDraft(i),this.openItem(o)}startFollowUp(e){this.draft&&(Qi(this.draft.contracts[e])?this.dialog={type:"follow_up",contract:e}:this.followUp(e))}copyPeriod(e,n){if(!this.draft||e.contract===void 0)return;let{data:i,ref:o}=to(this.draft,e.contract,e.index,n);this.setDraft(i),this.openItem(o)}onOfferTake(e){if(!this.draft)return;let n=e.detail,i=Ct(this.draft,n.contractKey);i!==null&&xo(this.draft,n.contractKey)?this.dialog={type:"offer_end",contract:i,take:n}:this.takeOffer(n)}takeOffer(e,n){if(!this.draft)return;let{data:i,ref:o}=wo(this.draft,e.contract,e.contractKey,n);this.view="sections",this.selected=o.index,this.setDraft(i),this.openItem(o)}async preview(){if(!this.draft)return;this.dialog={type:"preview",result:null};let e=await this.data.preview();e&&this.dialog?.type==="preview"&&(this.dialog={type:"preview",...e})}async save(){let e=await this.data.save();switch(e.kind){case"invalid":this.dialog={type:"preview",result:e.result};return;case"saved":this.dialog=null,await this.load(),e.stale&&this.data.markStale(),this.message=this.t("service.saved");return;case"stale":this.dialog=null;return;case"failed":this.dialog={type:"preview",result:null,error:e.error};return}}discard(){this.dialog=null,this.data.discard()}render(){let e=this.t;if(this.data.loadError)return l`<div class="page"><div class="banner error" role="alert">${B(this.data.loadError,e,Ga)}</div></div>`;if(!this.result||!this.draft)return l`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let n=this.placed(),i=this.draft,o=this.result,s=this.selected!==null?i.contracts[this.selected]:void 0,a=this.sectionContext(i);return this.view==="offer"?l`<div class="page" @hc-form-dirty=${this.onFormDirty}>
        ${this.renderHead(o)} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${i.category}
          .unit=${ln(i.category,o.gas_unit)}
          .meter=${!!o.meter}
          .taxPeriods=${i.tax_periods}
          .today=${o.today}
          .currency=${this.currency()}
          .t=${e}
          .locale=${this.locale}
          @hc-offer-back=${()=>this.view="sections"}
          @hc-offer-take=${this.onOfferTake}
        ></household-contracts-offer>
        ${this.renderDialog(n,a)} ${this.renderDraftBar()}
      </div>`:l`<div class="page" @hc-form-dirty=${this.onFormDirty}>
      ${this.renderHead(o)} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${e("timeline.title")}</h2>
          <button @click=${()=>this.openItem({kind:"contract",index:-1},!0)}>${e("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${Mo(i,this.result.deadlines??[],this.today())}
          .selected=${this.selected}
          .t=${e}
          .locale=${this.locale}
          @hc-select=${c=>this.selected=c.detail.index}
        ></household-contracts-timeline>
      </section>
      ${s&&this.selected!==null?rs(a,s,this.selected,n):m}
      ${os(a,n)} ${ss(a,n)} ${as(a)}
      ${this.renderDialog(n,a)} ${this.renderDraftBar()}
    </div>`}renderHead(e){let n=this.t,i=bi(e.link?.url),o=e.name??this.serviceId;return l`<div class="head">
      <div class="title">
        <h1>${o}</h1>
        <div class="actions">
          <span class="badge">${n(`category.${e.category??Ya(this.draft)}`)}</span>
          ${i?l`<a href=${i}>${n("service.manage_link")}</a>`:m}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${this.dirty||this.data.saving?"":this.message??""}</span>
        ${this.view==="sections"&&po(e.category??this.draft?.category)?l`<button @click=${()=>this.view="offer"}>${n("offer.action.open")}</button>`:m}
      </div>
    </div>`}draftState(){let e=this.t,n=this.validation?.findings?.length??0;return this.data.saving?e("status.saving"):this.data.validating?e("status.checking"):n>0?l`<span class="error-text">${e("status.findings",{count:n})}</span>`:this.validation&&!this.data.validateError?e("status.ready"):e("status.unsaved")}renderDraftBar(){if(!this.dirty&&!this.data.saving)return m;let e=this.t;return l`<div class="draft-bar" role="region" aria-label=${e("draft_bar.label")}>
      <span class="draft-state" role="status" aria-live="polite">${this.draftState()}</span>
      <div class="actions">
        <button ?disabled=${this.data.saving} @click=${()=>this.dialog={type:"discard"}}>${e("action.discard")}</button>
        <button class="primary" ?disabled=${this.data.saving||this.data.stale} @click=${this.preview}>${e("action.save")}</button>
      </div>
    </div>`}renderBanners(){let e=this.t,n=[];return this.data.stale&&n.push(l`<div class="banner" role="alert">
        <span>${this.dirty?e("stale.with_draft"):e("stale.without_draft")}</span>
        <button class="primary" @click=${()=>this.dirty?this.dialog={type:"reload"}:this.load()}>${e("action.reload")}</button>
      </div>`),this.data.validateError&&n.push(l`<div class="banner error" role="alert">${e("status.validate_failed")}: ${B(this.data.validateError,e)}</div>`),n.length?l`${n}`:m}renderFindings(){let e=this.t,n=this.dirty?this.validation?.findings??[]:[];return n.length===0?m:l`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${e("findings.title",{count:n.length})}</h2>
      <ul>
        ${n.map(i=>{let{ref:o}=un(i.path??""),s=o?this.describeRef(o):e("findings.service");return l`<li>
            <span>${s}: ${i.message||i.code}</span>
            ${o&&this.draft&&Ve(this.draft,o)?l` <button class="small" @click=${()=>this.showRef(o)}>${e("action.show")}</button>`:m}
          </li>`})}
      </ul>
    </section>`}showRef(e){e.contract!==void 0&&(this.selected=e.contract),e.kind==="contract"&&(this.selected=e.index),this.openItem(e)}describeRef(e){let n=this.t,i=n(`kind.${e.kind}`),o=this.draft?Ve(this.draft,e):void 0;if(!o)return i;switch(e.kind){case"contract":return`${i} ${dt(o)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${n("common.from_date",{date:v(o.valid_from,this.locale)})}`;case"notice":return`${i} ${v(o.effective,this.locale)}`;case"bonus":return`${i} ${o.label}`;case"bill":return`${i} ${v(o.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.currency(),draft:e,result:this.result,balance:this.balance,dirty:this.dirty,narrow:this.viewport.narrow,open:(n,i,o,s)=>this.openItem(n,i,o,s),ask:n=>this.dialog=n,select:n=>this.selected=n,describe:n=>this.describeRef(n),followUp:n=>this.startFollowUp(n),compare:(n,i)=>{this.compare(n,i)},takeAdvance:(n,i)=>this.takeNewAdvance(n,i)}}takeNewAdvance(e,n){let i=this.draft?Xo(this.draft,e,n):null;i&&(this.selected=i.contract,this.setDraft(i.data),this.openItem(i.ref))}async compare(e,n){if(!this.draft||!Jo(this.draft,e,n))return;this.dialog={type:"compare",contract:e,index:n,result:null};let i=await Zo(this.hass,this.serviceId,this.draft,e,n);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===n&&(this.dialog={type:"compare",contract:e,index:n,...i})}currency(){return this.result?.currency??this.hass?.config?.currency}formContext(e,n){let i=Je(this.locale);return{category:e.category,taxPeriods:e.tax_periods,periods:n.contract!==void 0?e.contracts[n.contract]?.price_periods:void 0,locale:this.locale,decimalSign:i,currency:this.currency()}}renderDialog(e,n){let i=this.dialog,o=this.t;if(!i||!this.draft)return m;switch(i.type){case"item":{let s=Ro(e.byItem.get(St(i.ref))??[]),a=o(i.isNew?`dialog.add.${i.ref.kind}`:`dialog.edit.${i.ref.kind}`);return i.ref.kind==="bill"?Qo(n,{hass:this.hass,serviceId:this.serviceId,gasUnit:this.result?.gas_unit??null,decimalSign:this.formContext(this.draft,i.ref).decimalSign,ref:i.ref,item:i.item,heading:a,findings:s,onInput:c=>this.onFormInput(c),onSubmit:c=>this.onFormSubmit(c),onClose:()=>this.closeDialog()}):l`<household-contracts-item-form
          .kind=${i.ref.kind}
          .item=${i.item}
          .context=${this.formContext(this.draft,i.ref)}
          .findings=${s}
          .t=${o}
          .heading=${a}
          .openGroups=${i.groups??[]}
          .wide=${i.ref.kind==="contract"||i.ref.kind==="price_period"}
          .submitLabel=${o("action.apply")}
          @hc-form-input=${this.onFormInput}
          @hc-form-submit=${this.onFormSubmit}
          @hc-form-cancel=${this.closeDialog}
        ></household-contracts-item-form>`}case"delete":{let s=Ji(this.draft,i.ref),a=Object.entries(s).filter(([,c])=>(c??0)>0).map(([c,d])=>o(`delete.with.${c}`,{count:d??0}));return qe({heading:o("delete.title"),body:l`<p>${o("delete.question",{item:this.describeRef(i.ref)})}</p>
            ${a.length?l`<p>${o("delete.with_it")}</p><ul>${a.map(c=>l`<li>${c}</li>`)}</ul>`:m}
            <p class="muted">${o("dialog.draft_hint")}</p>`,cancel:o("action.cancel"),confirm:o("action.delete"),danger:!0,t:o,onCancel:()=>this.closeDialog(),onConfirm:()=>this.confirmDelete(i.ref)})}case"follow_up":return this.renderDateDialog(o("follow_up.title"),o("follow_up.question",{contract:dt(this.draft.contracts[i.contract])}),o("follow_up.end"),this.draft.contracts[i.contract].start,s=>{this.dialog=null,this.followUp(i.contract,s)});case"copy_period":{let s=Ve(this.draft,i.ref);return this.renderDateDialog(o("copy.title"),o("copy.question",{date:v(s?.valid_from,this.locale)}),o("field.valid_from"),s?.valid_from??"",a=>{this.dialog=null,this.copyPeriod(i.ref,a)})}case"offer_end":return this.renderDateDialog(o("offer.end.title"),o("offer.end.question",{contract:dt(this.draft.contracts[i.contract])}),o("follow_up.end"),this.draft.contracts[i.contract].start,s=>{this.dialog=null,this.takeOffer(i.take,s)},_o(i.take.start));case"compare":return es(n,i.contract,i.index,i,()=>this.closeDialog());case"preview":return this.renderPreview(i.result,i.error);case"discard":return qe({heading:o("discard.title"),body:l`<p>${o("discard.question")}</p>`,cancel:o("action.keep_editing"),confirm:o("action.discard"),danger:!0,t:o,onCancel:()=>this.closeDialog(),onConfirm:()=>this.discard()});case"reload":return qe({heading:o("reload.title"),body:l`<p>${o("reload.question")}</p>`,cancel:o("action.cancel"),confirm:o("action.reload"),t:o,onCancel:()=>this.closeDialog(),onConfirm:()=>{this.load()}})}}renderDateDialog(e,n,i,o,s,a=""){return l`<household-contracts-date-dialog
      .heading=${e}
      .question=${n}
      .label=${i}
      .min=${o}
      .value=${a}
      .t=${this.t}
      @hc-date-submit=${c=>{this.formDirty=!1,s(c.detail.value)}}
      @hc-form-cancel=${this.closeDialog}
    ></household-contracts-date-dialog>`}renderPreview(e,n){let i=this.t,o=!!e?.valid&&!n;return l`<household-contracts-dialog open wide .heading=${i("preview.title")} .t=${i} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${is(e,n,i,this.locale)}</div>
      <button slot="footer" @click=${this.closeDialog} ?disabled=${this.data.saving}>${i("action.back")}</button>
      <button slot="footer" class="primary" ?disabled=${!o||this.data.saving||this.data.stale} @click=${this.save}>
        ${this.data.saving?i("status.saving"):i("action.confirm_save")}
      </button>
    </household-contracts-dialog>`}};function Ya(t){return t?.category??"other"}D("household-contracts-service",Ir);var Pt=["contracts","costs"];function vs(t){let r=(t??"").split("/").filter(Boolean)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return null}}var Fr=class extends R{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0}}}static{this.styles=[I,w`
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=oi(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}willUpdate(e){if(e.has("hass")&&this.hass){let n=this.hass.language??Nn(this.hass);si(this.loadedLanguage,n)&&(this.loadedLanguage=n,this.loadTranslations(n))}e.has("route")&&this.applyRoute()}async loadTranslations(e){try{let n=await this.hass.loadBackendTranslation?.("config_panel",ie);if(this.loadedLanguage!==e)return;this.localize=n??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=vs(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(fi(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),Ar(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let n=this.pathOf(this.serviceId);if(e!==n&&this.dirty){this.pendingPath=e;return}Ar(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=vs(e.slice(this.basePath().length))),Ar(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=e.composedPath().find(s=>s instanceof HTMLAnchorElement&&s.hasAttribute("href"));if(!n)return;let i=n.getAttribute("href");if(!hi(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:n.target}))return;e.preventDefault(),e.stopPropagation();let o=new URL(i,window.location.origin);this.pendingPath=o.pathname+o.search+o.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let n=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!n)return;e.preventDefault();let i=(Pt.indexOf(this.tab)+n+Pt.length)%Pt.length;this.tab=Pt[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let n=this.t;return l`<div role="tablist" aria-label=${n("panel.title")} @keydown=${this.onTabKey}>
        ${Pt.map(i=>l`<button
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
        ${this.tab==="costs"?l`<household-contracts-costs .hass=${this.hass} .t=${n} .locale=${e}></household-contracts-costs>`:l`<household-contracts-overview .hass=${this.hass} .t=${n} .locale=${e} .basePath=${this.basePath()}></household-contracts-overview>`}
      </div>`}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){let e=this.t,n=Nn(this.hass);return l`
      <header>
        ${this.narrow?l`<button class="icon" aria-label=${e("panel.menu")} @click=${this.toggleMenu}>${F(Fi)}</button>`:m}
        ${this.serviceId?l`<button class="icon" aria-label=${e("panel.back")} @click=${()=>this.go(this.basePath())}>${F(Pi)}</button>`:m}
        <h1>${e("panel.title")}</h1>
      </header>
      <main @hc-navigate=${i=>this.go(i.detail.path)}>
        ${this.serviceId?l`<household-contracts-service
              .hass=${this.hass}
              .serviceId=${this.serviceId}
              .t=${e}
              .locale=${n}
              .narrow=${this.narrow}
              @hc-dirty=${i=>this.dirty=i.detail.dirty}
            ></household-contracts-service>`:this.renderStart(n)}
      </main>
      ${this.pendingPath?qe({heading:e("leave.title"),body:l`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),danger:!0,t:e,onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):m}
    `}};function Ar(t,r=!1){r?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:r}}))}D("household-contracts-panel",Fr);export{Fr as HouseholdContractsPanel,Pt as TABS,Ar as navigate,vs as serviceOf};
