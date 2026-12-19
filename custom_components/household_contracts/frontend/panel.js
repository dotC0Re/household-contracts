/*! Household Contracts panel. Licence notices of bundled packages: panel.js.LICENSE.txt */
var bt=globalThis,vt=bt.ShadowRoot&&(bt.ShadyCSS===void 0||bt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,un=Symbol(),vr=new WeakMap,Ue=class{constructor(n,e,r){if(this._$cssResult$=!0,r!==un)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(vt&&n===void 0){let r=e!==void 0&&e.length===1;r&&(n=vr.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),r&&vr.set(e,n))}return n}toString(){return this.cssText}},yt=t=>new Ue(typeof t=="string"?t:t+"",void 0,un),$=(t,...n)=>{let e=t.length===1?t[0]:n.reduce((r,i,o)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new Ue(e,t,un)},yr=(t,n)=>{if(vt)t.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let r=document.createElement("style"),i=bt.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,t.appendChild(r)}},pn=vt?t=>t:t=>t instanceof CSSStyleSheet?(n=>{let e="";for(let r of n.cssRules)e+=r.cssText;return yt(e)})(t):t;var{is:hs,defineProperty:fs,getOwnPropertyDescriptor:gs,getOwnPropertyNames:bs,getOwnPropertySymbols:vs,getPrototypeOf:ys}=Object,xt=globalThis,xr=xt.trustedTypes,xs=xr?xr.emptyScript:"",$s=xt.reactiveElementPolyfillSupport,qe=(t,n)=>t,mn={toAttribute(t,n){switch(n){case Boolean:t=t?xs:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,n){let e=t;switch(n){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},_r=(t,n)=>!hs(t,n),$r={attribute:!0,type:String,converter:mn,reflect:!1,useDefault:!1,hasChanged:_r};Symbol.metadata??=Symbol("metadata"),xt.litPropertyMetadata??=new WeakMap;var Y=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=$r){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(n,r,e);i!==void 0&&fs(this.prototype,n,i)}}static getPropertyDescriptor(n,e,r){let{get:i,set:o}=gs(this.prototype,n)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);o?.call(this,s),this.requestUpdate(n,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??$r}static _$Ei(){if(this.hasOwnProperty(qe("elementProperties")))return;let n=ys(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(qe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(qe("properties"))){let e=this.properties,r=[...bs(e),...vs(e)];for(let i of r)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[e,r]of this.elementProperties){let i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let r=new Set(n.flat(1/0).reverse());for(let i of r)e.unshift(pn(i))}else n!==void 0&&e.push(pn(n));return e}static _$Eu(n,e){let r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let r of e.keys())this.hasOwnProperty(r)&&(n.set(r,this[r]),delete this[r]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return yr(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,r){this._$AK(n,r)}_$ET(n,e){let r=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,r);if(i!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:mn).toAttribute(e,r.type);this._$Em=n,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(n,e){let r=this.constructor,i=r._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let o=r.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:mn;this._$Em=i;let a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(n,e,r,i=!1,o){if(n!==void 0){let s=this.constructor;if(i===!1&&(o=this[n]),r??=s.getPropertyOptions(n),!((r.hasChanged??_r)(o,e)||r.useDefault&&r.reflect&&o===this._$Ej?.get(n)&&!this.hasAttribute(s._$Eu(n,r))))return;this.C(n,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:r,reflect:i,wrapped:o},s){r&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,s??e??this[n]),o!==!0||s!==void 0)||(this._$AL.has(n)||(this.hasUpdated||r||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,o]of r){let{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw n=!1,this._$EM(),r}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};Y.elementStyles=[],Y.shadowRootOptions={mode:"open"},Y[qe("elementProperties")]=new Map,Y[qe("finalized")]=new Map,$s?.({ReactiveElement:Y}),(xt.reactiveElementVersions??=[]).push("2.1.2");var fn=globalThis,wr=t=>t,$t=fn.trustedTypes,kr=$t?$t.createPolicy("lit-html",{createHTML:t=>t}):void 0,gn="$lit$",J=`lit$${Math.random().toFixed(9).slice(2)}$`,bn="?"+J,_s=`<${bn}>`,fe=document,Ve=()=>fe.createComment(""),We=t=>t===null||typeof t!="object"&&typeof t!="function",vn=Array.isArray,Ir=t=>vn(t)||typeof t?.[Symbol.iterator]=="function",hn=`[ 	
\f\r]`,He=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Cr=/-->/g,Sr=/>/g,me=RegExp(`>|${hn}(?:([^\\s"'>=/]+)(${hn}*=${hn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Rr=/'/g,Tr=/"/g,Ar=/^(?:script|style|textarea|title)$/i,yn=t=>(n,...e)=>({_$litType$:t,strings:n,values:e}),c=yn(1),Z=yn(2),cl=yn(3),X=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Er=new WeakMap,he=fe.createTreeWalker(fe,129);function Mr(t,n){if(!vn(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return kr!==void 0?kr.createHTML(n):n}var Dr=(t,n)=>{let e=t.length-1,r=[],i,o=n===2?"<svg>":n===3?"<math>":"",s=He;for(let a=0;a<e;a++){let l=t[a],u,d,m=-1,h=0;for(;h<l.length&&(s.lastIndex=h,d=s.exec(l),d!==null);)h=s.lastIndex,s===He?d[1]==="!--"?s=Cr:d[1]!==void 0?s=Sr:d[2]!==void 0?(Ar.test(d[2])&&(i=RegExp("</"+d[2],"g")),s=me):d[3]!==void 0&&(s=me):s===me?d[0]===">"?(s=i??He,m=-1):d[1]===void 0?m=-2:(m=s.lastIndex-d[2].length,u=d[1],s=d[3]===void 0?me:d[3]==='"'?Tr:Rr):s===Tr||s===Rr?s=me:s===Cr||s===Sr?s=He:(s=me,i=void 0);let f=s===me&&t[a+1].startsWith("/>")?" ":"";o+=s===He?l+_s:m>=0?(r.push(u),l.slice(0,m)+gn+l.slice(m)+J+f):l+J+(m===-2?a:f)}return[Mr(t,o+(t[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),r]},ze=class t{constructor({strings:n,_$litType$:e},r){let i;this.parts=[];let o=0,s=0,a=n.length-1,l=this.parts,[u,d]=Dr(n,e);if(this.el=t.createElement(u,r),he.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=he.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(gn)){let h=d[s++],f=i.getAttribute(m).split(J),b=/([.?@])?(.*)/.exec(h);l.push({type:1,index:o,name:b[2],strings:f,ctor:b[1]==="."?wt:b[1]==="?"?kt:b[1]==="@"?Ct:be}),i.removeAttribute(m)}else m.startsWith(J)&&(l.push({type:6,index:o}),i.removeAttribute(m));if(Ar.test(i.tagName)){let m=i.textContent.split(J),h=m.length-1;if(h>0){i.textContent=$t?$t.emptyScript:"";for(let f=0;f<h;f++)i.append(m[f],Ve()),he.nextNode(),l.push({type:2,index:++o});i.append(m[h],Ve())}}}else if(i.nodeType===8)if(i.data===bn)l.push({type:2,index:o});else{let m=-1;for(;(m=i.data.indexOf(J,m+1))!==-1;)l.push({type:7,index:o}),m+=J.length-1}o++}}static createElement(n,e){let r=fe.createElement("template");return r.innerHTML=n,r}};function ge(t,n,e=t,r){if(n===X)return n;let i=r!==void 0?e._$Co?.[r]:e._$Cl,o=We(n)?void 0:n._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(t),i._$AT(t,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(n=ge(t,i._$AS(t,n.values),i,r)),n}var _t=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:r}=this._$AD,i=(n?.creationScope??fe).importNode(e,!0);he.currentNode=i;let o=he.nextNode(),s=0,a=0,l=r[0];for(;l!==void 0;){if(s===l.index){let u;l.type===2?u=new Ce(o,o.nextSibling,this,n):l.type===1?u=new l.ctor(o,l.name,l.strings,this,n):l.type===6&&(u=new St(o,this,n)),this._$AV.push(u),l=r[++a]}s!==l?.index&&(o=he.nextNode(),s++)}return he.currentNode=fe,i}p(n){let e=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(n,r,e),e+=r.strings.length-2):r._$AI(n[e])),e++}},Ce=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,r,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=ge(this,n,e),We(n)?n===p||n==null||n===""?(this._$AH!==p&&this._$AR(),this._$AH=p):n!==this._$AH&&n!==X&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):Ir(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==p&&We(this._$AH)?this._$AA.nextSibling.data=n:this.T(fe.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:r}=n,i=typeof r=="number"?this._$AC(n):(r.el===void 0&&(r.el=ze.createElement(Mr(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new _t(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(n){let e=Er.get(n.strings);return e===void 0&&Er.set(n.strings,e=new ze(n)),e}k(n){vn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,r,i=0;for(let o of n)i===e.length?e.push(r=new t(this.O(Ve()),this.O(Ve()),this,this.options)):r=e[i],r._$AI(o),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let r=wr(n).nextSibling;wr(n).remove(),n=r}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},be=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,r,i,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(n,e=this,r,i){let o=this.strings,s=!1;if(o===void 0)n=ge(this,n,e,0),s=!We(n)||n!==this._$AH&&n!==X,s&&(this._$AH=n);else{let a=n,l,u;for(n=o[0],l=0;l<o.length-1;l++)u=ge(this,a[r+l],e,l),u===X&&(u=this._$AH[l]),s||=!We(u)||u!==this._$AH[l],u===p?n=p:n!==p&&(n+=(u??"")+o[l+1]),this._$AH[l]=u}s&&!i&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},wt=class extends be{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},kt=class extends be{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},Ct=class extends be{constructor(n,e,r,i,o){super(n,e,r,i,o),this.type=5}_$AI(n,e=this){if((n=ge(this,n,e,0)??p)===X)return;let r=this._$AH,i=n===p&&r!==p||n.capture!==r.capture||n.once!==r.once||n.passive!==r.passive,o=n!==p&&(r===p||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},St=class{constructor(n,e,r){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(n){ge(this,n)}},Lr={M:gn,P:J,A:bn,C:1,L:Dr,R:_t,D:Ir,V:ge,I:Ce,H:be,N:kt,U:Ct,B:wt,F:St},ws=fn.litHtmlPolyfillSupport;ws?.(ze,Ce),(fn.litHtmlVersions??=[]).push("3.3.3");var Pr=(t,n,e)=>{let r=e?.renderBefore??n,i=r._$litPart$;if(i===void 0){let o=e?.renderBefore??null;r._$litPart$=i=new Ce(n.insertBefore(Ve(),o),o,void 0,e??{})}return i._$AI(t),i};var xn=globalThis,k=class extends Y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Pr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return X}};k._$litElement$=!0,k.finalized=!0,xn.litElementHydrateSupport?.({LitElement:k});var ks=xn.litElementPolyfillSupport;ks?.({LitElement:k});(xn.litElementVersions??=[]).push("4.2.2");function Fr(t){let n=t();return{callWS:e=>t().callWS(e),connection:n.connection,language:n.language}}var Q="household_contracts";function $n(t){let n=t?.code;return typeof n=="string"&&n!==""?n:"unknown_error"}var Cs=["not_loaded","stale","unknown_service","unknown_contract","year_out_of_range","meter_unreadable","scale_not_possible","calculation_failed","import_limit","unauthorized"];function Or(t,n){return{codes:Object.fromEntries(n.map(e=>[e,`${t}.${e}`])),other:`${t}.other`}}function M(t,n,e={}){let r=$n(t),i=e.codes?.[r];return i?n(i):Cs.includes(r)?n(`error.${r}`):n(e.other??"error.other",{message:Ss(t)})}function Ss(t){return t?.message??String(t)}function Rt(t){return t.callWS({type:`${Q}/overview`})}function Nr(t,n){return t.callWS({type:`${Q}/service`,service_id:n})}function Tt(t){return t.language?{language:t.language}:{}}function Br(t,n,e){return t.callWS({type:`${Q}/validate`,service_id:n,data:e,...Tt(t)})}function Ur(t,n,e,r){return t.callWS({type:`${Q}/save`,service_id:n,data:e,revision:r,...Tt(t)})}function qr(t,n){return t.callWS({type:`${Q}/costs`,year:n,...Tt(t)})}function Et(t,n,e,r){return t.callWS({type:`${Q}/compare_bill`,service_id:n,contract_id:e,bill:r,...Tt(t)})}function Hr(t,n){return t.connection.subscribeMessage(n,{type:`${Q}/subscribe`})}function S(t,n){customElements.get(t)||customElements.define(t,n)}var Rs="component.household_contracts.config_panel.";function Vr(t){return(n,e)=>(t?t(Rs+n,e):"")||n}function Wr(t,n){return!!n&&t!==n}function ve(t,n,e){if(e===1){let r=n.lastIndexOf("."),i=`${n.slice(0,r)}_one${n.slice(r)}`,o=t(i,{count:e});if(o!==i)return o}return t(n,{count:e})}var Se="2000-01-01",Re="2099-12-31";var _n=["electricity","electricity_feed_in","gas","heat","water","internet","mobile","insurance","other"],Ts=new Set(["electricity","electricity_feed_in","gas","heat","water"]),Kr=new Set(["internet","mobile"]),jr=["indefinite","fixed","none"],Gr=["days","weeks","months"],Yr=["full","restricted","energy_only","fixed_price"],Jr=["energy_de","telecom_de","window","none"],Xr=["keep","switched","cancelled"],Zr=["increase","decrease","terms"],zr=["unit_price","base_fee","metering","grid_reduction","other_fixed"],Es=["per_day","per_month","per_year"],Qr=[1,2,3,6,12];function q(t){return Ts.has(t)}function ei(t,n){return t==="gas"?n||"kWh":t==="electricity"||t==="heat"?"kWh":null}function Ke(t){return t==="unit_price"?["per_unit"]:Es}function It(t){return q(t)?zr:zr.filter(n=>n!=="unit_price")}function wn(t){return t?.locale?.language||t?.language||"en"}function y(t,n){if(!t)return"–";let e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:new Intl.DateTimeFormat(n,{dateStyle:"medium",timeZone:"UTC"}).format(e)}function _(t,n,e,r=2){if(t==null||t==="")return"–";let i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return String(t);let o={minimumFractionDigits:Math.min(2,r),maximumFractionDigits:r};n&&(o.style="currency",o.currency=n);try{return new Intl.NumberFormat(e,o).format(i)}catch{return new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(i)}}function At(t){return new Intl.NumberFormat(t).formatToParts(1.5).find(n=>n.type==="decimal")?.value??"."}function ti(t,n,e){return _(t,n,e,0).replace(/[.,]00(?=\D*$)/,"")}function Mt(t,n){return[t,n].filter(Boolean).join(" ")||"–"}function F(t,n){if(t==null||t==="")return"–";let e=/^(-?)(\d+)(?:\.(\d+))?$/.exec(t);if(!e)return t;let r=new Intl.NumberFormat(n).formatToParts(1234.5),i=r.find(a=>a.type==="group")?.value??",",o=r.find(a=>a.type==="decimal")?.value??".",s=e[2].replace(/\B(?=(\d{3})+(?!\d))/g,i);return`${e[1]?"−":""}${s}${e[3]?o+e[3]:""}`}function je(t,n="short"){let e=new Intl.DateTimeFormat(t,{month:n,timeZone:"UTC"});return Array.from({length:12},(r,i)=>e.format(new Date(Date.UTC(2024,i,1))))}function ae(t,n){return t===null?"":new Intl.NumberFormat(n,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}).format(t/100)}function le(t,n,e){if(t===null)return"–";let r=_(Math.abs(t),n,e);return Math.abs(t)<.005?r:`${t>0?"+":"−"}${r}`}function ee(t,n,e){if(t===null)return"–";let r=Math.abs(t)>=100?0:2,i=new Intl.NumberFormat(e,{maximumFractionDigits:r}).format(t);return n?`${i} ${n}`:i}function ri(t,n){if(!n.dirty||!t||n.target&&n.target!=="_self")return!1;let e;try{e=new URL(t,n.origin)}catch{return!1}return e.origin!==n.origin?!1:ni(e.pathname)!==ni(n.currentPath)}function ii(t,n,e){return t&&n!==null&&n!==e}function ni(t){return t.length>1&&t.endsWith("/")?t.slice(0,-1):t}var Lt=`(max-width: ${599.98}px)`;function Dt(){return typeof matchMedia=="function"&&matchMedia(Lt).matches}var H=class{constructor(n){this.narrow=Dt();this.query=null;this.onChange=()=>{let n=Dt();n!==this.narrow&&(this.narrow=n,this.host.requestUpdate())};this.host=n,n.addController(this)}hostConnected(){typeof matchMedia=="function"&&(this.query=matchMedia(Lt),this.query.addEventListener("change",this.onChange),window.addEventListener("resize",this.onChange),this.onChange())}hostDisconnected(){this.query?.removeEventListener("change",this.onChange),window.removeEventListener("resize",this.onChange),this.query=null}};var R=$`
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
  @media ${yt(Lt)} {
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
  /* What a form says above its footer: stale notice, findings elsewhere, deadline effect (CFG-12). */
  .form-notes {
    display: grid;
    gap: 8px;
    margin-top: 12px;
  }
  .form-notes .banner {
    margin: 0;
    padding: 8px 12px;
    border-radius: var(--hc-radius, 8px);
    background: var(--hc-warning-bg, rgba(255, 152, 0, 0.12));
  }
  .form-notes .effects ul {
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--hc-font-s);
  }
  .form-notes .effects:empty {
    display: none;
  }
  [hidden] {
    display: none !important;
  }
`;function P(t){return t!==null&&typeof t=="object"&&!Array.isArray(t)?t:null}function v(t){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):null}function Ye(t){return v(t)??0}function T(t){return typeof t=="string"&&t!==""?t:null}function oi(t){let n=T(t);return n&&n.startsWith("/")&&!n.startsWith("//")&&!n.startsWith("/\\")?n:null}function si(t,n=4){if(!(t>0))return 1;let e=t/n,r=10**Math.floor(Math.log10(e));return([1,2,2.5,5,10].find(o=>o*r>=e)??10)*r}function ai(t){let n="",e=!1;for(let r of t){if(!r){e=!1;continue}n+=`${e?"L":"M"}${r.x} ${r.y}`,e=!0}return n}var li=["energy_water","telecommunication","insurance","other"],Rn="electricity_feed_in",Tn={contract:0,price:0,meter:0};function En(t){return q(t)?"energy_water":Kr.has(t)?"telecommunication":t==="insurance"?"insurance":"other"}function L(t,n,e=1){return t===null&&n===null?null:(t??0)+e*(n??0)}function Ls(t){return{contract:Ye(t.days_without_contract),price:Ye(t.days_without_price),meter:Ye(t.days_without_meter)}}function ci(t){return t.reduce((n,e)=>({contract:n.contract+e.contract,price:n.price+e.price,meter:n.meter+e.meter}),Tn)}function di(t){return t.contract+t.price+t.meter>0}function Xe(t,n,e=Tn){if(!t)return null;let r=v(t.fixed),i=v(t.consumption_costs),o=v(t.bonuses),s=v(t.total)??L(r,i),a=v(t.total_after_bonuses)??(s===null?null:s+(n?1:-1)*(o??0));return{fixed:r,consumptionCosts:i,bonuses:o,total:s,totalAfterBonuses:a,consumption:v(t.consumption),complete:typeof t.complete=="boolean"?t.complete:!di(e),missing:e}}function ui(t,n,e,r,i){let o=v(e)??L(t.total,v(n?.total)),s=o===null||t.total===null?0:o-t.total;return{fixed:L(t.fixed,v(n?.fixed)),consumptionCosts:L(t.consumptionCosts,v(n?.consumption_costs)),bonuses:t.bonuses,total:o,totalAfterBonuses:v(r)??L(t.totalAfterBonuses,s),consumption:L(t.consumption,v(n?.consumption)),complete:i,missing:t.missing}}var Ze={fixed:null,consumptionCosts:null,bonuses:null,total:null,totalAfterBonuses:null,consumption:null,complete:!0,missing:Tn};function Je(t,n=[]){if(t.every(r=>r===null))return null;let e=Ze;return t.forEach((r,i)=>{let o=r??{...Ze,complete:!1},s=n[i]??1;e={fixed:L(e.fixed,o.fixed,s),consumptionCosts:L(e.consumptionCosts,o.consumptionCosts,s),bonuses:L(e.bonuses,o.bonuses),total:L(e.total,o.total,s),totalAfterBonuses:L(e.totalAfterBonuses,o.totalAfterBonuses,s),consumption:L(e.consumption,o.consumption,s),complete:e.complete&&o.complete,missing:ci([e.missing,o.missing])}}),e}function Cn(t,n=[]){return{expectedBonuses:t.reduce((e,r)=>e+r.expectedBonuses,0),year:Je(t.map(e=>e.year),n)??Ze,soFar:Je(t.map(e=>e.soFar),n),previous:Je(t.map(e=>e.previous),n),previousSoFar:Je(t.map(e=>e.previousSoFar),n)}}function Pt(t){return typeof t=="number"?t:Number(String(t).slice(5,7))}function In(t,n){let e=t.kind==="mixed"||t.kind==="projected"?t.kind:"actual",r=Ls(t),i={...Xe(t,n,r)??Ze,complete:!di(r)},o=typeof t.complete=="boolean"?t.complete:i.complete,s=t.projected??null;return{month:Pt(t.month),kind:e,actual:i,figures:ui(i,s,t.expected_total,t.expected_total_after_bonuses,o),consumption:L(i.consumption,v(s?.consumption)),projection:s?.projection??null,previous:Xe(t.previous,n)}}function Ps(t,n){let e=t.income??t.category===Rn,r=(t.months??[]).map(d=>In(d,e)).sort((d,m)=>d.month-m.month),i=ci(r.map(d=>d.actual.missing)),o=t.total??null,s=Xe(o,e,i)??Je(r.map(d=>d.actual))??Ze,a=n?ui(s,o?.projected,o?.expected_total,o?.expected_total_after_bonuses,s.complete):s,l=n?{...s,complete:r.every(d=>d.kind==="projected"||d.actual.complete)}:null,u=(t.bonuses_expected??[]).reduce((d,m)=>d+Ye(m.amount),0);return{id:t.service_id,name:t.name,category:t.category,group:e?"income":t.group??En(t.category),unit:t.unit??null,meter:t.meter??r.some(d=>d.consumption!==null),income:e,year:a,expectedBonuses:n?v(o?.bonuses_expected)??u:0,soFar:l,previous:Xe(o?.previous,e),previousSoFar:n?Xe(o?.year_to_date?.previous,e):null,consumption:a.consumption,averageUnitPrice:v(t.average_unit_price),incompleteMonths:v(t.incomplete_months)??v(o?.incomplete_months)??r.filter(d=>!d.figures.complete).length,months:r}}function pi(t){let n=!!t.current,e=(t.services??[]).map(h=>Ps(h,n)),r=(h,f)=>h.name.localeCompare(f.name),i=(h,f)=>({key:h,rows:f.sort(r),...Cn(f)}),o=h=>{let f=li.indexOf(h);return f<0?li.length:f},s=new Map;for(let h of e.filter(f=>!f.income))s.set(h.group,[...s.get(h.group)??[],h]);let a=[...s.entries()].sort(([h],[f])=>o(h)-o(f)).map(([h,f])=>i(h,f)),l=e.filter(h=>h.income),u=l.length?i("income",l):null,d=Cn(a),m=u?Cn([d,u],[1,-1]):d;return{year:t.year,today:t.today,currency:t.currency??void 0,current:n,firstYear:Math.min(v(t.first_year)??t.year,t.year),blocks:a,income:u,costs:d,net:m,services:e,errors:t.errors??[]}}function O(t,n){return t?n==="after"?t.totalAfterBonuses:t.total:null}function te(t,n,e){let r=O(t,e),i=O(n,e);if(r===null||i===null)return{previous:i,delta:null,percent:null,complete:!1};let o=r-i;return{previous:i,delta:o,percent:Math.abs(i)<.005?null:o/Math.abs(i)*100,complete:!!(t?.complete&&n?.complete)}}function mi(t,n){let e=[];for(let r=n;r>=Math.min(t,n);r-=1)e.push(r);return e}function E(t,n,e=0,r=!1){if(!n||n.complete)return"";let i=[];return r&&i.push(t("costs.missing.projection")),n.missing.contract&&i.push(ve(t,"costs.missing.contract",n.missing.contract)),n.missing.price&&i.push(ve(t,"costs.missing.price",n.missing.price)),n.missing.meter&&i.push(ve(t,"costs.missing.meter",n.missing.meter)),!i.length&&e&&i.push(ve(t,"costs.missing.months",e)),i.length||i.push(t("costs.missing.other")),`${t("costs.incomplete")}: ${i.join(", ")}`}function hi(t,n){let e=n?t.services.filter(i=>i.id===n):t.services,r=[];for(let i=1;i<=12;i+=1){let o=0,s=0,a=0,l=null,u=null,d="actual",m=!0;for(let h of e){let f=h.months.find(g=>g.month===i);if(!f)continue;(f.kind==="projected"||f.kind==="mixed"&&d==="actual")&&(d=f.kind),m&&=f.figures.complete,h.income?a+=f.figures.total??0:(o+=f.figures.fixed??0,s+=f.figures.consumptionCosts??0);let b=f.previous?.total;b!=null&&(h.income?u=(u??0)+b:l=(l??0)+b)}e.every(h=>h.income)&&u!==null&&(l=-u),r.push({month:i,fixed:o,consumption:s,income:a,previous:l,kind:d,complete:m})}return r}function fi(t,n=720,e=260){let r=64,i=12,o=24,s=n-r-8,a=e-i-o,l=Math.max(0,...t.map(w=>Math.max(w.fixed+w.consumption,w.previous??0))),u=Math.min(0,...t.map(w=>Math.min(-w.income,w.previous??0))),d=si(l-u||1),m=Math.max(d,Math.ceil(l/d-1e-9)*d),h=u<0?Math.max(Math.floor(u/d+1e-9)*d,u-d/4):0,f=a/(m-h),b=w=>i+(m-w)*f,g=[];for(let w=Math.ceil(h/d-1e-9)*d;w<=m+d/2;w+=d)g.push({value:D(w)||0,y:D(b(w))});let x=s/12,I=Math.max(4,x*.6),gt=t.map((w,we)=>{let dn=D(r+we*x+(x-I)/2),ke=b(Math.max(0,w.fixed)),Be=b(Math.max(0,w.fixed)+Math.max(0,w.consumption));return{month:w.month,x:dn,width:D(I),fixed:{y:D(ke),height:D(b(0)-ke)},consumption:{y:D(Be),height:D(ke-Be)},income:{y:D(b(0)),height:D(b(-Math.max(0,w.income))-b(0))},hatched:w.kind!=="actual",mixed:w.kind==="mixed"}}),cn=t.map((w,we)=>w.previous===null?null:{x:D(r+we*x+x/2),y:D(b(w.previous))});return{width:n,height:e,left:r,top:i,plotWidth:s,plotHeight:a,zero:D(b(0)),ticks:g,bars:gt,line:cn}}function D(t){return Math.round(t*100)/100}var Fs=320,Os=280;var Ft=class{constructor(n){this.measuredWidth=null;this.observer=null;this.observed=null;this.host=n,n.addController(this)}get width(){let n=this.measuredWidth??(Dt()?Fs:720);return Math.max(Os,n)}measured(n){let e=Math.round(n);!(e>0)||e===this.measuredWidth||(this.measuredWidth=e,this.host.requestUpdate())}hostUpdated(){let n=this.host.renderRoot.querySelector("figure.chart");n!==this.observed&&(this.observer?.disconnect(),this.observed=n,!(!n||typeof ResizeObserver!="function")&&(this.observer??=new ResizeObserver(e=>{let r=e[e.length-1];r&&this.measured(r.contentRect.width)}),this.observer.observe(n)))}hostDisconnected(){this.observer?.disconnect(),this.observer=null,this.observed=null}};function gi(t){return t>=36?1:t>=24?2:3}var bi=$`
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
`;function An(t,n,e,r,i){return n.height<=0?p:Z`<rect class=${r} x=${t} y=${n.y} width=${e} height=${n.height} mask=${i?"url(#hc-hatch)":p}></rect>`}function Ot(t,n=!1){return c`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${t} x="0" y="0" width="18" height="12" mask=${n?"url(#hc-hatch)":p}></rect>
  </svg>`}function Ns(){return Z`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`}function vi(t){let{months:n,t:e,locale:r,currency:i}=t,o=fi(n,t.width),s=je(r),a=je(r,"long"),l=g=>_(g,i,r),u=g=>ti(g,i,r),d=n.some(g=>g.previous!==null),m=n.some(g=>g.kind!=="actual"),h=o.left+o.plotWidth,f=o.plotWidth/12,b=gi(f);return c`<figure class="chart">
    <figcaption class="visually-hidden">${e("costs.chart.title",{name:t.title})}</figcaption>
    <svg viewBox="0 0 ${o.width} ${o.height}" aria-hidden="true" focusable="false">
      <defs>${Ns()}</defs>
      ${o.ticks.map(g=>Z`<line class=${g.value===0?"axis":"grid"} x1=${o.left} x2=${h} y1=${g.y} y2=${g.y}></line>
          <text x=${o.left-6} y=${g.y+4} text-anchor="end">${u(g.value)}</text>`)}
      ${o.bars.map((g,x)=>Z`<g>
          ${An(g.x,g.fixed,g.width,"fixed",g.hatched)}
          ${An(g.x,g.consumption,g.width,"consumption",g.hatched)}
          ${An(g.x,g.income,g.width,"income",g.hatched)}
          ${n[x].complete?p:Z`<circle class="incomplete" cx=${g.x+g.width/2} cy=${Math.min(g.consumption.y,g.fixed.y,o.zero)-6} r="3"></circle>`}
          ${x%b===0?Z`<text x=${o.left+x*f+f/2} y=${o.height-6} text-anchor="middle">${s[x]}</text>`:p}
        </g>`)}
      ${d?Z`<path class="previous" d=${ai(o.line)}></path>
          ${o.line.map(g=>g?Z`<circle class="previous-dot" cx=${g.x} cy=${g.y} r="2.5"></circle>`:p)}`:p}
    </svg>
    <ul class="legend">
      <li>${Ot("fixed")}${e("costs.column.fixed")}</li>
      <li>${Ot("consumption")}${e("costs.column.consumption_costs")}</li>
      ${t.hasIncome?c`<li>${Ot("income")}${e("costs.income")}</li>`:p}
      ${m?c`<li>${Ot("consumption",!0)}${e("costs.chart.projected")}</li>`:p}
      ${d?c`<li>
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
  </figure>`}var yi=["year","month","service_id","service","category","group","kind","complete","days","days_without_contract","days_without_price","days_without_meter","fixed","consumption_costs","consumption","unit","bonuses","total","total_after_bonuses","projected_fixed","projected_consumption_costs","projected_consumption","projection","expected_total","expected_total_after_bonuses","previous_total","previous_total_after_bonuses","currency"];function xi(t){return`household-costs-${t}.csv`}function $i(t,n){let e=At(n),r=e===","?";":",",i=a=>{if(a==null)return"";if(typeof a=="number")return Bs(a).replace(".",e);let l=String(a),u=/^[=+\-@\t\r]/.test(l)?`'${l}`:l;return/[",;\r\n]/.test(u)?`"${u.replace(/"/g,'""')}"`:u},o=[yi.join(r)],s=[...t.services??[]].sort((a,l)=>a.name.localeCompare(l.name));for(let a of s){let l=a.income??a.category===Rn,u=[...a.months??[]].sort((d,m)=>Pt(d.month)-Pt(m.month));for(let d of u){let m=In(d,l),h=d.projected??null,f=String(m.month).padStart(2,"0"),b={year:t.year,month:`${t.year}-${f}`,service_id:a.service_id,service:a.name,category:a.category,group:a.group??En(a.category),kind:m.kind,complete:m.figures.complete?"yes":"no",days:v(d.days),days_without_contract:v(d.days_without_contract),days_without_price:v(d.days_without_price),days_without_meter:v(d.days_without_meter),fixed:m.actual.fixed,consumption_costs:m.actual.consumptionCosts,consumption:m.actual.consumption,unit:a.unit??null,bonuses:m.actual.bonuses,total:m.actual.total,total_after_bonuses:m.actual.totalAfterBonuses,projected_fixed:v(h?.fixed),projected_consumption_costs:v(h?.consumption_costs),projected_consumption:v(h?.consumption),projection:h?.projection??null,expected_total:m.kind==="actual"?null:m.figures.total,expected_total_after_bonuses:m.kind==="actual"?null:m.figures.totalAfterBonuses,previous_total:m.previous?.total??null,previous_total_after_bonuses:m.previous?.totalAfterBonuses??null,currency:t.currency??null};o.push(yi.map(g=>i(b[g])).join(r))}}return`${o.join(`\r
`)}\r
`}function Bs(t){let n=t.toFixed(6).replace(/\.?0+$/,"");return n==="-0"?"0":n}var Us=/^(\d{4})-(\d{2})-(\d{2})$/;function Qe(t){if(typeof t!="string")return!1;let n=Us.exec(t);return n?new Date(Date.UTC(+n[1],+n[2]-1,+n[3])).toISOString().slice(0,10)===t:!1}function Mn(t){let[n,e,r]=t.split("-").map(Number);return new Date(Date.UTC(n,e-1,r))}function _i(t){return t.toISOString().slice(0,10)}function et(t,n){let e=Mn(t);return e.setUTCDate(e.getUTCDate()+n),_i(e)}function Dn(t,n){let[e,r,i]=t.split("-").map(Number),o=e*12+(r-1)+n,s=Math.floor(o/12),a=o-s*12,l=new Date(Date.UTC(s,a+1,0)).getUTCDate();return _i(new Date(Date.UTC(s,a,Math.min(i,l))))}function wi(t,n){return Math.round((Mn(n).getTime()-Mn(t).getTime())/864e5)}function Te(t=new Date){let n=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${n}-${e}-${r}`}var ki=$`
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
`;var Ee=$`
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
`;var Ie=$`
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
`;var Ci=["fixed","consumption_costs","bonuses","total"],qs=new Set(["unreadable","meter_unreadable","calculation_failed"]);function Ln(t,n,e){return t?n==="fixed"?t.fixed:n==="consumption_costs"?t.consumptionCosts:n==="bonuses"?t.bonuses:O(t,e):null}var Pn=class extends k{constructor(){super();this.request=0;this.viewport=new H(this);this.chartWidth=new Ft(this);this.t=e=>e,this.locale="en",this.currentYear=Number(Te().slice(0,4)),this.year=this.currentYear,this.result=null,this.view=null,this.error=null,this.loading=!1,this.selected=null,this.basis="before"}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},year:{state:!0},result:{state:!0},view:{state:!0},error:{state:!0},loading:{state:!0},selected:{state:!0},basis:{state:!0}}}static{this.styles=[R,Ie,Ee,ki,bi,$`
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
    `]}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load(this.year)}async load(e){let r=++this.request;this.loading=!0;try{let i=await qr(this.ws,e);if(r!==this.request)return;this.result=i,this.view=pi(i),this.view.current&&(this.currentYear=this.view.year),this.selected&&!this.view.services.some(o=>o.id===this.selected)&&(this.selected=null),this.error=null}catch(i){if(r!==this.request)return;this.error=i??new Error("unknown")}finally{r===this.request&&(this.loading=!1)}}selectYear(e){this.year=Number(e.target.value),this.load(this.year)}toggle(e){this.selected=this.selected===e.id?null:e.id}download(){if(!this.result||this.error)return;let e=new Blob([$i(this.result,this.locale)],{type:"text/csv;charset=utf-8"}),r=URL.createObjectURL(e),i=document.createElement("a");i.href=r,i.download=xi(this.result.year),i.style.display="none",this.renderRoot.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),0)}money(e){return _(e,this.view?.currency??this.currency,this.locale)}mark(e){return e?c`<details class="mark"><summary aria-label=${e}>!</summary><span class="mark-note">${e}</span></details>`:p}render(){let e=this.t,r=this.view,i=mi(r?.firstYear??this.year,Math.max(this.currentYear,this.year));return c`<div class="page">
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
      ${this.error?c`<div class="card error-text" role="alert">${M(this.error,e)}</div>`:p}
      ${r&&!this.error?this.renderYear(r):p}
    </div>`}renderYear(e){let r=this.t;if(!e.services.length&&!e.errors.length)return c`<p>${r("costs.no_services")}</p>`;let i=e.services.find(o=>o.id===this.selected)??null;return c`
      ${e.errors.length?c`<div class="card" role="alert">
            <p class="error-heading">${r("costs.error.heading")}</p>
            <ul class="flush">
              ${e.errors.map(o=>{let s=qs.has(o.code)?o.code:"other";return c`<li>${r(`costs.error.${s}`,{name:o.name})}</li>`})}
            </ul>
          </div>`:p}
      ${e.current?c`<p class="muted flush">
            ${r("costs.current_note",{date:y(e.today,this.locale)})}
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
        ${vi({months:hi(e,i?.id??null),t:r,locale:this.locale,currency:e.currency,title:i?.name??r("costs.household"),hasIncome:i?i.income:!!e.income,width:this.chartWidth.width})}
      </section>
    `}renderTable(e){let r=this.t,i=e.current;return c`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${r("costs.column.service")}</th>
          ${Ci.map(o=>c`<th class="num" scope="col">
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
              ${ee(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}
              ${a!==null?c` · ${i("costs.average_price",{price:_(a,e.currency,this.locale,4),unit:r.unit??""})}`:p}
            </span>`:p}
        ${r.incompleteMonths?c`<span class="sub">${ve(i,"costs.months.incomplete",r.incompleteMonths)}</span>`:p}
      </th>
      ${this.renderFigures(e,r,r.incompleteMonths,r.income)}
    </tr>`}renderTotalRow(e,r,i,o,s=!1){return c`<tr class=${o}>
      <th class="name" scope="row">${r}</th>
      ${this.renderFigures(e,i,0,s)}
    </tr>`}renderFigures(e,r,i,o){let s=this.t,a=this.basis,l=Ci.map(m=>{let h=m==="total"?this.mark(E(s,e.current?r.soFar:r.year,i)):p;if(!e.current)return c`<td class="num">${this.money(Ln(r.year,m,a))}${h}</td>`;let f=m==="total"?this.mark(E(s,r.year,i)):p,b=m==="bonuses"?r.expectedBonuses||null:Ln(r.year,m,a),g=b===null?m==="bonuses"?p:c`<span class="line sub expected">–</span>`:c`<span class="line sub expected"
              >${s(m==="bonuses"?"costs.expected_bonuses":"costs.expected_amount",{amount:this.money(b)})}${f}</span
            >`;return c`<td class="num">
        <span class="line">${this.money(Ln(r.soFar,m,a))}${h}</span>
        ${g}
      </td>`});if(!e.current){let m=te(r.year,r.previous,a);return c`${l}
        <td class="num">${this.money(m.previous)}${this.mark(E(s,r.previous))}</td>
        <td class="num">${this.renderDelta(m,o)}</td>`}let u=te(r.soFar,r.previousSoFar,a),d=te(r.year,r.previous,a);return c`${l}
      <td class="num">
        <span class="line">${this.money(u.previous)}${this.mark(E(s,r.previousSoFar))}</span>
        <span class="line sub">${s("costs.whole_year",{amount:this.money(d.previous)})}${this.mark(E(s,r.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(u,o)}</span>
        <span class="line sub expected">${this.renderDelta(d,o)}</span>
      </td>`}renderDelta(e,r=!1,i=!0){let o=this.t;if(e.delta===null)return c`–`;let s=r?-e.delta:e.delta,a=s>.005?"up":s<-.005?"down":"",l=ae(e.percent,this.locale);return c`<span class=${a}>${le(e.delta,this.view?.currency,this.locale)}${l?` (${l})`:""}</span>${e.complete||!i?p:this.mark(o("costs.comparison_incomplete"))}`}renderCards(e){let r=this.t,i=(o,s,a,l=!1)=>c`
      <li><h3>${s}</h3></li>
      ${o.rows.map(u=>this.renderServiceCard(e,u))}
      ${o.rows.length>1?this.renderTotalCard(e,a,o,l):p}`;return c`<ul class="cost-cards">
      ${e.blocks.map(o=>i(o,r(`costs.group.${o.key}`),r("costs.subtotal",{name:r(`costs.group.${o.key}`)})))}
      ${e.income?i(e.income,r("costs.income"),r("costs.income_total"),!0):p}
      ${e.income?this.renderTotalCard(e,r("costs.household_costs"),e.costs,!1,"total"):p}
      ${e.income?this.renderTotalCard(e,r("costs.income"),e.income,!0,"total"):p}
      ${this.renderTotalCard(e,e.income?r("costs.household_net"):r("costs.household_total"),e.net,!1,"total")}
    </ul>`}renderServiceCard(e,r){let i=this.t,o=this.selected===r.id,s=e.current?r.soFar?.consumption??null:r.consumption,a=r.averageUnitPrice,l=r.meter&&s!==null?`${ee(s,r.unit,this.locale)}${e.current?` ${i("costs.so_far")}`:""}${a!==null?` · ${i("costs.average_price",{price:_(a,e.currency,this.locale,4),unit:r.unit??""})}`:""}`:"";return c`<li class="cost-card ${o?"selected":""}">
      <button type="button" class="card-main" aria-expanded=${o?"true":"false"} aria-controls="months" @click=${()=>this.toggle(r)}>
        <span class="card-primary">${r.name}</span>
        ${l?c`<span class="card-secondary">${l}</span>`:p}
      </button>
      ${this.renderCardFigures(e,r,r.incompleteMonths,r.income)}
    </li>`}renderTotalCard(e,r,i,o,s=""){return c`<li class="cost-card ${s}">
      <span class="card-primary">${r}</span>
      ${this.renderCardFigures(e,i,0,o)}
    </li>`}renderCardFigures(e,r,i,o){let s=this.t,a=this.basis,l=new Set,u=b=>b&&l.add(b),d=(b,g)=>c`<dt>${b}</dt><dd>${g}</dd>`,m=`${s("costs.column.previous")} (${e.year-1})`,h;if(e.current){let b=te(r.soFar,r.previousSoFar,a),g=te(r.year,r.previous,a);u(E(s,r.soFar,i)),u(E(s,r.year,i)),u(E(s,r.previousSoFar)),u(E(s,r.previous)),(!b.complete&&b.delta!==null||!g.complete&&g.delta!==null)&&u(s("costs.comparison_incomplete"));let x=O(r.year,a);h=c`${d(`${s("costs.column.total")} ${s("costs.so_far")}`,this.money(O(r.soFar,a)))}
        ${d(s("costs.expected_year_end"),c`<span class="expected">${x===null?"–":this.money(x)}</span>`)}
        ${d(m,c`${this.money(b.previous)}<span class="sub">${s("costs.whole_year",{amount:this.money(g.previous)})}</span>`)}
        ${d(s("costs.column.difference"),c`${this.renderDelta(b,o,!1)}<span class="sub expected">${this.renderDelta(g,o,!1)}</span>`)}`}else{let b=te(r.year,r.previous,a);u(E(s,r.year,i)),u(E(s,r.previous)),!b.complete&&b.delta!==null&&u(s("costs.comparison_incomplete")),h=c`${d(s("costs.column.total"),this.money(O(r.year,a)))}
        ${d(m,this.money(b.previous))}
        ${d(s("costs.column.difference"),this.renderDelta(b,o,!1))}`}let f=e.current?r.expectedBonuses:0;return c`<dl class="figures">${h}
        ${f?d(s("costs.column.bonuses"),s("costs.expected_bonuses",{amount:this.money(f)})):p}</dl>
      ${l.size?c`<ul class="notes">${[...l].map(b=>c`<li>${b}</li>`)}</ul>`:p}`}renderMonthCard(e,r,i){let o=this.t,s=this.basis,a=r.figures,l=r.kind!=="actual",u=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete,d=te(a,r.previous,s),m=[E(o,a,0,u),E(o,r.previous),!d.complete&&d.delta!==null?o("costs.comparison_incomplete"):""].filter(Boolean),h=[`${o("costs.column.fixed")} ${this.money(a.fixed)}`,`${o("costs.column.consumption_costs")} ${this.money(a.consumptionCosts)}`,...e.meter?[`${o("costs.column.consumption")} ${ee(r.consumption,e.unit,this.locale)}`]:[],...a.bonuses?[`${o("costs.column.bonuses")} ${this.money(a.bonuses)}`]:[]];return c`<li class="cost-card">
      <span class="card-primary ${l?"expected":""}">${i}${l?` (${o(`costs.kind.${r.kind}`)})`:""} · ${this.money(O(a,s))}</span>
      <span class="card-secondary">${h.join(" · ")}</span>
      <dl class="figures">
        <dt>${o("costs.column.previous")}</dt><dd>${this.money(O(r.previous,s))}</dd>
        <dt>${o("costs.column.difference")}</dt><dd>${this.renderDelta(d,e.income,!1)}</dd>
      </dl>
      ${m.length?c`<ul class="notes">${m.map(f=>c`<li>${f}</li>`)}</ul>`:p}
    </li>`}renderMonths(e,r){let i=this.t,o=je(this.locale,"long");return c`<section class="card" id="months" aria-labelledby="months-title">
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
    </section>`}renderMonth(e,r,i){let o=this.t,s=this.basis,a=r.figures,l=r.kind!=="actual",u=l?"num expected":"num",d=r.kind==="projected"&&(r.projection==="unavailable"||r.projection===null)&&!a.complete;return c`<tr>
      <th class="name" scope="row">
        ${i}
        ${l?c`<span class="sub expected">${o(`costs.kind.${r.kind}`)}</span>`:p}
      </th>
      <td class=${u}>${this.money(a.fixed)}</td>
      <td class=${u}>${this.money(a.consumptionCosts)}</td>
      ${e.meter?c`<td class=${u}>${ee(r.consumption,e.unit,this.locale)}</td>`:p}
      <td class=${u}>${this.money(a.bonuses)}</td>
      <td class=${u}>${this.money(O(a,s))}${this.mark(E(o,a,0,d))}</td>
      <td class="num">${this.money(O(r.previous,s))}${this.mark(E(o,r.previous))}</td>
      <td class="num">${this.renderDelta(te(a,r.previous,s),e.income)}</td>
    </tr>`}};S("household-contracts-costs",Pn);var Si="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",Ri="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",Ti="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",Ei="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",Ii="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",ye="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",Ai="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",Ae="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";function C(t){return c`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${t}></path></svg>`}var Hs=560,Vs=860,Fn=class extends k{constructor(){super();this.viewport=new H(this);this.heading="",this.open=!1,this.wide=!1,this.compact=!1,this.t=e=>e}static{this.properties={heading:{type:String},open:{type:Boolean},wide:{type:Boolean,reflect:!0},compact:{type:Boolean,reflect:!0},t:{attribute:!1}}}static{this.styles=[R,$`
      dialog {
        background: var(--ha-dialog-surface-background, var(--card-background-color));
        color: var(--primary-text-color);
        border: 0;
        border-radius: var(--ha-dialog-border-radius, 24px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 0;
        width: min(${Hs}px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100vh - 32px);
        max-height: calc(100dvh - 32px);
        overflow: hidden;
      }
      /* Only the window is widened: ":host([wide]) dialog" would outrank
         "dialog.full" and leave a wide dialog short of the screen's edge. */
      :host([wide]) dialog.window {
        width: min(${Vs}px, calc(100vw - 32px));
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
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${C(Ti)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </div>
    </dialog>`}updated(e){if(!e.has("open"))return;let r=this.renderRoot.querySelector("dialog");r&&(this.open&&!r.open&&r.showModal(),!this.open&&r.open&&r.close())}disconnectedCallback(){this.renderRoot.querySelector("dialog")?.close(),super.disconnectedCallback()}onCancel(e){e.preventDefault(),this.cancel()}cancel(){this.dispatchEvent(new CustomEvent("hc-dialog-cancel",{bubbles:!0,composed:!0}))}};S("household-contracts-dialog",Fn);function tt(t){return c`<household-contracts-dialog open compact .heading=${t.heading} .t=${t.t??(n=>n)} @hc-dialog-cancel=${t.onCancel}>
    ${t.body}
    <button slot="footer" type="button" @click=${t.onCancel}>${t.cancel}</button>
    <button slot="footer" type="button" class=${t.danger?"primary danger":"primary"} @click=${t.onConfirm}>${t.confirm}</button>
  </household-contracts-dialog>`}function Me(t,n,e){return tt({heading:t("discard_form.title"),body:c`<p class="flush">${t("discard_form.question")}</p>`,cancel:t("action.keep_editing"),confirm:t("discard_form.confirm"),danger:!0,t,onCancel:n,onConfirm:e})}var nt=8,Ws=0,On=class extends k{constructor(){super();this.uid=`m${Ws+=1}`;this.focusOnOpen="first";this.onOutside=e=>{e.composedPath().includes(this)||this.close(!1)};this.onViewport=()=>this.close(!1);this.items=[],this.label="",this.open=!1}static{this.properties={items:{attribute:!1},label:{type:String},open:{state:!0}}}static{this.styles=[R,$`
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
        max-width: min(320px, calc(100vw - ${2*nt}px));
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
      >${C(Ei)}</button>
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
      </div>`}updated(e){if(!e.has("open"))return;let r=this.popup();if(r)if(this.open){r.showPopover&&!r.matches(":popover-open")&&r.showPopover(),this.place(r);let i=this.menuItems();(this.focusOnOpen==="last"?i[i.length-1]:i[0])?.focus(),window.addEventListener("pointerdown",this.onOutside,!0),window.addEventListener("resize",this.onViewport),window.addEventListener("scroll",this.onViewport,!0)}else r.hidePopover&&r.matches(":popover-open")&&r.hidePopover(),this.unlisten()}disconnectedCallback(){this.unlisten(),super.disconnectedCallback()}unlisten(){window.removeEventListener("pointerdown",this.onOutside,!0),window.removeEventListener("resize",this.onViewport),window.removeEventListener("scroll",this.onViewport,!0)}popup(){return this.renderRoot.querySelector(".popup")}trigger(){return this.renderRoot.querySelector(".trigger")}menuItems(){return[...this.renderRoot.querySelectorAll('[role="menuitem"]')]}place(e){let r=this.trigger()?.getBoundingClientRect();if(!r)return;let i=e.offsetWidth,o=e.offsetHeight,s=Math.max(nt,Math.min(r.right-i,window.innerWidth-i-nt)),a=r.bottom+4,l=a+o>window.innerHeight-nt?Math.max(nt,r.top-o-4):a;e.style.left=`${Math.round(s)}px`,e.style.top=`${Math.round(l)}px`}toggle(){this.open?this.close(!0):this.show("first")}show(e){this.focusOnOpen=e,this.open=!0}close(e){this.open&&(this.open=!1,e&&this.trigger()?.focus())}choose(e){e.disabled||(this.close(!0),e.run())}onTriggerKey(e){(e.key==="ArrowDown"||e.key==="ArrowUp")&&(e.preventDefault(),this.show(e.key==="ArrowUp"?"last":"first"))}onMenuKey(e){let r=this.menuItems(),i=r.indexOf(this.renderRoot.querySelector('[role="menuitem"]:focus')),o=-1;switch(e.key){case"ArrowDown":o=(i+1)%r.length;break;case"ArrowUp":o=(i-1+r.length)%r.length;break;case"Home":o=0;break;case"End":o=r.length-1;break;case"Escape":e.preventDefault(),e.stopPropagation(),this.close(!0);return;case"Tab":this.close(!1);return;default:return}e.preventDefault(),r[o]?.focus()}};S("household-contracts-menu",On);function Mi(t){if(t==null||t==="")return"";let n=typeof t=="number"?t:Number(t);return Number.isFinite(n)?n<0?"back_payment":"refund":""}function rt(t,n){return t===""?null:n==="electricity_feed_in"?t==="refund"?"further_payment":"repayment":t}function Nn(t,n,e,r,i,o){let s=rt(Mi(t),n);if(s===null)return"–";let a=Math.abs(Number(t)),l=_(a,r,i,o);return a<.005?l:e("billing.balance.directed",{amount:l,direction:e(`billing.direction.${s}`)})}function Nt(t){let n=P(t),e=n?v(n.balance):null;if(!n||e===null)return null;let r=n.warning==="shortfall"||n.warning==="surplus"?n.warning:null;return{balance:e,low:v(n.balance_low),high:v(n.balance_high),advances:v(n.advances),threshold:v(n.warning_threshold),drift:v(n.consumption_drift),warning:r,projection:T(n.projection),assumedPrices:n.assumed_prices===!0,periodStart:T(n.period_start),periodEnd:T(n.period_end)}}function it(t){let n=P(t),e=n?v(n.amount):null;return!n||e===null?null:{amount:e,basis:typeof n.basis=="string"?n.basis:"unavailable",consumptionPerYear:v(n.consumption_per_year),unit:typeof n.unit=="string"&&n.unit!==""?n.unit:null,incomplete:n.incomplete===!0,income:n.income===!0}}function Bt(t,n){return t.basis==="fixed_only"&&q(n)}function Li(t){return t.kind==="unreadable"||t.kind==="gaps"||t.kind==="issues"||t.kind==="warning"}function Pi(t){if(t.readable===!1)return{kind:"unreadable"};if(!t.contract)return{kind:"no_contract"};let n=t.gaps?.length??0;if(n>0)return{kind:"gaps",count:n};let e=(t.issues??[]).filter(i=>i!=="period_gap"&&i!=="contract_gap").length;if(e>0)return{kind:"issues",count:e};let r=Nt(t.balance);return r?.warning?{kind:"warning",direction:r.warning,amount:Math.abs(r.balance)}:t.next_deadline&&t.next_deadline.date?{kind:"deadline",deadline:t.next_deadline}:{kind:"none"}}function Di(t){let n=_n.indexOf(t);return n<0?_n.length:n}function Fi(t){let n=[...t].sort((o,s)=>Di(o.category)-Di(s.category)||o.name.localeCompare(s.name)),e=new Map;for(let o of n)e.set(o.category,(e.get(o.category)??0)+1);let r=[],i=null;for(let o of n)o.category!==i&&(e.get(o.category)??0)>=2&&r.push({type:"heading",category:o.category}),i=o.category,r.push({type:"service",service:o});return r}function Oi(t){let n=0,e=0;for(let r of t){let i=it(r.monthly_cost);i&&(e+=1,n+=i.income?-i.amount:i.amount)}return e<2?null:{amount:n,without:t.length-e}}var Ni="/config/integrations/integration/household_contracts",zs=1040,Bn=class extends k{constructor(){super();this.loading=!1;this.viewport=new H(this);this.t=e=>e,this.locale="en",this.basePath="/household-contracts",this.result=null,this.error=null}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},basePath:{attribute:!1},result:{state:!0},error:{state:!0}}}static{this.styles=[R,Ee,$`
      :host {
        display: block;
      }
      .page {
        max-width: ${zs}px;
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
    `]}connectedCallback(){super.connectedCallback(),this.ws&&!this.result&&this.load()}willUpdate(){this.ws&&!this.result&&!this.loading&&!this.error&&this.load()}async load(){this.loading=!0;try{this.result=await Rt(this.ws),this.error=null}catch(e){this.error=e??new Error("unknown")}finally{this.loading=!1}}get shownCurrency(){return this.result?.currency??this.currency}perMonth(e){return _(e,this.shownCurrency,this.locale,0)}render(){let e=this.t;if(this.error)return c`<div class="page"><div class="card error-text" role="alert">${M(this.error,e)}</div></div>`;if(!this.result)return c`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let r=this.result.services??[],i=Oi(r);return c`<div class="page ${this.viewport.narrow?"narrow":""}">
      <div class="head">
        <a class="button small" href=${Ks(this.result.entry_id)}>${e("overview.add")}</a>
      </div>
      ${r.length===0?c`<p>${e("overview.no_services")}</p>`:c`<div class="card list">
            <ul>
              ${Fi(r).map(o=>o.type==="heading"?c`<li class="heading" id="cat-${o.category}">${e(`category.${o.category}`)}</li>`:c`<li>${this.renderRow(o.service)}</li>`)}
            </ul>
            ${i?this.renderTotal(i.amount,i.without):p}
          </div>`}
    </div>`}costText(e){let r=this.t,i=it(e.monthly_cost);if(!i)return{main:"–",note:null};let o=this.perMonth(i.amount);return{main:r(i.income?"overview.cost_income":"overview.cost",{amount:o}),note:Bt(i,e.category)?r("overview.fixed_only"):null}}nextText(e){let r=this.t;switch(e.kind){case"unreadable":return r("overview.unreadable");case"no_contract":return r("overview.no_contract");case"gaps":return r("overview.gaps",{count:e.count});case"issues":return r("overview.issues",{count:e.count});case"warning":return r(`overview.warning.${e.direction}`,{amount:_(e.amount,this.shownCurrency,this.locale,0)});case"deadline":return`${y(e.deadline.date,this.locale)} ${r(`deadline_kind.${e.deadline.kind}`)}`;case"none":return"–"}}renderRow(e){let r=this.t,i=e.contract,o=this.costText(e),s=Pi(e),a=this.nextText(s),l=Li(s),u=o.note?`${o.main}, ${o.note}`:o.main;return c`<a
      class="row"
      href="${this.basePath}/${encodeURIComponent(e.service_id)}"
      aria-label=${r("overview.row_label",{name:e.name,cost:u,next:a})}
      data-next=${s.kind}
      @click=${d=>this.open(d,e)}
    >
      <span class="name">
        <strong>${e.name}</strong>
        <span class="secondary">${i?Mt(i.supplier,i.tariff):"–"}</span>
      </span>
      <span class="cost">${o.main} ${o.note?c`<span class="secondary">${o.note}</span>`:p}</span>
      <span class="next ${l?"problem":s.kind==="none"?"none":""} ${s.kind==="unreadable"?"unreadable":""}"
        >${l?C(Ae):p}<span>${a}</span></span
      >
      <span class="chevron">${C(Ai)}</span>
    </a>`}renderTotal(e,r){let i=this.t;return c`<div class="total" role="status">
      <span>${i("overview.total")}</span>
      <span class="amount">${i("overview.cost",{amount:this.perMonth(e)})}</span>
      <span class="secondary">${r===0?"":i(r===1?"overview.without_one":"overview.without",{count:r})}</span>
    </div>`}open(e,r){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent("hc-navigate",{detail:{path:`${this.basePath}/${encodeURIComponent(r.service_id)}`},bubbles:!0,composed:!0})))}};function Ks(t){return t?`${Ni}#config_entry=${encodeURIComponent(t)}`:Ni}S("household-contracts-overview",Bn);var Bi=/^-?\d+(\.\d+)?$/;function A(t){if(!Bi.test(t))return null;let n=t.startsWith("-"),e=n?t.slice(1):t,[r,i=""]=e.split("."),o=BigInt(r+i);return{coef:n?-o:o,scale:i.length}}function N(t){let n=t.coef<0n,e=(n?-t.coef:t.coef).toString(),r=t.scale;for(;r>0&&e.endsWith("0")&&e.length>1;)e=e.slice(0,-1),r-=1;r>0&&e==="0"&&(r=0),e=e.padStart(r+1,"0");let i=e.slice(0,e.length-r),o=e.slice(e.length-r);return(n&&e.replace(/0/g,"")!==""?"-":"")+(o?`${i}.${o}`:i)}function Ui(t){let n=A(t);if(n===null)return 0;let e=N(n),r=e.indexOf(".");return r<0?0:e.length-r-1}function ne(t){return 10n**BigInt(t)}function Un(t,n,e){let r=t*ne(e),i=n;i<0n&&(r=-r,i=-i);let o=r<0n,s=o?-r:r,a=s/i,u=s%i*2n;return(u>i||u===i&&a%2n===1n)&&(a+=1n),{coef:o?-a:a,scale:e}}function js(t,n){return t.scale<=n?t:Un(t.coef,ne(t.scale),n)}function qi(t,n,e=6){let r=A(t),i=A(n);if(r===null||i===null)return null;let o=ne(2+i.scale)+i.coef,s=r.coef*o,a=ne(r.scale+i.scale+2);return N(Un(s,a,e))}function Hi(t,n,e=10){let r=A(t),i=A(n);if(r===null||i===null)return null;let o=ne(2+i.scale)+i.coef;if(o===0n)return null;let s=r.coef*ne(2+i.scale),a=o*ne(r.scale);return N(Un(s,a,e))}function ot(t){let n=t.trim().replace(/\s+/g,"").replace("−","-");if(n===""||(n.match(/[.,]/g)??[]).length>1)return null;let r=n.replace(",","."),i=r.startsWith(".")?`0${r}`:r.replace(/^-\./,"-0.");if(!Bi.test(i))return null;let o=A(i);return o===null?null:N(o)}function Vi(t,n){let e=A(t),r=A(n);if(e===null||r===null)return null;let i=Math.max(e.scale,r.scale),o=e.coef*ne(i-e.scale),s=r.coef*ne(i-r.scale);return o===s?0:o<s?-1:1}function st(t,n=6){let e=A(t);return e===null?t:N(js(e,n))}function Gs(t){return t.first_term_end?t.first_term_end:t.minimum_term&&t.start?et(Dn(t.start,t.minimum_term),-1):null}function at(t){return t.end?t.end:t.renewal==="none"?Gs(t):null}function Wi(t,n){let e=at(t);return!e||!n.valid_from?!1:(n.in_arrears?Dn(n.valid_from,-(n.interval_months??1)):n.valid_from)>e}function V(t,n){if(!n)return null;let e=null;for(let r of t)r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e?e.rate:null}function W(t,n){let e=t.taxed!==!1;if(t.includes_tax&&t.gross!==void 0)return e?{net:n===null?null:Hi(t.gross,n),gross:t.gross}:{net:t.gross,gross:t.gross};let r=t.net??null;return r===null?{net:null,gross:null}:e?{net:r,gross:n===null?null:qi(r,n,6)}:{net:r,gross:r}}function qn(t,n){if(!t.start||t.start>n)return!1;let e=at(t);return!e||n<=e}function lt(t,n){let e=null;return t.contracts.forEach((r,i)=>{qn(r,n)&&(e===null||r.start>t.contracts[e].start)&&(e=i)}),e}var ct=["price_period","notice","bonus","advance","bill"],Vn={tax_period:"tax_periods",conversion_period:"conversion_periods",contract:"contracts",price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"};function Ut(t){return ct.includes(t.kind)?`contract:${t.contract}/${t.kind}:${t.index}`:`${t.kind}:${t.index}`}function B(t){return JSON.parse(JSON.stringify(t))}function U(t){return Array.isArray(t)?`[${t.map(U).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.entries(t).filter(([,e])=>e!==void 0).sort(([e],[r])=>e<r?-1:e>r?1:0).map(([e,r])=>`${JSON.stringify(e)}:${U(r)}`).join(",")}}`:JSON.stringify(t)??"null"}function Wn(t,n){return t===null||n===null?!1:U(t)!==U(n)}function zi(t){return{...t,price_periods:t.price_periods??[],notices:t.notices??[],bonuses:t.bonuses??[],advances:t.advances??[],bills:t.bills??[]}}function Ki(t){let n=B(t);return n.tax_periods=n.tax_periods??[],n.conversion_periods=n.conversion_periods??[],n.contracts=(n.contracts??[]).map(zi),n}function zn(t,n){let e=Vn[n.kind];if(ct.includes(n.kind)){let r=t.contracts[n.contract??-1];if(!r)throw new RangeError(`no contract ${n.contract}`);return r[e]}return t[e]}function xe(t,n){try{return zn(t,n)[n.index]}catch{return}}function ji(t,n,e){let r=B(t),i=zn(r,n),o=n.kind==="contract"?zi(e):e,s=n.index;return s<0||s>=i.length?(i.push(B(o)),s=i.length-1):i[s]=B(o),{data:r,ref:{...n,index:s}}}function Gi(t,n){let e=xe(t,n);if(!e)return{};if(n.kind==="contract"){let r=e;return{price_periods:r.price_periods.length,notices:r.notices.length,bonuses:r.bonuses.length,advances:r.advances.length,bills:(r.bills??[]).length}}if(n.kind==="price_period"){let r=e,i=t.contracts[n.contract??-1],o=r.period_id?i.notices.filter(s=>s.period_id===r.period_id).length:0;return{components:r.components.length,linked_notices:o}}return{}}function Yi(t,n){let e=B(t),r=zn(e,n),[i]=r.splice(n.index,1);if(n.kind==="price_period"&&i){let o=i.period_id;if(o)for(let s of e.contracts[n.contract??-1].notices)s.period_id===o&&(s.period_id=null)}return e}function Kn(t,n,e){let r=W(t,e);return(n==="gross"?r.gross:r.net)??""}function Ji(t,n,e,r){let i=ot(e);if(i===null)return null;let{net:o,gross:s,includes_tax:a,...l}=t;return ot(Kn(t,n,r))===i?B(t):n==="gross"&&t.taxed!==!1?{...l,gross:i,includes_tax:!0}:{...l,net:i}}function jn(t){let n=B(t);Js(n);for(let e of n.contracts)for(let r of e.price_periods)r.components=r.components.map(i=>{let{gross:o,includes_tax:s,net:a,...l}=i;return s&&o!==void 0?{...l,gross:o,includes_tax:!0}:a===void 0?l:{...l,net:a}});return n}var Ys=["source_ref","lead_days"];function Hn(t){for(let n of Ys)delete t[n]}function Js(t){[...t.tax_periods??[],...t.conversion_periods??[]].forEach(Hn);for(let n of t.contracts??[]){Hn(n);for(let e of[n.price_periods,n.notices,n.bonuses,n.advances,n.bills??[]])(e??[]).forEach(Hn)}}var Xs={contract:"contract_id",price_period:"period_id",notice:"notice_id",bonus:"bonus_id",advance:"advance_id",bill:"bill_id"};function Gn(t,n){let e=Xs[t],r=e&&n?n[e]:void 0;return typeof r=="string"&&r?r:void 0}function Yn(t,n){let e={kind:n.kind,isNew:!1,index:n.index};ct.includes(n.kind)&&(e.contract=n.contract,e.contractId=Gn("contract",t.contracts[n.contract??-1]));let r=n.index>=0?xe(t,n):void 0;return r?(e.id=Gn(n.kind,r),e.id||(e.value=U(r)),e):(e.isNew=!0,e)}function Zs(t,n,e){if(n==="contract")return t.contracts;if(n==="tax_period")return t.tax_periods;if(n==="conversion_period")return t.conversion_periods??[];let r=t.contracts[e??-1];if(!r)return;let i={price_period:"price_periods",notice:"notices",bonus:"bonuses",advance:"advances",bill:"bills"}[n];return r[i??""]??[]}function qt(t,n){let e;if(ct.includes(n.kind)&&(e=n.contractId?t.contracts.findIndex(s=>s.contract_id===n.contractId):n.contract,e===void 0||e<0||!t.contracts[e]))return null;let r=Zs(t,n.kind,e);if(!r)return null;let i=s=>e===void 0?{kind:n.kind,index:s}:{kind:n.kind,contract:e,index:s};if(n.isNew)return i(r.length);if(n.id){let s=r.findIndex(a=>Gn(n.kind,a)===n.id);return s<0?null:i(s)}let o=r.findIndex(s=>U(s)===n.value);return o>=0?i(o):n.index<r.length?i(n.index):null}var Qs=/^([^[\]]+)((?:\[\d+\])*)$/;function Jn(t){let n=[];for(let e of t.split(".")){if(e==="")continue;let r=Qs.exec(e);if(!r){n.push({name:e});continue}let i=[...r[2].matchAll(/\[(\d+)\]/g)].map(o=>Number(o[1]));if(i.length===0)n.push({name:r[1]});else{n.push({name:r[1],index:i[0]});for(let o of i.slice(1))n.push({name:"",index:o})}}return n}var Ht=Object.fromEntries(Object.entries(Vn).map(([t,n])=>[n,t])),ea=new Set(["net","gross","includes_tax"]);function Xi(t){if(t.length===0)return null;let[n,e]=t;if(n.name==="components"&&n.index!==void 0){if(!e)return`components[${n.index}]`;let r=ea.has(e.name)?"amount":e.name;return`components[${n.index}].${r}`}return n.name}function Zi(t){let n=Jn(t),[e,r]=n;if(!e||e.index===void 0||!(e.name in Ht))return{ref:null,field:e?e.name:null};let i=Ht[e.name];if(i==="contract"&&r&&r.index!==void 0&&r.name in Ht){let o=Ht[r.name];if(o!=="contract"&&o!=="tax_period"&&o!=="conversion_period")return{ref:{kind:o,contract:e.index,index:r.index},field:Xi(n.slice(2))}}return i==="contract"||i==="tax_period"||i==="conversion_period"?{ref:{kind:i,index:e.index},field:Xi(n.slice(1))}:{ref:null,field:e.name}}function Qi(t){let n=new Map,e=[];for(let r of t){let{ref:i}=Zi(r.path??"");if(i===null){e.push(r);continue}let o=Ut(i),s=n.get(o)??[];s.push(r),n.set(o,s)}return{byItem:n,general:e}}function eo(t){let n=new Map;for(let e of t){let{field:r}=Zi(e.path??""),i=n.get(r)??[];i.push(e),n.set(r,i)}return n}var Vt=class{constructor(n){this.saving=!1;this.queued=[];this.stale=!1;this.base=n}get revision(){return this.base}get isStale(){return this.stale}onMessage(n){return this.saving?(this.queued.push(n),this.stale):(n!==this.base&&(this.stale=!0),this.stale)}startSave(){this.saving=!0,this.queued=[]}saved(n){let e=this.base;return this.saving=!1,this.base=n,this.queued.some(r=>r!==n&&r!==e)&&(this.stale=!0),this.queued=[],this.stale}failed(){this.saving=!1;let n=this.queued;this.queued=[];for(let e of n)this.onMessage(e);return this.stale}rejectedStale(){this.saving=!1,this.queued=[],this.stale=!0}};var Le=class{constructor(n){this.timer=null;this.sequence=0;this.answered="";this.running=0;this.request=n.request,this.onResult=n.onResult,this.onError=n.onError??(()=>{}),this.delay=n.delay??500,this.keyOf=n.keyOf??null}get answeredKey(){return this.answered}get pending(){return this.timer!==null||this.running>0}schedule(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.run(n)},this.delay)}async now(n){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null;let e=this.sequence;this.running+=1;try{let r=await this.request(n);return e===this.sequence&&this.answer(n,r),r}finally{this.running-=1}}cancel(){this.sequence+=1,this.timer!==null&&clearTimeout(this.timer),this.timer=null}async run(n){let e=this.sequence;this.running+=1;try{let r=await this.request(n);e===this.sequence&&this.answer(n,r)}catch(r){e===this.sequence&&this.onError(r)}finally{this.running-=1}}answer(n,e){this.keyOf&&(this.answered=this.keyOf(n)),this.onResult(e)}};var ta=3e4,na=3e5,Wt=class{constructor(n){this.result=null;this.data=null;this.overview=null;this.balance=null;this.loadError=null;this.loadedId=null;this.validation=null;this.validating=!1;this.validateError=null;this.saving=!1;this.tracker=null;this.loadSequence=0;this.checkedKey="";this.unsubscribe=null;this.subscribing=!1;this.seenWs=null;this.subscribeFailures=0;this.retryTimer=null;this.readyConnection=null;this.onReady=()=>{this.unsubscribe||this.subscribing||(this.clearRetry(),this.subscribe())};this.host=n,n.addController(this),this.validator=new Le({request:e=>(this.validating=!0,this.changed(),Br(this.host.ws,this.host.serviceId,jn(e))),onResult:e=>{this.validating=!1,this.validateError=null,this.validation=e,this.changed()},onError:e=>{this.validating=!1,this.validateError=e??new Error("unknown"),this.changed()},keyOf:e=>U(e)})}get revision(){return this.tracker?.revision??null}today(){return this.result?.today??Te()}hostConnected(){this.host.ws&&this.subscribe()}hostUpdate(){this.host.ws!==this.seenWs&&this.host.ws&&this.host.isConnected&&this.retryTimer===null&&this.subscribe(),this.seenWs=this.host.ws}hostDisconnected(){this.validator.cancel();let n=this.unsubscribe;this.unsubscribe=null,this.subscribing=!1,this.subscribeFailures=0,this.clearRetry(),this.readyConnection?.removeEventListener?.("ready",this.onReady),this.readyConnection=null,n&&Promise.resolve(n()).catch(()=>{})}reset(){this.validator.cancel(),this.result=null,this.data=null,this.overview=null,this.balance=null,this.tracker=null,this.clearCheck(),this.changed()}async load(){let n=this.host.serviceId,e=++this.loadSequence;this.loadedId=n,this.loadError=null,this.changed();try{let[r,i]=await Promise.all([Nr(this.host.ws,n),Rt(this.host.ws).catch(()=>null)]);return e!==this.loadSequence?!1:(this.result=r,this.overview=i?.services?.find(o=>o.service_id===n)??null,this.balance=Nt(this.overview?.balance),this.data=Ki(r.data),this.tracker=new Vt(r.revision),this.changed(),!0)}catch(r){return e!==this.loadSequence||(this.loadError=r??new Error("unknown"),this.changed()),!1}}check(n){if(n===null||!Wn(this.data,n)){this.clearCheck(),this.changed();return}let e=U(n);e===this.checkedKey&&(this.validating||this.validation)||(this.checkedKey=e,this.validator.schedule(n))}clearCheck(){this.validator.cancel(),this.checkedKey="",this.validation=null,this.validating=!1,this.validateError=null}async save(n){if(!this.tracker||this.saving)return{kind:"skipped"};if(!Wn(this.data,n))return{kind:"unchanged"};let e=U(n),r=this.validator.answeredKey===e?this.validation?.deadlines??null:null,i=this.tracker;this.validator.cancel(),this.saving=!0,this.changed(),i.startSave();try{let o=await Ur(this.host.ws,this.host.serviceId,jn(n),i.revision);if(!o.saved){let a=i.failed();return this.validation=o,this.validating=!1,this.checkedKey=e,a&&this.reloadChanged(),{kind:"invalid",result:o}}let s=i.saved(o.revision);return this.clearCheck(),await this.load(),s&&this.host.serviceChanged?.(),{kind:"saved",effects:r}}catch(o){return $n(o)==="stale"?(i.rejectedStale(),await this.reloadChanged(),{kind:"stale"}):(i.failed()&&this.reloadChanged(),{kind:"failed",error:o??new Error("unknown")})}finally{this.saving=!1,this.changed()}}async reloadChanged(){await this.load()&&this.host.serviceChanged?.()}changed(){this.host.requestUpdate()}async subscribe(){if(!(this.subscribing||this.unsubscribe)){this.listenForReconnect(),this.subscribing=!0;try{let n=await Hr(this.host.ws,e=>{e.service_id!==this.host.serviceId||!this.tracker||this.tracker.onMessage(e.revision)&&this.reloadChanged()});this.host.isConnected&&this.subscribing?(this.unsubscribe=n,this.subscribeFailures=0):Promise.resolve(n()).catch(()=>{})}catch{this.host.isConnected&&this.subscribing&&this.scheduleRetry()}finally{this.subscribing=!1}}}scheduleRetry(){this.clearRetry();let n=Math.min(ta*2**this.subscribeFailures,na);this.subscribeFailures+=1,this.retryTimer=setTimeout(()=>{this.retryTimer=null,this.host.isConnected&&this.host.ws&&this.subscribe()},n)}clearRetry(){this.retryTimer!==null&&clearTimeout(this.retryTimer),this.retryTimer=null}listenForReconnect(){let n=this.host.ws?.connection;!n||n===this.readyConnection||(this.readyConnection?.removeEventListener?.("ready",this.onReady),n.addEventListener?.("ready",this.onReady),this.readyConnection=n)}};function to(t,n){let e=t.trim();return{value:e===""?null:e,problem:n!==void 0&&e.length>n?"text_too_long":null}}function zt(t){let n=t.trim();return n===""?{value:null,problem:null}:{value:n,problem:Qe(n)?null:"invalid_value"}}function Xn(t,n=0,e=Number.MAX_SAFE_INTEGER){let r=t.trim();if(r==="")return{value:null,problem:null};if(!/^\d+$/.test(r))return{value:null,problem:"invalid_value"};let i=Number(r);return{value:i,problem:i<n||i>e?"invalid_value":null}}function re(t,n){return t==null?"":String(t).replace(".",n)}function Pe(t,n="any"){if(t.trim()==="")return{value:null,problem:null};let e=ot(t.trim());if(e===null)return{value:null,problem:"invalid_value"};if(Ui(e)>6)return{value:e,problem:"too_many_decimals"};let r=e.startsWith("-"),i=/^-?0*(\.0*)?$/.test(e);return n==="min0"&&r&&!i||n==="positive"&&(r||i)?{value:e,problem:"invalid_value"}:{value:e,problem:null}}var Kt={tax_period:[{name:"valid_from",type:"date",required:!0},{name:"rate",type:"decimal",required:!0,min:0,max:100}],conversion_period:[{name:"valid_from",type:"date",required:!0},{name:"calorific_value",type:"decimal",required:!0},{name:"z_number",type:"decimal",required:!0}],contract:[{name:"supplier",type:"text",required:!0,max:100},{name:"tariff",type:"text",max:100},{name:"start",type:"date",required:!0},{name:"end",type:"date"},{name:"renewal",group:"term",type:"select",required:!0,options:jr},{name:"minimum_term",group:"term",type:"integer",min:1,max:1200},{name:"first_term_end",group:"term",type:"date"},{name:"notice_period",group:"term",type:"duration"},{name:"renewal_notice",group:"term",type:"duration",visible:t=>t.renewal==="indefinite"},{name:"renewal_months",group:"term",type:"integer",min:1,max:1200,visible:t=>t.renewal==="fixed"},{name:"guarantee_type",group:"guarantee",type:"select",options:Yr,empty:!0},{name:"guarantee_until",group:"guarantee",type:"date"},{name:"special_preset",group:"guarantee",type:"select",options:Jr,empty:!0},{name:"special_window",group:"guarantee",type:"duration",visible:t=>t.special_preset==="window"},{name:"billing_first_end",group:"billing",type:"date"},{name:"billing_months",group:"billing",type:"integer",min:1,max:12},{name:"outcome",group:"outcome",type:"select",options:Xr,empty:!0}],price_period:[{name:"valid_from",type:"date",required:!0},{name:"valid_to",type:"date"},{name:"components",type:"components"}],notice:[{name:"received",type:"date",required:!0},{name:"effective",type:"date",required:!0},{name:"kind",type:"select",required:!0,options:Zr},{name:"special_cancellation",type:"tristate"},{name:"period_id",type:"select",empty:!0}],bonus:[{name:"label",type:"text",required:!0,max:100},{name:"amount",type:"decimal",required:!0},{name:"expected",type:"date",required:!0},{name:"received",type:"date"}],advance:[{name:"valid_from",label:"first_instalment",type:"date",required:!0},{name:"amount",type:"decimal",required:!0},{name:"interval_months",type:"select",required:!0,options:Qr},{name:"in_arrears",type:"boolean"}],bill:[]};function ro(t,n={}){let e=n.day??"";switch(t){case"tax_period":return{valid_from:e,rate:""};case"conversion_period":return{valid_from:e,calorific_value:"",z_number:""};case"contract":return{supplier:"",start:e,renewal:"indefinite",billing_months:12,price_periods:[],notices:[],bonuses:[],advances:[]};case"price_period":return{valid_from:e,valid_to:null,components:[]};case"notice":return{received:e,effective:"",kind:"increase",special_cancellation:null};case"bonus":return{label:"",amount:"",expected:e,received:null};case"advance":return{valid_from:e,amount:"",interval_months:1,in_arrears:!1};case"bill":return{period_end:"",total:""}}}function io(t,n,e="."){let r={},i=n;for(let o of Kt[t]){let s=i[o.name];switch(o.type){case"boolean":r[o.name]=s===!0;break;case"tristate":r[o.name]=s===!0?"yes":s===!1?"no":"";break;case"decimal":r[o.name]=re(s,e);break;case"duration":{let a=s;r[o.name]={number:a?.number===void 0||a?.number===null?"":String(a.number),unit:a?.unit??"months"};break}case"components":break;default:r[o.name]=s==null?"":String(s)}}return r}function oa(t,n){return t.visible?t.visible(n):!0}function oo(t,n,e){let r=B(n),i=[],o=(s,a)=>(a.problem&&i.push({field:s,code:a.problem}),a.value);for(let s of Kt[t]){if(s.type==="components")continue;if(!oa(s,e)){r[s.name]=null;continue}let a=e[s.name];switch(s.type){case"text":r[s.name]=o(s.name,to(String(a??""),s.max));break;case"date":r[s.name]=o(s.name,zt(String(a??"")));break;case"integer":r[s.name]=o(s.name,Xn(String(a??""),s.min,s.max));break;case"decimal":r[s.name]=o(s.name,Pe(String(a??"")));break;case"select":{let l=String(a??""),u=s.options?.find(d=>String(d)===l);r[s.name]=l===""?null:u??l;break}case"boolean":r[s.name]=a===!0;break;case"tristate":r[s.name]=a==="yes"?!0:a==="no"?!1:null;break;case"duration":{let l=a??{},u=o(s.name,Xn(String(l.number??"")));if(u===null&&String(l.number??"").trim()===""){r[s.name]=null;break}let d=n[s.name];r[s.name]={...d??{},number:u??0,unit:l.unit||"months"};break}}s.required&&(r[s.name]===null||r[s.name]==="")&&(i.some(l=>l.field===s.name)||i.push({field:s.name,code:"required"}))}return{item:r,problems:i}}function so(t){return(t.advances??[]).length>0||!!t.billing_first_end}var sa=["unknown_contract","meter_unreadable","calculation_failed","unknown_service","not_loaded"],Gt=Or("billing.error",sa);function aa(t,n){return`${t}.bill_check.${n.replace(/-/g,"")}`}function ao(t,n,e,r){let i=t.contracts[n];if(!i)return{periods:[],unmatched:[]};let o=i.bills??[],s=i.contract_id?e.filter(d=>d.contract_id===i.contract_id):[],a=new Set(s.map(d=>d.end)),l=s.map(d=>{let m=i.contract_key?aa(i.contract_key,d.end):null,h=m?r.find(b=>b.key===m):void 0,f=o.findIndex(b=>b.period_end===d.end);return{start:d.start,end:d.end,check:h?h.state??(h.completed?"completed":"open"):null,bill:f<0?null:f}}),u=o.map((d,m)=>({bill:d,i:m})).filter(({bill:d})=>!a.has(d.period_end)).sort((d,m)=>d.bill.period_end<m.bill.period_end?1:d.bill.period_end>m.bill.period_end?-1:d.i-m.i).map(({i:d})=>d);return{periods:l,unmatched:u}}function lo(t,n){let e=t.contracts.findIndex(r=>n.contract_id&&r.contract_id===n.contract_id||n.contract_key&&r.contract_key===n.contract_key);return e<0?null:e}var la=["period_end","billed_from","billed_to","issued","new_advance_from"],co=["bill_id","period_end","billed_from","billed_to","issued","consumption","consumption_unit","total","credits","advances","balance","new_advance","new_advance_from"];function er(t){return t.category==="gas"&&t.gasUnit==="m³"}function tr(t,n="."){let e=t.balance===null||t.balance===void 0?"":String(t.balance),r=e.startsWith("-");return{period_end:t.period_end??"",billed_from:t.billed_from??"",billed_to:t.billed_to??"",issued:t.issued??"",consumption:re(t.consumption,n),consumption_unit:t.consumption_unit==="kWh"?"kWh":"m3",total:re(t.total,n),credits:re(t.credits,n),advances:re(t.advances,n),balance:re(r?e.slice(1):e,n),direction:e===""?"":r?"back_payment":"refund",new_advance:re(t.new_advance,n),new_advance_from:t.new_advance_from??""}}function ce(t,n,e,r){if(r==null&&!(e in n)){delete t[e];return}t[e]=r??null}function uo(t,n,e){let r=t,i=B(t),o=[],s=(g,x)=>{o.some(I=>I.field===g)||o.push({field:g,code:x})},a=(g,x)=>(x.problem&&s(g,x.problem),x.value);for(let g of la){let x=a(g,zt(n[g]));g==="period_end"?i[g]=x??"":ce(i,r,g,x)}n.period_end.trim()===""&&s("period_end","required");let l=(g,x,I)=>a(g,Pe(x,I)),d=q(e.category)?l("consumption",n.consumption,"min0"):null;ce(i,r,"consumption",Fe(r.consumption,d)),er(e)&&d!==null?ce(i,r,"consumption_unit",n.consumption_unit==="kWh"?"kWh":r.consumption_unit?"m3":null):ce(i,r,"consumption_unit",null);let m=l("total",n.total,"min0");i.total=Fe(r.total,m)??"",n.total.trim()===""&&s("total","required"),ce(i,r,"credits",Fe(r.credits,l("credits",n.credits,"min0"))),ce(i,r,"advances",Fe(r.advances,l("advances",n.advances,"min0")));let h=l("balance",n.balance,"min0");h!==null&&n.direction===""&&s("balance","direction_required");let f=h!==null&&/^0*(\.0*)?$/.test(h),b=h===null?null:n.direction==="back_payment"&&!f?`-${h}`:h;return ce(i,r,"balance",Fe(r.balance,b)),ce(i,r,"new_advance",Fe(r.new_advance,l("new_advance",n.new_advance,"positive"))),{bill:i,problems:o}}function Fe(t,n){return n===null||typeof t!="string"&&typeof t!="number"?n:Vi(String(t),n)===0?String(t):n}function po(t){return t===null?null:t==="consumption_unit"?"consumption":co.includes(t)&&t!=="bill_id"?t:null}function mo(t){let n=new Map;for(let e of t){let r=Jn(e.path??""),i=r[0]?.name==="bill"?r.slice(1):r,o=po(i[0]?.name??null),s=n.get(o)??[];s.push(e),n.set(o,s)}return n}function ho(t){let n=new Map;for(let[e,r]of t){let i=po(e);n.set(i,[...n.get(i)??[],...r])}return n}function nr(t){let n={},e=t;for(let r of co){let i=e[r];i!=null&&i!==""&&(n[r]=i)}return n}function fo(t,n,e,r){let i=nr(t),o=JSON.stringify(i),s=!!e&&n.length===0&&o!==r;return{key:o,request:s?i:null}}function jt(t){let n=P(t);if(!n)return null;let e=v(n.amount);return e===null?null:{amount:e,percent:v(n.percent)}}function Yt(t){let n=P(t)??{};if(n.valid===!1)return{valid:!1,findings:Array.isArray(n.findings)?n.findings:[]};let e=P(n.period),r=P(n.range),i=P(n.own)??{},o=P(n.bill)??{},s=P(n.deviation)??{},a=T(o.consumption_unit);return{valid:!0,today:T(n.today),currency:T(n.currency)??void 0,unit:T(n.unit),period:e?{start:T(e.start),end:T(e.end),matched:e.matched!==!1}:null,range:r&&(T(r.first)||T(r.last))?{first:T(r.first),last:T(r.last),billedDates:r.billed_dates===!0}:null,own:{consumption:v(i.consumption),consumptionKwh:v(i.consumption_kwh),costs:v(i.costs),costsAtBilled:v(i.costs_at_billed_consumption),scale:v(i.scale),scaleRefused:i.scale_refused===!0,advances:v(i.advances),instalments:v(i.instalments),credits:v(i.credits),balance:v(i.balance),balanceAtBilled:v(i.balance_at_billed_consumption),days:v(i.days),daysWithoutPrice:v(i.days_without_price)??0,daysWithoutMeter:v(i.days_without_meter)??0,complete:i.complete!==!1},bill:{consumption:v(o.consumption),consumptionUnit:a==="kWh"?"kWh":null,consumptionInUnit:v(o.consumption_in_unit),total:v(o.total),credits:v(o.credits),advances:v(o.advances),balance:v(o.balance),balanceDerived:o.balance_derived===!0},deviation:{consumption:jt(s.consumption),total:jt(s.total),advances:jt(s.advances),balance:jt(s.balance),consumptionEffect:v(s.consumption_effect),priceEffect:v(s.price_effect)}}}function go(t,n){let e=[];return(q(n)||t.bill.consumption!==null||t.own.consumption!==null)&&e.push({key:"consumption",bill:t.bill.consumptionInUnit??(t.bill.consumptionUnit?null:t.bill.consumption),own:t.own.consumption,deviation:t.deviation.consumption,quantity:!0}),e.push({key:"total",bill:t.bill.total,own:t.own.costs,deviation:t.deviation.total,quantity:!1}),t.own.costsAtBilled!==null&&e.push({key:"costs_at_billed_consumption",bill:null,own:t.own.costsAtBilled,deviation:null,quantity:!1}),e.push({key:"credits",bill:t.bill.credits,own:t.own.credits,deviation:null,quantity:!1}),e.push({key:"advances",bill:t.bill.advances,own:t.own.advances,deviation:t.deviation.advances,quantity:!1}),e.push({key:"balance",bill:t.bill.balance,own:t.own.balanceAtBilled??t.own.balance,deviation:t.deviation.balance,quantity:!1}),e}function bo(t){let n=[];return(t.period===null||!t.period.matched)&&n.push({key:"unmatched"}),t.range===null&&n.push({key:"no_range"}),t.own.daysWithoutPrice>0&&n.push({key:t.own.daysWithoutPrice===1?"no_price_one":"no_price",values:{count:t.own.daysWithoutPrice}}),t.own.daysWithoutMeter>0&&n.push({key:t.own.daysWithoutMeter===1?"no_meter_one":"no_meter",values:{count:t.own.daysWithoutMeter}}),!t.own.complete&&t.own.daysWithoutPrice===0&&t.own.daysWithoutMeter===0&&t.range!==null&&n.push({key:"incomplete"}),t.bill.balanceDerived&&n.push({key:"balance_derived"}),t.own.scaleRefused&&n.push({key:"scale_refused"}),n}function ca(t,n){let e=t==null?null:A(String(t)),r=n==null?null:A(String(n));return e!==null&&r!==null&&N(e)===N(r)}function rr(t,n){let e=null;for(let r of t.advances??[])r.valid_from&&r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function da(t,n){if(!n?.valid_from||!Qe(n.valid_from))return t;let e=Number(n.valid_from.slice(8,10)),[r,i]=t.split("-").map(Number),o=new Date(Date.UTC(r,i,0)).getUTCDate();return`${t.slice(0,8)}${String(Math.min(e,o)).padStart(2,"0")}`}function Jt(t,n,e){let r=e.new_advance,i=e.new_advance_from;if(!r||!i||!Qe(i))return{state:"none",contract:null,advance:null};let o=lt(t,i);if(o===null)return{state:"no_contract",contract:null,advance:null};let s=t.contracts[n],a=s?rr(s,e.period_end):null,l={valid_from:da(i,a),amount:String(r),interval_months:a?.interval_months??1,in_arrears:a?.in_arrears??!1},u=i.slice(0,7);return{state:(t.contracts[o].advances??[]).some(m=>m.valid_from?.slice(0,7)===u&&ca(m.amount,r))?"taken":"ready",contract:o,advance:l}}function vo(t,n,e,r){if(!t)return null;if(!t.range)return n("billing.compare.no_own");let i=(l,u)=>l.percent===null?u:`${u} (${ae(l.percent,e)})`,o=[],s=t.deviation.balance;s&&s.amount!==null&&o.push(n("billing.compare.line_balance",{amount:i(s,le(s.amount,t.currency??r,e))}));let a=t.deviation.consumption;if(a&&a.amount!==null){let l=a.amount,u=ee(Math.abs(l),t.unit,e),d=Math.abs(l)<1e-9?u:`${l>0?"+":"−"}${u}`;o.push(n("billing.compare.line_consumption",{amount:i(a,d)}))}return o.length?o.join(" · "):n("billing.compare.line_none")}function yo(t){return t.contractSaved?t.pending?"comparing":t.shown&&!t.current?"outdated":!t.shown&&!t.failed?"waiting":null:"contract_unsaved"}function xo(t,n,e){let r=(t.contracts[n]?.bills??[])[e];if(!r)return null;let i=Jt(t,n,r);return i.state!=="ready"||i.contract===null||!i.advance?null:{advance:i.advance,contract:i.contract}}function $o(t,n,e){let r=t.contracts[n];return!!(r?.contract_id&&(r.bills??[])[e])}async function _o(t,n,e,r,i){let o=e.contracts[r],s=(o.bills??[])[i];try{let a=Yt(await Et(t,n,o.contract_id,nr(s)));return a.valid?{result:a}:{result:null,findings:a.findings}}catch(a){return{result:null,error:a??new Error("unknown")}}}function wo(t,n){let e=t.t,r=t.data,i=r.contracts[n.ref.contract??-1];return c`<household-contracts-bill-form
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
    .unit=${ei(r.category,n.gasUnit)}
    .today=${t.today}
    .heading=${n.heading}
    .submitLabel=${e("action.save")}
    .notes=${n.notes??p}
    .busy=${n.busy??!1}
    @hc-form-input=${n.onInput}
    @hc-form-submit=${n.onSubmit}
    @hc-form-cancel=${n.onClose}
  ></household-contracts-bill-form>`}function ko(t,n,e,r,i){let o=t.t,s={kind:"bill",contract:n,index:e},a=()=>r.error?c`<p class="error-text" role="alert">${M(r.error,o,Gt)}</p>`:r.findings?c`<p class="error-text" role="alert">${o("billing.compare.invalid")}</p>
        <ul>${r.findings.map(l=>c`<li>${l.message||l.code}</li>`)}</ul>`:r.result?c`<household-contracts-bill-comparison
      .view=${r.result}
      .category=${t.data.category}
      .t=${o}
      .locale=${t.locale}
      .currency=${t.currency}
    ></household-contracts-bill-comparison>`:c`<p class="muted" role="status">${o("billing.status.comparing")}</p>`;return c`<household-contracts-dialog open wide .heading=${o("billing.compare.heading",{bill:t.describe(s)})} .t=${o} @hc-dialog-cancel=${i}>
    ${a()}
    <button slot="footer" class="primary" @click=${i}>${o("billing.action.close")}</button>
  </household-contracts-dialog>`}function ie(t,n,e){return n.length===0&&e.length===0?p:c`<ul class="messages" id=${t??p} role="alert">
    ${n.map(r=>c`<li>${r}</li>`)} ${e.map(r=>c`<li>${r.message||r.code}</li>`)}
  </ul>`}function Oe(t){return t.own.length>0||t.found.length>0}function ut(t){let n=[Oe(t)?`${t.id}-msg`:"",t.help?`${t.id}-help`:""].filter(Boolean);return n.length?n.join(" "):p}function pt(t){return t.help?t.helpVisible?c`<span class="hint" id="${t.id}-help">${t.help}</span>`:c`<span class="hint" id="${t.id}-help" hidden>${t.help}</span>`:p}function ua(t){let n=t.currentTarget,r=n.getRootNode().getElementById(n.getAttribute("aria-controls")??"");if(!r)return;let i=r.hidden;r.hidden=!i,n.setAttribute("aria-expanded",i?"true":"false")}function _e(t){return!t.help||t.helpVisible?p:c`<button
    type="button"
    class="icon info"
    aria-label=${t.helpLabel??"?"}
    aria-expanded="false"
    aria-controls="${t.id}-help"
    @click=${ua}
  >${C(Ii)}</button>`}function Xt(t,n,e){return{button:_e({id:t,help:n,helpLabel:e}),text:c`<p class="hint flush" id="${t}-help" hidden>${n}</p>`}}function Co(t){return c`<div class="label-row">
    <label for=${t.id}>${t.label}${t.required?" *":""}</label>${_e(t)}
  </div>`}function Zt(t){let n=Oe(t),e=t.type==="integer"&&t.numberInput!==!1;return c`<div class="field">
    ${Co(t)}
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
      aria-describedby=${ut(t)}
      .value=${t.value}
      @input=${r=>t.onInput(r.target.value)}
    />
    ${pt(t)} ${ie(`${t.id}-msg`,t.own,t.found)}
  </div>`}function So(t){return c`<div class="field">
    ${Co(t)}
    <select
      id=${t.id}
      aria-invalid=${Oe(t)?"true":"false"}
      aria-describedby=${ut(t)}
      @change=${n=>t.onChange(n.target.value)}
    >
      ${t.options.map(([n,e])=>c`<option value=${n} ?selected=${t.value===n}>${e}</option>`)}
    </select>
    ${pt(t)} ${ie(`${t.id}-msg`,t.own,t.found)}
  </div>`}function Ro(t){let n=Oe(t),e={number:t.number,unit:t.unit};return c`<fieldset aria-describedby=${ut(t)}>
    <legend><span class="label-row">${t.label}${t.required?" *":""}${_e(t)}</span></legend>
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
    ${pt(t)} ${ie(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function To(t){return c`<div class="field">
    <div class="label-row"><label class="check"
      ><input
        type="checkbox"
        id=${t.id}
        .checked=${t.checked}
        aria-invalid=${Oe(t)?"true":"false"}
        aria-describedby=${ut(t)}
        @change=${n=>t.onChange(n.target.checked)}
      />${t.label}</label
    >${_e(t)}</div>
    ${pt(t)} ${ie(`${t.id}-msg`,t.own,t.found)}
  </div>`}function mt(t){let n=t.invalid??Oe(t);return c`<fieldset class="segmented-field" aria-describedby=${ut(t)}>
    <legend class=${t.hideLegend?"visually-hidden":""}>
      <span class="label-row">${t.label}${t.required?" *":""}${t.hideLegend?p:_e(t)}</span>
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
    ${pt(t)} ${ie(`${t.id}-msg`,t.own,t.found)}
  </fieldset>`}function Qt(t){return c`<details
    class="group ${t.problem?"has-problem":""}"
    data-group=${t.id}
    ?open=${t.open}
    @toggle=${n=>{let e=n.currentTarget.open;e!==t.open&&t.onToggle(e)}}
  >
    <summary>
      <span class="group-text"
        ><span class="group-title">${t.title}</span><span class="group-summary">${t.summary}</span></span
      >${C(ye)}
    </summary>
    <div class="group-body">${t.content}</div>
  </details>`}var $e=class{constructor(n=[]){this.open=new Map;this.withProblem=new Set;for(let e of n)this.open.set(e,!0)}isOpen(n,e=!1){return e&&!this.withProblem.has(n)?(this.withProblem.add(n),this.open.set(n,!0)):e||this.withProblem.delete(n),this.open.get(n)??!1}set(n,e){this.open.set(n,e)}};function z(t,n,e=[]){let r=t.t;return[{label:r("action.edit"),run:()=>t.open(n)},...e,{label:r("action.delete"),run:()=>t.remove(n),danger:!0}]}function K(t,n){return`${t.t("common.actions")}: ${t.describe(n)}`}function de(t,n){return t.length?c`<household-contracts-menu .items=${t} label=${n}></household-contracts-menu>`:p}function j(t,n,e){return t.narrow?ma(e):pa(t,n,e)}function pa(t,n,e){return c`<div class="table-wrap"><table>
    <thead><tr>
      ${n.map(r=>c`<th class=${r.num?"num":""}>${r.hidden?c`<span class="visually-hidden">${r.label}</span>`:r.label}</th>`)}
      <th><span class="visually-hidden">${t.t("common.actions")}</span></th>
    </tr></thead>
    <tbody>
      ${e.map(r=>c`<tr class=${r.cls}>
        ${r.cells.map((i,o)=>{let a=o===r.cells.length-1&&r.span?r.span:1;return c`<td class=${n[o]?.num?"num":""} colspan=${a>1?a:p}>${i}</td>`})}
        <td class="actions-cell">${de(r.actions,r.actionsLabel)}</td>
      </tr>`)}
    </tbody>
  </table></div>`}function ma(t){return c`<ul class="cards">
    ${t.map(n=>{let e=c`<span class="card-primary">${n.primary}</span>
        ${n.secondary?c`<span class="card-secondary">${n.secondary}</span>`:p}`;return c`<li class="list-card ${n.cls}">
        ${n.open?c`<button type="button" class="card-main" @click=${n.open}>${e}</button>`:c`<div class="card-main">${e}</div>`}
        ${de(n.actions,n.actionsLabel)}
      </li>`})}
  </ul>`}function Eo(t,n){let e=t.t,r=t.locale,i=t.currency,o=t.data.category,s=b=>Nn(b,o,e,i,r,0),a=`${y(n.periodStart,r)} – ${y(n.periodEnd,r)}`,l=_(Math.abs(n.balance),i,r,0),u=n.warning?e(`billing.balance.warning_line.${n.warning}`,{amount:l}):e("billing.balance.line",{period:a,amount:s(n.balance)}),d=`${e(`billing.projection.${n.projection??"unavailable"}`)}${n.assumedPrices?`, ${e("billing.projection.assumed_prices")}`:""}`,m=n.low!==null&&n.high!==null?e("billing.balance.range_line",{low:s(n.low),high:s(n.high),basis:d}):d,h=[n.advances!==null?`${e("billing.balance.advances")}: ${_(n.advances,i,r)}`:null,n.drift!==null?`${e("billing.balance.drift")}: ${ae(n.drift,r)||"0 %"}`:null].filter(b=>b!==null),f=Xt("balance-note",e("billing.balance.note"),e("action.help"));return c`<section class="card balance" aria-label=${e("billing.balance.title")}>
    <details>
      <summary>
        ${n.warning?c`<span class="warning-text">${C(Ae)}</span>`:p}
        <span class="balance-line">${u}</span>
      </summary>
      <p class="flush">${m}</p>
      ${n.warning?p:c`<p class="muted flush">${a}</p>`}
      ${h.length?c`<p class="muted flush">${h.join(" · ")}</p>`:p}
    </details>
    <div class="actions">
      ${n.warning?c`<button class="small" @click=${()=>t.task("advance")}>${e("task.advance")}</button>`:p}
      ${f.button}
    </div>
    ${f.text}
  </section>`}function Io(t,n,e){let r=t.t,i=t.data,o=n.bills??[];if(!so(n)&&o.length===0)return p;let s=ao(i,e,t.result?.billing_periods??[],t.result?.deadlines??[]),a=t.locale,l=t.currency,u=(f="")=>t.open({kind:"bill",contract:e,index:-1},!0,{period_end:f,total:""}),d=(f,b,g,x)=>{let I=o[f],gt={kind:"bill",contract:e,index:f},cn=!(I.balance===null||I.balance===void 0||I.balance===""),w=Nn(I.balance,i.category,r,l,a,6),we=_(I.total,l,a,6),{items:dn,badge:ke}=ha(t,e,f),Be=x?c`<span class="badge warning">${r("billing.bills.unmatched")}</span>`:p;return{key:`b${f}`,cls:"",cells:[c`${b} ${Be}`,c`${g} ${ke}`,we,w],primary:`${b} · ${we}`,secondary:c`${g}${cn?` · ${r("billing.bills.balance")} ${w}`:""} ${Be} ${ke}`,open:()=>t.open(gt),actions:dn,actionsLabel:K(t,gt)}},m=[...s.periods.map(f=>{let b=`${y(f.start,a)} – ${y(f.end,a)}`,g=f.check?r(`deadline_state.${f.check}`):"–";if(f.bill!==null)return d(f.bill,b,g,!1);let x=c`<span class="muted">${r("billing.bills.no_bill")}</span>`;return{key:`p${f.end}`,cls:"",cells:[b,g,x],span:2,primary:b,secondary:c`${g} · ${x}`,actions:[{label:r("billing.action.record"),run:()=>u(f.end)}],actionsLabel:`${r("common.actions")}: ${b}`}}),...s.unmatched.map(f=>d(f,r("billing.bills.ending",{date:y(o[f].period_end,a)}),"–",!0))];if(m.length===0)return p;let h=`bills-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${h}>
    <h4 id=${h}>${r("billing.bills.title")}</h4>
    ${j(t,[{label:r("billing.bills.period")},{label:r("billing.bills.check")},{label:r("billing.bills.total"),num:!0},{label:r("billing.bills.balance"),num:!0}],m)}
    ${s.unmatched.length?c`<p class="muted fine-print">${r("billing.bills.unmatched_hint")}</p>`:p}
  </div>`}function ha(t,n,e){let r=t.t,i=t.data,o=i.contracts[n],s=(o.bills??[])[e],a={kind:"bill",contract:n,index:e},l=Jt(i,n,s),u=[{label:r("billing.action.compare"),run:()=>t.compare(n,e),disabled:!o.contract_id,reason:o.contract_id?void 0:r("billing.status.contract_unsaved")}];l.state!=="none"&&u.push({label:r("billing.action.take"),run:()=>t.takeAdvance(n,e),disabled:l.state!=="ready",reason:l.state==="no_contract"?r("billing.take.no_contract"):l.state==="taken"?r("billing.take.taken"):void 0});let d=l.state==="taken"?c`<span class="badge success">${r("billing.take.taken")}</span>`:l.state==="no_contract"?c`<span class="badge">${r("billing.take.no_contract_short")}</span>`:p;return{items:z(t,a,u),badge:d}}var Ao=new Set(["electricity","electricity_feed_in","gas","heat"]),fa=4;function ga(t){return t==="water"?"m³":Ao.has(t)?"kWh":null}function ba(t){let n=A(t);return n===null?null:n.scale>=2?N({coef:n.coef,scale:n.scale-2}):N({coef:n.coef*10n**BigInt(2-n.scale),scale:0})}function va(t,n,e){return new Intl.NumberFormat(n,{minimumFractionDigits:2,maximumFractionDigits:e}).format(t)}function en(t,n,e,r){if(t===null)return"–";let i=ga(n);if(Ao.has(n)){let s=ba(t);return s===null?"–":`${va(Number(s),r,fa)} ct/${i}`}let o=_(t,e,r,4);return i?`${o}/${i}`:o}var ya={per_day:365/12,per_month:1,per_year:1/12};function tn(t,n){let e=null;for(let r of t.price_periods??[])r.valid_from<=n&&(e===null||r.valid_from>e.valid_from)&&(e=r);return e}function ir(t,n,e,r){return r&&r<e?!0:n.some(i=>i>t&&i<=e)}function nn(t,n){return t.kind==="other_fixed"&&t.label?t.label:n(`option.component_kind.${t.kind}`)}function rn(t,n,e,r,i,o){let s=W(t,n).gross;return t.kind==="unit_price"?en(s,e,i,o):s===null?"–":`${_(s,i,o,2)}${r(`per.${t.basis}`)}`}function Mo(t,n){let e=t.components.find(r=>r.kind==="unit_price");return e?W(e,n).gross:null}function Do(t,n){let e=t.components.filter(i=>i.kind!=="unit_price");if(e.length===0)return null;let r=0;for(let i of e){let o=W(i,n).gross,s=ya[i.basis??""];if(o===null||s===void 0)return null;r+=Number(o)*s}return r}function oe(t){return Mt(t.supplier,t.tariff)}function Lo(t){return t.state?t.state:t.completed?"completed":"open"}function G(t,n){return t.map((e,r)=>({key:n(e)??"",index:r})).sort((e,r)=>e.key<r.key?-1:e.key>r.key?1:e.index-r.index).map(e=>e.index)}function on(t,n,e){return c`<div class="entry-lists">
    ${xa(t,n,e)} ${$a(t,n,e)} ${_a(t,n,e)}
    ${wa(t,n,e)} ${Io(t,n,e)}
  </div>`}function sn(t,n){return c`<h4 id=${t}>${n}</h4>`}function or(t){return c`<span class="badge">${t.t("common.ended")}</span>`}function xa(t,n,e){let r=t.t,i=t.locale,o=n.price_periods;if(o.length===0)return p;let s=o.map(u=>u.valid_from),a=G(o,u=>u.valid_from).reverse().map(u=>{let d=o[u],m={kind:"price_period",contract:e,index:u},h=ir(d.valid_from,s,t.today,d.valid_to),f=V(t.data.tax_periods,d.valid_from),b=d.components.map(x=>`${nn(x,r)} ${rn(x,f,t.data.category,r,t.currency,i)}`),g=r("common.from_date",{date:y(d.valid_from,i)});return{key:String(u),cls:h?"inactive":"",cells:[c`${g} ${h?or(t):p}`,b.join(" · ")],primary:c`${g} ${h?or(t):p}`,secondary:b.join(" · "),open:()=>t.open(m),actions:z(t,m),actionsLabel:K(t,m)}}),l=`pp-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${l}>
    ${sn(l,r("section.price_periods"))}
    ${j(t,[{label:r("field.valid_from")},{label:r("field.components")}],a)}
  </div>`}function $a(t,n,e){let r=t.t,i=t.locale;if(n.notices.length===0)return p;let o=G(n.notices,a=>a.effective).reverse().map(a=>{let l=n.notices[a],u={kind:"notice",contract:e,index:a},d=r(`option.kind.${l.kind}`),m=r("notice.letter",{date:y(l.received,i)}),h=r("common.from_date",{date:y(l.effective,i)});return{key:String(a),cls:"",cells:[h,d,m],primary:`${d} ${h}`,secondary:m,open:()=>t.open(u),actions:z(t,u),actionsLabel:K(t,u)}}),s=`no-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${s}>
    ${sn(s,r("section.notices"))}
    ${j(t,[{label:r("field.effective")},{label:r("field.kind")},{label:r("field.received")}],o)}
  </div>`}function _a(t,n,e){let r=t.t,i=t.locale;if(n.bonuses.length===0)return p;let o=G(n.bonuses,a=>a.expected).map(a=>{let l=n.bonuses[a],u={kind:"bonus",contract:e,index:a},d=_(l.amount,t.currency,i,2),m=l.received?r("bonus.received_on",{date:y(l.received,i)}):r("bonus.expected_on",{date:y(l.expected,i)});return{key:String(a),cls:"",cells:[l.label,d,m],primary:`${l.label} · ${d}`,secondary:m,open:()=>t.open(u),actions:z(t,u),actionsLabel:K(t,u)}}),s=`bo-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${s}>
    ${sn(s,r("section.bonuses"))}
    ${j(t,[{label:r("field.label")},{label:r("field.amount"),num:!0},{label:r("common.state")}],o)}
  </div>`}function wa(t,n,e){let r=t.t,i=t.locale;if(n.advances.length===0)return p;let o=n.advances.map(l=>l.valid_from),s=G(n.advances,l=>l.valid_from).reverse().map(l=>{let u=n.advances[l],d={kind:"advance",contract:e,index:l},m=Wi(n,u)||ir(u.valid_from,o,t.today),h=_(u.amount,t.currency,i,2),f=r(`option.interval_months.${u.interval_months??1}`),b=r("common.from_date",{date:y(u.valid_from,i)}),g=c`${u.in_arrears?c`<span class="badge">${r("advance.in_arrears")}</span>`:p}
        ${m?or(t):p}`;return{key:String(l),cls:m?"inactive":"",cells:[c`${b} ${g}`,h,f],primary:c`${b} · ${h}`,secondary:c`${f} ${g}`,open:()=>t.open(d),actions:z(t,d),actionsLabel:K(t,d)}}),a=`ad-h-${e}`;return c`<div class="entry-list" role="region" aria-labelledby=${a}>
    ${sn(a,r("section.advances"))}
    ${j(t,[{label:r("field.first_instalment")},{label:r("field.amount"),num:!0},{label:r("field.interval_months")}],s)}
  </div>`}var ka={price_guarantee_end:"price_change",special_cancel_by:"new_contract",cancel_by:"new_contract",term_end:"new_contract",bill_check:"bill",advance_check:"advance",bonus_check:"bonus_received"},Ca=new Set(["cancel_by","term_end"]);function Po(t,n){return t.overdue||t.due||t.date&&t.date<n?!0:!!(t.remind_on&&t.remind_on<=n)}function Sa(t,n){let e=t.filter(r=>Lo(r)==="open"&&r.date).sort((r,i)=>(r.date??"")<(i.date??"")?-1:(r.date??"")>(i.date??"")?1:0);return{now:e.filter(r=>Po(r,n)),later:e.filter(r=>!Po(r,n))}}function Ra(t,n,e,r){let i=wi(n,t);return i<0?i===-1?e("next.overdue_since_one"):e("next.overdue_since",{count:-i}):new Intl.RelativeTimeFormat(r,{numeric:"auto"}).format(i,"day")}function Fo(t,n,e){let r=t.t,i=n.date,o=i<t.today||n.overdue===!0,s=r(`deadline_kind.${n.kind}`),a=ka[n.kind],l={deadline:n},u=Ca.has(n.kind)?de([{label:r("task.cancelled"),run:()=>t.task("cancelled",l)}],`${r("common.actions")}: ${s}`):p;return c`<li class=${e?"now":"later"} data-kind=${n.kind}>
    <span class="when">
      ${e?c`<span class="mark">${C(Ae)} ${r(o?"next.overdue":"next.now")}</span>`:p}
      <span class="date">${y(i,t.locale)}</span>
    </span>
    <span class="what">
      <span class="kind">${s}</span>
      <span class="relative muted">${Ra(i,t.today,r,t.locale)}</span>
    </span>
    <span class="row-actions">
      ${a?c`<button class="small" @click=${()=>t.task(a,l)}>${r(a==="bill"?"task.bill_record":`task.${a}`)}</button>`:p}
      ${u}
    </span>
  </li>`}function sr(t){let n=t.t,{now:e,later:r}=Sa(t.result?.deadlines??[],t.today);if(e.length+r.length===0)return p;let i=Xt("next-note",n("next.note"),n("action.help"));return c`<div class="next" role="region" aria-labelledby="next-h">
    <div class="section-head">
      <h3 id="next-h">${n("next.title")}</h3>
      ${i.button}
    </div>
    ${i.text}
    <ul class="next-list">
      ${e.map(o=>Fo(t,o,!0))} ${r.map(o=>Fo(t,o,!1))}
    </ul>
  </div>`}var Ta=["price_change","bill","advance","new_contract"];function Ea(t,n){return t?`${t.number} ${n(t.number===1?`unit_one.${t.unit}`:`unit.${t.unit}`)}`:"–"}function Ia(t,n){let e=t.t,r=n.end?e("current.until",{date:y(n.end,t.locale)}):e("current.open_ended");return c`<p class="line1"><strong>${oe(n)}</strong>
    <span>${e("current.since",{date:y(n.start,t.locale)})}, ${r}</span></p>`}function Aa(t,n){let e=t.t,r=t.locale,i=[],o=tn(n,t.today);if(o){let l=V(t.data.tax_periods,o.valid_from),u=Mo(o,l);u!==null&&i.push(en(u,t.data.category,t.currency,r));let d=Do(o,l);d!==null&&i.push(e("current.fixed",{amount:_(d,t.currency,r,2)}))}let s=rr(n,t.today);if(s){let l=s.interval_months??1,u=_(s.amount,t.currency,r,2);i.push(l===1?e("current.advance",{amount:u}):e("current.advance_every",{amount:u,count:l}))}let a=it(t.overview?.monthly_cost);if(a){let l=_(a.amount,t.currency,r,0);i.push(`${e(a.income?"overview.cost_income":"overview.cost",{amount:l})}${Bt(a,t.data.category)?` (${e("overview.fixed_only")})`:""}`)}return i}function Ma(t,n){let e=t.t;if(n.end)return e("current.ends",{date:y(n.end,t.locale)});let r=t.overview?.contract,o=r&&(!n.contract_key||r.contract_key===n.contract_key)?r?.next_possible_end??null:null,s=[];if(n.renewal==="none")o&&s.push(e("current.ends",{date:y(o,t.locale)}));else if(n.notice_period){let a=Ea(n.notice_period,e);s.push(o?e("current.cancellable",{notice:a,date:y(o,t.locale)}):e("current.cancellable_notice",{notice:a}))}return n.renewal==="fixed"&&n.renewal_months&&s.push(n.renewal_months===1?e("current.renews_one"):e("current.renews",{count:n.renewal_months})),s.length?s.join(" · "):null}function Da(t,n){let e=tn(n,t.today);if(!e||e.components.length===0)return p;let r=t.t,i=V(t.data.tax_periods,e.valid_from);return c`<details class="price-detail">
    <summary>${r("current.price_detail")}</summary>
    <ul class="components">
      ${e.components.map(o=>c`<li>
          <span>${nn(o,r)}</span>
          <span class="num">${rn(o,i,t.data.category,r,t.currency,t.locale)}</span>
        </li>`)}
    </ul>
    <p class="muted flush">${r("common.from_date",{date:y(e.valid_from,t.locale)})}</p>
  </details>`}function La(t,n,e){let r=t.t,i=tn(n,t.today),o=i?n.price_periods.indexOf(i):-1;return de([{label:r("action.edit_contract"),run:()=>t.open({kind:"contract",index:e})},{label:r("action.correct_price"),run:()=>t.open({kind:"price_period",contract:e,index:o}),disabled:o<0},{label:r("action.add_bonus"),run:()=>t.open({kind:"bonus",contract:e,index:-1},!0)},{label:r("action.delete_contract"),run:()=>t.remove({kind:"contract",index:e}),danger:!0}],`${r("common.actions")}: ${oe(n)}`)}function Pa(t,n){return t.narrow?p:c`<div class="tasks">
    ${Ta.map(e=>c`<button data-task=${e} @click=${()=>t.task(e,{contract:n})}>${t.t(`task.${e}`)}</button>`)}
  </div>`}function Oo(t,n,e){let r=t.t,i=Aa(t,n),o=Ma(t,n);return c`<section class="card current" aria-labelledby="current-h">
    <div class="section-head">
      <h2 id="current-h">${r("current.title")}</h2>
      ${La(t,n,e)}
    </div>
    ${Ia(t,n)}
    ${i.length?c`<p class="line2">${i.join(" · ")}</p>`:p}
    ${Da(t,n)}
    ${o?c`<p class="line3">${o}</p>`:p}
    ${Pa(t,e)} ${sr(t)}
    <details class="entries">
      <summary>${r("current.entries")}</summary>
      ${on(t,n,e)}
    </details>
  </section>`}function No(t,n){let e=t.t,r=V(t.data.tax_periods,t.today);return c`<section class="card empty" aria-labelledby="empty-h">
    <h2 id="empty-h">${e("current.empty")}</h2>
    <button class="primary" @click=${()=>t.task("new_contract")}>${e("task.first_contract")}</button>
    <p class="muted">
      ${r===null?e("advanced.no_rate"):e("advanced.rate",{rate:F(r,t.locale)})}
      <button class="link" @click=${n}>${e("action.change")}</button>
    </p>
    ${sr(t)}
  </section>`}function ar(t,n){return t(`deadline_kind.${n}`)}function Bo(t,n,e,r){if(!t)return[];let i=[],o=s=>typeof s.annual_cost_change=="number"?` · ${n("effect.annual",{amount:le(s.annual_cost_change,r,e)})}`:"";for(let s of t.added??[])s.date&&i.push(n("effect.added",{kind:ar(n,s.kind),date:y(s.date,e)})+o(s));for(let s of t.changed??[]){let a=s.previous?.date??null;!s.date||!a||a===s.date||i.push(n("effect.moved",{kind:ar(n,s.kind),date:y(s.date,e),previous:y(a,e)})+o(s))}for(let s of t.removed??[])s.date&&i.push(n("effect.removed",{kind:ar(n,s.kind),date:y(s.date,e)}));return i}function Uo(t,n,e,r){let i=Bo(t.validation?.deadlines,n,e,r),o=[];t.saveError&&o.push(M(t.saveError,n)),t.validateError&&o.push(`${n("status.validate_failed")}: ${M(t.validateError,n)}`);for(let s of t.general)o.push(s.message||s.code);return c`<div class="form-notes">
    ${t.stale?c`<p class="banner" role="alert">${n("form.stale")}</p>`:p}
    ${o.length?c`<ul class="messages" role="alert">${o.map(s=>c`<li>${s}</li>`)}</ul>`:p}
    <div class="effects" role="status" aria-live="polite">
      ${i.length?c`<ul>${i.map(s=>c`<li>${s}</li>`)}</ul>`:t.validating?c`<span class="muted">${n("status.checking")}</span>`:p}
    </div>
  </div>`}function qo(t,n,e,r){return[n("service.saved"),...Bo(t,n,e,r)].join(" ")}var Vo=["term","guarantee","billing","outcome"],Fa=" · ";function Oa(t,n){let e=n,r=(e?.number??"").trim();if(!r)return null;let i=e?.unit||"months";return`${r} ${t(r==="1"?`unit_one.${i}`:`unit.${i}`)}`}function Ho(t,n){return n.trim()==="1"?t("contract.month_one"):t("contract.months",{count:n.trim()})}function Wo(t,n,e,r){let i=a=>String(n[a]??"").trim(),o=a=>y(i(a),r),s=[];switch(t){case"term":{i("renewal")&&s.push(e(`option.renewal.${i("renewal")}`)),i("first_term_end")?s.push(e("common.until_date",{date:o("first_term_end")})):i("minimum_term")&&s.push(Ho(e,i("minimum_term")));let a=Oa(e,n.notice_period);a&&s.push(e("summary.notice",{period:a}));break}case"guarantee":{let a=i("guarantee_type")?e(`option.guarantee_type.${i("guarantee_type")}`):"";i("guarantee_until")?s.push([a,e("common.until_date",{date:o("guarantee_until")})].filter(Boolean).join(" ")):s.push(a||e("summary.no_guarantee")),i("special_preset")&&s.push(e(`option.special_preset.${i("special_preset")}`));break}case"billing":i("billing_months")&&s.push(e("summary.billing_every",{period:Ho(e,i("billing_months"))})),s.push(i("billing_first_end")?e("summary.first_end",{date:o("billing_first_end")}):e("billing.from_start"));break;case"outcome":s.push(i("outcome")?e(`option.outcome.${i("outcome")}`):e("option.not_set"));break}return s.join(Fa)}function zo(t,n=Ke(t)[0]){return{kind:t,basis:n,taxed:!0,label:"",mode:"gross",text:"",edited:!0,open:!0}}function Ko(t,n,e){let r=n===null&&t.taxed!==!1&&!t.includes_tax?"net":"gross";return{original:t,kind:t.kind,basis:t.basis,taxed:t.taxed!==!1,label:t.label??"",mode:r,text:Kn(t,r,n).replace(".",e),edited:!1}}function lr(t){return{...t.original,kind:t.kind,basis:t.basis,taxed:t.taxed,label:t.kind==="other_fixed"&&t.label.trim()?t.label.trim():null}}function ht(t,n){let e=lr(t);return t.edited===!1?e:Ji(e,t.mode,t.text,n)}function cr(t,n){let e=ht(t,n);if(!e)return null;let r=W(e,n);return t.mode==="gross"?r.net:r.gross}function jo(t,n,e,r){if(t.mode===n)return t;let i=cr(t,e);return{...t,mode:n,text:i===null?t.text:st(i).replace(".",r)}}function Go(t){return t.text.trim()===""?"required":Pe(t.text).problem}function Yo(t,n){let e=It(t);return e.includes(n)?e:[...e,n]}function Jo(t,n){let e=Ke(t);return e.includes(n)?e:[...e,n]}function Na(t,n,e,r,i){let o=t.kind==="other_fixed"&&t.label.trim()?t.label.trim():e(`option.component_kind.${t.kind}`),s=ht(t,n),a="–";if(s){let u=W(s,n),d=t.mode==="net"||!t.taxed?u.net:u.gross;d!==null&&(a=_(st(d),i,r,6))}let l=t.taxed?e(t.mode==="gross"?"price.gross":"price.net"):e("price.untaxed");return[o,e(`option.basis.${t.basis}`),`${a} ${l}`].join(" · ")}function Xo(t){let n=t.t;return c`<div class="components-list">
    ${t.rows.map((e,r)=>{let i=t.idOf(r),o=t.messagesOf(r),s=o.amountInvalid||o.own.length>0||o.found.length>0,a=!!e.open||s,l=cr(e,t.rate),u=d=>t.onChange(r,d);return c`<details
        class="component ${s?"has-problem":""}"
        ?open=${a}
        @toggle=${d=>{let m=d.currentTarget.open;m!==a&&u({open:m})}}
      >
        <summary>
          <span class="component-line">${Na(e,t.rate,n,t.locale,t.currency)}</span>${C(ye)}
        </summary>
        <div class="component-body" role="group" aria-label=${n("price.component_n",{n:r+1})}>
          <div class="component-grid">
            <div class="field">
              <label for="${i}-kind">${n("field.kind")}</label>
              <select
                id="${i}-kind"
                @change=${d=>{let m=d.target.value,h=Ke(m);u({kind:m,basis:h.includes(e.basis)?e.basis:h[0]})}}
              >
                ${Yo(t.category,e.kind).map(d=>c`<option value=${d} ?selected=${e.kind===d}>${n(`option.component_kind.${d}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for="${i}-basis">${n("field.basis")}</label>
              <select id="${i}-basis" @change=${d=>u({basis:d.target.value})}>
                ${Jo(e.kind,e.basis).map(d=>c`<option value=${d} ?selected=${e.basis===d}>${n(`option.basis.${d}`)}</option>`)}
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
                @input=${d=>u({text:d.target.value,edited:!0})}
              />
            </div>
            ${mt({id:`${i}-mode`,label:n("field.entry_mode"),own:[],found:[],value:e.taxed?e.mode:"",disabled:!e.taxed,options:[["gross",n("price.gross_short")],["net",n("price.net_short")]],onChange:d=>t.onMode(r,d)})}
          </div>
          <span class="hint" id="${i}-amount-other" aria-live="polite"
            >${e.taxed?c`${e.mode==="gross"?n("price.net"):n("price.gross")}:
                ${l===null?"–":F(st(l),t.locale)}`:n("price.untaxed")}</span
          >
          <details class="more" ?open=${e.kind==="other_fixed"}>
            <summary>${n("group.more")}${C(ye)}</summary>
            <div>
              <label class="check"
                ><input
                  type="checkbox"
                  id="${i}-taxed"
                  .checked=${e.taxed}
                  @change=${d=>u({taxed:d.target.checked})}
                />${n("field.taxed")}</label
              >
              ${e.kind==="other_fixed"?c`<div class="field">
                    <label for="${i}-label">${n("field.component_label")}</label>
                    <input
                      id="${i}-label"
                      maxlength=${100}
                      .value=${e.label}
                      @input=${d=>u({label:d.target.value})}
                    />
                  </div>`:p}
            </div>
          </details>
          <div class="actions">
            <button type="button" class="small danger" @click=${()=>t.onRemove(r)}>${n("action.remove_component")}</button>
          </div>
          ${ie(`${i}-amount-msg`,o.own,o.found)}
        </div>
      </details>`})}
  </div>`}var ue=$`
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
`;var Ba=new Set(["start","end","minimum_term","first_term_end","notice_period","renewal_notice","renewal_months","billing_first_end","billing_months","outcome","special_cancellation"]),Ua=0,dr=class extends k{constructor(){super();this.uid=`f${Ua+=1}`;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new $e;this.findings=new Map,this.t=e=>e,this.values={},this.rows=[],this.submitted=!1,this.submitLabel="",this.heading="",this.wide=!1,this.openGroups=[],this.asking=!1,this.notes=p,this.busy=!1}static{this.properties={kind:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},wide:{attribute:!1},openGroups:{attribute:!1},notes:{attribute:!1},busy:{attribute:!1},values:{state:!0},rows:{state:!0},submitted:{state:!0},asking:{state:!0}}}static{this.styles=[R,ue,$`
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
    `]}willUpdate(){if(!(this.initialized||!this.item||!this.kind)){if(this.initialized=!0,this.groups=new $e(this.openGroups),this.values=io(this.kind,this.item,this.context.decimalSign),this.kind==="price_period"){let e=this.rate(this.values);this.rows=(this.item.components??[]).map(r=>Ko(r,e,this.context.decimalSign))}this.opened=this.snapshot()}}snapshot(){return JSON.stringify([this.values,this.rows.map(e=>[e.kind,e.basis,e.taxed,e.label,e.mode,e.text])])}get dirty(){return this.initialized&&this.snapshot()!==this.opened}rate(e){return V(this.context.taxPeriods,e.valid_from||null)}fieldId(e){return`${this.uid}-${e.replace(/[^a-z0-9_-]/gi,"_")}`}build(){let{item:e,problems:r}=oo(this.kind,this.item,this.values);if(this.kind==="price_period"){let i=this.rate(this.values),o=[];this.rows.forEach((s,a)=>{let l=s.edited===!1?null:Go(s);l&&r.push({field:`components[${a}].amount`,code:l}),o.push(ht(s,i)??lr(s))}),e.components=o}return{item:e,problems:r}}changed(){let{item:e,problems:r}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:e,problems:r},bubbles:!0,composed:!0}));let i=this.dirty;i!==this.reportedDirty&&(this.reportedDirty=i,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:i},bubbles:!0,composed:!0})))}setValue(e,r){this.values={...this.values,[e]:r},this.changed()}submit(e){if(e.preventDefault(),this.busy)return;this.submitted=!0;let{item:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>{this.renderRoot.querySelector("[aria-invalid='true']")?.focus()});return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){if(!this.kind)return p;let e=this.t,r=this.submitted?this.build().problems:[],i=`${this.uid}-form`;return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} ?wide=${this.wide} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${i} @submit=${this.submit} novalidate>
          ${this.renderMessages(this.findings.get(null)??[],[])} ${this.renderFields(r)}
        </form>
        ${this.notes}
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${i} class="primary" ?disabled=${this.busy}>
          ${this.busy?e("status.saving"):this.submitLabel||e("action.save")}
        </button>
      </household-contracts-dialog>
      ${this.asking?Me(e,()=>this.asking=!1,()=>this.cancel()):p}`}renderFields(e){let r=this.t,i=Kt[this.kind].filter(u=>!u.visible||u.visible(this.values)),o=[],s=[],a=()=>{s.length&&o.push(c`<div class="grid">${s}</div>`),s=[]};for(let u of i.filter(d=>!d.group))u.type==="components"?(a(),o.push(this.renderField(u,e))):s.push(this.renderField(u,e));a();let l=Vo.filter(u=>i.some(d=>d.group===u)).map(u=>{let d=i.filter(h=>h.group===u),m=d.some(h=>this.hasMessages(h.name,e));return Qt({id:u,title:r(`group.${u}`),summary:Wo(u,this.values,r,this.context.locale),open:this.groups.isOpen(u,m),problem:m,onToggle:h=>{this.groups.set(u,h),this.requestUpdate()},content:c`<div class="grid">${d.map(h=>this.renderField(h,e))}</div>`})});return c`${o}${l}`}hasMessages(e,r){if(r.some(i=>i.field===e))return!0;for(let[i,o]of this.findings)if(o.length&&i!==null&&(i===e||i.startsWith(`${e}.`)||i.startsWith(`${e}[`)))return!0;return!1}messagesFor(e,r){return{server:this.findings.get(e)??[],own:r.filter(i=>i.field===e)}}renderMessages(e,r,i){return e.length===0&&r.length===0?p:c`<ul class="messages" id=${i??p} role="alert">
      ${r.map(o=>c`<li>${this.t(`problem.${o.code}`)}</li>`)}
      ${e.map(o=>c`<li>${o.message||o.code}</li>`)}
    </ul>`}renderField(e,r){let i=this.t,{server:o,own:s}=this.messagesFor(e.name,r),a={id:this.fieldId(e.name),label:i(`field.${e.label??e.name}`),required:e.required,own:s.map(u=>i(`problem.${u.code}`)),found:o,help:Ba.has(e.name)?i(`help.${e.name}`):void 0,helpLabel:i("action.help")},l=this.values[e.name];switch(e.type){case"components":return this.renderComponents(r);case"boolean":return To({...a,label:i(`field.${e.name}`),help:e.name==="in_arrears"?i("help.in_arrears"):void 0,checked:l===!0,onChange:u=>this.setValue(e.name,u)});case"select":case"tristate":return So({...a,value:String(l??""),options:this.optionsFor(e),onChange:u=>this.setValue(e.name,u)});case"duration":{let u=l??{number:"",unit:"months"};return Ro({...a,number:u.number??"",unit:u.unit,units:Gr.map(d=>[d,i(`unit.${d}`)]),numberLabel:i("field.duration_number"),unitLabel:i("field.duration_unit"),onChange:d=>this.setValue(e.name,{...u,...d})})}default:return Zt({...a,type:e.type==="date"||e.type==="integer"||e.type==="decimal"?e.type:"text",value:String(l??""),min:e.type==="date"?Se:e.type==="integer"?e.min:void 0,max:e.type==="date"?Re:e.type==="integer"?e.max:void 0,maxlength:e.type==="text"?e.max:void 0,onInput:u=>this.setValue(e.name,u)})}}optionsFor(e){let r=this.t;if(e.type==="tristate")return[["",r("option.default")],["yes",r("option.yes")],["no",r("option.no")]];if(e.name==="period_id"){let o=this.context.periods??[];return[["",r("option.none")],...o.filter(s=>s.period_id).map(s=>[s.period_id,r("notice.period_option",{from:s.valid_from})])]}let i=(e.options??[]).map(o=>[String(o),r(`option.${e.name}.${o}`)]);if(e.empty){let o=e.name==="special_preset"?"option.category_default":"option.not_set";i.unshift(["",r(o)])}return i}setRow(e,r){let i=this.rows.slice();i[e]={...i[e],...r},this.rows=i,Object.keys(r).some(o=>o!=="open")&&this.changed()}switchMode(e,r){this.setRow(e,jo(this.rows[e],r,this.rate(this.values),this.context.decimalSign))}addComponent(){this.rows=[...this.rows,zo(It(this.context.category)[0])],this.changed()}removeComponent(e){this.rows=this.rows.filter((r,i)=>i!==e),this.changed()}rowMessages(e,r){let i=`components[${e}]`,o=this.messagesFor(`${i}.amount`,r),s=["kind","basis","label","taxed"].flatMap(a=>this.findings.get(`${i}.${a}`)??[]);return{own:o.own.map(a=>this.t(`problem.${a.code}`)),found:[...this.findings.get(i)??[],...s,...o.server],amountInvalid:o.own.length+o.server.length>0}}renderComponents(e){let r=this.t,i=this.rate(this.values),{server:o,own:s}=this.messagesFor("components",e);return c`<fieldset class="components">
      <legend>${r("field.components")}</legend>
      ${i===null?c`<p class="hint">${r("price.no_tax_rate")}</p>`:c`<p class="hint">${r("price.tax_rate",{rate:F(i,this.context.locale)})}</p>`}
      ${Xo({rows:this.rows,category:this.context.category,rate:i,locale:this.context.locale,currency:this.context.currency,t:r,idOf:a=>this.fieldId(`components[${a}]`),messagesOf:a=>this.rowMessages(a,e),onChange:(a,l)=>this.setRow(a,l),onMode:(a,l)=>this.switchMode(a,l),onRemove:a=>this.removeComponent(a)})}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${r("action.add_component")}</button>
      </div>
      ${this.renderMessages(o,s)}
    </fieldset>`}};S("household-contracts-item-form",dr);var qa=$`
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
`,ur=class extends k{static{this.properties={view:{attribute:!1},category:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},currency:{attribute:!1}}}constructor(){super(),this.view=null,this.category="other",this.t=n=>n,this.locale="en"}static{this.styles=[R,Ie,ue,qa,$`
      :host {
        display: grid;
        gap: 10px;
      }
    `]}money(n){return n===null?"–":_(n,this.view?.currency??this.currency,this.locale)}signed(n){return le(n,this.view?.currency??this.currency,this.locale)}quantity(n,e,r=!1){if(n===null)return"–";let i=ee(Math.abs(n),e,this.locale);return!r||Math.abs(n)<1e-9?n<0?`−${i}`:i:`${n>0?"+":"−"}${i}`}deviation(n,e,r){if(!n||n.amount===null)return"–";let i=e?this.quantity(n.amount,r,!0):this.signed(n.amount);return n.percent===null?i:`${i} (${ae(n.percent,this.locale)})`}render(){let n=this.view,e=this.t;if(!n)return p;let r=n.unit,i=go(n,this.category),o=bo(n),s=this.locale,a=()=>{if(n.bill.consumptionUnit==="kWh"){let l=this.quantity(n.bill.consumption,"kWh");return n.bill.consumptionInUnit===null?l:`${l} = ${this.quantity(n.bill.consumptionInUnit,r)}`}return this.quantity(n.bill.consumption,r)};return c`
      ${n.range?c`<p class="hint flush">
            ${e(n.range.billedDates?"billing.compare.range_billed":"billing.compare.range_period",{first:y(n.range.first,s),last:y(n.range.last,s)})}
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
            ${i.map(l=>{let u=l.key==="consumption"?a():l.key==="balance"?this.signed(l.bill):l.key==="costs_at_billed_consumption"?"":this.money(l.bill),d=l.quantity?n.bill.consumptionUnit==="kWh"&&n.own.consumptionKwh!==null?`${this.quantity(l.own,r)} = ${this.quantity(n.own.consumptionKwh,"kWh")}`:this.quantity(l.own,r):l.key==="balance"?this.signed(l.own):this.money(l.own);return c`<tr>
                <th scope="row">${e(`billing.row.${l.key}`)}${l.key==="balance"&&n.bill.balanceDerived?c` <span class="badge">${e("billing.mark.derived_short")}</span>`:p}</th>
                <td class="num">${u}</td>
                <td class="num">${d}</td>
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
    `}};S("household-contracts-bill-comparison",ur);var Ha=new Set(["period_end","billed_to","consumption","total","credits","advances","balance","new_advance_from"]),Va=new Set(["total","credits"]),Wa=0,za=$`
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
`,pr=class extends k{constructor(){super();this.inputKey="";this.requested=null;this.initialized=!1;this.opened="";this.reportedDirty=!1;this.groups=new $e;this.uid=`b${Wa+=1}`;this.contractId=null,this.context={category:"other"},this.findings=new Map,this.t=e=>e,this.locale="en",this.decimalSign=".",this.unit=null,this.submitLabel="",this.notes=p,this.busy=!1,this.heading="",this.asking=!1,this.form=tr({period_end:"",total:""}),this.touched=new Set,this.submitted=!1,this.result=null,this.resultKey="",this.compareFindings=new Map,this.pending=!1,this.error=null,this.comparer=new Le({request:e=>(this.requested=e,this.pending=!0,Et(this.ws,this.serviceId,this.contractId,e.bill)),onResult:e=>this.onResult(e),onError:e=>{this.pending=!1,this.error=M(e,this.t,Gt)},keyOf:e=>e.key})}static{this.properties={ws:{attribute:!1},serviceId:{attribute:!1},contractId:{attribute:!1},item:{attribute:!1},context:{attribute:!1},findings:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},decimalSign:{attribute:!1},currency:{attribute:!1},unit:{attribute:!1},today:{attribute:!1},submitLabel:{attribute:!1},heading:{attribute:!1},notes:{attribute:!1},busy:{attribute:!1},form:{state:!0},asking:{state:!0},touched:{state:!0},submitted:{state:!0},result:{state:!0},resultKey:{state:!0},compareFindings:{state:!0},pending:{state:!0},error:{state:!0}}}static{this.styles=[R,ue,za]}willUpdate(){this.initialized||!this.item||(this.initialized=!0,this.form=tr(this.item,this.decimalSign),this.opened=JSON.stringify(this.form))}get dirty(){return this.initialized&&JSON.stringify(this.form)!==this.opened}disconnectedCallback(){super.disconnectedCallback(),this.comparer.cancel()}build(){return uo(this.item,this.form,this.context)}change(e,r){this.form={...this.form,...e},this.touched.has(r)||(this.touched=new Set([...this.touched,r]));let{bill:i,problems:o}=this.build();this.dispatchEvent(new CustomEvent("hc-form-input",{detail:{item:i,problems:o},bubbles:!0,composed:!0})),this.schedule(i,o);let s=this.dirty;s!==this.reportedDirty&&(this.reportedDirty=s,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:s},bubbles:!0,composed:!0})))}schedule(e,r){let{key:i,request:o}=fo(e,r,this.contractId,this.comparer.answeredKey);if(this.inputKey=i,o===null){this.comparer.cancel(),this.pending=!1;return}this.pending=!0,this.error=null,this.comparer.schedule({key:i,bill:o})}onResult(e){this.pending=!1,this.error=null;let r=Yt(e),i=this.requested?.key??"";if(!r.valid){this.compareFindings=mo(r.findings);return}this.compareFindings=new Map,this.result=r,this.resultKey=i}submit(e){if(e.preventDefault(),this.busy)return;this.submitted=!0;let{bill:r,problems:i}=this.build();if(i.length>0){this.updateComplete.then(()=>this.renderRoot.querySelector("[aria-invalid='true']")?.focus());return}this.dispatchEvent(new CustomEvent("hc-form-submit",{detail:{item:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}problems(){let e=this.build().problems;return this.submitted?e:e.filter(r=>this.touched.has(r.field)||r.code!=="required")}serverFindings(){let e=ho(this.findings);for(let[r,i]of this.compareFindings)e.set(r,[...e.get(r)??[],...i]);return e}state(e,r,i){return{id:`${this.uid}-${e}`,label:this.t(`billing.field.${e}`),own:r.filter(o=>o.field===e).map(o=>this.t(o.code==="direction_required"?"billing.problem.direction_required":`problem.${o.code}`)),found:Qo(i.get(e)??[]),help:Ha.has(e)?this.t(`billing.help.${e}`):void 0,helpVisible:Va.has(e),helpLabel:this.t("action.help")}}messages(e,r,i){let o=this.state(e,r,i);return ie(`${o.id}-msg`,o.own,o.found)}invalid(e,r,i){return r.some(o=>o.field===e)||(i.get(e)?.length??0)>0}input(e,r,i,o,s={}){let a=this.state(e,i,o);return Zt({...a,label:s.label??a.label,required:s.required,type:r,value:String(this.form[e]??""),min:r==="date"?s.min??Se:void 0,max:r==="date"?s.max??Re:void 0,onInput:l=>this.change({[e]:l},e)})}render(){let e=this.t,r=this.problems(),i=this.serverFindings(),o=this.context.category,s=o==="electricity_feed_in",a=et(this.today??Te(),-1),l=Qo(i.get(null)??[]),u=er(this.context),d=u&&this.form.consumption_unit==="kWh"?"kWh":this.unit,m=`${this.uid}-form`,h=Zo.some(f=>this.invalid(f,r,i));return c`<household-contracts-dialog open wide .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
      <form id=${m} @submit=${this.submit} novalidate>
        ${l.length?c`<ul class="messages" role="alert">${l.map(f=>c`<li>${f.message||f.code}</li>`)}</ul>`:p}
        <div class="grid">
          ${this.input("period_end","date",r,i,{required:!0,max:a})}
          ${this.input("total","decimal",r,i,{required:!0,label:e(s?"billing.field.total_feed_in":"billing.field.total")})}
        </div>
        ${this.renderBalance(r,i,s)}
        ${q(o)?c`<div class="grid">
              ${this.input("consumption","decimal",r,i,{label:d?e("billing.field.consumption_in",{unit:d}):e("billing.field.consumption")})}
              ${u?mt({id:`${this.uid}-unit`,label:e("billing.field.consumption_unit"),own:[],found:[],help:e("billing.help.consumption_unit"),helpVisible:!0,value:this.form.consumption_unit==="kWh"?"kWh":"m3",options:[["m3","m³"],["kWh","kWh"]],onChange:f=>this.change({consumption_unit:f==="kWh"?"kWh":"m3"},"consumption")}):p}
            </div>`:p}
        ${Qt({id:"details",title:e("billing.group.details"),summary:this.detailsSummary(s),open:this.groups.isOpen("details",h),problem:h,onToggle:f=>{this.groups.set("details",f),this.requestUpdate()},content:c`<div class="grid">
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
      ${this.notes}
      <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
      <button slot="footer" type="submit" form=${m} class="primary" ?disabled=${this.busy}>
        ${this.busy?e("status.saving"):this.submitLabel||e("action.save")}
      </button>
    </household-contracts-dialog>
    ${this.asking?Me(e,()=>this.asking=!1,()=>this.cancel()):p}`}renderBalance(e,r,i){let o=this.t,s=this.context.category,a=this.state("balance",e,r),l=`${this.uid}-balance`,u=this.invalid("balance",e,r),d={...a,help:o(i?"billing.help.balance_feed_in":"billing.help.balance")};return c`<fieldset aria-describedby="${this.uid}-balance-help${u?` ${this.uid}-balance-msg`:""}">
      <legend><span class="label-row">${o("billing.field.balance")}${_e(d)}</span></legend>
      <div class="amount-row">
        <div class="field">
          <label for=${l}>${o("billing.field.balance_amount")}</label>
          <input
            id=${l}
            inputmode="decimal"
            aria-invalid=${u?"true":"false"}
            .value=${this.form.balance}
            @input=${m=>this.change({balance:m.target.value},"balance")}
          />
        </div>
        ${mt({id:`${this.uid}-direction`,label:o("billing.field.direction"),own:[],found:[],invalid:e.some(m=>m.code==="direction_required"),value:this.form.direction,options:[["refund",o(`billing.direction.${rt("refund",s)}`)],["back_payment",o(`billing.direction.${rt("back_payment",s)}`)]],onChange:m=>this.change({direction:m},"balance")})}
      </div>
      <span class="hint" id="${this.uid}-balance-help" hidden>${d.help}</span>
      ${this.messages("balance",e,r)}
    </fieldset>`}detailsSummary(e){let r=this.t,i=s=>r(s==="advances"&&e?"billing.field.advances_feed_in":`billing.field.${s}`),o=Zo.filter(s=>String(this.form[s]??"").trim()!=="").map(i);return o.length?o.join(" · "):r("summary.none")}renderComparison(){let e=this.t,r=yo({contractSaved:!!this.contractId,pending:this.pending,shown:!!this.result,current:this.resultKey===this.inputKey,failed:!!this.error}),i=!!this.result&&this.resultKey!==this.inputKey,o=vo(this.result,e,this.locale,this.currency),s=r?e(`billing.status.${r}`):"",a=c`<span class="compare-title">${e("billing.compare.short")}</span>
      <span class="compare-text">${o??s}</span>
      ${o&&s?c`<span class="hint">${s}</span>`:p}`;return this.result?c`<details class="compare-line ${i?"outdated":""}">
      <summary role="status" aria-live="polite">${a}${C(ye)}</summary>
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
      </div>`}},Zo=["billed_from","billed_to","issued","credits","advances","new_advance","new_advance_from"];function Qo(t){let n=new Set;return t.filter(e=>{let r=`${e.code}|${e.message??""}`;return n.has(r)?!1:(n.add(r),!0)})}S("household-contracts-bill-form",pr);var Ka=0,mr=class extends k{constructor(){super();this.uid=`d${Ka+=1}`;this.reportedDirty=!1;this.heading="",this.question="",this.label="",this.min="",this.value="",this.t=e=>e,this.notes=p,this.busy=!1,this.typed=null,this.invalid=!1,this.asking=!1}static{this.properties={heading:{attribute:!1},question:{attribute:!1},label:{attribute:!1},min:{attribute:!1},value:{attribute:!1},t:{attribute:!1},notes:{attribute:!1},busy:{attribute:!1},typed:{state:!0},invalid:{state:!0},asking:{state:!0}}}static{this.styles=[R,ue]}get dirty(){return this.typed!==null&&this.typed!==this.value}onInput(e){this.typed=e.target.value,this.invalid=!1,this.dispatchEvent(new CustomEvent("hc-date-input",{detail:{value:this.typed},bubbles:!0,composed:!0}));let r=this.dirty;r!==this.reportedDirty&&(this.reportedDirty=r,this.dispatchEvent(new CustomEvent("hc-form-dirty",{detail:{dirty:r},bubbles:!0,composed:!0})))}submit(e){if(e.preventDefault(),this.busy)return;let r=this.typed??this.value;if(!r){this.invalid=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus());return}this.dispatchEvent(new CustomEvent("hc-date-submit",{detail:{value:r},bubbles:!0,composed:!0}))}requestCancel(){this.dirty?this.asking=!0:this.cancel()}cancel(){this.asking=!1,this.dispatchEvent(new CustomEvent("hc-form-cancel",{bubbles:!0,composed:!0}))}render(){let e=this.t,r=`${this.uid}-form`,i=`${this.uid}-date`;return c`<household-contracts-dialog open .heading=${this.heading} .t=${e} @hc-dialog-cancel=${this.requestCancel}>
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
              min=${this.min||Se}
              max=${Re}
              .value=${this.typed??this.value}
              @input=${this.onInput}
            />
          </div>
        </form>
        ${this.notes}
        <button slot="footer" type="button" @click=${this.requestCancel}>${e("action.cancel")}</button>
        <button slot="footer" type="submit" form=${r} class="primary" ?disabled=${this.busy}>
          ${this.busy?e("status.saving"):e("action.save")}
        </button>
      </household-contracts-dialog>
      ${this.asking?Me(e,()=>this.asking=!1,()=>this.cancel()):p}`}};S("household-contracts-date-dialog",mr);function es(t,n,e){let r=e.t;switch(t.type){case"item":{let i=e.ref;if(!i)return p;let o=r(t.isNew?`dialog.add.${i.kind}`:`dialog.edit.${i.kind}`);return i.kind==="bill"?wo(n,{ws:e.ws,serviceId:e.serviceId,gasUnit:e.gasUnit,decimalSign:e.formContext(i).decimalSign,ref:i,item:t.item,heading:o,findings:e.findings,notes:e.notes,busy:e.saving,onInput:s=>e.formInput(s),onSubmit:s=>e.formSubmit(s),onClose:e.close}):c`<household-contracts-item-form
        .kind=${i.kind}
        .item=${t.item}
        .context=${e.formContext(i)}
        .findings=${e.findings}
        .t=${r}
        .heading=${o}
        .openGroups=${t.groups??[]}
        .wide=${i.kind==="contract"||i.kind==="price_period"}
        .submitLabel=${r("action.save")}
        .notes=${e.notes}
        .busy=${e.saving}
        @hc-form-input=${e.formInput}
        @hc-form-submit=${e.formSubmit}
        @hc-form-cancel=${e.close}
      ></household-contracts-item-form>`}case"delete":{let i=e.ref;if(!i)return p;let o=Gi(e.data,i),s=Object.entries(o).filter(([,a])=>(a??0)>0).map(([a,l])=>r(`delete.with.${a}`,{count:l??0}));return tt({heading:r("delete.title"),body:c`<p>${r("delete.question",{item:e.describe(i)})}</p>
          ${s.length?c`<p>${r("delete.with_it")}</p><ul>${s.map(a=>c`<li>${a}</li>`)}</ul>`:p}
          ${e.notes}`,cancel:r("action.cancel"),confirm:e.saving?r("status.saving"):r("action.delete"),danger:!0,t:r,onCancel:e.close,onConfirm:e.confirmDelete})}case"compare":return ko(n,t.contract,t.index,t,e.close);case"task":return p}}var ts={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ns=t=>(...n)=>({_$litDirective$:t,values:n}),an=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,r){this._$Ct=n,this._$AM=e,this._$Ci=r}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:ja}=Lr,rs=t=>t;var is=()=>document.createComment(""),Ne=(t,n,e)=>{let r=t._$AA.parentNode,i=n===void 0?t._$AB:n._$AA;if(e===void 0){let o=r.insertBefore(is(),i),s=r.insertBefore(is(),i);e=new ja(o,s,t,t.options)}else{let o=e._$AB.nextSibling,s=e._$AM,a=s!==t;if(a){let l;e._$AQ?.(t),e._$AM=t,e._$AP!==void 0&&(l=t._$AU)!==s._$AU&&e._$AP(l)}if(o!==i||a){let l=e._$AA;for(;l!==o;){let u=rs(l).nextSibling;rs(r).insertBefore(l,i),l=u}}}return e},pe=(t,n,e=t)=>(t._$AI(n,e),t),Ga={},os=(t,n=Ga)=>t._$AH=n,ss=t=>t._$AH,ln=t=>{t._$AR(),t._$AA.remove()};var as=(t,n,e)=>{let r=new Map;for(let i=n;i<=e;i++)r.set(t[i],i);return r},hr=ns(class extends an{constructor(t){if(super(t),t.type!==ts.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,n,e){let r;e===void 0?e=n:n!==void 0&&(r=n);let i=[],o=[],s=0;for(let a of t)i[s]=r?r(a,s):s,o[s]=e(a,s),s++;return{values:o,keys:i}}render(t,n,e){return this.dt(t,n,e).values}update(t,[n,e,r]){let i=ss(t),{values:o,keys:s}=this.dt(n,e,r);if(!Array.isArray(i))return this.ut=s,o;let a=this.ut??=[],l=[],u,d,m=0,h=i.length-1,f=0,b=o.length-1;for(;m<=h&&f<=b;)if(i[m]===null)m++;else if(i[h]===null)h--;else if(a[m]===s[f])l[f]=pe(i[m],o[f]),m++,f++;else if(a[h]===s[b])l[b]=pe(i[h],o[b]),h--,b--;else if(a[m]===s[b])l[b]=pe(i[m],o[b]),Ne(t,l[b+1],i[m]),m++,b--;else if(a[h]===s[f])l[f]=pe(i[h],o[f]),Ne(t,i[m],i[h]),h--,f++;else if(u===void 0&&(u=as(s,f,b),d=as(a,m,h)),u.has(a[m]))if(u.has(a[h])){let g=d.get(s[f]),x=g!==void 0?i[g]:null;if(x===null){let I=Ne(t,i[m]);pe(I,o[f]),l[f]=I}else l[f]=pe(x,o[f]),Ne(t,i[m],x),i[g]=null;f++}else ln(i[h]),h--;else ln(i[m]),m++;for(;f<=b;){let g=Ne(t,l[b+1]);pe(g,o[f]),l[f++]=g}for(;m<=h;){let g=i[m++];g!==null&&ln(g)}return this.ut=s,os(t,l),X}});function Ya(t){return G(t.data.contracts,n=>n.start).filter(n=>t.data.contracts[n].start>t.today)}function Ja(t){return G(t.data.contracts,n=>n.start).reverse().filter(n=>{let e=t.data.contracts[n];return e.start<=t.today&&!qn(e,t.today)})}function Xa(t,n,e){let r=t.t;return de([{label:r("action.edit_contract"),run:()=>t.open({kind:"contract",index:e})},{label:r("action.delete_contract"),run:()=>t.remove({kind:"contract",index:e}),danger:!0}],`${r("common.actions")}: ${oe(n)}`)}function Za(t,n){let e=t.t,r=n.price_periods.length,i=(n.bills??[]).length;return[r===1?e("history.price_periods_one"):e("history.price_periods",{count:r}),i===1?e("history.bills_one"):e("history.bills",{count:i})].join(" · ")}function ls(t,n,e){let r=t.data.contracts[n];return c`<details class="contract-row">
    <summary>
      <span class="row-title">${e}</span>
      <span class="muted">${Za(t,r)}</span>
    </summary>
    <div class="row-body">
      <div class="row-head">${Xa(t,r,n)}</div>
      ${on(t,r,n)}
    </div>
  </details>`}function cs(t){let n=Ya(t);if(n.length===0)return p;let e=t.t;return c`<section class="card future" aria-label=${e("history.future")}>
    ${hr(n,r=>t.data.contracts[r].contract_id??`i${r}`,r=>{let i=t.data.contracts[r];return ls(t,r,e("history.from",{date:y(i.start,t.locale),contract:oe(i)}))})}
  </section>`}function ds(t){let n=Ja(t);if(n.length===0)return p;let e=t.t,r=t.locale;return c`<section class="card history" aria-labelledby="history-h">
    <details>
      <summary>
        <h2 id="history-h">${e("history.title")}</h2>
        <span class="muted">${n.length===1?e("history.summary_one"):e("history.summary",{count:n.length})}</span>
      </summary>
      ${hr(n,i=>t.data.contracts[i].contract_id??`i${i}`,i=>{let o=t.data.contracts[i],s=at(o),a=`${y(o.start,r)} – ${s?y(s,r):"…"}`,l=o.outcome?` · ${e(`outcome.${o.outcome}`)}`:"";return ls(t,i,`${a} · ${oe(o)}${l}`)})}
    </details>
  </section>`}function Qa(t){let n=t.t,e=t.data.tax_periods??[],r=G(e,i=>i.valid_from).reverse().map(i=>{let o=e[i],s={kind:"tax_period",index:i},a=`${F(o.rate,t.locale)} %`,l=n("common.from_date",{date:y(o.valid_from,t.locale)});return{key:String(i),cls:"",cells:[l,a],primary:`${l} · ${a}`,open:()=>t.open(s),actions:z(t,s),actionsLabel:K(t,s)}});return c`<div class="entry-list" role="region" aria-labelledby="tax-h">
    <div class="section-head">
      <h3 id="tax-h">${n("section.tax_periods")}</h3>
      <button class="small" @click=${()=>t.open({kind:"tax_period",index:-1},!0)}>${n("action.add")}</button>
    </div>
    ${r.length===0?c`<p class="muted">${n("common.none")}</p>`:j(t,[{label:n("field.valid_from")},{label:n("field.rate"),num:!0}],r)}
  </div>`}function el(t){let n=t.t,e=t.data,r=e.conversion_periods??[];if(e.category!=="gas"||t.result?.gas_unit!=="m³"&&r.length===0)return p;let i=G(r,o=>o.valid_from).reverse().map(o=>{let s=r[o],a={kind:"conversion_period",index:o},l=F(s.calorific_value,t.locale),u=F(s.z_number,t.locale);return{key:String(o),cls:"",cells:[y(s.valid_from,t.locale),l,u],primary:n("common.from_date",{date:y(s.valid_from,t.locale)}),secondary:`${n("field.calorific_value")} ${l} · ${n("field.z_number")} ${u}`,open:()=>t.open(a),actions:z(t,a),actionsLabel:K(t,a)}});return c`<div class="entry-list" role="region" aria-labelledby="conv-h">
    <div class="section-head">
      <h3 id="conv-h">${n("section.conversion_periods")}</h3>
      <button class="small" @click=${()=>t.open({kind:"conversion_period",index:-1},!0)}>${n("action.add")}</button>
    </div>
    ${i.length===0?c`<p class="muted">${n("common.none")}</p>`:j(t,[{label:n("field.valid_from")},{label:n("field.calorific_value"),num:!0},{label:n("field.z_number"),num:!0}],i)}
  </div>`}function us(t,n,e){let r=t.t,i=V(t.data.tax_periods,t.today);return c`<section class="card advanced" aria-labelledby="advanced-h">
    <details id="advanced" .open=${n} @toggle=${o=>e(o.target.open)}>
      <summary>
        <h2 id="advanced-h">${r("advanced.title")}</h2>
        <span class="muted">${i===null?r("advanced.no_rate"):r("advanced.rate",{rate:F(i,t.locale)})}</span>
      </summary>
      ${Qa(t)} ${el(t)}
    </details>
  </section>`}var ps=$`
  :host {
    display: block;
  }
  .page {
    max-width: 1040px;
  }
  :host([narrow]) .page {
    padding: 8px;
  }
  .banner {
    border: 1px solid var(--warning-color);
    border-radius: 12px;
    padding: 12px 16px;
  }
  .banner.error {
    border-color: var(--error-color);
  }
  /* The announced "Gespeichert" line; empty, it takes no room. */
  .saved-message {
    margin: 0;
    color: var(--success-color, var(--primary-text-color));
  }
  .saved-message:empty {
    display: none;
  }
  h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 500;
  }
  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
  }
  h4 {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
  }
  .current {
    display: grid;
    gap: 8px;
  }
  .current p {
    margin: 0;
  }
  .line1 {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    align-items: baseline;
  }
  .line1 strong {
    font-size: 16px;
  }
  .line1 span,
  .line3 {
    color: var(--secondary-text-color);
  }
  .line2 {
    font-size: 15px;
  }
  .components {
    display: grid;
    gap: 4px;
    margin: 8px 0 4px;
    padding: 0;
    list-style: none;
  }
  .components li {
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }
  .tasks {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 4px;
  }
  details > summary {
    cursor: pointer;
    min-height: var(--hc-touch-min);
    display: flex;
    flex-wrap: wrap;
    gap: 4px 12px;
    align-items: center;
  }
  details > summary h2 {
    display: inline;
  }
  .entries,
  .price-detail {
    border-top: 1px solid var(--divider-color);
    padding-top: 4px;
  }
  .entry-lists {
    display: grid;
    gap: 12px;
    padding-top: 8px;
  }
  .entry-list {
    display: grid;
    gap: 4px;
  }
  .next {
    display: grid;
    gap: 4px;
    border-top: 1px solid var(--divider-color);
    padding-top: 8px;
  }
  .next-list {
    display: grid;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .next-list li {
    display: grid;
    grid-template-columns: minmax(120px, auto) 1fr auto;
    gap: 4px 12px;
    align-items: center;
    padding: 4px 0;
  }
  :host([narrow]) .next-list li {
    grid-template-columns: 1fr auto;
  }
  :host([narrow]) .next-list .when {
    grid-column: 1 / -1;
  }
  .next-list li.later {
    color: var(--secondary-text-color);
  }
  .next-list .mark {
    color: var(--warning-color);
    font-weight: 500;
    margin-inline-end: 8px;
  }
  .next-list .mark svg {
    width: 16px;
    height: 16px;
    vertical-align: text-bottom;
    fill: currentColor;
  }
  .next-list .what {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
  }
  .next-list .row-actions {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  .balance {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: flex-start;
    justify-content: space-between;
  }
  .balance details {
    flex: 1 1 320px;
    display: grid;
    gap: 4px;
  }
  .balance .actions {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  .balance > .hint {
    flex-basis: 100%;
  }
  .warning-text {
    color: var(--warning-color);
  }
  .warning-text svg {
    width: 18px;
    height: 18px;
    fill: currentColor;
  }
  .contract-row {
    border-top: 1px solid var(--divider-color);
  }
  .contract-row .row-body {
    display: grid;
    gap: 8px;
    padding: 4px 0 12px;
  }
  .contract-row .row-head {
    display: flex;
    justify-content: flex-end;
  }
  .empty {
    display: grid;
    justify-items: center;
    gap: 12px;
    text-align: center;
    padding: 32px 16px;
  }
  .empty p {
    margin: 0;
  }
  button.link {
    border: 0;
    background: none;
    min-height: 0;
    padding: 0 4px;
    text-decoration: underline;
  }
`;var tl={codes:{not_found:"service.not_found",unknown_service:"service.not_found"}},nl=["price_periods","notices","bonuses","advances","bills","deadline_states"];function rl(t,n){let e={...n};for(let r of nl)r in t&&(e[r]=t[r]);return e}function il(){let t=document.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}var fr=class extends k{constructor(){super();this.data=new Wt(this);this.viewport=new H(this);this.reported=null;this.reportedHead="";this.input=null;this.opener=null;this.t=e=>e,this.locale="en",this.narrow=!1,this.dialog=null,this.message=null,this.formDirty=!1,this.formStale=!1,this.saveError=null,this.advancedOpen=!1}static{this.properties={ws:{attribute:!1},currency:{attribute:!1},serviceId:{attribute:!1},t:{attribute:!1},locale:{attribute:!1},narrow:{attribute:!1},dialog:{state:!0},message:{state:!0},formDirty:{state:!0},formStale:{state:!0},saveError:{state:!0},advancedOpen:{state:!0}}}static{this.styles=[R,Ie,Ee,ps]}get stored(){return this.data.data}today(){return this.data.today()}get unsaved(){return this.formDirty}willUpdate(e){e.has("serviceId")&&this.serviceId&&this.serviceId!==this.data.loadedId&&(this.reset(),this.load()),e.has("narrow")&&this.toggleAttribute("narrow",this.narrow)}updated(){let e=this.unsaved;e!==this.reported&&(this.reported=e,this.dispatchEvent(new CustomEvent("hc-dirty",{detail:{dirty:e},bubbles:!0,composed:!0}))),this.reportHead()}reportHead(){let e=this.data.result;if(!e)return;let r=this.t,i=oi(e.link?.url),o={title:e.name??this.serviceId,actions:i?["rename","meter","delete"].map(a=>({label:r(`service.head.${a}`),href:i})):[]},s=JSON.stringify(o);s!==this.reportedHead&&(this.reportedHead=s,this.dispatchEvent(new CustomEvent("hc-page-head",{detail:o,bubbles:!0,composed:!0})))}reset(){this.data.reset(),this.dialog=null,this.input=null,this.formDirty=!1,this.formStale=!1,this.saveError=null,this.message=null,this.advancedOpen=!1,this.reportedHead=""}async load(){await this.data.load()}openDialog(e){this.opener=il(),this.message=null,this.input=null,this.formStale=!1,this.saveError=null,this.data.clearCheck(),this.dialog=e}closeDialog(){this.dialog=null,this.input=null,this.formDirty=!1,this.formStale=!1,this.saveError=null,this.data.clearCheck(),this.restoreFocus()}restoreFocus(){let e=this.opener;this.opener=null,this.updateComplete.then(()=>{e?.isConnected&&e.focus()})}openItem(e,r=!1,i,o=[]){let s=this.stored;if(!s)return;let a=i??xe(s,e);if(r){let u=e.contract!==void 0?s.contracts[e.contract]:void 0;a=i??ro(e.kind,{day:e.kind==="contract"?this.today():u?.start??this.today()})}if(!a)return;let l=Yn(s,r?{...e,index:-1}:e);this.openDialog({type:"item",anchor:l,item:a,isNew:r,groups:o})}askDelete(e){let r=this.stored;!r||!xe(r,e)||(this.openDialog({type:"delete",anchor:Yn(r,e)}),this.data.check(this.candidate()))}startTask(e,r={}){let i=this.stored;if(!i)return;let o=this.today(),s=r.contract??(r.deadline?lo(i,r.deadline):null)??lt(i,o);switch(e){case"new_contract":this.openItem({kind:"contract",index:-1},!0);return;case"price_change":s!==null&&this.openItem({kind:"price_period",contract:s,index:-1},!0);return;case"advance":s!==null&&this.openItem({kind:"advance",contract:s,index:-1},!0);return;case"bill":s!==null&&this.openItem({kind:"bill",contract:s,index:-1},!0,{period_end:"",total:""});return;case"cancelled":s!==null&&this.openItem({kind:"contract",index:s},!1,void 0,["term","outcome"]);return;case"bonus_received":{if(s===null)return;let a=i.contracts[s].bonuses.findIndex(l=>!l.received);a>=0&&this.openItem({kind:"bonus",contract:s,index:a});return}}}candidate(){let e=this.stored,r=this.dialog;if(!e||!r)return null;if(r.type==="item"){let i=qt(e,r.anchor);if(!i)return null;let o=this.input??r.item;return i.kind==="contract"&&!r.anchor.isNew&&(o=rl(e.contracts[i.index],o)),ji(e,i,o).data}if(r.type==="delete"){let i=qt(e,r.anchor);return i?Yi(e,i):null}return null}anchoredRef(){let e=this.stored,r=this.dialog;return!e||!r||r.type!=="item"&&r.type!=="delete"?null:qt(e,r.anchor)}onFormInput(e){this.dialog?.type==="item"&&(this.input=e.detail.item,this.saveError=null,this.data.check(e.detail.problems.length>0?null:this.candidate()))}onFormSubmit(e){this.dialog?.type==="item"&&(this.input=e.detail.item,this.commit())}onFormDirty(e){this.formDirty=e.detail.dirty}async commit(){let e=this.candidate();if(!e){this.gone();return}this.saveError=null;let r=await this.data.save(e);switch(r.kind){case"saved":this.closeDialog(),this.message=qo(r.effects,this.t,this.locale,this.shownCurrency());return;case"unchanged":this.closeDialog();return;case"invalid":return;case"stale":this.formStale=!0;return;case"failed":this.saveError=r.error;return;case"skipped":return}}gone(){this.closeDialog(),this.message=this.t("form.gone")}serviceChanged(){let e=this.dialog;if(!e||e.type==="compare")return;let r=this.candidate();if(!r){this.gone();return}this.formStale=!0,(this.input||e.type==="delete")&&this.data.check(r)}takeNewAdvance(e,r){let i=this.stored?xo(this.stored,e,r):null;i&&this.openItem({kind:"advance",contract:i.contract,index:-1},!0,i.advance)}async compare(e,r){let i=this.stored;if(!i||!$o(i,e,r))return;this.openDialog({type:"compare",contract:e,index:r,result:null});let o=await _o(this.ws,this.serviceId,i,e,r);this.dialog?.type==="compare"&&this.dialog.contract===e&&this.dialog.index===r&&(this.dialog={type:"compare",contract:e,index:r,...o})}shownCurrency(){return this.data.result?.currency??this.currency}describeRef(e){let r=this.t,i=r(`kind.${e.kind}`),o=this.stored?xe(this.stored,e):void 0;if(!o)return i;switch(e.kind){case"contract":return`${i} ${oe(o)}`;case"tax_period":case"conversion_period":case"price_period":case"advance":return`${i} ${r("common.from_date",{date:y(o.valid_from,this.locale)})}`;case"notice":return`${i} ${y(o.effective,this.locale)}`;case"bonus":return`${i} ${o.label}`;case"bill":return`${i} ${y(o.period_end,this.locale)}`}}sectionContext(e){return{t:this.t,locale:this.locale,today:this.today(),currency:this.shownCurrency(),data:e,result:this.data.result,overview:this.data.overview,balance:this.data.balance,narrow:this.viewport.narrow,open:(r,i,o,s)=>this.openItem(r,i,o,s),remove:r=>this.askDelete(r),task:(r,i)=>this.startTask(r,i),describe:r=>this.describeRef(r),compare:(r,i)=>{this.compare(r,i)},takeAdvance:(r,i)=>this.takeNewAdvance(r,i)}}showAdvanced(){this.advancedOpen=!0,this.updateComplete.then(()=>{let e=this.renderRoot.querySelector("#advanced summary");e?.scrollIntoView?.({block:"start"}),e?.focus()})}render(){let e=this.t;if(this.data.loadError)return c`<div class="page"><div class="banner error" role="alert">${M(this.data.loadError,e,tl)}</div></div>`;let r=this.stored;if(!this.data.result||!r)return c`<div class="page"><p class="muted" role="status">${e("common.loading")}</p></div>`;let i=this.sectionContext(r),o=lt(r,i.today);return c`<div class="page" @hc-form-dirty=${this.onFormDirty}>
      <p class="saved-message" role="status" aria-live="polite">${this.message??""}</p>
      ${cs(i)}
      ${o!==null?Oo(i,r.contracts[o],o):No(i,()=>this.showAdvanced())}
      ${o!==null&&i.balance?Eo(i,i.balance):p}
      ${ds(i)} ${us(i,this.advancedOpen,s=>this.advancedOpen=s)}
      ${this.renderDialog(i)}
    </div>`}splitFindings(e){let r=this.data.validation?.findings??[],i=Qi(r),o=e?Ut(e):null,s=o!==null&&this.dialog?.type==="item"?i.byItem.get(o)??[]:[],a=r.filter(l=>!s.includes(l));return{own:eo(s),general:a}}formContext(e,r){return{category:e.category,taxPeriods:e.tax_periods,periods:r.contract!==void 0?e.contracts[r.contract]?.price_periods:void 0,locale:this.locale,decimalSign:At(this.locale),currency:this.shownCurrency()}}renderDialog(e){let r=this.stored;if(!this.dialog||!r)return p;let i=this.anchoredRef(),{own:o,general:s}=this.splitFindings(i),a={validation:this.data.validation,validating:this.data.validating,validateError:this.data.validateError,stale:this.formStale,saveError:this.saveError,general:s};return es(this.dialog,e,{t:this.t,ws:this.ws,serviceId:this.serviceId,gasUnit:this.data.result?.gas_unit??null,data:r,ref:i,findings:o,notes:Uo(a,this.t,this.locale,this.shownCurrency()),saving:this.data.saving,formContext:l=>this.formContext(r,l),describe:l=>this.describeRef(l),close:()=>this.closeDialog(),formInput:l=>this.onFormInput(l),formSubmit:l=>this.onFormSubmit(l),confirmDelete:()=>{this.commit()}})}};S("household-contracts-service",fr);var ft=["contracts","costs"];function ms(t){let n=(t??"").split("/").filter(Boolean)[0];if(!n)return null;try{return decodeURIComponent(n)}catch{return null}}var br=class extends k{constructor(){super();this.loadedLanguage=null;this.routeReady=!1;this.ws=null;this.locale="en";this.currency=void 0;this.translator=null;this.translatorFor=null;this.narrow=!1,this.localize=null,this.serviceId=null,this.dirty=!1,this.pendingPath=null,this.tab="contracts",this.head=null,this.onLinkClick=this.onLinkClick.bind(this),this.onBeforeUnload=this.onBeforeUnload.bind(this)}static{this.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},localize:{state:!0},serviceId:{state:!0},dirty:{state:!0},pendingPath:{state:!0},tab:{state:!0},head:{state:!0}}}static{this.styles=[R,$`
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
      header .head-menu {
        margin-left: auto;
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
    `]}get t(){return(this.translatorFor!==this.localize||!this.translator)&&(this.translatorFor=this.localize,this.translator=Vr(this.localize)),this.translator}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this.onLinkClick,!0),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){window.removeEventListener("click",this.onLinkClick,!0),window.removeEventListener("beforeunload",this.onBeforeUnload),super.disconnectedCallback()}shouldUpdate(e){return e.has("hass")?this.readContext()||e.size>1:!0}readContext(){let e=this.hass;if(!e)return!1;let r=e.language??wn(e);Wr(this.loadedLanguage,r)&&(this.loadedLanguage=r,this.loadTranslations(r));let i=!1;(!this.ws||this.ws.connection!==e.connection||this.ws.language!==e.language)&&(this.ws=Fr(()=>this.hass),i=!0);let o=wn(e);o!==this.locale&&(this.locale=o,i=!0);let s=e.config?.currency;return s!==this.currency&&(this.currency=s,i=!0),i}willUpdate(e){e.has("route")&&this.applyRoute(),e.has("serviceId")&&(this.head=null)}async loadTranslations(e){try{let r=await this.hass.loadBackendTranslation?.("config_panel",Q);if(this.loadedLanguage!==e)return;this.localize=r??this.hass.localize?.bind(this.hass)??null}catch{this.localize=this.hass.localize?.bind(this.hass)??null}}basePath(){return this.route?.prefix??"/household-contracts"}pathOf(e){return e?`${this.basePath()}/${encodeURIComponent(e)}`:this.basePath()}applyRoute(){let e=ms(this.route?.path);if(!this.routeReady){this.routeReady=!0,this.serviceId=e;return}if(e!==this.serviceId){if(ii(this.dirty,this.serviceId,e)){this.pendingPath=this.pathOf(e),gr(this.pathOf(this.serviceId),!0);return}this.serviceId=e}}go(e){let r=this.pathOf(this.serviceId);if(e!==r&&this.dirty){this.pendingPath=e;return}gr(e)}leave(){let e=this.pendingPath;this.pendingPath=null,this.dirty=!1,e&&(e.startsWith(this.basePath())&&(this.serviceId=ms(e.slice(this.basePath().length))),gr(e))}onLinkClick(e){if(!this.dirty||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.composedPath().find(s=>s instanceof HTMLAnchorElement&&s.hasAttribute("href"));if(!r)return;let i=r.getAttribute("href");if(!ri(i,{dirty:this.dirty,origin:window.location.origin,currentPath:window.location.pathname,target:r.target}))return;e.preventDefault(),e.stopPropagation();let o=new URL(i,window.location.origin);this.pendingPath=o.pathname+o.search+o.hash}onBeforeUnload(e){this.dirty&&(e.preventDefault(),e.returnValue="")}onTabKey(e){let r=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!r)return;e.preventDefault();let i=(ft.indexOf(this.tab)+r+ft.length)%ft.length;this.tab=ft[i],this.updateComplete.then(()=>this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus())}renderStart(e){let r=this.t;return c`<div role="tablist" aria-label=${r("panel.title")} @keydown=${this.onTabKey}>
        ${ft.map(i=>c`<button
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
        ${this.narrow?c`<button class="icon" aria-label=${e("panel.menu")} @click=${this.toggleMenu}>${C(Si)}</button>`:p}
        ${this.serviceId?c`<button class="icon" aria-label=${e("panel.back")} @click=${()=>this.go(this.basePath())}>${C(Ri)}</button>`:p}
        <h1>${this.serviceId&&this.head?this.head.title:e("panel.title")}</h1>
        ${this.serviceId&&this.head?.actions.length?c`<household-contracts-menu
              class="head-menu"
              label=${`${e("common.actions")}: ${this.head.title}`}
              .items=${this.head.actions.map(i=>({label:i.label,run:()=>this.go(i.href)}))}
            ></household-contracts-menu>`:p}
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
              @hc-page-head=${i=>this.head=i.detail}
            ></household-contracts-service>`:this.renderStart(r)}
      </main>
      ${this.pendingPath?tt({heading:e("leave.title"),body:c`<p>${e("leave.question")}</p>`,cancel:e("action.keep_editing"),confirm:e("action.leave"),danger:!0,t:e,onCancel:()=>this.pendingPath=null,onConfirm:()=>this.leave()}):p}
    `}};function gr(t,n=!1){n?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:n}}))}S("household-contracts-panel",br);export{br as HouseholdContractsPanel,ft as TABS,gr as navigate,ms as serviceOf};
