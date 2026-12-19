(()=>{function aw(n){if(n.schema!==1||![n.p,n.m,n.c].every(Array.isArray))throw Error("\u683C\u5F0F\u4E0D\u652F\u6301");for(let h of[n.p,n.m,n.c])if(h.some(d=>!d?.id)||new Set(h.map(d=>d.id)).size!==h.length)throw Error("\u7F3A\u5931\u6216\u91CD\u590D ID");let e=new Set(n.p.map(h=>h.id)),t=new Set(n.m.map(h=>h.id));if(n.c.some(h=>!e.has(h.pid)||!Array.isArray(h.ids)||h.ids.some(d=>!t.has(d))))throw Error("\u76F8\u673A\u5173\u8054\u7F3A\u5931");let r=[],s=(h,d,C)=>r.push([h,JSON.stringify(d),JSON.stringify(C)]),{p:i,m:o,c,images:u,...l}=n;s("settings",0,l);for(let h of i)s("projects",h.id,h);for(let h of o){let d={},C={};for(let[y,p]of Object.entries(h))(["id","role","deleted","starred","joined","everJoined","status"].includes(y)?d:C)[y]=p;s("members",h.id,d),s("contacts",h.id,C)}for(let h of c){let{legs:d,addressSlots:C,...y}=h;s("cameras",h.id,y),s("logistics",h.id,{legs:d,addressSlots:C})}for(let[h,d]of Object.entries(u||{}))s("pictures",h,d);return r}function pg(n){let e=r=>n.filter(s=>s[0]===r).map(([,s,i])=>[JSON.parse(s),JSON.parse(i)]),t=(r,s)=>{let i=new Map(e(s));return e(r).map(([o,c])=>{if(!i.has(o))throw Error("\u8BB0\u5F55\u4E0D\u5B8C\u6574");return{...c,...i.get(o)}})};return{...e("settings")[0][1],p:e("projects").map(r=>r[1]),m:t("members","contacts"),c:t("cameras","logistics"),images:Object.fromEntries(e("pictures"))}}function Hi(n,e=new Map,t=()=>crypto.randomUUID()){let r=[],s=aw(n).map(([o,c,u])=>{let l=e.get(o+":"+c);if(l?.value===u)return[o,c,l.id];if(new TextEncoder().encode(u).length>9e5)throw Error("\u5355\u6761\u8BB0\u5F55\u8D85\u8FC7 900 KB");let h=t();return r.push({type:o,key:c,id:h,value:u}),[o,c,h]}),i=JSON.stringify(s);if(r.length>490||new TextEncoder().encode(i).length>8e5||new TextEncoder().encode(JSON.stringify(r)).length>69e5)throw Error("\u5355\u6B21\u53D8\u66F4\u8FC7\u5927\uFF0C\u9700\u5206\u6279\u8FC1\u79FB");return{writes:r,manifest:i}}var gg=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eg=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},cw=function(n){let e=[],t=0,r=0;for(;t<n.length;){let s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){let i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=n[t++],o=n[t++],c=n[t++],u=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},_g={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){let i=n[s],o=s+1<n.length,c=o?n[s+1]:0,u=s+2<n.length,l=u?n[s+2]:0,h=i>>2,d=(i&3)<<4|c>>4,C=(c&15)<<2|l>>6,y=l&63;u||(y=64,o||(C=64)),r.push(t[h],t[d],t[C],t[y])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Eg(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):cw(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){let i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;let l=s<n.length?t[n.charAt(s)]:64;++s;let d=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||l==null||d==null)throw new fl;let C=i<<2|c>>4;if(r.push(C),l!==64){let y=c<<4&240|l>>2;if(r.push(y),d!==64){let p=l<<6&192|d;r.push(p)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},fl=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},uw=function(n){let e=Eg(n);return _g.encodeByteArray(e,!0)},qi=function(n){return uw(n).replace(/\./g,"")},xa=function(n){try{return _g.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lw=()=>yg().__FIREBASE_DEFAULTS__,Bw=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},hw=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,fw=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Cg=new Set;function Bl(n){Cg.has(n)||(Cg.add(n),console.warn(`[@firebase/util] ${n}`))}function dw(n){if(typeof n!="string")return!1;let e=fw.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function pw(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(Bl("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!hw.test(t))Bl(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let r of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[r];dw(s)||(Bl(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[r])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var gw=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&xa(n[1]);return e?pw(JSON.parse(e)):void 0},Fa=()=>{try{return gg()||lw()||Bw()||gw()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},wg=n=>Fa()?.emulatorHosts?.[n],Dg=n=>{let e=wg(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},pl=()=>Fa()?.config,Ig=n=>Fa()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _s=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tg(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...n};return[qi(JSON.stringify(t)),qi(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Je(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ag(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Je())}function Cw(){let n=Fa()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function bg(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function vg(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Sg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Rg(){let n=Je();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Pg(){return!Cw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function gl(){try{return typeof indexedDB=="object"}catch{return!1}}function Ng(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mw="FirebaseError",Ct=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=mw,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,yn.prototype.create)}},yn=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Ew(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new Ct(s,c,r)}};function Ew(n,e){try{let t=0,r="";for(;t<n.length;){let s=n.indexOf("{$",t);if(s===-1){r+=n.substring(t);break}let i=n.indexOf("}",s+2);if(i===-1){r+=n.substring(t);break}let o=n.substring(s+2,i),c=e[o];r+=n.substring(t,s)+(c!=null?String(c):`<${o}?>`),t=i+1}return r}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Og(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function wn(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let s of t){if(!r.includes(s))return!1;let i=n[s],o=e[s];if(mg(i)&&mg(o)){if(!wn(i,o))return!1}else if(i!==o)return!1}for(let s of r)if(!t.includes(s))return!1;return!0}function mg(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ys(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function ws(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ds(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xg(n,e){let t=new dl(n,e);return t.subscribe.bind(t)}var dl=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");_w(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=hl),s.error===void 0&&(s.error=hl),s.complete===void 0&&(s.complete=hl);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function _w(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function hl(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ib=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ne(n){return n&&n._delegate?n._delegate:n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Is(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Cl(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ml=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new _s;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(ww(e))try{this.getOrInitializeService({instanceIdentifier:Dr})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Dr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Dr){return this.instances.has(e)}getOptions(e=Dr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[i,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);let i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:yw(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Dr){return this.component?this.component.multipleInstances?e:Dr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function yw(n){return n===Dr?void 0:n}function ww(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var La=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new ml(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fg;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(Fg||(Fg={}));var Lg;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(Lg||(Lg={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dw=[],he;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(he||(he={}));var Iw={debug:he.DEBUG,verbose:he.VERBOSE,info:he.INFO,warn:he.WARN,error:he.ERROR,silent:he.SILENT},Tw=he.INFO,Aw={[he.DEBUG]:"log",[he.VERBOSE]:"log",[he.INFO]:"info",[he.WARN]:"warn",[he.ERROR]:"error"},bw=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),s=Aw[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Wn=class{constructor(e){this.name=e,this._logLevel=Tw,this._logHandler=bw,this._userLogHandler=null,Dw.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in he))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Iw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,he.DEBUG,...e),this._logHandler(this,he.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,he.VERBOSE,...e),this._logHandler(this,he.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,he.INFO,...e),this._logHandler(this,he.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,he.WARN,...e),this._logHandler(this,he.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,he.ERROR,...e),this._logHandler(this,he.ERROR,...e)}};var vw=(n,e)=>e.some(t=>n instanceof t),kg,Vg;function Sw(){return kg||(kg=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Rw(){return Vg||(Vg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Mg=new WeakMap,_l=new WeakMap,Ug=new WeakMap,El=new WeakMap,wl=new WeakMap;function Pw(n){let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(nn(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Mg.set(t,n)}).catch(()=>{}),wl.set(e,n),e}function Nw(n){if(_l.has(n))return;let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});_l.set(n,e)}var yl={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return _l.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Ug.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return nn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Gg(n){yl=n(yl)}function Ow(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(ka(this),e,...t);return Ug.set(r,e.sort?e.sort():[e]),nn(r)}:Rw().includes(n)?function(...e){return n.apply(ka(this),e),nn(Mg.get(this))}:function(...e){return nn(n.apply(ka(this),e))}}function xw(n){return typeof n=="function"?Ow(n):(n instanceof IDBTransaction&&Nw(n),vw(n,Sw())?new Proxy(n,yl):n)}function nn(n){if(n instanceof IDBRequest)return Pw(n);if(El.has(n))return El.get(n);let e=xw(n);return e!==n&&(El.set(n,e),wl.set(e,n)),e}var ka=n=>wl.get(n);function qg(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){let o=indexedDB.open(n,e),c=nn(o);return r&&o.addEventListener("upgradeneeded",u=>{r(nn(o.result),u.oldVersion,u.newVersion,nn(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var Fw=["get","getKey","getAll","getAllKeys","count"],Lw=["put","add","delete","clear"],Dl=new Map;function Hg(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Dl.get(e))return Dl.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,s=Lw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||Fw.includes(t)))return;let i=async function(o,...c){let u=this.transaction(o,s?"readwrite":"readonly"),l=u.store;return r&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),s&&u.done]))[0]};return Dl.set(e,i),i}Gg(n=>({...n,get:(e,t,r)=>Hg(e,t)||n.get(e,t,r),has:(e,t)=>!!Hg(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tl=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(kw(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function kw(n){return n.getComponent()?.type==="VERSION"}var Al="@firebase/app",jg="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rn=new Wn("@firebase/app"),Vw="@firebase/app-compat",Mw="@firebase/analytics-compat",Uw="@firebase/analytics",Gw="@firebase/app-check-compat",Hw="@firebase/app-check",qw="@firebase/auth",jw="@firebase/auth-compat",Kw="@firebase/crashlytics",Jw="@firebase/database",zw="@firebase/data-connect",Ww="@firebase/database-compat",Qw="@firebase/functions",$w="@firebase/functions-compat",Yw="@firebase/installations",Xw="@firebase/installations-compat",Zw="@firebase/messaging",eD="@firebase/messaging-compat",tD="@firebase/performance",nD="@firebase/performance-compat",rD="@firebase/remote-config",sD="@firebase/remote-config-compat",iD="@firebase/storage",oD="@firebase/storage-compat",aD="@firebase/firestore",cD="@firebase/ai",uD="@firebase/firestore-compat",lD="firebase",BD="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bl="[DEFAULT]",hD={[Al]:"fire-core",[Vw]:"fire-core-compat",[Uw]:"fire-analytics",[Mw]:"fire-analytics-compat",[Hw]:"fire-app-check",[Gw]:"fire-app-check-compat",[qw]:"fire-auth",[jw]:"fire-auth-compat",[Kw]:"fire-cls",[Jw]:"fire-rtdb",[zw]:"fire-data-connect",[Ww]:"fire-rtdb-compat",[Qw]:"fire-fn",[$w]:"fire-fn-compat",[Yw]:"fire-iid",[Xw]:"fire-iid-compat",[Zw]:"fire-fcm",[eD]:"fire-fcm-compat",[tD]:"fire-perf",[nD]:"fire-perf-compat",[rD]:"fire-rc",[sD]:"fire-rc-compat",[iD]:"fire-gcs",[oD]:"fire-gcs-compat",[aD]:"fire-fst",[uD]:"fire-fst-compat",[cD]:"fire-vertex","fire-js":"fire-js",[lD]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ma=new Map,fD=new Map,vl=new Map;function Kg(n,e){try{n.container.addComponent(e)}catch(t){rn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Qn(n){let e=n.name;if(vl.has(e))return rn.debug(`There were multiple attempts to register component ${e}.`),!1;vl.set(e,n);for(let t of Ma.values())Kg(t,n);for(let t of fD.values())Kg(t,n);return!0}function Ua(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function mt(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dD={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Dn=new yn("app","Firebase",dD);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sl=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new xt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Dn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $n=BD;function Ol(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:bl,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Dn.create("bad-app-name",{appName:String(s)});if(t||(t=pl()),!t)throw Dn.create("no-options");let i=Ma.get(s);if(i)if(wn(t,i.options)){if(wn(r,i.config))return i;throw Dn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(r)})}else throw Dn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let o=new La(s);for(let u of vl.values())o.addComponent(u);let c=new Sl(t,r,o);return Ma.set(s,c),c}function xl(n=bl){let e=Ma.get(n);if(!e&&n===bl&&pl())return Ol();if(!e)throw Dn.create("no-app",{appName:n});return e}function Qt(n,e,t){let r=hD[n]??n;t&&(r+=`-${t}`);let s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),rn.warn(o.join(" "));return}Qn(new xt(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pD="firebase-heartbeat-database",gD=1,ji="firebase-heartbeat-store",Il=null;function Qg(){return Il||(Il=qg(pD,gD,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ji)}catch(t){console.warn(t)}}}}).catch(n=>{throw Dn.create("idb-open",{originalErrorMessage:n.message})})),Il}async function CD(n){try{let t=(await Qg()).transaction(ji),r=await t.objectStore(ji).get($g(n));return await t.done,r}catch(e){if(e instanceof Ct)rn.warn(e.message);else{let t=Dn.create("idb-get",{originalErrorMessage:e?.message});rn.warn(t.message)}}}async function Jg(n,e){try{let r=(await Qg()).transaction(ji,"readwrite");await r.objectStore(ji).put(e,$g(n)),await r.done}catch(t){if(t instanceof Ct)rn.warn(t.message);else{let r=Dn.create("idb-set",{originalErrorMessage:t?.message});rn.warn(r.message)}}}function $g(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mD=1024,ED=30,Rl=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Pl(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=zg();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(s=>s.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>ED){let s=yD(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){rn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=zg(),{heartbeatsToSend:t,unsentEntries:r}=_D(this._heartbeatsCache.heartbeats),s=qi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return rn.warn(e),""}}};function zg(){return new Date().toISOString().substring(0,10)}function _D(n,e=mD){let t=[],r=n.slice();for(let s of n){let i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Wg(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Wg(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Pl=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return gl()?Ng().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await CD(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Jg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Jg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Wg(n){return qi(JSON.stringify({version:2,heartbeats:n})).length}function yD(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wD(n){Qn(new xt("platform-logger",e=>new Tl(e),"PRIVATE")),Qn(new xt("heartbeat",e=>new Rl(e),"PRIVATE")),Qt(Al,jg,n),Qt(Al,jg,"esm2020"),Qt("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nl="firebase-js-sdk-policy",DD=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Va,Yg=!1;function Xg(n){if(!DD.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function ID(){if(Va===void 0){Va=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{Va=n.createPolicy(Nl,{createScriptURL:Xg})}catch{Yg=!0}}return Va}function Zg(n,e){Xg(e);let t=ID();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(r){throw Yg&&rn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Nl}" Trusted Types policy. To fix this, add "${Nl}" to the trusted-types directive of the page's Content-Security-Policy.`),r}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */wD("");var eC=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},tC={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var In,Fl;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(A,_){function D(){}D.prototype=_.prototype,A.F=_.prototype,A.prototype=new D,A.prototype.constructor=A,A.D=function(v,T,N){for(var w=Array(arguments.length-2),nt=2;nt<arguments.length;nt++)w[nt-2]=arguments[nt];return _.prototype[T].apply(v,w)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(A,_,D){D||(D=0);let v=Array(16);if(typeof _=="string")for(var T=0;T<16;++T)v[T]=_.charCodeAt(D++)|_.charCodeAt(D++)<<8|_.charCodeAt(D++)<<16|_.charCodeAt(D++)<<24;else for(T=0;T<16;++T)v[T]=_[D++]|_[D++]<<8|_[D++]<<16|_[D++]<<24;_=A.g[0],D=A.g[1],T=A.g[2];let N=A.g[3],w;w=_+(N^D&(T^N))+v[0]+3614090360&4294967295,_=D+(w<<7&4294967295|w>>>25),w=N+(T^_&(D^T))+v[1]+3905402710&4294967295,N=_+(w<<12&4294967295|w>>>20),w=T+(D^N&(_^D))+v[2]+606105819&4294967295,T=N+(w<<17&4294967295|w>>>15),w=D+(_^T&(N^_))+v[3]+3250441966&4294967295,D=T+(w<<22&4294967295|w>>>10),w=_+(N^D&(T^N))+v[4]+4118548399&4294967295,_=D+(w<<7&4294967295|w>>>25),w=N+(T^_&(D^T))+v[5]+1200080426&4294967295,N=_+(w<<12&4294967295|w>>>20),w=T+(D^N&(_^D))+v[6]+2821735955&4294967295,T=N+(w<<17&4294967295|w>>>15),w=D+(_^T&(N^_))+v[7]+4249261313&4294967295,D=T+(w<<22&4294967295|w>>>10),w=_+(N^D&(T^N))+v[8]+1770035416&4294967295,_=D+(w<<7&4294967295|w>>>25),w=N+(T^_&(D^T))+v[9]+2336552879&4294967295,N=_+(w<<12&4294967295|w>>>20),w=T+(D^N&(_^D))+v[10]+4294925233&4294967295,T=N+(w<<17&4294967295|w>>>15),w=D+(_^T&(N^_))+v[11]+2304563134&4294967295,D=T+(w<<22&4294967295|w>>>10),w=_+(N^D&(T^N))+v[12]+1804603682&4294967295,_=D+(w<<7&4294967295|w>>>25),w=N+(T^_&(D^T))+v[13]+4254626195&4294967295,N=_+(w<<12&4294967295|w>>>20),w=T+(D^N&(_^D))+v[14]+2792965006&4294967295,T=N+(w<<17&4294967295|w>>>15),w=D+(_^T&(N^_))+v[15]+1236535329&4294967295,D=T+(w<<22&4294967295|w>>>10),w=_+(T^N&(D^T))+v[1]+4129170786&4294967295,_=D+(w<<5&4294967295|w>>>27),w=N+(D^T&(_^D))+v[6]+3225465664&4294967295,N=_+(w<<9&4294967295|w>>>23),w=T+(_^D&(N^_))+v[11]+643717713&4294967295,T=N+(w<<14&4294967295|w>>>18),w=D+(N^_&(T^N))+v[0]+3921069994&4294967295,D=T+(w<<20&4294967295|w>>>12),w=_+(T^N&(D^T))+v[5]+3593408605&4294967295,_=D+(w<<5&4294967295|w>>>27),w=N+(D^T&(_^D))+v[10]+38016083&4294967295,N=_+(w<<9&4294967295|w>>>23),w=T+(_^D&(N^_))+v[15]+3634488961&4294967295,T=N+(w<<14&4294967295|w>>>18),w=D+(N^_&(T^N))+v[4]+3889429448&4294967295,D=T+(w<<20&4294967295|w>>>12),w=_+(T^N&(D^T))+v[9]+568446438&4294967295,_=D+(w<<5&4294967295|w>>>27),w=N+(D^T&(_^D))+v[14]+3275163606&4294967295,N=_+(w<<9&4294967295|w>>>23),w=T+(_^D&(N^_))+v[3]+4107603335&4294967295,T=N+(w<<14&4294967295|w>>>18),w=D+(N^_&(T^N))+v[8]+1163531501&4294967295,D=T+(w<<20&4294967295|w>>>12),w=_+(T^N&(D^T))+v[13]+2850285829&4294967295,_=D+(w<<5&4294967295|w>>>27),w=N+(D^T&(_^D))+v[2]+4243563512&4294967295,N=_+(w<<9&4294967295|w>>>23),w=T+(_^D&(N^_))+v[7]+1735328473&4294967295,T=N+(w<<14&4294967295|w>>>18),w=D+(N^_&(T^N))+v[12]+2368359562&4294967295,D=T+(w<<20&4294967295|w>>>12),w=_+(D^T^N)+v[5]+4294588738&4294967295,_=D+(w<<4&4294967295|w>>>28),w=N+(_^D^T)+v[8]+2272392833&4294967295,N=_+(w<<11&4294967295|w>>>21),w=T+(N^_^D)+v[11]+1839030562&4294967295,T=N+(w<<16&4294967295|w>>>16),w=D+(T^N^_)+v[14]+4259657740&4294967295,D=T+(w<<23&4294967295|w>>>9),w=_+(D^T^N)+v[1]+2763975236&4294967295,_=D+(w<<4&4294967295|w>>>28),w=N+(_^D^T)+v[4]+1272893353&4294967295,N=_+(w<<11&4294967295|w>>>21),w=T+(N^_^D)+v[7]+4139469664&4294967295,T=N+(w<<16&4294967295|w>>>16),w=D+(T^N^_)+v[10]+3200236656&4294967295,D=T+(w<<23&4294967295|w>>>9),w=_+(D^T^N)+v[13]+681279174&4294967295,_=D+(w<<4&4294967295|w>>>28),w=N+(_^D^T)+v[0]+3936430074&4294967295,N=_+(w<<11&4294967295|w>>>21),w=T+(N^_^D)+v[3]+3572445317&4294967295,T=N+(w<<16&4294967295|w>>>16),w=D+(T^N^_)+v[6]+76029189&4294967295,D=T+(w<<23&4294967295|w>>>9),w=_+(D^T^N)+v[9]+3654602809&4294967295,_=D+(w<<4&4294967295|w>>>28),w=N+(_^D^T)+v[12]+3873151461&4294967295,N=_+(w<<11&4294967295|w>>>21),w=T+(N^_^D)+v[15]+530742520&4294967295,T=N+(w<<16&4294967295|w>>>16),w=D+(T^N^_)+v[2]+3299628645&4294967295,D=T+(w<<23&4294967295|w>>>9),w=_+(T^(D|~N))+v[0]+4096336452&4294967295,_=D+(w<<6&4294967295|w>>>26),w=N+(D^(_|~T))+v[7]+1126891415&4294967295,N=_+(w<<10&4294967295|w>>>22),w=T+(_^(N|~D))+v[14]+2878612391&4294967295,T=N+(w<<15&4294967295|w>>>17),w=D+(N^(T|~_))+v[5]+4237533241&4294967295,D=T+(w<<21&4294967295|w>>>11),w=_+(T^(D|~N))+v[12]+1700485571&4294967295,_=D+(w<<6&4294967295|w>>>26),w=N+(D^(_|~T))+v[3]+2399980690&4294967295,N=_+(w<<10&4294967295|w>>>22),w=T+(_^(N|~D))+v[10]+4293915773&4294967295,T=N+(w<<15&4294967295|w>>>17),w=D+(N^(T|~_))+v[1]+2240044497&4294967295,D=T+(w<<21&4294967295|w>>>11),w=_+(T^(D|~N))+v[8]+1873313359&4294967295,_=D+(w<<6&4294967295|w>>>26),w=N+(D^(_|~T))+v[15]+4264355552&4294967295,N=_+(w<<10&4294967295|w>>>22),w=T+(_^(N|~D))+v[6]+2734768916&4294967295,T=N+(w<<15&4294967295|w>>>17),w=D+(N^(T|~_))+v[13]+1309151649&4294967295,D=T+(w<<21&4294967295|w>>>11),w=_+(T^(D|~N))+v[4]+4149444226&4294967295,_=D+(w<<6&4294967295|w>>>26),w=N+(D^(_|~T))+v[11]+3174756917&4294967295,N=_+(w<<10&4294967295|w>>>22),w=T+(_^(N|~D))+v[2]+718787259&4294967295,T=N+(w<<15&4294967295|w>>>17),w=D+(N^(T|~_))+v[9]+3951481745&4294967295,A.g[0]=A.g[0]+_&4294967295,A.g[1]=A.g[1]+(T+(w<<21&4294967295|w>>>11))&4294967295,A.g[2]=A.g[2]+T&4294967295,A.g[3]=A.g[3]+N&4294967295}r.prototype.v=function(A,_){_===void 0&&(_=A.length);let D=_-this.blockSize,v=this.C,T=this.h,N=0;for(;N<_;){if(T==0)for(;N<=D;)s(this,A,N),N+=this.blockSize;if(typeof A=="string"){for(;N<_;)if(v[T++]=A.charCodeAt(N++),T==this.blockSize){s(this,v),T=0;break}}else for(;N<_;)if(v[T++]=A[N++],T==this.blockSize){s(this,v),T=0;break}}this.h=T,this.o+=_},r.prototype.A=function(){var A=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);A[0]=128;for(var _=1;_<A.length-8;++_)A[_]=0;_=this.o*8;for(var D=A.length-8;D<A.length;++D)A[D]=_&255,_/=256;for(this.v(A),A=Array(16),_=0,D=0;D<4;++D)for(let v=0;v<32;v+=8)A[_++]=this.g[D]>>>v&255;return A};function i(A,_){var D=c;return Object.prototype.hasOwnProperty.call(D,A)?D[A]:D[A]=_(A)}function o(A,_){this.h=_;let D=[],v=!0;for(let T=A.length-1;T>=0;T--){let N=A[T]|0;v&&N==_||(D[T]=N,v=!1)}this.g=D}var c={};function u(A){return-128<=A&&A<128?i(A,function(_){return new o([_|0],_<0?-1:0)}):new o([A|0],A<0?-1:0)}function l(A){if(isNaN(A)||!isFinite(A))return d;if(A<0)return R(l(-A));let _=[],D=1;for(let v=0;A>=D;v++)_[v]=A/D|0,D*=4294967296;return new o(_,0)}function h(A,_){if(A.length==0)throw Error("number format error: empty string");if(_=_||10,_<2||36<_)throw Error("radix out of range: "+_);if(A.charAt(0)=="-")return R(h(A.substring(1),_));if(A.indexOf("-")>=0)throw Error('number format error: interior "-" character');let D=l(Math.pow(_,8)),v=d;for(let N=0;N<A.length;N+=8){var T=Math.min(8,A.length-N);let w=parseInt(A.substring(N,N+T),_);T<8?(T=l(Math.pow(_,T)),v=v.j(T).add(l(w))):(v=v.j(D),v=v.add(l(w)))}return v}var d=u(0),C=u(1),y=u(16777216);n=o.prototype,n.m=function(){if(b(this))return-R(this).m();let A=0,_=1;for(let D=0;D<this.g.length;D++){let v=this.i(D);A+=(v>=0?v:4294967296+v)*_,_*=4294967296}return A},n.toString=function(A){if(A=A||10,A<2||36<A)throw Error("radix out of range: "+A);if(p(this))return"0";if(b(this))return"-"+R(this).toString(A);let _=l(Math.pow(A,6));var D=this;let v="";for(;;){let T=ie(D,_).g;D=M(D,T.j(_));let N=((D.g.length>0?D.g[0]:D.h)>>>0).toString(A);if(D=T,p(D))return N+v;for(;N.length<6;)N="0"+N;v=N+v}},n.i=function(A){return A<0?0:A<this.g.length?this.g[A]:this.h};function p(A){if(A.h!=0)return!1;for(let _=0;_<A.g.length;_++)if(A.g[_]!=0)return!1;return!0}function b(A){return A.h==-1}n.l=function(A){return A=M(this,A),b(A)?-1:p(A)?0:1};function R(A){let _=A.g.length,D=[];for(let v=0;v<_;v++)D[v]=~A.g[v];return new o(D,~A.h).add(C)}n.abs=function(){return b(this)?R(this):this},n.add=function(A){let _=Math.max(this.g.length,A.g.length),D=[],v=0;for(let T=0;T<=_;T++){let N=v+(this.i(T)&65535)+(A.i(T)&65535),w=(N>>>16)+(this.i(T)>>>16)+(A.i(T)>>>16);v=w>>>16,N&=65535,w&=65535,D[T]=w<<16|N}return new o(D,D[D.length-1]&-2147483648?-1:0)};function M(A,_){return A.add(R(_))}n.j=function(A){if(p(this)||p(A))return d;if(b(this))return b(A)?R(this).j(R(A)):R(R(this).j(A));if(b(A))return R(this.j(R(A)));if(this.l(y)<0&&A.l(y)<0)return l(this.m()*A.m());let _=this.g.length+A.g.length,D=[];for(var v=0;v<2*_;v++)D[v]=0;for(v=0;v<this.g.length;v++)for(let T=0;T<A.g.length;T++){let N=this.i(v)>>>16,w=this.i(v)&65535,nt=A.i(T)>>>16,zt=A.i(T)&65535;D[2*v+2*T]+=w*zt,K(D,2*v+2*T),D[2*v+2*T+1]+=N*zt,K(D,2*v+2*T+1),D[2*v+2*T+1]+=w*nt,K(D,2*v+2*T+1),D[2*v+2*T+2]+=N*nt,K(D,2*v+2*T+2)}for(A=0;A<_;A++)D[A]=D[2*A+1]<<16|D[2*A];for(A=_;A<2*_;A++)D[A]=0;return new o(D,0)};function K(A,_){for(;(A[_]&65535)!=A[_];)A[_+1]+=A[_]>>>16,A[_]&=65535,_++}function Q(A,_){this.g=A,this.h=_}function ie(A,_){if(p(_))throw Error("division by zero");if(p(A))return new Q(d,d);if(b(A))return _=ie(R(A),_),new Q(R(_.g),R(_.h));if(b(_))return _=ie(A,R(_)),new Q(R(_.g),_.h);if(A.g.length>30){if(b(A)||b(_))throw Error("slowDivide_ only works with positive integers.");for(var D=C,v=_;v.l(A)<=0;)D=_e(D),v=_e(v);var T=me(D,1),N=me(v,1);for(v=me(v,2),D=me(D,2);!p(v);){var w=N.add(v);w.l(A)<=0&&(T=T.add(D),N=w),v=me(v,1),D=me(D,1)}return _=M(A,T.j(_)),new Q(T,_)}for(T=d;A.l(_)>=0;){for(D=Math.max(1,Math.floor(A.m()/_.m())),v=Math.ceil(Math.log(D)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),N=l(D),w=N.j(_);b(w)||w.l(A)>0;)D-=v,N=l(D),w=N.j(_);p(N)&&(N=C),T=T.add(N),A=M(A,w)}return new Q(T,A)}n.B=function(A){return ie(this,A).h},n.and=function(A){let _=Math.max(this.g.length,A.g.length),D=[];for(let v=0;v<_;v++)D[v]=this.i(v)&A.i(v);return new o(D,this.h&A.h)},n.or=function(A){let _=Math.max(this.g.length,A.g.length),D=[];for(let v=0;v<_;v++)D[v]=this.i(v)|A.i(v);return new o(D,this.h|A.h)},n.xor=function(A){let _=Math.max(this.g.length,A.g.length),D=[];for(let v=0;v<_;v++)D[v]=this.i(v)^A.i(v);return new o(D,this.h^A.h)};function _e(A){let _=A.g.length+1,D=[];for(let v=0;v<_;v++)D[v]=A.i(v)<<1|A.i(v-1)>>>31;return new o(D,A.h)}function me(A,_){let D=_>>5;_%=32;let v=A.g.length-D,T=[];for(let N=0;N<v;N++)T[N]=_>0?A.i(N+D)>>>_|A.i(N+D+1)<<32-_:A.i(N+D);return new o(T,A.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Fl=tC.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=h,In=tC.Integer=o}).apply(typeof eC<"u"?eC:typeof self<"u"?self:typeof window<"u"?window:{});function ze(n,e,t,r){if(t==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!r:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?r:t==="a"?r.call(n):r?r.value:e.get(n)}var Ga=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Tn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ll,TD,Ts,kl,Ki,Ha,Vl,Ml,Ul;(function(){var n,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ga=="object"&&Ga];for(var B=0;B<a.length;++B){var f=a[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function s(a,B){if(B)e:{var f=r;a=a.split(".");for(var g=0;g<a.length-1;g++){var P=a[g];if(!(P in f))break e;f=f[P]}a=a[a.length-1],g=f[a],B=B(g),B!=g&&B!=null&&e(f,a,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(a){return a||function(B){var f=[],g;for(g in B)Object.prototype.hasOwnProperty.call(B,g)&&f.push([g,B[g]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function c(a){var B=typeof a;return B=="object"&&a!=null||B=="function"}function u(a,B,f){return a.call.apply(a.bind,arguments)}function l(a,B,f){return l=u,l.apply(null,arguments)}function h(a,B){var f=Array.prototype.slice.call(arguments,1);return function(){var g=f.slice();return g.push.apply(g,arguments),a.apply(this,g)}}function d(a,B){function f(){}f.prototype=B.prototype,a.Z=B.prototype,a.prototype=new f,a.prototype.constructor=a,a.Ob=function(g,P,O){for(var J=Array(arguments.length-2),ce=2;ce<arguments.length;ce++)J[ce-2]=arguments[ce];return B.prototype[P].apply(g,J)}}var C=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function y(a){let B=a.length;if(B>0){let f=Array(B);for(let g=0;g<B;g++)f[g]=a[g];return f}return[]}function p(a,B){for(let g=1;g<arguments.length;g++){let P=arguments[g];var f=typeof P;if(f=f!="object"?f:P?Array.isArray(P)?"array":f:"null",f=="array"||f=="object"&&typeof P.length=="number"){f=a.length||0;let O=P.length||0;a.length=f+O;for(let J=0;J<O;J++)a[f+J]=P[J]}else a.push(P)}}class b{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function R(a){o.setTimeout(()=>{throw a},0)}function M(){var a=A;let B=null;return a.g&&(B=a.g,a.g=a.g.next,a.g||(a.h=null),B.next=null),B}class K{constructor(){this.h=this.g=null}add(B,f){let g=Q.get();g.set(B,f),this.h?this.h.next=g:this.g=g,this.h=g}}var Q=new b(()=>new ie,a=>a.reset());class ie{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let _e,me=!1,A=new K,_=()=>{let a=Promise.resolve(void 0);_e=()=>{a.then(D)}};function D(){for(var a;a=M();){try{a.h.call(a.g)}catch(f){R(f)}var B=Q;B.j(a),B.h<100&&(B.h++,a.next=B.g,B.g=a)}me=!1}function v(){this.u=this.u,this.C=this.C}v.prototype.u=!1,v.prototype.dispose=function(){this.u||(this.u=!0,this.N())},v.prototype[Symbol.dispose]=function(){this.dispose()},v.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function T(a,B){this.type=a,this.g=this.target=B,this.defaultPrevented=!1}T.prototype.h=function(){this.defaultPrevented=!0};var N=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,B=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let f=()=>{};o.addEventListener("test",f,B),o.removeEventListener("test",f,B)}catch{}return a})();function w(a){return/^[\s\xa0]*$/.test(a)}function nt(a,B){T.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,B)}d(nt,T),nt.prototype.init=function(a,B){let f=this.type=a.type,g=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=B,B=a.relatedTarget,B||(f=="mouseover"?B=a.fromElement:f=="mouseout"&&(B=a.toElement)),this.relatedTarget=B,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&nt.Z.h.call(this)},nt.prototype.h=function(){nt.Z.h.call(this);let a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var zt="closure_listenable_"+(Math.random()*1e6|0),ls=0;function Bs(a,B,f,g,P){this.listener=a,this.proxy=null,this.src=B,this.type=f,this.capture=!!g,this.ha=P,this.key=++ls,this.da=this.fa=!1}function ke(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function hs(a,B,f){for(let g in a)B.call(f,a[g],g,a)}function Ju(a,B){for(let f in a)B.call(void 0,a[f],f,a)}function Ti(a){let B={};for(let f in a)B[f]=a[f];return B}let fs="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function ds(a,B){let f,g;for(let P=1;P<arguments.length;P++){g=arguments[P];for(f in g)a[f]=g[f];for(let O=0;O<fs.length;O++)f=fs[O],Object.prototype.hasOwnProperty.call(g,f)&&(a[f]=g[f])}}function _n(a){this.src=a,this.g={},this.h=0}_n.prototype.add=function(a,B,f,g,P){let O=a.toString();a=this.g[O],a||(a=this.g[O]=[],this.h++);let J=gs(a,B,g,P);return J>-1?(B=a[J],f||(B.fa=!1)):(B=new Bs(B,this.src,O,!!g,P),B.fa=f,a.push(B)),B};function ps(a,B){let f=B.type;if(f in a.g){var g=a.g[f],P=Array.prototype.indexOf.call(g,B,void 0),O;(O=P>=0)&&Array.prototype.splice.call(g,P,1),O&&(ke(B),a.g[f].length==0&&(delete a.g[f],a.h--))}}function gs(a,B,f,g){for(let P=0;P<a.length;++P){let O=a[P];if(!O.da&&O.listener==B&&O.capture==!!f&&O.ha==g)return P}return-1}var $="closure_lm_"+(Math.random()*1e6|0),ee={};function le(a,B,f,g,P){if(Array.isArray(B)){for(let O=0;O<B.length;O++)le(a,B[O],f,g,P);return null}return f=_p(f),a&&a[zt]?a.J(B,f,c(g)?!!g.capture:!1,P):je(a,B,f,!1,g,P)}function je(a,B,f,g,P,O){if(!B)throw Error("Invalid event type");let J=c(P)?!!P.capture:!!P,ce=zu(a);if(ce||(a[$]=ce=new _n(a)),f=ce.add(B,f,g,J,O),f.proxy)return f;if(g=Ce(),f.proxy=g,g.src=a,g.listener=f,a.addEventListener)N||(P=J),P===void 0&&(P=!1),a.addEventListener(B.toString(),g,P);else if(a.attachEvent)a.attachEvent(ot(B.toString()),g);else if(a.addListener&&a.removeListener)a.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Ce(){function a(f){return B.call(a.src,a.listener,f)}let B=_a;return a}function ye(a,B,f,g,P){if(Array.isArray(B))for(var O=0;O<B.length;O++)ye(a,B[O],f,g,P);else g=c(g)?!!g.capture:!!g,f=_p(f),a&&a[zt]?(a=a.i,O=String(B).toString(),O in a.g&&(B=a.g[O],f=gs(B,f,g,P),f>-1&&(ke(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete a.g[O],a.h--)))):a&&(a=zu(a))&&(B=a.g[B.toString()],a=-1,B&&(a=gs(B,f,g,P)),(f=a>-1?B[a]:null)&&Wt(f))}function Wt(a){if(typeof a!="number"&&a&&!a.da){var B=a.src;if(B&&B[zt])ps(B.i,a);else{var f=a.type,g=a.proxy;B.removeEventListener?B.removeEventListener(f,g,a.capture):B.detachEvent?B.detachEvent(ot(f),g):B.addListener&&B.removeListener&&B.removeListener(g),(f=zu(B))?(ps(f,a),f.h==0&&(f.src=null,B[$]=null)):ke(a)}}}function ot(a){return a in ee?ee[a]:ee[a]="on"+a}function _a(a,B){if(a.da)a=!0;else{B=new nt(B,this);let f=a.listener,g=a.ha||a.src;a.fa&&Wt(a),a=f.call(g,B)}return a}function zu(a){return a=a[$],a instanceof _n?a:null}var Wu="__closure_events_fn_"+(Math.random()*1e9>>>0);function _p(a){return typeof a=="function"?a:(a[Wu]||(a[Wu]=function(B){return a.handleEvent(B)}),a[Wu])}function at(){v.call(this),this.i=new _n(this),this.M=this,this.G=null}d(at,v),at.prototype[zt]=!0,at.prototype.removeEventListener=function(a,B,f,g){ye(this,a,B,f,g)};function ft(a,B){var f,g=a.G;if(g)for(f=[];g;g=g.G)f.push(g);if(a=a.M,g=B.type||B,typeof B=="string")B=new T(B,a);else if(B instanceof T)B.target=B.target||a;else{var P=B;B=new T(g,a),ds(B,P)}P=!0;let O,J;if(f)for(J=f.length-1;J>=0;J--)O=B.g=f[J],P=ya(O,g,!0,B)&&P;if(O=B.g=a,P=ya(O,g,!0,B)&&P,P=ya(O,g,!1,B)&&P,f)for(J=0;J<f.length;J++)O=B.g=f[J],P=ya(O,g,!1,B)&&P}at.prototype.N=function(){if(at.Z.N.call(this),this.i){var a=this.i;for(let B in a.g){let f=a.g[B];for(let g=0;g<f.length;g++)ke(f[g]);delete a.g[B],a.h--}}this.G=null},at.prototype.J=function(a,B,f,g){return this.i.add(String(a),B,!1,f,g)},at.prototype.K=function(a,B,f,g){return this.i.add(String(a),B,!0,f,g)};function ya(a,B,f,g){if(B=a.i.g[String(B)],!B)return!0;B=B.concat();let P=!0;for(let O=0;O<B.length;++O){let J=B[O];if(J&&!J.da&&J.capture==f){let ce=J.listener,Ge=J.ha||J.src;J.fa&&ps(a.i,J),P=ce.call(Ge,g)!==!1&&P}}return P&&!g.defaultPrevented}function Fy(a,B){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=l(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:o.setTimeout(a,B||0)}function yp(a){a.g=Fy(()=>{a.g=null,a.i&&(a.i=!1,yp(a))},a.l);let B=a.h;a.h=null,a.m.apply(null,B)}class Ly extends v{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:yp(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ai(a){v.call(this),this.h=a,this.g={}}d(Ai,v);var wp=[];function Dp(a){hs(a.g,function(B,f){this.g.hasOwnProperty(f)&&Wt(B)},a),a.g={}}Ai.prototype.N=function(){Ai.Z.N.call(this),Dp(this)},Ai.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Qu=o.JSON.stringify,ky=o.JSON.parse,Vy=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function Ip(){}function Tp(){}var bi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function $u(){T.call(this,"d")}d($u,T);function Yu(){T.call(this,"c")}d(Yu,T);var mr={},Ap=null;function wa(){return Ap=Ap||new at}mr.Ia="serverreachability";function bp(a){T.call(this,mr.Ia,a)}d(bp,T);function vi(a){let B=wa();ft(B,new bp(B))}mr.STAT_EVENT="statevent";function vp(a,B){T.call(this,mr.STAT_EVENT,a),this.stat=B}d(vp,T);function dt(a){let B=wa();ft(B,new vp(B,a))}mr.Ja="timingevent";function Sp(a,B){T.call(this,mr.Ja,a),this.size=B}d(Sp,T);function Si(a,B){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},B)}function Ri(){this.g=!0}Ri.prototype.ua=function(){this.g=!1};function My(a,B,f,g,P,O){a.info(function(){if(a.g)if(O){var J="",ce=O.split("&");for(let Ie=0;Ie<ce.length;Ie++){var Ge=ce[Ie].split("=");if(Ge.length>1){let Ke=Ge[0];Ge=Ge[1];let tn=Ke.split("_");J=tn.length>=2&&tn[1]=="type"?J+(Ke+"="+Ge+"&"):J+(Ke+"=redacted&")}}}else J=null;else J=O;return"XMLHTTP REQ ("+g+") [attempt "+P+"]: "+B+`
`+f+`
`+J})}function Uy(a,B,f,g,P,O,J){a.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+P+"]: "+B+`
`+f+`
`+O+" "+J})}function Cs(a,B,f,g){a.info(function(){return"XMLHTTP TEXT ("+B+"): "+Hy(a,f)+(g?" "+g:"")})}function Gy(a,B){a.info(function(){return"TIMEOUT: "+B})}Ri.prototype.info=function(){};function Hy(a,B){if(!a.g)return B;if(!B)return null;try{let O=JSON.parse(B);if(O){for(a=0;a<O.length;a++)if(Array.isArray(O[a])){var f=O[a];if(!(f.length<2)){var g=f[1];if(Array.isArray(g)&&!(g.length<1)){var P=g[0];if(P!="noop"&&P!="stop"&&P!="close")for(let J=1;J<g.length;J++)g[J]=""}}}}return Qu(O)}catch{return B}}var Da={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Rp={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Pp;function Xu(){}d(Xu,Ip),Xu.prototype.g=function(){return new XMLHttpRequest},Pp=new Xu;function Pi(a){return encodeURIComponent(String(a))}function qy(a){var B=1;a=a.split(":");let f=[];for(;B>0&&a.length;)f.push(a.shift()),B--;return a.length&&f.push(a.join(":")),f}function Hn(a,B,f,g){this.j=a,this.i=B,this.l=f,this.S=g||1,this.V=new Ai(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Np}function Np(){this.i=null,this.g="",this.h=!1}var Op={},Zu={};function el(a,B,f){a.M=1,a.A=Ta(en(B)),a.u=f,a.R=!0,xp(a,null)}function xp(a,B){a.F=Date.now(),Ia(a),a.B=en(a.A);var f=a.B,g=a.S;Array.isArray(g)||(g=[String(g)]),zp(f.i,"t",g),a.C=0,f=a.j.L,a.h=new Np,a.g=Bg(a.j,f?B:null,!a.u),a.P>0&&(a.O=new Ly(l(a.Y,a,a.g),a.P)),B=a.V,f=a.g,g=a.ba;var P="readystatechange";Array.isArray(P)||(P&&(wp[0]=P.toString()),P=wp);for(let O=0;O<P.length;O++){let J=le(f,P[O],g||B.handleEvent,!1,B.h||B);if(!J)break;B.g[J.key]=J}B=a.J?Ti(a.J):{},a.u?(a.v||(a.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,B)):(a.v="GET",a.g.ea(a.B,a.v,null,B)),vi(),My(a.i,a.v,a.B,a.l,a.S,a.u)}Hn.prototype.ba=function(a){a=a.target;let B=this.O;B&&Kn(a)==3?B.j():this.Y(a)},Hn.prototype.Y=function(a){try{if(a==this.g)e:{let ce=Kn(this.g),Ge=this.g.ya(),Ie=this.g.ca();if(!(ce<3)&&(ce!=3||this.g&&(this.h.h||this.g.la()||eg(this.g)))){this.K||ce!=4||Ge==7||(Ge==8||Ie<=0?vi(3):vi(2)),tl(this);var B=this.g.ca();this.X=B;var f=jy(this);if(this.o=B==200,Uy(this.i,this.v,this.B,this.l,this.S,ce,B),this.o){if(this.U&&!this.L){t:{if(this.g){var g,P=this.g;if((g=P.g?P.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!w(g)){var O=g;break t}}O=null}if(a=O)Cs(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,nl(this,a);else{this.o=!1,this.m=3,dt(12),Er(this),Ni(this);break e}}if(this.R){a=!0;let Ke;for(;!this.K&&this.C<f.length;)if(Ke=Ky(this,f),Ke==Zu){ce==4&&(this.m=4,dt(14),a=!1),Cs(this.i,this.l,null,"[Incomplete Response]");break}else if(Ke==Op){this.m=4,dt(15),Cs(this.i,this.l,f,"[Invalid Chunk]"),a=!1;break}else Cs(this.i,this.l,Ke,null),nl(this,Ke);if(Fp(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ce!=4||f.length!=0||this.h.h||(this.m=1,dt(16),a=!1),this.o=this.o&&a,!a)Cs(this.i,this.l,f,"[Invalid Chunked Response]"),Er(this),Ni(this);else if(f.length>0&&!this.W){this.W=!0;var J=this.j;J.g==this&&J.aa&&!J.P&&(J.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),ul(J),J.P=!0,dt(11))}}else Cs(this.i,this.l,f,null),nl(this,f);ce==4&&Er(this),this.o&&!this.K&&(ce==4?ag(this.j,this):(this.o=!1,Ia(this)))}else iw(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,dt(12)):(this.m=0,dt(13)),Er(this),Ni(this)}}}catch{}};function jy(a){if(!Fp(a))return a.g.la();let B=eg(a.g);if(B==="")return"";let f="",g=B.length,P=Kn(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return Er(a),Ni(a),"";a.h.i=new o.TextDecoder}for(let O=0;O<g;O++)a.h.h=!0,f+=a.h.i.decode(B[O],{stream:!(P&&O==g-1)});return B.length=0,a.h.g+=f,a.C=0,a.h.g}function Fp(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function Ky(a,B){var f=a.C,g=B.indexOf(`
`,f);return g==-1?Zu:(f=Number(B.substring(f,g)),isNaN(f)?Op:(g+=1,g+f>B.length?Zu:(B=B.slice(g,g+f),a.C=g+f,B)))}Hn.prototype.cancel=function(){this.K=!0,Er(this)};function Ia(a){a.T=Date.now()+a.H,Lp(a,a.H)}function Lp(a,B){if(a.D!=null)throw Error("WatchDog timer not null");a.D=Si(l(a.aa,a),B)}function tl(a){a.D&&(o.clearTimeout(a.D),a.D=null)}Hn.prototype.aa=function(){this.D=null;let a=Date.now();a-this.T>=0?(Gy(this.i,this.B),this.M!=2&&(vi(),dt(17)),Er(this),this.m=2,Ni(this)):Lp(this,this.T-a)};function Ni(a){a.j.I==0||a.K||ag(a.j,a)}function Er(a){tl(a);var B=a.O;B&&typeof B.dispose=="function"&&B.dispose(),a.O=null,Dp(a.V),a.g&&(B=a.g,a.g=null,B.abort(),B.dispose())}function nl(a,B){try{var f=a.j;if(f.I!=0&&(f.g==a||rl(f.h,a))){if(!a.L&&rl(f.h,a)&&f.I==3){try{var g=f.Ba.g.parse(B)}catch{g=null}if(Array.isArray(g)&&g.length==3){var P=g;if(P[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<a.F)Pa(f),Sa(f);else break e;cl(f),dt(18)}}else f.xa=P[1],0<f.xa-f.K&&P[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Si(l(f.Va,f),6e3));Mp(f.h)<=1&&f.ta&&(f.ta=void 0)}else yr(f,11)}else if((a.L||f.g==a)&&Pa(f),!w(B))for(P=f.Ba.g.parse(B),B=0;B<P.length;B++){let Ie=P[B],Ke=Ie[0];if(!(Ke<=f.K))if(f.K=Ke,Ie=Ie[1],f.I==2)if(Ie[0]=="c"){f.M=Ie[1],f.ba=Ie[2];let tn=Ie[3];tn!=null&&(f.ka=tn,f.j.info("VER="+f.ka));let wr=Ie[4];wr!=null&&(f.za=wr,f.j.info("SVER="+f.za));let Jn=Ie[5];Jn!=null&&typeof Jn=="number"&&Jn>0&&(g=1.5*Jn,f.O=g,f.j.info("backChannelRequestTimeoutMs_="+g)),g=f;let zn=a.g;if(zn){let Oa=zn.g?zn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Oa){var O=g.h;O.g||Oa.indexOf("spdy")==-1&&Oa.indexOf("quic")==-1&&Oa.indexOf("h2")==-1||(O.j=O.l,O.g=new Set,O.h&&(sl(O,O.h),O.h=null))}if(g.G){let ll=zn.g?zn.g.getResponseHeader("X-HTTP-Session-Id"):null;ll&&(g.wa=ll,be(g.J,g.G,ll))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-a.F,f.j.info("Handshake RTT: "+f.T+"ms")),g=f;var J=a;if(g.na=lg(g,g.L?g.ba:null,g.W),J.L){Up(g.h,J);var ce=J,Ge=g.O;Ge&&(ce.H=Ge),ce.D&&(tl(ce),Ia(ce)),g.g=J}else ig(g);f.i.length>0&&Ra(f)}else Ie[0]!="stop"&&Ie[0]!="close"||yr(f,7);else f.I==3&&(Ie[0]=="stop"||Ie[0]=="close"?Ie[0]=="stop"?yr(f,7):al(f):Ie[0]!="noop"&&f.l&&f.l.qa(Ie),f.A=0)}}vi(4)}catch{}}var Jy=class{constructor(a,B){this.g=a,this.map=B}};function kp(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Vp(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Mp(a){return a.h?1:a.g?a.g.size:0}function rl(a,B){return a.h?a.h==B:a.g?a.g.has(B):!1}function sl(a,B){a.g?a.g.add(B):a.h=B}function Up(a,B){a.h&&a.h==B?a.h=null:a.g&&a.g.has(B)&&a.g.delete(B)}kp.prototype.cancel=function(){if(this.i=Gp(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Gp(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let B=a.i;for(let f of a.g.values())B=B.concat(f.G);return B}return y(a.i)}var Hp=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function zy(a,B){if(a){a=a.split("&");for(let f=0;f<a.length;f++){let g=a[f].indexOf("="),P,O=null;g>=0?(P=a[f].substring(0,g),O=a[f].substring(g+1)):P=a[f],B(P,O?decodeURIComponent(O.replace(/\+/g," ")):"")}}}function qn(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;a instanceof qn?(this.l=a.l,Oi(this,a.j),this.o=a.o,this.g=a.g,xi(this,a.u),this.h=a.h,il(this,Wp(a.i)),this.m=a.m):a&&(B=String(a).match(Hp))?(this.l=!1,Oi(this,B[1]||"",!0),this.o=Fi(B[2]||""),this.g=Fi(B[3]||"",!0),xi(this,B[4]),this.h=Fi(B[5]||"",!0),il(this,B[6]||"",!0),this.m=Fi(B[7]||"")):(this.l=!1,this.i=new ki(null,this.l))}qn.prototype.toString=function(){let a=[];var B=this.j;B&&a.push(Li(B,qp,!0),":");var f=this.g;return(f||B=="file")&&(a.push("//"),(B=this.o)&&a.push(Li(B,qp,!0),"@"),a.push(Pi(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&a.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(Li(f,f.charAt(0)=="/"?$y:Qy,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",Li(f,Xy)),a.join("")},qn.prototype.resolve=function(a){let B=en(this),f=!!a.j;f?Oi(B,a.j):f=!!a.o,f?B.o=a.o:f=!!a.g,f?B.g=a.g:f=a.u!=null;var g=a.h;if(f)xi(B,a.u);else if(f=!!a.h){if(g.charAt(0)!="/")if(this.g&&!this.h)g="/"+g;else{var P=B.h.lastIndexOf("/");P!=-1&&(g=B.h.slice(0,P+1)+g)}if(P=g,P==".."||P==".")g="";else if(P.indexOf("./")!=-1||P.indexOf("/.")!=-1){g=P.lastIndexOf("/",0)==0,P=P.split("/");let O=[];for(let J=0;J<P.length;){let ce=P[J++];ce=="."?g&&J==P.length&&O.push(""):ce==".."?((O.length>1||O.length==1&&O[0]!="")&&O.pop(),g&&J==P.length&&O.push("")):(O.push(ce),g=!0)}g=O.join("/")}else g=P}return f?B.h=g:f=a.i.toString()!=="",f?il(B,Wp(a.i)):f=!!a.m,f&&(B.m=a.m),B};function en(a){return new qn(a)}function Oi(a,B,f){a.j=f?Fi(B,!0):B,a.j&&(a.j=a.j.replace(/:$/,""))}function xi(a,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);a.u=B}else a.u=null}function il(a,B,f){B instanceof ki?(a.i=B,Zy(a.i,a.l)):(f||(B=Li(B,Yy)),a.i=new ki(B,a.l))}function be(a,B,f){a.i.set(B,f)}function Ta(a){return be(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function Fi(a,B){return a?B?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Li(a,B,f){return typeof a=="string"?(a=encodeURI(a).replace(B,Wy),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Wy(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var qp=/[#\/\?@]/g,Qy=/[#\?:]/g,$y=/[#\?]/g,Yy=/[#\?@]/g,Xy=/#/g;function ki(a,B){this.h=this.g=null,this.i=a||null,this.j=!!B}function _r(a){a.g||(a.g=new Map,a.h=0,a.i&&zy(a.i,function(B,f){a.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}n=ki.prototype,n.add=function(a,B){_r(this),this.i=null,a=ms(this,a);let f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(B),this.h+=1,this};function jp(a,B){_r(a),B=ms(a,B),a.g.has(B)&&(a.i=null,a.h-=a.g.get(B).length,a.g.delete(B))}function Kp(a,B){return _r(a),B=ms(a,B),a.g.has(B)}n.forEach=function(a,B){_r(this),this.g.forEach(function(f,g){f.forEach(function(P){a.call(B,P,g,this)},this)},this)};function Jp(a,B){_r(a);let f=[];if(typeof B=="string")Kp(a,B)&&(f=f.concat(a.g.get(ms(a,B))));else for(a=Array.from(a.g.values()),B=0;B<a.length;B++)f=f.concat(a[B]);return f}n.set=function(a,B){return _r(this),this.i=null,a=ms(this,a),Kp(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[B]),this.h+=1,this},n.get=function(a,B){return a?(a=Jp(this,a),a.length>0?String(a[0]):B):B};function zp(a,B,f){jp(a,B),f.length>0&&(a.i=null,a.g.set(ms(a,B),y(f)),a.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],B=Array.from(this.g.keys());for(let g=0;g<B.length;g++){var f=B[g];let P=Pi(f);f=Jp(this,f);for(let O=0;O<f.length;O++){let J=P;f[O]!==""&&(J+="="+Pi(f[O])),a.push(J)}}return this.i=a.join("&")};function Wp(a){let B=new ki;return B.i=a.i,a.g&&(B.g=new Map(a.g),B.h=a.h),B}function ms(a,B){return B=String(B),a.j&&(B=B.toLowerCase()),B}function Zy(a,B){B&&!a.j&&(_r(a),a.i=null,a.g.forEach(function(f,g){let P=g.toLowerCase();g!=P&&(jp(this,g),zp(this,P,f))},a)),a.j=B}function ew(a,B){let f=new Ri;if(o.Image){let g=new Image;g.onload=h(jn,f,"TestLoadImage: loaded",!0,B,g),g.onerror=h(jn,f,"TestLoadImage: error",!1,B,g),g.onabort=h(jn,f,"TestLoadImage: abort",!1,B,g),g.ontimeout=h(jn,f,"TestLoadImage: timeout",!1,B,g),o.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=a}else B(!1)}function tw(a,B){let f=new Ri,g=new AbortController,P=setTimeout(()=>{g.abort(),jn(f,"TestPingServer: timeout",!1,B)},1e4);fetch(a,{signal:g.signal}).then(O=>{clearTimeout(P),O.ok?jn(f,"TestPingServer: ok",!0,B):jn(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(P),jn(f,"TestPingServer: error",!1,B)})}function jn(a,B,f,g,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),g(f)}catch{}}function nw(){this.g=new Vy}function Aa(a){this.i=a.Sb||null,this.h=a.ab||!1}d(Aa,Ip),Aa.prototype.g=function(){return new ba(this.i,this.h)};function ba(a,B){at.call(this),this.H=a,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(ba,at),n=ba.prototype,n.open=function(a,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=B,this.readyState=1,Mi(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(B.body=a),(this.H||o).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Vi(this)),this.readyState=0},n.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Mi(this)),this.g&&(this.readyState=3,Mi(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Qp(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function Qp(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}n.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var B=a.value?a.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!a.done}))&&(this.response=this.responseText+=B)}a.done?Vi(this):Mi(this),this.readyState==3&&Qp(this)}},n.Oa=function(a){this.g&&(this.response=this.responseText=a,Vi(this))},n.Na=function(a){this.g&&(this.response=a,Vi(this))},n.ga=function(){this.g&&Vi(this)};function Vi(a){a.readyState=4,a.l=null,a.j=null,a.B=null,Mi(a)}n.setRequestHeader=function(a,B){this.A.append(a,B)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=B.next();return a.join(`\r
`)};function Mi(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ba.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function $p(a){let B="";return hs(a,function(f,g){B+=g,B+=":",B+=f,B+=`\r
`}),B}function ol(a,B,f){e:{for(g in f){var g=!1;break e}g=!0}g||(f=$p(f),typeof a=="string"?f!=null&&Pi(f):be(a,B,f))}function Pe(a){at.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Pe,at);var rw=/^https?$/i,sw=["POST","PUT"];n=Pe.prototype,n.Fa=function(a){this.H=a},n.ea=function(a,B,f,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);B=B?B.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Pp.g(),this.g.onreadystatechange=C(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(a),!0),this.B=!1}catch(O){Yp(this,O);return}if(a=f||"",f=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var P in g)f.set(P,g[P]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let O of g.keys())f.set(O,g.get(O));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(f.keys()).find(O=>O.toLowerCase()=="content-type"),P=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(sw,B,void 0)>=0)||g||P||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[O,J]of f)this.g.setRequestHeader(O,J);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(O){Yp(this,O)}};function Yp(a,B){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=B,a.o=5,Xp(a),va(a)}function Xp(a){a.A||(a.A=!0,ft(a,"complete"),ft(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,ft(this,"complete"),ft(this,"abort"),va(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),va(this,!0)),Pe.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?Zp(this):this.Xa())},n.Xa=function(){Zp(this)};function Zp(a){if(a.h&&typeof i<"u"){if(a.v&&Kn(a)==4)setTimeout(a.Ca.bind(a),0);else if(ft(a,"readystatechange"),Kn(a)==4){a.h=!1;try{let O=a.ca();e:switch(O){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var g;if(g=O===0){let J=String(a.D).match(Hp)[1]||null;!J&&o.self&&o.self.location&&(J=o.self.location.protocol.slice(0,-1)),g=!rw.test(J?J.toLowerCase():"")}f=g}if(f)ft(a,"complete"),ft(a,"success");else{a.o=6;try{var P=Kn(a)>2?a.g.statusText:""}catch{P=""}a.l=P+" ["+a.ca()+"]",Xp(a)}}finally{va(a)}}}}function va(a,B){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);let f=a.g;a.g=null,B||ft(a,"ready");try{f.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function Kn(a){return a.g?a.g.readyState:0}n.ca=function(){try{return Kn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(a){if(this.g){var B=this.g.responseText;return a&&B.indexOf(a)==0&&(B=B.substring(a.length)),ky(B)}};function eg(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function iw(a){let B={};a=(a.g&&Kn(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<a.length;g++){if(w(a[g]))continue;var f=qy(a[g]);let P=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let O=B[P]||[];B[P]=O,O.push(f)}Ju(B,function(g){return g.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ui(a,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||B}function tg(a){this.za=0,this.i=[],this.j=new Ri,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Ui("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Ui("baseRetryDelayMs",5e3,a),this.Za=Ui("retryDelaySeedMs",1e4,a),this.Ta=Ui("forwardChannelMaxRetries",2,a),this.va=Ui("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new kp(a&&a.concurrentRequestLimit),this.Ba=new nw,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=tg.prototype,n.ka=8,n.I=1,n.connect=function(a,B,f,g){dt(0),this.W=a,this.H=B||{},f&&g!==void 0&&(this.H.OSID=f,this.H.OAID=g),this.F=this.X,this.J=lg(this,null,this.W),Ra(this)};function al(a){if(ng(a),a.I==3){var B=a.V++,f=en(a.J);if(be(f,"SID",a.M),be(f,"RID",B),be(f,"TYPE","terminate"),Gi(a,f),B=new Hn(a,a.j,B),B.M=2,B.A=Ta(en(f)),f=!1,o.navigator&&o.navigator.sendBeacon)try{f=o.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&o.Image&&(new Image().src=B.A,f=!0),f||(B.g=Bg(B.j,null),B.g.ea(B.A)),B.F=Date.now(),Ia(B)}ug(a)}function Sa(a){a.g&&(ul(a),a.g.cancel(),a.g=null)}function ng(a){Sa(a),a.v&&(o.clearTimeout(a.v),a.v=null),Pa(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function Ra(a){if(!Vp(a.h)&&!a.m){a.m=!0;var B=a.Ea;_e||_(),me||(_e(),me=!0),A.add(B,a),a.D=0}}function ow(a,B){return Mp(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=B.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=Si(l(a.Ea,a,B),cg(a,a.D)),a.D++,!0)}n.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;let P=new Hn(this,this.j,a),O=this.o;if(this.U&&(O?(O=Ti(O),ds(O,this.U)):O=this.U),this.u!==null||this.R||(P.J=O,O=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var g=this.i[f];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(B+=g,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=sg(this,P,B),f=en(this.J),be(f,"RID",a),be(f,"CVER",22),this.G&&be(f,"X-HTTP-Session-Id",this.G),Gi(this,f),O&&(this.R?B="headers="+Pi($p(O))+"&"+B:this.u&&ol(f,this.u,O)),sl(this.h,P),this.Ra&&be(f,"TYPE","init"),this.S?(be(f,"$req",B),be(f,"SID","null"),P.U=!0,el(P,f,null)):el(P,f,B),this.I=2}}else this.I==3&&(a?rg(this,a):this.i.length==0||Vp(this.h)||rg(this))};function rg(a,B){var f;B?f=B.l:f=a.V++;let g=en(a.J);be(g,"SID",a.M),be(g,"RID",f),be(g,"AID",a.K),Gi(a,g),a.u&&a.o&&ol(g,a.u,a.o),f=new Hn(a,a.j,f,a.D+1),a.u===null&&(f.J=a.o),B&&(a.i=B.G.concat(a.i)),B=sg(a,f,1e3),f.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),sl(a.h,f),el(f,g,B)}function Gi(a,B){a.H&&hs(a.H,function(f,g){be(B,g,f)}),a.l&&hs({},function(f,g){be(B,g,f)})}function sg(a,B,f){f=Math.min(a.i.length,f);let g=a.l?l(a.l.Ka,a.l,a):null;e:{var P=a.i;let ce=-1;for(;;){let Ge=["count="+f];ce==-1?f>0?(ce=P[0].g,Ge.push("ofs="+ce)):ce=0:Ge.push("ofs="+ce);let Ie=!0;for(let Ke=0;Ke<f;Ke++){var O=P[Ke].g;let tn=P[Ke].map;if(O-=ce,O<0)ce=Math.max(0,P[Ke].g-100),Ie=!1;else try{O="req"+O+"_"||"";try{var J=tn instanceof Map?tn:Object.entries(tn);for(let[wr,Jn]of J){let zn=Jn;c(Jn)&&(zn=Qu(Jn)),Ge.push(O+wr+"="+encodeURIComponent(zn))}}catch(wr){throw Ge.push(O+"type="+encodeURIComponent("_badmap")),wr}}catch{g&&g(tn)}}if(Ie){J=Ge.join("&");break e}}J=void 0}return a=a.i.splice(0,f),B.G=a,J}function ig(a){if(!a.g&&!a.v){a.Y=1;var B=a.Da;_e||_(),me||(_e(),me=!0),A.add(B,a),a.A=0}}function cl(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=Si(l(a.Da,a),cg(a,a.A)),a.A++,!0)}n.Da=function(){if(this.v=null,og(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=Si(l(this.Wa,this),a)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,dt(10),Sa(this),og(this))};function ul(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function og(a){a.g=new Hn(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var B=en(a.na);be(B,"RID","rpc"),be(B,"SID",a.M),be(B,"AID",a.K),be(B,"CI",a.F?"0":"1"),!a.F&&a.ia&&be(B,"TO",a.ia),be(B,"TYPE","xmlhttp"),Gi(a,B),a.u&&a.o&&ol(B,a.u,a.o),a.O&&(a.g.H=a.O);var f=a.g;a=a.ba,f.M=1,f.A=Ta(en(B)),f.u=null,f.R=!0,xp(f,a)}n.Va=function(){this.C!=null&&(this.C=null,Sa(this),cl(this),dt(19))};function Pa(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function ag(a,B){var f=null;if(a.g==B){Pa(a),ul(a),a.g=null;var g=2}else if(rl(a.h,B))f=B.G,Up(a.h,B),g=1;else return;if(a.I!=0){if(B.o)if(g==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var P=a.D;g=wa(),ft(g,new Sp(g,f)),Ra(a)}else ig(a);else if(P=B.m,P==3||P==0&&B.X>0||!(g==1&&ow(a,B)||g==2&&cl(a)))switch(f&&f.length>0&&(B=a.h,B.i=B.i.concat(f)),P){case 1:yr(a,5);break;case 4:yr(a,10);break;case 3:yr(a,6);break;default:yr(a,2)}}}function cg(a,B){let f=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(f*=2),f*B}function yr(a,B){if(a.j.info("Error code "+B),B==2){var f=l(a.bb,a),g=a.Ua;let P=!g;g=new qn(g||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Oi(g,"https"),Ta(g),P?ew(g.toString(),f):tw(g.toString(),f)}else dt(2);a.I=0,a.l&&a.l.pa(B),ug(a),ng(a)}n.bb=function(a){a?(this.j.info("Successfully pinged google.com"),dt(2)):(this.j.info("Failed to ping google.com"),dt(1))};function ug(a){if(a.I=0,a.ja=[],a.l){let B=Gp(a.h);(B.length!=0||a.i.length!=0)&&(p(a.ja,B),p(a.ja,a.i),a.h.i.length=0,y(a.i),a.i.length=0),a.l.oa()}}function lg(a,B,f){var g=f instanceof qn?en(f):new qn(f);if(g.g!="")B&&(g.g=B+"."+g.g),xi(g,g.u);else{var P=o.location;g=P.protocol,B=B?B+"."+P.hostname:P.hostname,P=+P.port;let O=new qn(null);g&&Oi(O,g),B&&(O.g=B),P&&xi(O,P),f&&(O.h=f),g=O}return f=a.G,B=a.wa,f&&B&&be(g,f,B),be(g,"VER",a.ka),Gi(a,g),g}function Bg(a,B,f){if(B&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=a.Aa&&!a.ma?new Pe(new Aa({ab:f})):new Pe(a.ma),B.Fa(a.L),B}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function hg(){}n=hg.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Na(){}Na.prototype.g=function(a,B){return new At(a,B)};function At(a,B){at.call(this),this.g=new tg(B),this.l=a,this.h=B&&B.messageUrlParams||null,a=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(a?a["X-WebChannel-Content-Type"]=B.messageContentType:a={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(a?a["X-WebChannel-Client-Profile"]=B.sa:a={"X-WebChannel-Client-Profile":B.sa}),this.g.U=a,(a=B&&B.Qb)&&!w(a)&&(this.g.u=a),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!w(B)&&(this.g.G=B,a=this.h,a!==null&&B in a&&(a=this.h,B in a&&delete a[B])),this.j=new Es(this)}d(At,at),At.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},At.prototype.close=function(){al(this.g)},At.prototype.o=function(a){var B=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.v&&(f={},f.__data__=Qu(a),a=f);B.i.push(new Jy(B.Ya++,a)),B.I==3&&Ra(B)},At.prototype.N=function(){this.g.l=null,delete this.j,al(this.g),delete this.g,At.Z.N.call(this)};function fg(a){$u.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var B=a.__sm__;if(B){e:{for(let f in B){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,B=B!==null&&a in B?B[a]:void 0),this.data=B}else this.data=a}d(fg,$u);function dg(){Yu.call(this),this.status=1}d(dg,Yu);function Es(a){this.g=a}d(Es,hg),Es.prototype.ra=function(){ft(this.g,"a")},Es.prototype.qa=function(a){ft(this.g,new fg(a))},Es.prototype.pa=function(a){ft(this.g,new dg)},Es.prototype.oa=function(){ft(this.g,"b")},Na.prototype.createWebChannel=Na.prototype.g,At.prototype.send=At.prototype.o,At.prototype.open=At.prototype.m,At.prototype.close=At.prototype.close,Ul=Tn.createWebChannelTransport=function(){return new Na},Ml=Tn.getStatEventTarget=function(){return wa()},Vl=Tn.Event=mr,Ha=Tn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Da.NO_ERROR=0,Da.TIMEOUT=8,Da.HTTP_ERROR=6,Ki=Tn.ErrorCode=Da,Rp.COMPLETE="complete",kl=Tn.EventType=Rp,Tp.EventType=bi,bi.OPEN="a",bi.CLOSE="b",bi.ERROR="c",bi.MESSAGE="d",at.prototype.listen=at.prototype.J,Ts=Tn.WebChannel=Tp,TD=Tn.FetchXmlHttpFactory=Aa,Pe.prototype.listenOnce=Pe.prototype.K,Pe.prototype.getLastError=Pe.prototype.Ha,Pe.prototype.getLastErrorCode=Pe.prototype.ya,Pe.prototype.getStatus=Pe.prototype.ca,Pe.prototype.getResponseJson=Pe.prototype.La,Pe.prototype.getResponseText=Pe.prototype.la,Pe.prototype.send=Pe.prototype.ea,Pe.prototype.setWithCredentials=Pe.prototype.Fa,Ll=Tn.XhrIo=Pe}).apply(typeof Ga<"u"?Ga:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.11.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository [object Object]
* @license MIT
*/var k=class Tr{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Tr.CLASS_NL|Tr.DOT_NL;static PERL=Tr.CLASS_NL|Tr.ONE_LINE|Tr.PERL_X|Tr.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2},rt={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Qi=128,Kl=new Int32Array(Qi),Jl=new Int32Array(Qi),qa=65535;for(let n=0;n<Qi;n++)n>=97&&n<=122?Kl[n]=n-32:Kl[n]=n,n>=65&&n<=90?Jl[n]=n+32:Jl[n]=n;var V=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(n){if(n<Qi)return Kl[n];let e=String.fromCodePoint(n).toUpperCase(),t=e.codePointAt(0)>qa?2:1;if(e.length>t)return n;let r=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=r.codePointAt(0)>qa?2:1;return r.length>s||r.codePointAt(0)!==n?n:e.codePointAt(0)}static toLowerCase(n){if(n<Qi)return Jl[n];let e=String.fromCodePoint(n).toLowerCase(),t=e.codePointAt(0)>qa?2:1;if(e.length>t)return n;let r=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=r.codePointAt(0)>qa?2:1;return r.length>s||r.codePointAt(0)!==n?n:e.codePointAt(0)}},m=class{constructor(n,e=!1){this.data=n,this.isStride1=e,this.SIZE=e?2:3}getLo(n){return this.data[n*this.SIZE]}getHi(n){return this.data[n*this.SIZE+1]}getStride(n){return this.isStride1?1:this.data[n*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},AD="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",OC=new Uint8Array(256);for(let n=0;n<64;n++)OC[AD.charCodeAt(n)]=n;var xC=n=>{let e=[],t=0,r=0;for(let s=0;s<n.length;s++){let i=OC[n.charCodeAt(s)];t|=(i&31)<<r,(i&32)===0?(e.push(t),t=0,r=0):r+=5}return e},E=(n,e)=>{let t=xC(n),r=e?t.length/2:t.length/3,s=new Uint32Array(r*3),i=0,o=0;for(let c=0;c<r;c++)i+=t[o++],s[c*3]=i,i+=t[o++],s[c*3+1]=i,s[c*3+2]=e?1:t[o++];return s},bD=n=>{let e=xC(n),t=new Map,r=0;for(let s=0;s<e.length;s+=2){r+=e[s];let i=e[s+1],o=i>>>1^-(i&1);t.set(r,r+o)}return t},ja=class{constructor(n){this.initializer=n,this.cache=new Map}has(n){return Object.hasOwn(this.initializer,n)}get(n){if(this.cache.has(n))return this.cache.get(n);let e=this.has(n)?this.initializer[n]():null;return this.cache.set(n,e),e}},bt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=bD("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new m(E("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new ja({C:()=>new m(E("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new m(E("AfgDgB",!0)),Cf:()=>new m(E("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new m(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new m(E("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new m(E("gg2B--B",!0)),L:()=>new m(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new m(E("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new m(E("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new m(E("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new m(E("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new m(E("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new m(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new m(E("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new m(E("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new m(E("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new m(E("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new m(E("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new m(E("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new m(E("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new m(E("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new m(E("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new m(E("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new m(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new m(E("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new m(E("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new m(E("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new m(E("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new m(E("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new m(E("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new m(E("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new m(E("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new m(E("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new m(E("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new m(E("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new m(E("ohIA",!0)),Zp:()=>new m(E("phIA",!0)),Zs:()=>new m(E("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new m(E("wBJIFbF",!0)),Alphabetic:()=>new m(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new m(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new m(E("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new m(E("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new m(E("7-8DE",!0)),Emoji_Modifier_Base:()=>new m(E("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new m(E("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new m(E("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new m(E("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new m(E("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new m(E("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new m(E("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new m(E("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new m(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new m(E("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new ja({Adlam:()=>new m(E("go6DrCFJFB",!0)),Ahom:()=>new m(E("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new m(E("ggxCmS",!0)),Arabic:()=>new m(E("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new m(E("xpBlBDxBDCks9BE",!0)),Avestan:()=>new m(E("g4iC1BEG",!0)),Balinese:()=>new m(E("g4GsCCxB",!0)),Bamum:()=>new m(E("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new m(E("w26CdDF",!0)),Batak:()=>new m(E("g+GzBJD",!0)),Bengali:()=>new m(E("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new m(E("g17CYDY",!0)),Bhaiksuki:()=>new m(E("ggnCICsBCNLc",!0)),Bopomofo:()=>new m(E("qXB6wLqBxDf",!0)),Brahmi:()=>new m(E("ggkCtCFjBKA",!0)),Braille:()=>new m(E("ggK-H",!0)),Buginese:()=>new m(E("gwGbDB",!0)),Buhid:()=>new m(E("g6FT",!0)),Canadian_Aboriginal:()=>new m(E("ggF-TxRlC7tgCP",!0)),Carian:()=>new m(E("g1gCwB",!0)),Caucasian_Albanian:()=>new m(E("wphCzBMA",!0)),Chakma:()=>new m(E("gokC0BCR",!0)),Cham:()=>new m(E("gwqB2BKNDJDD",!0)),Cherokee:()=>new m(E("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new m(E("w9jCb",!0)),Common:()=>new m(E("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new m(E("ifNxkKzDGG",!0)),Cuneiform:()=>new m(E("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new m(E("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new m(E("w8rCiD",!0)),Cyrillic:()=>new m(E("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new m(E("gghCvC",!0)),Devanagari:()=>new m(E("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new m(E("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new m(E("ggmC7B",!0)),Duployan:()=>new m(E("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new m(E("ggsC1iBL68D",!0)),Elbasan:()=>new m(E("gohCnB",!0)),Elymaic:()=>new m(E("g-jCW",!0)),Ethiopic:()=>new m(E("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new m(E("gqjClBEcJB",!0)),Georgian:()=>new m(E("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new m(E("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new m(E("w5gCa",!0)),Grantha:()=>new m(E("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new m(E("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new m(E("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new m(E("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new m(E("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new m(E("go4C5B",!0)),Han:()=>new m(E("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new m(E("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new m(E("gojCnBJJ",!0)),Hanunoo:()=>new m(E("g5FU",!0)),Hatran:()=>new m(E("gniCSCBGE",!0)),Hebrew:()=>new m(E("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new m(E("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new m(E("giiCVCI",!0)),Inherited:()=>new m(E("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new m(E("g7iCSGH",!0)),Inscriptional_Parthian:()=>new m(E("g6iCVDH",!0)),Javanese:()=>new m(E("gsqBtCDJFB",!0)),Kaithi:()=>new m(E("gkkCiCLA",!0)),Kannada:()=>new m(E("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new m(E("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new m(E("g4nCQCoBEc",!0)),Kayah_Li:()=>new m(E("goqBtBCA",!0)),Kharoshthi:()=>new m(E("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new m(E("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new m(E("g8F9CDJHJnPf",!0)),Khojki:()=>new m(E("gwkCRCuB",!0)),Khudawadi:()=>new m(E("w1kC6BGJ",!0)),Kirat_Rai:()=>new m(E("gq7C5B",!0)),Lao:()=>new m(E("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new m(E("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new m(E("ggH3BEOEC",!0)),Limbu:()=>new m(E("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new m(E("gwhC2JKVLH",!0)),Linear_B:()=>new m(E("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new m(E("wmpBvBx1eA",!0)),Lycian:()=>new m(E("g0gCc",!0)),Lydian:()=>new m(E("gpiCZGA",!0)),Mahajani:()=>new m(E("wqkCmB",!0)),Makasar:()=>new m(E("g3nCY",!0)),Malayalam:()=>new m(E("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new m(E("giCbDA",!0)),Manichaean:()=>new m(E("g2iCmBFL",!0)),Marchen:()=>new m(E("wjnCfDVCN",!0)),Masaram_Gondi:()=>new m(E("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new m(E("gy7C6C",!0)),Meetei_Mayek:()=>new m(E("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new m(E("gg6DkGDP",!0)),Meroitic_Cursive:()=>new m(E("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new m(E("gsiCf",!0)),Miao:()=>new m(E("g47CqCF4BIQ",!0)),Modi:()=>new m(E("gwlCkCMJ",!0)),Mongolian:()=>new m(E("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new m(E("gy6CeCJFB",!0)),Multani:()=>new m(E("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new m(E("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new m(E("gkiCeJI",!0)),Nag_Mundari:()=>new m(E("wm5DpB",!0)),Nandinagari:()=>new m(E("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new m(E("gsGrBFZHKEB",!0)),Newa:()=>new m(E("gglC7CCE",!0)),Nko:()=>new m(E("g+B6BDC",!0)),Nushu:()=>new m(E("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new m(E("go4DsBENDJFB",!0)),Ogham:()=>new m(E("g0Fc",!0)),Ol_Chiki:()=>new m(E("wiHvB",!0)),Ol_Onal:()=>new m(E("wu5DqBFA",!0)),Old_Hungarian:()=>new m(E("gkjCyBOyBIF",!0)),Old_Italic:()=>new m(E("g4gCjBKC",!0)),Old_North_Arabian:()=>new m(E("g0iCf",!0)),Old_Permic:()=>new m(E("w6gCqB",!0)),Old_Persian:()=>new m(E("g9gCjBFN",!0)),Old_Sogdian:()=>new m(E("g4jCnB",!0)),Old_South_Arabian:()=>new m(E("gziCf",!0)),Old_Turkic:()=>new m(E("ggjCoC",!0)),Old_Uyghur:()=>new m(E("w7jCZ",!0)),Oriya:()=>new m(E("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new m(E("wlhCjBFjB",!0)),Osmanya:()=>new m(E("gkhCdDJ",!0)),Pahawh_Hmong:()=>new m(E("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new m(E("gjiCf",!0)),Pau_Cin_Hau:()=>new m(E("g2mC4B",!0)),Phags_Pa:()=>new m(E("giqB3B",!0)),Phoenician:()=>new m(E("goiCbEA",!0)),Psalter_Pahlavi:()=>new m(E("g8iCRIDNG",!0)),Rejang:()=>new m(E("wpqBjBMA",!0)),Runic:()=>new m(E("g1FqCEK",!0)),Samaritan:()=>new m(E("ggCtBDO",!0)),Saurashtra:()=>new m(E("gkqBlCJL",!0)),Sharada:()=>new m(E("gskC-ChsCH",!0)),Shavian:()=>new m(E("wihCvB",!0)),Siddham:()=>new m(E("gslC1BDlB",!0)),Sidetic:()=>new m(E("gqiCZ",!0)),SignWriting:()=>new m(E("gg2DrUQECO",!0)),Sinhala:()=>new m(E("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new m(E("w5jCpB",!0)),Sora_Sompeng:()=>new m(E("wmkCYIJ",!0)),Soyombo:()=>new m(E("wymCyC",!0)),Sundanese:()=>new m(E("g8G-BhIH",!0)),Sunuwar:()=>new m(E("g+mChBPJ",!0)),Syloti_Nagri:()=>new m(E("ggqBsB",!0)),Syriac:()=>new m(E("g4BNC7BDCxIK",!0)),Tagalog:()=>new m(E("g4FVKA",!0)),Tagbanwa:()=>new m(E("g7FMCCCB",!0)),Tai_Le:()=>new m(E("wqGdDE",!0)),Tai_Tham:()=>new m(E("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new m(E("g0qBiCZE",!0)),Tai_Yo:()=>new m(E("g25DeCVJB",!0)),Takri:()=>new m(E("g0lC5BHJ",!0)),Tamil:()=>new m(E("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new m(E("wz6CuCCJ",!0)),Tangut:()=>new m(E("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new m(E("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new m(E("g8BxB",!0)),Thai:()=>new m(E("hwD5BGb",!0)),Tibetan:()=>new m(E("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new m(E("wpL3BIBPA",!0)),Tirhuta:()=>new m(E("gklCnCJJ",!0)),Todhri:()=>new m(E("guhCzB",!0)),Tolong_Siki:()=>new m(E("wtnCrBFJ",!0)),Toto:()=>new m(E("w04De",!0)),Tulu_Tigalari:()=>new m(E("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new m(E("g8gCdCA",!0)),Unknown:()=>new m(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new m(E("gopBrJ",!0)),Vithkuqi:()=>new m(E("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new m(E("g24D5BGA",!0)),Warang_Citi:()=>new m(E("glmCyCNA",!0)),Yezidi:()=>new m(E("g0jCpBCCDB",!0)),Yi:()=>new m(E("ggoBskBE2B",!0)),Zanabazar_Square:()=>new m(E("gwmCnC",!0))});static FOLD_CATEGORIES=new ja({L:()=>new m(E("laA",!0)),LC:()=>new m(E("laA",!0)),Ll:()=>new m(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new m(E("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new m(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new m(E("5cgBgBlgHAB",!1)),Mn:()=>new m(E("5cgBgBlgHAB",!1)),Emoji:()=>new m(E("8mJA",!0)),Extended_Pictographic:()=>new m(E("8mJA",!0)),Lowercase:()=>new m(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new m(E("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new m(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new ja({Common:()=>new m(E("8cgBgB",!1)),Greek:()=>new m(E("1FwUwU",!1)),Inherited:()=>new m(E("5cgBgBlgHAB",!1))})},z=class _t{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===_t.RUNE_ERROR||e>=_t.MIN_HIGH_SURROGATE&&e<=_t.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let r=0,s=e.length;for(;r<s;){let i=r+Math.floor((s-r)/2),o=e.getLo(i),c=e.getHi(i);if(o<=t&&t<=c){let u=e.getStride(i);return(t-o)%u===0}t<o?s=i:r=i+1}return!1}static is(e,t){if(t<=_t.MAX_LATIN1){for(let r=0;r<e.length;r++){if(t>e.getHi(r))continue;let s=e.getLo(r);if(t<s)return!1;let i=e.getStride(r);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&_t.is32(e,t)}static isPrint(e){return e<=_t.MAX_LATIN1?e>=32&&e<_t.MAX_ASCII||e>=161&&e!==173:_t.is(bt.Print,e)}static simpleFold(e){if(bt.CASE_ORBIT.has(e))return bt.CASE_ORBIT.get(e);if(e<=_t.MAX_ASCII){let t=V.toLowerCase(e);return t!==e?t:V.toUpperCase(e)}return e}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=_t.MAX_ASCII&&t<=_t.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let r=_t.simpleFold(e);r!==e;r=_t.simpleFold(r))if(r===t)return!0;return!1}},$i=class extends Error{constructor(n){super(n),this.name="RE2JSException"}},we=class extends $i{constructor(n,e=null){let t=`error parsing regexp: ${n}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=n,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Wi=class extends $i{constructor(n){super(n),this.name="RE2JSCompileException"}},Et=class extends $i{constructor(n){super(n),this.name="RE2JSGroupException"}},FC=class extends $i{constructor(n){super(n),this.name="RE2JSFlagsException"}},Ya=class extends $i{constructor(n){super(n),this.name="RE2JSInternalException"}},Ql=256,LC=new Uint8Array(Ql);for(let n=0;n<Ql;n++)LC[n]=97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57||n===95?1:0;var Gl=null,Hl=null,j=class We{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){return typeof e=="string"||Object.prototype.toString.call(e)==="[object String]"}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static checkPattern(e){if(!We.isString(e))throw new TypeError(`The pattern must be a string, not ${We.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(e){if(!We.isString(e)&&!We.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${We.typeName(e)}`)}static checkFlags(e){let t=rt.MULTILINE|rt.DOTALL|rt.CASE_INSENSITIVE|rt.DISABLE_UNICODE_GROUPS|rt.LONGEST_MATCH|rt.LOOKBEHINDS;if(!Number.isInteger(e)||(e&~t)!==0)throw new FC("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return V.CODES[0]<=e&&e<=V.CODES[9]||V.CODES.a<=e&&e<=V.CODES.z||V.CODES.A<=e&&e<=V.CODES.Z}static unhex(e){return V.CODES[0]<=e&&e<=V.CODES[9]?e-V.CODES[0]:V.CODES.a<=e&&e<=V.CODES.f?e-V.CODES.a+10:V.CODES.A<=e&&e<=V.CODES.F?e-V.CODES.A+10:-1}static escapeRune(e){let t="";if(z.isPrint(e))We.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case V.CODES['"']:t+='\\"';break;case V.CODES["\\"]:t+="\\\\";break;case V.CODES["	"]:t+="\\t";break;case V.CODES[`
`]:t+="\\n";break;case V.CODES["\r"]:t+="\\r";break;case V.CODES["\b"]:t+="\\b";break;case V.CODES["\f"]:t+="\\f";break;default:{let r=e.toString(16);e<256?(t+="\\x",r.length===1&&(t+="0"),t+=r):t+=`\\x{${r}}`;break}}return t}static stringToRunes(e){let t=String(e),r=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);r.push(i),s+=i>z.MAX_BMP?2:1}return new Int32Array(r)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Ql?LC[e]===1:!1}static emptyOpContext(e,t){let r=0;return e<0&&(r|=We.EMPTY_BEGIN_TEXT|We.EMPTY_BEGIN_LINE),e===10&&(r|=We.EMPTY_BEGIN_LINE),t<0&&(r|=We.EMPTY_END_TEXT|We.EMPTY_END_LINE),t===10&&(r|=We.EMPTY_END_LINE),We.isWordRune(e)!==We.isWordRune(t)?r|=We.EMPTY_WORD_BOUNDARY:r|=We.EMPTY_NO_WORD_BOUNDARY,r}static quoteMeta(e){return e.split("").map(t=>We.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>z.MAX_BMP?2:1}static toArray(e){let t=e.length,r=new Array(t);for(let s=0;s<t;s++)r[s]=e[s];return r}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return Gl||(Gl=new TextEncoder),Gl.encode(e);{let t=[],r=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[r++]=i:i<2048?(t[r++]=i>>6|192,t[r++]=i&63|128):(i&64512)===z.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===z.MIN_LOW_SURROGATE?(i=z.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[r++]=i>>18|240,t[r++]=i>>12&63|128,t[r++]=i>>6&63|128,t[r++]=i&63|128):(t[r++]=i>>12|224,t[r++]=i>>6&63|128,t[r++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){Hl||(Hl=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return Hl.decode(t)}else{let t=[],r=0,s=0;for(;r<e.length;){let i=e[r++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[r++];t[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[r++],c=e[r++],u=e[r++],l=((i&7)<<18|(o&63)<<12|(c&63)<<6|u&63)-z.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(z.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(z.MIN_LOW_SURROGATE+(l&1023))}else{let o=e[r++],c=e[r++];t[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|c&63)}}return t.join("")}}},kC=(n=[],e=0)=>{let t=Object.create(null);for(let r=0;r<n.length;r++){let s=n[r],i=e+r;t[s]=i,t[i]=s}return Object.freeze(t)},Sr=class zl{static Encoding=kC(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===zl.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===zl.Encoding.UTF_16}},nC=class extends Sr{constructor(n=null){super(),this.bytes=n}getEncoding(){return Sr.Encoding.UTF_8}asCharSequence(){return j.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},vD=class extends Sr{constructor(n=null){super(),this.charSequence=n}getEncoding(){return Sr.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return j.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},vr=class{static utf16(n){return j.checkInput(n),new vD(n)}static utf8(n){return j.isByteArray(n)?new nC(n):new nC(j.stringToUtf8ByteArray(n))}},pt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},SD=class As extends pt{static RUNE_ERROR_STEP=z.RUNE_ERROR<<3|1;constructor(e,t=0,r=e.length){super(),this.bytes=e,this.start=t,this.end=r}hasString(e,t){let r=e.bytes;if(r.length===0)return!0;let s=this.indexOf(this.bytes,r,this.start+t);return s!==-1&&s<=this.end-r.length}hasAnyString(e,t){return e.automaton8().searchUTF8(this.bytes,this.start+t,this.end)}step(e){if(e+=this.start,e>=this.end)return pt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let r,s,i=128,o=191;if(t>=194&&t<=223)r=2,s=t&31;else if(t>=224&&t<=239)r=3,s=t&15,t===224?i=160:t===237&&(o=159);else if(t>=240&&t<=244)r=4,s=t&7,t===240?i=144:t===244&&(o=143);else return As.RUNE_ERROR_STEP;if(e+r>this.end)return As.RUNE_ERROR_STEP;let c=this.bytes[e+1]&255;if(c<i||c>o)return As.RUNE_ERROR_STEP;if(s=s<<6|c&63,r>2){let u=this.bytes[e+2]&255;if((u&192)!==128)return As.RUNE_ERROR_STEP;if(s=s<<6|u&63,r>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return As.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|r}index(e,t){t+=this.start;let r=this.indexOf(this.bytes,e.prefixUTF8,t);return r<0?r:r-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--],t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let o=this.step(s-this.start);t=s+(o&7)===e?o>>3:z.RUNE_ERROR}}let r=e<this.end?this.step(e-this.start)>>3:-1;return j.emptyOpContext(t,r)}indexOf(e,t,r=0){let s=t.length;if(s===0)return r<=this.end?r:-1;let i=t[0],o=this.end-s,c=typeof e.indexOf=="function",u=r;for(;u<=o;){if(c){if(u=e.indexOf(i,u),u===-1||u>o)return-1}else{for(;u<=o&&e[u]!==i;)u++;if(u>o)return-1}let l=!0;for(let h=1;h<s;h++)if(e[u+h]!==t[h]){l=!1;break}if(l)return u;u++}return-1}prefixLength(e){return e.prefixUTF8.length}},RD=class extends pt{constructor(n,e=0,t=n.length){super(),this.charSequence=n,this.start=e,this.end=t}hasString(n,e){let t=this.charSequence.indexOf(n.str,this.start+e);return t!==-1&&t<=this.end-n.str.length}hasAnyString(n,e){return n.automaton16().searchUTF16(this.charSequence,this.start+e,this.end)}step(n){if(n+=this.start,n>=this.end)return pt.EOF();let e=this.charSequence.charCodeAt(n);if(e<z.MIN_HIGH_SURROGATE||e>z.MAX_HIGH_SURROGATE||n+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(n+1);return t>=z.MIN_LOW_SURROGATE&&t<=z.MAX_LOW_SURROGATE?(e-z.MIN_HIGH_SURROGATE)*1024+(t-z.MIN_LOW_SURROGATE)+z.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(n,e){e+=this.start;let t=this.charSequence.indexOf(n.prefix,e);return t<0||t>this.end-n.prefix.length?-1:t-e}context(n){n+=this.start;let e=n>this.start&&n<=this.end?this.charSequence.charCodeAt(n-1):-1,t=n<this.end?this.charSequence.charCodeAt(n):-1;return j.emptyOpContext(e,t)}prefixLength(n){return n.prefix.length}},Te=class{static fromUTF8(n,e=0,t=n.length){return new SD(n,e,t)}static fromUTF16(n,e=0,t=void 0){return j.checkInput(n),new RD(n,e,t??n.length)}},rC=class VC{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(r=>{let s=r.codePointAt(0);return s===V.CODES["\\"]||s===V.CODES.$?`\\${r}`:r}).join(""):e.indexOf("$")<0?e:e.split("").map(r=>r.codePointAt(0)===V.CODES.$?"$$":r).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let r=this.patternInput.re2();this.patternGroupCount=r.numberOfCapturingGroups(),this.groups=[],this.namedGroups=r.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=r.numberOfInstructions(),this.lookbehindState=null,t instanceof Sr?this.resetMatcherInput(t):j.isByteArray(t)?this.resetMatcherInput(vr.utf8(t)):this.resetMatcherInput(vr.utf16(t))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Sr||(j.isByteArray(e)?e=vr.utf8(e):e=vr.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Et(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Et(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Et(`group '${e}' not found`);e=s}let t=this.start(e),r=this.end(e);return t<0&&r<0?null:this.substring(t,r)}getNamedGroups(){if(!this.hasMatch)throw new Et("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Et(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new Et("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.matcherInputLength,r=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],t,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!r[0])throw new Et("inconsistency in matching group data");this.groups=r[1],this.hasGroups=!0}matches(){return this.genMatch(0,k.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,k.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Et(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Te.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Te.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,k.UNANCHORED)}genMatch(e,t){let r=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState);return r[0]?(this.groups=r[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?j.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){let r="",s=this.start(),i=this.end();return this.appendPos<s&&(r+=this.substring(this.appendPos,s)),this.appendPos=i,r+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),r}appendReplacementInternalJava(e){let t="",r=0,s=e.length,i=0;for(;i<s;){let o=e.codePointAt(i);if(o===V.CODES["\\"]){if(r<i&&(t+=e.substring(r,i)),i++,i>=s)throw new Et("character to be escaped is missing");r=i,i++;continue}if(o===V.CODES.$){if(r<i&&(t+=e.substring(r,i)),i+1>=s)throw new Et("Illegal group reference: group index is missing");let c=e.codePointAt(i+1);if(V.CODES[0]<=c&&c<=V.CODES[9]){let u=c-V.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<V.CODES[0]||d>V.CODES[9]||u*10+d-V.CODES[0]>this.patternGroupCount)break;u=u*10+d-V.CODES[0]}if(u>this.patternGroupCount)throw new Et(`n > number of groups: ${u}`);let h=this.group(u);h!==null&&(t+=h),i=l,r=i}else if(c===V.CODES["{"]){let u=i+2;for(;u<s&&e.codePointAt(u)!==V.CODES["}"];)u++;if(u>=s)throw new Et("named capture group is missing trailing '}'");let l=e.substring(i+2,u),h=this.group(l);h!==null&&(t+=h),i=u+1,r=i}else throw new Et("Illegal group reference");continue}i++}return r<s&&(t+=e.substring(r,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,r=this.patternGroupCount,s="",i=0;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===V.CODES.$)s+="$",i+=2;else if(c===V.CODES["&"])s+=this.group(0),i+=2;else if(c===V.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===V.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let u=1,l=c-48,h=e.charCodeAt(i+2);if(t(h)&&l*10+h-48<=r&&(u=2,l=l*10+h-48),l>=1&&l<=r){let d=this.group(l);d!==null&&(s+=d)}else s+=e.substring(i,i+1+u);i+=1+u}else if(c===V.CODES["<"]&&this.hasNamedGroups){let u=e.indexOf(">",i+2);if(u<0)s+="$<",i+=2;else{let l=e.substring(i+2,u);if(Object.hasOwn(this.namedGroups,l)){let h=this.group(l);h!==null&&(s+=h)}i=u+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,r=!1){let s="";this.reset();let i=typeof e=="function",o=null;if(i){if(this.groupCount()>=VC.MAX_REPLACER_ARGS)throw new Et("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(e,r),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let r="",s=this.start(),i=this.end();this.appendPos<s&&(r+=this.substring(this.appendPos,s)),this.appendPos=i;let o=this.matchArray();return o.push(s,t),this.hasNamedGroups&&o.push(this.namedGroupsObject()),r+=String(e(...o)),r}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let r=this.group(t);e.push(r===null?void 0:r)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},x=class Qe{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return Qe.RUNE<=e&&e<=Qe.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let r of e)t+=j.escapeRune(r);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&k.FOLD_CASE)!==0?z.equalsIgnoreCase(o,e):e===o}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let r=0,s=t>>1;for(;s>1;){let o=s>>1;r+=this.runes[r+o<<1]<=e?o:0,s-=o}r+=this.runes[r<<1]<=e?1:0;let i=r-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&k.FOLD_CASE)!==0?z.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let r=0,s=t>>1;for(;s>1;){let o=s>>1;r+=this.runes[r+o<<1]<=e?o:0,s-=o}r+=this.runes[r<<1]<=e?1:0;let i=r-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case Qe.ALT:return`alt -> ${this.out}, ${this.arg}`;case Qe.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case Qe.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case Qe.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case Qe.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case Qe.FAIL:return"fail";case Qe.NOP:return`nop -> ${this.out}`;case Qe.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case Qe.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case Qe.RUNE:return this.runes===null?"rune <null>":["rune ",Qe.escapeRunes(this.runes),(this.arg&k.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case Qe.RUNE1:return`rune1 ${Qe.escapeRunes(this.runes)} -> ${this.out}`;case Qe.RUNE_ANY:return`any -> ${this.out}`;case Qe.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},sC=class MC{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,MC.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,r=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));r.set(this.denseCaps),this.denseCaps=r}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},PD=class{constructor(n){this.pos=-1,this.pcs=new Int32Array(n.numInst()),this.size=0,this.lbTable=new Int32Array(n.numLb+1)}reset(){this.pos=-1,this.size=0}},UC=class GC{static fromRE2(e){let t=new GC;return t.prog=e.prog,t.re2=e,t.q0=new sC(t.prog.numInst()),t.q1=new sC(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?j.emptyInts():j.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,r,s=null){let i=this.re2.cond;if(i===j.EMPTY_ALL||(r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let o=this.prog.numLb>0,c=t,u=t,l=!1;o&&(s!==null&&s.pos>=0&&s.pos<=t?(u=s.pos,l=!0):u=0);let h=o&&s!==null,d=this.q0,C=this.q1,y=e.step(u),p=y>>3,b=y&7,R=-1,M=0;y!==pt.EOF()&&(y=e.step(u+b),R=y>>3,M=y&7);let K;for(u===0?K=j.emptyOpContext(-1,p):K=e.context(u),o&&(l?this.restoreLookbehinds(s,d,K):this.spawnLookbehinds(d,u,K));;){if(d.mainThreads===0){if((i&j.EMPTY_BEGIN_TEXT)!==0&&u!==0||(r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&u!==0||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&R!==this.re2.prefixRune&&e.canCheckPrefix()){let _e=e.index(this.re2,u);if(_e<0)break;u+=_e,y=e.step(u),p=y>>3,b=y&7,y=e.step(u+b),R=y>>3,M=y&7,K=e.context(u)}}u>=c&&(h&&(this.saveLookbehinds(s,d,u),h=!1),!this.matched&&(u===0||r===k.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=u),this.add(d,this.prog.start,u,this.matchcap,0,K)));let Q=u+b;if(K=e.context(Q),this.step(d,C,u,Q,p,K,r,u===e.endPos()),b===0||this.ncap===0&&this.matched)break;u+=b,p=R,b=M,p!==-1&&(y=e.step(u+b),R=y>>3,M=y&7);let ie=d;d=C,C=ie}return d.clear(),C.clear(),this.matched}matchSet(e,t,r){let s=this.re2.cond;if(s===j.EMPTY_ALL)return[];if((r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,o=t,c=this.q0,u=this.q1,l=e.step(i),h=l>>3,d=l&7,C=-1,y=0;l!==pt.EOF()&&(l=e.step(i+d),C=l>>3,y=l&7);let p=i===0?j.emptyOpContext(-1,h):e.context(i),b=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(c,i,p);!(c.mainThreads===0&&((s&j.EMPTY_BEGIN_TEXT)!==0&&i!==0||(r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&i!==0));){(i===0||r===k.UNANCHORED)&&i>=o&&this.add(c,this.prog.start,i,this.matchcap,0,p);let R=i+d;p=e.context(R);for(let K=0;K<c.size;K++){let Q=c.densePcs[K],ie=this.prog.inst[Q],_e=K*this.ncap,me=!1;switch(ie.op){case x.MATCH:if(r===k.ANCHOR_BOTH&&i!==e.endPos())break;b.add(ie.arg);break;case x.RUNE:me=ie.matchRune(h);break;case x.RUNE1:me=h===ie.runes[0];break;case x.RUNE_ANY:me=!0;break;case x.RUNE_ANY_NOT_NL:me=h!==10;break;default:continue}me&&this.add(u,ie.out,R,c.denseCaps,_e,p)}if(c.clear(),d===0)break;i+=d,h=C,d=y,h!==-1&&(l=e.step(i+d),C=l>>3,y=l&7);let M=c;c=u,u=M}return u.clear(),Array.from(b).sort((R,M)=>R-M)}step(e,t,r,s,i,o,c,u){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],C=h*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[C])continue;let y=this.prog.inst[d],p=!1;switch(y.op){case x.MATCH:if(c===k.ANCHOR_BOTH&&!u)break;if(this.ncap>0&&(!l||!this.matched||this.matchcap[1]<r)){e.denseCaps[C+1]=r;for(let b=0;b<this.ncap;b++)this.matchcap[b]=e.denseCaps[C+b]}l||(e.size=0),this.matched=!0;break;case x.RUNE:p=y.matchRune(i);break;case x.RUNE1:p=i===y.runes[0];break;case x.RUNE_ANY:p=!0;break;case x.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,y.out,s,e.denseCaps,C,o)}e.clear()}spawnLookbehinds(e,t,r){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,r)}restoreLookbehinds(e,t,r){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,r)}saveLookbehinds(e,t,r){let s=0;for(let i=0;i<t.size;i++){let o=t.densePcs[i];this.prog.lbInst[o]===1&&x.isRuneOp(this.prog.inst[o].op)&&(e.pcs[s++]=o)}e.size=s,e.pos=r,e.lbTable.set(this.lbTable)}add(e,t,r,s,i,o){let c=this.addStack,u=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case x.FAIL:t=0;break;case x.ALT:case x.ALT_MATCH:c[u++]=d.arg,c[u++]=0,t=d.out;break;case x.EMPTY_WIDTH:t=(d.arg&~o)===0?d.out:0;break;case x.NOP:t=d.out;break;case x.CAPTURE:d.arg<this.ncap&&(c[u++]=-d.arg-1,c[u++]=s[i+d.arg],s[i+d.arg]=r),t=d.out;break;case x.LB_WRITE:this.lbTable[Math.abs(d.arg)]=r,t=d.out;break;case x.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===r?d.out:0:t=this.lbTable[-d.arg]!==r?d.out:0;break;case x.MATCH:case x.RUNE:case x.RUNE1:case x.RUNE_ANY:case x.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let C=h*this.ncap;C+this.ncap>e.denseCaps.length&&e.growCaps(C+this.ncap);for(let y=0;y<this.ncap;y++)e.denseCaps[C+y]=s[i+y]}t=0;break;default:throw new Ya("unhandled")}}if(u===0)return;u-=2;let l=c[u];l<0?(s[i-l-1]=c[u+1],t=0):t=l}}},ND=(n,e,t)=>{let r=-2128831035;for(let s=0;s<n.length;s++)r^=n[s],r=Math.imul(r,16777619);r^=e,r=Math.imul(r,16777619);for(let s=0;s<t.length;s++)r^=t[s],r=Math.imul(r,16777619);return r},iC=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},oC=(n,e,t,r)=>n.flag===t&&iC(n.nfaStates,e)&&iC(n.matchIDs,r),ql=[],Ji=-1,Ka=class{constructor(n,e,t){this.nfaStates=n,this.flag=e,this.isMatch=(e&$l.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},$l=class $e{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let r=0;r<e.numInst();r++){let s=e.getInst(r).op;if(s===x.LB_WRITE||s===x.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case x.RUNE:case x.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&k.FOLD_CASE)!==0)for(let o=z.simpleFold(i.runes[0]);o!==i.runes[0];o=z.simpleFold(o))t(o,o)}else for(let o=0;o<i.runes.length;o+=2)t(i.runes[o],i.runes[o+1]);break;case x.RUNE_ANY_NOT_NL:t(10,10);break;case x.EMPTY_WIDTH:(i.arg&(j.EMPTY_BEGIN_LINE|j.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(j.EMPTY_WORD_BOUNDARY|j.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let r=new Int32Array(z.MAX_LATIN1+1);for(let s=0;s<=z.MAX_LATIN1;s++)r[s]=this.searchClass(s);this.latin1Class=r}runeClass(e){return e<=z.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,r=0,s=t.length;for(;r<s;){let i=r+s>>1;t[i]<=e?r=i+1:s=i}return r}closure(e,t){let r=new Set,s=Array.from(e),i=0;for(;s.length>0;){let o=s.pop();if(o===0||r.has(o))continue;r.add(o);let c=this.prog.getInst(o);switch(c.op){case x.ALT:case x.ALT_MATCH:s.push(c.out),s.push(c.arg);break;case x.NOP:case x.CAPTURE:s.push(c.out);break;case x.EMPTY_WIDTH:i|=c.arg,(c.arg&~t)===0&&s.push(c.out)}}return{pcs:Array.from(r).sort((o,c)=>o-c),needflags:i}}getState(e,t,r){let s=ND(e,t,r),i=this.stateCache.get(s);if(i instanceof Ka){if(oC(i,e,t,r))return i}else if(i!==void 0){for(let u=0;u<i.length;u++)if(oC(i[u],e,t,r))return i[u]}let o=$e.stateCost(e,r);if(this.memBudget<o)return null;this.memBudget-=o;let c=new Ka(e,t,r);return i===void 0?this.stateCache.set(s,c):i instanceof Ka?this.stateCache.set(s,[i,c]):i.push(c),this.stateCount++,c}static stateCost(e,t){let r=t.length===0?0:$e.ARRAY_OVERHEAD+$e.ELEMENT_SIZE*t.length;return $e.STATE_OVERHEAD+$e.ELEMENT_SIZE*e.length+r}*cachedStates(){for(let e of this.stateCache.values())e instanceof Ka?yield e:yield*e}makeState(e,t,r){let s=this.closure(e,t&$e.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=$e.FLAG_MATCH),i|=s.needflags<<$e.FLAG_NEED_SHIFT,this.getState(s.pcs,i,r)}allocTable(e,t){let r=this.numClasses+1,s=$e.TABLE_OVERHEAD+$e.ELEMENT_SIZE*r;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(r).fill(null);return t===k.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,r,s){let i=s===k.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let K=i[t];if(K!==null)return K}else if(i=this.allocTable(e,s),i===null)return null;let o=e.flag>>>$e.FLAG_NEED_SHIFT,c=e.flag&$e.FLAG_EMPTY_MASK,u=c,l=0;r===10&&(u|=j.EMPTY_END_LINE,l|=j.EMPTY_BEGIN_LINE),r===Ji&&(u|=j.EMPTY_END_LINE|j.EMPTY_END_TEXT);let h=(e.flag&$e.FLAG_LAST_WORD)!==0,d=r!==Ji&&j.isWordRune(r);u|=d===h?j.EMPTY_NO_WORD_BOUNDARY:j.EMPTY_WORD_BOUNDARY;let C=e.nfaStates;(u&~c&o)!==0&&(C=this.closure(C,u).pcs);let y=[],p=!1,b=ql;for(let K=0;K<C.length;K++){let Q=this.prog.getInst(C[K]);Q.op===x.MATCH?(p||(p=!0,b=[]),b.push(Q.arg)):r!==Ji&&x.isRuneOp(Q.op)&&Q.matchRune(r)&&y.push(Q.out)}b.length>1&&b.sort((K,Q)=>K-Q),s===k.UNANCHORED&&r!==Ji&&y.push(this.prog.start);let R=l;p&&(R|=$e.FLAG_MATCH),d&&(R|=$e.FLAG_LAST_WORD);let M=this.makeState(y,R,b);return M===null?null:(i[t]=M,M)}start(e,t){let r=e.context(t),s;if((r&j.EMPTY_BEGIN_TEXT)!==0)s=j.EMPTY_BEGIN_TEXT|j.EMPTY_BEGIN_LINE;else if((r&j.EMPTY_BEGIN_LINE)!==0)s=j.EMPTY_BEGIN_LINE;else{let o=e.step(t),c=o>=0&&j.isWordRune(o>>3);s=(r&j.EMPTY_WORD_BOUNDARY)!==0!==c?$e.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,ql),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,ql),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,r,s,i,o){let c=this.step(e,t,r,s);if(c!==null)return c;if(o.resetPos>=0&&i-o.resetPos<$e.PROGRESS_PER_STATE*this.stateCount)return null;o.resetPos=i;let u=this.resetCache(e);return u===null?null:(c=this.step(u,t,r,s),c)}run(e,t,r,s,i){let o=e.endPos(),c=this.latin1Class,u=r===k.UNANCHORED,l={resetPos:-1},h=t;for(;h<o;){let d=e.step(h),C=d>>3,y=d&7;if(y===0)break;let p=C<=z.MAX_LATIN1?c[C]:this.runeClass(C),b=u&&s.next!==null?s.next[p]:null;if(b===null&&(b=this.stepOrReset(s,p,C,r,h,l),b===null))return null;if(s=b,s.isMatch&&i(s,!1))return!0;if(!u&&s.nfaStates.length===0)return!1;h+=y}return s=this.stepOrReset(s,this.numClasses,Ji,r,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,r){if(this.failed)return null;if((r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,r,s,(i,o)=>r!==k.ANCHOR_BOTH||o)}matchSet(e,t,r){if(this.failed)return null;if((r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,o=(c,u)=>{if(r!==k.ANCHOR_BOTH||u)for(let l=0;l<c.matchIDs.length;l++)i.add(c.matchIDs[l]);return!1};return this.run(e,t,r,s,o)===null?null:Array.from(i).sort((c,u)=>c-u)}},OD=32,xD=500,jl=256,FD=262144,LD=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(jl),this.jobArg=new Uint8Array(jl),this.jobPos=new Int32Array(jl),this.jobLen=0,this.visited=new Uint32Array(0)}reset(n,e,t){this.end=e,this.jobLen=0,this.ncap=t;let r=n.numInst()*(e+1)+OD-1>>>5;this.visited.length<r?this.visited=new Uint32Array(r):this.visited.fill(0,0,r),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(n,e){let t=n*(this.end+1)+e,r=t>>>5,s=1<<(t&31);return(this.visited[r]&s)!==0?!1:(this.visited[r]|=s,!0)}push(n,e,t,r){if(n.prog.getInst(e).op!==x.FAIL&&(r||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let o=new Uint8Array(s);o.set(this.jobArg),this.jobArg=o;let c=new Int32Array(s);c.set(this.jobPos),this.jobPos=c}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=r?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(n,e,t,r,s){let i=n.longest;for(this.push(n,t,r,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],c=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(o,u));){l=!1;let h=n.prog.getInst(o);switch(h.op){case x.FAIL:break;case x.ALT:if(c){c=!1,o=h.arg;continue}else{this.push(n,o,u,!0),o=h.out;continue}case x.ALT_MATCH:{let d=n.prog.getInst(h.out);if(x.isRuneOp(d.op)){this.push(n,h.arg,u,!1),o=h.arg,u=this.end;continue}this.push(n,h.out,this.end,!1),o=h.out;continue}case x.RUNE:{let d=e.step(u);if(d===pt.EOF()||!h.matchRune(d>>3))break;u+=d&7,o=h.out;continue}case x.RUNE1:{let d=e.step(u);if(d===pt.EOF()||d>>3!==h.runes[0])break;u+=d&7,o=h.out;continue}case x.RUNE_ANY_NOT_NL:{let d=e.step(u);if(d===pt.EOF()||d>>3===10)break;u+=d&7,o=h.out;continue}case x.RUNE_ANY:{let d=e.step(u);if(d===pt.EOF())break;u+=d&7,o=h.out;continue}case x.CAPTURE:if(c){this.cap[h.arg]=u;break}else{h.arg<this.ncap&&(this.push(n,o,this.cap[h.arg],!0),this.cap[h.arg]=u),o=h.out;continue}case x.EMPTY_WIDTH:{let d=e.context(u);if((h.arg&~d)!==0)break;o=h.out;continue}case x.NOP:o=h.out;continue;case x.MATCH:{if(s===k.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);let d=this.matchcap[1];if((d===-1||i&&u>0&&u>d)&&this.matchcap.set(this.cap),!i||u===this.end)return!0;break}case x.LB_WRITE:case x.LB_CHECK:throw new Ya("Backtracker cannot evaluate Lookbehind instructions");default:throw new Ya("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},Ja=[],za=class HC{static shouldBacktrack(e){return e.numInst()<=xD}static maxBitStateLen(e){return HC.shouldBacktrack(e)?Math.floor(FD/e.numInst()):0}static execute(e,t,r,s,i){let o=e.cond;if(o===j.EMPTY_ALL||(s===k.ANCHOR_START||s===k.ANCHOR_BOTH)&&r!==0||(o&j.EMPTY_BEGIN_TEXT)!==0&&r!==0)return null;let c=Ja.length>0?Ja.pop():new LD,u=t.endPos();c.reset(e.prog,u,i);let l=!1;if((o&j.EMPTY_BEGIN_TEXT)!==0||s===k.ANCHOR_START||s===k.ANCHOR_BOTH)c.ncap>0&&(c.cap[0]=r),c.tryBacktrack(e,t,e.prog.start,r,s)&&(l=!0);else{let d=-1;for(;r<=u&&d!==0;r+=d){if(e.prefix.length>0){let y=t.index(e,r);if(y<0)break;r+=y}if(c.ncap>0&&(c.cap[0]=r),c.tryBacktrack(e,t,e.prog.start,r,s)){l=!0;break}let C=t.step(r);d=C===pt.EOF()?0:C&7}}if(!l)return Ja.push(c),null;let h=i===0?[]:j.toArray(c.matchcap.subarray(0,i));return Ja.push(c),h}},aC=class{constructor(n){this.sparse=new Uint32Array(n),this.dense=new Uint32Array(n),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(n){return n<this.sparse.length&&this.sparse[n]<this.size&&this.dense[this.sparse[n]]===n}insert(n){this.contains(n)||this.insertNew(n)}insertNew(n){n>=this.sparse.length||(this.sparse[n]=this.size,this.dense[this.size]=n,this.size++)}},kD=(n,e,t,r)=>{let s=n.length,i=e.length,o=0,c=0,u=[],l=[],h=!0,d=-1,C=y=>{let p=y?n:e,b=y?o:c,R=y?t:r;return d>0&&p[b]<=u[d]?!1:(u.push(p[b],p[b+1]),y?o+=2:c+=2,d+=2,l.push(R),!0)};for(;o<s||c<i;)if(c>=i?h=C(!0):o>=s||e[c]<n[o]?h=C(!1):h=C(!0),!h)return null;return{merged:u,next:l}},VD=class{constructor(n){this.start=n.start,this.numCap=n.numCap,this.inst=new Array(n.inst.length);for(let e=0;e<n.inst.length;e++){let t=n.inst[e],r=new x(t.op);r.out=t.out,r.arg=t.arg,r.runes=t.runes?new Int32Array(t.runes):new Int32Array(0),r.next=null,this.inst[e]=r}}},MD=n=>{let e=new VD(n);for(let t=0;t<e.inst.length;t++){let r=e.inst[t];if(r.op!==x.ALT&&r.op!==x.ALT_MATCH)continue;let s="out",i="arg",o=e.inst[r[i]];if(o.op!==x.ALT&&o.op!==x.ALT_MATCH&&(s="arg",i="out",o=e.inst[r[i]],o.op!==x.ALT&&o.op!==x.ALT_MATCH))continue;let c=e.inst[r[s]];if(c.op===x.ALT||c.op===x.ALT_MATCH)continue;let u="out",l="arg",h=!1;o.out===t?h=!0:o.arg===t&&(h=!0,u="arg",l="out"),h&&(o[u]=r[s]),r[s]===o[u]&&(r[i]=o[l])}return e},UD=n=>{if(n.inst.length>=1e3)return null;let e=new aC(n.inst.length),t=new aC(n.inst.length),r=new Array(n.inst.length),s=new Array(n.inst.length).fill(!1),i=o=>{let c=!0,u=n.inst[o];if(t.contains(o))return!0;switch(t.insert(o),u.op){case x.ALT:case x.ALT_MATCH:{c=i(u.out)&&i(u.arg);let l=s[u.out],h=s[u.arg];if(l&&h)return!1;if(h){let p=u.out;u.out=u.arg,u.arg=p;let b=l;l=h,h=b}l&&(s[o]=!0,u.op=x.ALT_MATCH);let d=r[u.out]||[],C=r[u.arg]||[],y=kD(d,C,u.out,u.arg);if(!y)return!1;r[o]=new Int32Array(y.merged),u.next=new Uint32Array(y.next);break}case x.CAPTURE:case x.EMPTY_WIDTH:case x.NOP:c=i(u.out),s[o]=s[u.out],r[o]=r[u.out]?new Int32Array(r[u.out]):new Int32Array(0),u.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(u.out);break;case x.MATCH:case x.FAIL:s[o]=u.op===x.MATCH;break;case x.RUNE:{if(s[o]=!1,u.next&&u.next.length>0)break;if(e.insert(u.out),!u.runes||u.runes.length===0){r[o]=new Int32Array(0),u.next=new Uint32Array([u.out]);break}let l=[];if(u.runes.length===1&&(u.arg&k.FOLD_CASE)!==0){let h=u.runes[0];l.push(h,h);for(let d=z.simpleFold(h);d!==h;d=z.simpleFold(d))l.push(d,d);l.sort((d,C)=>d-C)}else for(let h=0;h<u.runes.length;h++)l.push(u.runes[h]);r[o]=new Int32Array(l),u.next=new Uint32Array(Math.floor(l.length/2)+1).fill(u.out),u.op=x.RUNE;break}case x.RUNE1:{if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out);let l=[];if((u.arg&k.FOLD_CASE)!==0){let h=u.runes[0];l.push(h,h);for(let d=z.simpleFold(h);d!==h;d=z.simpleFold(d))l.push(d,d);l.sort((d,C)=>d-C)}else l.push(u.runes[0],u.runes[0]);r[o]=new Int32Array(l),u.next=new Uint32Array(Math.floor(l.length/2)+1).fill(u.out),u.op=x.RUNE;break}case x.RUNE_ANY:if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),r[o]=new Int32Array([0,z.MAX_RUNE]),u.next=new Uint32Array([u.out]);break;case x.RUNE_ANY_NOT_NL:if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),r[o]=new Int32Array([0,9,11,z.MAX_RUNE]),u.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(u.out)}return c};for(e.clear(),e.insert(n.start);!e.empty();)if(t.clear(),!i(e.next()))return null;for(let o=0;o<n.inst.length;o++)r[o]&&(n.inst[o].runes=r[o]);return n},GD=(n,e)=>{for(let t=0;t<e.inst.length;t++){let r=e.inst[t];switch(r.op){case x.ALT:case x.ALT_MATCH:case x.RUNE:break;case x.CAPTURE:case x.EMPTY_WIDTH:case x.NOP:case x.MATCH:case x.FAIL:n.inst[t].next=null;break;case x.RUNE1:case x.RUNE_ANY:case x.RUNE_ANY_NOT_NL:n.inst[t].next=null,n.inst[t].op=r.op,n.inst[t].runes=r.runes?new Int32Array(r.runes):new Int32Array(0)}}},cC=class qC{static compile(e){if(e.start===0||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==x.EMPTY_WIDTH||(t.arg&j.EMPTY_BEGIN_TEXT)===0)return null;let r=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===x.ALT||e.inst[i].op===x.ALT_MATCH){r=!0;break}for(let i=0;i<e.inst.length;i++){let o=e.inst[i],c=e.inst[o.out].op;switch(o.op){case x.ALT:case x.ALT_MATCH:if(c===x.MATCH||e.inst[o.arg].op===x.MATCH)return null;break;case x.EMPTY_WIDTH:if(c===x.MATCH){if((o.arg&j.EMPTY_END_TEXT)===j.EMPTY_END_TEXT)continue;return null}break;default:if(c===x.MATCH&&r)return null}}let s=MD(e);return s=UD(s),s!==null&&GD(s,e),s}static next(e,t){let r=e.matchRunePos(t);return r>=0?e.next[r]:e.op===x.ALT_MATCH?e.out:0}static execute(e,t,r,s,i){let o=e.onepass;if(!o)return null;let c=new Int32Array(i).fill(-1),u=!1,l=t.step(r),h=l>>3,d=l&7,C=pt.EOF(),y=-1,p=0;l!==pt.EOF()&&(C=t.step(r+d),C!==pt.EOF()&&(y=C>>3,p=C&7));let b=r===0?j.emptyOpContext(-1,h):t.context(r),R=o.start,M;for(;;){switch(M=o.inst[R],R=M.out,M.op){case x.MATCH:return s===k.ANCHOR_BOTH&&r!==t.endPos()?null:(u=!0,c.length>0&&(c[0]=0,c[1]=r),i===0?[]:j.toArray(c));case x.RUNE:if(!M.matchRune(h))return null;break;case x.RUNE1:if(h!==M.runes[0])return null;break;case x.RUNE_ANY:break;case x.RUNE_ANY_NOT_NL:if(h===10)return null;break;case x.ALT:case x.ALT_MATCH:R=qC.next(M,h);continue;case x.FAIL:return null;case x.NOP:continue;case x.EMPTY_WIDTH:if((M.arg&~b)!==0)return null;continue;case x.CAPTURE:M.arg<c.length&&(c[M.arg]=r);continue;default:throw new Ya("bad inst")}if(d===0)break;b=j.emptyOpContext(h,y),r+=d,h=y,d=p,h!==-1&&(C=t.step(r+d),C!==pt.EOF()?(y=C>>3,p=C&7):(y=-1,p=0))}return u?i===0?[]:j.toArray(c):null}},I=class re{static Op=kC(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=re.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===V.CODES["-"]?"\\":""}static fromRegexp(e){let t=new re(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=re.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=re.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case re.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case re.Op.EMPTY_MATCH:e+="(?:)";break;case re.Op.STAR:case re.Op.PLUS:case re.Op.QUEST:case re.Op.REPEAT:{let t=this.subs[0];switch(t.op>re.Op.CAPTURE||t.op===re.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case re.Op.STAR:e+="*";break;case re.Op.PLUS:e+="+";break;case re.Op.QUEST:e+="?";break;case re.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&k.NON_GREEDY)!==0&&(e+="?");break}case re.Op.CONCAT:for(let t of this.subs)t.op===re.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case re.Op.ALTERNATE:{let t="";for(let r of this.subs)e+=t,t="|",e+=r.appendTo();break}case re.Op.LITERAL:(this.flags&k.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=j.escapeRune(t);(this.flags&k.FOLD_CASE)!==0&&(e+=")");break;case re.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case re.Op.ANY_CHAR:e+="(?s:.)";break;case re.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case re.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case re.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==re.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case re.Op.BEGIN_TEXT:e+="\\A";break;case re.Op.END_TEXT:(this.flags&k.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case re.Op.BEGIN_LINE:e+="^";break;case re.Op.END_LINE:e+="$";break;case re.Op.WORD_BOUNDARY:e+="\\b";break;case re.Op.NO_WORD_BOUNDARY:e+="\\B";break;case re.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===z.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let r=this.runes[t]+1,s=this.runes[t+1]-1;e+=re.quoteIfHyphen(r),e+=j.escapeRune(r),r!==s&&(e+="-",e+=re.quoteIfHyphen(s),e+=j.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let r=this.runes[t],s=this.runes[t+1];e+=re.quoteIfHyphen(r),e+=j.escapeRune(r),r!==s&&(e+="-",e+=re.quoteIfHyphen(s),e+=j.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0;if(this.op===re.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let t of this.subs){let r=t.maxCap();e<r&&(e=r)}return e}equals(e){if(!(e!==null&&e instanceof re)||this.op!==e.op)return!1;switch(this.op){case re.Op.END_TEXT:if((this.flags&k.WAS_DOLLAR)!==(e.flags&k.WAS_DOLLAR))return!1;break;case re.Op.LITERAL:case re.Op.CHAR_CLASS:if((this.flags&k.FOLD_CASE)!==(e.flags&k.FOLD_CASE))return!1;if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let t=0;t<this.runes.length;t++)if(this.runes[t]!==e.runes[t])return!1;break;case re.Op.ALTERNATE:case re.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let t=0;t<this.subs.length;++t)if(!this.subs[t].equals(e.subs[t]))return!1;break;case re.Op.STAR:case re.Op.PLUS:case re.Op.QUEST:if((this.flags&k.NON_GREEDY)!==(e.flags&k.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case re.Op.REPEAT:if((this.flags&k.NON_GREEDY)!==(e.flags&k.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case re.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case re.Op.PLB:case re.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1}return!0}},Yl=class{static walk(n,e){let t=[],r=n,s;for(;;){if(r.subs.length===0)s=e.leaf(r);else{let i=e.enter(r);if(i.result===void 0){t.push({re:r,state:i,i:0}),r=r.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){r=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},uC=class{constructor(n,e){let t=new Map,r=[0],s=[0],i=[0],o=[0];for(let p of n){let b=0;for(let R=0;R<p.length;R++){let M=b*e+p[R],K=t.get(M);K===void 0&&(K=r.length,t.set(M,K),r.push(b),s.push(p[R]),i.push(i[b]+1),o.push(0)),b=K}o[b]=1}let c=r.length,u=new Int32Array(c-1);for(let p=1;p<c;p++)u[p-1]=p;u.sort((p,b)=>r[p]-r[b]||s[p]-s[b]);let l=new Int32Array(c+1);for(let p=1;p<c;p++)l[r[p]+1]++;for(let p=0;p<c;p++)l[p+1]+=l[p];let h=new Int32Array(c-1);for(let p=0;p<u.length;p++)h[p]=s[u[p]];this.childStart=l,this.childUnit=h,this.childNode=u;let d=new Int32Array(c);for(let p=0;p<c;p++)d[p]=p;d.sort((p,b)=>i[p]-i[b]);let C=new Int32Array(c),y=Uint8Array.from(o);for(let p=1;p<c;p++){let b=d[p],R=r[b];if(R!==0){let M=C[R],K=this.next(M,s[b]);for(;K<0&&M!==0;)M=C[M],K=this.next(M,s[b]);C[b]=K>=0?K:0}y[b]|=y[C[b]]}this.fail=C,this.match=y}next(n,e){let t=this.childStart[n],r=this.childStart[n+1],s=this.childUnit;for(;t<r;){let i=t+r>>1,o=s[i];if(o===e)return this.childNode[i];o<e?t=i+1:r=i}return-1}advance(n,e){for(;;){let t=this.next(n,e);if(t>=0)return t;if(n===0)return 0;n=this.fail[n]}}searchUTF16(n,e,t){let r=0;for(let s=e;s<t;s++)if(r=this.advance(r,n.charCodeAt(s)),this.match[r]===1)return!0;return!1}searchUTF8(n,e,t){let r=0;for(let s=e;s<t;s++)if(r=this.advance(r,n[s]),this.match[r]===1)return!0;return!1}},ue=class bs{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===bs.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let r=new Array(t.str.length);for(let s=0;s<t.str.length;s++)r[s]=t.str.charCodeAt(s);return r});this.ac16=new uC(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new uC(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t){switch(this.type){case bs.Type.NONE:return!0;case bs.Type.EXACT:return e.hasString(this,t);case bs.Type.AND:for(let r=0;r<this.subs.length;r++)if(!this.subs[r].eval(e,t))return!1;return!0;case bs.Type.OR:if(this.allExact)return e.hasAnyString(this,t);for(let r=0;r<this.subs.length;r++)if(this.subs[r].eval(e,t))return!0;return!1;default:return!0}}},HD=class vs{static build(e){return e?Yl.walk(e,vs.WALKER):new ue(ue.Type.NONE)}static WALKER={leaf:e=>vs.leaf(e),enter:e=>vs.enter(e),child:(e,t,r)=>vs.child(e,t,r),leave:(e,t)=>vs.leave(e,t)};static leaf(e){if(e.op!==I.Op.LITERAL)return new ue(ue.Type.NONE);if(e.runes.length===0||(e.flags&k.FOLD_CASE)!==0)return new ue(ue.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(z.isUnsearchable(e.runes[s]))return new ue(ue.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let r=new ue(ue.Type.EXACT);return r.str=t,r.bytes=j.stringToUtf8ByteArray(r.str),r}static enter(e){switch(e.op){case I.Op.CAPTURE:case I.Op.PLUS:return{sub:null};case I.Op.REPEAT:return e.min>=1?{sub:null}:{result:new ue(ue.Type.NONE)};case I.Op.CONCAT:return{pf:new ue(ue.Type.AND),subs:[]};case I.Op.ALTERNATE:return{pf:new ue(ue.Type.OR),subs:[]};default:return{result:new ue(ue.Type.NONE)}}}static child(e,t,r){if(t.subs===void 0){t.sub=r;return}if(t.pf.type===ue.Type.AND){if(r.type===ue.Type.NONE)return;if(r.type===ue.Type.AND){for(let s=0;s<r.subs.length;s++)t.subs.push(r.subs[s]);return}t.subs.push(r);return}if(r.type===ue.Type.NONE){t.result=new ue(ue.Type.NONE);return}if(r.type===ue.Type.OR){for(let s=0;s<r.subs.length;s++)t.subs.push(r.subs[s]);return}t.subs.push(r)}static leave(e,t){if(t.subs===void 0)return t.sub;let r=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===ue.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(r.type===ue.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>ue.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new ue(ue.Type.NONE):l.length===1?l[0]:(r.subs=l,r.cost=h,r)}if(i.length===0)return new ue(ue.Type.NONE);if(i.length===1)return i[0];r.subs=i;let o=!0,c=0,u=0;for(let l of i)l.type!==ue.Type.EXACT?o=!1:u+=l.bytes.length,c+=l.cost;return o?u>ue.MAX_AC_UNITS?new ue(ue.Type.NONE):(r.allExact=!0,r.cost=1,r):c>ue.MAX_SCANS?new ue(ue.Type.NONE):(r.cost=c,r)}},Ft=class{constructor(n=0,e=0){this.head=n,this.tail=e}},qD=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(n){return this.inst[n]}numInst(){return this.inst.length}addInst(n){this.inst.push(new x(n))}markLookbehindInsts(){let n=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||n[t]===1)continue;n[t]=1;let r=this.inst[t];switch(r.op){case x.ALT:case x.ALT_MATCH:e.push(r.out,r.arg);break;case x.MATCH:case x.FAIL:break;default:e.push(r.out)}}this.lbInst=n}skipNop(n){let e=this.inst[n];for(;e.op===x.NOP||e.op===x.CAPTURE;)e=this.inst[n],n=e.out;return e}prefix(){let n="",e=this.skipNop(this.start);if(!x.isRuneOp(e.op)||e.runes.length!==1)return[e.op===x.MATCH,n];for(;x.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&k.FOLD_CASE)===0&&!z.isUnsearchable(e.runes[0]);)n+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===x.MATCH,n]}startCond(){let n=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case x.EMPTY_WIDTH:n|=t.arg;break;case x.FAIL:return-1;case x.CAPTURE:case x.NOP:break;default:break e}e=t.out}return n}patch(n,e){let t=n.head;for(;t!==0;){let r=this.inst[t>>1];(t&1)===0?(t=r.out,r.out=e):(t=r.arg,r.arg=e)}}append(n,e){if(n.head===0)return e;if(e.head===0)return n;let t=this.inst[n.tail>>1];return(n.tail&1)===0?t.out=e.head:t.arg=e.head,new Ft(n.head,e.tail)}toString(){let n="";for(let e=0;e<this.inst.length;e++){let t=n.length;n+=e,e===this.start&&(n+="*"),n+="        ".substring(n.length-t),n+=this.inst[e],n+=`
`}return n}},jD=new Int32Array([0,V.CODES[`
`]-1,V.CODES[`
`]+1,z.MAX_RUNE]),lC=new Int32Array([0,z.MAX_RUNE]),Wa=class{constructor(n=0,e=new Ft,t=!1){this.i=n,this.out=e,this.nullable=t}},jC=class Wl{static compileRegexp(e){let t=new Wl,r=t.compile(e);return t.prog.patch(r.out,t.newInst(x.MATCH).i),t.prog.start=r.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new Wl;if(e.length===0)return t.prog.start=t.newInst(x.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let r=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let o=t.compile(e[i]),c=t.newInst(x.MATCH);t.prog.getInst(c.i).arg=i,t.prog.patch(o.out,c.i),r.push(o.i)}let s=r[0];for(let i=1;i<r.length;i++){let o=t.newInst(x.ALT),c=t.prog.getInst(o.i);c.out=s,c.arg=r[i],s=o.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new qD,this.newInst(x.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,r)=>this.child(e,t,r),leave:(e,t)=>this.leave(e,t)}}newInst(e){return this.prog.addInst(e),new Wa(this.prog.numInst()-1,new Ft,!0)}nop(){let e=this.newInst(x.NOP);return e.out=new Ft(e.i<<1,e.i<<1),e}fail(){return new Wa}cap(e){let t=this.newInst(x.CAPTURE);return t.out=new Ft(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Wa(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let r=this.newInst(x.ALT),s=this.prog.getInst(r.i);return s.out=e.i,s.arg=t.i,r.out=this.prog.append(e.out,t.out),r.nullable=e.nullable||t.nullable,r}loop(e,t){let r=this.newInst(x.ALT),s=this.prog.getInst(r.i);return t?(s.arg=e.i,r.out=new Ft(r.i<<1,r.i<<1)):(s.out=e.i,r.out=new Ft(r.i<<1|1,r.i<<1|1)),this.prog.patch(e.out,r.i),r}quest(e,t){if(e.i===0)return this.nop();let r=this.newInst(x.ALT),s=this.prog.getInst(r.i);return t?(s.arg=e.i,r.out=new Ft(r.i<<1,r.i<<1)):(s.out=e.i,r.out=new Ft(r.i<<1|1,r.i<<1|1)),r.out=this.prog.append(r.out,e.out),r}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Wa(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(x.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new Ft(t.i<<1,t.i<<1),t}rune(e,t){let r=this.newInst(x.RUNE);r.nullable=!1;let s=this.prog.getInst(r.i);return s.runes=e,t&=k.FOLD_CASE,(e.length!==1||z.simpleFold(e[0])===e[0])&&(t&=~k.FOLD_CASE),s.arg=t,r.out=new Ft(r.i<<1,r.i<<1),(t&k.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=x.RUNE1:e.length===2&&e[0]===0&&e[1]===z.MAX_RUNE?s.op=x.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===V.CODES[`
`]-1&&e[2]===V.CODES[`
`]+1&&e[3]===z.MAX_RUNE&&(s.op=x.RUNE_ANY_NOT_NL),r}lookBehind(e,t){let r=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(x.LB_WRITE);this.prog.getInst(s.i).arg=r;let i=this.rune(lC,0),o=this.star(i,!0),c=this.cat(o,e);this.prog.patch(c.out,s.i);let u=this.newInst(x.LB_CHECK);return this.prog.getInst(u.i).arg=r,this.prog.lbStarts.push(c.i),Math.abs(r)>this.prog.numLb&&(this.prog.numLb=Math.abs(r)),u.out=new Ft(u.i<<1,u.i<<1),u}compile(e){return Yl.walk(e,this.walker)}leaf(e){switch(e.op){case I.Op.NO_MATCH:return this.fail();case I.Op.EMPTY_MATCH:return this.nop();case I.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let r of e.runes){let s=this.runeCache.get(r);s===void 0&&(s=new Int32Array([r]),this.runeCache.set(r,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case I.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case I.Op.ANY_CHAR_NOT_NL:return this.rune(jD,0);case I.Op.ANY_CHAR:return this.rune(lC,0);case I.Op.BEGIN_LINE:return this.empty(j.EMPTY_BEGIN_LINE);case I.Op.END_LINE:return this.empty(j.EMPTY_END_LINE);case I.Op.BEGIN_TEXT:return this.empty(j.EMPTY_BEGIN_TEXT);case I.Op.END_TEXT:return this.empty(j.EMPTY_END_TEXT);case I.Op.WORD_BOUNDARY:return this.empty(j.EMPTY_WORD_BOUNDARY);case I.Op.NO_WORD_BOUNDARY:return this.empty(j.EMPTY_NO_WORD_BOUNDARY);case I.Op.CONCAT:case I.Op.ALTERNATE:return this.nop();default:throw new Wi("regexp: unhandled case in compile")}}enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{sub:null};case I.Op.CAPTURE:return{bra:this.cap(e.cap<<1),sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{f:null};default:throw new Wi("regexp: unhandled case in compile")}}child(e,t,r){e.op===I.Op.CONCAT?t.f=t.f===null?r:this.cat(t.f,r):e.op===I.Op.ALTERNATE?t.f=t.f===null?r:this.alt(t.f,r):t.sub=r}leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:return this.lookBehind(t.sub,e.lb);case I.Op.CAPTURE:{let r=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),r)}case I.Op.STAR:return this.star(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.PLUS:return this.plus(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.QUEST:return this.quest(t.sub,(e.flags&k.NON_GREEDY)!==0);case I.Op.CONCAT:case I.Op.ALTERNATE:return t.f;default:throw new Wi("regexp: unhandled case in compile")}}},KC=class ct{static simplify(e){return e===null?null:Yl.walk(e,ct.WALKER)}static WALKER={leaf:e=>ct.leaf(e),enter:e=>ct.enter(e),child:(e,t,r,s)=>ct.child(e,t,r,s),leave:(e,t)=>ct.leave(e,t)};static leaf(e){if(e.op===I.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new I(I.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===z.MAX_RUNE)return new I(I.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===V.CODES[`
`]-1&&e.runes[2]===V.CODES[`
`]+1&&e.runes[3]===z.MAX_RUNE)return new I(I.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{subs:[],changed:!1};case I.Op.REPEAT:return e.min===0&&e.max===0?{result:new I(I.Op.EMPTY_MATCH)}:{sub:null};default:return{result:e}}}static child(e,t,r,s){if(t.subs===void 0){t.sub=r;return}if(r!==e.subs[s]&&(t.changed=!0),e.op===I.Op.CONCAT){if(r.op===I.Op.NO_MATCH){t.result=new I(I.Op.NO_MATCH);return}if(r.op===I.Op.EMPTY_MATCH){t.changed=!0;return}if(r.op===I.Op.CONCAT){t.changed=!0;for(let i=0;i<r.subs.length;i++)t.subs.push(r.subs[i]);return}}else{if(r.op===I.Op.NO_MATCH){t.changed=!0;return}if(r.op===I.Op.ALTERNATE){t.changed=!0;for(let i=0;i<r.subs.length;i++)t.subs.push(r.subs[i]);return}}t.subs.push(r)}static leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:{let r=t.sub;if(r!==e.subs[0]){let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[r],s}return e}case I.Op.CONCAT:case I.Op.ALTERNATE:if(t.changed){let r=t.subs;if(r.length===0)return new I(e.op===I.Op.CONCAT?I.Op.EMPTY_MATCH:I.Op.NO_MATCH);if(r.length===1)return r[0];let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=r,s}return e;case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return ct.simplify1(e.op,e.flags,t.sub,e);case I.Op.REPEAT:return ct.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return ct.simplify1(I.Op.STAR,e.flags,t,null);if(e.min===1)return ct.simplify1(I.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(ct.simplify1(I.Op.PLUS,e.flags,t,null)),ct.concat(s)}if(e.min===1&&e.max===1)return t;let r=null;if(e.min>0){r=[];for(let s=0;s<e.min;s++)r.push(t)}if(e.max>e.min){let s=ct.simplify1(I.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=ct.simplify1(I.Op.QUEST,e.flags,ct.concat([t,s]),null);if(r===null)return s;r.push(s)}return r!==null?ct.concat(r):new I(I.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===I.Op.NO_MATCH)return new I(I.Op.NO_MATCH);if(i.op!==I.Op.EMPTY_MATCH){if(i.op===I.Op.CONCAT){for(let o=0;o<i.subs.length;o++)t.push(i.subs[o]);continue}t.push(i)}}if(t.length===0)return new I(I.Op.EMPTY_MATCH);if(t.length===1)return t[0];let r=new I(I.Op.CONCAT);return r.subs=t,r}static simplify1(e,t,r,s){if(r.op===I.Op.EMPTY_MATCH)return r;if(r.op===I.Op.NO_MATCH)return e===I.Op.PLUS?r:new I(I.Op.EMPTY_MATCH);if(e===r.op&&(t&k.NON_GREEDY)===(r.flags&k.NON_GREEDY))return r;if(s!==null&&s.op===e&&(s.flags&k.NON_GREEDY)===(t&k.NON_GREEDY)&&r===s.subs[0])return s;let i=new I(e);return i.flags=t,i.subs=[r],i}},pe=class{constructor(n,e){this.sign=n,this.cls=e}},BC=[48,57],hC=[9,10,12,13,32,32],fC=[48,57,65,90,95,95,97,122],dC=new Map([["\\d",new pe(1,BC)],["\\D",new pe(-1,BC)],["\\s",new pe(1,hC)],["\\S",new pe(-1,hC)],["\\w",new pe(1,fC)],["\\W",new pe(-1,fC)]]),pC=[48,57,65,90,97,122],gC=[65,90,97,122],CC=[0,127],mC=[9,9,32,32],EC=[0,31,127,127],_C=[48,57],yC=[33,126],wC=[97,122],DC=[32,126],IC=[33,47,58,64,91,96,123,126],TC=[9,13,32,32],AC=[65,90],bC=[48,57,65,90,95,95,97,122],vC=[48,57,65,70,97,102],SC=new Map([["[:alnum:]",new pe(1,pC)],["[:^alnum:]",new pe(-1,pC)],["[:alpha:]",new pe(1,gC)],["[:^alpha:]",new pe(-1,gC)],["[:ascii:]",new pe(1,CC)],["[:^ascii:]",new pe(-1,CC)],["[:blank:]",new pe(1,mC)],["[:^blank:]",new pe(-1,mC)],["[:cntrl:]",new pe(1,EC)],["[:^cntrl:]",new pe(-1,EC)],["[:digit:]",new pe(1,_C)],["[:^digit:]",new pe(-1,_C)],["[:graph:]",new pe(1,yC)],["[:^graph:]",new pe(-1,yC)],["[:lower:]",new pe(1,wC)],["[:^lower:]",new pe(-1,wC)],["[:print:]",new pe(1,DC)],["[:^print:]",new pe(-1,DC)],["[:punct:]",new pe(1,IC)],["[:^punct:]",new pe(-1,IC)],["[:space:]",new pe(1,TC)],["[:^space:]",new pe(-1,TC)],["[:upper:]",new pe(1,AC)],["[:^upper:]",new pe(-1,AC)],["[:word:]",new pe(1,bC)],["[:^word:]",new pe(-1,bC)],["[:xdigit:]",new pe(1,vC)],["[:^xdigit:]",new pe(-1,vC)]]),Ir=class Qa{static charClassToString(e,t){let r="[";for(let s=0;s<t;s+=2){s>0&&(r+=" ");let i=e[s],o=e[s+1];i===o?r+=`0x${i.toString(16)}`:r+=`0x${i.toString(16)}-0x${o.toString(16)}`}return r+="]",r}static sortRanges(e,t){let r=t>>1,s=new Array(r);for(let o=0;o<r;o++)s[o]=o;s.sort((o,c)=>e[2*o]-e[2*c]||e[2*c+1]-e[2*o+1]);let i=e.slice(0,t);for(let o=0;o<r;o++)e[2*o]=i[2*s[o]],e[2*o+1]=i[2*s[o]+1]}constructor(e=j.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;Qa.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let r=this.r[t],s=this.r[t+1];if(r<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=r,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&k.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let r=2;r<=4;r+=2)if(this.len>=r){let s=this.r[this.len-r],i=this.r[this.len-r+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-r]=e),t>i&&(this.r[this.len-r+1]=t),this}}return this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=z.MIN_FOLD&&t>=z.MAX_FOLD)return this.appendRange(e,t);if(t<z.MIN_FOLD||e>z.MAX_FOLD)return this.appendRange(e,t);e<z.MIN_FOLD&&(this.appendRange(e,z.MIN_FOLD-1),e=z.MIN_FOLD),t>z.MAX_FOLD&&(this.appendRange(z.MAX_FOLD+1,t),t=z.MAX_FOLD);for(let r=e;r<=t;r++){this.appendRange(r,r);for(let s=z.simpleFold(r);s!==r;s=z.simpleFold(s))this.appendRange(s,s)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let r=0;r<e.length;r+=2){let s=e[r],i=e[r+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=z.MAX_RUNE&&this.appendRange(t,z.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let r=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(r,s);continue}for(let o=r;o<=s;o+=i)this.appendRange(o,o)}return this}appendNegatedTable(e){let t=0;for(let r=0;r<e.length;++r){let s=e.getLo(r),i=e.getHi(r),o=e.getStride(r);if(o===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let c=s;c<=i;c+=o)t<=c-1&&this.appendRange(t,c-1),t=c+1}return t<=z.MAX_RUNE&&this.appendRange(t,z.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let r=0;r<this.len;r+=2){let s=this.r[r],i=this.r[r+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=z.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=z.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let r=e.cls;return t&&(r=new Qa().appendFoldedClass(r).cleanClass().toArray()),this.appendClassWithSign(r,e.sign)}toString(){return Qa.charClassToString(this.r,this.len)}},KD=class{constructor(n){this.str=n,this.position=0}pos(){return this.position}rewindTo(n){this.position=n}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(n){this.position+=n}skipString(n){this.position+=n.length}pop(){let n=this.str.codePointAt(this.position);return this.position+=j.charCount(n),n}lookingAt(n){return this.str.startsWith(n,this.position)}rest(){return this.str.substring(this.position)}from(n){return this.str.substring(n,this.position)}toString(){return this.rest()}},zi=class X{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new m(new Uint32Array([0,z.MAX_RUNE,1]));static ASCII_TABLE=new m(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new m(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:X.ANY_TABLE,fold:X.ANY_TABLE,sign:1}:e==="Ascii"?{tab:X.ASCII_TABLE,fold:X.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:bt.CATEGORIES.get("Cn"),fold:bt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:bt.CATEGORIES.get("LC"),fold:bt.FOLD_CATEGORIES.get("LC"),sign:1}:bt.CATEGORIES.has(e)?{tab:bt.CATEGORIES.get(e),fold:bt.FOLD_CATEGORIES.get(e),sign:1}:bt.SCRIPTS.has(e)?{tab:bt.SCRIPTS.get(e),fold:bt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<z.MIN_FOLD||e>z.MAX_FOLD)return e;let t=e,r=e;for(e=z.simpleFold(e);e!==r;e=z.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===I.Op.EMPTY_MATCH)return null;if(e.op===I.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===I.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let r=new I(I.Op.LITERAL);return r.flags=t,r.runes=j.stringToRunes(e),r}static parse(e,t){return new X(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let r=X.parseInt(e);if(r===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=r;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=X.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),r<0||r>1e3||s===-2||s>1e3||s>=0&&r>s)throw new we(X.ERR_INVALID_REPEAT_SIZE,e.from(t));return r<<16|s&z.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let r=e.codePointAt(t);if(r!==V.CODES._&&!j.isalnum(r))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=V.CODES[0]&&e.peek()<=V.CODES[9];)e.skip(1);let r=e.from(t);return r.length===0||r.length>1&&r.codePointAt(0)===V.CODES[0]?-1:r.length>8?-2:parseInt(r,10)}static isCharClass(e){return e.op===I.Op.LITERAL&&e.runes.length===1||e.op===I.Op.CHAR_CLASS||e.op===I.Op.ANY_CHAR_NOT_NL||e.op===I.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case I.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case I.Op.CHAR_CLASS:for(let r=0;r<e.runes.length;r+=2)if(e.runes[r]<=t&&t<=e.runes[r+1])return!0;return!1;case I.Op.ANY_CHAR_NOT_NL:return t!==V.CODES[`
`];case I.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case I.Op.ANY_CHAR:break;case I.Op.ANY_CHAR_NOT_NL:X.matchRune(t,V.CODES[`
`])&&(e.op=I.Op.ANY_CHAR);break;case I.Op.CHAR_CLASS:{let r=new Ir(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===I.Op.LITERAL?r.appendLiteral(t.runes[0],t.flags):r.appendClass(t.runes),e.runes=r.toGrowableArray();break}case I.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=I.Op.CHAR_CLASS,e.runes=new Ir().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new we(X.ERR_TRAILING_BACKSLASH);let r=e.pop();e:switch(r){case V.CODES[1]:case V.CODES[2]:case V.CODES[3]:case V.CODES[4]:case V.CODES[5]:case V.CODES[6]:case V.CODES[7]:if(!e.more()||e.peek()<V.CODES[0]||e.peek()>V.CODES[7])break;case V.CODES[0]:{let s=r-V.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<V.CODES[0]||e.peek()>V.CODES[7]);i++)s=s*8+e.peek()-V.CODES[0],e.skip(1);return s}case V.CODES.x:{if(!e.more())break;if(r=e.pop(),r===V.CODES["{"]){let o=0,c=0;for(;;){if(!e.more())break e;if(r=e.pop(),r===V.CODES["}"])break;let u=j.unhex(r);if(u<0||(c=c*16+u,c>z.MAX_RUNE))break e;o++}if(o===0)break e;return c}let s=j.unhex(r);if(!e.more())break;r=e.pop();let i=j.unhex(r);if(s<0||i<0)break;return s*16+i}case V.CODES.a:return V.CODES["\x07"];case V.CODES.f:return V.CODES["\f"];case V.CODES.n:return V.CODES[`
`];case V.CODES.r:return V.CODES["\r"];case V.CODES.t:return V.CODES["	"];case V.CODES.v:return V.CODES["\v"];default:if(r<=z.MAX_ASCII&&!j.isalnum(r))return r}throw new we(X.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new we(X.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?X.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;if(e.op===I.Op.CAPTURE)return!0;if(e.subs){for(let t of e.subs)if(X.hasCapture(t))return!0}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new I(e),this.numRegexp+=1),t}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>X.MAX_RUNES)throw new we(X.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===I.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(X.MAX_SIZE/this.repeats)?this.repeats=X.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(X.MAX_SIZE/this.repeats))return;this.size=new Map;for(let t of this.stack)this.checkSize(t)}if(this.calcSize(e,!0)>X.MAX_SIZE)throw new we(X.ERR_LARGE)}calcSize(e,t=!1){if(!t&&this.size!==null&&this.size.has(e))return this.size.get(e);let r=0;switch(e.op){case I.Op.LITERAL:r=e.runes.length;break;case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:case I.Op.STAR:r=2+this.calcSize(e.subs[0]);break;case I.Op.PLUS:case I.Op.QUEST:r=1+this.calcSize(e.subs[0]);break;case I.Op.CONCAT:for(let s of e.subs)r=r+this.calcSize(s);break;case I.Op.ALTERNATE:for(let s of e.subs)r=r+this.calcSize(s);e.subs.length>1&&(r=r+e.subs.length-1);break;case I.Op.REPEAT:{let s=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?r=2+s:r=1+e.min*s;break}r=e.max*s+(e.max-e.min);break}}return r=Math.max(1,r),this.size===null&&(this.size=new Map),this.size.set(e,r),r}checkHeight(e){if(!(this.numRegexp<X.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let t of this.stack)this.checkHeight(t)}if(this.calcHeight(e,!0)>X.MAX_HEIGHT)throw new we(X.ERR_NESTING_DEPTH)}}calcHeight(e,t=!1){if(!t&&this.height!==null&&this.height.has(e))return this.height.get(e);let r=1;for(let s of e.subs){let i=this.calcHeight(s);r<1+i&&(r=1+i)}return this.height===null&&(this.height=new Map),this.height.set(e,r),r}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!I.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){if(this.numRunes+=e.runes.length,e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~k.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~k.FOLD_CASE}else if(e.op===I.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&z.simpleFold(e.runes[0])===e.runes[2]&&z.simpleFold(e.runes[2])===e.runes[0]||e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&z.simpleFold(e.runes[0])===e.runes[1]&&z.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|k.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|k.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let r=this.stack.length;if(r<2)return!1;let s=this.stack[r-1],i=this.stack[r-2];if(s.op!==I.Op.LITERAL||i.op!==I.Op.LITERAL||(s.flags&k.FOLD_CASE)!==(i.flags&k.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let o=0;o<s.runes.length;o++)i.runes.push(s.runes[o]);return e>=0?(s.runes=[e],s.flags=t,!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let r=this.newRegexp(I.Op.LITERAL);return r.flags=t,(t&k.FOLD_CASE)!==0&&(e=X.minFoldRune(e)),r.runes=[e],r}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}repeat(e,t,r,s,i,o){let c=this.flags;if((c&k.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),c^=k.NON_GREEDY),o!==-1))throw new we(X.ERR_INVALID_REPEAT_OP,i.from(o));let u=this.stack.length;if(u===0)throw new we(X.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[u-1];if(I.isPseudoOp(l.op))throw new we(X.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=r,h.flags=c,h.subs=[l],this.stack[u-1]=h,this.checkLimits(h),e===I.Op.REPEAT&&(t>=2||r>=2)&&!this.repeatIsValid(h,1e3))throw new we(X.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){if(e.op===I.Op.REPEAT){let r=e.max;if(r===0)return!0;if(r<0&&(r=e.min),r>t)return!1;r>0&&(t=Math.trunc(t/r))}for(let r of e.subs)if(!this.repeatIsValid(r,t))return!1;return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(I.Op.EMPTY_MATCH)):this.push(this.collapse(e,I.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(I.Op.NO_MATCH)):this.push(this.collapse(e,I.Op.ALTERNATE))}cleanAlt(e){e.op===I.Op.CHAR_CLASS&&(e.runes=new Ir(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===z.MAX_RUNE?(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===V.CODES[`
`]-1&&e.runes[2]===V.CODES[`
`]+1&&e.runes[3]===z.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let r=0;for(let c of e)r+=c.op===t?c.subs.length:1;let s=new Array(r).fill(null),i=0;for(let c of e)if(c.op===t){for(let u=0;u<c.subs.length;u++)s[i++]=c.subs[u];this.reuse(c)}else s[i++]=c;let o=this.newRegexp(t);if(o.subs=s,t===I.Op.ALTERNATE&&(o.subs=this.factor(o.subs),o.subs.length===1)){let c=o;o=o.subs[0],this.reuse(c)}return o}factor(e){if(e.length<2)return e;let t=0,r=e.length,s=0,i=null,o=0,c=0,u=0;for(let h=0;h<=r;h++){let d=null,C=0,y=0;if(h<r){let p=e[t+h];if(p.op===I.Op.CONCAT&&p.subs.length>0&&(p=p.subs[0]),p.op===I.Op.LITERAL&&(d=p.runes,C=p.runes.length,y=p.flags&k.FOLD_CASE),y===c){let b=0;for(;b<o&&b<C&&i[b]===d[b];)b++;if(b>0){o=b;continue}}}if(h!==u)if(h===u+1)e[s++]=e[t+u];else{let p=this.newRegexp(I.Op.LITERAL);p.flags=c,p.runes=i.slice(0,o);for(let M=u;M<h;M++)e[t+M]=this.removeLeadingString(e[t+M],o),this.checkLimits(e[t+M]);let b=this.collapse(e.slice(t+u,t+h),I.Op.ALTERNATE),R=this.newRegexp(I.Op.CONCAT);R.subs=[p,b],e[s++]=R}u=h,i=d,o=C,c=y}r=s,t=0,u=0,s=0;let l=null;for(let h=0;h<=r;h++){let d=null;if(!(h<r&&(d=X.leadingRegexp(e[t+h]),l!==null&&l.equals(d)&&(X.isCharClass(l)||l.op===I.Op.REPEAT&&l.min===l.max&&X.isCharClass(l.subs[0]))))){if(h!==u)if(h===u+1)e[s++]=e[t+u];else{let C=l;for(let b=u;b<h;b++){let R=b!==u;e[t+b]=this.removeLeadingRegexp(e[t+b],R),this.checkLimits(e[t+b])}let y=this.collapse(e.slice(t+u,t+h),I.Op.ALTERNATE),p=this.newRegexp(I.Op.CONCAT);p.subs=[C,y],e[s++]=p}u=h,l=d}}r=s,t=0,u=0,s=0;for(let h=0;h<=r;h++)if(!(h<r&&X.isCharClass(e[t+h]))){if(h!==u)if(h===u+1)e[s++]=e[t+u];else{let d=u;for(let y=u+1;y<h;y++){let p=e[t+d],b=e[t+y];(p.op<b.op||p.op===b.op&&(p.runes!==null?p.runes.length:0)<(b.runes!==null?b.runes.length:0))&&(d=y)}let C=e[t+u];e[t+u]=e[t+d],e[t+d]=C;for(let y=u+1;y<h;y++)X.mergeCharClass(e[t+u],e[t+y]),this.reuse(e[t+y]);this.cleanAlt(e[t+u]),e[s++]=e[t+u]}h<r&&(e[s++]=e[t+h]),u=h+1}r=s,t=0,u=0,s=0;for(let h=0;h<r;++h)h+1<r&&e[t+h].op===I.Op.EMPTY_MATCH&&e[t+h+1].op===I.Op.EMPTY_MATCH||(e[s++]=e[t+h]);return r=s,t=0,e.slice(t,r)}removeLeadingString(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){let r=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=r,r.op===I.Op.EMPTY_MATCH)switch(this.reuse(r),e.subs.length){case 0:case 1:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===I.Op.LITERAL&&(e.runes=e.runes.slice(t,e.runes.length),e.runes.length===0&&(e.op=I.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 1:{let r=e;e=e.subs[0],this.reuse(r);break}}return e}return t&&this.reuse(e),this.newRegexp(I.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&k.LITERAL)!==0)return X.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,r=-1,s=new KD(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case V.CODES["("]:if((this.flags&k.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&k.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.op(I.Op.LEFT_PAREN).cap=++this.numCap,s.skip(1);break;case V.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case V.CODES[")"]:this.parseRightParen(),s.skip(1);break;case V.CODES["^"]:(this.flags&k.ONE_LINE)!==0?this.op(I.Op.BEGIN_TEXT):this.op(I.Op.BEGIN_LINE),s.skip(1);break;case V.CODES.$:(this.flags&k.ONE_LINE)!==0?this.op(I.Op.END_TEXT).flags|=k.WAS_DOLLAR:this.op(I.Op.END_LINE),s.skip(1);break;case V.CODES["."]:(this.flags&k.DOT_NL)!==0?this.op(I.Op.ANY_CHAR):this.op(I.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case V.CODES["["]:this.parseClass(s);break;case V.CODES["*"]:case V.CODES["+"]:case V.CODES["?"]:{i=s.pos();let o=null;switch(s.pop()){case V.CODES["*"]:o=I.Op.STAR;break;case V.CODES["+"]:o=I.Op.PLUS;break;case V.CODES["?"]:o=I.Op.QUEST}this.repeat(o,t,r,i,s,e);break}case V.CODES["{"]:{let o=s.pos(),c=X.parseRepeat(s);if(c<0){s.rewindTo(o),this.literal(s.pop());break}i=o,t=c>>16,r=(c&z.MAX_BMP)<<16>>16,this.repeat(I.Op.REPEAT,t,r,i,s,e);break}case V.CODES["\\"]:{let o=s.pos();if(s.skip(1),(this.flags&k.PERL_X)!==0&&s.more())switch(s.pop()){case V.CODES.A:this.op(I.Op.BEGIN_TEXT);break e;case V.CODES.b:this.op(I.Op.WORD_BOUNDARY);break e;case V.CODES.B:this.op(I.Op.NO_WORD_BOUNDARY);break e;case V.CODES.C:throw new we(X.ERR_INVALID_ESCAPE,"\\C");case V.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let C=l.codePointAt(d);this.literal(C),d+=j.charCount(C)}break e}case V.CODES.z:this.op(I.Op.END_TEXT);break e;default:s.rewindTo(o)}else s.rewindTo(o);let c=this.newRegexp(I.Op.CHAR_CLASS);if(c.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Ir;if(this.parseUnicodeClass(s,l)){c.runes=l.toArray(),this.push(c);break e}}let u=new Ir;if(this.parsePerlClassEscape(s,u)){c.runes=u.toArray(),this.push(c);break e}s.rewindTo(o),this.reuse(c),this.literal(X.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new we(X.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),r=e.rest();if(r.startsWith("(?P<")||r.startsWith("(?<")){let c=r.charAt(2)==="P"?4:3,u=r.indexOf(">");if(u<0)throw new we(X.ERR_INVALID_NAMED_CAPTURE,r);let l=r.substring(c,u);if(e.skipString(l),e.skip(c+1),!X.isValidCaptureName(l))throw new we(X.ERR_INVALID_NAMED_CAPTURE,r.substring(0,u+1));let h=this.op(I.Op.LEFT_PAREN);if(h.cap=++this.numCap,this.namedGroups[l])throw new we(X.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,o=!1;e:for(;e.more();){let c=e.pop();switch(c){case V.CODES.i:s|=k.FOLD_CASE,o=!0;break;case V.CODES.m:s&=~k.ONE_LINE,o=!0;break;case V.CODES.s:s|=k.DOT_NL,o=!0;break;case V.CODES.U:s|=k.NON_GREEDY,o=!0;break;case V.CODES["-"]:if(i<0)break e;i=-1,s=~s,o=!1;break;case V.CODES[":"]:case V.CODES[")"]:if(i<0){if(!o)break e;s=~s}c===V.CODES[":"]&&this.op(I.Op.LEFT_PAREN),this.flags=s;return;default:break e}}throw new we(X.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.newRegexp(I.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){let e=this.newRegexp(I.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(I.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===I.Op.VERTICAL_BAR&&X.isCharClass(this.stack[e-1])&&X.isCharClass(this.stack[e-3])){let t=this.stack[e-1],r=this.stack[e-3];if(t.op>r.op){let s=r;r=t,t=s,this.stack[e-3]=r}return X.mergeCharClass(r,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],r=this.stack[e-2];if(r.op===I.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=r,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new we(X.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==I.Op.LEFT_PAREN)throw new we(X.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=t.flags,t.lb!==0){if(X.hasCapture(e))throw new we(X.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=I.Op.PLB:t.op=I.Op.NLB,t.subs=[e],this.push(t);return}t.cap===0?this.push(e):(t.op=I.Op.CAPTURE,t.subs=[e],this.push(t))}parsePerlClassEscape(e,t){let r=e.pos();if((this.flags&k.PERL_X)===0||!e.more()||e.pop()!==V.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(r),i=dC.has(s)?dC.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&k.FOLD_CASE)!==0),!0)}parseNamedClass(e,t){let r=e.rest(),s=r.indexOf(":]");if(s<0)return!1;let i=r.substring(0,s+2);e.skipString(i);let o=SC.has(i)?SC.get(i):null;if(o===null)throw new we(X.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(o,(this.flags&k.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let r=e.pos();if((this.flags&k.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===V.CODES.P&&(s=-1),!e.more())throw e.rewindTo(r),new we(X.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let o;if(i!==V.CODES["{"])o=j.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(r),new we(X.ERR_INVALID_CHAR_RANGE,e.rest());o=h.substring(0,d),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===V.CODES["^"]&&(s=0-s,o=o.substring(1));let c=X.unicodeTable(o);if(c===null)throw new we(X.ERR_INVALID_CHAR_RANGE,e.from(r));c.sign<0&&(s=0-s);let u=c.tab,l=c.fold;if((this.flags&k.FOLD_CASE)===0||l===null)t.appendTableWithSign(u,s);else{let h=new Ir().appendTable(u).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let r=this.newRegexp(I.Op.CHAR_CLASS);r.flags=this.flags;let s=new Ir,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&k.CLASS_NL)===0&&s.appendRange(V.CODES[`
`],V.CODES[`
`]));let o=!0;for(;!e.more()||e.peek()!==V.CODES["]"]||o;){if(e.more()&&e.lookingAt("-")&&(this.flags&k.PERL_X)===0&&!o){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new we(X.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;let c=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(c)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(c);let u=X.parseClassChar(e,t),l=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=X.parseClassChar(e,t),l<u)throw new we(X.ERR_INVALID_CHAR_RANGE,e.from(c))}(this.flags&k.FOLD_CASE)===0?s.appendRange(u,l):s.appendFoldedRange(u,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),r.runes=s.toArray(),this.push(r)}},JD=class Ar{static initTest(e){let t=Ar.compile(e),r=new Ar(t.expr,t.prog,t.numSubexp,t.longest);return r.cond=t.cond,r.prefix=t.prefix,r.prefixUTF8=t.prefixUTF8,r.prefixComplete=t.prefixComplete,r.prefixRune=t.prefixRune,r.prefilter=t.prefilter,r.namedGroups=t.namedGroups,r}static compile(e){return Ar.compileImpl(e,k.PERL,!1)}static compilePOSIX(e){return Ar.compileImpl(e,k.POSIX,!0)}static compileImpl(e,t,r){let s=zi.parse(e,t),i=s.maxCap(),o=s.namedGroups;s=KC.simplify(s);let c=HD.build(s),u=jC.compileRegexp(s),l=new Ar(e,u,i,r);l.prefilter=c.type===ue.Type.NONE?null:c;let[h,d]=u.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=j.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=o,l}static match(e,t){return Ar.compile(e).match(t)}constructor(e,t,r=0,s=0){this.expr=e,this.prog=t,this.numSubexp=r,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=cC.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new $l(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,r,s){if((r===k.ANCHOR_START||r===k.ANCHOR_BOTH)&&t!==0)return null;let i=-1,o=-1,c=e.prefixLength(this);if(r===k.UNANCHORED){let u=e.index(this,t);if(u<0)return null;i=t+u,o=i+c}else if(r===k.ANCHOR_BOTH){if(e.endPos()!==c||e.index(this,0)!==0)return null;i=0,o=c}else if(r===k.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,o=c}if(i<0)return null;if(s>0){let u=new Int32Array(s).fill(-1);return u[0]=i,u[1]=o,Array.from(u)}return[]}createLookbehindState(){return this.prog.numLb>0?new PD(this.prog):null}executeEngine(e,t,r,s,i=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,r,s);if(this.prefilter!==null&&r===k.UNANCHORED&&!this.prefilter.eval(e,t))return null;if(this.onepass!==null)return cC.execute(this,e,t,r,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=za.maxBitStateLen(this.prog)?za.execute(this,e,t,r,s):this.doExecuteNFA(e,t,r,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,r);if(o!==null)return o?[]:null;if(e.endPos()<=za.maxBitStateLen(this.prog))return za.execute(this,e,t,r,s)}return this.doExecuteNFA(e,t,r,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,r,s,i=null){let o=this.get();o||(o=UC.fromRE2(this)),o.init(s);let c=o.match(e,t,r,i)?o.submatches():null;return this.put(o),c}match(e){return this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,0)!==null}matchWithGroup(e,t,r,s,i,o=null){return e instanceof Sr||(j.isByteArray(e)?e=vr.utf8(e):e=vr.utf16(e)),this.matchMachineInput(e,t,r,s,i,o)}matchMachineInput(e,t,r,s,i,o=null){if(t>r)return[!1,null];let c=e.isUTF16Encoding()?Te.fromUTF16(e.asCharSequence(),0,r):Te.fromUTF8(e.asBytes(),0,r),u=this.executeEngine(c,t,s,2*i,o);return u===null?[!1,null]:[!0,u]}matchUTF8(e){return this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,r){let s=0,i=0,o="",c=Te.fromUTF16(e),u=this.createLookbehindState(),l=0;for(;i<=e.length;){let h=this.executeEngine(c,i,k.UNANCHORED,2,u);if(h===null||h.length===0)break;o+=e.substring(s,h[0]),(h[1]>s||h[0]===0)&&(o+=t(e.substring(h[0],h[1])),l++),s=h[1];let d=c.step(i)&7;if(i+d>h[1]?i+=d:i+1>h[1]?i++:i=h[1],l>=r)break}return o+=e.substring(s),o}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let r=new Array(t).fill(-1);for(let s=0;s<e.length;s++)r[s]=e[s];e=r}return e}allMatches(e,t,r=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let o=0,c=0,u=-1,l=this.createLookbehindState();for(;c<t&&o<=i;){let h=this.executeEngine(e,o,k.UNANCHORED,this.prog.numCap,l);if(h===null||h.length===0)break;let d=!0;if(h[1]===o){h[0]===u&&(d=!1);let C=e.step(o);C<0?o=i+1:o+=C&7}else o=h[1];u=h[1],d&&(s.push(r(this.pad(h))),c++)}return s}findUTF8(e){let t=this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,this.prog.numCap);if(t===null)return null;let r=new Array(1+this.numSubexp).fill(null);for(let s=0;s<r.length;s++)2*s<t.length&&t[2*s]>=0&&(r[s]=e.slice(t[2*s],t[2*s+1]));return r}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Te.fromUTF8(e),0,k.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,this.prog.numCap);if(t===null)return null;let r=new Array(1+this.numSubexp).fill(null);for(let s=0;s<r.length;s++)2*s<t.length&&t[2*s]>=0&&(r[s]=e.substring(t[2*s],t[2*s+1]));return r}findSubmatchIndex(e){return this.pad(this.executeEngine(Te.fromUTF16(e),0,k.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let r=this.allMatches(Te.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return r.length===0?null:r}findAllUTF8Index(e,t){let r=this.allMatches(Te.fromUTF8(e),t,s=>s.slice(0,2));return r.length===0?null:r}findAll(e,t){let r=this.allMatches(Te.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return r.length===0?null:r}findAllIndex(e,t){let r=this.allMatches(Te.fromUTF16(e),t,s=>s.slice(0,2));return r.length===0?null:r}findAllUTF8Submatch(e,t){let r=this.allMatches(Te.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.slice(s[2*o],s[2*o+1]));return i});return r.length===0?null:r}findAllUTF8SubmatchIndex(e,t){let r=this.allMatches(Te.fromUTF8(e),t);return r.length===0?null:r}findAllSubmatch(e,t){let r=this.allMatches(Te.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.substring(s[2*o],s[2*o+1]));return i});return r.length===0?null:r}findAllSubmatchIndex(e,t){let r=this.allMatches(Te.fromUTF16(e),t);return r.length===0?null:r}},Wb=class br{static UNANCHORED=k.UNANCHORED;static ANCHOR_START=k.ANCHOR_START;static ANCHOR_BOTH=k.ANCHOR_BOTH;constructor(e=br.UNANCHORED,t=0,r=8388608){if(![br.UNANCHORED,br.ANCHOR_START,br.ANCHOR_BOTH].includes(e))throw new FC("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");j.checkFlags(t),this.anchor=e,this.jsFlags=t,this.maxMem=r;let s=k.PERL;(t&rt.DISABLE_UNICODE_GROUPS)!==0&&(s&=~k.UNICODE_GROUPS),(t&rt.LOOKBEHINDS)!==0&&(s|=k.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Wi("Cannot add patterns after compile");j.checkPattern(e);let t=e;(this.jsFlags&rt.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&rt.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&rt.MULTILINE)!==0&&(t=`(?m)${t}`);let r=zi.parse(t,this.re2Flags);return this.regexps.push(KC.simplify(r)),this.regexps.length-1}compile(){if(this.prog)return;let e=jC.compileSet(this.regexps);if(e.numInst()>zi.MAX_SIZE)throw new Wi(`${zi.ERR_LARGE}: the set compiles to ${e.numInst()} instructions, more than ${zi.MAX_SIZE}`);this.prog=e,this.dfa=new $l(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1}}match(e){this.prog||this.compile();let t=j.isByteArray(e)?Te.fromUTF8(e):Te.fromUTF16(e),r=k.UNANCHORED;this.anchor===br.ANCHOR_START?r=k.ANCHOR_START:this.anchor===br.ANCHOR_BOTH&&(r=k.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,r);if(s!==null)return s;let i=UC.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,r)}},JC=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],zD=n=>{let e=[],t=0;for(let[r,s]of n)r>t&&e.push([t,r-1]),t=s+1;return t<=z.MAX_RUNE&&e.push([t,z.MAX_RUNE]),e},$a=n=>`\\x{${n.toString(16).toUpperCase()}}`,zC=n=>n.map(([e,t])=>e===t?$a(e):`${$a(e)}-${$a(t)}`).join(""),RC=zC(JC),WD=zC(zD(JC)),QD="[^\\n\\r\\x{2028}\\x{2029}]",$D="unsupported named backreference",PC="unsupported class set syntax of the v flag",YD=class An{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let r=t+2;r<t+6;r++)if(!An.isHexadecimal(e[r]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,r){let s=r,i=!0;for(let o=t;o<e.length;o++){let c=e[o];if(c===":")return s;if(c==="-"&&i)i=!1;else if(c==="s")s=i;else if(c!=="i"&&c!=="m")break}return r}static translate(e){let t="",r=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),r=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),typeof e!="string")return e;let o="",c=!1,u=e.length;u===0&&(o="(?:)",c=!0);let l=!1,h=0,d=[],C=!1,y=null,p=0;for(;p<u;){let R=e[p];if(R==="\\"){if(p+1<u)switch(R=e[p+1],R){case"\\":o+="\\\\",p+=2;continue;case"c":if(p+2<u){let Q=e[p+2].charCodeAt(0);if(Q>=65&&Q<=90||Q>=97&&Q<=122){let ie=Q%32;o+="\\x",o+=(ie>>4).toString(16).toUpperCase(),o+=(ie&15).toString(16).toUpperCase(),p+=3,c=!0;continue}}o+="c",p+=2,c=!0;continue;case"u":if(p+2<u)if(e[p+2]==="{"){let Q=p+3,ie=!1,_e=!1;for(;Q<u;){let me=e[Q];if(me==="}"){_e=!0;break}if(!An.isHexadecimal(me))break;ie=!0,Q++}if(_e&&ie){o+="\\x",p+=2,c=!0;continue}}else{let Q=An.unicodeEscapeAt(e,p);if(Q>=0){let ie=Q>=55296&&Q<=56319?An.unicodeEscapeAt(e,p+6):-1;ie>=56320&&ie<=57343?(o+=$a((Q-55296<<10)+(ie-56320)+65536),p+=12):(o+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),c=!0;continue}}o+="u",p+=2,c=!0;continue;case"x":{let Q=!1;if(p+2<u&&e[p+2]==="{"){let ie=p+3,_e=!1,me=!1;for(;ie<u;){let A=e[ie];if(A==="}"){me=!0;break}if(!An.isHexadecimal(A))break;_e=!0,ie++}me&&_e&&(Q=!0)}else p+3<u&&An.isHexadecimal(e[p+2])&&An.isHexadecimal(e[p+3])&&(Q=!0);Q?(o+="\\x",p+=2):(o+="x",p+=2,c=!0);continue}case"s":case"S":{l?(o+=R==="s"?RC:WD,p+=2,e[p]==="-"&&!i&&(o+="\\-",p+=1)):(o+=(R==="s"?"[":"[^")+RC+"]",p+=2),c=!0;continue}case"k":if(!l&&y===null){let Q=e[p+2]==="<"?e.indexOf(">",p+3):-1;y=Q<0?"\\k":e.substring(p,Q+1)}o+="k",p+=2,c=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":o+="\\"+R,p+=2;continue;default:{if(R==="q"&&l&&i)throw new we(PC,e.substring(h));let Q=e.codePointAt(p+1);if(Q>=48&&Q<=57||Q>=65&&Q<=90||Q>=97&&Q<=122){let ie=j.charCount(Q);o+=e.substring(p+1,p+1+ie),p+=ie+1,c=!0}else{o+="\\";let ie=j.charCount(Q);o+=e.substring(p+1,p+1+ie),p+=ie+1}continue}}}else if(R==="/"){o+="\\/",p+=1,c=!0;continue}else if(R==="."&&!l&&r&&!s){o+=QD,p+=1,c=!0;continue}else{if(l&&i&&(R==="["||(R==="-"||R==="&")&&e[p+1]===R))throw new we(PC,e.substring(h));if(l&&R==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){o+="\\-",p+=1,c=!0;continue}else if(R==="["){if(!l&&e[p+1]==="]"){o+="[^\\x00-\\x{10FFFF}]",p+=2,c=!0;continue}if(!l&&e[p+1]==="^"&&e[p+2]==="]"){o+="[\\x00-\\x{10FFFF}]",p+=3,c=!0;continue}l||(h=p),l=!0}else if(R==="]")l=!1;else if(!l&&R==="("){if(d.push(s),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<u&&!"=!>)".includes(e[p+3])){C=!0,o+="(?P<",p+=3,c=!0;continue}s=An.dotAllInGroup(e,p+2,s)}}else!l&&R===")"&&d.length>0&&(s=d.pop())}let M=e.codePointAt(p),K=j.charCount(M);o+=e.substring(p,p+K),p+=K}if(C&&y!==null)throw new we($D,y);let b=c?o:e;return t.length>0?`(?${t})${b}`:b}},NC=(n,e)=>{let t=n.matchArray();return t.index=n.start(0),t.input=e,t.groups=n.namedGroupsObject(),t},Xa=class sn{static CASE_INSENSITIVE=rt.CASE_INSENSITIVE;static DOTALL=rt.DOTALL;static MULTILINE=rt.MULTILINE;static DISABLE_UNICODE_GROUPS=rt.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=rt.LONGEST_MATCH;static LOOKBEHINDS=rt.LOOKBEHINDS;static quote(e){return j.quoteMeta(e)}static quoteReplacement(e,t=!1){return rC.quoteReplacement(e,t)}static translateRegExp(e){return YD.translate(e)}static compile(e,t=0){j.checkPattern(e),j.checkFlags(t);let r=e;(t&sn.CASE_INSENSITIVE)!==0&&(r=`(?i)${r}`),(t&sn.DOTALL)!==0&&(r=`(?s)${r}`),(t&sn.MULTILINE)!==0&&(r=`(?m)${r}`);let s=k.PERL;(t&sn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~k.UNICODE_GROUPS),(t&sn.LOOKBEHINDS)!==0&&(s|=k.LOOKBEHIND);let i=new sn(e,t);return i.re2Input=JD.compileImpl(r,s,(t&sn.LONGEST_MATCH)!==0),i}static matches(e,t){return sn.compile(e).testExact(t)}static initTest(e,t,r){if(e==null)throw new Error("pattern is null");if(r==null)throw new Error("re2 is null");let s=new sn(e,t);return s.re2Input=r,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return j.isByteArray(e)&&(e=vr.utf8(e)),new rC(this,e)}test(e){return j.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=j.isByteArray(e)?Te.fromUTF8(e):Te.fromUTF16(e);return this.re2Input.executeEngine(t,0,k.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?NC(t,e):null}split(e,t=0){let r=this.matcher(e),s=[],i=0,o=0;for(;r.find();){if(o===0&&r.end()===0){o=r.end();continue}if(t>0&&s.length===t-1)break;if(o===r.start()){if(t===0){i+=1,o=r.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(r.substring(o,r.start())),o=r.end()}if(t===0&&o!==r.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(r.substring(o,r.inputLength()))}return(t!==0||s.length===0&&!(o===r.inputLength()&&o>0))&&s.push(r.substring(o,r.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield NC(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var di="13.5.0";function Om(n){di=n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fr=new Wn("@firebase/firestore");function Ss(){return Fr.logLevel}function W(n,...e){if(Fr.logLevel<=he.DEBUG){let t=e.map(Zf);Fr.debug(`Firestore (${di}): ${n}`,...t)}}function On(n,...e){if(Fr.logLevel<=he.ERROR){let t=e.map(Zf);Fr.error(`Firestore (${di}): ${n}`,...t)}}function Ut(n,...e){if(Fr.logLevel<=he.WARN){let t=e.map(Zf);Fr.warn(`Firestore (${di}): ${n}`,...t)}}function Zf(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Z(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,xm(n,r,t)}function xm(n,e,t){let r=`FIRESTORE (${di}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw On(r),new Error(r)}function Y(n,e,t,r){let s="Unexpected state";typeof t=="string"?s=t:r=t,n||xm(e,s,r)}function ae(n,e){return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XD(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ms=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let s=XD(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%62))}return r}};function Be(n,e){return n<e?-1:n>e?1:0}function ao(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let s=n.charAt(r),i=e.charAt(r);if(s!==i)return Xl(s)===Xl(i)?Be(s,i):Xl(s)?1:-1}return Be(n.length,e.length)}var ZD=55296,eI=57343;function Xl(n){let e=n.charCodeAt(0);return e>=ZD&&e<=eI}function Us(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Re=class n{constructor(e,t){this.comparator=e,this.root=t||ln.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,ln.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ln.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new xs(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new xs(this.root,e,this.comparator,!1)}getReverseIterator(){return new xs(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new xs(this.root,e,this.comparator,!0)}},xs=class{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},ln=class n{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??n.RED,this.left=s??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new n(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this,i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return n.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Z(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Z(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw Z(27949);return e+(this.isRed()?0:1)}};ln.EMPTY=null,ln.RED=!0,ln.BLACK=!1;ln.EMPTY=new class{constructor(){this.size=0}get key(){throw Z(57766)}get value(){throw Z(16141)}get color(){throw Z(16727)}get left(){throw Z(29726)}get right(){throw Z(36894)}copy(e,t,r,s,i){return this}insert(e,t,r){return new ln(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qe=class n{constructor(e){this.comparator=e,this.data=new Re(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new cc(this.data.getIterator())}getIteratorFrom(e){return new cc(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},cc=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var L={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},G=class extends Ct{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var on="__name__",uc=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&Z(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&Z(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let s=0;s<r;s++){let i=n.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return Be(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),s=n.isNumericId(t);return r&&!s?-1:!r&&s?1:r&&s?n.extractNumericId(e).compare(n.extractNumericId(t)):ao(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return In.fromString(e.substring(4,e.length-2))}},Ee=class n extends uc{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new G(L.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new n(t)}static emptyPath(){return new n([])}},tI=/^[_a-zA-Z][_a-zA-Z0-9]*$/,wt=class Rs extends uc{construct(e,t,r){return new Rs(e,t,r)}static isValidIdentifier(e){return tI.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Rs.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===on}static keyField(){return new Rs([on])}static fromServerFormat(e){let t=[],r="",s=0,i=()=>{if(r.length===0)throw new G(L.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;s<e.length;){let c=e[s];if(c==="\\"){if(s+1===e.length)throw new G(L.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new G(L.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new G(L.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Rs(t)}static emptyPath(){return new Rs([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vt=class n{constructor(e){this.fields=e,e.sort(wt.comparator)}static empty(){return new n([])}unionWith(e){let t=new qe(wt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Us(this.fields,e.fields,(t,r)=>t.isEqual(r))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lr(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function fr(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Fm(n,e){let t=[];for(let r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Lm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ne=class n{constructor(e){this.path=e}static fromPath(e){return new n(Ee.fromString(e))}static fromName(e){return new n(Ee.fromString(e).popFirst(5))}static empty(){return new n(Ee.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ee.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ee.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Ee(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function km(n,e,t){if(!t)throw new G(L.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Vm(n,e,t,r){if(e===!0&&r===!0)throw new G(L.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function WC(n){if(!ne.isDocumentKey(n))throw new G(L.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function QC(n){if(ne.isDocumentKey(n))throw new G(L.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Vo(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Mo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Z(12329,{type:typeof n})}function jt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new G(L.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Mo(n);throw new G(L.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function Mm(n,e){if(e<=0)throw new G(L.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fe(n,e){let t={typeString:n};return e&&(t.value=e),t}function Uo(n,e){if(!Vo(n))throw new G(L.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0,o=e[r].optional;if(!(r in n)){if(o)continue;t=`JSON missing required field: '${r}'`;break}let c=n[r];if(s&&typeof c!==s){t=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&c!==i.value){t=`Expected '${r}' field to equal '${i.value}'`;break}}if(t)throw new G(L.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $C=-62135596800,YC=1e6,Se=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*YC);return new n(t,r)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new G(L.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,r;if(e>=0n)t=Number(e/1000000000n),r=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),r=0):(t=Number(e/1000000000n-1n),r=Number(s+1000000000n))}return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new G(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new G(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<$C)throw new G(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new G(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/YC}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new G(L.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?Be(this.nanoseconds,e.nanoseconds):Be(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Uo(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-$C;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Se._jsonSchemaVersion="firestore/timestamp/1.0",Se._jsonSchema={type:Fe("string",Se._jsonSchemaVersion),seconds:Fe("number"),nanoseconds:Fe("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lc=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ve=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new lc("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Be(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ve.EMPTY_BYTE_STRING=new ve("");var nI=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function xn(n){if(Y(!!n,39018),typeof n=="string"){let e=0,t=nI.exec(n);if(Y(!!t,46558,{timestamp:n}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ae(n.seconds),nanos:Ae(n.nanos)}}function Ae(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function $t(n){return typeof n=="string"?ve.fromBase64String(n):ve.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Um="server_timestamp",Gm="__type__",Hm="__previous_value__",qm="__local_write_time__";function eu(n){return(n?.mapValue?.fields||{})[Gm]?.stringValue===Um}function Go(n){let e=n.mapValue.fields[Hm];return eu(e)?Go(e):e}function Gs(n){let e=xn(n.mapValue.fields[qm].timestampValue);return new Se(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iB=class{constructor(e,t,r,s,i,o,c,u,l,h,d,C,y){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=C,this.grpcFlowControlWindow=y}},Bc="(default)",co=class n{constructor(e,t){this.projectId=e,this.database=t||Bc}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Bc}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function jm(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new G(L.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new co(n.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oe=class n{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let r=new n;return r.parse(e,t),r}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let r=this.I,s=this.V(e,r);if(s==0&&this.isEmpty(r)||(t+=s)<n.m)return;if(t>n.p)return void(this.exponent=Number(n.S));let i=this.v(t,r);this.D(t,i,r)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let r=0;for(;r<e.length&&e[r]==0;)r+=1;if(r==e.length)return 0;let s=-r;if(e.length-r>n.C){let i=e[n.C]>=5,o=new Array(n.C).fill(0);for(let c=0;c<n.C;c++)o[c]=e[c+r];i&&(s+=this.F(o)),e=o,r=0}for(let i=e.length-1;i>=r;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let r=0;r<t;r++){let s=e[r]%10n;e[r]=e[r]/10n,r+1<t&&(e[r+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let r=t[0]<<31n|t[1]>>1n,s=Number(r)/n.M;return Math.floor(Number(e)*n.N+this.log2(s))}log2(e){return n.B*Math.log(e)}D(e,t,r){let s=this.h;this.L(-t,s);let i=this.R;this.$(r,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=n.q)<=0||(t+=this.K(i),BigInt(t)>=n.S?this.exponent=Number(n.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(n.G[0],t);let r=n.G;e<0&&(e=-e,r=n.j);let s=n.H,i=32,o=!0;for(;e>0;)e>=s&&(o?(this.W(r[i],t),o=!1):this.J(t,r[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let r=0;r<t.length;r++)t[r]=e[r]}J(e,t,r){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,r),r[0]=e[0]+t[0]+BigInt(s)}Y(e,t,r){for(let s=0;s<r.length;s++)r[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let o=this.T[s]*this.P[i];r[i+s+1]=r[i+s+1]+(o&n.te)&0xffffffffffffffffn,r[i+s]=r[i+s]+(o>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)r[s-1]=r[s-1]+(r[s]>>32n)&0xffffffffffffffffn,r[s]&=n.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,r){for(let o=0;o<r.length;o++)r[o]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let o=i-1;o>=0;o--)for(let c=i-1;c>=0;c--){let u=e[o]*s[c];r[c+o+1]=r[c+o+1]+(u&n.te)&0xffffffffffffffffn,r[c+o]=r[c+o]+(u>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)r[o-1]=r[o-1]+(r[o]>>32n)&0xffffffffffffffffn,r[o]&=n.te}U(e){let t=e.length-1;e[0]&=n.te,e[t]*=10n;for(let r=t-1;r>=0;r--)e[r]=10n*e[r]+(e[r+1]>>32n)&0xffffffffffffffffn,e[r+1]&=n.te}k(e){let t=31-n.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&n._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.te,t[2]=e[2]>>32n,t[3]=e[2]&n.te,t[4]=e[3]>>32n,t[5]=e[3]&n.te}ie(e,t){let r=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let o=r+1-1;o>=1;o--)e[o]=e[o]>>i|e[o-1]<<s&n.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let o=1;o<r;o++)e[o]=0xffffffffffffffffn&(e[o]<<i&n.te|e[o+1]>>s);e[r]=e[r]<<i&n.te}}se(e,t,r){let s=t;e[s]=e[s]+r&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&n._e)!=0n;i--)e[i]&=n.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ye,Fs,oB,rc,sc,Zi;Oe.C=59,Oe.p=646456993,Oe.m=-646457032,Oe.M=0xccccccccccccd00,Oe.oe=0x8000000000000000n,Oe.H=2147483648,Oe.te=0x00000000ffffffffn,Oe._e=0xffffffff00000000n,Oe.N=Math.log(10)/Math.log(2),Oe.B=1/Math.log(2),Oe.q=2147483647,Oe.S=0xffffffffn,Oe.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Oe.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var De=class n{constructor(e,t,r,s){this.negative=e,this.ae=t,this.u=r,this.l=s}exponent(){return this.ae-Oe.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===ze(n,Ye,"f",Fs)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===ze(n,Ye,"f",Fs)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,r;if(this.negative){if(!e.negative)return-1;t=1,r=-1}else{if(e.negative)return 1;t=-1,r=1}return this.ae<e.ae?t:this.ae>e.ae?r:this.u<e.u?t:this.u>e.u?r:this.l<e.l?t:this.l>e.l?r:0}debug(){return(this.negative?"+":"-")+ze(n,Ye,"m",oB).call(n,this.u)+ze(n,Ye,"m",oB).call(n,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.le:n.Ee;if(e===0)return Math.sign(1/e)>0?n.he:n.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let r=t.getBigUint64(0),s=BigInt.asUintN(64,r<<12n),i=2047&Number(r>>52n);if(i===0){let o=Oe.re(s);s=o<63?s<<BigInt(o+1):0n,i=-o}return new n(e<0,ze(n,Ye,"m",Zi).call(n,i-1023),s,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.le;if(e==="Infinity"||e==="+Infinity")return n.Ee;let t=new Array(e.length).fill(0),r=0,s=0,i=0,o=!1;for(e[r]==="-"?(o=!0,r++):e[r]==="+"&&r++;ze(n,Ye,"m",rc).call(n,e,r);)t[s++]=ze(n,Ye,"m",sc).call(n,e,r++);if(e[r]==="."){let u=++r;for(;ze(n,Ye,"m",rc).call(n,e,r);)t[s++]=ze(n,Ye,"m",sc).call(n,e,r++);i=u-r}if(e[r]==="e"||e[r]==="E"){let u=0;r++;let l=1;e[r]==="-"?(l=-1,r++):e[r]==="+"&&r++;let h=r;for(;ze(n,Ye,"m",rc).call(n,e,r);)if(u=10*u+ze(n,Ye,"m",sc).call(n,e,r++),r-h>9)throw new Error("Exponent too large "+e);if(r===h)throw new Error("Invalid number "+e);i+=u*l}if(s===0||r!==e.length)throw new Error("Invalid number "+e);let c=Oe.A(t.slice(0,s),i);return new n(o,c.exponent,c.u,c.l)}};Ye=De,oB=function(e){return e.toString(16).padStart(16,"0")},rc=function(e,t){let r=e.codePointAt(t);return r!==void 0&&r>=48&&r<=57},sc=function(e,t){return e.codePointAt(t)-48},Zi=function(e){return e+Oe.q},Fs={value:Number(Oe.S)},De.he=new De(!1,0,0n,0n),De.Te=new De(!0,0,0n,0n),De.NaN=new De(!1,ze(De,Ye,"f",Fs),1n<<63n,0n),De.le=new De(!0,ze(De,Ye,"f",Fs),0n,0n),De.Ee=new De(!1,ze(De,Ye,"f",Fs),0n,0n),new De(!0,ze(De,Ye,"m",Zi).call(De,63),0n,0n),new De(!1,ze(De,Ye,"m",Zi).call(De,0),0n,0n),new De(!0,ze(De,Ye,"m",Zi).call(De,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ed=-1;function Ho(n){return n==null}function Hs(n){return n===0&&1/n==-1/0}function rI(n){return typeof n=="number"&&Number.isInteger(n)&&!Hs(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}function Km(n){return typeof n=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tu="__type__",nu="__vector__",kr="value",sI="server_timestamp",td="__min__",qo="__max__",an="__regex__",qs="pattern",js="options",Vr="__oid__",dr="__int__",Fn="__decimal128__",bn="__request_timestamp__",uo="seconds",lo="increment",Ks="__binary__",Js={nullValue:"NULL_VALUE"},Za={mapValue:{fields:{__type__:{stringValue:qo}}}},xv={mapValue:{fields:{[tu]:{stringValue:nu},[kr]:{arrayValue:{}}}}},Fv={mapValue:{fields:{[td]:{nullValue:"NULL_VALUE"}}}},Lv={mapValue:{fields:{[qo]:{nullValue:"NULL_VALUE"}}}},kv={mapValue:{fields:{[Vr]:{stringValue:""}}}},Vv={mapValue:{fields:{[bn]:{mapValue:{fields:{[uo]:{integerValue:0},[lo]:{integerValue:0}}}}}}},Mv={mapValue:{fields:{[an]:{mapValue:{fields:{[qs]:{stringValue:""},[js]:{stringValue:""}}}}}}},de,Lt;(Lt=de||(de={})).Pe="regexValue",Lt.Ie="bsonObjectIdValue",Lt.Re="int32Value",Lt.Ae="decimal128Value",Lt.Ve="bsonTimestampValue",Lt.de="bsonBinaryValue",Lt.fe="minKeyValue",Lt.me="maxKeyValue",Lt.pe="maxValue",Lt.ge="vectorValue",Lt.ye="serverTimestampValue",Lt.we="regularMapValue";var XC={[nu]:de.ge,[qo]:de.pe,[sI]:de.ye},Jm={[an]:de.Pe,[Vr]:de.Ie,[dr]:de.Re,[Fn]:de.Ae,[bn]:de.Ve,[Ks]:de.de,[td]:de.fe,[qo]:de.me},iI=new Set(Object.values(Jm)),Dt={booleanValue:!0},Ze={booleanValue:!1};function Ue(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return Z(28295,{value:n});switch(rd(n)){case de.ye:return 6;case de.pe:return 9007199254740991;case de.ge:return 14;case de.Pe:return 12;case de.Ie:return 10;case de.Re:case de.Ae:return 3;case de.Ve:return 5;case de.de:return 8;case de.fe:return 1;case de.me:return 16;default:return 15}}function Gt(n,e,t){if(n===e)return!0;let r=Ue(n);if(r!==Ue(e))return!1;switch(r){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return Gs(n).isEqual(Gs(e));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let c=xn(i.timestampValue),u=xn(o.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(i,o){return $m(i,o)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(i,o){return Ae(i.geoPointValue.latitude)===Ae(o.geoPointValue.latitude)&&Ae(i.geoPointValue.longitude)===Ae(o.geoPointValue.longitude)})(n,e);case 3:return(function(i,o,c){if(Ht(i)&&Ht(o))return Wm(i,o)===0;if("integerValue"in i&&"integerValue"in o||tr(i)&&tr(o))return ho(i)===ho(o);let u,l;if("doubleValue"in i&&"doubleValue"in o)u=Ae(i.doubleValue),l=Ae(o.doubleValue);else{if(!c?.be)return!1;u=Ae(i.integerValue??i.doubleValue),l=Ae(o.integerValue??o.doubleValue)}return u===l?!!c?.Se||Hs(u)===Hs(l):!!(c===void 0||c.xe)&&isNaN(u)&&isNaN(l)})(n,e,t);case 13:return Us(n.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Gt(s,i,t));case 14:case 15:return(function(i,o,c){let u=i.mapValue.fields||{},l=o.mapValue.fields||{};if(Lr(u)!==Lr(l))return!1;for(let h in u)if(u.hasOwnProperty(h)&&(l[h]===void 0||!Gt(u[h],l[h],c)))return!1;return!0})(n,e,t);case 5:return Qm(n,e)===0;case 12:return Ym(n,e)===0;case 10:return Xm(n,e)===0;default:return Z(52216,{left:n})}}function Bo(n,e){return(n.values||[]).find(t=>Gt(t,e))!==void 0}function It(n,e){if(n===e)return 0;let t=Ue(n),r=Ue(e);if(t!==r)return Be(t,r);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return Be(n.booleanValue,e.booleanValue);case 3:return fo(n,e);case 4:return em(n.timestampValue,e.timestampValue);case 6:return em(Gs(n),Gs(e));case 7:return ao(n.stringValue,e.stringValue);case 8:return $m(n,e);case 9:return(function(i,o){let c=i.split("/"),u=o.split("/");for(let l=0;l<c.length&&l<u.length;l++){let h=Be(c[l],u[l]);if(h!==0)return h}return Be(c.length,u.length)})(n.referenceValue,e.referenceValue);case 11:return(function(i,o){let c=Be(Ae(i.latitude),Ae(o.latitude));return c!==0?c:Be(Ae(i.longitude),Ae(o.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return tm(n.arrayValue,e.arrayValue);case 14:return(function(i,o){let c=i.fields||{},u=o.fields||{},l=c[kr]?.arrayValue,h=u[kr]?.arrayValue,d=Be(l?.values?.length||0,h?.values?.length||0);return d!==0?d:tm(l,h)})(n.mapValue,e.mapValue);case 15:return(function(i,o){if(i===Za.mapValue&&o===Za.mapValue)return 0;if(i===Za.mapValue)return 1;if(o===Za.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),l=o.fields||{},h=Object.keys(l);u.sort(),h.sort();for(let d=0;d<u.length&&d<h.length;++d){let C=ao(u[d],h[d]);if(C!==0)return C;let y=It(c[u[d]],l[h[d]]);if(y!==0)return y}return Be(u.length,h.length)})(n.mapValue,e.mapValue);case 5:return Qm(n,e);case 12:return Ym(n,e);case 10:return Xm(n,e);default:throw Z(23264,{ve:t})}}function ho(n){let e;return e=tr(n)?n.mapValue.fields[dr].integerValue:n.integerValue||n.doubleValue,Ae(e)}function zm(n){return n.mapValue.fields[Fn].stringValue}function fo(n,e){if(Ht(n)||Ht(e))return Wm(n,e);let t=ho(n),r=ho(e);return isNaN(t)?isNaN(r)?0:-1:isNaN(r)?1:Be(t,r)}function Wm(n,e){let t=ZC(n),r=ZC(e);return t.ue()&&r.ue()?0:t.isNaN()?r.isNaN()?0:-1:r.isNaN()?1:t.compareTo(r)}function ZC(n){return Ht(n)?De.fromString(zm(n)):De.fromNumber(ho(n))}function em(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Be(n,e);let t=xn(n),r=xn(e),s=Be(t.seconds,r.seconds);return s!==0?s:Be(t.nanos,r.nanos)}function tm(n,e){let t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){let i=It(t[s],r[s]);if(i!==void 0&&i!==0)return i}return Be(t.length,r.length)}function Qm(n,e){let t=n.mapValue.fields?.[bn].mapValue?.fields?.[uo],r=e.mapValue.fields?.[bn].mapValue?.fields?.[uo],s=n.mapValue.fields?.[bn].mapValue?.fields?.[lo],i=e.mapValue.fields?.[bn].mapValue?.fields?.[lo],o=fo(t,r);return o!==0?o:fo(s,i)}function nm(n){if("bytesValue"in n)return{subtype:0,bytes:$t(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[Ks],r=t?.bytesValue;if(!r)throw new Error("Received incorrect value for BsonBinaryData");let s=$t(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],o=s.slice(1);return{subtype:i,bytes:ve.fromUint8Array(o)}}function $m(n,e){let t=nm(n),r=nm(e);return t.subtype!==r.subtype?t.subtype<r.subtype?-1:1:t.bytes.compareTo(r.bytes)}function Ym(n,e){let t=n.mapValue.fields,r=t?.[an]?.mapValue?.fields?.[qs]?.stringValue??"",s=t?.[an]?.mapValue?.fields?.[js]?.stringValue??"",i=e.mapValue.fields,o=i?.[an]?.mapValue?.fields?.[qs]?.stringValue??"",c=i?.[an]?.mapValue?.fields?.[js]?.stringValue??"",u=ao(r,o);return u!==0?u:Be(s,c)}function Xm(n,e){return ao(n.mapValue.fields?.[Vr]?.stringValue??"",e.mapValue.fields?.[Vr]?.stringValue??"")}function zs(n){return aB(n)}function aB(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=xn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return $t(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ne.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(let i of t.values||[])s?s=!1:r+=",",r+=aB(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let o of r)i?i=!1:s+=",",s+=`${o}:${aB(t.fields[o])}`;return s+"}"})(n.mapValue):Z(61005,{value:n})}function hc(n){switch(Ue(n)){case 0:case 2:return 4;case 3:return Ht(n)?16:8;case 4:case 11:return 16;case 6:let e=Go(n);return e?16+hc(e):16;case 7:return 2*n.stringValue.length;case 8:return"bytesValue"in n?$t(n.bytesValue).approximateByteSize():rm(n.mapValue);case 9:return n.referenceValue.length;case 13:return(function(r){return(r.values||[]).reduce((s,i)=>s+hc(i),0)})(n.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return rm(n.mapValue);default:throw Z(13486,{value:n})}}function rm(n){let e=0;return fr(n.fields,(t,r)=>{e+=t.length+hc(r)}),e}function nd(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function cn(n){return!!n&&"integerValue"in n}function un(n){return!!n&&"doubleValue"in n}function Ht(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return Lr(e)===1&&e[Fn]&&!!e[Fn].stringValue}function tr(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return Lr(e)===1&&e[dr]?.integerValue!==void 0}function Ln(n){return cn(n)||un(n)||!!n&&tr(n)||!!n&&Ht(n)}function Ws(n){return!!n&&"arrayValue"in n}function Rt(n){return!!n&&"nullValue"in n}function et(n){return!(!un(n)||!isNaN(Number(n.doubleValue)))||!(!Ht(n)||zm(n)!=="NaN")}function Or(n){return!!n&&"mapValue"in n}function rd(n){if(!n.mapValue?.fields)return de.we;let e=n.mapValue.fields,t=e[tu]?.stringValue;if(t&&XC[t])return XC[t];if(Lr(e)===1){let r=Object.keys(e);return Jm[r[0]]??de.we}return de.we}function cB(n){return(n?.mapValue?.fields||{})[tu]?.stringValue===nu}function uB(n){return(n?.mapValue?.fields||{})[kr]?.arrayValue}function eo(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return fr(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=eo(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=eo(n.arrayValue.values[t]);return e}return{...n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lt=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Or(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=eo(t)}setAll(e){let t=wt.emptyPath(),r={},s=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=eo(o):s.push(c.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){let t=this.field(e.popLast());Or(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Gt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Or(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){fr(t,(s,i)=>e[s]=i);for(let s of r)delete e[s]}clone(){return new n(eo(this.value))}};function Zm(n){let e=[];return fr(n.fields,(t,r)=>{let s=new wt([t]);if(Or(r)&&!(function(o){return iI.has(rd(o))})(r)){let i=Zm(r.mapValue).fields;if(i.length===0)e.push(s);else for(let o of i)e.push(s.child(o))}else e.push(s)}),new Vt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sd(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Hs(e)?"-0":e}}function Ls(n){return{integerValue:""+n}}function ru(n,e,t){return rI(e)?Ls(e):sd(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qs=class{constructor(){this._=void 0}};function oI(n,e,t){return n instanceof Mr?(function(s,i){let o={fields:{[Gm]:{stringValue:Um},[qm]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&eu(i)&&(i=Go(i)),i&&(o.fields[Hm]=i),{mapValue:o}})(t,e):n instanceof Ur?tE(n,e):n instanceof Gr?nE(n,e):n instanceof Hr?(function(s,i){let o=eE(s,i),c=sm(o)+sm(s.De);return Ht(o)||Ht(s.De)?{mapValue:{fields:{[Fn]:{stringValue:c.toString()}}}}:tr(o)?un(s.De)?{doubleValue:c}:cn(s.De)?{integerValue:c.toString()}:{mapValue:{fields:{[dr]:Ls(c)}}}:cn(o)&&(cn(s.De)||tr(s.De))?Ls(c):sd(s.serializer,c)})(n,e):n instanceof $s?(function(s,i){return!Ln(i)||et(s.De)?s.De:et(i)?i:fo(s.De,i)<0?s.De:i})(n,e):n instanceof Ys?(function(s,i){return!Ln(i)||et(s.De)?s.De:et(i)?i:fo(s.De,i)>0?s.De:i})(n,e):void 0}function aI(n,e,t){return n instanceof Ur?tE(n,e):n instanceof Gr?nE(n,e):t}function eE(n,e){return n instanceof Hr?Ln(e)?e:{integerValue:0}:null}var Mr=class extends Qs{},Ur=class extends Qs{constructor(e){super(),this.elements=e}};function tE(n,e){let t=rE(e);for(let r of n.elements)t.some(s=>Gt(s,r))||t.push(r);return{arrayValue:{values:t}}}var Gr=class extends Qs{constructor(e){super(),this.elements=e}};function nE(n,e){let t=rE(e);for(let r of n.elements)t=t.filter(s=>!Gt(s,r));return{arrayValue:{values:t}}}var po=class extends Qs{constructor(e,t){super(),this.serializer=e,this.De=t}},Hr=class extends po{},$s=class extends po{},Ys=class extends po{};function sm(n){return cn(n)?Ae(n.integerValue):un(n)?Ae(n.doubleValue):tr(n)?Ae(n.mapValue.fields[dr].integerValue):Ht(n)?parseFloat(n.mapValue.fields[Fn].stringValue):0}function rE(n){return Ws(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lB=class{constructor(e,t){this.field=e,this.transform=t}};function cI(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof Ur&&s instanceof Ur||r instanceof Gr&&s instanceof Gr?Us(r.elements,s.elements,Gt):r instanceof Hr&&s instanceof Hr||r instanceof $s&&s instanceof $s||r instanceof Ys&&s instanceof Ys?Gt(r.De,s.De):r instanceof Mr&&s instanceof Mr})(n.transform,e.transform)}var BB=class{constructor(e,t){this.version=e,this.transformResults=t}},St=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function ic(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Xs=class{};function sE(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Zs(n.key,St.none()):new qr(n.key,n.data,St.none());{let t=n.data,r=lt.empty(),s=new qe(wt.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new hn(n.key,r,new Vt(s.toArray()),St.none())}}function uI(n,e,t){n instanceof qr?(function(s,i,o){let c=s.value.clone(),u=om(s.fieldTransforms,i,o.transformResults);c.setAll(u),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof hn?(function(s,i,o){if(!ic(s.precondition,i))return void i.convertToUnknownDocument(o.version);let c=om(s.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(iE(s)),u.setAll(c),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(n,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function to(n,e,t,r){return n instanceof qr?(function(i,o,c,u){if(!ic(i.precondition,o))return c;let l=i.value.clone(),h=am(i.fieldTransforms,u,o);return l.setAll(h),o.convertToFoundDocument(o.version,l).setHasLocalMutations(),null})(n,e,t,r):n instanceof hn?(function(i,o,c,u){if(!ic(i.precondition,o))return c;let l=am(i.fieldTransforms,u,o),h=o.data;return h.setAll(iE(i)),h.setAll(l),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(n,e,t,r):(function(i,o,c){return ic(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function lI(n,e){let t=null;for(let r of n.fieldTransforms){let s=e.data.field(r.field),i=eE(r.transform,s||null);i!=null&&(t===null&&(t=lt.empty()),t.set(r.field,i))}return t||null}function im(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Us(r,s,(i,o)=>cI(i,o))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var qr=class extends Xs{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},hn=class extends Xs{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function iE(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function om(n,e,t){let r=new Map;Y(n.length===t.length,32656,{Ce:t.length,Fe:n.length});for(let s=0;s<t.length;s++){let i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,aI(o,c,t[s]))}return r}function am(n,e,t){let r=new Map;for(let s of n){let i=s.transform,o=t.data.field(s.field);r.set(s.field,oI(i,o,e))}return r}var Zs=class extends Xs{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},fc=class extends Xs{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jr=class{constructor(e,t){this.position=e,this.inclusive=t}};function cm(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){let i=e[s],o=n.position[s];if(i.field.isKeyField()?r=ne.comparator(ne.fromName(o.referenceValue),t.key):r=It(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function um(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Gt(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dc=class{},xe=class n extends dc{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new fB(e,t,r):t==="array-contains"?new gB(e,r):t==="in"?new CB(e,r):t==="not-in"?new mB(e,r):t==="array-contains-any"?new EB(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new dB(e,r):new pB(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(It(t,this.value)):t!==null&&Ue(this.value)===Ue(t)&&this.matchesComparison(It(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Z(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},qt=class n extends dc{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new n(e,t)}matches(e){return oE(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function oE(n){return n.op==="and"}function aE(n){return BI(n)&&oE(n)}function BI(n){for(let e of n.filters)if(e instanceof qt)return!1;return!0}function hB(n){if(n instanceof xe)return n.field.canonicalString()+n.op.toString()+zs(n.value);if(aE(n))return n.filters.map(e=>hB(e)).join(",");{let e=n.filters.map(t=>hB(t)).join(",");return`${n.op}(${e})`}}function cE(n,e){return n instanceof xe?(function(r,s){return s instanceof xe&&r.op===s.op&&r.field.isEqual(s.field)&&Gt(r.value,s.value)})(n,e):n instanceof qt?(function(r,s){return s instanceof qt&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,c)=>i&&cE(o,s.filters[c]),!0):!1})(n,e):void Z(19439)}function uE(n){return n instanceof xe?(function(t){return`${t.field.canonicalString()} ${t.op} ${zs(t.value)}`})(n):n instanceof qt?(function(t){return t.op.toString()+" {"+t.getFilters().map(uE).join(" ,")+"}"})(n):"Filter"}var fB=class extends xe{constructor(e,t,r){super(e,t,r),this.key=ne.fromName(r.referenceValue)}matches(e){let t=ne.comparator(e.key,this.key);return this.matchesComparison(t)}},dB=class extends xe{constructor(e,t){super(e,"in",t),this.keys=lE("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},pB=class extends xe{constructor(e,t){super(e,"not-in",t),this.keys=lE("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function lE(n,e){return(e.arrayValue?.values||[]).map(t=>ne.fromName(t.referenceValue))}var gB=class extends xe{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ws(t)&&Bo(t.arrayValue,this.value)}},CB=class extends xe{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Bo(this.value.arrayValue,t)}},mB=class extends xe{constructor(e,t){super(e,"not-in",t)}matches(e){if(Bo(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Bo(this.value.arrayValue,t)}},EB=class extends xe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ws(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>Bo(this.value.arrayValue,r))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function hI(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oe=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Se(0,0))}static max(){return new n(new Se(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ot=class n{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,oe.min(),oe.min(),oe.min(),lt.empty(),0)}static newFoundDocument(e,t,r,s){return new n(e,1,t,oe.min(),r,s,0)}static newNoDocument(e,t){return new n(e,2,t,oe.min(),oe.min(),lt.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,oe.min(),oe.min(),lt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(oe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=lt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=lt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=oe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var go=-1,pc=class{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}};pc.UNKNOWN_ID=-1;function fI(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=oe.fromTimestamp(r===1e9?new Se(t+1,0):new Se(t,r));return new Kr(s,ne.empty(),e)}function dI(n){return new Kr(n.readTime,n.key,go)}var Kr=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(oe.min(),ne.empty(),go)}static max(){return new n(oe.max(),ne.empty(),go)}};function pI(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ne.comparator(n.documentKey,e.documentKey),t!==0?t:Be(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _B=class{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.Me=null}};function lm(n,e=null,t=[],r=[],s=null,i=null,o=null){return new _B(n,e,t,r,s,i,o)}function BE(n){let e=ae(n);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>hB(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>(function(i){return i.field.canonicalString()+i.dir})(r)).join(","),Ho(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>zs(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>zs(r)).join(",")),e.Me=t}return e.Me}function hE(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!hI(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!cE(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!um(n.startAt,e.startAt)&&um(n.endAt,e.endAt)}function Rr(n){return!!n.isCorePipeline}function fE(n){return!!n.path&&ne.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rr=class{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=u,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function gI(n,e,t,r,s,i,o,c){return new rr(n,e,t,r,s,i,o,c)}function jo(n){return new rr(n)}function Bm(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function CI(n){return ne.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function id(n){return n.collectionGroup!==null}function ks(n){let e=ae(n);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new qe(wt.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(l=>{l.isInequality()&&(c=c.add(l.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new nr(i,r))}),t.has(wt.keyField().canonicalString())||e.Ne.push(new nr(wt.keyField(),r))}return e.Ne}function Bn(n){let e=ae(n);return e.Be||(e.Be=mI(e,ks(n))),e.Be}function mI(n,e){if(n.limitType==="F")return lm(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new nr(s.field,i)});let t=n.endAt?new jr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new jr(n.startAt.position,n.startAt.inclusive):null;return lm(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function su(n,e){let t=n.filters.concat([e]);return new rr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function dE(n,e){let t=n.explicitOrderBy.concat([e]);return new rr(n.path,n.collectionGroup,t,n.filters.slice(),n.limit,n.limitType,n.startAt,n.endAt)}function Co(n,e,t){return new rr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function EI(n,e){return hE(Bn(n),Bn(e))&&n.limitType===e.limitType}function no(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>uE(s)).join(", ")}]`),Ho(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>zs(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>zs(s)).join(",")),`Target(${r})`})(Bn(n))}; limitType=${n.limitType})`}function iu(n,e){return e.isFoundDocument()&&(function(r,s){let i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ne.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(let i of ks(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(let i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(o,c,u){let l=cm(o,c,u);return o.inclusive?l<=0:l<0})(r.startAt,ks(r),s)||r.endAt&&!(function(o,c,u){let l=cm(o,c,u);return o.inclusive?l>=0:l>0})(r.endAt,ks(r),s))})(n,e)}function od(n){return(e,t)=>{let r=!1;for(let s of ks(n)){let i=_I(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function _I(n,e,t){let r=n.field.isKeyField()?ne.comparator(e.key,t.key):(function(i,o,c){let u=o.data.field(i),l=c.data.field(i);return u!==null&&l!==null?It(u,l):Z(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return Z(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yB=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ve,ge;function pE(n){switch(n){case L.OK:return Z(64938);case L.CANCELLED:case L.UNKNOWN:case L.DEADLINE_EXCEEDED:case L.RESOURCE_EXHAUSTED:case L.INTERNAL:case L.UNAVAILABLE:case L.UNAUTHENTICATED:return!1;case L.INVALID_ARGUMENT:case L.NOT_FOUND:case L.ALREADY_EXISTS:case L.PERMISSION_DENIED:case L.FAILED_PRECONDITION:case L.ABORTED:case L.OUT_OF_RANGE:case L.UNIMPLEMENTED:case L.DATA_LOSS:return!0;default:return Z(15467,{code:n})}}function gE(n){if(n===void 0)return On("GRPC error has no .code"),L.UNKNOWN;switch(n){case Ve.OK:return L.OK;case Ve.CANCELLED:return L.CANCELLED;case Ve.UNKNOWN:return L.UNKNOWN;case Ve.DEADLINE_EXCEEDED:return L.DEADLINE_EXCEEDED;case Ve.RESOURCE_EXHAUSTED:return L.RESOURCE_EXHAUSTED;case Ve.INTERNAL:return L.INTERNAL;case Ve.UNAVAILABLE:return L.UNAVAILABLE;case Ve.UNAUTHENTICATED:return L.UNAUTHENTICATED;case Ve.INVALID_ARGUMENT:return L.INVALID_ARGUMENT;case Ve.NOT_FOUND:return L.NOT_FOUND;case Ve.ALREADY_EXISTS:return L.ALREADY_EXISTS;case Ve.PERMISSION_DENIED:return L.PERMISSION_DENIED;case Ve.FAILED_PRECONDITION:return L.FAILED_PRECONDITION;case Ve.ABORTED:return L.ABORTED;case Ve.OUT_OF_RANGE:return L.OUT_OF_RANGE;case Ve.UNIMPLEMENTED:return L.UNIMPLEMENTED;case Ve.DATA_LOSS:return L.DATA_LOSS;default:return Z(39323,{code:n})}}(ge=Ve||(Ve={}))[ge.OK=0]="OK",ge[ge.CANCELLED=1]="CANCELLED",ge[ge.UNKNOWN=2]="UNKNOWN",ge[ge.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ge[ge.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ge[ge.NOT_FOUND=5]="NOT_FOUND",ge[ge.ALREADY_EXISTS=6]="ALREADY_EXISTS",ge[ge.PERMISSION_DENIED=7]="PERMISSION_DENIED",ge[ge.UNAUTHENTICATED=16]="UNAUTHENTICATED",ge[ge.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ge[ge.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ge[ge.ABORTED=10]="ABORTED",ge[ge.OUT_OF_RANGE=11]="OUT_OF_RANGE",ge[ge.UNIMPLEMENTED=12]="UNIMPLEMENTED",ge[ge.INTERNAL=13]="INTERNAL",ge[ge.UNAVAILABLE=14]="UNAVAILABLE",ge[ge.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){fr(this.inner,(t,r)=>{for(let[s,i]of r)e(s,i)})}isEmpty(){return Lm(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yI=new Re(ne.comparator);function yt(){return yI}var CE=new Re(ne.comparator);function Ps(...n){let e=CE;for(let t of n)e=e.insert(t.key,t);return e}function mE(n){let e=CE;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function Yn(){return ro()}function EE(){return ro()}function ro(){return new kn(n=>n.toString(),(n,e)=>n.isEqual(e))}var wI=new Re(ne.comparator),DI=new qe(ne.comparator);function fe(...n){let e=DI;for(let t of n)e=e.add(t);return e}var II=new qe(Be);function TI(){return II}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var AI=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bI(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vI=new In([4294967295,4294967295],0);function hm(n){let e=bI().encode(n),t=new Fl;return t.update(e),new Uint8Array(t.digest())}function fm(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new In([t,r],0),new In([s,i],0)]}var wB=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Pr(`Invalid padding: ${t}`);if(r<0)throw new Pr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Pr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Pr(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=In.fromNumber(this.$e)}ke(e,t,r){let s=e.add(t.multiply(In.fromNumber(r)));return s.compare(vI)===1&&(s=new In([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=hm(e),[r,s]=fm(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(r,s,i);if(!this.Qe(o))return!1}return!0}static create(e,t,r){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new n(i,s,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.$e===0)return;let t=hm(e),[r,s]=fm(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(r,s,i);this.qe(o)}}qe(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Pr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mo=class n{constructor(e,t,r,s,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let s=new Map;return s.set(e,Eo.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(oe.min(),s,new Re(Be),yt(),yt(),fe())}},Eo=class n{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,fe(),fe(),fe())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vs=class{constructor(e,t,r,s){this.Ke=e,this.removedTargetIds=t,this.key=r,this.We=s}},gc=class{constructor(e,t){this.targetId=e,this.Ge=t}},Cc=class{constructor(e,t,r=ve.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}},mc=class{constructor(e){this.targetId=e,this.je=0,this.ze=dm(),this.He=ve.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=fe(),t=fe(),r=fe();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:Z(38017,{changeType:i})}}),new Eo(this.He,this.Je,e,t,r)}nt(){this.Ye=!1,this.ze=dm()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,Y(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},Yi="WatchChangeAggregator",DB=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=yt(),this.Et=ec(),this.ht=yt(),this.Tt=ec(),this.Pt=new Re(Be)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let r=this.ct.get(t);if(r)switch(e.state){case 0:this.dt(t)&&r.et(e.resumeToken);break;case 1:r._t(),r.Ze||r.nt(),r.et(e.resumeToken);break;case 2:r._t(),r.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(r.ot(),r.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),r.et(e.resumeToken));break;default:Z(56790,{state:e.state})}else W(Yi,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((r,s)=>{this.dt(s)&&t(s)})}gt(e){return Rr(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:fE(e)}yt(e){let t=e.targetId,r=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(r===0){let o=new ne(Rr(i)?Ee.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,o,Ot.newNoDocument(o,oe.min()))}else Y(r===1,20013,"Single document existence filter with count: "+r);else{let o=this.bt(t);if(o!==r){let c=this.St(e),u=c?this.xt(c,e,o):1;if(u!==0){this.ft(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}AI?.o((function(h,d,C,y,p){let b={localCacheCount:h,existenceFilterCount:d.count,databaseId:C.database,projectId:C.projectId},R=d.unchangedNames;return R&&(b.bloomFilter={applied:p===0,hashCount:R?.hashCount??0,bitmapLength:R?.bits?.bitmap?.length??0,padding:R?.bits?.padding??0,mightContain:M=>y?.mightContain(M)??!1}),b})(o,e.Ge,this.ut.vt(),c,u))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t,o,c;try{o=$t(r).toUint8Array()}catch(u){if(u instanceof lc)return Ut("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new wB(o,s,i)}catch(u){return Ut(u instanceof Pr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.$e===0?null:c}xt(e,t,r){return t.Ge.count===r-this.Dt(e,t.targetId)?0:2}Dt(e,t){let r=this.ut.getRemoteKeysForTarget(t),s=0;return r.forEach(i=>{let o=this.ut.vt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,o)=>{let c=this.wt(o);if(c){if(i.current&&this.gt(c.target)){let u=Rr(c.target)?Ee.fromString(c.target.getPipelineDocuments()[0]):c.target.path,l=new ne(u);this.Ft(l).has(o)||this.Ot(o,l)||this.At(o,l,Ot.newNoDocument(l,e))}i.Xe&&(t.set(o,i.tt()),i.nt())}});let r=fe();this.Tt.forEach((i,o)=>{let c=!0;o.forEachWhile(u=>{let l=this.wt(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.lt.forEach((i,o)=>o.setReadTime(e)),this.ht.forEach((i,o)=>o.setReadTime(e));let s=new mo(e,t,this.Pt,this.lt,this.ht,r);return this.lt=yt(),this.Et=ec(),this.ht=yt(),this.Tt=ec(),this.Pt=new Re(Be),s}Rt(e,t){let r=this.ct.get(e);if(!r||!this.dt(e))return void W(Yi,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;r.rt(t.key,s),Rr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,r){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),r&&(Rr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,r):this.lt=this.lt.insert(t,r))):W(Yi,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let r=t.tt();return this.ut.getRemoteKeysForTarget(e).size+r.addedDocuments.size-r.removedDocuments.size}st(e){let t=this.ct.get(e);t||(W(Yi,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new mc(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new qe(Be),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new qe(Be),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||W(Yi,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new mc(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function ec(){return new Re(ne.comparator)}function dm(){return new Re(ne.comparator)}var SI={asc:"ASCENDING",desc:"DESCENDING"},RI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},PI={and:"AND",or:"OR"},IB=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function TB(n,e){return n.useProto3Json||Ho(e)?e:{value:e}}function so(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function ad(n){let e=xn(n);return new Se(e.seconds,e.nanos)}function AB(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function oc(n,e){return so(n,e.toTimestamp())}function Pt(n){return Y(!!n,49232),oe.fromTimestamp(ad(n))}function cd(n,e){return bB(n,e).canonicalString()}function bB(n,e){let t=(function(s){return new Ee(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function _E(n){let e=Ee.fromString(n);return Y(AE(e),10190,{key:e.toString()}),e}function _o(n,e){return cd(n.databaseId,e.path)}function io(n,e){let t=_E(e);if(t.get(1)!==n.databaseId.projectId)throw new G(L.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new G(L.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ne(wE(t))}function yE(n,e){return cd(n.databaseId,e)}function NI(n){let e=_E(n);return e.length===4?Ee.emptyPath():wE(e)}function vB(n){return new Ee(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function wE(n){return Y(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function pm(n,e,t){return{name:_o(n,e),fields:t.value.mapValue.fields}}function OI(n,e){return"found"in e?(function(r,s){Y(!!s.found,43571),s.found.name,s.found.updateTime;let i=io(r,s.found.name),o=Pt(s.found.updateTime),c=s.found.createTime?Pt(s.found.createTime):oe.min(),u=new lt({mapValue:{fields:s.found.fields}});return Ot.newFoundDocument(i,o,c,u)})(n,e):"missing"in e?(function(r,s){Y(!!s.missing,3894),Y(!!s.readTime,22933);let i=io(r,s.missing),o=Pt(s.readTime);return Ot.newNoDocument(i,o)})(n,e):Z(7234,{result:e})}function xI(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:Z(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(Y(h===void 0||typeof h=="string",58123),ve.fromBase64String(h||"")):(Y(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),ve.fromUint8Array(h||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(l){let h=l.code===void 0?L.UNKNOWN:gE(l.code);return new G(h,l.message||"")})(o);t=new Cc(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let s=io(n,r.document.name),i=Pt(r.document.updateTime),o=r.document.createTime?Pt(r.document.createTime):oe.min(),c=new lt({mapValue:{fields:r.document.fields}}),u=Ot.newFoundDocument(s,i,o,c),l=r.targetIds||[],h=r.removedTargetIds||[];t=new Vs(l,h,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let s=io(n,r.document),i=r.readTime?Pt(r.readTime):oe.min(),o=Ot.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Vs([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let s=io(n,r.document),i=r.removedTargetIds||[];t=new Vs([],i,s,null)}else{if(!("filter"in e))return Z(11601,{Bt:e});{e.filter;let r=e.filter;r.targetId;let{count:s=0,unchangedNames:i}=r,o=new yB(s,i),c=r.targetId;t=new gc(c,o)}}return t}function DE(n,e){let t;if(e instanceof qr)t={update:pm(n,e.key,e.value)};else if(e instanceof Zs)t={delete:_o(n,e.key)};else if(e instanceof hn)t={update:pm(n,e.key,e.data),updateMask:jI(e.fieldMask)};else{if(!(e instanceof fc))return Z(16599,{Lt:e.type});t={verify:_o(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>(function(i,o){let c=o.transform;if(c instanceof Mr)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Ur)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Gr)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Hr)return{fieldPath:o.field.canonicalString(),increment:c.De};if(c instanceof $s)return{fieldPath:o.field.canonicalString(),minimum:c.De};if(c instanceof Ys)return{fieldPath:o.field.canonicalString(),maximum:c.De};throw Z(20930,{transform:o.transform})})(0,r))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:oc(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Z(27497)})(n,e.precondition)),t}function FI(n,e){return n&&n.length>0?(Y(e!==void 0,14353),n.map(t=>(function(s,i){let o=s.updateTime?Pt(s.updateTime):Pt(i);return o.isEqual(oe.min())&&(o=Pt(i)),new BB(o,s.transformResults||[])})(t,e))):[]}function LI(n,e){return{documents:[yE(n,e.path)]}}function kI(n,e){let t={structuredQuery:{}},r=e.path,s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=yE(n,s);let i=(function(l){if(l.length!==0)return TE(qt.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let o=(function(l){if(l.length!==0)return l.map(h=>(function(C){return{field:Ns(C.field),direction:GI(C.dir)}})(h))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=TB(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function VI(n){let e=NI(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,s=null;if(r>0){Y(r===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let C=IE(d);return C instanceof qt&&aE(C)?C.getFilters():[C]})(t.where));let o=[];t.orderBy&&(o=(function(d){return d.map(C=>(function(p){return new nr(Os(p.field),(function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(C))})(t.orderBy));let c=null;t.limit&&(c=(function(d){let C;return C=typeof d=="object"?d.value:d,Ho(C)?null:C})(t.limit));let u=null;t.startAt&&(u=(function(d){let C=!!d.before,y=d.values||[];return new jr(y,C)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let C=!d.before,y=d.values||[];return new jr(y,C)})(t.endAt)),gI(e,s,o,i,c,"F",u,l)}function MI(n,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function UI(n,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(n))}}}}function IE(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Os(t.unaryFilter.field);return xe.create(r,"==",{doubleValue:NaN});case"IS_NULL":let s=Os(t.unaryFilter.field);return xe.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Os(t.unaryFilter.field);return xe.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=Os(t.unaryFilter.field);return xe.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Z(61313);default:return Z(60726)}})(n):n.fieldFilter!==void 0?(function(t){return xe.create(Os(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Z(58110);default:return Z(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return qt.create(t.compositeFilter.filters.map(r=>IE(r)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Z(1026)}})(t.compositeFilter.op))})(n):Z(30097,{filter:n})}function GI(n){return SI[n]}function HI(n){return RI[n]}function qI(n){return PI[n]}function Ns(n){return{fieldPath:n.canonicalString()}}function Os(n){return wt.fromServerFormat(n.fieldPath)}function TE(n){return n instanceof xe?(function(t){if(t.op==="=="){if(et(t.value))return{unaryFilter:{field:Ns(t.field),op:"IS_NAN"}};if(Rt(t.value))return{unaryFilter:{field:Ns(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(et(t.value))return{unaryFilter:{field:Ns(t.field),op:"IS_NOT_NAN"}};if(Rt(t.value))return{unaryFilter:{field:Ns(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ns(t.field),op:HI(t.op),value:t.value}}})(n):n instanceof qt?(function(t){let r=t.getFilters().map(s=>TE(s));return r.length===1?r[0]:{compositeFilter:{op:qI(t.op),filters:r}}})(n):Z(54877,{filter:n})}function jI(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function AE(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function bE(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function yo(n,e){let t={fields:{}};return e.forEach((r,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=r._toProto(n)}),{mapValue:t}}function Ec(n){return{stringValue:n}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ou(n){return new IB(n,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ei=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ti=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xt=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new G(L.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(ve.fromBase64String(e),t)}catch(r){throw new G(L.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+r)}}static fromUint8Array(e,t=0){return new n(ve.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Uo(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};Xt._jsonSchemaVersion="firestore/bytes/1.0",Xt._jsonSchema={type:Fe("string",Xt._jsonSchemaVersion),bytes:Fe("string"),subtype:{...Fe("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ni=class{constructor(e){this.stringValue=e,this.value=De.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new G(L.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new wt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function vE(){return new Jr(on)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zr=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new G(L.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new G(L.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Be(this._lat,e._lat)||Be(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Uo(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Sn._jsonSchemaVersion="firestore/geoPoint/1.0",Sn._jsonSchema={type:Fe("string",Sn._jsonSchemaVersion),latitude:Fe("number"),longitude:Fe("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ri=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wr=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};Wr.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qr=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};Qr.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xe=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Xe.UNAUTHENTICATED=new Xe(null),Xe.GOOGLE_CREDENTIALS=new Xe("google-credentials-uid"),Xe.FIRST_PARTY=new Xe("first-party-uid"),Xe.MOCK_USER=new Xe("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _c=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},yc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Xe.UNAUTHENTICATED))}shutdown(){}},SB=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},wc=class{constructor(e){this.Qt=e,this.currentUser=Xe.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){Y(this.Kt===void 0,42304);let r=this.qt,s=u=>this.qt!==r?(r=this.qt,t(u)):Promise.resolve(),i=new Mt;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new Mt,e.enqueueRetryable(()=>s(this.currentUser))};let o=()=>{let u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{W("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),o())};this.Qt.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.Qt.getImmediate({optional:!0});u?c(u):(W("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Mt)}},0),o()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.qt!==e?(W("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Y(typeof r.accessToken=="string",31837,{Gt:r}),new _c(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return Y(e===null||typeof e=="string",2055,{jt:e}),new Xe(e)}},RB=class{constructor(e,t,r){this.zt=e,this.Ht=t,this.Jt=r,this.type="FirstParty",this.user=Xe.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},PB=class{constructor(e,t,r){this.zt=e,this.Ht=t,this.Jt=r}getToken(){return Promise.resolve(new RB(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Xe.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Dc=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ic=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,mt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){Y(this.Kt===void 0,3512);let r=i=>{if(i.error!=null)return W("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let o=i.token!==this.en;return this.en=i.token,W("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>r(i))};let s=i=>{W("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):W("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Dc(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(Y(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new Dc(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function SE(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NB=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gm="ConnectivityMonitor",Tc=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){W(gm,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){W(gm,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tc=null;function OB(){return tc===null?tc=(function(){return 268435456+Math.round(2147483648*Math.random())})():tc++,"0x"+tc.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zl="RestConnection",KI={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},xB=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${r}/databases/${s}`,this.In=this.databaseId.database===Bc?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Rn(e,t,r,s,i){let o=OB(),c=this.An(e,t.toUriEncodedString());W(Zl,`Sending RPC '${e}' ${o}:`,c,r);let u={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(u,s,i);let{host:l}=new URL(c),h=Is(l);return this.dn(e,c,u,r,h).then(d=>(W(Zl,`Received RPC '${e}' ${o}: `,d),d),d=>{throw Ut(Zl,`RPC '${e}' ${o} failed with error: `,d,"url: ",c,"request:",r),d})}fn(e,t,r,s,i,o){return this.Rn(e,t,r,s,i)}Vn(e,t,r){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+di})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let r=KI[e],s=`${this.Tn}/v1/${t}:${r}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FB=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ut="WebChannelConnection",Xi=(n,e,t)=>{n.listen(e,r=>{try{t(r)}catch(s){setTimeout(()=>{throw s},0)}})},Ac=class n extends xB{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!n.Bn){let e=Ml();Xi(e,Vl.STAT_EVENT,t=>{t.stat===Ha.PROXY?W(ut,"STAT_EVENT: detected buffering proxy"):t.stat===Ha.NOPROXY&&W(ut,"STAT_EVENT: detected no buffering proxy")}),n.Bn=!0}}dn(e,t,r,s,i){let o=OB();return new Promise((c,u)=>{let l=new Ll;l.setWithCredentials(!0),l.listenOnce(kl.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Ki.NO_ERROR:let d=l.getResponseJson();W(ut,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(d)),c(d);break;case Ki.TIMEOUT:W(ut,`RPC '${e}' ${o} timed out`),u(new G(L.DEADLINE_EXCEEDED,"Request time out"));break;case Ki.HTTP_ERROR:let C=l.getStatus();if(W(ut,`RPC '${e}' ${o} failed with status:`,C,"response text:",l.getResponseText()),C>0){let y=l.getResponseJson();Array.isArray(y)&&(y=y[0]);let p=y?.error;if(p&&p.status&&p.message){let b=(function(M){let K=M.toLowerCase().replace(/_/g,"-");return Object.values(L).indexOf(K)>=0?K:L.UNKNOWN})(p.status);u(new G(b,p.message))}else u(new G(L.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new G(L.UNAVAILABLE,"Connection failed."));break;default:Z(9055,{Ln:e,streamId:o,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{W(ut,`RPC '${e}' ${o} completed.`)}});let h=JSON.stringify(s);W(ut,`RPC '${e}' ${o} sending request:`,s),l.send(t,"POST",h,r,15)})}kn(e,t,r){let s=OB(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Vn(c.initMessageHeaders,t,r),c.encodeInitMessageHeaders=!0;let l=i.join("");W(ut,`Creating RPC '${e}' stream ${s}: ${l}`,c);let h=o.createWebChannel(l,c);this.Qn(h);let d=!1,C=!1,y=new FB({mn:p=>{C?W(ut,`Not sending because RPC '${e}' stream ${s} is closed:`,p):(d||(W(ut,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),W(ut,`RPC '${e}' stream ${s} sending:`,p),h.send(p))},pn:()=>h.close()});return Xi(h,Ts.EventType.OPEN,()=>{C||(W(ut,`RPC '${e}' stream ${s} transport opened.`),y.Dn())}),Xi(h,Ts.EventType.CLOSE,()=>{C||(C=!0,W(ut,`RPC '${e}' stream ${s} transport closed`),y.Fn(),this.qn(h))}),Xi(h,Ts.EventType.ERROR,p=>{C||(C=!0,Ut(ut,`RPC '${e}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),y.Fn(new G(L.UNAVAILABLE,"The operation could not be completed")))}),Xi(h,Ts.EventType.MESSAGE,p=>{if(!C){let b=p.data[0];Y(!!b,16349);let R=b,M=R?.error||R[0]?.error;if(M){W(ut,`RPC '${e}' stream ${s} received error:`,M);let K=M.status,Q=(function(me){let A=Ve[me];if(A!==void 0)return gE(A)})(K),ie=M.message;K==="NOT_FOUND"&&ie.includes("database")&&ie.includes("does not exist")&&ie.includes(this.databaseId.database)&&Ut(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Q===void 0&&(Q=L.INTERNAL,ie="Unknown error status: "+K+" with message "+M.message),C=!0,y.Fn(new G(Q,ie)),h.close()}else W(ut,`RPC '${e}' stream ${s} received:`,b),y.On(b)}}),n.Nn(),setTimeout(()=>{y.Cn()},0),y}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,r){super.Vn(e,t,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Ul()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JI(n){return new Ac(n)}Ac.Bn=!1;var wo=class{constructor(e,t,r=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=r,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),r=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-r);s>0&&W("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cm="PersistentStream",bc=class{constructor(e,t,r,s,i,o,c,u){this.Kn=e,this.tr=r,this.nr=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new wo(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===L.RESOURCE_EXHAUSTED?(On(t.toString()),On("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===L.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.rr===t&&this.dr(r,s)},r=>{e(()=>{let s=new G(L.UNKNOWN,"Fetching auth token failed: "+r.message);return this.mr(s)})})}dr(e,t){let r=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{r(()=>this.listener.gn())}),this.stream.wn(()=>{r(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{r(()=>this.mr(s))}),this.stream.onMessage(s=>{r(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return W(Cm,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(W(Cm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},LB=class extends bc{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=xI(this.serializer,e),r=(function(i){if(!("targetChange"in i))return oe.min();let o=i.targetChange;return o.targetIds&&o.targetIds.length?oe.min():o.readTime?Pt(o.readTime):oe.min()})(e);return this.listener.yr(t,r)}wr(e){let t={};t.database=vB(this.serializer),t.addTarget=(function(i,o){let c,u=o.target;if(c=Rr(u)?{pipelineQuery:UI(i,u)}:fE(u)?{documents:LI(i,u)}:{query:kI(i,u).$t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=AB(i,o.resumeToken);let l=TB(i,o.expectedCount);l!==null&&(c.expectedCount=l)}else if(o.snapshotVersion.compareTo(oe.min())>0){c.readTime=so(i,o.snapshotVersion.toTimestamp());let l=TB(i,o.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let r=MI(this.serializer,e);r&&(t.labels=r),this.Pr(t)}br(e){let t={};t.database=vB(this.serializer),t.removeTarget=e,this.Pr(t)}},kB=class extends bc{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return Y(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Y(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){Y(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=FI(e.writeResults,e.commitTime),r=Pt(e.commitTime);return this.listener.Cr(r,t)}Fr(){let e={};e.database=vB(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>DE(this.serializer,r))};this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var VB=class{},MB=class extends VB{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new G(L.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,r,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Rn(e,bB(t,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new G(L.UNKNOWN,i.toString())})}fn(e,t,r,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.fn(e,bB(t,r),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new G(L.UNKNOWN,o.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function zI(n,e,t,r){return new MB(n,e,t,r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var WI="ComponentProvider",mm=new Map;function QI(n,e,t,r,s){return new iB(n,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,SE(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,r,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Em={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},RE=41943040,kt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};kt.DEFAULT_COLLECTION_PERCENTILE=10,kt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,kt.DEFAULT=new kt(RE,kt.DEFAULT_COLLECTION_PERCENTILE,kt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),kt.DISABLED=new kt(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var si=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.Nr(r),this.Br=r=>t.writeSequenceNumber(r))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};si.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $I="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",UB=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pi(n){if(n.code!==L.FAILED_PRECONDITION||n.message!==$I)throw n;W("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Z(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&t()},u=>r(u))}),o=!0,i===s&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(s=>s?n.resolve(s):r());return t}static forEach(e,t){let r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new n((r,s)=>{let i=e.length,o=new Array(i),c=0;for(let u=0;u<i;u++){let l=u;t(e[l]).next(h=>{o[l]=h,++c,c===i&&r(o)},h=>s(h))}})}static doWhile(e,t){return new n((r,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YI(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function gi(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _m="LruGarbageCollector",XI=1048576;function ym([n,e],[t,r]){let s=Be(n,t);return s===0?Be(e,r):s}var GB=class{constructor(e){this.ui=e,this.buffer=new qe(ym),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();ym(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},HB=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){W(_m,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){gi(t)?W(_m,"Ignoring IndexedDB error during garbage collection: ",t):await pi(t)}await this.Ti(3e5)})}},qB=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return U.resolve(si.Lr);let r=new GB(t);return this.Pi.forEachTarget(e,s=>r.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>r.Ei(s))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Pi.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(W("LruGarbageCollector","Garbage collection skipped; disabled"),U.resolve(Em)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(W("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Em):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let r,s,i,o,c,u,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(W("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,o=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(r=d,c=Date.now(),this.removeTargets(e,r,t))).next(d=>(i=d,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(d=>(l=Date.now(),Ss()<=he.DEBUG&&W("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${d} documents in `+(l-u)+`ms
Total Duration: ${l-h}ms`),U.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function ZI(n,e){return new qB(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PE="firestore.googleapis.com",wm=!0,vc=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new G(L.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=PE,this.ssl=wm}else this.host=e.host,this.ssl=e.ssl??wm;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=RE;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<XI)throw new G(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(Vm("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=SE(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new G(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new G(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new G(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new G(L.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(r,s){if(r===s)return!0;if(!r||!s)return!1;let i=Object.keys(r),o=Object.keys(s);if(i.length!==o.length)return!1;for(let c of i)if(r[c]!==s[c])return!1;return!0})(this._customHeaders,e._customHeaders)}},au=class{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new vc({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new G(L.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new G(L.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new vc(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new yc;switch(r.type){case"firstParty":return new PB(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new G(L.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=mm.get(t);r&&(W(WI,"Removing Datastore"),mm.delete(t),r.terminate())})(this),Promise.resolve()}};function NE(n,e,t,r={}){n=jt(n,au);let s=Is(e),i=n._getSettings(),o={...i,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;s&&Cl(`https://${c}`),i.host!==PE&&i.host!==c&&Ut("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...i,host:c,ssl:s,emulatorOptions:r};if(!wn(u,o)&&(n._setSettings(u),r.mockUserToken)){let l,h;if(typeof r.mockUserToken=="string")l=r.mockUserToken,h=Xe.MOCK_USER;else{l=Tg(r.mockUserToken,n._app?.options.projectId);let d=r.mockUserToken.sub||r.mockUserToken.user_id;if(!d)throw new G(L.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new Xe(d)}n._authCredentials=new SB(new _c(l,h))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fn=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Le=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Rn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Uo(t,n._jsonSchema))return new n(e,r||null,new ne(Ee.fromString(t.referencePath)))}};Le._jsonSchemaVersion="firestore/documentReference/1.0",Le._jsonSchema={type:Fe("string",Le._jsonSchemaVersion),referencePath:Fe("string")};var Rn=class n extends fn{constructor(e,t,r){super(e,t,jo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Le(this.firestore,null,new ne(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Ci(n,e,...t){if(n=Ne(n),km("collection","path",e),n instanceof au){let r=Ee.fromString(e,...t);return QC(r),new Rn(n,null,r)}{if(!(n instanceof Le||n instanceof Rn))throw new G(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ee.fromString(e,...t));return QC(r),new Rn(n.firestore,null,r)}}function Kt(n,e,...t){if(n=Ne(n),arguments.length===1&&(e=Ms.newId()),km("doc","path",e),n instanceof au){let r=Ee.fromString(e,...t);return WC(r),new Le(n,null,new ne(r))}{if(!(n instanceof Le||n instanceof Rn))throw new G(L.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ee.fromString(e,...t));return WC(r),new Le(n.firestore,n instanceof Rn?n.converter:null,new ne(r))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ii=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nt=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Uo(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new G(L.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Nt._jsonSchemaVersion="firestore/vectorValue/1.0",Nt._jsonSchema={type:Fe("string",Nt._jsonSchemaVersion),vectorValues:Fe("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eT=/^__.*__$/,jB=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new hn(e,this.data,this.fieldMask,t,this.fieldTransforms):new qr(e,this.data,t,this.fieldTransforms)}},Sc=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new hn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function OE(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z(40011,{dataSource:n})}}var KB=class n{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Pc(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(OE(this.dataSource)&&eT.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},JB=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ou(e)}createContext(e,t,r,s=!1){return new KB({dataSource:e,methodName:t,targetDoc:r,path:wt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function cu(n){let e=n._freezeSettings(),t=ou(n._databaseId);return new JB(n._databaseId,!!e.ignoreUndefinedProperties,t)}function ud(n,e,t,r,s,i={}){let o=n.createContext(i.merge||i.mergeFields?2:0,e,t,s);ld("Data must be an object, but it was:",o,r);let c=kE(r,o),u,l;if(i.merge)u=new Vt(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){let h=[];for(let d of i.mergeFields){let C=ir(e,d,t);if(!o.contains(C))throw new G(L.INVALID_ARGUMENT,`Field '${C}' is specified in your field mask but missing from your input data.`);UE(h,C)||h.push(C)}u=new Vt(h),l=o.fieldTransforms.filter(d=>u.covers(d.field))}else u=null,l=o.fieldTransforms;return new jB(new lt(c),u,l)}var Rc=class n extends zr{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var zB=class n extends zr{_toFieldTransform(e){return new lB(e.path,new Mr)}isEqual(e){return e instanceof n}};function xE(n,e,t,r){let s=n.createContext(1,e,t);ld("Data must be an object, but it was:",s,r);let i=[],o=lt.empty();fr(r,(u,l)=>{let h=Bd(e,u,t);l=Ne(l);let d=s.childContextForFieldPath(h);if(l instanceof Rc)i.push(h);else{let C=sr(l,d);C!=null&&(i.push(h),o.set(h,C))}});let c=new Vt(i);return new Sc(o,c,s.fieldTransforms)}function FE(n,e,t,r,s,i){let o=n.createContext(1,e,t),c=[ir(e,r,t)],u=[s];if(i.length%2!=0)throw new G(L.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let C=0;C<i.length;C+=2)c.push(ir(e,i[C])),u.push(i[C+1]);let l=[],h=lt.empty();for(let C=c.length-1;C>=0;--C)if(!UE(l,c[C])){let y=c[C],p=u[C];p=Ne(p);let b=o.childContextForFieldPath(y);if(p instanceof Rc)l.push(y);else{let R=sr(p,b);R!=null&&(l.push(y),h.set(y,R))}}let d=new Vt(l);return new Sc(h,d,o.fieldTransforms)}function LE(n,e,t,r=!1){return sr(t,n.createContext(r?4:3,e))}function sr(n,e,t){if(ME(n=Ne(n)))return ld("Unsupported field value:",e,n),kE(n,e);if(n instanceof zr)return(function(s,i){if(!OE(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let o=[],c=0;for(let u of s){let l=sr(u,i.childContextForArray(c));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),c++}return{arrayValue:{values:o}}})(n,e)}return(function(s,i,o){if((s=Ne(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return ru(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let c=Se.fromDate(s);return{timestampValue:so(i.serializer,c)}}if(s instanceof Se){let c=new Se(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:so(i.serializer,c)}}if(VE(s)){let c=Se.fromInstant(s),u=new Se(c.seconds,1e3*Math.floor(c.nanoseconds/1e3));return{timestampValue:so(i.serializer,u)}}if(s instanceof Sn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Xt)return s.subtype===0?{bytesValue:AB(i.serializer,s._byteString)}:(function(u,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[Ks]:{bytesValue:AB(u,ve.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof Le){let c=i.databaseId,u=s.firestore._databaseId;if(!u.isEqual(c))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${c.projectId}/${c.database}`);return{referenceValue:cd(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Nt)return(function(u,l){let h=u instanceof Nt?u.toArray():u;return{mapValue:{fields:{[tu]:{stringValue:nu},[kr]:{arrayValue:{values:h.map(C=>{if(typeof C!="number")throw l.createError("VectorValues must only contain numeric values.");return sd(l.serializer,C)})}}}}}})(s,i);if(s instanceof ii)return(function(u){return{mapValue:{fields:{[an]:{mapValue:{fields:{[qs]:{stringValue:u.pattern},[js]:{stringValue:u.options}}}}}}}})(s);if(s instanceof ei)return(function(u){return{mapValue:{fields:{[Vr]:{stringValue:u.value}}}}})(s);if(s instanceof ri)return(function(u){return{mapValue:{fields:{[dr]:Ls(u.value)}}}})(s);if(s instanceof ni)return(function(u){return{mapValue:{fields:{[Fn]:{stringValue:u.stringValue}}}}})(s);if(s instanceof ti)return(function(u){return{mapValue:{fields:{[bn]:{mapValue:{fields:{[uo]:Ls(u.seconds),[lo]:Ls(u.increment)}}}}}}})(s);if(s instanceof Qr)return(function(){return{mapValue:{fields:{[td]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof Wr)return(function(){return{mapValue:{fields:{[qo]:{nullValue:"NULL_VALUE"}}}}})();if(bE(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Mo(s)}`)})(n,e)}function kE(n,e){let t={};return Lm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):fr(n,(r,s)=>{let i=sr(s,e.childContextForField(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function VE(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function ME(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Se||n instanceof Sn||n instanceof Xt||n instanceof Le||n instanceof zr||n instanceof Nt||n instanceof Qr||n instanceof Wr||n instanceof ri||n instanceof ni||n instanceof ii||n instanceof ei||n instanceof ti||VE(n)||bE(n))}function ld(n,e,t){if(!ME(t)||!Vo(t)){let r=Mo(t);throw r==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+r)}}function ir(n,e,t){if((e=Ne(e))instanceof Jr)return e._internalPath;if(typeof e=="string")return Bd(n,e);throw Pc("Field path arguments must be of type string or ",n,!1,void 0,t)}var tT=new RegExp("[~\\*/\\[\\]]");function Bd(n,e,t){if(e.search(tT)>=0)throw Pc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Jr(...e.split("."))._internalPath}catch{throw Pc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Pc(n,e,t,r,s){let i=r&&!r.isEmpty(),o=s!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${r}`),o&&(u+=` in document ${s}`),u+=")"),new G(L.INVALID_ARGUMENT,c+n+u)}function UE(n,e){return n.some(t=>t.isEqual(e))}function GE(n){return typeof n._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bt=class n{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let r=lt.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let o=e[s],c;i.nestedOptions&&Vo(o)?c={mapValue:{fields:new n(i.nestedOptions).getOptionsProto(t,o)}}:o&&(c=sr(o,t)??void 0),c&&r.set(wt.fromServerFormat(i.serverName),c)}}return r}getOptionsProto(e,t,r){let s=this._getKnownOptions(t,e);if(r){let i=new Map(Fm(r,(o,c)=>[wt.fromServerFormat(c),o!==void 0?sr(o,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nT(n){return typeof n=="object"&&n!==null&&!!("nullValue"in n&&(n.nullValue===null||n.nullValue==="NULL_VALUE")||"booleanValue"in n&&(n.booleanValue===null||typeof n.booleanValue=="boolean")||"integerValue"in n&&(n.integerValue===null||typeof n.integerValue=="number"||typeof n.integerValue=="string")||"doubleValue"in n&&(n.doubleValue===null||typeof n.doubleValue=="number")||"timestampValue"in n&&(n.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(n.timestampValue))||"stringValue"in n&&(n.stringValue===null||typeof n.stringValue=="string")||"bytesValue"in n&&(n.bytesValue===null||n.bytesValue instanceof Uint8Array)||"referenceValue"in n&&(n.referenceValue===null||typeof n.referenceValue=="string")||"geoPointValue"in n&&(n.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(n.geoPointValue))||"arrayValue"in n&&(n.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(n.arrayValue))||"mapValue"in n&&(n.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Vo(t.fields))})(n.mapValue))||"fieldReferenceValue"in n&&(n.fieldReferenceValue===null||typeof n.fieldReferenceValue=="string")||"functionValue"in n&&(n.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(n.functionValue))||"pipelineValue"in n&&(n.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(n.pipelineValue)))}function Ko(){return new zB("serverTimestamp")}function HE(n){return new Nt(n)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H(n){let e;return n instanceof dn?n:(e=Vo(n)?sT(n):n instanceof Array?iT(n):qE(n,void 0),e)}function eB(n){if(n instanceof dn)return n;if(n instanceof Nt)return Do(n);if(Array.isArray(n))return Do(HE(n));throw new Error("Unsupported value: "+typeof n)}function uu(n){return Km(n)?ac(n):H(n)}var dn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new F("add",[this,H(e)],"add")}asBoolean(){if(this instanceof ar)return this;if(this instanceof oi)return new Oc(this);if(this instanceof or)return new $B(this);if(this instanceof F)return new Nc(this);throw new G("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new F("subtract",[this,H(e)],"subtract")}multiply(e){return new F("multiply",[this,H(e)],"multiply")}divide(e){return new F("divide",[this,H(e)],"divide")}mod(e){return new F("mod",[this,H(e)],"mod")}equal(e){return new F("equal",[this,H(e)],"equal").asBoolean()}notEqual(e){return new F("not_equal",[this,H(e)],"notEqual").asBoolean()}lessThan(e){return new F("less_than",[this,H(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new F("less_than_or_equal",[this,H(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new F("greater_than",[this,H(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new F("greater_than_or_equal",[this,H(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let r=[e,...t].map(s=>H(s));return new F("array_concat",[this,...r],"arrayConcat")}arrayContains(e){return new F("array_contains",[this,H(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new Nr(e.map(H),"arrayContainsAll"):e;return new F("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new Nr(e.map(H),"arrayContainsAny"):e;return new F("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new F("array_reverse",[this])}arrayLength(){return new F("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new Nr(e.map(H),"equalAny"):e;return new F("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new Nr(e.map(H),"notEqualAny"):e;return new F("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new F("exists",[this],"exists").asBoolean()}charLength(){return new F("char_length",[this],"charLength")}like(e){return new F("like",[this,H(e)],"like").asBoolean()}regexContains(e){return new F("regex_contains",[this,H(e)],"regexContains").asBoolean()}regexFind(e){return new F("regex_find",[this,H(e)],"regexFind")}regexFindAll(e){return new F("regex_find_all",[this,H(e)],"regexFindAll")}regexMatch(e){return new F("regex_match",[this,H(e)],"regexMatch").asBoolean()}stringContains(e){return new F("string_contains",[this,H(e)],"stringContains").asBoolean()}startsWith(e){return new F("starts_with",[this,H(e)],"startsWith").asBoolean()}endsWith(e){return new F("ends_with",[this,H(e)],"endsWith").asBoolean()}toLower(){return new F("to_lower",[this],"toLower")}toUpper(){return new F("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(H(e)),new F("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(H(e)),new F("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(H(e)),new F("rtrim",t,"rtrim")}type(){return new F("type",[this])}isType(e){return new F("is_type",[this,Do(e)],"isType").asBoolean()}stringConcat(e,...t){let r=[e,...t].map(H);return new F("string_concat",[this,...r],"stringConcat")}stringIndexOf(e){return new F("string_index_of",[this,H(e)],"stringIndexOf")}stringRepeat(e){return new F("string_repeat",[this,H(e)],"stringRepeat")}stringReplaceAll(e,t){return new F("string_replace_all",[this,H(e),H(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new F("string_replace_one",[this,H(e),H(t)],"stringReplaceOne")}concat(e,...t){let r=[e,...t].map(H);return new F("concat",[this,...r],"concat")}reverse(){return new F("reverse",[this],"reverse")}arrayFilter(e,t){return new F("array_filter",[this,H(e),t],"arrayFilter")}arrayTransform(e,t){return new F("array_transform",[this,H(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,r){return new F("array_transform",[this,H(e),H(t),r],"arrayTransformWithIndex")}arraySlice(e,t){let r=[this,H(e)];return t!==void 0&&r.push(H(t)),new F("array_slice",r,"arraySlice")}arrayFirst(){return new F("array_first",[this],"arrayFirst")}arrayFirstN(e){return new F("array_first_n",[this,H(e)],"arrayFirstN")}arrayLast(){return new F("array_last",[this],"arrayLast")}arrayLastN(e){return new F("array_last_n",[this,H(e)],"arrayLastN")}arrayMaximum(){return new F("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new F("maximum_n",[this,H(e)],"arrayMaximumN")}arrayMinimum(){return new F("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new F("minimum_n",[this,H(e)],"arrayMinimumN")}arrayIndexOf(e){return new F("array_index_of",[this,H(e),H("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new F("array_index_of",[this,H(e),H("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new F("array_index_of_all",[this,H(e)],"arrayIndexOfAll")}byteLength(){return new F("byte_length",[this],"byteLength")}ceil(){return new F("ceil",[this])}floor(){return new F("floor",[this])}abs(){return new F("abs",[this])}exp(){return new F("exp",[this])}mapGet(e){return new F("map_get",[this,Do(e)],"mapGet")}mapSet(e,t,...r){let s=[this,H(e),H(t),...r.map(H)];return new F("map_set",s,"mapSet")}mapKeys(){return new F("map_keys",[this],"mapKeys")}mapValues(){return new F("map_values",[this],"mapValues")}mapEntries(){return new F("map_entries",[this],"mapEntries")}getField(e){return new F("get_field",[this,H(e)],"get_field")}count(){return vt._create("count",[this],"count")}sum(){return vt._create("sum",[this],"sum")}average(){return vt._create("average",[this],"average")}minimum(){return vt._create("minimum",[this],"minimum")}maximum(){return vt._create("maximum",[this],"maximum")}first(){return vt._create("first",[this],"first")}last(){return vt._create("last",[this],"last")}arrayAgg(){return vt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return vt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return vt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let r=[e,...t];return new F("maximum",[this,...r.map(H)],"logicalMaximum")}logicalMinimum(e,...t){let r=[e,...t];return new F("minimum",[this,...r.map(H)],"minimum")}vectorLength(){return new F("vector_length",[this],"vectorLength")}cosineDistance(e){return new F("cosine_distance",[this,eB(e)],"cosineDistance")}dotProduct(e){return new F("dot_product",[this,eB(e)],"dotProduct")}euclideanDistance(e){return new F("euclidean_distance",[this,eB(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new F("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new F("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new F("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new F("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new F("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new F("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new F("timestamp_add",[this,H(e),H(t)],"timestampAdd")}timestampSubtract(e,t){return new F("timestamp_subtract",[this,H(e),H(t)],"timestampSubtract")}timestampDiff(e,t){return new F("timestamp_diff",[this,uu(e),H(t)],"timestampDiff")}timestampExtract(e,t){let r=[this,H(e)];return t&&r.push(H(t)),new F("timestamp_extract",r,"timestampExtract")}documentId(){return new F("document_id",[this],"documentId")}parent(){return new F("parent",[this],"parent")}substring(e,t){let r=H(e);return new F("substring",t===void 0?[this,r]:[this,r,H(t)],"substring")}arrayGet(e){return new F("array_get",[this,H(e)],"arrayGet")}isError(){return new F("is_error",[this],"isError").asBoolean()}ifError(e){let t=new F("if_error",[this,H(e)],"ifError");return e instanceof ar?t.asBoolean():t}isAbsent(){return new F("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new F("map_remove",[this,H(e)],"mapRemove")}mapMerge(e,...t){let r=H(e),s=t.map(H);return new F("map_merge",[this,r,...s],"mapMerge")}pow(e){return new F("pow",[this,H(e)])}trunc(e){return e===void 0?new F("trunc",[this]):new F("trunc",[this,H(e)],"trunc")}round(e){return e===void 0?new F("round",[this]):new F("round",[this,H(e)],"round")}collectionId(){return new F("collection_id",[this])}length(){return new F("length",[this])}ln(){return new F("ln",[this])}sqrt(){return new F("sqrt",[this])}stringReverse(){return new F("string_reverse",[this])}ifAbsent(e){return new F("if_absent",[this,H(e)],"ifAbsent")}ifNull(e){return new F("if_null",[this,H(e)],"ifNull")}coalesce(e,...t){return new F("coalesce",[this,H(e),...t.map(H)],"coalesce")}join(e){return new F("join",[this,H(e)],"join")}log10(){return new F("log10",[this])}arraySum(){return new F("sum",[this])}split(e){return new F("split",[this,H(e)])}timestampTruncate(e,t){let r=[this,H(e)];return t&&r.push(H(t)),new F("timestamp_trunc",r)}ascending(){return oT(this)}descending(){return aT(this)}as(e){return new QB(this,e,"as")}},vt=class n{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,r){let s=new n(e,t);return s._methodName=r,s}as(e){return new WB(this,e,"as")}over(e){return new XB(this.name,this.params,new YB(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},WB=class{constructor(e,t,r){this.aggregate=e,this.alias=t,this._methodName=r}_readUserData(e){this.aggregate._readUserData(e)}},QB=class{constructor(e,t,r){this.expr=e,this.alias=t,this._methodName=r,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},Nr=class extends dn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},or=class extends dn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new F("geo_distance",[this,H(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function ac(n){return rT(n,"field")}function rT(n,e){return new or(typeof n=="string"?on===n?vE()._internalPath:ir("field",n):n._internalPath,e)}var oi=class n extends dn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new n(e,void 0);return t._protoValue=e,t}_toProto(e){return Y(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,nT(this._protoValue)||(this._protoValue=sr(this.value,e))}};function Do(n,e){return qE(n,"constant")}function qE(n,e){let t=new oi(n,e);return typeof n=="boolean"?new Oc(t):t}var F=class extends dn{constructor(e,t,r,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,r!==void 0&&(this._methodName=r),s!==void 0&&(this._options=s)}get _optionsUtil(){return new Bt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},ar=class n extends dn{get _methodName(){return this._expr._methodName}countIf(){return vt._create("count_if",[this],"countIf")}not(){return new F("not",[this],"not").asBoolean()}conditional(e,t){return new F("conditional",[this,e,t],"conditional")}ifError(e){let t=H(e),r=new F("if_error",[this,t],"ifError");return t instanceof n?r.asBoolean():r}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},Nc=class extends ar{constructor(e){super(),this._expr=e,this.expressionType="Function"}},Oc=class extends ar{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},$B=class extends ar{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function sT(n,e){let t=[];for(let r in n)if(Object.prototype.hasOwnProperty.call(n,r)){let s=n[r];t.push(Do(r)),t.push(H(s))}return new F("map",t,"map")}function iT(n){return(function(t,r){return new F("array",t.map(s=>H(s)),r)})(n,"array")}function oT(n){return new xc(uu(n),"ascending","ascending")}function aT(n){return new xc(uu(n),"descending","descending")}var xc=class{constructor(e,t,r){this.expr=e,this.direction=t,this._methodName=r,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Ec(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function tB(n){return n instanceof dn}var YB=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(uu),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(r=>r._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(r=>r._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(tB(t.preceding)&&t.preceding._readUserData(e),tB(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let r={};t.preceding!==void 0&&(r.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(r.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(r.unit=Ec(s)),{mapValue:{fields:r}}}frameBoundToProto(e,t,r){if(typeof t=="number")return ru(e,t);if(Km(t))return Ec(t);if(tB(t))return t._toProto(e);throw new G("invalid-argument",`Invalid window frame bound: '${r}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},XB=class{constructor(e,t=[],r,s){this.name=e,this.params=t,this.window=r,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new ZB(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},ZB=class{constructor(e,t,r){this.windowFunction=e,this.alias=t,this._methodName=r}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},Fc=class extends gt{get _name(){return"add_fields"}get _optionsUtil(){return new Bt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[yo(e,this.fields)]}}_readUserData(e){super._readUserData(e),cr(this.fields,e)}};var Lc=class extends gt{get _name(){return"aggregate"}get _optionsUtil(){return new Bt({})}constructor(e,t,r){super(r),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[yo(e,this.accumulators),yo(e,this.groups)]}}_readUserData(e){super._readUserData(e),cr(this.groups,e),cr(this.accumulators,e)}},kc=class extends gt{get _name(){return"distinct"}get _optionsUtil(){return new Bt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[yo(e,this.groups)]}}_readUserData(e){super._readUserData(e),cr(this.groups,e)}},ai=class extends gt{get _name(){return"collection"}get _optionsUtil(){return new Bt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=cT(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},ci=class extends gt{get _name(){return"collection_group"}get _optionsUtil(){return new Bt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Io=class extends gt{get _name(){return"database"}get _optionsUtil(){return new Bt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},To=class extends gt{get _name(){return"documents"}get _optionsUtil(){return new Bt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new G(L.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let r=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(r);if(s.size!==r.length)throw new G(L.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=r,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var ui=class extends gt{get _name(){return"where"}get _optionsUtil(){return new Bt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),cr(this.condition,e)}};var Vn=class extends gt{get _name(){return"limit"}get _optionsUtil(){return new Bt({})}constructor(e,t){Y(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[ru(e,this.limit)]}}},Vc=class extends gt{get _name(){return"offset"}get _optionsUtil(){return new Bt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[ru(e,this.offset)]}}},eh=class extends gt{get _name(){return"select"}get _optionsUtil(){return new Bt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[yo(e,this.selections)]}}_readUserData(e){super._readUserData(e),cr(this.selections,e)}},Yt=class extends gt{get _name(){return"sort"}get _optionsUtil(){return new Bt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),cr(this.orderings,e)}};var th=class n extends gt{get _name(){return"replace_with"}get _optionsUtil(){return new Bt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Ec(n.Si)]}}_readUserData(e){super._readUserData(e),cr(this.map,e)}};th.Si="full_replace";function cT(n){let e=typeof n=="string"?n:n.path;return e.startsWith("/")?e:"/"+e}function cr(n,e){return GE(n)?n._readUserData(e):Array.isArray(n)?n.forEach(t=>t._readUserData(e)):n instanceof Map?n.forEach(t=>t._readUserData(e)):Object.values(n).forEach(t=>t._readUserData(e)),n}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nh=class n{constructor(e,t,r,s){this._db=e,this.userDataReader=t,this._userDataWriter=r,this.stages=s}Fi(e,t){let r=this.userDataReader.createContext(3,e);return GE(t)?t._readUserData(r):Array.isArray(t)?t.forEach(s=>s._readUserData(r)):t.forEach(s=>s._readUserData(r)),t}where(e){let t=this.stages.map(r=>r);return this.Fi("where",e),t.push(new ui(e,{})),new n(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map(r=>r);return t.push(new Vn(e,{})),new n(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let r=this.stages.map(s=>s);return"orderings"in e?r.push(new Yt(this.Fi("sort",e.orderings),{})):r.push(new Yt(this.Fi("sort",[e,...t]),{})),new n(this._db,this.userDataReader,this._userDataWriter,r)}Oi(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}};// Copyright 2024 Google LLC* @license
var st=class{constructor(e,t,r){this.serializer=e,this.stages=t,this.listenOptions=r,this.isCorePipeline=!0}getPipelineCollection(){return lu(this)}getPipelineCollectionGroup(){return hd(this)}getPipelineCollectionId(){return uT(this)}getPipelineDocuments(){return rh(this)}getPipelineFlavor(){return(function(t){let r="exact";return t.stages.forEach((s,i)=>{s._name!==kc.name&&s._name!==Lc.name||(r="keyless"),s._name===eh.name&&r==="exact"&&(r="augmented"),s._name===Fc.name&&i<t.stages.length-1&&r==="exact"&&(r="augmented")}),r})(this)}getPipelineSourceType(){return Xn(this)}};function Xn(n){let e=n.stages[0];return e instanceof ai||e instanceof ci||e instanceof Io||e instanceof To?e._name:"unknown"}function lu(n){if(Xn(n)==="collection")return n.stages[0].gi}function hd(n){if(Xn(n)==="collection_group")return n.stages[0].collectionId}function uT(n){switch(Xn(n)){case"collection":return Ee.fromString(lu(n)).lastSegment();case"collection_group":return hd(n);default:return}}function rh(n){if(Xn(n)==="documents")return n.stages[0].yi}var S=class n{constructor(e,t){this.type=e,this.value=t}static Mi(){return new n("ERROR",void 0)}static Ni(){return new n("UNSET",void 0)}static Bi(){return new n("NULL",Js)}static newValue(e){return Rt(e)?new n("NULL",Js):(function(r){return!!r&&"booleanValue"in r})(e)?new n("BOOLEAN",e):cn(e)?new n("INT",e):un(e)?new n("DOUBLE",e):(function(r){return!!r&&"timestampValue"in r&&!!r.timestampValue})(e)?new n("TIMESTAMP",e):(function(r){return!!r&&"stringValue"in r})(e)?new n("STRING",e):(function(r){return!!r&&"bytesValue"in r})(e)?new n("BYTES",e):e.referenceValue?new n("REFERENCE",e):e.geoPointValue?new n("GEO_POINT",e):Ws(e)?new n("ARRAY",e):cB(e)?new n("VECTOR",e):Or(e)?new n("MAP",e):new n("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function oo(n){if(!n.Li())return n.value}function jE(n){return n instanceof ar?n._expr:n}function se(n){if((n=jE(n))instanceof or)return new sh(n);if(n instanceof oi)return new ih(n);if(n instanceof Nr)return new oh(n);if(n instanceof F){if(n.name==="add")return new ah(n);if(n.name==="subtract")return new ch(n);if(n.name==="multiply")return new uh(n);if(n.name==="divide")return new lh(n);if(n.name==="mod")return new Bh(n);if(n.name==="and")return new hh(n);if(n.name==="equal")return new Th(n);if(n.name==="not_equal")return new Ah(n);if(n.name==="less_than")return new bh(n);if(n.name==="less_than_or_equal")return new vh(n);if(n.name==="greater_than")return new Sh(n);if(n.name==="greater_than_or_equal")return new Rh(n);if(n.name==="array_concat")return new Ph(n);if(n.name==="array_reverse")return new Nh(n);if(n.name==="array_contains")return new Oh(n);if(n.name==="array_contains_all")return new xh(n);if(n.name==="array_contains_any")return new Fh(n);if(n.name==="array_length")return new Lh(n);if(n.name==="array_element")return new kh(n);if(n.name==="equal_any")return new Mc(n);if(n.name==="not_equal_any")return new ph(n);if(n.name==="is_nan")return new gh(n);if(n.name==="is_not_nan")return new Ch(n);if(n.name==="is_null")return new mh(n);if(n.name==="is_not_null")return new Eh(n);if(n.name==="is_error")return new _h(n);if(n.name==="exists")return new yh(n);if(n.name==="not")return new li(n);if(n.name==="or")return new fh(n);if(n.name==="xor")return new dh(n);if(n.name==="conditional")return new wh(n);if(n.name==="maximum")return new Dh(n);if(n.name==="minimum")return new Ih(n);if(n.name==="reverse")return new Vh(n);if(n.name==="replace_first")return new Mh(n);if(n.name==="replace_all")return new Uh(n);if(n.name==="char_length")return new Gh(n);if(n.name==="byte_length")return new Hh(n);if(n.name==="like")return new qh(n);if(n.name==="regex_contains")return new jh(n);if(n.name==="regex_match")return new Kh(n);if(n.name==="string_contains")return new Jh(n);if(n.name==="starts_with")return new zh(n);if(n.name==="ends_with")return new Wh(n);if(n.name==="to_lower")return new Qh(n);if(n.name==="to_upper")return new $h(n);if(n.name==="trim")return new Yh(n);if(n.name==="string_concat")return new Xh(n);if(n.name==="map_get")return new Zh(n);if(n.name==="cosine_distance")return new ef(n);if(n.name==="dot_product")return new tf(n);if(n.name==="euclidean_distance")return new nf(n);if(n.name==="vector_length")return new rf(n);if(n.name==="unix_micros_to_timestamp")return new sf(n);if(n.name==="timestamp_to_unix_micros")return new cf(n);if(n.name==="unix_millis_to_timestamp")return new of(n);if(n.name==="timestamp_to_unix_millis")return new uf(n);if(n.name==="unix_seconds_to_timestamp")return new af(n);if(n.name==="timestamp_to_unix_seconds")return new lf(n);if(n.name==="timestamp_add")return new Bf(n);if(n.name==="timestamp_subtract")return new hf(n)}throw new Error(`Unknown Expr : ${n}`)}var sh=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===on)return S.newValue({referenceValue:_o(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return S.newValue({timestampValue:oc(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return S.newValue({timestampValue:oc(e.serializer,t.createTime)});let r=t.data.field(this.expr._fieldPath);return r?eu(r)?S.newValue((function(i,o){if(i.serverTimestampBehavior==="estimate")return{timestampValue:oc(i.serializer,oe.fromTimestamp(Gs(o)))};if(i.serverTimestampBehavior==="previous"){let c=Go(o);if(c)return c}return{nullValue:"NULL_VALUE"}})(e,r)):S.newValue(r):S.Ni()}},ih=class{constructor(e){this.expr=e}evaluate(e,t){return S.newValue(this.expr._getValue())}},oh=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.fi.map(s=>se(s).evaluate(e,t));return r.some(s=>s.Li())?S.Mi():S.newValue({arrayValue:{values:r.map(s=>s.value)}})}};function it(n){return un(n)?Number(n.doubleValue):Number(n.integerValue)}function pn(n){return BigInt(n.integerValue)}var lT=BigInt("0x7fffffffffffffff"),BT=-BigInt("0x8000000000000000"),$r=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length>=2,24778);let r=se(this.expr.params[0]).evaluate(e,t),s=se(this.expr.params[1]).evaluate(e,t),i=this.Ui(r,s);for(let o of this.expr.params.slice(2)){let c=se(o).evaluate(e,t);i=this.Ui(i,c)}return i}Ui(e,t){if(e.Li()||t.Li())return S.Mi();if(e.$i()||t.$i())return S.Bi();let r=e.value,s=t.value;if(!un(r)&&!cn(r)||!un(s)&&!cn(s))return S.Mi();if(un(r)||un(s)){let i=this.ki(r,s);return i?S.newValue(i):S.Mi()}if(cn(r)&&cn(s)){let i=this.Qi(r,s);return i===void 0?S.Mi():typeof i=="number"?S.newValue({doubleValue:i}):i<BT||i>lT?S.Mi():S.newValue({integerValue:`${i}`})}return S.Mi()}};function Mn(n,e){return Ue(n)!==Ue(e)?"TYPE_MISMATCH":et(n)||et(e)?"NOT_EQ":Rt(n)&&Rt(e)?"EQ":Rt(n)||Rt(e)?"NULL":Ws(n)&&Ws(e)?(function(r,s){if(r.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let o=0;o<(r.values?.length??0);o++){let c=r.values[o],u=s.values[o];switch(Mn(c,u)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:Z(44609,{qi:c,Ki:u})}}return i?"NULL":"EQ"})(n.arrayValue,e.arrayValue):cB(n)&&cB(e)||Or(n)&&Or(e)?(function(r,s){let i=r.fields||{},o=s.fields||{};if(Lr(i)!==Lr(o))return"NOT_EQ";let c=!1;for(let u in i)if(i.hasOwnProperty(u)){if(o[u]===void 0)return"NOT_EQ";switch(Mn(i[u],o[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":c=!0}}return c?"NULL":"EQ"})(n.mapValue,e.mapValue):(function(r,s){return Gt(r,s,{xe:!1,be:!0,Se:!0})})(n,e)?"EQ":"NOT_EQ"}var ah=class extends $r{Qi(e,t){return pn(e)+pn(t)}ki(e,t){return{doubleValue:it(e)+it(t)}}},ch=class extends $r{constructor(e){super(e),this.expr=e}Qi(e,t){return pn(e)-pn(t)}ki(e,t){return{doubleValue:it(e)-it(t)}}},uh=class extends $r{constructor(e){super(e),this.expr=e}Qi(e,t){return pn(e)*pn(t)}ki(e,t){return{doubleValue:it(e)*it(t)}}},lh=class extends $r{constructor(e){super(e),this.expr=e}Qi(e,t){let r=pn(t);if(r!==BigInt(0))return pn(e)/r}ki(e,t){let r=it(t);return r===0?{doubleValue:Hs(r)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:it(e)/r}}},Bh=class extends $r{constructor(e){super(e),this.expr=e}Qi(e,t){let r=pn(t);if(r!==BigInt(0))return pn(e)%r}ki(e,t){let r=it(t);if(r!==0)return{doubleValue:it(e)%r}}},hh=class{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(!o.value?.booleanValue)return S.newValue(Ze);break;case"NULL":s=!0;break;default:r=!0}}return r?S.Mi():s?S.Bi():S.newValue(Dt)}},li=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,9634);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return S.newValue({booleanValue:!r.value?.booleanValue});case"NULL":return S.Bi();default:return S.Mi()}}},fh=class{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(o.value?.booleanValue)return S.newValue(Dt);break;case"NULL":s=!0;break;default:r=!0}}return r?S.Mi():s?S.Bi():S.newValue(Ze)}},dh=class n{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=se(i).evaluate(e,t);switch(o.type){case"BOOLEAN":r=n.xor(r,!!o.value?.booleanValue);break;case"NULL":s=!0;break;default:return S.Mi()}}return s?S.Bi():S.newValue({booleanValue:r})}static xor(e,t){return(e||t)&&!(e&&t)}},Mc=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,55094);let r=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":r=!0;break;case"ERROR":case"UNSET":return S.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return S.Mi()}if(r)return S.Bi();for(let o of i.value?.arrayValue?.values??[])switch(Rt(s.value)&&Rt(o)?"EQ":Mn(s.value,o)){case"EQ":return S.newValue(Dt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:Z(44608,{value:s.value,candidate:o})}return r?S.Bi():S.newValue(Ze)}},ph=class{constructor(e){this.expr=e}evaluate(e,t){return new li(new F("not",[new F("equal_any",this.expr.params)])).evaluate(e,t)}},gh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,23322);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return S.newValue(Ze);case"DOUBLE":return S.newValue({booleanValue:isNaN(it(r.value))});case"NULL":return S.Bi();default:return S.Mi()}}},Ch=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,50406),new li(new F("not",[new F("is_nan",this.expr.params)])).evaluate(e,t)}},mh=class{constructor(e){this.expr=e}evaluate(e,t){switch(Y(this.expr.params.length===1,23123),se(this.expr.params[0]).evaluate(e,t).type){case"NULL":return S.newValue(Dt);case"UNSET":case"ERROR":return S.Mi();default:return S.newValue(Ze)}}},Eh=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,23167),new li(new F("not",[new F("is_null",this.expr.params)])).evaluate(e,t)}},_h=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,5228),se(this.expr.params[0]).evaluate(e,t).type==="ERROR"?S.newValue(Dt):S.newValue(Ze)}},yh=class{constructor(e){this.expr=e}evaluate(e,t){switch(Y(this.expr.params.length===1,6877),se(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return S.Mi();case"UNSET":return S.newValue(Ze);default:return S.newValue(Dt)}}},wh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===3,11706);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return r.value?.booleanValue?se(this.expr.params[1]).evaluate(e,t):se(this.expr.params[2]).evaluate(e,t);case"NULL":return se(this.expr.params[2]).evaluate(e,t);default:return S.Mi()}}},Dh=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(i=>se(i).evaluate(e,t)),s;for(let i of r)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||It(i.value,s.value)>0?i:s}return s===void 0?S.Bi():s}},Ih=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(i=>se(i).evaluate(e,t)),s;for(let i of r)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||It(i.value,s.value)<0?i:s}return s===void 0?S.Bi():s}},ur=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ERROR":case"UNSET":return S.Mi()}let s=se(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return S.Mi()}return this.Wi(r,s)}},Th=class extends ur{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return S.newValue(Dt);if(e.$i()||t.$i()||et(e.value)||et(t.value)||Ue(e.value)!==Ue(t.value))return S.newValue(Ze);switch(Mn(e.value,t.value)){case"EQ":return S.newValue(Dt);case"NOT_EQ":return S.newValue(Ze);case"NULL":return S.Bi();default:Z(44615,{left:e,right:t})}}},Ah=class extends ur{constructor(e){super(e),this.expr=e}Wi(e,t){switch(Mn(e.value,t.value)){case"EQ":return S.newValue(Ze);case"NOT_EQ":case"TYPE_MISMATCH":return S.newValue(Dt);case"NULL":return S.Bi();default:Z(44614,{left:e,right:t})}}},bh=class extends ur{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||et(e.value)||et(t.value)?S.newValue(Ze):S.newValue({booleanValue:It(e.value,t.value)<0})}},vh=class extends ur{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||et(e.value)||et(t.value)?S.newValue(Ze):Mn(e.value,t.value)==="EQ"?S.newValue(Dt):S.newValue({booleanValue:It(e.value,t.value)<0})}},Sh=class extends ur{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||et(e.value)||et(t.value)?S.newValue(Ze):S.newValue({booleanValue:It(e.value,t.value)>0})}},Rh=class extends ur{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||et(e.value)||et(t.value)?S.newValue(Ze):Mn(e.value,t.value)==="EQ"?S.newValue(Dt):S.newValue({booleanValue:It(e.value,t.value)>0})}},Ph=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Nh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,216);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return S.Bi();case"ARRAY":{let s=r.value.arrayValue?.values??[];return S.newValue({arrayValue:{values:[...s].reverse()}})}default:return S.Mi()}}},Oh=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===2,52884),new Mc(new F("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},xh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,1392);let r=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return S.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return S.Mi()}if(r)return S.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of o){let l=!1;r=!1;for(let h of c){switch(Rt(u)&&Rt(h)?"EQ":Mn(u,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:Z(44613,{value:h,search:u})}if(l)break}if(!l)return S.newValue(Ze)}return S.newValue(Dt)}},Fh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,2680);let r=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return S.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return S.Mi()}if(r)return S.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of c)for(let l of o)switch(Rt(u)&&Rt(l)?"EQ":Mn(u,l)){case"EQ":return S.newValue(Dt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:Z(60403,{value:u,search:l})}return r?S.Bi():S.newValue(Ze)}},Lh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,38605);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return S.Bi();case"ARRAY":return S.newValue({integerValue:`${r.value?.arrayValue?.values?.length??0}`});default:return S.Mi()}}},kh=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Vh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,1508);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return S.Bi();case"BYTES":{let s=r.value?.bytesValue;if(typeof s=="string"){let i=ve.fromBase64String(s).toUint8Array();return i.reverse(),S.newValue({bytesValue:ve.fromUint8Array(i).toBase64()})}return S.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=r.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),o=Array.from(i,c=>c.segment).reverse();return S.newValue({stringValue:o.join("")})}default:return S.Mi()}}},Mh=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Uh=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Gh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,19400);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return S.Bi();case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=o.codePointAt(u+1);h!==void 0&&h>=56320&&h<=57343?(c+=1,u++):c+=1}else c+=1;else c+=1;else{if(!(l<=1114111))return;c+=1,u++}}return c})(r.value.stringValue);return s===void 0?S.Mi():S.newValue({integerValue:s})}default:return S.Mi()}}},Hh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,8486);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BYTES":{let s=r.value?.bytesValue;return typeof s=="string"?S.newValue({integerValue:ve.fromBase64String(s).toUint8Array().length}):S.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=o.codePointAt(u+1);if(h===void 0||!(h>=56320&&h<=57343))return;c+=4,u++}}else if(l<=127)c+=1;else if(l<=2047)c+=2;else if(l<=65535)c+=3;else{if(!(l<=1114111))return;c+=4,u++}}return c})(r.value?.stringValue);return s===void 0?S.Mi():S.newValue({integerValue:s})}case"NULL":return S.Bi();default:return S.Mi()}}},lr=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let r=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":r=!0;break;default:return S.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":r=!0;break;default:return S.Mi()}return r?S.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},qh=class extends lr{Gi(e,t){try{let r=(function(o){let c="";for(let u=0;u<o.length;u++){let l=o.charAt(u);switch(l){case"_":c+=".";break;case"%":c+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":c+="\\"+l;break;default:c+=l}}return"^"+c+"$"})(t),s=Xa.compile(r);return S.newValue({booleanValue:s.matches(e)})}catch(r){return Ut(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${r}`),S.Mi()}}},jh=class extends lr{Gi(e,t){try{let r=Xa.compile(t);return S.newValue({booleanValue:r.test(e)})}catch{return Ut(`Invalid regex pattern found in regex_contains: ${t}, returning error`),S.Mi()}}},Kh=class extends lr{Gi(e,t){try{return S.newValue({booleanValue:Xa.compile(t).matches(e)})}catch{return Ut(`Invalid regex pattern found in regex_match: ${t}, returning error`),S.Mi()}}},Jh=class extends lr{Gi(e,t){return S.newValue({booleanValue:e.includes(t)})}},zh=class extends lr{Gi(e,t){return S.newValue({booleanValue:e.startsWith(t)})}},Wh=class extends lr{Gi(e,t){return S.newValue({booleanValue:e.endsWith(t)})}},Qh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,29079);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return S.newValue({stringValue:r.value?.stringValue?.toLowerCase()});case"NULL":return S.Bi();default:return S.Mi()}}},$h=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,60487);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return S.newValue({stringValue:r.value?.stringValue?.toUpperCase()});case"NULL":return S.Bi();default:return S.Mi()}}},Yh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,28544);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return S.newValue({stringValue:r.value?.stringValue?.trim()});case"NULL":return S.Bi();default:return S.Mi()}}},Xh=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(o=>se(o).evaluate(e,t)),s="",i=!1;for(let o of r)switch(o.type){case"STRING":s+=o.value.stringValue;break;case"NULL":i=!0;break;default:return S.Mi()}return i?S.Bi():S.newValue({stringValue:s})}},Zh=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,4483);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"UNSET":return S.Ni();case"MAP":break;default:return S.Mi()}let s=se(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return S.Mi();let i=r.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?S.Ni():S.newValue(i)}},Ao=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let r=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":r=!0;break;default:return S.Mi()}let i=se(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":r=!0;break;default:return S.Mi()}if(r)return S.Bi();let o=uB(s.value),c=uB(i.value);if(o===void 0||c===void 0||o.values?.length!==c.values?.length)return S.Mi();let u=this.ji(o,c);return u===void 0||isNaN(u)?S.Mi():S.newValue({doubleValue:u})}},ef=class extends Ao{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return;let i=0,o=0,c=0;for(let l=0;l<r.length;l++){if(!Ln(r[l])||!Ln(s[l]))return;let h=it(r[l]),d=it(s[l]);i+=h*d,o+=h*h,c+=d*d}let u=Math.sqrt(o)*Math.sqrt(c);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}},tf=class extends Ao{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return 0;let i=0;for(let o=0;o<r.length;o++){if(!Ln(r[o])||!Ln(s[o]))return;i+=it(r[o])*it(s[o])}return i}},nf=class extends Ao{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return 0;let i=0;for(let o=0;o<r.length;o++){if(!Ln(r[o])||!Ln(s[o]))return;let c=it(r[o]),u=it(s[o]);i+=Math.pow(c-u,2)}return Math.sqrt(i)}},rf=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,39044);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"VECTOR":{let s=uB(r.value);return S.newValue({integerValue:s?.values?.length??0})}case"NULL":return S.Bi();default:return S.Mi()}}},bo=BigInt(-62135596800),vo=BigInt(253402300799),Uc=BigInt(1e3),Zn=BigInt(1e6),hT=bo*Uc,fT=vo*Uc+BigInt(999),dT=bo*Zn,pT=vo*Zn+BigInt(999999);function fd(n){return n>=dT&&n<=pT}function KE(n){return n>=bo&&n<=vo}function So(n,e){let t=BigInt(n);return!(t<bo||t>vo)&&!(e<0||e>=1e9)&&(t!==bo||e===0)&&!(t===vo&&e>999999999)}function JE(n,e){return e<0?{seconds:n-1,nanos:e+1e9}:{seconds:n,nanos:e}}function dd(n){return BigInt(n.seconds)*Zn+BigInt(Math.trunc(n.nanoseconds/1e3))}var Ro=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return this.toTimestamp(BigInt(r.value.integerValue));case"NULL":return S.Bi();default:return S.Mi()}}},sf=class extends Ro{toTimestamp(e){if(!fd(e))return S.Mi();let t=Number(e/Zn),r=Number(e%Zn*BigInt(1e3)),s=JE(t,r);return t=s.seconds,r=s.nanos,So(t,r)?S.newValue({timestampValue:{seconds:t,nanos:r}}):S.Mi()}},of=class extends Ro{toTimestamp(e){if(!(function(o){return o>=hT&&o<=fT})(e))return S.Mi();let t=Number(e/Uc),r=Number(e%Uc*BigInt(1e6)),s=JE(t,r);return t=s.seconds,r=s.nanos,So(t,r)?S.newValue({timestampValue:{seconds:t,nanos:r}}):S.Mi()}},af=class extends Ro{toTimestamp(e){if(!KE(e))return S.Mi();let t=Number(e);return S.newValue({timestampValue:{seconds:t,nanos:0}})}},Po=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let r=se(this.expr.params[0]).evaluate(e,t);switch(r.type){case"TIMESTAMP":break;case"NULL":return S.Bi();default:return S.Mi()}let s=ad(r.value.timestampValue);return So(s.seconds,s.nanoseconds)?this.zi(s):S.Mi()}},cf=class extends Po{zi(e){let t=dd(e);return fd(t)?S.newValue({integerValue:`${t.toString()}`}):S.Mi()}},uf=class extends Po{zi(e){let t=dd(e),r=t/BigInt(1e3),s=t%BigInt(1e3);return r>BigInt(0)||s===BigInt(0)?S.newValue({integerValue:r.toString()}):S.newValue({integerValue:(r-BigInt(1)).toString()})}},lf=class extends Po{zi(e){let t=BigInt(e.seconds);return KE(t)?S.newValue({integerValue:t.toString()}):S.Mi()}},Gc=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let r=!1,s=se(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":r=!0;break;default:return S.Mi()}let i=se(this.expr.params[1]).evaluate(e,t),o;switch(i.type){case"STRING":if(o=(function(K){switch(K){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),o===void 0)return S.Mi();break;case"NULL":r=!0;break;default:return S.Mi()}let c=se(this.expr.params[2]).evaluate(e,t);switch(c.type){case"INT":break;case"NULL":r=!0;break;default:return S.Mi()}if(r)return S.Bi();let u=BigInt(c.value.integerValue),l;try{switch(o){case"microsecond":l=u;break;case"millisecond":l=u*BigInt(1e3);break;case"second":l=u*BigInt(1e6);break;case"minute":l=u*BigInt(6e7);break;case"hour":l=u*BigInt(36e8);break;case"day":l=u*BigInt(864e8);break;default:return S.Mi()}if(o!=="microsecond"&&u!==BigInt(0)&&l/u!==BigInt(this.Hi(o)))return S.Mi()}catch(M){return Ut(`Error during timestamp arithmetic: ${M}`),S.Mi()}let h=ad(s.value.timestampValue);if(!So(h.seconds,h.nanoseconds))return S.Mi();let d=dd(h),C=this.Ji(d,l);if(!fd(C))return S.Mi();let y=Number(C/Zn),p=C%Zn,b=Number((p<0?p+Zn:p)*BigInt(1e3)),R=p<0?y-1:y;return So(R,b)?S.newValue({timestampValue:{seconds:R,nanos:b}}):S.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Bf=class extends Gc{Ji(e,t){return e+t}},hf=class extends Gc{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function No(n){if((n=jE(n))instanceof or)return`fld(${n.fieldName})`;if(n instanceof oi)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof Le?`ref(${t.path})`:t instanceof Nt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(n.value)})`;if(n instanceof F)return`fn(${n.name},[${n.params.map(No).join(",")}])`;if(n.expressionType==="ListOfExpressions")return`list([${n.fi.map(No).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(n,null,2)}`)}function gT(n){if(n instanceof Fc)return`${n._name}(${nc(n.fields)})`;if(n instanceof Lc){let e=`${n._name}(${nc(n.accumulators)})`;return n.groups.size>0&&(e+=`grouping(${nc(n.groups)})`),e}if(n instanceof kc)return`${n._name}(${nc(n.groups)})`;if(n instanceof ai)return`${n._name}(${n.gi})`;if(n instanceof ci)return`${n._name}(${n.collectionId})`;if(n instanceof Io)return`${n._name}()`;if(n instanceof To)return`${n._name}(${n.yi.sort()})`;if(n instanceof ui)return`${n._name}(${No(n.condition)})`;if(n instanceof Vn)return`${n._name}(${n.limit})`;if(n instanceof Yt)return`${n._name}(${(function(t){return t.map(r=>`${No(r.expr)}${r.direction}`).join(",")})(n.orderings)})`;throw new Error(`Unrecognized stage ${n._name}`)}function nc(n){return`${Array.from(n.entries()).sort().map(([e,t])=>`${e}=${No(t)}`).join(",")}`}function Pn(n){return n.stages.map(e=>gT(e)).join("|")}function zE(n,e){return Pn(n)===Pn(e)}function He(n){return n instanceof st}function Dm(n){return He(n)?Pn(n):no(n)}function WE(n){return He(n)?Pn(n):(function(t){return`${BE(Bn(t))}|lt:${t.limitType}`})(n)}function Bu(n,e){return n instanceof st&&e instanceof st?zE(n,e):!(n instanceof st&&!(e instanceof st)||!(n instanceof st)&&e instanceof st)&&EI(n,e)}function QE(n){return Rr(n)?Pn(n):BE(n)}function $E(n,e){return n instanceof st&&e instanceof st?zE(n,e):!(n instanceof st&&!(e instanceof st)||!(n instanceof st)&&e instanceof st)&&hE(n,e)}function CT(n,e){let t=(function(s){let i=!1,o=[];for(let c of s)if(c instanceof Yt)if(i=!0,c.orderings.some(u=>u.expr instanceof or&&u.expr.fieldName===on))o.push(c);else{let u=c.orderings.map(l=>l);u.push(ac(on).ascending()),o.push(new Yt(u,{}))}else c instanceof Vn&&(i||(o.push(new Yt([ac(on).ascending()],{})),i=!0)),o.push(c);return i||o.push(new Yt([ac(on).ascending()],{})),o})(n.stages);if(n.userDataReader){let r=n.userDataReader.createContext(3,"toCorePipeline");t.forEach(s=>s._readUserData(r))}return new st(n.userDataReader.serializer,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ff=class{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&uI(i,e,r[s])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=to(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=to(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=EE();return this.mutations.forEach(s=>{let i=e.get(s.key),o=i.overlayedDocument,c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;let u=sE(o,c);u!==null&&r.set(s.key,u),o.isValidDocument()||o.convertToNoDocument(oe.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),fe())}isEqual(e){return this.batchId===e.batchId&&Us(this.mutations,e.mutations,(t,r)=>im(t,r))&&Us(this.baseMutations,e.baseMutations,(t,r)=>im(t,r))}},df=class n{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){Y(e.mutations.length===r.length,58842,{Yi:e.mutations.length,Zi:r.length});let s=(function(){return wI})(),i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new n(e,t,r,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YE="";function mT(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Im(e)),e=ET(n.get(t),e);return Im(e)}function ET(n,e){let t=e,r=n.length;for(let s=0;s<r;s++){let i=n.charAt(s);switch(i){case"\0":t+="";break;case YE:t+="";break;default:t+=i}}return t}function Im(n){return n+YE+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _T="remoteDocuments",XE="owner";var ZE="mutationQueues";var e_="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var t_="documentMutations",yT="remoteDocumentsV14";var n_="remoteDocumentGlobal";var r_="targets";var s_="targetDocuments";var i_="targetGlobal",o_="collectionParents";var a_="clientMetadata";var c_="bundles";var u_="namedQueries";var wT="indexConfiguration";var DT="indexState";var IT="indexEntries";var l_="documentOverlays";var TT="globals";var AT=[ZE,e_,t_,_T,r_,XE,i_,s_,a_,n_,o_,c_,u_],Gv=[...AT,l_],bT=[ZE,e_,t_,yT,r_,XE,i_,s_,a_,n_,o_,c_,u_,l_],vT=bT,ST=[...vT,wT,DT,IT];var Hv=[...ST,TT];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pf=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bi=class n{constructor(e,t,r,s,i=oe.min(),o=oe.min(),c=ve.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gf=class{constructor(e){this.es=e}};function RT(n){let e=VI({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Co(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Ae(e.integerValue));else if("doubleValue"in e){let r=Ae(e.doubleValue);this.ds(r,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys($t(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let r=rd(e);if(r===de.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(r===de.ge)this.Ss(e.mapValue,t);else if(r===de.me)this.As(t,999);else if(r===de.fe)this.As(t,7);else if(r===de.de){let s=e.mapValue?.fields,i=s?.[Ks],o=i?.bytesValue,c=$t(o).toUint8Array();if(c[0]===0){let u=c.slice(1);this.As(t,30),t.ys(ve.fromUint8Array(u)),this.gs(t)}else this.xs(e.mapValue,t)}else if(r===de.Pe)this.vs(e.mapValue,t);else if(r===de.Ve)this.Ds(e.mapValue,t);else if(r===de.Ie)this.Cs(e.mapValue,t);else if(r===de.Re)this.Fs(e.mapValue,t);else if(r===de.Ae){let s=parseFloat(e.mapValue.fields[Fn].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):Z(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),Hs(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Ae(e.fields[dr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=xn(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let r=e.fields||{};this.As(t,55);for(let s of Object.keys(r))this.ps(s,t),this.Is(r[s],t)}Ss(e,t){let r=e.fields||{};this.As(t,53);let s=kr,i=r[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Ae(i)),this.ps(s,t),this.Is(r[s],t)}Ms(e,t){let r=e.values||[];this.As(t,50);for(let s of r)this.Is(s,t)}ws(e,t){this.As(t,37);let r=e.split("/").filter(s=>s.length>0);ne.fromSegments(r.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let r=e.fields||{};r&&this.Os(r[bn].mapValue,t)}Cs(e,t){this.As(t,43);let r=e.fields||{},s=r[Vr]?.stringValue||"";t.ys($t(s))}xs(e,t){this.As(t,31);let r=e.fields||{},s=r[Ks]?.bytesValue||"";t.ys($t(s)),this.gs(t)}vs(e,t){this.As(t,47);let r=e.fields||{},s=r[an]?.mapValue?.fields||{};s&&(t.Ls(s[qs]?.stringValue||""),t.Ls(s[js]?.stringValue||"")),this.gs(t)}};Hc.$s=new Hc;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cf=class{constructor(){this.f_=new mf}addToCollectionParentIndex(e,t){return this.f_.add(t),U.resolve()}getCollectionParents(e,t){return U.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return U.resolve()}deleteFieldIndex(e,t){return U.resolve()}deleteAllFieldIndexes(e){return U.resolve()}createTargetIndexes(e,t){return U.resolve()}getDocumentsMatchingTarget(e,t){return U.resolve(null)}getIndexType(e,t){return U.resolve(0)}getFieldIndexes(e,t){return U.resolve([])}getNextCollectionGroupToUpdate(e){return U.resolve(null)}getMinOffset(e,t){return U.resolve(Kr.min())}getMinOffsetFromCollectionGroup(e,t){return U.resolve(Kr.min())}updateCollectionGroup(e,t,r){return U.resolve()}updateIndexEntries(e,t){return U.resolve()}},mf=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new qe(Ee.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new qe(Ee.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qv=new Uint8Array(0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yr=class n{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new n(0)}static j_(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
function B_(n,e){let t=e;for(let r of n.stages)t=NT({serializer:n.serializer,serverTimestampBehavior:n.listenOptions?.serverTimestampBehavior},r,t);return t}function hu(n,e){return B_(n,[e]).length>0}function PT(n,e){return He(n)?hu(n,e):iu(n,e)}function NT(n,e,t){if(e instanceof ai)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&`/${c.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof ui)return(function(s,i,o){return o.filter(c=>{let u=oo(se(i.condition).evaluate(s,c));return u!==void 0&&Gt(u,Dt)})})(n,e,t);if(e instanceof ci)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&c.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Io)return(function(s,i,o){return o.filter(c=>c.isFoundDocument())})(0,0,t);if(e instanceof To)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&i.wi.has(c.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof Vn)return(function(s,i,o){return o.slice(0,i.limit)})(0,e,t);if(e instanceof Yt)return(function(s,i,o){let c=i.orderings.map(u=>({no:se(u.expr),direction:u.direction}));return[...o].sort((u,l)=>{for(let{no:h,direction:d}of c){let C=oo(h.evaluate(s,u)),y=oo(h.evaluate(s,l)),p=It(C??Js,y??Js);if(p!==0)return d==="ascending"?p:-p}return 0})})(n,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Ef(n){let e=(function(r){for(let s=r.stages.length-1;s>=0;s--){let i=r.stages[s];if(i instanceof Yt)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(n);return(t,r)=>{for(let s of e){let i=oo(se(s.expr).evaluate({serializer:n.serializer},t)),o=oo(se(s.expr).evaluate({serializer:n.serializer},r)),c=It(i||Js,o||Js);if(c!==0)return s.direction==="ascending"?c:-c}return 0}}function nB(n){for(let e=n.stages.length-1;e>=0;e--){let t=n.stages[e];if(t instanceof Vn)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _f=class{constructor(){this.changes=new kn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ot.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?U.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yf=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wf=class{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&to(r.mutation,s,Vt.empty(),Se.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,fe()).next(()=>r))}getLocalViewOfDocuments(e,t,r=fe()){let s=Yn();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let o=Ps();return i.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let r=Yn();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,fe()))}populateOverlays(e,t,r){let s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,s){let i=yt(),o=ro(),c=(function(){return ro()})();return t.forEach((u,l)=>{let h=r.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof hn)?i=i.insert(l.key,l):h!==void 0?(o.set(l.key,h.mutation.getFieldMask()),to(h.mutation,l,h.mutation.getFieldMask(),Se.now())):o.set(l.key,Vt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((l,h)=>o.set(l,h)),t.forEach((l,h)=>c.set(l,new yf(h,o.get(l)??null))),c))}recalculateAndSaveOverlays(e,t){let r=ro(),s=new Re((o,c)=>o-c),i=fe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let l=t.get(u);if(l===null)return;let h=r.get(u)||Vt.empty();h=c.applyToLocalView(l,h),r.set(u,h);let d=(s.get(c.batchId)||fe()).add(u);s=s.insert(c.batchId,d)})}).next(()=>{let o=[],c=s.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,h=u.value,d=EE();h.forEach(C=>{if(!i.has(C)){let y=sE(t.get(C),r.get(C));y!==null&&d.set(C,y),i=i.add(C)}}),o.push(this.documentOverlayCache.saveOverlays(e,l,d))}return U.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return He(t)?this.getDocumentsMatchingPipeline(e,t,r,s):CI(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):id(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{let o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):U.resolve(Yn()),c=go,u=i;return o.next(l=>U.forEach(l,(h,d)=>(c<d.largestBatchId&&(c=d.largestBatchId),i.get(h)?U.resolve():this.remoteDocumentCache.getEntry(e,h).next(C=>{u=u.insert(h,C)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,u,l,fe())).next(h=>({batchId:c,changes:mE(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ne(t)).next(r=>{let s=Ps();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){let i=t.collectionGroup,o=Ps();return this.indexManager.getCollectionParents(e,i).next(c=>U.forEach(c,u=>{let l=(function(d,C){return new rr(C,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,r,s).next(h=>{h.forEach((d,C)=>{o=o.insert(d,C)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>iu(t,c)))}getDocumentsMatchingPipeline(e,t,r,s){if(Xn(t)==="collection_group"){let i=hd(t),o=Ps();return this.indexManager.getCollectionParents(e,i).next(c=>U.forEach(c,u=>{let l=(function(d,C){let y=d.stages.map(p=>p instanceof ci?new ai(C.canonicalString(),{}):p);return new st(d.serializer,y)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,l,r,s).next(h=>{h.forEach((d,C)=>{o=o.insert(d,C)})})}).next(()=>o))}{let i;return this.getOverlaysForPipeline(e,t,r.largestBatchId).next(o=>{switch(i=o,Xn(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s);case"documents":let c=fe();for(let u of rh(t))c=c.add(ne.fromPath(u));return this.remoteDocumentCache.getEntries(e,c);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new G("invalid-argument",`Invalid pipeline source to execute offline: ${Pn(t)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>hu(t,c)))}}retrieveMatchingLocalDocuments(e,t,r){e.forEach((i,o)=>{let c=o.getKey();t.get(c)===null&&(t=t.insert(c,Ot.newInvalidDocument(c)))});let s=Ps();return t.forEach((i,o)=>{let c=e.get(i);c!==void 0&&to(c.mutation,o,Vt.empty(),Se.now()),r(o)&&(s=s.insert(i,o))}),s}getOverlaysForPipeline(e,t,r){switch(Xn(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Ee.fromString(lu(t)),r);case"collection_group":throw new G("invalid-argument",`Unexpected collection group pipeline: ${Pn(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,rh(t).map(s=>ne.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,r);default:throw new G("invalid-argument",`Failed to get overlays for pipeline: ${Pn(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Df=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return U.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Pt(s.createTime)}})(t)),U.resolve()}getNamedQuery(e,t){return U.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:RT(s.bundledQuery),readTime:Pt(s.readTime)}})(t)),U.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var If=class{constructor(){this.overlays=new Re(ne.comparator),this.ho=new Map}getOverlay(e,t){return U.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Yn();return U.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}getAllOverlays(e,t){let r=Yn();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&r.set(s,i)}),U.resolve(r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.hs(e,t,i)}),U.resolve()}removeOverlaysForBatchId(e,t,r){let s=this.ho.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(r)),U.resolve()}getOverlaysForCollection(e,t,r){let s=Yn(),i=t.length+1,o=new ne(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return U.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new Re((l,h)=>l-h),o=this.overlays.getIterator();for(;o.hasNext();){let l=o.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>r){let h=i.get(l.largestBatchId);h===null&&(h=Yn(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let c=Yn(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((l,h)=>c.set(l,h)),!(c.size()>=s)););return U.resolve(c)}hs(e,t,r){let s=this.overlays.get(r.key);if(s!==null){let o=this.ho.get(s.largestBatchId).delete(r.key);this.ho.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new pf(t,r));let i=this.ho.get(t);i===void 0&&(i=fe(),this.ho.set(t,i)),this.ho.set(t,i.add(r.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tf=class{constructor(){this.sessionToken=ve.EMPTY_BYTE_STRING}getSessionToken(e){return U.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,U.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oo=class{constructor(){this.To=new qe(Me.Po),this.Io=new qe(Me.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let r=new Me(e,t);this.To=this.To.add(r),this.Io=this.Io.add(r)}Ao(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vo(new Me(e,t))}fo(e,t){e.forEach(r=>this.removeReference(r,t))}mo(e){let t=new ne(new Ee([])),r=new Me(t,e),s=new Me(t,e+1),i=[];return this.Io.forEachInRange([r,s],o=>{this.Vo(o),i.push(o.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new ne(new Ee([])),r=new Me(t,e),s=new Me(t,e+1),i=fe();return this.Io.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){let t=new Me(e,0),r=this.To.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Me=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ne.comparator(e.key,t.key)||Be(e.wo,t.wo)}static Ro(e,t){return Be(e.wo,t.wo)||ne.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Af=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new qe(Me.Po)}checkEmpty(e){return U.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new ff(i,t,r,s);this.mutationQueue.push(o);for(let c of s)this.bo=this.bo.add(new Me(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return U.resolve(o)}lookupMutationBatch(e,t){return U.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,s=this.xo(r),i=s<0?0:s;return U.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return U.resolve(this.mutationQueue.length===0?ed:this.ss-1)}getAllMutationBatches(e){return U.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Me(t,0),s=new Me(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([r,s],o=>{let c=this.So(o.wo);i.push(c)}),U.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new qe(Be);return t.forEach(s=>{let i=new Me(s,0),o=new Me(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,o],c=>{r=r.add(c.wo)})}),U.resolve(this.vo(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,s=r.length+1,i=r;ne.isDocumentKey(i)||(i=i.child(""));let o=new Me(new ne(i),0),c=new qe(Be);return this.bo.forEachWhile(u=>{let l=u.key.path;return!!r.isPrefixOf(l)&&(l.length===s&&(c=c.add(u.wo)),!0)},o),U.resolve(this.vo(c))}vo(e){let t=[];return e.forEach(r=>{let s=this.So(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){Y(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.bo;return U.forEach(t.mutations,s=>{let i=new Me(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=r})}cs(e){}containsKey(e,t){let r=new Me(t,0),s=this.bo.firstAfterOrEqual(r);return U.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,U.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bf=class{constructor(e){this.Co=e,this.docs=(function(){return new Re(ne.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Co(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return U.resolve(r?r.document.mutableCopy():Ot.newInvalidDocument(t))}getEntries(e,t){let r=yt();return t.forEach(s=>{let i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Ot.newInvalidDocument(s))}),U.resolve(r)}getAllEntries(e){let t=yt();return this.docs.forEach((r,s)=>{t=t.insert(r,s.document)}),U.resolve(t)}getDocumentsMatchingQuery(e,t,r,s){let i,o;He(t)?(i=Ee.fromString(lu(t)),o=h=>hu(t,h)):(i=t.path,o=h=>iu(t,h));let c=yt(),u=new ne(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(u);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||pI(dI(d),r)<=0||(s.has(d.key)||o(d))&&(c=c.insert(d.key,d.mutableCopy()))}return U.resolve(c)}getAllFromCollectionGroup(e,t,r,s){Z(9500)}Fo(e,t){return U.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new vf(this)}getSize(e){return U.resolve(this.size)}},vf=class extends _f{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(r)}),U.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sf=class{constructor(e){this.persistence=e,this.Oo=new kn(t=>QE(t),$E),this.lastRemoteSnapshotVersion=oe.min(),this.highestTargetId=0,this.Mo=0,this.No=new Oo,this.targetCount=0,this.Bo=Yr.G_()}forEachTarget(e,t){return this.Oo.forEach((r,s)=>t(s)),U.resolve()}getLastRemoteSnapshotVersion(e){return U.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return U.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),U.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Mo&&(this.Mo=t),U.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Yr(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,U.resolve()}updateTargetData(e,t){return this.J_(t),U.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,U.resolve()}removeTargets(e,t,r){let s=0,i=[];return this.Oo.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Oo.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),U.waitFor(i).next(()=>s)}getTargetCount(e){return U.resolve(this.targetCount)}getTargetData(e,t){let r=this.Oo.get(t)||null;return U.resolve(r)}addMatchingKeys(e,t,r){return this.No.Ao(t,r),U.resolve()}removeMatchingKeys(e,t,r){this.No.fo(t,r);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),U.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),U.resolve()}getMatchingKeysForTargetId(e,t){let r=this.No.yo(t);return U.resolve(r)}containsKey(e,t){return U.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qc=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new si(0),this.Uo=!1,this.Uo=!0,this.ko=new Tf,this.referenceDelegate=e(this),this.Qo=new Sf(this),this.indexManager=new Cf,this.remoteDocumentCache=(function(s){return new bf(s)})(r=>this.referenceDelegate.qo(r)),this.serializer=new gf(t),this.Ko=new Df(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new If,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.Lo[e.toKey()];return r||(r=new Af(t,this.referenceDelegate),this.Lo[e.toKey()]=r),r}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,r){W("MemoryPersistence","Starting transaction:",e);let s=new Rf(this.$o.next());return this.referenceDelegate.Wo(),r(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return U.or(Object.values(this.Lo).map(r=>()=>r.containsKey(e,t)))}},Rf=class extends UB{constructor(e){super(),this.currentSequenceNumber=e}},Pf=class n{constructor(e){this.persistence=e,this.zo=new Oo,this.Ho=null}static Jo(e){return new n(e)}get Yo(){if(this.Ho)return this.Ho;throw Z(60996)}addReference(e,t,r){return this.zo.addReference(r,t),this.Yo.delete(r.toString()),U.resolve()}removeReference(e,t,r){return this.zo.removeReference(r,t),this.Yo.add(r.toString()),U.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),U.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return U.forEach(this.Yo,r=>{let s=ne.fromPath(r);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,oe.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(r=>{r?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return U.or([()=>U.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},jc=class n{constructor(e,t){this.persistence=e,this.Xo=new kn(r=>mT(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=ZI(this,t)}static Jo(e,t){return new n(e,t)}Wo(){}Go(e){return U.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>t.next(s=>r+s))}Z_(e){let t=0;return this.Ri(e,r=>{t++}).next(()=>t)}Ri(e,t){return U.forEach(this.Xo,(r,s)=>this.eo(e,r,s).next(i=>i?U.resolve():t(s)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,o=>this.eo(e,o,t).next(c=>{c||(r++,i.removeEntry(o,oe.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),U.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.Xo.set(r,e.currentSequenceNumber),U.resolve()}removeReference(e,t,r){return this.Xo.set(r,e.currentSequenceNumber),U.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),U.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=hc(e.data.value)),t}eo(e,t,r){return U.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return U.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nf=class n{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.Ua=r,this.ka=s}static Qa(e,t){let r=fe(),s=fe();for(let i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new n(e,t.fromCache,r,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OT(n,e){return ne.comparator(n.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Of=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xf=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return Pg()?8:YI(Je())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,r,s){let i={result:null};return this.za(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ha(e,t,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;let o=new Of;return this.Ja(e,t,o).next(c=>{if(i.result=c,this.Ka)return this.Ya(e,t,o,c.size)})}).next(()=>i.result)}Ya(e,t,r,s){return He(t)?U.resolve():r.documentReadCount<this.Wa?(Ss()<=he.DEBUG&&W("QueryEngine","SDK will not create cache indexes for query:",no(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),U.resolve()):(Ss()<=he.DEBUG&&W("QueryEngine","Query:",no(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Ga*s?(Ss()<=he.DEBUG&&W("QueryEngine","The SDK decides to create cache indexes for query:",no(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Bn(t))):U.resolve())}za(e,t){if(He(t))return U.resolve(null);let r=t;if(Bm(r))return U.resolve(null);let s=Bn(r);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(r.limit!==null&&i===1&&(r=Co(r,null,"F"),s=Bn(r)),this.indexManager.getDocumentsMatchingTarget(e,s).next(o=>{let c=fe(...o);return this.ja.getDocuments(e,c).next(u=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(r,u);return this.Xa(r,h,c,l.readTime)?this.za(e,Co(r,null,"F")):this.eu(e,h,r,l)}))})))}Ha(e,t,r,s){return(He(t)?(function(o){for(let c of o.stages){if(c instanceof Vn||c instanceof Vc)return!1;if(c instanceof ui){if(c.condition instanceof Nc&&c.condition._expr.name==="exists"&&c.condition._expr.params[0]instanceof or&&c.condition._expr.params[0].fieldName===on)continue;return!1}}return!0})(t):Bm(t))||s.isEqual(oe.min())?U.resolve(null):this.ja.getDocuments(e,r).next(i=>{let o=this.Za(t,i);return this.Xa(t,o,r,s)?U.resolve(null):(Ss()<=he.DEBUG&&W("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Dm(t)),this.eu(e,o,t,fI(s,go)).next(c=>c))})}Za(e,t){let r,s;return He(e)?(r=new qe(OT),s=i=>hu(e,i)):(r=new qe(od(e)),s=i=>iu(e,i)),t.forEach((i,o)=>{s(o)&&(r=r.add(o))}),r}Xa(e,t,r,s){if(He(e))return(function(c){return c.stages.some(u=>u instanceof Vn||u instanceof Vc)})(e);if(e.limit===null)return!1;if(r.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,r){return Ss()<=he.DEBUG&&W("QueryEngine","Using full collection scan to execute query:",Dm(t)),this.ja.getDocumentsMatchingQuery(e,t,Kr.min(),r)}eu(e,t,r,s){return this.ja.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pd="LocalStore",xT=3e8,Ff=class{constructor(e,t,r,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new Re(Be),this.ru=new kn(i=>QE(i),$E),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(r)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new wf(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function FT(n,e,t,r){return new Ff(n,e,t,r)}async function h_(n,e){let t=ae(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{let o=[],c=[],u=fe();for(let l of s){o.push(l.batchId);for(let h of l.mutations)u=u.add(h.key)}for(let l of i){c.push(l.batchId);for(let h of l.mutations)u=u.add(h.key)}return t.localDocuments.getDocuments(r,u).next(l=>({ou:l,removedBatchIds:o,addedBatchIds:c}))})})}function LT(n,e){let t=ae(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,h){let d=l.batch,C=d.keys(),y=U.resolve();return C.forEach(p=>{y=y.next(()=>h.getEntry(u,p)).next(b=>{let R=l.docVersions.get(p);Y(R!==null,48541),b.version.compareTo(R)<0&&(d.applyToRemoteDocument(b,l),b.isValidDocument()&&(b.setReadTime(l.commitVersion),h.addEntry(b)))})}),y.next(()=>c.mutationQueue.removeMutationBatch(u,d))})(t,r,e,i).next(()=>i.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=fe();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e))).next(()=>t.localDocuments.getDocuments(r,s))})}function f_(n){let e=ae(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function kT(n,e){let t=ae(n),r=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let o=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let c=[];e.targetChanges.forEach((h,d)=>{let C=s.get(d);if(!C)return;c.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let y=C.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?y=y.withResumeToken(ve.EMPTY_BYTE_STRING,oe.min()).withLastLimboFreeSnapshotVersion(oe.min()):h.resumeToken.approximateByteSize()>0&&(y=y.withResumeToken(h.resumeToken,r)),s=s.insert(d,y),(function(b,R,M){return b.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-b.snapshotVersion.toMicroseconds()>=xT?!0:M.addedDocuments.size+M.modifiedDocuments.size+M.removedDocuments.size>0})(C,y,h)&&c.push(t.Qo.updateTargetData(i,y))});let u=yt(),l=fe();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),c.push(VT(i,o,e.documentUpdates).next(h=>{u=h.au,l=h.uu})),!r.isEqual(oe.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(h)}return U.waitFor(c).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,l)).next(()=>u)}).then(i=>(t.nu=s,i))}function VT(n,e,t){let r=fe(),s=fe();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let o=yt();return t.forEach((c,u)=>{let l=i.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(oe.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):W(pd,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)}),{au:o,uu:s}})}function MT(n,e){let t=ae(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=ed),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function UT(n,e){let t=ae(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Qo.getTargetData(r,e).next(i=>i?(s=i,U.resolve(s)):t.Qo.allocateTargetId(r).next(o=>(s=new Bi(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Qo.addTargetData(r,s).next(()=>s))))}).then(r=>{let s=t.nu.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(r.targetId,r),t.ru.set(e,r.targetId)),r})}async function Lf(n,e,t){let r=ae(n),s=r.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!gi(o))throw o;W(pd,`Failed to update sequence numbers for target ${e}: ${o}`)}r.nu=r.nu.remove(e),r.ru.delete(s.target)}function Tm(n,e,t){let r=ae(n),s=oe.min(),i=fe();return r.persistence.runTransaction("Execute query","readwrite",o=>(function(u,l,h){let d=ae(u),C=d.ru.get(h);return C!==void 0?U.resolve(d.nu.get(C)):d.Qo.getTargetData(l,h)})(r,o,He(e)?e:Bn(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Qo.getMatchingKeysForTargetId(o,c.targetId).next(u=>{i=u})}).next(()=>r.tu.getDocumentsMatchingQuery(o,e,t?s:oe.min(),t?i:fe())).next(c=>(GT(r,c),{documents:c,cu:i})))}function GT(n,e){e.forEach((t,r)=>{let s=r.key.getCollectionGroup(),i=n.iu.get(s)||oe.min();r.readTime.compareTo(i)>0&&n.iu.set(s,r.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kf=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(On(t),this.Au=!1):W("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gn="RemoteStore",Vf=class{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Yr(1e3),this.xu=new Yr(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(o=>{r.enqueueAndForget(async()=>{es(this)&&(W(gn,"Restarting streams for network reachability change."),await(async function(u){let l=ae(u);l.vu.add(4),await Jo(l),l.Fu.set("Unknown"),l.vu.delete(4),await fu(l)})(this))})}),this.Fu=new kf(r,s)}};async function fu(n){if(es(n))for(let e of n.Du)await e(!0)}async function Jo(n){for(let e of n.Du)await e(!1)}function Mf(n,e){return n.wu.get(e)||void 0}function d_(n,e){let t=ae(n),r=Mf(t,e.targetId);if(r!==void 0&&t.yu.has(r))return;let s=(function(c,u){let l=Mf(c,u);l!==void 0&&c.bu.delete(l);let h=(function(C,y){return y%2!=0?C.xu.next():C.Su.next()})(c,u);return c.wu.set(u,h),c.bu.set(h,u),h})(t,e.targetId);W(gn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Bi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),Ed(t)?md(t):mi(t).cr()&&Cd(t,i)}function gd(n,e){let t=ae(n),r=mi(t),s=Mf(t,e);W(gn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),r.cr()&&p_(t,s),t.yu.size===0&&(r.cr()?r.hr():es(t)&&t.Fu.set("Unknown"))}function Cd(n,e){if(n.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(oe.min())>0){let t=n.bu.get(e.targetId);if(t===void 0)return void W(gn,"SDK target ID not found for remote ID: "+e.targetId);let r=n.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(r)}mi(n).wr(e)}function p_(n,e){n.Ou.st(e),mi(n).br(e)}function md(n){n.Ou=new DB({getRemoteKeysForTarget:e=>{let t=n.bu.get(e);return t!==void 0?n.remoteSyncer.getRemoteKeysForTarget(t):fe()},Nt:e=>n.yu.get(e)||null,vt:()=>n.datastore.serializer.databaseId}),mi(n).start(),n.Fu.Vu()}function Ed(n){return es(n)&&!mi(n).ur()&&n.yu.size>0}function es(n){return ae(n).vu.size===0}function g_(n){n.Ou=void 0}async function HT(n){n.Fu.set("Online")}async function qT(n){n.yu.forEach((e,t)=>{Cd(n,e)})}async function jT(n,e){g_(n),Ed(n)?(n.Fu.mu(e),md(n)):n.Fu.set("Unknown")}async function KT(n,e,t){if(n.Fu.set("Online"),e instanceof Cc&&e.state===2&&e.cause)try{await(async function(s,i){let o=i.cause;for(let c of i.targetIds){if(s.yu.has(c)){let u=s.bu.get(c);u!==void 0&&(await s.remoteSyncer.rejectListen(u,o),s.wu.delete(u),s.bu.delete(c)),s.yu.delete(c)}s.Ou.removeTarget(c)}})(n,e)}catch(r){W(gn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Kc(n,r)}else if(e instanceof Vs?n.Ou.It(e):e instanceof gc?n.Ou.yt(e):n.Ou.Vt(e),!t.isEqual(oe.min()))try{let r=await f_(n.localStore);t.compareTo(r)>=0&&await(function(i,o){let c=i.Ou.Ct(o);c.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,o))}}),c.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(ve.EMPTY_BYTE_STRING,d.snapshotVersion)),p_(i,l);let C=new Bi(d.target,l,h,d.sequenceNumber);Cd(i,C)});let u=(function(h,d){let C=new Map;d.targetChanges.forEach((p,b)=>{let R=h.bu.get(b);R!==void 0&&C.set(R,p)});let y=new Re(Be);return d.targetMismatches.forEach((p,b)=>{let R=h.bu.get(p);R!==void 0&&(y=y.insert(R,b))}),new mo(d.snapshotVersion,C,y,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,c);return i.remoteSyncer.applyRemoteEvent(u)})(n,t)}catch(r){W(gn,"Failed to raise snapshot:",r),await Kc(n,r)}}async function Kc(n,e,t){if(!gi(e))throw e;n.vu.add(1),await Jo(n),n.Fu.set("Offline"),t||(t=()=>f_(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{W(gn,"Retrying IndexedDB access"),await t(),n.vu.delete(1),await fu(n)})}function C_(n,e){return e().catch(t=>Kc(n,t,e))}async function du(n){let e=ae(n),t=Br(e),r=e.gu.length>0?e.gu[e.gu.length-1].batchId:ed;for(;JT(e);)try{let s=await MT(e.localStore,r);if(s===null){e.gu.length===0&&t.hr();break}r=s.batchId,zT(e,s)}catch(s){await Kc(e,s)}m_(e)&&E_(e)}function JT(n){return es(n)&&n.gu.length<10}function zT(n,e){n.gu.push(e);let t=Br(n);t.cr()&&t.Sr&&t.vr(e.mutations)}function m_(n){return es(n)&&!Br(n).ur()&&n.gu.length>0}function E_(n){Br(n).start()}async function WT(n){Br(n).Fr()}async function QT(n){let e=Br(n);for(let t of n.gu)e.vr(t.mutations)}async function $T(n,e,t){let r=n.gu.shift(),s=df.from(r,e,t);await C_(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await du(n)}async function YT(n,e){e&&Br(n).Sr&&await(async function(r,s){if((function(o){return pE(o)&&o!==L.ABORTED})(s.code)){let i=r.gu.shift();Br(r).Er(),await C_(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await du(r)}})(n,e),m_(n)&&E_(n)}async function Am(n,e){let t=ae(n);t.asyncQueue.verifyOperationInProgress(),W(gn,"RemoteStore received new credentials");let r=es(t);t.vu.add(3),await Jo(t),r&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await fu(t)}async function XT(n,e){let t=ae(n);e?(t.vu.delete(2),await fu(t)):e||(t.vu.add(2),await Jo(t),t.Fu.set("Unknown"))}function mi(n){return n.Mu||(n.Mu=(function(t,r,s){let i=ae(t);return i.Mr(),new LB(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{gn:HT.bind(null,n),wn:qT.bind(null,n),Sn:jT.bind(null,n),yr:KT.bind(null,n)}),n.Du.push(async e=>{e?(n.Mu.Er(),Ed(n)?md(n):n.Fu.set("Unknown")):(await n.Mu.stop(),g_(n))})),n.Mu}function Br(n){return n.Nu||(n.Nu=(function(t,r,s){let i=ae(t);return i.Mr(),new kB(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{gn:()=>Promise.resolve(),wn:WT.bind(null,n),Sn:YT.bind(null,n),Dr:QT.bind(null,n),Cr:$T.bind(null,n)}),n.Du.push(async e=>{e?(n.Nu.Er(),await du(n)):(await n.Nu.stop(),n.gu.length>0&&(W(gn,`Stopping write stream with ${n.gu.length} pending writes`),n.gu=[]))})),n.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xo=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):On("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uf=class n{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Mt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){let o=Date.now()+r,c=new n(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new G(L.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function _d(n,e){if(On("AsyncQueue",`${e}: ${n}`),gi(n))return new G(L.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jc=class{constructor(){this.activeTargetIds=TI()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Gf=class{constructor(){this.Qc=new Jc,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,r){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Jc,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rB(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fo=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ne.comparator(t.key,r.key):(t,r)=>ne.comparator(t.key,r.key),this.keyedMap=Ps(),this.sortedSet=new Re(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zc=class{constructor(){this.Kc=new Re(ne.comparator)}track(e){let t=e.doc.key,r=this.Kc.get(t);r?e.type!==0&&r.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&r.type!==1?this.Kc=this.Kc.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.Kc=this.Kc.remove(t):e.type===1&&r.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):Z(63341,{Bt:e,Wc:r}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,r)=>{e.push(r)}),e}},hi=class n{constructor(e,t,r,s,i,o,c,u,l){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,r,s,i){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new n(e,t,Fo.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Bu(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hf=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},qf=class{constructor(){this.queries=bm(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,r){let s=ae(t),i=s.queries;s.queries=bm(),i.forEach((o,c)=>{for(let u of c.zc)u.onError(r)})})(this,new G(L.ABORTED,"Firestore shutting down"))}};function bm(){return new kn(n=>WE(n),Bu)}async function yd(n,e){let t=ae(n),r=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(r=2):(i=new Hf,r=e.Jc()?0:1);try{switch(r){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){let c=_d(o,`Initialization of query '${He(e.query)?Pn(e.query):no(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&Dd(t)}async function wd(n,e){let t=ae(n),r=e.query,s=3,i=t.queries.get(r);if(i){let o=i.zc.indexOf(e);o>=0&&(i.zc.splice(o,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function ZT(n,e){let t=ae(n),r=!1;for(let s of e){let i=s.query,o=t.queries.get(i);if(o){for(let c of o.zc)c.Xc(s)&&(r=!0);o.jc=s}}r&&Dd(t)}function e0(n,e,t){let r=ae(n),s=r.queries.get(e);if(s)for(let i of s.zc)i.onError(t);r.queries.delete(e)}function Dd(n){n.Yc.forEach(e=>{e.next()})}var jf;(function(n){n.Default="default",n.Cache="cache"})(jf||(jf={}));var Lo=class{constructor(e,t,r){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=r||{}}Xc(e){if(!this.options.includeMetadataChanges){let r=[];for(let s of e.docChanges)s.type!==3&&r.push(s);e=new hi(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let r=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=hi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==jf.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wc=class{constructor(e){this.key=e}},Qc=class{constructor(e){this.key=e}},Kf=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=fe(),this.mutatedKeys=fe(),this.Rl=He(e)?Ef(e):od(e),this.Al=new Fo(this.Rl)}get Vl(){return this.Tl}dl(e,t){let r=t?t.fl:new zc,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1,[u,l]=this.ml(this.query,s);e.inorderTraversal((d,C)=>{let y=s.get(d),p=PT(this.query,C)?C:null,b=!!y&&this.mutatedKeys.has(y.key),R=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations),M=!1;y&&p?y.data.isEqual(p.data)?b!==R&&(r.track({type:3,doc:p}),M=!0):this.pl(y,p)||(r.track({type:2,doc:p}),M=!0,(u&&this.Rl(p,u)>0||l&&this.Rl(p,l)<0)&&(c=!0)):!y&&p?(r.track({type:0,doc:p}),M=!0):y&&!p&&(r.track({type:1,doc:y}),M=!0,(u||l)&&(c=!0)),M&&(p?(o=o.add(p),i=R?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(He(this.query)){let d=[];o.forEach(p=>d.push(p));let C=B_(this.query,d),y=new Fo(Ef(this.query));for(let p of C)y=y.add(p);o.forEach(p=>{y.has(p.key)||(i=i.delete(p.key),r.track({type:1,doc:p}))}),o=y}else{let d=this.yl(this.query);for(;o.size>h;){let C=d==="F"?o.last():o.first();o=o.delete(C.key),i=i.delete(C.key),r.track({type:1,doc:C})}}return{Al:o,fl:r,Xa:c,mutatedKeys:i}}gl(e){return He(e)?nB(e)?.limit:e.limit||void 0}yl(e){if(He(e)){let t=nB(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(He(e)){let r=nB(e)?.limit;return[t.size===r?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let o=e.fl.Gc();o.sort((h,d)=>(function(y,p){let b=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z(20277,{Bt:R})}};return b(y)-b(p)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(r),s=s??!1;let c=t&&!s?this.bl():[],u=this.Il.size===0&&this.current&&!s?1:0,l=u!==this.Pl;return this.Pl=u,o.length!==0||l?{snapshot:new hi(this.query,e.Al,i,o,e.mutatedKeys,u===0,l,!1,!!r&&r.resumeToken.approximateByteSize()>0),Sl:c}:{Sl:c}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new zc,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=fe(),this.Al.forEach(r=>{this.xl(r.key)&&(this.Il=this.Il.add(r.key))});let t=[];return e.forEach(r=>{this.Il.has(r)||t.push(new Qc(r))}),this.Il.forEach(r=>{e.has(r)||t.push(new Wc(r))}),t}vl(e){this.Tl=e.cu,this.Il=fe();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return hi.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},Id="SyncEngine",Jf=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},zf=class{constructor(e){this.key=e,this.Cl=!1}},Wf=class{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Fl={},this.Ol=new kn(c=>WE(c),Bu),this.Ml=new Map,this.Nl=new Set,this.Bl=new Re(ne.comparator),this.Ll=new Map,this.$l=new Oo,this.Ul={},this.kl=new Map,this.Ql=Yr.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function t0(n,e,t=!0){let r=T_(n),s,i=r.Ol.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await __(r,e,t,!0),s}async function n0(n,e){let t=T_(n);await __(t,e,!0,!1)}async function __(n,e,t,r){let s=await UT(n.localStore,He(e)?e:Bn(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t),c;return r&&(c=await r0(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&d_(n.remoteStore,s),c}async function r0(n,e,t,r,s){n.Kl=(d,C,y)=>(async function(b,R,M,K){let Q=R.view.dl(M);Q.Xa&&(Q=await Tm(b.localStore,R.query,!1).then(({documents:A})=>R.view.dl(A,Q)));let ie=K&&K.targetChanges.get(R.targetId),_e=K&&K.targetMismatches.get(R.targetId)!=null,me=R.view.applyChanges(Q,b.isPrimaryClient,ie,_e);return Sm(b,R.targetId,me.Sl),me.snapshot})(n,d,C,y);let i=await Tm(n.localStore,e,!0),o=new Kf(e,i.cu),c=o.dl(i.documents),u=Eo.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),l=o.applyChanges(c,n.isPrimaryClient,u);Sm(n,t,l.Sl);let h=new Jf(e,t,o);return n.Ol.set(e,h),n.Ml.has(t)?n.Ml.get(t).push(e):n.Ml.set(t,[e]),l.snapshot}async function s0(n,e,t){let r=ae(n),s=r.Ol.get(e),i=r.Ml.get(s.targetId);if(i.length>1)return r.Ml.set(s.targetId,i.filter(o=>!Bu(o,e))),void r.Ol.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Lf(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&gd(r.remoteStore,s.targetId),Qf(r,s.targetId)}).catch(pi)):(Qf(r,s.targetId),await Lf(r.localStore,s.targetId,!0))}async function i0(n,e){let t=ae(n),r=t.Ol.get(e),s=t.Ml.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),gd(t.remoteStore,r.targetId))}async function o0(n,e,t){let r=f0(n);try{let s=await(function(o,c){let u=ae(o),l=Se.now(),h=c.reduce((y,p)=>y.add(p.key),fe()),d,C;return u.persistence.runTransaction("Locally write mutations","readwrite",y=>{let p=yt(),b=fe();return u.su.getEntries(y,h).next(R=>{p=R,p.forEach((M,K)=>{K.isValidDocument()||(b=b.add(M))})}).next(()=>u.localDocuments.getOverlayedDocuments(y,p)).next(R=>{d=R;let M=[];for(let K of c){let Q=lI(K,d.get(K.key).overlayedDocument);Q!=null&&M.push(new hn(K.key,Q,Zm(Q.value.mapValue),St.exists(!0)))}return u.mutationQueue.addMutationBatch(y,l,M,c)}).next(R=>{C=R;let M=R.applyToLocalDocumentSet(d,b);return u.documentOverlayCache.saveOverlays(y,R.batchId,M)})}).then(()=>({batchId:C.batchId,changes:mE(d)}))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(o,c,u){let l=o.Ul[o.currentUser.toKey()];l||(l=new Re(Be)),l=l.insert(c,u),o.Ul[o.currentUser.toKey()]=l})(r,s.batchId,t),await zo(r,s.changes),await du(r.remoteStore)}catch(s){let i=_d(s,"Failed to persist write");t.reject(i)}}async function y_(n,e){let t=ae(n);try{let r=await kT(t.localStore,e);e.targetChanges.forEach((s,i)=>{let o=t.Ll.get(i);o&&(Y(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.Cl=!0:s.modifiedDocuments.size>0?Y(o.Cl,14607):s.removedDocuments.size>0&&(Y(o.Cl,42227),o.Cl=!1))}),await zo(t,r,e)}catch(r){await pi(r)}}function vm(n,e,t){let r=ae(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let s=[];r.Ol.forEach((i,o)=>{let c=o.view.Zc(e);c.snapshot&&s.push(c.snapshot)}),(function(o,c){let u=ae(o);u.onlineState=c;let l=!1;u.queries.forEach((h,d)=>{for(let C of d.zc)C.Zc(c)&&(l=!0)}),l&&Dd(u)})(r.eventManager,e),s.length&&r.Fl.yr(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function a0(n,e,t){let r=ae(n);r.sharedClientState.updateQueryState(e,"rejected",t);let s=r.Ll.get(e),i=s&&s.key;if(i){let o=new Re(ne.comparator);o=o.insert(i,Ot.newNoDocument(i,oe.min()));let c=fe().add(i),u=new mo(oe.min(),new Map,new Re(Be),o,yt(),c);await y_(r,u),r.Bl=r.Bl.remove(i),r.Ll.delete(e),Td(r)}else await Lf(r.localStore,e,!1).then(()=>Qf(r,e,t)).catch(pi)}async function c0(n,e){let t=ae(n),r=e.batch.batchId;try{let s=await LT(t.localStore,e);D_(t,r,null),w_(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await zo(t,s)}catch(s){await pi(s)}}async function u0(n,e,t){let r=ae(n);try{let s=await(function(o,c){let u=ae(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return u.mutationQueue.lookupMutationBatch(l,c).next(d=>(Y(d!==null,37113),h=d.keys(),u.mutationQueue.removeMutationBatch(l,d))).next(()=>u.mutationQueue.performConsistencyCheck(l)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(l,h,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>u.localDocuments.getDocuments(l,h))})})(r.localStore,e);D_(r,e,t),w_(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await zo(r,s)}catch(s){await pi(s)}}function w_(n,e){(n.kl.get(e)||[]).forEach(t=>{t.resolve()}),n.kl.delete(e)}function D_(n,e,t){let r=ae(n),s=r.Ul[r.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ul[r.currentUser.toKey()]=s}}function Qf(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Ml.get(e))n.Ol.delete(r),t&&n.Fl.Wl(r,t);n.Ml.delete(e),n.isPrimaryClient&&n.$l.mo(e).forEach(r=>{n.$l.containsKey(r)||I_(n,r)})}function I_(n,e){n.Nl.delete(e.path.canonicalString());let t=n.Bl.get(e);t!==null&&(gd(n.remoteStore,t),n.Bl=n.Bl.remove(e),n.Ll.delete(t),Td(n))}function Sm(n,e,t){for(let r of t)r instanceof Wc?(n.$l.addReference(r.key,e),l0(n,r)):r instanceof Qc?(W(Id,"Document no longer in limbo: "+r.key),n.$l.removeReference(r.key,e),n.$l.containsKey(r.key)||I_(n,r.key)):Z(19791,{Gl:r})}function l0(n,e){let t=e.key,r=t.path.canonicalString();n.Bl.get(t)||n.Nl.has(r)||(W(Id,"New document in limbo: "+t),n.Nl.add(r),Td(n))}function Td(n){for(;n.Nl.size>0&&n.Bl.size<n.maxConcurrentLimboResolutions;){let e=n.Nl.values().next().value;n.Nl.delete(e);let t=new ne(Ee.fromString(e)),r=n.Ql.next();n.Ll.set(r,new zf(t)),n.Bl=n.Bl.insert(t,r),d_(n.remoteStore,new Bi(Bn(jo(t.path)),r,"TargetPurposeLimboResolution",si.Lr))}}async function zo(n,e,t){let r=ae(n),s=[],i=[],o=[];r.Ol.isEmpty()||(r.Ol.forEach((c,u)=>{o.push(r.Kl(u,e,t).then(l=>{if((l||t)&&r.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,h?"current":"not-current")}if(l){s.push(l);let h=Nf.Qa(u.targetId,l);i.push(h)}}))}),await Promise.all(o),r.Fl.yr(s),await(async function(u,l){let h=ae(u);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>U.forEach(l,C=>U.forEach(C.Ua,y=>h.persistence.referenceDelegate.addReference(d,C.targetId,y)).next(()=>U.forEach(C.ka,y=>h.persistence.referenceDelegate.removeReference(d,C.targetId,y)))))}catch(d){if(!gi(d))throw d;W(pd,"Failed to update sequence numbers: "+d)}for(let d of l){let C=d.targetId;if(!d.fromCache){let y=h.nu.get(C),p=y.snapshotVersion,b=y.withLastLimboFreeSnapshotVersion(p);h.nu=h.nu.insert(C,b)}}})(r.localStore,i))}async function B0(n,e){let t=ae(n);if(!t.currentUser.isEqual(e)){W(Id,"User change. New user:",e.toKey());let r=await h_(t.localStore,e);t.currentUser=e,(function(i,o){i.kl.forEach(c=>{c.forEach(u=>{u.reject(new G(L.CANCELLED,o))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await zo(t,r.ou)}}function h0(n,e){let t=ae(n),r=t.Ll.get(e);if(r&&r.Cl)return fe().add(r.key);{let s=fe(),i=t.Ml.get(e);if(!i)return s;for(let o of i??[]){let c=t.Ol.get(o);s=s.unionWith(c.view.Vl)}return s}}function T_(n){let e=ae(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=y_.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=h0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=a0.bind(null,e),e.Fl.yr=ZT.bind(null,e.eventManager),e.Fl.Wl=e0.bind(null,e.eventManager),e}function f0(n){let e=ae(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=c0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=u0.bind(null,e),e}var Xr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ou(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return FT(this.persistence,new xf,e.initialUser,this.serializer)}Hl(e){return new qc(Pf.Jo,this.serializer)}zl(e){return new Gf}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Xr.provider={build:()=>new Xr};var $c=class extends Xr{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){Y(this.persistence.referenceDelegate instanceof jc,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new HB(r,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?kt.withCacheSize(this.cacheSizeBytes):kt.DEFAULT;return new qc(r=>jc.Jo(r,t),this.serializer)}};var fi=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>vm(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=B0.bind(null,this.syncEngine),await XT(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new qf})()}createDatastore(e){let t=ou(e.databaseInfo.databaseId),r=JI(e.databaseInfo);return zI(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,o,c){return new Vf(r,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,t=>vm(this.syncEngine,t,0),(function(){return Tc.En()?new Tc:new NB})())}createSyncEngine(e,t){return(function(s,i,o,c,u,l,h){let d=new Wf(s,i,o,c,u,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=ae(t);W(gn,"RemoteStore shutting down."),r.vu.add(5),await Jo(r),r.Cu.shutdown(),r.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};fi.provider={build:()=>new fi};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $f=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new G(L.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(s,i){let o=ae(s),c={documents:i.map(d=>_o(o.serializer,d))},u=await o.fn("BatchGetDocuments",o.serializer.databaseId,Ee.emptyPath(),c,i.length),l=new Map;u.forEach(d=>{let C=OI(o.serializer,d);l.set(C.key.toString(),C)});let h=[];return i.forEach(d=>{let C=l.get(d.toString());Y(!!C,55234,{key:d}),h.push(C)}),h})(this.datastore,e);return t.forEach(r=>this.recordVersion(r)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Zs(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,r)=>{let s=ne.fromPath(r);this.mutations.push(new fc(s,this.precondition(s)))}),await(async function(r,s){let i=ae(r),o={writes:s.map(c=>DE(i.serializer,c))};await i.Rn("Commit",i.serializer.databaseId,Ee.emptyPath(),o)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw Z(50498,{eE:e.constructor.name});t=oe.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new G(L.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(oe.min())?St.exists(!1):St.updateTime(t):St.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(oe.min()))throw new G(L.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return St.updateTime(t)}return St.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yf=class{constructor(e,t,r,s,i){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=s,this.deferred=i,this.tE=r.maxAttempts,this.ar=new wo(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new $f(this.datastore),t=this.iE(e);t&&t.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.sE(s)}))}).catch(r=>{this.sE(r)})})}iE(e){try{let t=this.updateFunction(e);return!Ho(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!pE(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hr="FirestoreClient",Xf=class{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this._databaseInfo=s,this.user=Xe.UNAUTHENTICATED,this.clientId=Ms.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{W(hr,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(W(hr,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Mt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=_d(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function sB(n,e){n.asyncQueue.verifyOperationInProgress(),W(hr,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await h_(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function Rm(n,e){n.asyncQueue.verifyOperationInProgress();let t=await d0(n);W(hr,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>Am(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>Am(e.remoteStore,s)),n._onlineComponents=e}async function d0(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){W(hr,"Using user provided OfflineComponentProvider");try{await sB(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===L.FAILED_PRECONDITION||s.code===L.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Ut("Error using user provided cache. Falling back to memory cache: "+t),await sB(n,new Xr)}}else W(hr,"Using default OfflineComponentProvider"),await sB(n,new $c(void 0));return n._offlineComponents}async function Ad(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(W(hr,"Using user provided OnlineComponentProvider"),await Rm(n,n._uninitializedComponentsProvider._online)):(W(hr,"Using default OnlineComponentProvider"),await Rm(n,new fi))),n._onlineComponents}function p0(n){return Ad(n).then(e=>e.syncEngine)}function g0(n){return Ad(n).then(e=>e.datastore)}async function Yc(n){let e=await Ad(n),t=e.eventManager;return t.onListen=t0.bind(null,e.syncEngine),t.onUnlisten=s0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=n0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=i0.bind(null,e.syncEngine),t}function A_(n,e,t,r){let s=new xo(r),i=new Lo(e,s,t);return n.asyncQueue.enqueueAndForget(async()=>yd(await Yc(n),i)),()=>{s.Lu(),n.asyncQueue.enqueueAndForget(async()=>wd(await Yc(n),i))}}function b_(n,e,t={}){let r=new Mt;return n.asyncQueue.enqueueAndForget(async()=>(function(i,o,c,u,l){let h=new xo({next:C=>{h.Lu(),o.enqueueAndForget(()=>wd(i,d));let y=C.docs.has(c);!y&&C.fromCache?l.reject(new G(L.UNAVAILABLE,"Failed to get document because the client is offline.")):y&&C.fromCache&&u&&u.source==="server"?l.reject(new G(L.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(C)},error:C=>l.reject(C)}),d=new Lo(jo(c.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return yd(i,d)})(await Yc(n),n.asyncQueue,e,t,r)),r.promise}function v_(n,e,t={}){let r=new Mt;return n.asyncQueue.enqueueAndForget(async()=>(function(i,o,c,u,l){let h=new xo({next:C=>{h.Lu(),o.enqueueAndForget(()=>wd(i,d)),C.fromCache&&u.source==="server"?l.reject(new G(L.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(C)},error:C=>l.reject(C)}),d=new Lo(c instanceof nh?CT(c):c,h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return yd(i,d)})(await Yc(n),n.asyncQueue,e,t,r)),r.promise}function S_(n,e){let t=new Mt;return n.asyncQueue.enqueueAndForget(async()=>o0(await p0(n),e,t)),t.promise}function R_(n,e,t){let r=new Mt;return n.asyncQueue.enqueueAndForget(async()=>{let s=await g0(n);new Yf(n.asyncQueue,s,t,e,r).nE()}),r.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wo=class{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Le(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new C0(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(ir("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},C0=class extends Wo{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ko=class{convertValue(e,t="none"){switch(Ue(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(tr(e))return this.convertToInt32Value(e.mapValue);if(Ht(e))return this.convertToDecimal128Value(e.mapValue)}return Ae(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes($t(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Wr.instance();case 1:return Qr.instance();default:throw Z(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return fr(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){let t=e.fields?.[kr].arrayValue?.values?.map(r=>Ae(r.doubleValue));return new Nt(t)}convertToBsonObjectId(e){let t=e.fields?.[Vr]?.stringValue??"";return new ei(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Ks],r=t?.bytesValue;if(!r)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=$t(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],o=s.slice(1);return new Xt(ve.fromUint8Array(o),i)}convertToBsonTimestamp(e){let t=e.fields?.[bn],r=Number(t?.mapValue?.fields?.[uo]?.integerValue),s=Number(t?.mapValue?.fields?.[lo]?.integerValue);return new ti(r,s)}convertToRegexValue(e){let t=e.fields?.[an]?.mapValue?.fields?.[qs]?.stringValue??"",r=e.fields?.[an]?.mapValue?.fields?.[js]?.stringValue??"";return new ii(t,r)}convertToInt32Value(e){let t=Number(e.fields?.[dr]?.integerValue);return new ri(t)}convertToDecimal128Value(e){let t=e.fields?.[Fn]?.stringValue??"";return new ni(t)}convertGeoPoint(e){return new Sn(Ae(e.latitude),Ae(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Go(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Gs(e));default:return null}}convertTimestamp(e){let t=xn(e);return new Se(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Ee.fromString(e);Y(AE(r),9688,{name:e});let s=new co(r.get(1),r.get(3)),i=new ne(r.popFirst(5));return s.isEqual(t)||On(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bd(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Xc=class extends ko{constructor(e){super(),this.firestore=e}convertBytes(e){return new Xt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Le(this.firestore,null,t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pm="AsyncQueue",Zc=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new wo(this,"async_queue_retry"),this.TE=()=>{let r=rB();r&&W(Pm,"Visibility state changed to "+r.visibilityState),this.ar.er()},this.PE=e;let t=rB();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=rB();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new Mt;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!gi(e))throw e;W(Pm,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(r=>{throw this.cE=r,this.lE=!1,On("INTERNAL UNHANDLED ERROR: ",Nm(r)),r}).then(r=>(this.lE=!1,r))));return this.PE=t,t}enqueueAfterDelay(e,t,r){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=Uf.createAndSchedule(this,e,t,r,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&Z(47125,{dE:Nm(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function Nm(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cn=class extends au{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new Zc,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Zc(e),this._firestoreClient=void 0,await e}}};function vd(n,e){let t=typeof n=="object"?n:xl(),r=typeof n=="string"?n:e||Bc,s=Ua(t,"firestore").getImmediate({identifier:r});if(!s._initialized){let i=Dg("firestore");i&&NE(s,...i)}return s}function Ei(n){if(n._terminated)throw new G(L.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||m0(n),n._firestoreClient}function m0(n){let e=n._freezeSettings(),t=QI(n._databaseId,n._app?.options.appId||"",n._persistenceKey,n._app?.options.apiKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Xf(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(n._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zr=class extends ko{constructor(e){super(),this.firestore=e}convertBytes(e){return new Xt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Le(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Nn=class n extends Wo{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new xr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(ir("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new G(L.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Nn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Nn._jsonSchema={type:Fe("string",Nn._jsonSchemaVersion),bundleSource:Fe("string","DocumentSnapshot"),bundleName:Fe("string"),bundle:Fe("string")};var xr=class extends Nn{data(e={}){return super.data(e)}},er=class n{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new vn(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new xr(this._firestore,this._userDataWriter,r.key,r,new vn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new G(L.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{He(s._snapshot.query)?Ef(s._snapshot.query):od(s.query._query);let u=new xr(s._firestore,s._userDataWriter,c.doc.key,c.doc,new vn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{let u=new xr(s._firestore,s._userDataWriter,c.doc.key,c.doc,new vn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return c.type!==0&&(l=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),h=o.indexOf(c.doc.key)),{type:E0(c.type),doc:u,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new G(L.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ms.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function E0(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z(61501,{type:n})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */er._jsonSchemaVersion="firestore/querySnapshot/1.0",er._jsonSchema={type:Fe("string",er._jsonSchemaVersion),bundleSource:Fe("string","QuerySnapshot"),bundleName:Fe("string"),bundle:Fe("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _0(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new G(L.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var $o=class{},Yo=class extends $o{};function L_(n,e,...t){let r=[];e instanceof $o&&r.push(e),r=r.concat(t),(function(i){let o=i.filter(u=>u instanceof Rd).length,c=i.filter(u=>u instanceof Sd).length;if(o>1||o>0&&c>0)throw new G(L.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let s of r)n=s._apply(n);return n}var Sd=class n extends Yo{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return M_(e._query,t),new fn(e.firestore,e.converter,su(e._query,t))}_parse(e){let t=cu(e.firestore);return(function(i,o,c,u,l,h,d){let C;if((function(b,R){if(typeof b=="number"&&isNaN(b)&&R!=="=="&&R!=="!="&&R!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(b===null&&R!=="=="&&R!=="!="&&R!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,h),l.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new G(L.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){N_(d,h);let p=[];for(let b of d)p.push(P_(u,i,b));C={arrayValue:{values:p}}}else C=P_(u,i,d)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||N_(d,h),C=LE(c,o,d,h==="in"||h==="not-in");return xe.create(l,h,C)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};var Rd=class n extends $o{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:qt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let o=s,c=i.getFlattenedFilters();for(let u of c)M_(o,u),o=su(o,u)})(e._query,t),new fn(e.firestore,e.converter,su(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var Pd=class n extends Yo{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=(function(s,i,o){if(s.startAt!==null)throw new G(L.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new G(L.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new nr(i,o)})(e._query,this._field,this._direction);return new fn(e.firestore,e.converter,dE(e._query,t))}};function k_(n,e="asc"){let t=e,r=ir("orderBy",n);return Pd._create(r,t)}var Nd=class n extends Yo{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new fn(e.firestore,e.converter,Co(e._query,this._limit,this._limitType))}};function V_(n){return Mm("limit",n),Nd._create("limit",n,"F")}function P_(n,e,t){if(typeof(t=Ne(t))=="string"){if(t==="")throw new G(L.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!id(e)&&t.indexOf("/")!==-1)throw new G(L.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Ee.fromString(t));if(!ne.isDocumentKey(r))throw new G(L.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return nd(n,new ne(r))}if(t instanceof Le)return nd(n,t._key);throw new G(L.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Mo(t)}.`)}function N_(n,e){if(!Array.isArray(n)||n.length===0)throw new G(L.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function M_(n,e){let t=(function(s,i){for(let o of s)for(let c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new G(L.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new G(L.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function O_(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var y0={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qo(n,e){if((n=Ne(n)).firestore!==e)throw new G(L.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var w0=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=cu(e)}get(e){let t=Qo(e,this._firestore),r=new Xc(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return Z(24041);let i=s[0];if(i.isFoundDocument())return new Wo(this._firestore,r,i.key,i,t.converter);if(i.isNoDocument())return new Wo(this._firestore,r,t._key,null,t.converter);throw Z(18433,{doc:i})})}set(e,t,r){let s=Qo(e,this._firestore),i=bd(s.converter,t,r),o=ud(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,t,r,...s){let i=Qo(e,this._firestore),o;return o=typeof(t=Ne(t))=="string"||t instanceof Jr?FE(this._dataReader,"Transaction.update",i._key,t,r,s):xE(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,o),this}delete(e){let t=Qo(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Od=class extends w0{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Qo(e,this._firestore),r=new Zr(this._firestore);return super.get(e).then(s=>new Nn(this._firestore,r,t._key,s._document,new vn(!1,!1),t.converter))}};function U_(n,e,t){n=jt(n,Cn);let r={...y0,...t};(function(o){if(o.maxAttempts<1)throw new G(L.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r);let s=Ei(n);return R_(s,i=>e(new Od(n,i)),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _i(n){n=jt(n,Le);let e=jt(n.firestore,Cn),t=Ei(e);return b_(t,n._key,{source:"server"}).then(r=>G_(e,n,r))}function xd(n){n=jt(n,fn);let e=jt(n.firestore,Cn),t=Ei(e),r=new Zr(e);return v_(t,n._query,{source:"server"}).then(s=>new er(e,r,n,s))}function Fd(n,e,t){n=jt(n,Le);let r=jt(n.firestore,Cn),s=bd(n.converter,e,t),i=cu(r);return D0(r,[ud(i,"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,St.none())])}function pu(n,...e){n=Ne(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||O_(e[r])||(t=e[r++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(O_(e[r])){let l=e[r];e[r]=l.next?.bind(l),e[r+1]=l.error?.bind(l),e[r+2]=l.complete?.bind(l)}let i,o,c;if(n instanceof Le)o=jt(n.firestore,Cn),c=jo(n._key.path),i={next:l=>{e[r]&&e[r](G_(o,n,l))},error:e[r+1],complete:e[r+2]};else{let l=jt(n,fn);o=jt(l.firestore,Cn),c=l._query;let h=new Zr(o);i={next:d=>{e[r]&&e[r](new er(o,h,l,d))},error:e[r+1],complete:e[r+2]},_0(n._query)}let u=Ei(o);return A_(u,c,s,i)}function D0(n,e){let t=Ei(n);return S_(t,e)}function G_(n,e,t){let r=t.docs.get(e._key),s=new Zr(n);return new Nn(n,s,e._key,r,new vn(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var x_="@firebase/firestore",F_="4.21.0";(function(e,t=!0){Om($n),Qn(new xt("firestore",(r,{instanceIdentifier:s,options:i})=>{let o=r.getProvider("app").getImmediate(),c=new Cn(new wc(r.getProvider("auth-internal")),new Ic(o,r.getProvider("app-check-internal")),jm(o,s),o);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),Qt(x_,F_,e),Qt(x_,F_,"esm2020")})();function Ld(n){let e=new Map,t=(i,o)=>Kt(n,"records054",i,"items",o);async function r(i,o){if(!i?.manifest)return i;let c=JSON.parse(i.manifest),u=new Map,l=[];for(let d=0;d<c.length;d+=24)l.push(...await Promise.all(c.slice(d,d+24).map(async([C,y,p])=>{let b=C+":"+y,R=e.get(b),M=R?.id===p?R.value:(await _i(t(C,p))).data()?.value;if(!M)throw Error("\u6570\u636E\u4E0D\u5B8C\u6574");return u.set(b,{value:M,id:p}),[C,y,M]})));let h=JSON.stringify(pg(l));return o&&(e=u),{...i,payload:h}}function s(i,o,c,u,l){let h=JSON.parse(c),{writes:d,manifest:C}=Hi(h,e);for(let{type:R,id:M,value:K}of d)i.set(t(R,M),{value:K});let y=Kt(Ci(n,"audit054")),p=Ko(),b={projects:h.p.length,members:h.m.filter(R=>!R.deleted).length,cameras:h.c.length};return i.set(y,{uid:l,at:p,version:u,changes:d.length}),i.set(Kt(n,"summary054","counts"),{...b,version:u}),i.set(o,{version:u,uid:l,at:p,manifest:C,log:y.id}),()=>{for(let R of d)e.set(R.type+":"+R.key,R)}}return{read:r,commit:s}}var I0="firebase",T0="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Qt(I0,T0,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oy(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var ay=oy,cy=new yn("auth","Firebase",oy());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wu=new Wn("@firebase/auth");function ea(n,...e){wu.logLevel<=he.WARN&&wu.warn(`Auth (${$n}): ${n}`,...e)}function Cu(n,...e){wu.logLevel<=he.ERROR&&wu.error(`Auth (${$n}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zt(n,...e){throw cp(n,...e)}function Jt(n,...e){return cp(n,...e)}function oa(n,e,t){let r={...ay(),[e]:t};return new yn("auth","Firebase",r).create(e,{appName:n.name})}function gr(n){return oa(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function A0(n,e,t){let r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&Zt(n,"argument-error"),oa(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function cp(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return cy.create(n,...e)}function te(n,e,...t){if(!n)throw cp(e,...t)}function mn(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Cu(e),new Error(e)}function ts(n,e){n||mn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qd(){return typeof self<"u"&&self.location?.href||""}function b0(){return H_()==="http:"||H_()==="https:"}function H_(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function v0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(b0()||vg()||"connection"in navigator)?navigator.onLine:!0}function S0(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ns=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,ts(t>e,"Short delay should be less than long delay!"),this.isMobile=Ag()||Sg()}get(){return v0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function up(n,e){ts(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Du=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;mn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;mn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;mn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var R0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var P0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],N0=new ns(3e4,6e4),uy=new WeakMap;function O0(n){return n instanceof Ct?uy.get(n):void 0}function tt(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ht(n,e,t,r,s={}){return ly(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});let c=ys({...o,key:n.config.apiKey}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:u,...i};return bg()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&Is(n.emulatorConfig.host)&&(l.credentials="include"),Du.fetch()(await By(n,n.config.apiHost,t,c),l)})}async function ly(n,e,t){n._canInitEmulator=!1;let r={...R0,...e};try{let s=new jd(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let o=await i.json();if("needConfirmation"in o)throw Zo(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{let c=i.ok?o.errorMessage:o.error.message,[u,l]=c.split(" : "),h;if(u==="FEDERATED_USER_ID_ALREADY_LINKED")h=Zo(n,"credential-already-in-use",o);else if(u==="EMAIL_EXISTS")h=Zo(n,"email-already-in-use",o);else if(u==="USER_DISABLED")h=Zo(n,"user-disabled",o);else{let d=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");h=l?oa(n,d,l):Jt(n,d)}throw i.ok||uy.set(h,i.status),h}}catch(s){if(s instanceof Ct)throw s;Zt(n,"network-request-failed",{message:String(s)})}}async function us(n,e,t,r,s={}){let i=await ht(n,e,t,r,s);return"mfaPendingCredential"in i&&Zt(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function By(n,e,t,r){let s=`${e}${t}?${r}`,i=n,o=i.config.emulator?up(n.config,s):`${n.config.apiScheme}://${s}`;return P0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function x0(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var jd=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Jt(this.auth,"network-request-failed")),N0.get())})}};function Zo(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let s=Jt(n,e,r);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function q_(n){return n!==void 0&&n.enterprise!==void 0}var Iu=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return x0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hy(n,e){return ht(n,"GET","/v2/recaptchaConfig",tt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function F0(n,e){return ht(n,"POST","/v1/accounts:delete",e)}async function Tu(n,e){return ht(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ta(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fy(n,e=!1){let t=Ne(n),r=await t.getIdToken(e),s=lp(r);te(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:r,authTime:ta(kd(s.auth_time)),issuedAtTime:ta(kd(s.iat)),expirationTime:ta(kd(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function kd(n){return Number(n)*1e3}function lp(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Cu("JWT malformed, contained fewer than 3 sections"),null;try{let s=xa(t);return s?JSON.parse(s):(Cu("Failed to decode base64 JWT payload"),null)}catch(s){return Cu("Caught error parsing JWT payload as JSON",s?.toString()),null}}function j_(n){let e=lp(n);return te(e,"internal-error"),te(typeof e.exp<"u","internal-error"),te(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function aa(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw Bp(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Bp(n){return n instanceof Ct?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kd=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let r=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},r)}isRetryableError(e){if(Bp(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let r=O0(e);return r!==void 0&&(r===429||r>=500&&r<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ca=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ta(this.lastLoginAt),this.creationTime=ta(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Au(n){let e=n.auth,t=await n.getIdToken(),r=await aa(n,Tu(e,{idToken:t}));te(r?.users.length,e,"internal-error");let s=r.users[0];n._notifyReloadListener(s);let i=s.providerUserInfo?.length?py(s.providerUserInfo):[],o=L0(n.providerData,i),c=n.isAnonymous,u=!(n.email&&s.passwordHash)&&!o?.length,l=c?u:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new ca(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(n,h)}async function dy(n){let e=Ne(n);await Au(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function L0(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function py(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function k0(n,e){let t=await ly(n,{},async()=>{let r=ys({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=await By(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Is(n.emulatorConfig.host)&&(u.credentials="include"),Du.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function V0(n,e){return ht(n,"POST","/v2/accounts:revokeToken",tt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var na=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){te(e.idToken,"internal-error"),te(typeof e.idToken<"u","internal-error"),te(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):j_(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){te(e.length!==0,"internal-error");let t=j_(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(te(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:s,expiresIn:i}=await k0(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new n;return r&&(te(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(te(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(te(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return mn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pr(n,e){te(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Un=class n{constructor({uid:e,auth:t,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new Kd(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new ca(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await aa(this,this.stsTokenManager.getToken(this.auth,e));if(te(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(r){ea(`Failed to persist refreshed token: ${r}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return fy(this,e)}reload(){return dy(this)}_assign(e){this!==e&&(te(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){te(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Au(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(mt(this.auth.app))return Promise.reject(gr(this.auth));let e=await this.getIdToken();return await aa(this,F0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:C,isAnonymous:y,providerData:p,stsTokenManager:b}=t;te(d&&b,e,"internal-error");let R=na.fromJSON(this.name,b);te(typeof d=="string",e,"internal-error"),pr(r,e.name),pr(s,e.name),te(typeof C=="boolean",e,"internal-error"),te(typeof y=="boolean",e,"internal-error"),pr(i,e.name),pr(o,e.name),pr(c,e.name),pr(u,e.name),pr(l,e.name),pr(h,e.name);let M=new n({uid:d,auth:e,email:s,emailVerified:C,displayName:r,isAnonymous:y,photoURL:o,phoneNumber:i,tenantId:c,stsTokenManager:R,createdAt:l,lastLoginAt:h});return p&&Array.isArray(p)&&(M.providerData=p.map(K=>({...K}))),u&&(M._redirectEventId=u),M}static async _fromIdTokenResponse(e,t,r=!1){let s=new na;s.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Au(i),i}static async _fromGetAccountInfoResponse(e,t,r){let s=t.users[0];te(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?py(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,c=new na;c.updateFromIdToken(r);let u=new n({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new ca(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(u,l),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var K_=new Map;function Gn(n){ts(n instanceof Function,"Expected a class definition");let e=K_.get(n);return e?(ts(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,K_.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bu=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};bu.type="NONE";var Jd=bu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mu(n,e,t){return`firebase:${n}:${e}:${t}`}var ra=class n{constructor(e,t,r,s=null){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:o}=this.auth;this.fullUserKey=mu(this.userKey,i.apiKey,o),this.fullPersistenceKey=mu("persistence",i.apiKey,o),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let r=t.existingValue??null;if(!r||typeof r!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Un._fromJSON(this.auth,r)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Tu(this.auth,{idToken:e}).catch(()=>{});return t?Un._fromGetAccountInfoResponse(this.auth,t,e):null}return Un._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,r="authUser"){if(!t.length)return new n(Gn(Jd),e,r);let s=mu(r,e.config.apiKey,e.name),i=null,o=null,c=new Set;for(let p of t){let b=null;try{b=await p._get(s)}catch{c.add(p);continue}if(b)try{let R;if(typeof b=="string"){let M=await Tu(e,{idToken:b}).catch(()=>{});if(!M)break;R=await Un._fromGetAccountInfoResponse(e,M,b)}else R=Un._fromJSON(e,b);i=R,o=p;break}catch{}}let u=new Set,l=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){let{available:b,timedOut:R}=await p._probeAvailability();if(b)return p;R&&(c.add(p),u.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p),h=l[0]||Gn(Jd),d=null;o&&i&&(o!==h&&(d=i),h=o);let C=u.has(h)?i:null,y=l.filter(p=>p._shouldAllowMigration);return!h._shouldAllowMigration||!y.length&&!u.has(h)?new n(h,e,r,C):(u.has(h)||(h=y[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async p=>{if(p!==h&&!c.has(p))try{await p._remove(s)}catch{}})),new n(h,e,r,C))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function J_(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Ey(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(gy(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(yy(e))return"Blackberry";if(wy(e))return"Webos";if(Cy(e))return"Safari";if((e.includes("chrome/")||my(e))&&!e.includes("edge/"))return"Chrome";if(_y(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function gy(n=Je()){return/firefox\//i.test(n)}function Cy(n=Je()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function my(n=Je()){return/crios\//i.test(n)}function Ey(n=Je()){return/iemobile/i.test(n)}function _y(n=Je()){return/android/i.test(n)}function yy(n=Je()){return/blackberry/i.test(n)}function wy(n=Je()){return/webos/i.test(n)}function hp(n=Je()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function M0(n=Je()){return hp(n)&&!!window.navigator?.standalone}function U0(){return Rg()&&document.documentMode===10}function Dy(n=Je()){return hp(n)||_y(n)||wy(n)||yy(n)||/windows phone/i.test(n)||Ey(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Iy(n,e=[]){let t;switch(n){case"Browser":t=J_(Je());break;case"Worker":t=`${J_(Je())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${$n}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zd=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=i=>new Promise((o,c)=>{try{let u=e(i);o(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function G0(n,e={}){return ht(n,"GET","/v2/passwordPolicy",tt(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var H0=6,Wd=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??H0,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qd=class{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new vu(this),this.idTokenSubscription=new vu(this),this.beforeStateQueue=new zd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=cy,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Gn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await ra.create(this,e)}catch(r){ea(`Failed to initialize persistence: ${r}`),this.persistenceManager=await ra.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(r){ea(`Failed to initialize current user: ${r}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let r=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){r!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&te(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Tu(this,{idToken:e}),r=await Un._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(mt(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),r=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,c=s?._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&u?.user&&(s=u.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?r:null):this.directlySetCurrentUser(null)}return te(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?r:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Au(e)}catch(i){if(Bp(i))return this.directlySetCurrentUser(null)}let r=t!==null,s=r&&JSON.stringify(e.toJSON())===t;return!r||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=S0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(mt(this.app))return Promise.reject(gr(this));let t=e?Ne(e):null;return t&&te(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&te(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return mt(this.app)?Promise.reject(gr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return mt(this.app)?Promise.reject(gr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Gn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await G0(this),t=new Wd(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new yn("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await V0(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Gn(e)||this._popupRedirectResolver;te(t,this,"argument-error"),this.redirectPersistenceManager=await ra.create(this,[Gn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(r){let s=r?.message||String(r),i=oa(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:r},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let r=t.storedUser??null;r&&te(this.tenantId===r.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(r,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(te(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}).catch(u=>{if(!o)if(typeof t!="function"&&t.error)t.error(u);else if(r)r(u);else throw u}),typeof t=="function"){let u=e.addObserver(t,r,s);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e,t=!1,r=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||r)&&s(),this.persistenceManager&&!r)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let o=i?.message||String(i),c=oa(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw c.customData={originalError:i},c}if(t&&!r){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return te(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Iy(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(mt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&ea(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Cr(n){return Ne(n)}var vu=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=xg(t=>this.observer=t)}get next(){return te(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function q0(n){qu=n}function Ty(n){return qu.loadJS(n)}function j0(){return qu.recaptchaEnterpriseScript}function K0(){return qu.gapiScript}function Ay(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $d=class{constructor(){this.enterprise=new Yd}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Yd=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var J0="recaptcha-enterprise",sa="NO_RECAPTCHA",z_="onFirebaseAuthREInstanceReady",ua=class n{constructor(e){this.type=J0,this.auth=Cr(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{hy(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new Iu(u);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(u=>{c(u)})})}function s(i,o,c){let u=window.grecaptcha;q_(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(sa)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new $d().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(async c=>{if(!t&&q_(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=j0();u.length!==0&&(u+=c+`&onload=${z_}`),n.scriptInjectionDeferred=new _s,window[z_]=()=>{n.scriptInjectionDeferred?.resolve()},Ty(u).then(()=>n.scriptInjectionDeferred?.promise).then(()=>{s(c,i,o)}).catch(l=>{o(l)})}}).catch(c=>{o(c)})})}};ua.scriptInjectionDeferred=null;async function Xo(n,e,t,r=!1,s=!1){let i=new ua(n),o;if(s)o=sa;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function ia(n,e,t,r,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Xo(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Xo(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Xo(n,e,t);return r(n,i).catch(async o=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Xo(n,e,t,!1,!0);return r(n,c)}return Promise.reject(o)})}else{let i=await Xo(n,e,t,!1,!0);return r(n,i)}else return Promise.reject(s+" provider is not supported.")}async function z0(n){let e=Cr(n),t=await hy(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Iu(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new ua(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fp(n,e){let t=Ua(n,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(wn(i,e??{}))return s;Zt(s,"already-initialized")}return t.initialize({options:e})}function W0(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Gn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rs=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return mn("not implemented")}_getIdTokenResponse(e){return mn("not implemented")}_linkToIdToken(e,t){return mn("not implemented")}_getReauthenticationResolver(e){return mn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Q0(n,e){return ht(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $0(n,e){return us(n,"POST","/v1/accounts:signInWithPassword",tt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Y0(n,e){return us(n,"POST","/v1/accounts:signInWithEmailLink",tt(n,e))}async function X0(n,e){return us(n,"POST","/v1/accounts:signInWithEmailLink",tt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var la=class n extends rs{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ia(e,t,"signInWithPassword",$0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Y0(e,{email:this._email,oobCode:this._password});default:Zt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ia(e,r,"signUpPassword",Q0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return X0(e,{idToken:t,email:this._email,oobCode:this._password});default:Zt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yi(n,e){return us(n,"POST","/v1/accounts:signInWithIdp",tt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Z0="http://localhost",ss=class n extends rs{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Zt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=t;if(!r||!s)return null;let o=new n(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return yi(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,yi(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,yi(e,t)}buildRequest(){let e={requestUri:Z0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ys(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function W_(n,e){return ht(n,"POST","/v1/accounts:sendVerificationCode",tt(n,e))}async function eA(n,e){return us(n,"POST","/v1/accounts:signInWithPhoneNumber",tt(n,e))}async function tA(n,e){let t=await us(n,"POST","/v1/accounts:signInWithPhoneNumber",tt(n,e));if(t.temporaryProof)throw Zo(n,"account-exists-with-different-credential",t);return t}var nA={USER_NOT_FOUND:"user-not-found"};async function rA(n,e){let t={...e,operation:"REAUTH"};return us(n,"POST","/v1/accounts:signInWithPhoneNumber",tt(n,t),nA)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ba=class n extends rs{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return eA(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return tA(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return rA(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i}=e;return!r&&!t&&!s&&!i?null:new n({verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sA(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function iA(n){let e=ws(Ds(n)).link,t=e?ws(Ds(e)).deep_link_id:null,r=ws(Ds(n)).deep_link_id;return(r?ws(Ds(r)).link:null)||r||t||e||n}var Su=class n{constructor(e){let t=ws(Ds(e)),r=t.apiKey??null,s=t.oobCode??null,i=sA(t.mode??null);te(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=iA(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var is=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return la._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Su.parseLink(t);return te(r,"argument-error"),la._fromEmailAndCode(e,r.code,r.tenantId)}};is.PROVIDER_ID="password";is.EMAIL_PASSWORD_SIGN_IN_METHOD="password";is.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ha=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var os=class extends ha{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fa=class n extends os{constructor(){super("facebook.com")}static credential(e){return ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};fa.FACEBOOK_SIGN_IN_METHOD="facebook.com";fa.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var as=class n extends os{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};as.GOOGLE_SIGN_IN_METHOD="google.com";as.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var da=class n extends os{constructor(){super("github.com")}static credential(e){return ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};da.GITHUB_SIGN_IN_METHOD="github.com";da.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pa=class n extends os{constructor(){super("twitter.com")}static credential(e,t){return ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};pa.TWITTER_SIGN_IN_METHOD="twitter.com";pa.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ga=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){let i=await Un._fromIdTokenResponse(e,r,s),o=Q_(r);return new n({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let s=Q_(r);return new n({user:e,providerId:s,_tokenResponse:r,operationType:t})}};function Q_(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xd=class n extends Ct{constructor(e,t,r,s){super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new n(e,t,r,s)}};function by(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Xd._fromErrorAndOperation(n,i,e,r):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oA(n,e,t=!1){let r=await aa(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ga._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function aA(n,e,t=!1){let{auth:r}=n;if(mt(r.app))return Promise.reject(gr(r));let s="reauthenticate";try{let i=await aa(n,by(r,s,e,n),t);te(i.idToken,r,"internal-error");let o=lp(i.idToken);te(o,r,"internal-error");let{sub:c}=o;return te(n.uid===c,r,"user-mismatch"),ga._forOperation(n,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&Zt(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vy(n,e,t=!1){if(mt(n.app))return Promise.reject(gr(n));let r="signIn",s=await by(n,r,e),i=await ga._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function Sy(n,e){return vy(Cr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cA(n){let e=Cr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function dp(n,e,t){return mt(n.app)?Promise.reject(gr(n)):Sy(Ne(n),is.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&cA(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pp(n,e,t,r){return Ne(n).onAuthStateChanged(e,t,r)}function gp(n){return Ne(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $_(n,e){return ht(n,"POST","/v2/accounts/mfaEnrollment:start",tt(n,e))}function uA(n,e){return ht(n,"POST","/v2/accounts/mfaEnrollment:finalize",tt(n,e))}function lA(n,e){return ht(n,"POST","/v2/accounts/mfaEnrollment:start",tt(n,e))}function BA(n,e){return ht(n,"POST","/v2/accounts/mfaEnrollment:finalize",tt(n,e))}var Ru="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pu=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Ru,"1"),this.storage.removeItem(Ru),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hA=1e3,fA=10,Zd=class extends Pu{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Dy(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);U0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,fA):s()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},hA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Zd.type="LOCAL";/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dA=1e3;function Vd(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Md(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var ep=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Md(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Vd(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Md(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Md(e);if(window.cookieStore){let c=(l=>{let h=l.changed.find(C=>C.name===r);h&&t(h.value),l.deleted.find(C=>C.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let s=Vd(r),i=setInterval(()=>{let c=Vd(r);c!==s&&(t(c),s=c)},dA),o=()=>clearInterval(i);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};ep.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nu=class extends Pu{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Nu.type="SESSION";var ju=Nu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pA(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ou=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});let c=Array.from(o).map(async l=>l(t.origin,i)),u=await pA(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Ou.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cp(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tp=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,u)=>{let l=Cp("",20);s.port1.start();let h=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(d){let C=d;if(C.data.eventId===l)switch(C.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(C.data.response);break;default:clearTimeout(h),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function En(){return window}function gA(n){En().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ry(){return typeof En().WorkerGlobalScope<"u"&&typeof En().importScripts=="function"}async function CA(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function mA(){return navigator?.serviceWorker?.controller||null}function EA(){return Ry()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Py="firebaseLocalStorageDb",_A=1,Di="firebaseLocalStorage",xu="fbase_key",Y_="firebase:auth:idb",yA=800,wA=3,X_=800,Ea=2500,wi="DB_TIMEOUT",cs=class{constructor(e){this.request=e}toPromise(e=Ea){return new Promise((t,r)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}r(new Error(wi))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),r(this.request.error))})})}};function Ku(n,e){return n.transaction([Di],e?"readwrite":"readonly").objectStore(Di)}function DA(){let n=indexedDB.deleteDatabase(Py);return new cs(n).toPromise()}function Ny(){let n=indexedDB.open(Py,_A);return new Promise((e,t)=>{let r=!1,s=setTimeout(()=>{r||(r=!0,t(new Error(wi)))},Ea);n.addEventListener("error",()=>{r||(r=!0,clearTimeout(s),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let i=n.result;try{i.createObjectStore(Di,{keyPath:xu})}catch(o){r||(r=!0,clearTimeout(s),t(o))}}),n.addEventListener("success",async()=>{let i=n.result;if(r){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(Di))r=!0,e(i);else{i.close();try{await DA();let o=await Ny();r=!0,e(o)}catch(o){r||(r=!0,t(o))}}})})}async function IA(n,e,t,r=Ea){let s=Ku(n,!0).put({[xu]:e,value:t});return new cs(s).toPromise(r)}async function TA(n,e){let t=Ku(n,!1).get(e),r=await new cs(t).toPromise();return r===void 0?null:r.value}function AA(n,e,t=Ea){let r=Ku(n,!0).delete(e);return new cs(r).toPromise(t)}function bA(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Z_(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch{return!0}}function Ud(n,e,t,r=Ea){let s=n.transaction([Di],"readwrite"),i=s.objectStore(Di);return new Promise((o,c)=>{let u=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!u){u=!0;try{s.abort()}catch{}c(new Error(wi))}},r),C=p=>{u||(u=!0,clearTimeout(d),o(p))},y=p=>{u||(u=!0,clearTimeout(d),c(p))};try{s.addEventListener("complete",()=>{l&&C(h)}),s.addEventListener("error",()=>y(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>y(bA(s)));let p=i.get(e);p.addEventListener("error",()=>y(p.error)),p.addEventListener("success",()=>{if(!u)try{let b=p.result,R=b?.value??null,{request:M,changed:K}=t(i,b);if(!M){h={changed:!1,skipped:!0,existingValue:R},l=!0;return}h={changed:K,skipped:!1,existingValue:R},M.addEventListener("error",()=>y(M.error)),M.addEventListener("success",()=>{l=!0})}catch(b){try{s.abort()}catch{}y(b)}})}catch(p){y(p)}})}var np=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=Ny();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let r=0;for(;;){if(!t())return;let s,i=null;try{let o=this._openDb();return i=this.dbPromise,s=await o,t()?await e(s):void 0}catch(o){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let u=this.dbPromise;this.dbPromise=null;try{(await u).close()}catch{}}if(o instanceof Error&&o.message===wi||!t()||r++>wA)throw o}}}async initializeServiceWorkerMessaging(){return Ry()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ou._getInstance(EA()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await CA(),!this.activeServiceWorker)return;this.sender=new tp(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||mA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await IA(e,Ru,"1",X_),await AA(e,Ru,X_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===wi}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Ud(i,e,(o,c)=>({changed:Z_(c,t),request:o.put({[xu]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,r){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(o=>Ud(o,e,(c,u)=>{let l=u?.value??null;return r(l)?{changed:Z_(u,t),request:c.put({[xu]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(r=>TA(r,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===wi&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let r=await this._withRetries(s=>Ud(s,e,(i,o)=>({changed:o!==void 0,request:i.delete(e)})));return delete this.localCache[e],r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let o=Ku(i,!1).getAll();return new cs(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let r=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:o}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),r.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),r.push(i));return r}catch(t){return!this.isClosing&&e===this.pollGeneration&&ea(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(Y_);return e.onmessage=t=>{let r=t.data?.key;typeof r=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,r)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(Y_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},yA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};np.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ey(n,e){return ht(n,"POST","/v2/accounts/mfaSignIn:start",tt(n,e))}function vA(n,e){return ht(n,"POST","/v2/accounts/mfaSignIn:finalize",tt(n,e))}function SA(n,e){return ht(n,"POST","/v2/accounts/mfaSignIn:finalize",tt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aR=Ay("rcb"),cR=new ns(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eu="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function RA(n,e,t){if(!n._getRecaptchaConfig())try{await z0(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let s=r.session;if("phoneNumber"in r){te(s.type==="enroll",n,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await ia(n,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===sa){te(t?.type===Eu,l,"argument-error");let d=await Gd(l,h,t);return $_(l,d)}return $_(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{te(s.type==="signin",n,"internal-error");let i=r.multiFactorHint?.uid||r.multiFactorUid;te(i,n,"missing-multi-factor-info");let o={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await ia(n,o,"mfaSmsSignIn",async(h,d)=>{if(d.phoneSignInInfo.captchaResponse===sa){te(t?.type===Eu,h,"argument-error");let C=await Gd(h,d,t);return ey(h,C)}return ey(h,d)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await ia(n,s,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===sa){te(t?.type===Eu,u,"argument-error");let h=await Gd(u,l,t);return W_(u,h)}return W_(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Gd(n,e,t){te(t.type===Eu,n,"argument-error");let r=await t.verify();te(typeof r=="string",n,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,o=s.phoneEnrollmentInfo.captchaResponse,c=s.phoneEnrollmentInfo.clientType,u=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:r,captchaResponse:o,clientType:c,recaptchaVersion:u}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,o=s.phoneSignInInfo.clientType,c=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:i,clientType:o,recaptchaVersion:c}}),s}else return Object.assign(s,{recaptchaToken:r}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ca=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Cr(e)}verifyPhoneNumber(e,t){return RA(this.auth,e,Ne(t))}static credential(e,t){return Ba._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Ba._fromTokenResponse(t,r):null}};Ca.PROVIDER_ID="phone";Ca.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oy(n,e){return e?Gn(e):(te(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ma=class extends rs{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return yi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return yi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return yi(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function PA(n){return vy(n.auth,new ma(n),n.bypassAuthState)}function NA(n){let{auth:e,user:t}=n;return te(t,e,"internal-error"),aA(t,new ma(n),n.bypassAuthState)}async function OA(n){let{auth:e,user:t}=n;return te(t,e,"internal-error"),oA(t,new ma(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fu=class{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(c)(u)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return PA;case"linkViaPopup":case"linkViaRedirect":return OA;case"reauthViaPopup":case"reauthViaRedirect":return NA;default:Zt(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xA=new ns(2e3,1e4);async function mp(n,e,t){if(mt(n.app))return Promise.reject(Jt(n,"operation-not-supported-in-this-environment"));let r=Cr(n);A0(n,e,ha);let s=Oy(r,t);return new Lu(r,"signInViaPopup",e,s).executeNotNull()}var Lu=class n extends Fu{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,this.pollStopped=!1,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return te(e,this.auth,"internal-error"),e}async onExecution(){ts(this.filter.length===1,"Popup operations only handle one event");let e=Cp();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Jt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Jt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,n.currentPopupAction===this&&(n.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Jt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,xA.get())}};e()}};Lu.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FA="pendingRedirect",_u=new Map,rp=class extends Fu{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=_u.get(this.auth._key());if(!e){try{let r=await LA(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}_u.set(this.auth._key(),e)}return this.bypassAuthState||_u.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function LA(n,e){let t=MA(e),r=VA(n);if(!await r._isAvailable())return!1;let s=await r._get(t)==="true";return await r._remove(t),s}function kA(n,e){_u.set(n._key(),e)}function VA(n){return Gn(n._redirectPersistence)}function MA(n){return mu(FA,n.config.apiKey,n.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UA(n,e,t=!1){if(mt(n.app))return Promise.reject(gr(n));let r=Cr(n),s=Oy(r,e),o=await new rp(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GA=600*1e3,sp=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!HA(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!xy(e)){let r=e.error.code?.split("auth/")[1]||"internal-error";t.onError(Jt(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=GA&&this.cachedEventUids.clear(),this.cachedEventUids.has(ty(e))}saveEventToCache(e){this.cachedEventUids.add(ty(e)),this.lastProcessedEventTime=Date.now()}};function ty(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function xy({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function HA(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return xy(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qA(n,e={}){return ht(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,KA=/^https?/;async function JA(n){if(n.config.emulator)return;let{authorizedDomains:e}=await qA(n);for(let t of e)try{if(zA(t))return}catch{}Zt(n,"unauthorized-domain")}function zA(n){let e=qd(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!KA.test(t))return!1;if(jA.test(n))return r===n;let s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var WA=new ns(3e4,6e4);function ny(){let n=En().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function QA(n){return new Promise((e,t)=>{function r(){ny(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ny(),t(Jt(n,"network-request-failed"))},timeout:WA.get()})}if(En().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(En().gapi?.load)r();else{let s=Ay("iframefcb");return En()[s]=()=>{gapi.load?r():t(Jt(n,"network-request-failed"))},Ty(`${K0()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw yu=null,e})}var yu=null;function $A(n){return yu=yu||QA(n),yu}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YA=new ns(5e3,15e3),XA="__/auth/iframe",ZA="emulator/auth/iframe",eb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},tb=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function nb(n){let e=n.config;te(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?up(e,ZA):`https://${n.config.authDomain}/${XA}`,r={apiKey:e.apiKey,appName:n.name,v:$n},s=tb.get(n.config.apiHost);s&&(r.eid=s);let i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${ys(r).slice(1)}`}async function rb(n){let e=await $A(n),t=En().gapi;return te(t,n,"internal-error"),e.open({where:document.body,url:nb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:eb,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});let o=Jt(n,"network-request-failed"),c=En().setTimeout(()=>{i(o)},YA.get());function u(){En().clearTimeout(c),s(r)}r.ping(u).then(u,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sb={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ib=500,ob=600,ab="_blank",cb="http://localhost",ku=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function ub(n,e,t,r=ib,s=ob){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString(),c="",u={...sb,width:r.toString(),height:s.toString(),top:i,left:o},l=Je().toLowerCase();t&&(c=my(l)?ab:t),gy(l)&&(e=e||cb,u.scrollbars="yes");let h=Object.entries(u).reduce((C,[y,p])=>`${C}${y}=${p},`,"");if(M0(l)&&c!=="_self")return lb(e||"",c),new ku(null);let d=window.open(e||"",c,h);te(d,n,"popup-blocked");try{d.focus()}catch{}return new ku(d)}function lb(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bb="__/auth/handler",hb="emulator/auth/handler",fb=encodeURIComponent("fac");async function ry(n,e,t,r,s,i){te(n.config.authDomain,n,"auth-domain-config-required"),te(n.config.apiKey,n,"invalid-api-key");let o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:$n,eventId:s};if(e instanceof ha){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Og(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,d]of Object.entries(i||{}))o[h]=d}if(e instanceof os){let h=e.getScopes().filter(d=>d!=="");h.length>0&&(o.scopes=h.join(","))}n.tenantId&&(o.tid=n.tenantId);let c=o;for(let h of Object.keys(c))c[h]===void 0&&delete c[h];let u=await n._getAppCheckToken(),l=u?`#${fb}=${encodeURIComponent(u)}`:"";return`${db(n)}?${ys(c).slice(1)}${l}`}function db({config:n}){return n.emulator?up(n,hb):`https://${n.authDomain}/${Bb}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hd="webStorageSupport",ip=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ju,this._completeRedirectFn=UA,this._overrideRedirectResult=kA}async _openPopup(e,t,r,s){ts(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await ry(e,t,r,qd(),s);return ub(e,i,Cp())}async _openRedirect(e,t,r,s){await this._originValidation(e);let i=await ry(e,t,r,qd(),s);return gA(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(ts(i,"If manager is not set, promise should be"),i)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await rb(e),r=new sp(e);return t.register("authEvent",s=>(te(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Hd,{type:Hd},s=>{let i=s?.[0]?.[Hd];i!==void 0&&t(!!i),Zt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=JA(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Dy()||Cy()||hp()}},Ep=ip,Vu=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return mn("unexpected MultiFactorSessionType")}}},op=class n extends Vu{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return uA(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return vA(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Mu=class{constructor(){}static assertion(e){return op._fromCredential(e)}};Mu.FACTOR_ID="phone";var Uu=class{static assertionForEnrollment(e,t){return Gu._fromSecret(e,t)}static assertionForSignIn(e,t){return Gu._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;te(typeof t.user?.auth<"u","internal-error");let r=await lA(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Hu._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};Uu.FACTOR_ID="totp";var Gu=class n extends Vu{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return te(typeof this.secret<"u",e,"argument-error"),BA(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){te(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return SA(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Hu=class n{constructor(e,t,r,s,i,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(gu(e)||gu(t))&&(r=!0),r&&(gu(e)&&(e=this.auth.currentUser?.email||"unknownuser"),gu(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function gu(n){return typeof n>"u"||n?.length===0}var sy="@firebase/auth",iy="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ap=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){te(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function gb(n){Qn(new xt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;te(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Iy(n)},l=new Qd(r,s,i,u);return W0(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Qn(new xt("auth-internal",e=>{let t=Cr(e.getProvider("auth").getImmediate());return(r=>new ap(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Qt(sy,iy,pb(n)),Qt(sy,iy,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cb(){return document.getElementsByTagName("head")?.[0]??document}function mb(n){return new Promise((e,t)=>{let r=document.createElement("script");try{Zg(r,n)}catch(s){t(s);return}r.onload=e,r.onerror=s=>{let i=Jt("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",Cb().appendChild(r)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eb=300,uR=Ig("authIdTokenMaxAge")||Eb;q0({loadJS:mb,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});gb("Browser");var q=n=>document.getElementById(n);function Tt(n,e,t=!1){q(n).textContent=e,q(n).dataset.ok=t?"yes":"no"}function Ii(n){q("msg").textContent=n.code==="permission-denied"?"\u5C1A\u672A\u6388\u6743\uFF0C\u8BF7\u8054\u7CFB\u9879\u76EE\u6240\u6709\u8005\u6838\u5BF9 UID \u4E0E\u6570\u636E\u5E93\u89C4\u5219\u3002":"\u64CD\u4F5C\u672A\u5B8C\u6210\uFF1A"+(n.code||"\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u9879\u76EE\u914D\u7F6E")}async function _b(){if(location.protocol==="file:")return;let n=await fetch("/__/firebase/init.json",{cache:"no-store",signal:AbortSignal.timeout(12e3)});if(!n.ok)throw Error();let e=await n.json();if(e.projectId!=="drifting-camera-os"||!e.apiKey)throw Error("\u9879\u76EE\u914D\u7F6E\u4E0D\u5339\u914D");let t=Ol(e),r=fp(t,{persistence:ju,popupRedirectResolver:Ep}),s=vd(t),i=Kt(s,"cloudTests","pulse");Tt("host",e.projectId,!0);let o=()=>{},c=0,u=!1,l=q("workspaceFrame"),h=Kt(s,"heads054","shared"),d,C,y,p,b,R=!1,M=!1,K=!1,Q,ie=!1,_e=null,me=$=>Kt(s,"history054","abcde"[$%5]),A=$=>$?.uid?($.uid===r.currentUser?.uid?"\u6211":$.uid.slice(0,8))+" \xB7 "+$.at.toDate().toLocaleString():"",_=null,D=Ld(s),v={owner:"\u8D85\u7EA7\u7BA1\u7406\u5458",admin:"\u7BA1\u7406\u5458",viewer:"\u89C2\u5BDF\u5458"},T=()=>_?.role==="owner",N=matchMedia("(prefers-color-scheme:dark)");function w(){let $=q("theme").value,ee=$==="dark"||$==="auto"&&N.matches;document.documentElement.classList.toggle("night",ee),d?.postMessage({theme:ee});try{localStorage.setItem("appearance054",$)}catch{}}try{q("theme").value=localStorage.getItem("appearance054")||"auto"}catch{}q("theme").onchange=w,N.onchange=w,w();let nt=$=>Kt(s,"staff054",$);function zt($,ee){let le=document.createElement("p");return le.textContent=ee,$.append(le),le}q("manage").onclick=async()=>{let $=c,ee=q("team");q("panel").showModal(),ee.textContent="\u8BFB\u53D6\u4E2D\u2026";try{let le=await xd(Ci(s,"staff054")),je=await xd(L_(Ci(s,"audit054"),k_("at","desc"),V_(12)));if($!==c||!T())return;ee.replaceChildren(),le.forEach(Ce=>{let ye=Ce.data(),Wt=zt(ee,ye.icon+" "+ye.name+" \xB7 "+v[ye.role]+(ye.active?"":" \xB7 \u5DF2\u505C\u7528")+" \xB7 "+Ce.id);if(ye.role==="owner")return;let ot=document.createElement("button");ot.textContent="\u7F16\u8F91",ot.onclick=()=>{for(let _a of["name","role","icon","active"])q("f"+_a).value=String(ye[_a]);q("fid").value=Ce.id},Wt.append(ot)}),zt(ee,"\u6700\u8FD1 12 \u6B21\u5DE5\u7A0B\u4FDD\u5B58"),je.forEach(Ce=>{let ye=Ce.data();zt(ee,"v"+ye.version+" \xB7 "+A(ye)+" \xB7 \u5199\u5165 "+ye.changes+" \u6761")})}catch{ee.textContent="\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650"}},q("staffForm").onsubmit=async $=>{$.preventDefault();let ee=q("fid").value.trim();if(!(!T()||!confirm("\u786E\u8BA4\u4FEE\u6539\u6B64 UID \u7684\u6743\u9650\uFF1F\u8BF7\u5148\u6838\u5BF9\u8D26\u53F7\u8EAB\u4EFD\u3002")))try{await Fd(nt(ee),{name:q("fname").value.trim(),role:q("frole").value,icon:q("ficon").value,active:q("factive").value==="true"}),q("staffForm").reset(),q("manage").onclick()}catch{alert("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u6838\u5BF9 UID\u3001\u6635\u79F0\u53CA\u6743\u9650")}},q("legacy").onclick=async()=>{let $=c;if(!(!T()||y?.version!==0||R||b))try{let ee=(await _i(Kt(s,"betaWorkspaces","shared"))).data();if(!ee)return alert("\u6CA1\u6709\u65E7\u7248\u5DE5\u7A0B");let le=JSON.parse(ee.payload);Hi(le),$===c&&y.version===0&&!b&&!R&&confirm("\u65E7\u4E91\u7AEF\uFF1A"+le.p.length+" \u9879\u76EE\u3001"+le.m.length+" \u6210\u5458\u3001"+le.c.length+" \u76F8\u673A\u3002\u4EC5\u865A\u6784\u8D44\u6599\uFF0C\u8F7D\u5165\u4E3A\u8349\u7A3F\uFF1F")&&Bs(ee,!1,!0)}catch(ee){alert("\u65E0\u6CD5\u8FC1\u79FB\uFF1A"+ee.message)}};function ls(){clearTimeout(Q),b&&!K&&!R&&M&&p===y.version&&(Q=setTimeout(()=>Ti(!0),3e3))}async function Bs($,ee=!1,le=!1){if(!M||R||!ie)return;clearTimeout(Q),R=!0,_e={row:$,restore:le},ke();let je=c;l.inert=!0;try{let Ce=await D.read($,!le);if(je!==c||!d||_e?.row!==$)return;_e.row=Ce,d.postMessage({initial:ee,restore:le,payload:Ce.payload})}catch{je===c&&(R=!1,l.inert=p==null,ke("\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u70B9\u8F7D\u5165\u6700\u65B0"))}}function ke($){if(ie&&M&&p==null&&!R&&!$&&l.inert)return Bs(y,!0);q("legacy").hidden=!T()||p!==0||!!b||R||y?.version!==0,q("blank").hidden=q("historyBtn").hidden=!T(),q("historyBtn").disabled=R||!M||!ie||p!==y?.version,q("blank").disabled=R||p==null,q("exportBtn").disabled=R||p==null;let ee=r.currentUser,le=(_?.name||ee?.email||ee?.uid?.slice(0,8)||"")+(y?.uid?" \xB7 \u6700\u8FD1\uFF1A"+A(y):"");q("syncState").parentElement.querySelector("strong").textContent="V0.5.4 \xB7 "+le;let je=y&&p!==y.version;q("syncState").textContent=$||(M?R?"\u5904\u7406\u4E2D\u2026":je?"\u8BF7\u8F7D\u5165\u4E91\u7AEF v"+y.version+(b?"\uFF08\u5148\u5BFC\u51FA\u8349\u7A3F\uFF09":""):b?K?"\u8349\u7A3F \xB7 \u9700\u624B\u52A8\u4FDD\u5B58":"\u5F85\u81EA\u52A8\u4FDD\u5B58":"\u5DF2\u540C\u6B65 v"+p:"\u4E91\u7AEF\u672A\u8FDE\u63A5"),q("pull").disabled=!M||R||!d,q("push").disabled=!M||R||!b||!!je}function hs(){clearTimeout(Q),ie=K=!1,_e=null,q("versions").close(),q("rows").replaceChildren(),C?.(),d?.close(),d=y=p=b=null,R=M=!1,ke()}window.addEventListener("beforeunload",$=>{b&&($.preventDefault(),$.returnValue=!0)});function Ju(){l.inert=!0;let $=c;C=pu(h,{includeMetadataChanges:!0},ee=>{$!==c||ee.metadata.hasPendingWrites||(M=!ee.metadata.fromCache,M&&(y=ee.exists()?ee.data():{version:0,payload:null},p!=null&&ls()),ke())},ee=>{$===c&&(M=!1,ke("\u5171\u4EAB\u8BFB\u53D6\u5931\u8D25\uFF1A"+ee.code))})}window.addEventListener("message",$=>{if($.source!==l.contentWindow||$.origin!=="null"||$.data!=="ready054"||!l.dataset.loaded||d)return;let ee=new MessageChannel;d=ee.port1,d.onmessage=({data:le})=>{d===ee.port1&&(le==="ready"&&(ie=!0,w()),le?.draft&&(b=le.draft,K=le.manualOnly,ls()),le==="loaded"&&(p=_e.restore?p:_e.row.version,K=_e.restore,b=K?_e.row.payload:null,R=!1,l.inert=!1),(le==="cancel"||le==="failed")&&(R=!1,l.inert=p==null,ls()),ke(le==="failed"?"\u8F7D\u5165\u5931\u8D25":null))},q("pull").onclick=()=>{!M||R||!y||Bs(y)},$.source.postMessage("connect054","*",[ee.port2]),ke()}),q("exportBtn").onclick=()=>d.postMessage("export"),q("blank").onclick=()=>d.postMessage("blank"),q("historyBtn").onclick=async()=>{let $=c,ee=q("rows");ee.textContent="\u8BFB\u53D6\u4E2D\u2026",q("versions").showModal();try{let le=await Promise.all([0,1,2,3,4].map(Ce=>_i(me(Ce))));if($!==c)return;ee.textContent="\u6682\u65E0\u5386\u53F2\u7248\u672C";let je=le.filter(Ce=>Ce.exists()).map(Ce=>Ce.data()).sort((Ce,ye)=>ye.version-Ce.version);je.length&&ee.replaceChildren();for(let Ce of je){let ye=document.createElement("button");ye.textContent="\u6062\u590D v"+Ce.version+" \xB7 "+A(Ce),ye.onclick=()=>{if(R||!M||p!==y.version)return alert("\u8BF7\u5173\u95ED\u5386\u53F2\u5E76\u6838\u5BF9\u4E91\u7AEF\u7248\u672C");q("versions").close(),Bs(Ce,!1,!0)},ee.append(ye)}}catch{ee.textContent="\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u65B0\u7248\u89C4\u5219"}},q("push").onclick=()=>Ti(!1);async function Ti($){if(clearTimeout(Q),$&&K)return;if($&&p===0)return K=!0,ke("\u9996\u6B21\u5EFA\u5E93\uFF0C\u8BF7\u70B9\u7ACB\u5373\u4FDD\u5B58\u786E\u8BA4");if(!u||!M||R||!b||y.version!==p)return;if(p===0&&!T())return K=!0,ke("\u8BF7\u8D85\u7EA7\u7BA1\u7406\u5458\u5148\u521D\u59CB\u5316");try{Hi(JSON.parse(b))}catch(ye){K=!0,ke("\u672A\u4FDD\u5B58\uFF1A"+ye.message);return}if(new Blob([b]).size>32e6)return K=!0,ke("\u8D85\u51FA\u5BB9\u91CF\uFF0C\u8BF7\u5148\u5BFC\u51FA"),alert("\u8D85\u8FC7 32 MB\uFF0C\u8BF7\u5148\u5BFC\u51FA\u8349\u7A3F\uFF0C\u51CF\u5C11\u56FE\u7247\u540E\u518D\u4FDD\u5B58\u3002");if(!$&&!confirm("\u5C06\u6574\u4E2A\u8349\u7A3F\u4FDD\u5B58\u5230\u5171\u4EAB\u6D4B\u8BD5\u533A\u5E76\u66FF\u6362\u4E0A\u4E00\u7248\uFF0C\u6240\u6709\u6D4B\u8BD5\u8D26\u53F7\u53EF\u89C1\u3002\u4EC5\u9650\u865A\u6784\u8D44\u6599\uFF0C\u786E\u8BA4\u4FDD\u5B58\uFF1F"))return;let ee=b,le=p,je=c,Ce=r.currentUser.uid;R=!0,ke();try{let ye=await U_(s,async Wt=>{let ot=await Wt.get(h);if(je!==c||!u)throw Error();if((ot.exists()?ot.data().version:0)!==le)throw Error("conflict");return ot.exists()&&Wt.set(me(le),ot.data()),D.commit(Wt,h,ee,le+1,Ce)});if(je!==c)return;ye(),p=le+1,y.version<p&&(y={version:p,payload:ee}),b===ee&&(b=null,K=!1,d.postMessage("saved")),R=!1,ke(),ls()}catch(ye){je===c&&(R=!1,K=!0,ke(ye.message==="conflict"?"\u7248\u672C\u51B2\u7A81\uFF0C\u8BF7\u5148\u5BFC\u51FA\u518D\u8F7D\u5165":"\u672A\u4FDD\u5B58\uFF1A"+(ye.code||"\u8BF7\u91CD\u8BD5")))}}function fs(){q("topbar").append(q("theme")),q("workspaceShell").hidden=!0,q("topbar").hidden=q("diagnostic").hidden=!1}function ds(){q("panel").close(),q("team").replaceChildren(),q("staffForm").reset(),hs(),fs(),l.src="about:blank",l.dataset.loaded=""}function _n($){u=$,q("enter").disabled=q("send").disabled=!$,$?ke():fs()}q("enter").onclick=()=>{!u||!r.currentUser||(l.dataset.loaded||(Ju(),l.src="/workspace.html?v=054",l.dataset.loaded="yes"),q("topbar").hidden=q("diagnostic").hidden=!0,q("workspaceBar").prepend(q("theme")),q("workspaceShell").hidden=!1)},q("diagnose").onclick=fs;function ps(){l.dataset.loaded&&!confirm("\u9000\u51FA\u4F1A\u4E22\u5931\u672A\u4E0A\u4F20\u7684\u8349\u7A3F\u3002\u786E\u8BA4\u9000\u51FA\uFF1F")||gp(r).catch(Ii)}q("exitWorkspace").onclick=ps,q("submit").disabled=q("google").disabled=!1;function gs($){q("msg").textContent="",Tt("auth","\u767B\u5F55\u4E2D"),$().catch(ee=>{Tt("auth","\u767B\u5F55\u5931\u8D25"),Ii(ee)}).finally(()=>{q("pw").value=""})}q("login").onsubmit=$=>{$.preventDefault(),gs(()=>dp(r,q("email").value.trim(),q("pw").value))},q("google").onclick=()=>gs(()=>mp(r,new as)),q("logout").onclick=ps,pp(r,$=>{o(),_=null,D=Ld(s),q("manage").hidden=!0;let ee=++c;if(ds(),_n(!1),q("msg").textContent="",q("login").hidden=!!$,q("work").hidden=!$,Tt("read","\u7B49\u5F85\u6388\u6743"),Tt("write","\u672A\u6D4B\u8BD5"),Tt("live","\u672A\u8FDE\u63A5"),Tt("auth",$?"\u5DF2\u767B\u5F55":"\u672A\u767B\u5F55",!!$),q("who").textContent=$?"\u5F53\u524D UID\uFF1A"+$.uid:"",q("result").textContent="\u7B49\u5F85\u670D\u52A1\u5668\u54CD\u5E94",!$)return;let le=pu(nt($.uid),{includeMetadataChanges:!0},Ce=>{if(ee!==c||Ce.metadata.fromCache||Ce.metadata.hasPendingWrites)return;let ye=Ce.data();if(_&&(!ye?.active||ye.role!==_.role)&&ds(),_=ye,q("manage").hidden=!T()||!_?.active,q("send").hidden=_?.role==="viewer",q("result").textContent="",!_?.active){_n(!1),Tt("read","\u5F85\u6388\u6743"),q("msg").textContent="\u8BF7\u8054\u7CFB\u8D1F\u8D23\u4EBA\u6838\u5BF9\u4E0A\u65B9 UID";return}q("msg").textContent="",Tt("read",v[_.role],!0),Tt("live","\u5DF2\u8FDE\u63A5",!0),q("who").textContent=_.icon+" "+_.name+" \xB7 "+v[_.role]+" \xB7 UID\uFF1A"+$.uid,_n(_.role!=="viewer"),_.role==="viewer"&&(q("result").textContent="\u4EC5\u67E5\u770B\u7EDF\u8BA1",_i(Kt(s,"summary054","counts")).then(Wt=>{if(ee!==c||_!==ye)return;let ot=Wt.data();q("result").textContent=ot?"\u9879\u76EE "+ot.projects+" \xB7 \u6210\u5458 "+ot.members+" \xB7 \u76F8\u673A "+ot.cameras:"\u6682\u65E0\u7EDF\u8BA1"}).catch(Ii))},Ce=>{ee===c&&(ds(),_n(!1),Ii(Ce))}),je=pu(i,Ce=>{ee===c&&_?.active&&_.role!=="viewer"&&(q("result").textContent=Ce.exists()?"\u6D4B\u8BD5\u7801\uFF1A"+Ce.data().code:"\u5DF2\u8FDE\u63A5")},()=>{});o=()=>{le(),je()}}),q("send").onclick=async()=>{if(!u)return;let $=c,ee=crypto.randomUUID().slice(0,8).toUpperCase();q("send").disabled=!0,Tt("write","\u7B49\u5F85\u670D\u52A1\u5668\u786E\u8BA4");try{await Fd(i,{code:ee,at:Ko()}),$===c&&Tt("write","\u5DF2\u786E\u8BA4 \xB7 "+ee,!0)}catch(le){$===c&&(Tt("write","\u5931\u8D25"),Ii(le))}finally{$===c&&(q("send").disabled=!u)}}}_b().catch(n=>{Tt("host","\u8BFB\u53D6\u5931\u8D25"),Ii(n)});})();
