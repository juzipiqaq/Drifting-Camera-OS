(()=>{var Y2=()=>{};/**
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
 */var e4=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},t0=function(n){let e=[],t=0,r=0;for(;t<n.length;){let s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){let i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=n[t++],o=n[t++],c=n[t++],u=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},t4={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){let i=n[s],o=s+1<n.length,c=o?n[s+1]:0,u=s+2<n.length,l=u?n[s+2]:0,h=i>>2,d=(i&3)<<4|c>>4,m=(c&15)<<2|l>>6,C=l&63;u||(C=64,o||(m=64)),r.push(t[h],t[d],t[m],t[C])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(e4(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):t0(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){let i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;let l=s<n.length?t[n.charAt(s)]:64;++s;let d=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||l==null||d==null)throw new $l;let m=i<<2|c>>4;if(r.push(m),l!==64){let C=c<<4&240|l>>2;if(r.push(C),d!==64){let p=l<<6&192|d;r.push(p)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},$l=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},n0=function(n){let e=e4(n);return t4.encodeByteArray(e,!0)},_o=function(n){return n0(n).replace(/\./g,"")},fc=function(n){try{return t4.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function n4(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var r0=()=>n4().__FIREBASE_DEFAULTS__,s0=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},i0=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,o0=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Z2=new Set;function Wl(n){Z2.has(n)||(Z2.add(n),console.warn(`[@firebase/util] ${n}`))}function a0(n){if(typeof n!="string")return!1;let e=o0.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function c0(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(Wl("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!i0.test(t))Wl(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let r of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[r];a0(s)||(Wl(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[r])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var u0=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&fc(n[1]);return e?c0(JSON.parse(e)):void 0},pc=()=>{try{return Y2()||r0()||s0()||u0()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},r4=n=>pc()?.emulatorHosts?.[n],mc=n=>{let e=r4(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Zl=()=>pc()?.config,s4=n=>pc()?.[`_${n}`];/**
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
 */var Xs=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function i4(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...n};return[_o(JSON.stringify(t)),_o(JSON.stringify(o)),""].join(".")}/**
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
 */function rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function o4(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())}function l0(){let n=pc()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function a4(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function c4(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function u4(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function l4(){let n=rt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function h4(){return!l0()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Xl(){try{return typeof indexedDB=="object"}catch{return!1}}function B4(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var h0="FirebaseError",_t=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=h0,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Gn.prototype.create)}},Gn=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?B0(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new _t(s,c,r)}};function B0(n,e){try{let t=0,r="";for(;t<n.length;){let s=n.indexOf("{$",t);if(s===-1){r+=n.substring(t);break}let i=n.indexOf("}",s+2);if(i===-1){r+=n.substring(t);break}let o=n.substring(s+2,i),c=e[o];r+=n.substring(t,s)+(c!=null?String(c):`<${o}?>`),t=i+1}return r}catch{return n}}/**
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
 */function d4(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Hn(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let s of t){if(!r.includes(s))return!1;let i=n[s],o=e[s];if(X2(i)&&X2(o)){if(!Hn(i,o))return!1}else if(i!==o)return!1}for(let s of r)if(!t.includes(s))return!1;return!0}function X2(n){return n!==null&&typeof n=="object"}/**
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
 */function ei(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function ti(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function ni(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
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
 */function f4(n,e){let t=new Yl(n,e);return t.subscribe.bind(t)}var Yl=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");d0(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=Ql),s.error===void 0&&(s.error=Ql),s.complete===void 0&&(s.complete=Ql);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function d0(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ql(){}/**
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
 */var ME=14400*1e3;/**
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
 */function qn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function yo(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */var St=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Xr="[DEFAULT]";/**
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
 */var eh=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Xs;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(p0(e))try{this.getOrInitializeService({instanceIdentifier:Xr})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Xr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xr){return this.instances.has(e)}getOptions(e=Xr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[i,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);let i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:f0(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Xr){return this.component?this.component.multipleInstances?e:Xr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function f0(n){return n===Xr?void 0:n}function p0(n){return n.instantiationMode==="EAGER"}/**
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
 */var gc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new eh(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var p4;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(p4||(p4={}));var m4;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(m4||(m4={}));/**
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
 */var m0=[],Ee;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Ee||(Ee={}));var g0={debug:Ee.DEBUG,verbose:Ee.VERBOSE,info:Ee.INFO,warn:Ee.WARN,error:Ee.ERROR,silent:Ee.SILENT},C0=Ee.INFO,E0={[Ee.DEBUG]:"log",[Ee.VERBOSE]:"log",[Ee.INFO]:"info",[Ee.WARN]:"warn",[Ee.ERROR]:"error"},_0=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),s=E0[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},wr=class{constructor(e){this.name=e,this._logLevel=C0,this._logHandler=_0,this._userLogHandler=null,m0.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ee))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?g0[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ee.DEBUG,...e),this._logHandler(this,Ee.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ee.VERBOSE,...e),this._logHandler(this,Ee.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ee.INFO,...e),this._logHandler(this,Ee.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ee.WARN,...e),this._logHandler(this,Ee.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ee.ERROR,...e),this._logHandler(this,Ee.ERROR,...e)}};var y0=(n,e)=>e.some(t=>n instanceof t),g4,C4;function w0(){return g4||(g4=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function D0(){return C4||(C4=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var E4=new WeakMap,nh=new WeakMap,_4=new WeakMap,th=new WeakMap,sh=new WeakMap;function I0(n){let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Cn(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&E4.set(t,n)}).catch(()=>{}),sh.set(e,n),e}function T0(n){if(nh.has(n))return;let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});nh.set(n,e)}var rh={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return nh.get(n);if(e==="objectStoreNames")return n.objectStoreNames||_4.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Cn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function y4(n){rh=n(rh)}function b0(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Cc(this),e,...t);return _4.set(r,e.sort?e.sort():[e]),Cn(r)}:D0().includes(n)?function(...e){return n.apply(Cc(this),e),Cn(E4.get(this))}:function(...e){return Cn(n.apply(Cc(this),e))}}function v0(n){return typeof n=="function"?b0(n):(n instanceof IDBTransaction&&T0(n),y0(n,w0())?new Proxy(n,rh):n)}function Cn(n){if(n instanceof IDBRequest)return I0(n);if(th.has(n))return th.get(n);let e=v0(n);return e!==n&&(th.set(n,e),sh.set(e,n)),e}var Cc=n=>sh.get(n);function D4(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){let o=indexedDB.open(n,e),c=Cn(o);return r&&o.addEventListener("upgradeneeded",u=>{r(Cn(o.result),u.oldVersion,u.newVersion,Cn(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var A0=["get","getKey","getAll","getAllKeys","count"],S0=["put","add","delete","clear"],ih=new Map;function w4(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ih.get(e))return ih.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,s=S0.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||A0.includes(t)))return;let i=async function(o,...c){let u=this.transaction(o,s?"readwrite":"readonly"),l=u.store;return r&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),s&&u.done]))[0]};return ih.set(e,i),i}y4(n=>({...n,get:(e,t,r)=>w4(e,t)||n.get(e,t,r),has:(e,t)=>!!w4(e,t)||n.has(e,t)}));/**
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
 */var ah=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(R0(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function R0(n){return n.getComponent()?.type==="VERSION"}var ch="@firebase/app",I4="0.16.8";/**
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
 */var En=new wr("@firebase/app"),N0="@firebase/app-compat",P0="@firebase/analytics-compat",O0="@firebase/analytics",x0="@firebase/app-check-compat",F0="@firebase/app-check",k0="@firebase/auth",L0="@firebase/auth-compat",M0="@firebase/crashlytics",V0="@firebase/database",U0="@firebase/data-connect",G0="@firebase/database-compat",H0="@firebase/functions",q0="@firebase/functions-compat",j0="@firebase/installations",J0="@firebase/installations-compat",K0="@firebase/messaging",z0="@firebase/messaging-compat",W0="@firebase/performance",Q0="@firebase/performance-compat",$0="@firebase/remote-config",Y0="@firebase/remote-config-compat",Z0="@firebase/storage",X0="@firebase/storage-compat",eg="@firebase/firestore",tg="@firebase/ai",ng="@firebase/firestore-compat",rg="firebase",sg="13.5.0";/**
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
 */var uh="[DEFAULT]",ig={[ch]:"fire-core",[N0]:"fire-core-compat",[O0]:"fire-analytics",[P0]:"fire-analytics-compat",[F0]:"fire-app-check",[x0]:"fire-app-check-compat",[k0]:"fire-auth",[L0]:"fire-auth-compat",[M0]:"fire-cls",[V0]:"fire-rtdb",[U0]:"fire-data-connect",[G0]:"fire-rtdb-compat",[H0]:"fire-fn",[q0]:"fire-fn-compat",[j0]:"fire-iid",[J0]:"fire-iid-compat",[K0]:"fire-fcm",[z0]:"fire-fcm-compat",[W0]:"fire-perf",[Q0]:"fire-perf-compat",[$0]:"fire-rc",[Y0]:"fire-rc-compat",[Z0]:"fire-gcs",[X0]:"fire-gcs-compat",[eg]:"fire-fst",[ng]:"fire-fst-compat",[tg]:"fire-vertex","fire-js":"fire-js",[rg]:"fire-js-all"};/**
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
 */var _c=new Map,og=new Map,lh=new Map;function T4(n,e){try{n.container.addComponent(e)}catch(t){En.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function _n(n){let e=n.name;if(lh.has(e))return En.debug(`There were multiple attempts to register component ${e}.`),!1;lh.set(e,n);for(let t of _c.values())T4(t,n);for(let t of og.values())T4(t,n);return!0}function ri(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Bt(n){return n==null?!1:n.settings!==void 0}/**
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
 */var ag={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},jn=new Gn("app","Firebase",ag);/**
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
 */var hh=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new St("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw jn.create("app-deleted",{appName:this._name})}};/**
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
 */var Dr=sg;function ph(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:uh,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw jn.create("bad-app-name",{appName:String(s)});if(t||(t=Zl()),!t)throw jn.create("no-options");let i=_c.get(s);if(i)if(Hn(t,i.options)){if(Hn(r,i.config))return i;throw jn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(r)})}else throw jn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let o=new gc(s);for(let u of lh.values())o.addComponent(u);let c=new hh(t,r,o);return _c.set(s,c),c}function Do(n=uh){let e=_c.get(n);if(!e&&n===uh&&Zl())return ph();if(!e)throw jn.create("no-app",{appName:n});return e}function Rt(n,e,t){let r=ig[n]??n;t&&(r+=`-${t}`);let s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),En.warn(o.join(" "));return}_n(new St(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var cg="firebase-heartbeat-database",ug=1,wo="firebase-heartbeat-store",oh=null;function S4(){return oh||(oh=D4(cg,ug,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(wo)}catch(t){console.warn(t)}}}}).catch(n=>{throw jn.create("idb-open",{originalErrorMessage:n.message})})),oh}async function lg(n){try{let t=(await S4()).transaction(wo),r=await t.objectStore(wo).get(R4(n));return await t.done,r}catch(e){if(e instanceof _t)En.warn(e.message);else{let t=jn.create("idb-get",{originalErrorMessage:e?.message});En.warn(t.message)}}}async function b4(n,e){try{let r=(await S4()).transaction(wo,"readwrite");await r.objectStore(wo).put(e,R4(n)),await r.done}catch(t){if(t instanceof _t)En.warn(t.message);else{let r=jn.create("idb-set",{originalErrorMessage:t?.message});En.warn(r.message)}}}function R4(n){return`${n.name}!${n.options.appId}`}/**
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
 */var hg=1024,Bg=30,Bh=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new dh(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=v4();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(s=>s.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>Bg){let s=fg(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){En.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=v4(),{heartbeatsToSend:t,unsentEntries:r}=dg(this._heartbeatsCache.heartbeats),s=_o(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return En.warn(e),""}}};function v4(){return new Date().toISOString().substring(0,10)}function dg(n,e=hg){let t=[],r=n.slice();for(let s of n){let i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),A4(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),A4(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var dh=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Xl()?B4().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await lg(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return b4(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return b4(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function A4(n){return _o(JSON.stringify({version:2,heartbeats:n})).length}function fg(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function pg(n){_n(new St("platform-logger",e=>new ah(e),"PRIVATE")),_n(new St("heartbeat",e=>new Bh(e),"PRIVATE")),Rt(ch,I4,n),Rt(ch,I4,"esm2020"),Rt("fire-js","")}/**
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
 */var fh="firebase-js-sdk-policy",mg=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Ec,N4=!1;function P4(n){if(!mg.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function gg(){if(Ec===void 0){Ec=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{Ec=n.createPolicy(fh,{createScriptURL:P4})}catch{N4=!0}}return Ec}function O4(n,e){P4(e);let t=gg();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(r){throw N4&&En.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${fh}" Trusted Types policy. To fix this, add "${fh}" to the trusted-types directive of the page's Content-Security-Policy.`),r}}/**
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
 */pg("");/**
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
 */var Cg="type.googleapis.com/google.protobuf.Int64Value",Eg="type.googleapis.com/google.protobuf.UInt64Value";function L4(n,e){let t={};for(let r in n)n.hasOwnProperty(r)&&(t[r]=e(n[r]));return t}function yc(n){if(n==null)return null;if(n instanceof Number&&(n=n.valueOf()),typeof n=="number"&&isFinite(n)||n===!0||n===!1||Object.prototype.toString.call(n)==="[object String]")return n;if(n instanceof Date)return n.toISOString();if(Array.isArray(n))return n.map(e=>yc(e));if(typeof n=="function"||typeof n=="object")return L4(n,e=>yc(e));throw new Error("Data cannot be encoded in JSON: "+n)}function si(n){if(n==null)return n;if(n["@type"])switch(n["@type"]){case Cg:case Eg:{let e=Number(n.value);if(isNaN(e))throw new Error("Data cannot be decoded from JSON: "+n);return e}default:throw new Error("Data cannot be decoded from JSON: "+n)}return Array.isArray(n)?n.map(e=>si(e)):typeof n=="function"||typeof n=="object"?L4(n,e=>si(e)):n}/**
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
 */var _h="functions";/**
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
 */var x4={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},yt=class n extends _t{constructor(e,t,r,s,i){super(`${_h}/${e}`,t||"",s!=null?{url:s}:void 0),this.details=r,this.cause=i,Object.setPrototypeOf(this,n.prototype)}};function _g(n){if(n>=200&&n<300)return"ok";switch(n){case 0:return"internal";case 400:return"invalid-argument";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 409:return"aborted";case 429:return"resource-exhausted";case 499:return"cancelled";case 500:return"internal";case 501:return"unimplemented";case 503:return"unavailable";case 504:return"deadline-exceeded"}return"unknown"}function wc(n,e,t,r){let s=_g(n),i=s,o;try{let c=e&&e.error;if(c){let u=c.status;if(typeof u=="string"){if(!x4[u])return new yt("internal",`Unknown backend error status: ${u} [${n}]`,void 0,t,r);s=x4[u],i=`Backend error status: ${u}`}let l=c.message;typeof l=="string"&&(i=l),o=c.details,o!==void 0&&(o=si(o))}}catch{}return s==="ok"?null:new yt(s,`${i} [${n}]`,o,t,r)}/**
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
 */var mh=class{constructor(e,t,r,s){this.app=e,this.auth=null,this.messaging=null,this.appCheck=null,this.serverAppAppCheckToken=null,Bt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.auth=t.getImmediate({optional:!0}),this.messaging=r.getImmediate({optional:!0}),this.auth||t.get().then(i=>this.auth=i,()=>{}),this.messaging||r.get().then(i=>this.messaging=i,()=>{}),this.appCheck||s?.get().then(i=>this.appCheck=i,()=>{})}async getAuthToken(){if(this.auth)try{return(await this.auth.getToken())?.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(e){if(this.serverAppAppCheckToken)return this.serverAppAppCheckToken;if(this.appCheck){let t=e?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return t.error?null:t.token}return null}async getContext(e){let t=await this.getAuthToken(),r=await this.getMessagingToken(),s=await this.getAppCheckToken(e);return{authToken:t,messagingToken:r,appCheckToken:s}}};/**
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
 */var gh="us-central1",yg=/^data: (.*?)(?:\n|$)/;function wg(n){let e=null;return{promise:new Promise((t,r)=>{e=setTimeout(()=>{r(new yt("deadline-exceeded","deadline-exceeded"))},n)}),cancel:()=>{e&&clearTimeout(e)}}}var Ch=class{constructor(e,t,r,s,i=gh,o=(...c)=>fetch(...c)){this.app=e,this.fetchImpl=o,this.emulatorOrigin=null,this.contextProvider=new mh(e,t,r,s),this.cancelAllRequests=new Promise(c=>{this.deleteService=()=>Promise.resolve(c())});try{let c=new URL(i);this.customDomain=c.origin+(c.pathname==="/"?"":c.pathname),this.region=gh}catch{this.customDomain=null,this.region=i}}_delete(){return this.deleteService()}_url(e){let t=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${t}/${this.region}/${e}`:this.customDomain!==null?`${this.customDomain}/${e}`:`https://${this.region}-${t}.cloudfunctions.net/${e}`}};function Dg(n,e,t){let r=qn(e);n.emulatorOrigin=`http${r?"s":""}://${e}:${t}`,r&&yo(n.emulatorOrigin+"/backends")}function Ig(n,e,t){let r=s=>bg(n,e,s,t||{});return r.stream=(s,i)=>Ag(n,e,s,i),r}function M4(n){return n.emulatorOrigin&&qn(n.emulatorOrigin)?"include":void 0}function Eh(n,e){return n!=null&&typeof n=="object"&&"name"in n&&n.name==="AbortError"||!!e?.aborted}async function Tg(n,e,t,r,s,i){t["Content-Type"]="application/json";let o;try{o=await r(n,{method:"POST",body:JSON.stringify(e),headers:t,signal:i,credentials:M4(s)})}catch(l){if(Eh(l,i))throw new yt("cancelled","Request was cancelled.",void 0,n,l);return{status:0,json:null,error:l}}let c=null,u;try{c=await o.json()}catch(l){if(Eh(l,i))throw new yt("cancelled","Request was cancelled.",void 0,n,l);u=l}return{status:o.status,json:c,error:u}}async function V4(n,e){let t={},r=await n.contextProvider.getContext(e.limitedUseAppCheckTokens);return r.authToken&&(t.Authorization="Bearer "+r.authToken),r.messagingToken&&(t["Firebase-Instance-ID-Token"]=r.messagingToken),r.appCheckToken!==null&&(t["X-Firebase-AppCheck"]=r.appCheckToken),t}function bg(n,e,t,r){let s=n._url(e);return vg(n,s,t,r)}async function vg(n,e,t,r){t=yc(t);let s={data:t},i=await V4(n,r),o=r.timeout||7e4,c=wg(o),u;try{u=await Promise.race([Tg(e,s,i,n.fetchImpl,n,r.signal),c.promise,n.cancelAllRequests])}finally{c.cancel()}if(!u)throw new yt("cancelled","Firebase Functions instance was deleted.");let l=wc(u.status,u.json,e,u.error);if(l)throw l;if(!u.json)throw new yt("internal","Response is not valid JSON object.",void 0,e,u.error);let h=u.json.data;if(typeof h>"u"&&(h=u.json.result),typeof h>"u")throw new yt("internal","Response is missing data field.",void 0,e);return{data:si(h)}}function Ag(n,e,t,r){let s=n._url(e);return Sg(n,s,t,r||{})}async function Sg(n,e,t,r){t=yc(t);let s={data:t},i=await V4(n,r);i["Content-Type"]="application/json",i.Accept="text/event-stream";let o;try{o=await n.fetchImpl(e,{method:"POST",body:JSON.stringify(s),headers:i,signal:r?.signal,credentials:M4(n)})}catch(C){if(Eh(C,r?.signal)){let T=new yt("cancelled","Request was cancelled.",void 0,e,C);return{data:Promise.reject(T),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(T)}}}}}}let p=wc(0,null,e,C);return{data:Promise.reject(p),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(p)}}}}}}let c,u,l=()=>{let C=new yt("cancelled","Request was cancelled.",void 0,e,r?.signal?.reason);u(C)},h=new Promise((C,p)=>{c=T=>{r?.signal?.removeEventListener("abort",l),C(T)},u=T=>{r?.signal?.removeEventListener("abort",l),p(T)}});r?.signal?.addEventListener("abort",l,{once:!0});let d=o.body.getReader(),m=Rg(d,c,u,r?.signal,e);return{stream:{[Symbol.asyncIterator](){let C=m.getReader();return{async next(){let{value:p,done:T}=await C.read();return{value:p,done:T}},async return(){return await C.cancel(),{done:!0,value:void 0}}}}},data:h}}function Rg(n,e,t,r,s){let i=(c,u)=>{let l=c.match(yg);if(!l)return;let h=l[1];try{let d=JSON.parse(h);if("result"in d){e(si(d.result));return}if("message"in d){u.enqueue(si(d.message));return}if("error"in d){let m=wc(0,d,s);u.error(m),t(m);return}}catch(d){if(d instanceof yt){u.error(d),t(d);return}}},o=new TextDecoder;return new ReadableStream({start(c){let u="";return l();async function l(){if(r?.aborted){let h=new yt("cancelled","Request was cancelled",void 0,s,r.reason);return c.error(h),t(h),Promise.resolve()}try{let{value:h,done:d}=await n.read();if(d){u.trim()&&i(u.trim(),c),c.close();return}if(r?.aborted){let C=new yt("cancelled","Request was cancelled",void 0,s,r.reason);c.error(C),t(C),await n.cancel();return}u+=o.decode(h,{stream:!0});let m=u.split(`
`);u=m.pop()||"";for(let C of m)C.trim()&&i(C.trim(),c);return l()}catch(h){let d=h instanceof yt?h:wc(0,null,s,h);c.error(d),t(d)}}},cancel(){return n.cancel()}})}var F4="@firebase/functions",k4="0.15.0";/**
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
 */var Ng="auth-internal",Pg="app-check-internal",Og="messaging-internal";function xg(n){let e=(t,{instanceIdentifier:r})=>{let s=t.getProvider("app").getImmediate(),i=t.getProvider(Ng),o=t.getProvider(Og),c=t.getProvider(Pg);return new Ch(s,i,o,c,r)};_n(new St(_h,e,"PUBLIC").setMultipleInstances(!0)),Rt(F4,k4,n),Rt(F4,k4,"esm2020")}/**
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
 */function U4(n=Do(),e=gh){let r=ri(Ne(n),_h).getImmediate({identifier:e}),s=mc("functions");return s&&Fg(r,...s),r}function Fg(n,e,t){Dg(Ne(n),e,t)}function G4(n,e,t){return Ig(Ne(n),e,t)}/**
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
 */xg();/**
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
 */function o5(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var a5=o5,c5=new Gn("auth","Firebase",o5());/**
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
 */var Sc=new wr("@firebase/auth");function bo(n,...e){Sc.logLevel<=Ee.WARN&&Sc.warn(`Auth (${Dr}): ${n}`,...e)}function Ic(n,...e){Sc.logLevel<=Ee.ERROR&&Sc.error(`Auth (${Dr}): ${n}`,...e)}/**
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
 */function on(n,...e){throw Kh(n,...e)}function Wt(n,...e){return Kh(n,...e)}function No(n,e,t){let r={...a5(),[e]:t};return new Gn("auth","Firebase",r).create(e,{appName:n.name})}function zn(n){return No(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function kg(n,e,t){let r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&on(n,"argument-error"),No(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Kh(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return c5.create(n,...e)}function ne(n,e,...t){if(!n)throw Kh(e,...t)}function yn(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Ic(e),new Error(e)}function ts(n,e){n||yn(e)}/**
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
 */function vh(){return typeof self<"u"&&self.location?.href||""}function Lg(){return H4()==="http:"||H4()==="https:"}function H4(){return typeof self<"u"&&self.location?.protocol||null}/**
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
 */function Mg(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Lg()||c4()||"connection"in navigator)?navigator.onLine:!0}function Vg(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */var ns=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,ts(t>e,"Short delay should be less than long delay!"),this.isMobile=o4()||u4()}get(){return Mg()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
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
 */function zh(n,e){ts(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */var Rc=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;yn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;yn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;yn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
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
 */var Ug={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */var Gg=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Hg=new ns(3e4,6e4),u5=new WeakMap;function qg(n){return n instanceof _t?u5.get(n):void 0}function Je(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function dt(n,e,t,r,s={}){return l5(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});let c=ei({...o,key:n.config.apiKey}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:u,...i};return a4()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&qn(n.emulatorConfig.host)&&(l.credentials="include"),Rc.fetch()(await h5(n,n.config.apiHost,t,c),l)})}async function l5(n,e,t){n._canInitEmulator=!1;let r={...Ug,...e};try{let s=new Ah(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let o=await i.json();if("needConfirmation"in o)throw To(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{let c=i.ok?o.errorMessage:o.error.message,[u,l]=c.split(" : "),h;if(u==="FEDERATED_USER_ID_ALREADY_LINKED")h=To(n,"credential-already-in-use",o);else if(u==="EMAIL_EXISTS")h=To(n,"email-already-in-use",o);else if(u==="USER_DISABLED")h=To(n,"user-disabled",o);else{let d=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");h=l?No(n,d,l):Wt(n,d)}throw i.ok||u5.set(h,i.status),h}}catch(s){if(s instanceof _t)throw s;on(n,"network-request-failed",{message:String(s)})}}async function Tr(n,e,t,r,s={}){let i=await dt(n,e,t,r,s);return"mfaPendingCredential"in i&&on(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function h5(n,e,t,r){let s=`${e}${t}?${r}`,i=n,o=i.config.emulator?zh(n.config,s):`${n.config.apiScheme}://${s}`;return Gg.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function jg(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Ah=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Wt(this.auth,"network-request-failed")),Hg.get())})}};function To(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let s=Wt(n,e,r);return s.customData._tokenResponse=t,s}/**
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
 */function q4(n){return n!==void 0&&n.enterprise!==void 0}var Nc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return jg(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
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
 */async function B5(n,e){return dt(n,"GET","/v2/recaptchaConfig",Je(n,e))}/**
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
 */async function Jg(n,e){return dt(n,"POST","/v1/accounts:delete",e)}async function Pc(n,e){return dt(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function vo(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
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
 */async function d5(n,e=!1){let t=Ne(n),r=await t.getIdToken(e),s=Wh(r);ne(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:r,authTime:vo(yh(s.auth_time)),issuedAtTime:vo(yh(s.iat)),expirationTime:vo(yh(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function yh(n){return Number(n)*1e3}function Wh(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Ic("JWT malformed, contained fewer than 3 sections"),null;try{let s=fc(t);return s?JSON.parse(s):(Ic("Failed to decode base64 JWT payload"),null)}catch(s){return Ic("Caught error parsing JWT payload as JSON",s?.toString()),null}}function j4(n){let e=Wh(n);return ne(e,"internal-error"),ne(typeof e.exp<"u","internal-error"),ne(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Po(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw Qh(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Qh(n){return n instanceof _t?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}/**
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
 */var Sh=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let r=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},r)}isRetryableError(e){if(Qh(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let r=qg(e);return r!==void 0&&(r===429||r>=500&&r<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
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
 */var Oo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=vo(this.lastLoginAt),this.creationTime=vo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function Oc(n){let e=n.auth,t=await n.getIdToken(),r=await Po(n,Pc(e,{idToken:t}));ne(r?.users.length,e,"internal-error");let s=r.users[0];n._notifyReloadListener(s);let i=s.providerUserInfo?.length?f5(s.providerUserInfo):[],o=Kg(n.providerData,i),c=n.isAnonymous,u=!(n.email&&s.passwordHash)&&!o?.length,l=c?u:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Oo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(n,h)}async function $c(n){let e=Ne(n);await Oc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Kg(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function f5(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function zg(n,e){let t=await l5(n,{},async()=>{let r=ei({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=await h5(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&qn(n.emulatorConfig.host)&&(u.credentials="include"),Rc.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Wg(n,e){return dt(n,"POST","/v2/accounts:revokeToken",Je(n,e))}/**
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
 */var Ao=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ne(e.idToken,"internal-error"),ne(typeof e.idToken<"u","internal-error"),ne(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):j4(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ne(e.length!==0,"internal-error");let t=j4(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ne(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:s,expiresIn:i}=await zg(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new n;return r&&(ne(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(ne(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ne(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return yn("not implemented")}};/**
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
 */function Ir(n,e){ne(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Jn=class n{constructor({uid:e,auth:t,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new Sh(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Oo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Po(this,this.stsTokenManager.getToken(this.auth,e));if(ne(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(r){bo(`Failed to persist refreshed token: ${r}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return d5(this,e)}reload(){return $c(this)}_assign(e){this!==e&&(ne(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ne(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Oc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Bt(this.auth.app))return Promise.reject(zn(this.auth));let e=await this.getIdToken();return await Po(this,Jg(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:m,isAnonymous:C,providerData:p,stsTokenManager:T}=t;ne(d&&T,e,"internal-error");let N=Ao.fromJSON(this.name,T);ne(typeof d=="string",e,"internal-error"),Ir(r,e.name),Ir(s,e.name),ne(typeof m=="boolean",e,"internal-error"),ne(typeof C=="boolean",e,"internal-error"),Ir(i,e.name),Ir(o,e.name),Ir(c,e.name),Ir(u,e.name),Ir(l,e.name),Ir(h,e.name);let H=new n({uid:d,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:C,photoURL:o,phoneNumber:i,tenantId:c,stsTokenManager:N,createdAt:l,lastLoginAt:h});return p&&Array.isArray(p)&&(H.providerData=p.map(M=>({...M}))),u&&(H._redirectEventId=u),H}static async _fromIdTokenResponse(e,t,r=!1){let s=new Ao;s.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Oc(i),i}static async _fromGetAccountInfoResponse(e,t,r){let s=t.users[0];ne(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?f5(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,c=new Ao;c.updateFromIdToken(r);let u=new n({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Oo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(u,l),u}};/**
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
 */var J4=new Map;function Kn(n){ts(n instanceof Function,"Expected a class definition");let e=J4.get(n);return e?(ts(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,J4.set(n,e),e)}/**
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
 */var xc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};xc.type="NONE";var Rh=xc;/**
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
 */function Tc(n,e,t){return`firebase:${n}:${e}:${t}`}var So=class n{constructor(e,t,r,s=null){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:o}=this.auth;this.fullUserKey=Tc(this.userKey,i.apiKey,o),this.fullPersistenceKey=Tc("persistence",i.apiKey,o),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let r=t.existingValue??null;if(!r||typeof r!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Jn._fromJSON(this.auth,r)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Pc(this.auth,{idToken:e}).catch(()=>{});return t?Jn._fromGetAccountInfoResponse(this.auth,t,e):null}return Jn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,r="authUser"){if(!t.length)return new n(Kn(Rh),e,r);let s=Tc(r,e.config.apiKey,e.name),i=null,o=null,c=new Set;for(let p of t){let T=null;try{T=await p._get(s)}catch{c.add(p);continue}if(T)try{let N;if(typeof T=="string"){let H=await Pc(e,{idToken:T}).catch(()=>{});if(!H)break;N=await Jn._fromGetAccountInfoResponse(e,H,T)}else N=Jn._fromJSON(e,T);i=N,o=p;break}catch{}}let u=new Set,l=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){let{available:T,timedOut:N}=await p._probeAvailability();if(T)return p;N&&(c.add(p),u.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p),h=l[0]||Kn(Rh),d=null;o&&i&&(o!==h&&(d=i),h=o);let m=u.has(h)?i:null,C=l.filter(p=>p._shouldAllowMigration);return!h._shouldAllowMigration||!C.length&&!u.has(h)?new n(h,e,r,m):(u.has(h)||(h=C[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async p=>{if(p!==h&&!c.has(p))try{await p._remove(s)}catch{}})),new n(h,e,r,m))}};/**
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
 */function K4(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(C5(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(p5(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(_5(e))return"Blackberry";if(y5(e))return"Webos";if(m5(e))return"Safari";if((e.includes("chrome/")||g5(e))&&!e.includes("edge/"))return"Chrome";if(E5(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function p5(n=rt()){return/firefox\//i.test(n)}function m5(n=rt()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function g5(n=rt()){return/crios\//i.test(n)}function C5(n=rt()){return/iemobile/i.test(n)}function E5(n=rt()){return/android/i.test(n)}function _5(n=rt()){return/blackberry/i.test(n)}function y5(n=rt()){return/webos/i.test(n)}function $h(n=rt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Qg(n=rt()){return $h(n)&&!!window.navigator?.standalone}function $g(){return l4()&&document.documentMode===10}function w5(n=rt()){return $h(n)||E5(n)||y5(n)||_5(n)||/windows phone/i.test(n)||C5(n)}/**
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
 */function D5(n,e=[]){let t;switch(n){case"Browser":t=K4(rt());break;case"Worker":t=`${K4(rt())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Dr}/${r}`}/**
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
 */var Nh=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=i=>new Promise((o,c)=>{try{let u=e(i);o(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function Yg(n,e={}){return dt(n,"GET","/v2/passwordPolicy",Je(n,e))}/**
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
 */var Zg=6,Ph=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??Zg,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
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
 */var Oh=class{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Fc(this),this.idTokenSubscription=new Fc(this),this.beforeStateQueue=new Nh(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=c5,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Kn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await So.create(this,e)}catch(r){bo(`Failed to initialize persistence: ${r}`),this.persistenceManager=await So.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(r){bo(`Failed to initialize current user: ${r}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let r=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){r!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&ne(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Pc(this,{idToken:e}),r=await Jn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Bt(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),r=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,c=s?._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&u?.user&&(s=u.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?r:null):this.directlySetCurrentUser(null)}return ne(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?r:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Oc(e)}catch(i){if(Qh(i))return this.directlySetCurrentUser(null)}let r=t!==null,s=r&&JSON.stringify(e.toJSON())===t;return!r||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=Vg()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Bt(this.app))return Promise.reject(zn(this));let t=e?Ne(e):null;return t&&ne(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ne(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Bt(this.app)?Promise.reject(zn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Bt(this.app)?Promise.reject(zn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Kn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Yg(this),t=new Ph(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Gn("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Wg(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Kn(e)||this._popupRedirectResolver;ne(t,this,"argument-error"),this.redirectPersistenceManager=await So.create(this,[Kn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(r){let s=r?.message||String(r),i=No(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:r},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let r=t.storedUser??null;r&&ne(this.tenantId===r.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(r,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ne(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}).catch(u=>{if(!o)if(typeof t!="function"&&t.error)t.error(u);else if(r)r(u);else throw u}),typeof t=="function"){let u=e.addObserver(t,r,s);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e,t=!1,r=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||r)&&s(),this.persistenceManager&&!r)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let o=i?.message||String(i),c=No(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw c.customData={originalError:i},c}if(t&&!r){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ne(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=D5(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(Bt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&bo(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Dn(n){return Ne(n)}var Fc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=f4(t=>this.observer=t)}get next(){return ne(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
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
 */var Yc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Xg(n){Yc=n}function I5(n){return Yc.loadJS(n)}function eC(){return Yc.recaptchaEnterpriseScript}function tC(){return Yc.gapiScript}function T5(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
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
 */var xh=class{constructor(){this.enterprise=new Fh}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Fh=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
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
 */var nC="recaptcha-enterprise",Ro="NO_RECAPTCHA",z4="onFirebaseAuthREInstanceReady",xo=class n{constructor(e){this.type=nC,this.auth=Dn(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{B5(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new Nc(u);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(u=>{c(u)})})}function s(i,o,c){let u=window.grecaptcha;q4(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(Ro)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new xh().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(async c=>{if(!t&&q4(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=eC();u.length!==0&&(u+=c+`&onload=${z4}`),n.scriptInjectionDeferred=new Xs,window[z4]=()=>{n.scriptInjectionDeferred?.resolve()},I5(u).then(()=>n.scriptInjectionDeferred?.promise).then(()=>{s(c,i,o)}).catch(l=>{o(l)})}}).catch(c=>{o(c)})})}};xo.scriptInjectionDeferred=null;async function Io(n,e,t,r=!1,s=!1){let i=new xo(n),o;if(s)o=Ro;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function es(n,e,t,r,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Io(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Io(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Io(n,e,t);return r(n,i).catch(async o=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Io(n,e,t,!1,!0);return r(n,c)}return Promise.reject(o)})}else{let i=await Io(n,e,t,!1,!0);return r(n,i)}else return Promise.reject(s+" provider is not supported.")}async function rC(n){let e=Dn(n),t=await B5(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Nc(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new xo(e).verify().catch(()=>{})}/**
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
 */function Yh(n,e){let t=ri(n,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(Hn(i,e??{}))return s;on(s,"already-initialized")}return t.initialize({options:e})}function sC(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Kn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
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
 */var rs=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return yn("not implemented")}_getIdTokenResponse(e){return yn("not implemented")}_linkToIdToken(e,t){return yn("not implemented")}_getReauthenticationResolver(e){return yn("not implemented")}};/**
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
 */async function iC(n,e){return dt(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function oC(n,e){return Tr(n,"POST","/v1/accounts:signInWithPassword",Je(n,e))}async function b5(n,e){return dt(n,"POST","/v1/accounts:sendOobCode",Je(n,e))}async function aC(n,e){return b5(n,e)}async function cC(n,e){return b5(n,e)}/**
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
 */async function uC(n,e){return Tr(n,"POST","/v1/accounts:signInWithEmailLink",Je(n,e))}async function lC(n,e){return Tr(n,"POST","/v1/accounts:signInWithEmailLink",Je(n,e))}/**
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
 */var Fo=class n extends rs{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return es(e,t,"signInWithPassword",oC,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return uC(e,{email:this._email,oobCode:this._password});default:on(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return es(e,r,"signUpPassword",iC,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return lC(e,{idToken:t,email:this._email,oobCode:this._password});default:on(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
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
 */async function ii(n,e){return Tr(n,"POST","/v1/accounts:signInWithIdp",Je(n,e))}/**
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
 */var hC="http://localhost",ss=class n extends rs{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):on("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=t;if(!r||!s)return null;let o=new n(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return ii(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,ii(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,ii(e,t)}buildRequest(){let e={requestUri:hC,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ei(t)}return e}};/**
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
 */async function W4(n,e){return dt(n,"POST","/v1/accounts:sendVerificationCode",Je(n,e))}async function BC(n,e){return Tr(n,"POST","/v1/accounts:signInWithPhoneNumber",Je(n,e))}async function dC(n,e){let t=await Tr(n,"POST","/v1/accounts:signInWithPhoneNumber",Je(n,e));if(t.temporaryProof)throw To(n,"account-exists-with-different-credential",t);return t}var fC={USER_NOT_FOUND:"user-not-found"};async function pC(n,e){let t={...e,operation:"REAUTH"};return Tr(n,"POST","/v1/accounts:signInWithPhoneNumber",Je(n,t),fC)}/**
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
 */var ko=class n extends rs{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return BC(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return dC(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return pC(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i}=e;return!r&&!t&&!s&&!i?null:new n({verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i})}};/**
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
 */function mC(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function gC(n){let e=ti(ni(n)).link,t=e?ti(ni(e)).deep_link_id:null,r=ti(ni(n)).deep_link_id;return(r?ti(ni(r)).link:null)||r||t||e||n}var kc=class n{constructor(e){let t=ti(ni(e)),r=t.apiKey??null,s=t.oobCode??null,i=mC(t.mode??null);ne(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=gC(e);try{return new n(t)}catch{return null}}};/**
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
 */var is=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Fo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=kc.parseLink(t);return ne(r,"argument-error"),Fo._fromEmailAndCode(e,r.code,r.tenantId)}};is.PROVIDER_ID="password";is.EMAIL_PASSWORD_SIGN_IN_METHOD="password";is.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */var Lo=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var os=class extends Lo{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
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
 */var Mo=class n extends os{constructor(){super("facebook.com")}static credential(e){return ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Mo.FACEBOOK_SIGN_IN_METHOD="facebook.com";Mo.PROVIDER_ID="facebook.com";/**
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
 */var Vo=class n extends os{constructor(){super("github.com")}static credential(e){return ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Vo.GITHUB_SIGN_IN_METHOD="github.com";Vo.PROVIDER_ID="github.com";/**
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
 */var Uo=class n extends os{constructor(){super("twitter.com")}static credential(e,t){return ss._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Uo.TWITTER_SIGN_IN_METHOD="twitter.com";Uo.PROVIDER_ID="twitter.com";/**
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
 */async function CC(n,e){return Tr(n,"POST","/v1/accounts:signUp",Je(n,e))}/**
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
 */var ai=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){let i=await Jn._fromIdTokenResponse(e,r,s),o=Q4(r);return new n({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let s=Q4(r);return new n({user:e,providerId:s,_tokenResponse:r,operationType:t})}};function Q4(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */var kh=class n extends _t{constructor(e,t,r,s){super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new n(e,t,r,s)}};function v5(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?kh._fromErrorAndOperation(n,i,e,r):i})}/**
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
 */async function EC(n,e,t=!1){let r=await Po(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ai._forOperation(n,"link",r)}/**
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
 */async function _C(n,e,t=!1){let{auth:r}=n;if(Bt(r.app))return Promise.reject(zn(r));let s="reauthenticate";try{let i=await Po(n,v5(r,s,e,n),t);ne(i.idToken,r,"internal-error");let o=Wh(i.idToken);ne(o,r,"internal-error");let{sub:c}=o;return ne(n.uid===c,r,"user-mismatch"),ai._forOperation(n,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&on(r,"user-mismatch"),i}}/**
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
 */async function A5(n,e,t=!1){if(Bt(n.app))return Promise.reject(zn(n));let r="signIn",s=await v5(n,r,e),i=await ai._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function S5(n,e){return A5(Dn(n),e)}/**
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
 */function R5(n,e,t){ne(t.url?.length>0,n,"invalid-continue-uri"),ne(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,n,"invalid-dynamic-link-domain"),ne(typeof t.linkDomain>"u"||t.linkDomain.length>0,n,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(ne(t.iOS.bundleId.length>0,n,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(ne(t.android.packageName.length>0,n,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}/**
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
 */async function N5(n){let e=Dn(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Zh(n,e,t){let r=Dn(n),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&R5(r,s,t),await es(r,s,"getOobCode",cC,"EMAIL_PASSWORD_PROVIDER")}async function Xh(n,e,t){if(Bt(n.app))return Promise.reject(zn(n));let r=Dn(n),o=await es(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",CC,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&N5(n),u}),c=await ai._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(c.user),c}function eB(n,e,t){return Bt(n.app)?Promise.reject(zn(n)):S5(Ne(n),is.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&N5(n),r})}/**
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
 */async function Zc(n,e){let t=Ne(n),s={requestType:"VERIFY_EMAIL",idToken:await n.getIdToken()};e&&R5(t.auth,s,e);let{email:i}=await aC(t.auth,s);i!==n.email&&await n.reload()}/**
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
 */function tB(n,e,t,r){return Ne(n).onAuthStateChanged(e,t,r)}function nB(n){return Ne(n).signOut()}/**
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
 */function $4(n,e){return dt(n,"POST","/v2/accounts/mfaEnrollment:start",Je(n,e))}function yC(n,e){return dt(n,"POST","/v2/accounts/mfaEnrollment:finalize",Je(n,e))}function wC(n,e){return dt(n,"POST","/v2/accounts/mfaEnrollment:start",Je(n,e))}function DC(n,e){return dt(n,"POST","/v2/accounts/mfaEnrollment:finalize",Je(n,e))}var Lc="__sak";/**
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
 */var Mc=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Lc,"1"),this.storage.removeItem(Lc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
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
 */var IC=1e3,TC=10,Lh=class extends Mc{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=w5(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);$g()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,TC):s()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},IC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Lh.type="LOCAL";/**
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
 */var bC=1e3;function wh(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Dh(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var Mh=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Dh(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:wh(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Dh(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Dh(e);if(window.cookieStore){let c=(l=>{let h=l.changed.find(m=>m.name===r);h&&t(h.value),l.deleted.find(m=>m.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let s=wh(r),i=setInterval(()=>{let c=wh(r);c!==s&&(t(c),s=c)},bC),o=()=>clearInterval(i);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};Mh.type="COOKIE";/**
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
 */var Vc=class extends Mc{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Vc.type="SESSION";var Xc=Vc;/**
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
 */function vC(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var Uc=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});let c=Array.from(o).map(async l=>l(t.origin,i)),u=await vC(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Uc.receivers=[];/**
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
 */function rB(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var Vh=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,u)=>{let l=rB("",20);s.port1.start();let h=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(d){let m=d;if(m.data.eventId===l)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(h),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};/**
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
 */function wn(){return window}function AC(n){wn().location.href=n}/**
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
 */function P5(){return typeof wn().WorkerGlobalScope<"u"&&typeof wn().importScripts=="function"}async function SC(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function RC(){return navigator?.serviceWorker?.controller||null}function NC(){return P5()?self:null}/**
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
 */var O5="firebaseLocalStorageDb",PC=1,ci="firebaseLocalStorage",Gc="fbase_key",Y4="firebase:auth:idb",OC=800,xC=3,Z4=800,qo=2500,oi="DB_TIMEOUT",cs=class{constructor(e){this.request=e}toPromise(e=qo){return new Promise((t,r)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}r(new Error(oi))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),r(this.request.error))})})}};function eu(n,e){return n.transaction([ci],e?"readwrite":"readonly").objectStore(ci)}function FC(){let n=indexedDB.deleteDatabase(O5);return new cs(n).toPromise()}function x5(){let n=indexedDB.open(O5,PC);return new Promise((e,t)=>{let r=!1,s=setTimeout(()=>{r||(r=!0,t(new Error(oi)))},qo);n.addEventListener("error",()=>{r||(r=!0,clearTimeout(s),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let i=n.result;try{i.createObjectStore(ci,{keyPath:Gc})}catch(o){r||(r=!0,clearTimeout(s),t(o))}}),n.addEventListener("success",async()=>{let i=n.result;if(r){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(ci))r=!0,e(i);else{i.close();try{await FC();let o=await x5();r=!0,e(o)}catch(o){r||(r=!0,t(o))}}})})}async function kC(n,e,t,r=qo){let s=eu(n,!0).put({[Gc]:e,value:t});return new cs(s).toPromise(r)}async function LC(n,e){let t=eu(n,!1).get(e),r=await new cs(t).toPromise();return r===void 0?null:r.value}function MC(n,e,t=qo){let r=eu(n,!0).delete(e);return new cs(r).toPromise(t)}function VC(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function X4(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch{return!0}}function Ih(n,e,t,r=qo){let s=n.transaction([ci],"readwrite"),i=s.objectStore(ci);return new Promise((o,c)=>{let u=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!u){u=!0;try{s.abort()}catch{}c(new Error(oi))}},r),m=p=>{u||(u=!0,clearTimeout(d),o(p))},C=p=>{u||(u=!0,clearTimeout(d),c(p))};try{s.addEventListener("complete",()=>{l&&m(h)}),s.addEventListener("error",()=>C(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>C(VC(s)));let p=i.get(e);p.addEventListener("error",()=>C(p.error)),p.addEventListener("success",()=>{if(!u)try{let T=p.result,N=T?.value??null,{request:H,changed:M}=t(i,T);if(!H){h={changed:!1,skipped:!0,existingValue:N},l=!0;return}h={changed:M,skipped:!1,existingValue:N},H.addEventListener("error",()=>C(H.error)),H.addEventListener("success",()=>{l=!0})}catch(T){try{s.abort()}catch{}C(T)}})}catch(p){C(p)}})}var Uh=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=x5();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let r=0;for(;;){if(!t())return;let s,i=null;try{let o=this._openDb();return i=this.dbPromise,s=await o,t()?await e(s):void 0}catch(o){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let u=this.dbPromise;this.dbPromise=null;try{(await u).close()}catch{}}if(o instanceof Error&&o.message===oi||!t()||r++>xC)throw o}}}async initializeServiceWorkerMessaging(){return P5()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Uc._getInstance(NC()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await SC(),!this.activeServiceWorker)return;this.sender=new Vh(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||RC()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await kC(e,Lc,"1",Z4),await MC(e,Lc,Z4)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===oi}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Ih(i,e,(o,c)=>({changed:X4(c,t),request:o.put({[Gc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,r){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(o=>Ih(o,e,(c,u)=>{let l=u?.value??null;return r(l)?{changed:X4(u,t),request:c.put({[Gc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(r=>LC(r,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===oi&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let r=await this._withRetries(s=>Ih(s,e,(i,o)=>({changed:o!==void 0,request:i.delete(e)})));return delete this.localCache[e],r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let o=eu(i,!1).getAll();return new cs(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let r=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:o}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),r.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),r.push(i));return r}catch(t){return!this.isClosing&&e===this.pollGeneration&&bo(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(Y4);return e.onmessage=t=>{let r=t.data?.key;typeof r=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,r)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(Y4);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},OC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};Uh.type="LOCAL";/**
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
 */function e5(n,e){return dt(n,"POST","/v2/accounts/mfaSignIn:start",Je(n,e))}function UC(n,e){return dt(n,"POST","/v2/accounts/mfaSignIn:finalize",Je(n,e))}function GC(n,e){return dt(n,"POST","/v2/accounts/mfaSignIn:finalize",Je(n,e))}/**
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
 */var d_=T5("rcb"),f_=new ns(3e4,6e4);/**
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
 */var bc="recaptcha";/**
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
 */async function HC(n,e,t){if(!n._getRecaptchaConfig())try{await rC(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let s=r.session;if("phoneNumber"in r){ne(s.type==="enroll",n,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await es(n,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===Ro){ne(t?.type===bc,l,"argument-error");let d=await Th(l,h,t);return $4(l,d)}return $4(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{ne(s.type==="signin",n,"internal-error");let i=r.multiFactorHint?.uid||r.multiFactorUid;ne(i,n,"missing-multi-factor-info");let o={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await es(n,o,"mfaSmsSignIn",async(h,d)=>{if(d.phoneSignInInfo.captchaResponse===Ro){ne(t?.type===bc,h,"argument-error");let m=await Th(h,d,t);return e5(h,m)}return e5(h,d)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await es(n,s,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===Ro){ne(t?.type===bc,u,"argument-error");let h=await Th(u,l,t);return W4(u,h)}return W4(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Th(n,e,t){ne(t.type===bc,n,"argument-error");let r=await t.verify();ne(typeof r=="string",n,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,o=s.phoneEnrollmentInfo.captchaResponse,c=s.phoneEnrollmentInfo.clientType,u=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:r,captchaResponse:o,clientType:c,recaptchaVersion:u}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,o=s.phoneSignInInfo.clientType,c=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:i,clientType:o,recaptchaVersion:c}}),s}else return Object.assign(s,{recaptchaToken:r}),s}/**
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
 */var Go=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Dn(e)}verifyPhoneNumber(e,t){return HC(this.auth,e,Ne(t))}static credential(e,t){return ko._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?ko._fromTokenResponse(t,r):null}};Go.PROVIDER_ID="phone";Go.PHONE_SIGN_IN_METHOD="phone";/**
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
 */function F5(n,e){return e?Kn(e):(ne(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */var Ho=class extends rs{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ii(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ii(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ii(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function qC(n){return A5(n.auth,new Ho(n),n.bypassAuthState)}function jC(n){let{auth:e,user:t}=n;return ne(t,e,"internal-error"),_C(t,new Ho(n),n.bypassAuthState)}async function JC(n){let{auth:e,user:t}=n;return ne(t,e,"internal-error"),EC(t,new Ho(n),n.bypassAuthState)}/**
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
 */var Hc=class{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(c)(u)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return qC;case"linkViaPopup":case"linkViaRedirect":return JC;case"reauthViaPopup":case"reauthViaRedirect":return jC;default:on(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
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
 */var KC=new ns(2e3,1e4);async function sB(n,e,t){if(Bt(n.app))return Promise.reject(Wt(n,"operation-not-supported-in-this-environment"));let r=Dn(n);kg(n,e,Lo);let s=F5(r,t);return new qc(r,"signInViaPopup",e,s).executeNotNull()}var qc=class n extends Hc{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,this.pollStopped=!1,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ne(e,this.auth,"internal-error"),e}async onExecution(){ts(this.filter.length===1,"Popup operations only handle one event");let e=rB();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Wt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Wt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,n.currentPopupAction===this&&(n.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Wt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,KC.get())}};e()}};qc.currentPopupAction=null;/**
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
 */var zC="pendingRedirect",vc=new Map,Gh=class extends Hc{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=vc.get(this.auth._key());if(!e){try{let r=await WC(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}vc.set(this.auth._key(),e)}return this.bypassAuthState||vc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function WC(n,e){let t=YC(e),r=$C(n);if(!await r._isAvailable())return!1;let s=await r._get(t)==="true";return await r._remove(t),s}function QC(n,e){vc.set(n._key(),e)}function $C(n){return Kn(n._redirectPersistence)}function YC(n){return Tc(zC,n.config.apiKey,n.name)}/**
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
 */async function ZC(n,e,t=!1){if(Bt(n.app))return Promise.reject(zn(n));let r=Dn(n),s=F5(r,e),o=await new Gh(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */var XC=600*1e3,Hh=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!e8(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!k5(e)){let r=e.error.code?.split("auth/")[1]||"internal-error";t.onError(Wt(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=XC&&this.cachedEventUids.clear(),this.cachedEventUids.has(t5(e))}saveEventToCache(e){this.cachedEventUids.add(t5(e)),this.lastProcessedEventTime=Date.now()}};function t5(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function k5({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function e8(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return k5(n);default:return!1}}/**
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
 */async function t8(n,e={}){return dt(n,"GET","/v1/projects",e)}/**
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
 */var n8=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,r8=/^https?/;async function s8(n){if(n.config.emulator)return;let{authorizedDomains:e}=await t8(n);for(let t of e)try{if(i8(t))return}catch{}on(n,"unauthorized-domain")}function i8(n){let e=vh(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!r8.test(t))return!1;if(n8.test(n))return r===n;let s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */var o8=new ns(3e4,6e4);function n5(){let n=wn().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function a8(n){return new Promise((e,t)=>{function r(){n5(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{n5(),t(Wt(n,"network-request-failed"))},timeout:o8.get()})}if(wn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(wn().gapi?.load)r();else{let s=T5("iframefcb");return wn()[s]=()=>{gapi.load?r():t(Wt(n,"network-request-failed"))},I5(`${tC()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw Ac=null,e})}var Ac=null;function c8(n){return Ac=Ac||a8(n),Ac}/**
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
 */var u8=new ns(5e3,15e3),l8="__/auth/iframe",h8="emulator/auth/iframe",B8={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},d8=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function f8(n){let e=n.config;ne(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?zh(e,h8):`https://${n.config.authDomain}/${l8}`,r={apiKey:e.apiKey,appName:n.name,v:Dr},s=d8.get(n.config.apiHost);s&&(r.eid=s);let i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${ei(r).slice(1)}`}async function p8(n){let e=await c8(n),t=wn().gapi;return ne(t,n,"internal-error"),e.open({where:document.body,url:f8(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:B8,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});let o=Wt(n,"network-request-failed"),c=wn().setTimeout(()=>{i(o)},u8.get());function u(){wn().clearTimeout(c),s(r)}r.ping(u).then(u,()=>{i(o)})}))}/**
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
 */var m8={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},g8=500,C8=600,E8="_blank",_8="http://localhost",jc=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function y8(n,e,t,r=g8,s=C8){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString(),c="",u={...m8,width:r.toString(),height:s.toString(),top:i,left:o},l=rt().toLowerCase();t&&(c=g5(l)?E8:t),p5(l)&&(e=e||_8,u.scrollbars="yes");let h=Object.entries(u).reduce((m,[C,p])=>`${m}${C}=${p},`,"");if(Qg(l)&&c!=="_self")return w8(e||"",c),new jc(null);let d=window.open(e||"",c,h);ne(d,n,"popup-blocked");try{d.focus()}catch{}return new jc(d)}function w8(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */var D8="__/auth/handler",I8="emulator/auth/handler",T8=encodeURIComponent("fac");async function r5(n,e,t,r,s,i){ne(n.config.authDomain,n,"auth-domain-config-required"),ne(n.config.apiKey,n,"invalid-api-key");let o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Dr,eventId:s};if(e instanceof Lo){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",d4(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,d]of Object.entries(i||{}))o[h]=d}if(e instanceof os){let h=e.getScopes().filter(d=>d!=="");h.length>0&&(o.scopes=h.join(","))}n.tenantId&&(o.tid=n.tenantId);let c=o;for(let h of Object.keys(c))c[h]===void 0&&delete c[h];let u=await n._getAppCheckToken(),l=u?`#${T8}=${encodeURIComponent(u)}`:"";return`${b8(n)}?${ei(c).slice(1)}${l}`}function b8({config:n}){return n.emulator?zh(n,I8):`https://${n.authDomain}/${D8}`}/**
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
 */var bh="webStorageSupport",qh=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Xc,this._completeRedirectFn=ZC,this._overrideRedirectResult=QC}async _openPopup(e,t,r,s){ts(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await r5(e,t,r,vh(),s);return y8(e,i,rB())}async _openRedirect(e,t,r,s){await this._originValidation(e);let i=await r5(e,t,r,vh(),s);return AC(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(ts(i,"If manager is not set, promise should be"),i)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await p8(e),r=new Hh(e);return t.register("authEvent",s=>(ne(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(bh,{type:bh},s=>{let i=s?.[0]?.[bh];i!==void 0&&t(!!i),on(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=s8(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return w5()||m5()||$h()}},iB=qh,Jc=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return yn("unexpected MultiFactorSessionType")}}},jh=class n extends Jc{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return yC(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return UC(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Kc=class{constructor(){}static assertion(e){return jh._fromCredential(e)}};Kc.FACTOR_ID="phone";var zc=class{static assertionForEnrollment(e,t){return Wc._fromSecret(e,t)}static assertionForSignIn(e,t){return Wc._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ne(typeof t.user?.auth<"u","internal-error");let r=await wC(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Qc._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};zc.FACTOR_ID="totp";var Wc=class n extends Jc{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return ne(typeof this.secret<"u",e,"argument-error"),DC(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ne(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return GC(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Qc=class n{constructor(e,t,r,s,i,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(Dc(e)||Dc(t))&&(r=!0),r&&(Dc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Dc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Dc(n){return typeof n>"u"||n?.length===0}var s5="@firebase/auth",i5="1.13.13";/**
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
 */var Jh=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ne(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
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
 */function v8(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function A8(n){_n(new St("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;ne(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:D5(n)},l=new Oh(r,s,i,u);return sC(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),_n(new St("auth-internal",e=>{let t=Dn(e.getProvider("auth").getImmediate());return(r=>new Jh(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Rt(s5,i5,v8(n)),Rt(s5,i5,"esm2020")}/**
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
 */function S8(){return document.getElementsByTagName("head")?.[0]??document}function R8(n){return new Promise((e,t)=>{let r=document.createElement("script");try{O4(r,n)}catch(s){t(s);return}r.onload=e,r.onerror=s=>{let i=Wt("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",S8().appendChild(r)})}/**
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
 */var N8=300,p_=s4("authIdTokenMaxAge")||N8;Xg({loadJS:R8,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});A8("Browser");var L5=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},M5={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Wn,oB;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,w){function y(){}y.prototype=w.prototype,b.F=w.prototype,b.prototype=new y,b.prototype.constructor=b,b.D=function(S,I,P){for(var D=Array(arguments.length-2),gt=2;gt<arguments.length;gt++)D[gt-2]=arguments[gt];return w.prototype[I].apply(S,D)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(b,w,y){y||(y=0);let S=Array(16);if(typeof w=="string")for(var I=0;I<16;++I)S[I]=w.charCodeAt(y++)|w.charCodeAt(y++)<<8|w.charCodeAt(y++)<<16|w.charCodeAt(y++)<<24;else for(I=0;I<16;++I)S[I]=w[y++]|w[y++]<<8|w[y++]<<16|w[y++]<<24;w=b.g[0],y=b.g[1],I=b.g[2];let P=b.g[3],D;D=w+(P^y&(I^P))+S[0]+3614090360&4294967295,w=y+(D<<7&4294967295|D>>>25),D=P+(I^w&(y^I))+S[1]+3905402710&4294967295,P=w+(D<<12&4294967295|D>>>20),D=I+(y^P&(w^y))+S[2]+606105819&4294967295,I=P+(D<<17&4294967295|D>>>15),D=y+(w^I&(P^w))+S[3]+3250441966&4294967295,y=I+(D<<22&4294967295|D>>>10),D=w+(P^y&(I^P))+S[4]+4118548399&4294967295,w=y+(D<<7&4294967295|D>>>25),D=P+(I^w&(y^I))+S[5]+1200080426&4294967295,P=w+(D<<12&4294967295|D>>>20),D=I+(y^P&(w^y))+S[6]+2821735955&4294967295,I=P+(D<<17&4294967295|D>>>15),D=y+(w^I&(P^w))+S[7]+4249261313&4294967295,y=I+(D<<22&4294967295|D>>>10),D=w+(P^y&(I^P))+S[8]+1770035416&4294967295,w=y+(D<<7&4294967295|D>>>25),D=P+(I^w&(y^I))+S[9]+2336552879&4294967295,P=w+(D<<12&4294967295|D>>>20),D=I+(y^P&(w^y))+S[10]+4294925233&4294967295,I=P+(D<<17&4294967295|D>>>15),D=y+(w^I&(P^w))+S[11]+2304563134&4294967295,y=I+(D<<22&4294967295|D>>>10),D=w+(P^y&(I^P))+S[12]+1804603682&4294967295,w=y+(D<<7&4294967295|D>>>25),D=P+(I^w&(y^I))+S[13]+4254626195&4294967295,P=w+(D<<12&4294967295|D>>>20),D=I+(y^P&(w^y))+S[14]+2792965006&4294967295,I=P+(D<<17&4294967295|D>>>15),D=y+(w^I&(P^w))+S[15]+1236535329&4294967295,y=I+(D<<22&4294967295|D>>>10),D=w+(I^P&(y^I))+S[1]+4129170786&4294967295,w=y+(D<<5&4294967295|D>>>27),D=P+(y^I&(w^y))+S[6]+3225465664&4294967295,P=w+(D<<9&4294967295|D>>>23),D=I+(w^y&(P^w))+S[11]+643717713&4294967295,I=P+(D<<14&4294967295|D>>>18),D=y+(P^w&(I^P))+S[0]+3921069994&4294967295,y=I+(D<<20&4294967295|D>>>12),D=w+(I^P&(y^I))+S[5]+3593408605&4294967295,w=y+(D<<5&4294967295|D>>>27),D=P+(y^I&(w^y))+S[10]+38016083&4294967295,P=w+(D<<9&4294967295|D>>>23),D=I+(w^y&(P^w))+S[15]+3634488961&4294967295,I=P+(D<<14&4294967295|D>>>18),D=y+(P^w&(I^P))+S[4]+3889429448&4294967295,y=I+(D<<20&4294967295|D>>>12),D=w+(I^P&(y^I))+S[9]+568446438&4294967295,w=y+(D<<5&4294967295|D>>>27),D=P+(y^I&(w^y))+S[14]+3275163606&4294967295,P=w+(D<<9&4294967295|D>>>23),D=I+(w^y&(P^w))+S[3]+4107603335&4294967295,I=P+(D<<14&4294967295|D>>>18),D=y+(P^w&(I^P))+S[8]+1163531501&4294967295,y=I+(D<<20&4294967295|D>>>12),D=w+(I^P&(y^I))+S[13]+2850285829&4294967295,w=y+(D<<5&4294967295|D>>>27),D=P+(y^I&(w^y))+S[2]+4243563512&4294967295,P=w+(D<<9&4294967295|D>>>23),D=I+(w^y&(P^w))+S[7]+1735328473&4294967295,I=P+(D<<14&4294967295|D>>>18),D=y+(P^w&(I^P))+S[12]+2368359562&4294967295,y=I+(D<<20&4294967295|D>>>12),D=w+(y^I^P)+S[5]+4294588738&4294967295,w=y+(D<<4&4294967295|D>>>28),D=P+(w^y^I)+S[8]+2272392833&4294967295,P=w+(D<<11&4294967295|D>>>21),D=I+(P^w^y)+S[11]+1839030562&4294967295,I=P+(D<<16&4294967295|D>>>16),D=y+(I^P^w)+S[14]+4259657740&4294967295,y=I+(D<<23&4294967295|D>>>9),D=w+(y^I^P)+S[1]+2763975236&4294967295,w=y+(D<<4&4294967295|D>>>28),D=P+(w^y^I)+S[4]+1272893353&4294967295,P=w+(D<<11&4294967295|D>>>21),D=I+(P^w^y)+S[7]+4139469664&4294967295,I=P+(D<<16&4294967295|D>>>16),D=y+(I^P^w)+S[10]+3200236656&4294967295,y=I+(D<<23&4294967295|D>>>9),D=w+(y^I^P)+S[13]+681279174&4294967295,w=y+(D<<4&4294967295|D>>>28),D=P+(w^y^I)+S[0]+3936430074&4294967295,P=w+(D<<11&4294967295|D>>>21),D=I+(P^w^y)+S[3]+3572445317&4294967295,I=P+(D<<16&4294967295|D>>>16),D=y+(I^P^w)+S[6]+76029189&4294967295,y=I+(D<<23&4294967295|D>>>9),D=w+(y^I^P)+S[9]+3654602809&4294967295,w=y+(D<<4&4294967295|D>>>28),D=P+(w^y^I)+S[12]+3873151461&4294967295,P=w+(D<<11&4294967295|D>>>21),D=I+(P^w^y)+S[15]+530742520&4294967295,I=P+(D<<16&4294967295|D>>>16),D=y+(I^P^w)+S[2]+3299628645&4294967295,y=I+(D<<23&4294967295|D>>>9),D=w+(I^(y|~P))+S[0]+4096336452&4294967295,w=y+(D<<6&4294967295|D>>>26),D=P+(y^(w|~I))+S[7]+1126891415&4294967295,P=w+(D<<10&4294967295|D>>>22),D=I+(w^(P|~y))+S[14]+2878612391&4294967295,I=P+(D<<15&4294967295|D>>>17),D=y+(P^(I|~w))+S[5]+4237533241&4294967295,y=I+(D<<21&4294967295|D>>>11),D=w+(I^(y|~P))+S[12]+1700485571&4294967295,w=y+(D<<6&4294967295|D>>>26),D=P+(y^(w|~I))+S[3]+2399980690&4294967295,P=w+(D<<10&4294967295|D>>>22),D=I+(w^(P|~y))+S[10]+4293915773&4294967295,I=P+(D<<15&4294967295|D>>>17),D=y+(P^(I|~w))+S[1]+2240044497&4294967295,y=I+(D<<21&4294967295|D>>>11),D=w+(I^(y|~P))+S[8]+1873313359&4294967295,w=y+(D<<6&4294967295|D>>>26),D=P+(y^(w|~I))+S[15]+4264355552&4294967295,P=w+(D<<10&4294967295|D>>>22),D=I+(w^(P|~y))+S[6]+2734768916&4294967295,I=P+(D<<15&4294967295|D>>>17),D=y+(P^(I|~w))+S[13]+1309151649&4294967295,y=I+(D<<21&4294967295|D>>>11),D=w+(I^(y|~P))+S[4]+4149444226&4294967295,w=y+(D<<6&4294967295|D>>>26),D=P+(y^(w|~I))+S[11]+3174756917&4294967295,P=w+(D<<10&4294967295|D>>>22),D=I+(w^(P|~y))+S[2]+718787259&4294967295,I=P+(D<<15&4294967295|D>>>17),D=y+(P^(I|~w))+S[9]+3951481745&4294967295,b.g[0]=b.g[0]+w&4294967295,b.g[1]=b.g[1]+(I+(D<<21&4294967295|D>>>11))&4294967295,b.g[2]=b.g[2]+I&4294967295,b.g[3]=b.g[3]+P&4294967295}r.prototype.v=function(b,w){w===void 0&&(w=b.length);let y=w-this.blockSize,S=this.C,I=this.h,P=0;for(;P<w;){if(I==0)for(;P<=y;)s(this,b,P),P+=this.blockSize;if(typeof b=="string"){for(;P<w;)if(S[I++]=b.charCodeAt(P++),I==this.blockSize){s(this,S),I=0;break}}else for(;P<w;)if(S[I++]=b[P++],I==this.blockSize){s(this,S),I=0;break}}this.h=I,this.o+=w},r.prototype.A=function(){var b=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);b[0]=128;for(var w=1;w<b.length-8;++w)b[w]=0;w=this.o*8;for(var y=b.length-8;y<b.length;++y)b[y]=w&255,w/=256;for(this.v(b),b=Array(16),w=0,y=0;y<4;++y)for(let S=0;S<32;S+=8)b[w++]=this.g[y]>>>S&255;return b};function i(b,w){var y=c;return Object.prototype.hasOwnProperty.call(y,b)?y[b]:y[b]=w(b)}function o(b,w){this.h=w;let y=[],S=!0;for(let I=b.length-1;I>=0;I--){let P=b[I]|0;S&&P==w||(y[I]=P,S=!1)}this.g=y}var c={};function u(b){return-128<=b&&b<128?i(b,function(w){return new o([w|0],w<0?-1:0)}):new o([b|0],b<0?-1:0)}function l(b){if(isNaN(b)||!isFinite(b))return d;if(b<0)return N(l(-b));let w=[],y=1;for(let S=0;b>=y;S++)w[S]=b/y|0,y*=4294967296;return new o(w,0)}function h(b,w){if(b.length==0)throw Error("number format error: empty string");if(w=w||10,w<2||36<w)throw Error("radix out of range: "+w);if(b.charAt(0)=="-")return N(h(b.substring(1),w));if(b.indexOf("-")>=0)throw Error('number format error: interior "-" character');let y=l(Math.pow(w,8)),S=d;for(let P=0;P<b.length;P+=8){var I=Math.min(8,b.length-P);let D=parseInt(b.substring(P,P+I),w);I<8?(I=l(Math.pow(w,I)),S=S.j(I).add(l(D))):(S=S.j(y),S=S.add(l(D)))}return S}var d=u(0),m=u(1),C=u(16777216);n=o.prototype,n.m=function(){if(T(this))return-N(this).m();let b=0,w=1;for(let y=0;y<this.g.length;y++){let S=this.i(y);b+=(S>=0?S:4294967296+S)*w,w*=4294967296}return b},n.toString=function(b){if(b=b||10,b<2||36<b)throw Error("radix out of range: "+b);if(p(this))return"0";if(T(this))return"-"+N(this).toString(b);let w=l(Math.pow(b,6));var y=this;let S="";for(;;){let I=K(y,w).g;y=H(y,I.j(w));let P=((y.g.length>0?y.g[0]:y.h)>>>0).toString(b);if(y=I,p(y))return P+S;for(;P.length<6;)P="0"+P;S=P+S}},n.i=function(b){return b<0?0:b<this.g.length?this.g[b]:this.h};function p(b){if(b.h!=0)return!1;for(let w=0;w<b.g.length;w++)if(b.g[w]!=0)return!1;return!0}function T(b){return b.h==-1}n.l=function(b){return b=H(this,b),T(b)?-1:p(b)?0:1};function N(b){let w=b.g.length,y=[];for(let S=0;S<w;S++)y[S]=~b.g[S];return new o(y,~b.h).add(m)}n.abs=function(){return T(this)?N(this):this},n.add=function(b){let w=Math.max(this.g.length,b.g.length),y=[],S=0;for(let I=0;I<=w;I++){let P=S+(this.i(I)&65535)+(b.i(I)&65535),D=(P>>>16)+(this.i(I)>>>16)+(b.i(I)>>>16);S=D>>>16,P&=65535,D&=65535,y[I]=D<<16|P}return new o(y,y[y.length-1]&-2147483648?-1:0)};function H(b,w){return b.add(N(w))}n.j=function(b){if(p(this)||p(b))return d;if(T(this))return T(b)?N(this).j(N(b)):N(N(this).j(b));if(T(b))return N(this.j(N(b)));if(this.l(C)<0&&b.l(C)<0)return l(this.m()*b.m());let w=this.g.length+b.g.length,y=[];for(var S=0;S<2*w;S++)y[S]=0;for(S=0;S<this.g.length;S++)for(let I=0;I<b.g.length;I++){let P=this.i(S)>>>16,D=this.i(S)&65535,gt=b.i(I)>>>16,kn=b.i(I)&65535;y[2*S+2*I]+=D*kn,M(y,2*S+2*I),y[2*S+2*I+1]+=P*kn,M(y,2*S+2*I+1),y[2*S+2*I+1]+=D*gt,M(y,2*S+2*I+1),y[2*S+2*I+2]+=P*gt,M(y,2*S+2*I+2)}for(b=0;b<w;b++)y[b]=y[2*b+1]<<16|y[2*b];for(b=w;b<2*w;b++)y[b]=0;return new o(y,0)};function M(b,w){for(;(b[w]&65535)!=b[w];)b[w+1]+=b[w]>>>16,b[w]&=65535,w++}function q(b,w){this.g=b,this.h=w}function K(b,w){if(p(w))throw Error("division by zero");if(p(b))return new q(d,d);if(T(b))return w=K(N(b),w),new q(N(w.g),N(w.h));if(T(w))return w=K(b,N(w)),new q(N(w.g),w.h);if(b.g.length>30){if(T(b)||T(w))throw Error("slowDivide_ only works with positive integers.");for(var y=m,S=w;S.l(b)<=0;)y=oe(y),S=oe(S);var I=Y(y,1),P=Y(S,1);for(S=Y(S,2),y=Y(y,2);!p(S);){var D=P.add(S);D.l(b)<=0&&(I=I.add(y),P=D),S=Y(S,1),y=Y(y,1)}return w=H(b,I.j(w)),new q(I,w)}for(I=d;b.l(w)>=0;){for(y=Math.max(1,Math.floor(b.m()/w.m())),S=Math.ceil(Math.log(y)/Math.LN2),S=S<=48?1:Math.pow(2,S-48),P=l(y),D=P.j(w);T(D)||D.l(b)>0;)y-=S,P=l(y),D=P.j(w);p(P)&&(P=m),I=I.add(P),b=H(b,D)}return new q(I,b)}n.B=function(b){return K(this,b).h},n.and=function(b){let w=Math.max(this.g.length,b.g.length),y=[];for(let S=0;S<w;S++)y[S]=this.i(S)&b.i(S);return new o(y,this.h&b.h)},n.or=function(b){let w=Math.max(this.g.length,b.g.length),y=[];for(let S=0;S<w;S++)y[S]=this.i(S)|b.i(S);return new o(y,this.h|b.h)},n.xor=function(b){let w=Math.max(this.g.length,b.g.length),y=[];for(let S=0;S<w;S++)y[S]=this.i(S)^b.i(S);return new o(y,this.h^b.h)};function oe(b){let w=b.g.length+1,y=[];for(let S=0;S<w;S++)y[S]=b.i(S)<<1|b.i(S-1)>>>31;return new o(y,b.h)}function Y(b,w){let y=w>>5;w%=32;let S=b.g.length-y,I=[];for(let P=0;P<S;P++)I[P]=w>0?b.i(P+y)>>>w|b.i(P+y+1)<<32-w:b.i(P+y);return new o(I,b.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,oB=M5.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=h,Wn=M5.Integer=o}).apply(typeof L5<"u"?L5:typeof self<"u"?self:typeof window<"u"?window:{});function st(n,e,t,r){if(t==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!r:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?r:t==="a"?r.call(n):r?r.value:e.get(n)}var tu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Qn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var aB,P8,ui,cB,jo,nu,uB,lB,hB;(function(){var n,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof tu=="object"&&tu];for(var B=0;B<a.length;++B){var f=a[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function s(a,B){if(B)e:{var f=r;a=a.split(".");for(var g=0;g<a.length-1;g++){var O=a[g];if(!(O in f))break e;f=f[O]}a=a[a.length-1],g=f[a],B=B(g),B!=g&&B!=null&&e(f,a,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(a){return a||function(B){var f=[],g;for(g in B)Object.prototype.hasOwnProperty.call(B,g)&&f.push([g,B[g]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function c(a){var B=typeof a;return B=="object"&&a!=null||B=="function"}function u(a,B,f){return a.call.apply(a.bind,arguments)}function l(a,B,f){return l=u,l.apply(null,arguments)}function h(a,B){var f=Array.prototype.slice.call(arguments,1);return function(){var g=f.slice();return g.push.apply(g,arguments),a.apply(this,g)}}function d(a,B){function f(){}f.prototype=B.prototype,a.Z=B.prototype,a.prototype=new f,a.prototype.constructor=a,a.Ob=function(g,O,x){for(var $=Array(arguments.length-2),me=2;me<arguments.length;me++)$[me-2]=arguments[me];return B.prototype[O].apply(g,$)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function C(a){let B=a.length;if(B>0){let f=Array(B);for(let g=0;g<B;g++)f[g]=a[g];return f}return[]}function p(a,B){for(let g=1;g<arguments.length;g++){let O=arguments[g];var f=typeof O;if(f=f!="object"?f:O?Array.isArray(O)?"array":f:"null",f=="array"||f=="object"&&typeof O.length=="number"){f=a.length||0;let x=O.length||0;a.length=f+x;for(let $=0;$<x;$++)a[f+$]=O[$]}else a.push(O)}}class T{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function N(a){o.setTimeout(()=>{throw a},0)}function H(){var a=b;let B=null;return a.g&&(B=a.g,a.g=a.g.next,a.g||(a.h=null),B.next=null),B}class M{constructor(){this.h=this.g=null}add(B,f){let g=q.get();g.set(B,f),this.h?this.h.next=g:this.g=g,this.h=g}}var q=new T(()=>new K,a=>a.reset());class K{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let oe,Y=!1,b=new M,w=()=>{let a=Promise.resolve(void 0);oe=()=>{a.then(y)}};function y(){for(var a;a=H();){try{a.h.call(a.g)}catch(f){N(f)}var B=q;B.j(a),B.h<100&&(B.h++,a.next=B.g,B.g=a)}Y=!1}function S(){this.u=this.u,this.C=this.C}S.prototype.u=!1,S.prototype.dispose=function(){this.u||(this.u=!0,this.N())},S.prototype[Symbol.dispose]=function(){this.dispose()},S.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function I(a,B){this.type=a,this.g=this.target=B,this.defaultPrevented=!1}I.prototype.h=function(){this.defaultPrevented=!0};var P=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,B=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let f=()=>{};o.addEventListener("test",f,B),o.removeEventListener("test",f,B)}catch{}return a})();function D(a){return/^[\s\xa0]*$/.test(a)}function gt(a,B){I.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,B)}d(gt,I),gt.prototype.init=function(a,B){let f=this.type=a.type,g=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=B,B=a.relatedTarget,B||(f=="mouseover"?B=a.fromElement:f=="mouseout"&&(B=a.toElement)),this.relatedTarget=B,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&gt.Z.h.call(this)},gt.prototype.h=function(){gt.Z.h.call(this);let a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var kn="closure_listenable_"+(Math.random()*1e6|0),so=0;function io(a,B,f,g,O){this.listener=a,this.proxy=null,this.src=B,this.type=f,this.capture=!!g,this.ha=O,this.key=++so,this.da=this.fa=!1}function Kr(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function dr(a,B,f){for(let g in a)B.call(f,a[g],g,a)}function qs(a,B){for(let f in a)B.call(void 0,a[f],f,a)}function oo(a){let B={};for(let f in a)B[f]=a[f];return B}let Ln="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Ct(a,B){let f,g;for(let O=1;O<arguments.length;O++){g=arguments[O];for(f in g)a[f]=g[f];for(let x=0;x<Ln.length;x++)f=Ln[x],Object.prototype.hasOwnProperty.call(g,f)&&(a[f]=g[f])}}function Mn(a){this.src=a,this.g={},this.h=0}Mn.prototype.add=function(a,B,f,g,O){let x=a.toString();a=this.g[x],a||(a=this.g[x]=[],this.h++);let $=zr(a,B,g,O);return $>-1?(B=a[$],f||(B.fa=!1)):(B=new io(B,this.src,x,!!g,O),B.fa=f,a.push(B)),B};function fr(a,B){let f=B.type;if(f in a.g){var g=a.g[f],O=Array.prototype.indexOf.call(g,B,void 0),x;(x=O>=0)&&Array.prototype.splice.call(g,O,1),x&&(Kr(B),a.g[f].length==0&&(delete a.g[f],a.h--))}}function zr(a,B,f,g){for(let O=0;O<a.length;++O){let x=a[O];if(!x.da&&x.listener==B&&x.capture==!!f&&x.ha==g)return O}return-1}var Vn="closure_lm_"+(Math.random()*1e6|0),hn={};function Za(a,B,f,g,O){if(Array.isArray(B)){for(let x=0;x<B.length;x++)Za(a,B[x],f,g,O);return null}return f=tc(f),a&&a[kn]?a.J(B,f,c(g)?!!g.capture:!1,O):Bn(a,B,f,!1,g,O)}function Bn(a,B,f,g,O,x){if(!B)throw Error("Invalid event type");let $=c(O)?!!O.capture:!!O,me=js(a);if(me||(a[Vn]=me=new Mn(a)),f=me.add(B,f,g,$,x),f.proxy)return f;if(g=je(),f.proxy=g,g.src=a,g.listener=f,a.addEventListener)P||(O=$),O===void 0&&(O=!1),a.addEventListener(B.toString(),g,O);else if(a.attachEvent)a.attachEvent(ec(B.toString()),g);else if(a.addListener&&a.removeListener)a.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return f}function je(){function a(f){return B.call(a.src,a.listener,f)}let B=zt;return a}function Xa(a,B,f,g,O){if(Array.isArray(B))for(var x=0;x<B.length;x++)Xa(a,B[x],f,g,O);else g=c(g)?!!g.capture:!!g,f=tc(f),a&&a[kn]?(a=a.i,x=String(B).toString(),x in a.g&&(B=a.g[x],f=zr(B,f,g,O),f>-1&&(Kr(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete a.g[x],a.h--)))):a&&(a=js(a))&&(B=a.g[B.toString()],a=-1,B&&(a=zr(B,f,g,O)),(f=a>-1?B[a]:null)&&dn(f))}function dn(a){if(typeof a!="number"&&a&&!a.da){var B=a.src;if(B&&B[kn])fr(B.i,a);else{var f=a.type,g=a.proxy;B.removeEventListener?B.removeEventListener(f,g,a.capture):B.detachEvent?B.detachEvent(ec(f),g):B.addListener&&B.removeListener&&B.removeListener(g),(f=js(B))?(fr(f,a),f.h==0&&(f.src=null,B[Vn]=null)):Kr(a)}}}function ec(a){return a in hn?hn[a]:hn[a]="on"+a}function zt(a,B){if(a.da)a=!0;else{B=new gt(B,this);let f=a.listener,g=a.ha||a.src;a.fa&&dn(a),a=f.call(g,B)}return a}function js(a){return a=a[Vn],a instanceof Mn?a:null}var Js="__closure_events_fn_"+(Math.random()*1e9>>>0);function tc(a){return typeof a=="function"?a:(a[Js]||(a[Js]=function(B){return a.handleEvent(B)}),a[Js])}function $e(){S.call(this),this.i=new Mn(this),this.M=this,this.G=null}d($e,S),$e.prototype[kn]=!0,$e.prototype.removeEventListener=function(a,B,f,g){Xa(this,a,B,f,g)};function tt(a,B){var f,g=a.G;if(g)for(f=[];g;g=g.G)f.push(g);if(a=a.M,g=B.type||B,typeof B=="string")B=new I(B,a);else if(B instanceof I)B.target=B.target||a;else{var O=B;B=new I(g,a),Ct(B,O)}O=!0;let x,$;if(f)for($=f.length-1;$>=0;$--)x=B.g=f[$],O=pr(x,g,!0,B)&&O;if(x=B.g=a,O=pr(x,g,!0,B)&&O,O=pr(x,g,!1,B)&&O,f)for($=0;$<f.length;$++)x=B.g=f[$],O=pr(x,g,!1,B)&&O}$e.prototype.N=function(){if($e.Z.N.call(this),this.i){var a=this.i;for(let B in a.g){let f=a.g[B];for(let g=0;g<f.length;g++)Kr(f[g]);delete a.g[B],a.h--}}this.G=null},$e.prototype.J=function(a,B,f,g){return this.i.add(String(a),B,!1,f,g)},$e.prototype.K=function(a,B,f,g){return this.i.add(String(a),B,!0,f,g)};function pr(a,B,f,g){if(B=a.i.g[String(B)],!B)return!0;B=B.concat();let O=!0;for(let x=0;x<B.length;++x){let $=B[x];if($&&!$.da&&$.capture==f){let me=$.listener,Ze=$.ha||$.src;$.fa&&fr(a.i,$),O=me.call(Ze,g)!==!1&&O}}return O&&!g.defaultPrevented}function Ks(a,B){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=l(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:o.setTimeout(a,B||0)}function nc(a){a.g=Ks(()=>{a.g=null,a.i&&(a.i=!1,nc(a))},a.l);let B=a.h;a.h=null,a.m.apply(null,B)}class zs extends S{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:nc(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function sn(a){S.call(this),this.h=a,this.g={}}d(sn,S);var Un=[];function Ws(a){dr(a.g,function(B,f){this.g.hasOwnProperty(f)&&dn(B)},a),a.g={}}sn.prototype.N=function(){sn.Z.N.call(this),Ws(this)},sn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Qs=o.JSON.stringify,V=o.JSON.parse,X=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function Q(){}function ae(){}var we={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function pe(){I.call(this,"d")}d(pe,I);function de(){I.call(this,"c")}d(de,I);var Be={},ve=null;function Te(){return ve=ve||new $e}Be.Ia="serverreachability";function Et(a){I.call(this,Be.Ia,a)}d(Et,I);function Ye(a){let B=Te();tt(B,new Et(B))}Be.STAT_EVENT="statevent";function fn(a,B){I.call(this,Be.STAT_EVENT,a),this.stat=B}d(fn,I);function Ve(a){let B=Te();tt(B,new fn(B,a))}Be.Ja="timingevent";function ao(a,B){I.call(this,Be.Ja,a),this.size=B}d(ao,I);function pn(a,B){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},B)}function Wr(){this.g=!0}Wr.prototype.ua=function(){this.g=!1};function xl(a,B,f,g,O,x){a.info(function(){if(a.g)if(x){var $="",me=x.split("&");for(let Re=0;Re<me.length;Re++){var Ze=me[Re].split("=");if(Ze.length>1){let nt=Ze[0];Ze=Ze[1];let gn=nt.split("_");$=gn.length>=2&&gn[1]=="type"?$+(nt+"="+Ze+"&"):$+(nt+"=redacted&")}}}else $=null;else $=x;return"XMLHTTP REQ ("+g+") [attempt "+O+"]: "+B+`
`+f+`
`+$})}function xm(a,B,f,g,O,x,$){a.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+O+"]: "+B+`
`+f+`
`+x+" "+$})}function $s(a,B,f,g){a.info(function(){return"XMLHTTP TEXT ("+B+"): "+km(a,f)+(g?" "+g:"")})}function Fm(a,B){a.info(function(){return"TIMEOUT: "+B})}Wr.prototype.info=function(){};function km(a,B){if(!a.g)return B;if(!B)return null;try{let x=JSON.parse(B);if(x){for(a=0;a<x.length;a++)if(Array.isArray(x[a])){var f=x[a];if(!(f.length<2)){var g=f[1];if(Array.isArray(g)&&!(g.length<1)){var O=g[0];if(O!="noop"&&O!="stop"&&O!="close")for(let $=1;$<g.length;$++)g[$]=""}}}}return Qs(x)}catch{return B}}var rc={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},B2={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},d2;function Fl(){}d(Fl,Q),Fl.prototype.g=function(){return new XMLHttpRequest},d2=new Fl;function co(a){return encodeURIComponent(String(a))}function Lm(a){var B=1;a=a.split(":");let f=[];for(;B>0&&a.length;)f.push(a.shift()),B--;return a.length&&f.push(a.join(":")),f}function mr(a,B,f,g){this.j=a,this.i=B,this.l=f,this.S=g||1,this.V=new sn(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new f2}function f2(){this.i=null,this.g="",this.h=!1}var p2={},kl={};function Ll(a,B,f){a.M=1,a.A=ic(mn(B)),a.u=f,a.R=!0,m2(a,null)}function m2(a,B){a.F=Date.now(),sc(a),a.B=mn(a.A);var f=a.B,g=a.S;Array.isArray(g)||(g=[String(g)]),S2(f.i,"t",g),a.C=0,f=a.j.L,a.h=new f2,a.g=z2(a.j,f?B:null,!a.u),a.P>0&&(a.O=new zs(l(a.Y,a,a.g),a.P)),B=a.V,f=a.g,g=a.ba;var O="readystatechange";Array.isArray(O)||(O&&(Un[0]=O.toString()),O=Un);for(let x=0;x<O.length;x++){let $=Za(f,O[x],g||B.handleEvent,!1,B.h||B);if(!$)break;B.g[$.key]=$}B=a.J?oo(a.J):{},a.u?(a.v||(a.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,B)):(a.v="GET",a.g.ea(a.B,a.v,null,B)),Ye(),xl(a.i,a.v,a.B,a.l,a.S,a.u)}mr.prototype.ba=function(a){a=a.target;let B=this.O;B&&Er(a)==3?B.j():this.Y(a)},mr.prototype.Y=function(a){try{if(a==this.g)e:{let me=Er(this.g),Ze=this.g.ya(),Re=this.g.ca();if(!(me<3)&&(me!=3||this.g&&(this.h.h||this.g.la()||k2(this.g)))){this.K||me!=4||Ze==7||(Ze==8||Re<=0?Ye(3):Ye(2)),Ml(this);var B=this.g.ca();this.X=B;var f=Mm(this);if(this.o=B==200,xm(this.i,this.v,this.B,this.l,this.S,me,B),this.o){if(this.U&&!this.L){t:{if(this.g){var g,O=this.g;if((g=O.g?O.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!D(g)){var x=g;break t}}x=null}if(a=x)$s(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Vl(this,a);else{this.o=!1,this.m=3,Ve(12),Qr(this),uo(this);break e}}if(this.R){a=!0;let nt;for(;!this.K&&this.C<f.length;)if(nt=Vm(this,f),nt==kl){me==4&&(this.m=4,Ve(14),a=!1),$s(this.i,this.l,null,"[Incomplete Response]");break}else if(nt==p2){this.m=4,Ve(15),$s(this.i,this.l,f,"[Invalid Chunk]"),a=!1;break}else $s(this.i,this.l,nt,null),Vl(this,nt);if(g2(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),me!=4||f.length!=0||this.h.h||(this.m=1,Ve(16),a=!1),this.o=this.o&&a,!a)$s(this.i,this.l,f,"[Invalid Chunked Response]"),Qr(this),uo(this);else if(f.length>0&&!this.W){this.W=!0;var $=this.j;$.g==this&&$.aa&&!$.P&&($.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Kl($),$.P=!0,Ve(11))}}else $s(this.i,this.l,f,null),Vl(this,f);me==4&&Qr(this),this.o&&!this.K&&(me==4?q2(this.j,this):(this.o=!1,sc(this)))}else Xm(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,Ve(12)):(this.m=0,Ve(13)),Qr(this),uo(this)}}}catch{}};function Mm(a){if(!g2(a))return a.g.la();let B=k2(a.g);if(B==="")return"";let f="",g=B.length,O=Er(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return Qr(a),uo(a),"";a.h.i=new o.TextDecoder}for(let x=0;x<g;x++)a.h.h=!0,f+=a.h.i.decode(B[x],{stream:!(O&&x==g-1)});return B.length=0,a.h.g+=f,a.C=0,a.h.g}function g2(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function Vm(a,B){var f=a.C,g=B.indexOf(`
`,f);return g==-1?kl:(f=Number(B.substring(f,g)),isNaN(f)?p2:(g+=1,g+f>B.length?kl:(B=B.slice(g,g+f),a.C=g+f,B)))}mr.prototype.cancel=function(){this.K=!0,Qr(this)};function sc(a){a.T=Date.now()+a.H,C2(a,a.H)}function C2(a,B){if(a.D!=null)throw Error("WatchDog timer not null");a.D=pn(l(a.aa,a),B)}function Ml(a){a.D&&(o.clearTimeout(a.D),a.D=null)}mr.prototype.aa=function(){this.D=null;let a=Date.now();a-this.T>=0?(Fm(this.i,this.B),this.M!=2&&(Ye(),Ve(17)),Qr(this),this.m=2,uo(this)):C2(this,this.T-a)};function uo(a){a.j.I==0||a.K||q2(a.j,a)}function Qr(a){Ml(a);var B=a.O;B&&typeof B.dispose=="function"&&B.dispose(),a.O=null,Ws(a.V),a.g&&(B=a.g,a.g=null,B.abort(),B.dispose())}function Vl(a,B){try{var f=a.j;if(f.I!=0&&(f.g==a||Ul(f.h,a))){if(!a.L&&Ul(f.h,a)&&f.I==3){try{var g=f.Ba.g.parse(B)}catch{g=null}if(Array.isArray(g)&&g.length==3){var O=g;if(O[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<a.F)hc(f),uc(f);else break e;Jl(f),Ve(18)}}else f.xa=O[1],0<f.xa-f.K&&O[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=pn(l(f.Va,f),6e3));y2(f.h)<=1&&f.ta&&(f.ta=void 0)}else Yr(f,11)}else if((a.L||f.g==a)&&hc(f),!D(B))for(O=f.Ba.g.parse(B),B=0;B<O.length;B++){let Re=O[B],nt=Re[0];if(!(nt<=f.K))if(f.K=nt,Re=Re[1],f.I==2)if(Re[0]=="c"){f.M=Re[1],f.ba=Re[2];let gn=Re[3];gn!=null&&(f.ka=gn,f.j.info("VER="+f.ka));let Zr=Re[4];Zr!=null&&(f.za=Zr,f.j.info("SVER="+f.za));let _r=Re[5];_r!=null&&typeof _r=="number"&&_r>0&&(g=1.5*_r,f.O=g,f.j.info("backChannelRequestTimeoutMs_="+g)),g=f;let yr=a.g;if(yr){let dc=yr.g?yr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(dc){var x=g.h;x.g||dc.indexOf("spdy")==-1&&dc.indexOf("quic")==-1&&dc.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(Gl(x,x.h),x.h=null))}if(g.G){let zl=yr.g?yr.g.getResponseHeader("X-HTTP-Session-Id"):null;zl&&(g.wa=zl,xe(g.J,g.G,zl))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-a.F,f.j.info("Handshake RTT: "+f.T+"ms")),g=f;var $=a;if(g.na=K2(g,g.L?g.ba:null,g.W),$.L){w2(g.h,$);var me=$,Ze=g.O;Ze&&(me.H=Ze),me.D&&(Ml(me),sc(me)),g.g=$}else G2(g);f.i.length>0&&lc(f)}else Re[0]!="stop"&&Re[0]!="close"||Yr(f,7);else f.I==3&&(Re[0]=="stop"||Re[0]=="close"?Re[0]=="stop"?Yr(f,7):jl(f):Re[0]!="noop"&&f.l&&f.l.qa(Re),f.A=0)}}Ye(4)}catch{}}var Um=class{constructor(a,B){this.g=a,this.map=B}};function E2(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function _2(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function y2(a){return a.h?1:a.g?a.g.size:0}function Ul(a,B){return a.h?a.h==B:a.g?a.g.has(B):!1}function Gl(a,B){a.g?a.g.add(B):a.h=B}function w2(a,B){a.h&&a.h==B?a.h=null:a.g&&a.g.has(B)&&a.g.delete(B)}E2.prototype.cancel=function(){if(this.i=D2(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function D2(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let B=a.i;for(let f of a.g.values())B=B.concat(f.G);return B}return C(a.i)}var I2=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Gm(a,B){if(a){a=a.split("&");for(let f=0;f<a.length;f++){let g=a[f].indexOf("="),O,x=null;g>=0?(O=a[f].substring(0,g),x=a[f].substring(g+1)):O=a[f],B(O,x?decodeURIComponent(x.replace(/\+/g," ")):"")}}}function gr(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;a instanceof gr?(this.l=a.l,lo(this,a.j),this.o=a.o,this.g=a.g,ho(this,a.u),this.h=a.h,Hl(this,R2(a.i)),this.m=a.m):a&&(B=String(a).match(I2))?(this.l=!1,lo(this,B[1]||"",!0),this.o=Bo(B[2]||""),this.g=Bo(B[3]||"",!0),ho(this,B[4]),this.h=Bo(B[5]||"",!0),Hl(this,B[6]||"",!0),this.m=Bo(B[7]||"")):(this.l=!1,this.i=new po(null,this.l))}gr.prototype.toString=function(){let a=[];var B=this.j;B&&a.push(fo(B,T2,!0),":");var f=this.g;return(f||B=="file")&&(a.push("//"),(B=this.o)&&a.push(fo(B,T2,!0),"@"),a.push(co(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&a.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(fo(f,f.charAt(0)=="/"?jm:qm,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",fo(f,Km)),a.join("")},gr.prototype.resolve=function(a){let B=mn(this),f=!!a.j;f?lo(B,a.j):f=!!a.o,f?B.o=a.o:f=!!a.g,f?B.g=a.g:f=a.u!=null;var g=a.h;if(f)ho(B,a.u);else if(f=!!a.h){if(g.charAt(0)!="/")if(this.g&&!this.h)g="/"+g;else{var O=B.h.lastIndexOf("/");O!=-1&&(g=B.h.slice(0,O+1)+g)}if(O=g,O==".."||O==".")g="";else if(O.indexOf("./")!=-1||O.indexOf("/.")!=-1){g=O.lastIndexOf("/",0)==0,O=O.split("/");let x=[];for(let $=0;$<O.length;){let me=O[$++];me=="."?g&&$==O.length&&x.push(""):me==".."?((x.length>1||x.length==1&&x[0]!="")&&x.pop(),g&&$==O.length&&x.push("")):(x.push(me),g=!0)}g=x.join("/")}else g=O}return f?B.h=g:f=a.i.toString()!=="",f?Hl(B,R2(a.i)):f=!!a.m,f&&(B.m=a.m),B};function mn(a){return new gr(a)}function lo(a,B,f){a.j=f?Bo(B,!0):B,a.j&&(a.j=a.j.replace(/:$/,""))}function ho(a,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);a.u=B}else a.u=null}function Hl(a,B,f){B instanceof po?(a.i=B,zm(a.i,a.l)):(f||(B=fo(B,Jm)),a.i=new po(B,a.l))}function xe(a,B,f){a.i.set(B,f)}function ic(a){return xe(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function Bo(a,B){return a?B?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function fo(a,B,f){return typeof a=="string"?(a=encodeURI(a).replace(B,Hm),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Hm(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var T2=/[#\/\?@]/g,qm=/[#\?:]/g,jm=/[#\?]/g,Jm=/[#\?@]/g,Km=/#/g;function po(a,B){this.h=this.g=null,this.i=a||null,this.j=!!B}function $r(a){a.g||(a.g=new Map,a.h=0,a.i&&Gm(a.i,function(B,f){a.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}n=po.prototype,n.add=function(a,B){$r(this),this.i=null,a=Ys(this,a);let f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(B),this.h+=1,this};function b2(a,B){$r(a),B=Ys(a,B),a.g.has(B)&&(a.i=null,a.h-=a.g.get(B).length,a.g.delete(B))}function v2(a,B){return $r(a),B=Ys(a,B),a.g.has(B)}n.forEach=function(a,B){$r(this),this.g.forEach(function(f,g){f.forEach(function(O){a.call(B,O,g,this)},this)},this)};function A2(a,B){$r(a);let f=[];if(typeof B=="string")v2(a,B)&&(f=f.concat(a.g.get(Ys(a,B))));else for(a=Array.from(a.g.values()),B=0;B<a.length;B++)f=f.concat(a[B]);return f}n.set=function(a,B){return $r(this),this.i=null,a=Ys(this,a),v2(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[B]),this.h+=1,this},n.get=function(a,B){return a?(a=A2(this,a),a.length>0?String(a[0]):B):B};function S2(a,B,f){b2(a,B),f.length>0&&(a.i=null,a.g.set(Ys(a,B),C(f)),a.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],B=Array.from(this.g.keys());for(let g=0;g<B.length;g++){var f=B[g];let O=co(f);f=A2(this,f);for(let x=0;x<f.length;x++){let $=O;f[x]!==""&&($+="="+co(f[x])),a.push($)}}return this.i=a.join("&")};function R2(a){let B=new po;return B.i=a.i,a.g&&(B.g=new Map(a.g),B.h=a.h),B}function Ys(a,B){return B=String(B),a.j&&(B=B.toLowerCase()),B}function zm(a,B){B&&!a.j&&($r(a),a.i=null,a.g.forEach(function(f,g){let O=g.toLowerCase();g!=O&&(b2(this,g),S2(this,O,f))},a)),a.j=B}function Wm(a,B){let f=new Wr;if(o.Image){let g=new Image;g.onload=h(Cr,f,"TestLoadImage: loaded",!0,B,g),g.onerror=h(Cr,f,"TestLoadImage: error",!1,B,g),g.onabort=h(Cr,f,"TestLoadImage: abort",!1,B,g),g.ontimeout=h(Cr,f,"TestLoadImage: timeout",!1,B,g),o.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=a}else B(!1)}function Qm(a,B){let f=new Wr,g=new AbortController,O=setTimeout(()=>{g.abort(),Cr(f,"TestPingServer: timeout",!1,B)},1e4);fetch(a,{signal:g.signal}).then(x=>{clearTimeout(O),x.ok?Cr(f,"TestPingServer: ok",!0,B):Cr(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(O),Cr(f,"TestPingServer: error",!1,B)})}function Cr(a,B,f,g,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),g(f)}catch{}}function $m(){this.g=new X}function oc(a){this.i=a.Sb||null,this.h=a.ab||!1}d(oc,Q),oc.prototype.g=function(){return new ac(this.i,this.h)};function ac(a,B){$e.call(this),this.H=a,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(ac,$e),n=ac.prototype,n.open=function(a,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=B,this.readyState=1,go(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(B.body=a),(this.H||o).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,mo(this)),this.readyState=0},n.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,go(this)),this.g&&(this.readyState=3,go(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;N2(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function N2(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}n.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var B=a.value?a.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!a.done}))&&(this.response=this.responseText+=B)}a.done?mo(this):go(this),this.readyState==3&&N2(this)}},n.Oa=function(a){this.g&&(this.response=this.responseText=a,mo(this))},n.Na=function(a){this.g&&(this.response=a,mo(this))},n.ga=function(){this.g&&mo(this)};function mo(a){a.readyState=4,a.l=null,a.j=null,a.B=null,go(a)}n.setRequestHeader=function(a,B){this.A.append(a,B)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=B.next();return a.join(`\r
`)};function go(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ac.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function P2(a){let B="";return dr(a,function(f,g){B+=g,B+=":",B+=f,B+=`\r
`}),B}function ql(a,B,f){e:{for(g in f){var g=!1;break e}g=!0}g||(f=P2(f),typeof a=="string"?f!=null&&co(f):xe(a,B,f))}function Me(a){$e.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Me,$e);var Ym=/^https?$/i,Zm=["POST","PUT"];n=Me.prototype,n.Fa=function(a){this.H=a},n.ea=function(a,B,f,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);B=B?B.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():d2.g(),this.g.onreadystatechange=m(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(a),!0),this.B=!1}catch(x){O2(this,x);return}if(a=f||"",f=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var O in g)f.set(O,g[O]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let x of g.keys())f.set(x,g.get(x));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(f.keys()).find(x=>x.toLowerCase()=="content-type"),O=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(Zm,B,void 0)>=0)||g||O||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,$]of f)this.g.setRequestHeader(x,$);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(x){O2(this,x)}};function O2(a,B){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=B,a.o=5,x2(a),cc(a)}function x2(a){a.A||(a.A=!0,tt(a,"complete"),tt(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,tt(this,"complete"),tt(this,"abort"),cc(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),cc(this,!0)),Me.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?F2(this):this.Xa())},n.Xa=function(){F2(this)};function F2(a){if(a.h&&typeof i<"u"){if(a.v&&Er(a)==4)setTimeout(a.Ca.bind(a),0);else if(tt(a,"readystatechange"),Er(a)==4){a.h=!1;try{let x=a.ca();e:switch(x){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var g;if(g=x===0){let $=String(a.D).match(I2)[1]||null;!$&&o.self&&o.self.location&&($=o.self.location.protocol.slice(0,-1)),g=!Ym.test($?$.toLowerCase():"")}f=g}if(f)tt(a,"complete"),tt(a,"success");else{a.o=6;try{var O=Er(a)>2?a.g.statusText:""}catch{O=""}a.l=O+" ["+a.ca()+"]",x2(a)}}finally{cc(a)}}}}function cc(a,B){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);let f=a.g;a.g=null,B||tt(a,"ready");try{f.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function Er(a){return a.g?a.g.readyState:0}n.ca=function(){try{return Er(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(a){if(this.g){var B=this.g.responseText;return a&&B.indexOf(a)==0&&(B=B.substring(a.length)),V(B)}};function k2(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Xm(a){let B={};a=(a.g&&Er(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<a.length;g++){if(D(a[g]))continue;var f=Lm(a[g]);let O=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let x=B[O]||[];B[O]=x,x.push(f)}qs(B,function(g){return g.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Co(a,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||B}function L2(a){this.za=0,this.i=[],this.j=new Wr,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Co("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Co("baseRetryDelayMs",5e3,a),this.Za=Co("retryDelaySeedMs",1e4,a),this.Ta=Co("forwardChannelMaxRetries",2,a),this.va=Co("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new E2(a&&a.concurrentRequestLimit),this.Ba=new $m,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=L2.prototype,n.ka=8,n.I=1,n.connect=function(a,B,f,g){Ve(0),this.W=a,this.H=B||{},f&&g!==void 0&&(this.H.OSID=f,this.H.OAID=g),this.F=this.X,this.J=K2(this,null,this.W),lc(this)};function jl(a){if(M2(a),a.I==3){var B=a.V++,f=mn(a.J);if(xe(f,"SID",a.M),xe(f,"RID",B),xe(f,"TYPE","terminate"),Eo(a,f),B=new mr(a,a.j,B),B.M=2,B.A=ic(mn(f)),f=!1,o.navigator&&o.navigator.sendBeacon)try{f=o.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&o.Image&&(new Image().src=B.A,f=!0),f||(B.g=z2(B.j,null),B.g.ea(B.A)),B.F=Date.now(),sc(B)}J2(a)}function uc(a){a.g&&(Kl(a),a.g.cancel(),a.g=null)}function M2(a){uc(a),a.v&&(o.clearTimeout(a.v),a.v=null),hc(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function lc(a){if(!_2(a.h)&&!a.m){a.m=!0;var B=a.Ea;oe||w(),Y||(oe(),Y=!0),b.add(B,a),a.D=0}}function e0(a,B){return y2(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=B.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=pn(l(a.Ea,a,B),j2(a,a.D)),a.D++,!0)}n.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;let O=new mr(this,this.j,a),x=this.o;if(this.U&&(x?(x=oo(x),Ct(x,this.U)):x=this.U),this.u!==null||this.R||(O.J=x,x=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var g=this.i[f];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(B+=g,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=U2(this,O,B),f=mn(this.J),xe(f,"RID",a),xe(f,"CVER",22),this.G&&xe(f,"X-HTTP-Session-Id",this.G),Eo(this,f),x&&(this.R?B="headers="+co(P2(x))+"&"+B:this.u&&ql(f,this.u,x)),Gl(this.h,O),this.Ra&&xe(f,"TYPE","init"),this.S?(xe(f,"$req",B),xe(f,"SID","null"),O.U=!0,Ll(O,f,null)):Ll(O,f,B),this.I=2}}else this.I==3&&(a?V2(this,a):this.i.length==0||_2(this.h)||V2(this))};function V2(a,B){var f;B?f=B.l:f=a.V++;let g=mn(a.J);xe(g,"SID",a.M),xe(g,"RID",f),xe(g,"AID",a.K),Eo(a,g),a.u&&a.o&&ql(g,a.u,a.o),f=new mr(a,a.j,f,a.D+1),a.u===null&&(f.J=a.o),B&&(a.i=B.G.concat(a.i)),B=U2(a,f,1e3),f.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),Gl(a.h,f),Ll(f,g,B)}function Eo(a,B){a.H&&dr(a.H,function(f,g){xe(B,g,f)}),a.l&&dr({},function(f,g){xe(B,g,f)})}function U2(a,B,f){f=Math.min(a.i.length,f);let g=a.l?l(a.l.Ka,a.l,a):null;e:{var O=a.i;let me=-1;for(;;){let Ze=["count="+f];me==-1?f>0?(me=O[0].g,Ze.push("ofs="+me)):me=0:Ze.push("ofs="+me);let Re=!0;for(let nt=0;nt<f;nt++){var x=O[nt].g;let gn=O[nt].map;if(x-=me,x<0)me=Math.max(0,O[nt].g-100),Re=!1;else try{x="req"+x+"_"||"";try{var $=gn instanceof Map?gn:Object.entries(gn);for(let[Zr,_r]of $){let yr=_r;c(_r)&&(yr=Qs(_r)),Ze.push(x+Zr+"="+encodeURIComponent(yr))}}catch(Zr){throw Ze.push(x+"type="+encodeURIComponent("_badmap")),Zr}}catch{g&&g(gn)}}if(Re){$=Ze.join("&");break e}}$=void 0}return a=a.i.splice(0,f),B.G=a,$}function G2(a){if(!a.g&&!a.v){a.Y=1;var B=a.Da;oe||w(),Y||(oe(),Y=!0),b.add(B,a),a.A=0}}function Jl(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=pn(l(a.Da,a),j2(a,a.A)),a.A++,!0)}n.Da=function(){if(this.v=null,H2(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=pn(l(this.Wa,this),a)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Ve(10),uc(this),H2(this))};function Kl(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function H2(a){a.g=new mr(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var B=mn(a.na);xe(B,"RID","rpc"),xe(B,"SID",a.M),xe(B,"AID",a.K),xe(B,"CI",a.F?"0":"1"),!a.F&&a.ia&&xe(B,"TO",a.ia),xe(B,"TYPE","xmlhttp"),Eo(a,B),a.u&&a.o&&ql(B,a.u,a.o),a.O&&(a.g.H=a.O);var f=a.g;a=a.ba,f.M=1,f.A=ic(mn(B)),f.u=null,f.R=!0,m2(f,a)}n.Va=function(){this.C!=null&&(this.C=null,uc(this),Jl(this),Ve(19))};function hc(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function q2(a,B){var f=null;if(a.g==B){hc(a),Kl(a),a.g=null;var g=2}else if(Ul(a.h,B))f=B.G,w2(a.h,B),g=1;else return;if(a.I!=0){if(B.o)if(g==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var O=a.D;g=Te(),tt(g,new ao(g,f)),lc(a)}else G2(a);else if(O=B.m,O==3||O==0&&B.X>0||!(g==1&&e0(a,B)||g==2&&Jl(a)))switch(f&&f.length>0&&(B=a.h,B.i=B.i.concat(f)),O){case 1:Yr(a,5);break;case 4:Yr(a,10);break;case 3:Yr(a,6);break;default:Yr(a,2)}}}function j2(a,B){let f=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(f*=2),f*B}function Yr(a,B){if(a.j.info("Error code "+B),B==2){var f=l(a.bb,a),g=a.Ua;let O=!g;g=new gr(g||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||lo(g,"https"),ic(g),O?Wm(g.toString(),f):Qm(g.toString(),f)}else Ve(2);a.I=0,a.l&&a.l.pa(B),J2(a),M2(a)}n.bb=function(a){a?(this.j.info("Successfully pinged google.com"),Ve(2)):(this.j.info("Failed to ping google.com"),Ve(1))};function J2(a){if(a.I=0,a.ja=[],a.l){let B=D2(a.h);(B.length!=0||a.i.length!=0)&&(p(a.ja,B),p(a.ja,a.i),a.h.i.length=0,C(a.i),a.i.length=0),a.l.oa()}}function K2(a,B,f){var g=f instanceof gr?mn(f):new gr(f);if(g.g!="")B&&(g.g=B+"."+g.g),ho(g,g.u);else{var O=o.location;g=O.protocol,B=B?B+"."+O.hostname:O.hostname,O=+O.port;let x=new gr(null);g&&lo(x,g),B&&(x.g=B),O&&ho(x,O),f&&(x.h=f),g=x}return f=a.G,B=a.wa,f&&B&&xe(g,f,B),xe(g,"VER",a.ka),Eo(a,g),g}function z2(a,B,f){if(B&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=a.Aa&&!a.ma?new Me(new oc({ab:f})):new Me(a.ma),B.Fa(a.L),B}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function W2(){}n=W2.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Bc(){}Bc.prototype.g=function(a,B){return new Vt(a,B)};function Vt(a,B){$e.call(this),this.g=new L2(B),this.l=a,this.h=B&&B.messageUrlParams||null,a=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(a?a["X-WebChannel-Content-Type"]=B.messageContentType:a={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(a?a["X-WebChannel-Client-Profile"]=B.sa:a={"X-WebChannel-Client-Profile":B.sa}),this.g.U=a,(a=B&&B.Qb)&&!D(a)&&(this.g.u=a),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!D(B)&&(this.g.G=B,a=this.h,a!==null&&B in a&&(a=this.h,B in a&&delete a[B])),this.j=new Zs(this)}d(Vt,$e),Vt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Vt.prototype.close=function(){jl(this.g)},Vt.prototype.o=function(a){var B=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.v&&(f={},f.__data__=Qs(a),a=f);B.i.push(new Um(B.Ya++,a)),B.I==3&&lc(B)},Vt.prototype.N=function(){this.g.l=null,delete this.j,jl(this.g),delete this.g,Vt.Z.N.call(this)};function Q2(a){pe.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var B=a.__sm__;if(B){e:{for(let f in B){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,B=B!==null&&a in B?B[a]:void 0),this.data=B}else this.data=a}d(Q2,pe);function $2(){de.call(this),this.status=1}d($2,de);function Zs(a){this.g=a}d(Zs,W2),Zs.prototype.ra=function(){tt(this.g,"a")},Zs.prototype.qa=function(a){tt(this.g,new Q2(a))},Zs.prototype.pa=function(a){tt(this.g,new $2)},Zs.prototype.oa=function(){tt(this.g,"b")},Bc.prototype.createWebChannel=Bc.prototype.g,Vt.prototype.send=Vt.prototype.o,Vt.prototype.open=Vt.prototype.m,Vt.prototype.close=Vt.prototype.close,hB=Qn.createWebChannelTransport=function(){return new Bc},lB=Qn.getStatEventTarget=function(){return Te()},uB=Qn.Event=Be,nu=Qn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},rc.NO_ERROR=0,rc.TIMEOUT=8,rc.HTTP_ERROR=6,jo=Qn.ErrorCode=rc,B2.COMPLETE="complete",cB=Qn.EventType=B2,ae.EventType=we,we.OPEN="a",we.CLOSE="b",we.ERROR="c",we.MESSAGE="d",$e.prototype.listen=$e.prototype.J,ui=Qn.WebChannel=ae,P8=Qn.FetchXmlHttpFactory=oc,Me.prototype.listenOnce=Me.prototype.K,Me.prototype.getLastError=Me.prototype.Ha,Me.prototype.getLastErrorCode=Me.prototype.ya,Me.prototype.getStatus=Me.prototype.ca,Me.prototype.getResponseJson=Me.prototype.La,Me.prototype.getResponseText=Me.prototype.la,Me.prototype.send=Me.prototype.ea,Me.prototype.setWithCredentials=Me.prototype.Fa,aB=Qn.XhrIo=Me}).apply(typeof tu<"u"?tu:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.11.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository [object Object]
* @license MIT
*/var U=class ls{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=ls.CLASS_NL|ls.DOT_NL;static PERL=ls.CLASS_NL|ls.ONE_LINE|ls.PERL_X|ls.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2},ft={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Wo=128,mB=new Int32Array(Wo),gB=new Int32Array(Wo),ru=65535;for(let n=0;n<Wo;n++)n>=97&&n<=122?mB[n]=n-32:mB[n]=n,n>=65&&n<=90?gB[n]=n+32:gB[n]=n;var G=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(n){if(n<Wo)return mB[n];let e=String.fromCodePoint(n).toUpperCase(),t=e.codePointAt(0)>ru?2:1;if(e.length>t)return n;let r=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=r.codePointAt(0)>ru?2:1;return r.length>s||r.codePointAt(0)!==n?n:e.codePointAt(0)}static toLowerCase(n){if(n<Wo)return gB[n];let e=String.fromCodePoint(n).toLowerCase(),t=e.codePointAt(0)>ru?2:1;if(e.length>t)return n;let r=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=r.codePointAt(0)>ru?2:1;return r.length>s||r.codePointAt(0)!==n?n:e.codePointAt(0)}},E=class{constructor(n,e=!1){this.data=n,this.isStride1=e,this.SIZE=e?2:3}getLo(n){return this.data[n*this.SIZE]}getHi(n){return this.data[n*this.SIZE+1]}getStride(n){return this.isStride1?1:this.data[n*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},O8="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",mp=new Uint8Array(256);for(let n=0;n<64;n++)mp[O8.charCodeAt(n)]=n;var gp=n=>{let e=[],t=0,r=0;for(let s=0;s<n.length;s++){let i=mp[n.charCodeAt(s)];t|=(i&31)<<r,(i&32)===0?(e.push(t),t=0,r=0):r+=5}return e},_=(n,e)=>{let t=gp(n),r=e?t.length/2:t.length/3,s=new Uint32Array(r*3),i=0,o=0;for(let c=0;c<r;c++)i+=t[o++],s[c*3]=i,i+=t[o++],s[c*3+1]=i,s[c*3+2]=e?1:t[o++];return s},x8=n=>{let e=gp(n),t=new Map,r=0;for(let s=0;s<e.length;s+=2){r+=e[s];let i=e[s+1],o=i>>>1^-(i&1);t.set(r,r+o)}return t},su=class{constructor(n){this.initializer=n,this.cache=new Map}has(n){return Object.hasOwn(this.initializer,n)}get(n){if(this.cache.has(n))return this.cache.get(n);let e=this.has(n)?this.initializer[n]():null;return this.cache.set(n,e),e}},Ut=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=x8("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new E(_("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new su({C:()=>new E(_("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new E(_("AfgDgB",!0)),Cf:()=>new E(_("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new E(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new E(_("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new E(_("gg2B--B",!0)),L:()=>new E(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new E(_("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new E(_("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new E(_("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new E(_("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new E(_("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new E(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new E(_("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new E(_("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new E(_("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new E(_("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new E(_("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new E(_("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new E(_("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new E(_("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new E(_("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new E(_("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new E(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new E(_("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new E(_("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new E(_("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new E(_("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new E(_("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new E(_("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new E(_("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new E(_("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new E(_("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new E(_("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new E(_("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new E(_("ohIA",!0)),Zp:()=>new E(_("phIA",!0)),Zs:()=>new E(_("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new E(_("wBJIFbF",!0)),Alphabetic:()=>new E(_("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new E(_("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new E(_("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new E(_("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new E(_("7-8DE",!0)),Emoji_Modifier_Base:()=>new E(_("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new E(_("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new E(_("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new E(_("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new E(_("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new E(_("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new E(_("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new E(_("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new E(_("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new E(_("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new su({Adlam:()=>new E(_("go6DrCFJFB",!0)),Ahom:()=>new E(_("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new E(_("ggxCmS",!0)),Arabic:()=>new E(_("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new E(_("xpBlBDxBDCks9BE",!0)),Avestan:()=>new E(_("g4iC1BEG",!0)),Balinese:()=>new E(_("g4GsCCxB",!0)),Bamum:()=>new E(_("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new E(_("w26CdDF",!0)),Batak:()=>new E(_("g+GzBJD",!0)),Bengali:()=>new E(_("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new E(_("g17CYDY",!0)),Bhaiksuki:()=>new E(_("ggnCICsBCNLc",!0)),Bopomofo:()=>new E(_("qXB6wLqBxDf",!0)),Brahmi:()=>new E(_("ggkCtCFjBKA",!0)),Braille:()=>new E(_("ggK-H",!0)),Buginese:()=>new E(_("gwGbDB",!0)),Buhid:()=>new E(_("g6FT",!0)),Canadian_Aboriginal:()=>new E(_("ggF-TxRlC7tgCP",!0)),Carian:()=>new E(_("g1gCwB",!0)),Caucasian_Albanian:()=>new E(_("wphCzBMA",!0)),Chakma:()=>new E(_("gokC0BCR",!0)),Cham:()=>new E(_("gwqB2BKNDJDD",!0)),Cherokee:()=>new E(_("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new E(_("w9jCb",!0)),Common:()=>new E(_("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new E(_("ifNxkKzDGG",!0)),Cuneiform:()=>new E(_("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new E(_("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new E(_("w8rCiD",!0)),Cyrillic:()=>new E(_("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new E(_("gghCvC",!0)),Devanagari:()=>new E(_("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new E(_("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new E(_("ggmC7B",!0)),Duployan:()=>new E(_("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new E(_("ggsC1iBL68D",!0)),Elbasan:()=>new E(_("gohCnB",!0)),Elymaic:()=>new E(_("g-jCW",!0)),Ethiopic:()=>new E(_("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new E(_("gqjClBEcJB",!0)),Georgian:()=>new E(_("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new E(_("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new E(_("w5gCa",!0)),Grantha:()=>new E(_("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new E(_("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new E(_("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new E(_("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new E(_("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new E(_("go4C5B",!0)),Han:()=>new E(_("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new E(_("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new E(_("gojCnBJJ",!0)),Hanunoo:()=>new E(_("g5FU",!0)),Hatran:()=>new E(_("gniCSCBGE",!0)),Hebrew:()=>new E(_("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new E(_("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new E(_("giiCVCI",!0)),Inherited:()=>new E(_("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new E(_("g7iCSGH",!0)),Inscriptional_Parthian:()=>new E(_("g6iCVDH",!0)),Javanese:()=>new E(_("gsqBtCDJFB",!0)),Kaithi:()=>new E(_("gkkCiCLA",!0)),Kannada:()=>new E(_("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new E(_("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new E(_("g4nCQCoBEc",!0)),Kayah_Li:()=>new E(_("goqBtBCA",!0)),Kharoshthi:()=>new E(_("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new E(_("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new E(_("g8F9CDJHJnPf",!0)),Khojki:()=>new E(_("gwkCRCuB",!0)),Khudawadi:()=>new E(_("w1kC6BGJ",!0)),Kirat_Rai:()=>new E(_("gq7C5B",!0)),Lao:()=>new E(_("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new E(_("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new E(_("ggH3BEOEC",!0)),Limbu:()=>new E(_("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new E(_("gwhC2JKVLH",!0)),Linear_B:()=>new E(_("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new E(_("wmpBvBx1eA",!0)),Lycian:()=>new E(_("g0gCc",!0)),Lydian:()=>new E(_("gpiCZGA",!0)),Mahajani:()=>new E(_("wqkCmB",!0)),Makasar:()=>new E(_("g3nCY",!0)),Malayalam:()=>new E(_("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new E(_("giCbDA",!0)),Manichaean:()=>new E(_("g2iCmBFL",!0)),Marchen:()=>new E(_("wjnCfDVCN",!0)),Masaram_Gondi:()=>new E(_("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new E(_("gy7C6C",!0)),Meetei_Mayek:()=>new E(_("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new E(_("gg6DkGDP",!0)),Meroitic_Cursive:()=>new E(_("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new E(_("gsiCf",!0)),Miao:()=>new E(_("g47CqCF4BIQ",!0)),Modi:()=>new E(_("gwlCkCMJ",!0)),Mongolian:()=>new E(_("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new E(_("gy6CeCJFB",!0)),Multani:()=>new E(_("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new E(_("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new E(_("gkiCeJI",!0)),Nag_Mundari:()=>new E(_("wm5DpB",!0)),Nandinagari:()=>new E(_("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new E(_("gsGrBFZHKEB",!0)),Newa:()=>new E(_("gglC7CCE",!0)),Nko:()=>new E(_("g+B6BDC",!0)),Nushu:()=>new E(_("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new E(_("go4DsBENDJFB",!0)),Ogham:()=>new E(_("g0Fc",!0)),Ol_Chiki:()=>new E(_("wiHvB",!0)),Ol_Onal:()=>new E(_("wu5DqBFA",!0)),Old_Hungarian:()=>new E(_("gkjCyBOyBIF",!0)),Old_Italic:()=>new E(_("g4gCjBKC",!0)),Old_North_Arabian:()=>new E(_("g0iCf",!0)),Old_Permic:()=>new E(_("w6gCqB",!0)),Old_Persian:()=>new E(_("g9gCjBFN",!0)),Old_Sogdian:()=>new E(_("g4jCnB",!0)),Old_South_Arabian:()=>new E(_("gziCf",!0)),Old_Turkic:()=>new E(_("ggjCoC",!0)),Old_Uyghur:()=>new E(_("w7jCZ",!0)),Oriya:()=>new E(_("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new E(_("wlhCjBFjB",!0)),Osmanya:()=>new E(_("gkhCdDJ",!0)),Pahawh_Hmong:()=>new E(_("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new E(_("gjiCf",!0)),Pau_Cin_Hau:()=>new E(_("g2mC4B",!0)),Phags_Pa:()=>new E(_("giqB3B",!0)),Phoenician:()=>new E(_("goiCbEA",!0)),Psalter_Pahlavi:()=>new E(_("g8iCRIDNG",!0)),Rejang:()=>new E(_("wpqBjBMA",!0)),Runic:()=>new E(_("g1FqCEK",!0)),Samaritan:()=>new E(_("ggCtBDO",!0)),Saurashtra:()=>new E(_("gkqBlCJL",!0)),Sharada:()=>new E(_("gskC-ChsCH",!0)),Shavian:()=>new E(_("wihCvB",!0)),Siddham:()=>new E(_("gslC1BDlB",!0)),Sidetic:()=>new E(_("gqiCZ",!0)),SignWriting:()=>new E(_("gg2DrUQECO",!0)),Sinhala:()=>new E(_("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new E(_("w5jCpB",!0)),Sora_Sompeng:()=>new E(_("wmkCYIJ",!0)),Soyombo:()=>new E(_("wymCyC",!0)),Sundanese:()=>new E(_("g8G-BhIH",!0)),Sunuwar:()=>new E(_("g+mChBPJ",!0)),Syloti_Nagri:()=>new E(_("ggqBsB",!0)),Syriac:()=>new E(_("g4BNC7BDCxIK",!0)),Tagalog:()=>new E(_("g4FVKA",!0)),Tagbanwa:()=>new E(_("g7FMCCCB",!0)),Tai_Le:()=>new E(_("wqGdDE",!0)),Tai_Tham:()=>new E(_("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new E(_("g0qBiCZE",!0)),Tai_Yo:()=>new E(_("g25DeCVJB",!0)),Takri:()=>new E(_("g0lC5BHJ",!0)),Tamil:()=>new E(_("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new E(_("wz6CuCCJ",!0)),Tangut:()=>new E(_("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new E(_("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new E(_("g8BxB",!0)),Thai:()=>new E(_("hwD5BGb",!0)),Tibetan:()=>new E(_("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new E(_("wpL3BIBPA",!0)),Tirhuta:()=>new E(_("gklCnCJJ",!0)),Todhri:()=>new E(_("guhCzB",!0)),Tolong_Siki:()=>new E(_("wtnCrBFJ",!0)),Toto:()=>new E(_("w04De",!0)),Tulu_Tigalari:()=>new E(_("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new E(_("g8gCdCA",!0)),Unknown:()=>new E(_("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new E(_("gopBrJ",!0)),Vithkuqi:()=>new E(_("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new E(_("g24D5BGA",!0)),Warang_Citi:()=>new E(_("glmCyCNA",!0)),Yezidi:()=>new E(_("g0jCpBCCDB",!0)),Yi:()=>new E(_("ggoBskBE2B",!0)),Zanabazar_Square:()=>new E(_("gwmCnC",!0))});static FOLD_CATEGORIES=new su({L:()=>new E(_("laA",!0)),LC:()=>new E(_("laA",!0)),Ll:()=>new E(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new E(_("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new E(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new E(_("5cgBgBlgHAB",!1)),Mn:()=>new E(_("5cgBgBlgHAB",!1)),Emoji:()=>new E(_("8mJA",!0)),Extended_Pictographic:()=>new E(_("8mJA",!0)),Lowercase:()=>new E(_("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new E(_("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new E(_("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new su({Common:()=>new E(_("8cgBgB",!1)),Greek:()=>new E(_("1FwUwU",!1)),Inherited:()=>new E(_("5cgBgBlgHAB",!1))})},Z=class Pt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===Pt.RUNE_ERROR||e>=Pt.MIN_HIGH_SURROGATE&&e<=Pt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let r=0,s=e.length;for(;r<s;){let i=r+Math.floor((s-r)/2),o=e.getLo(i),c=e.getHi(i);if(o<=t&&t<=c){let u=e.getStride(i);return(t-o)%u===0}t<o?s=i:r=i+1}return!1}static is(e,t){if(t<=Pt.MAX_LATIN1){for(let r=0;r<e.length;r++){if(t>e.getHi(r))continue;let s=e.getLo(r);if(t<s)return!1;let i=e.getStride(r);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Pt.is32(e,t)}static isPrint(e){return e<=Pt.MAX_LATIN1?e>=32&&e<Pt.MAX_ASCII||e>=161&&e!==173:Pt.is(Ut.Print,e)}static simpleFold(e){if(Ut.CASE_ORBIT.has(e))return Ut.CASE_ORBIT.get(e);if(e<=Pt.MAX_ASCII){let t=G.toLowerCase(e);return t!==e?t:G.toUpperCase(e)}return e}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Pt.MAX_ASCII&&t<=Pt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let r=Pt.simpleFold(e);r!==e;r=Pt.simpleFold(r))if(r===t)return!0;return!1}},Qo=class extends Error{constructor(n){super(n),this.name="RE2JSException"}},Ae=class extends Qo{constructor(n,e=null){let t=`error parsing regexp: ${n}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=n,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},zo=class extends Qo{constructor(n){super(n),this.name="RE2JSCompileException"}},Nt=class extends Qo{constructor(n){super(n),this.name="RE2JSGroupException"}},Cp=class extends Qo{constructor(n){super(n),this.name="RE2JSFlagsException"}},hu=class extends Qo{constructor(n){super(n),this.name="RE2JSInternalException"}},_B=256,Ep=new Uint8Array(_B);for(let n=0;n<_B;n++)Ep[n]=97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57||n===95?1:0;var BB=null,dB=null,W=class it{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){return typeof e=="string"||Object.prototype.toString.call(e)==="[object String]"}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static checkPattern(e){if(!it.isString(e))throw new TypeError(`The pattern must be a string, not ${it.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(e){if(!it.isString(e)&&!it.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${it.typeName(e)}`)}static checkFlags(e){let t=ft.MULTILINE|ft.DOTALL|ft.CASE_INSENSITIVE|ft.DISABLE_UNICODE_GROUPS|ft.LONGEST_MATCH|ft.LOOKBEHINDS;if(!Number.isInteger(e)||(e&~t)!==0)throw new Cp("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return G.CODES[0]<=e&&e<=G.CODES[9]||G.CODES.a<=e&&e<=G.CODES.z||G.CODES.A<=e&&e<=G.CODES.Z}static unhex(e){return G.CODES[0]<=e&&e<=G.CODES[9]?e-G.CODES[0]:G.CODES.a<=e&&e<=G.CODES.f?e-G.CODES.a+10:G.CODES.A<=e&&e<=G.CODES.F?e-G.CODES.A+10:-1}static escapeRune(e){let t="";if(Z.isPrint(e))it.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case G.CODES['"']:t+='\\"';break;case G.CODES["\\"]:t+="\\\\";break;case G.CODES["	"]:t+="\\t";break;case G.CODES[`
`]:t+="\\n";break;case G.CODES["\r"]:t+="\\r";break;case G.CODES["\b"]:t+="\\b";break;case G.CODES["\f"]:t+="\\f";break;default:{let r=e.toString(16);e<256?(t+="\\x",r.length===1&&(t+="0"),t+=r):t+=`\\x{${r}}`;break}}return t}static stringToRunes(e){let t=String(e),r=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);r.push(i),s+=i>Z.MAX_BMP?2:1}return new Int32Array(r)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<_B?Ep[e]===1:!1}static emptyOpContext(e,t){let r=0;return e<0&&(r|=it.EMPTY_BEGIN_TEXT|it.EMPTY_BEGIN_LINE),e===10&&(r|=it.EMPTY_BEGIN_LINE),t<0&&(r|=it.EMPTY_END_TEXT|it.EMPTY_END_LINE),t===10&&(r|=it.EMPTY_END_LINE),it.isWordRune(e)!==it.isWordRune(t)?r|=it.EMPTY_WORD_BOUNDARY:r|=it.EMPTY_NO_WORD_BOUNDARY,r}static quoteMeta(e){return e.split("").map(t=>it.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>Z.MAX_BMP?2:1}static toArray(e){let t=e.length,r=new Array(t);for(let s=0;s<t;s++)r[s]=e[s];return r}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return BB||(BB=new TextEncoder),BB.encode(e);{let t=[],r=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[r++]=i:i<2048?(t[r++]=i>>6|192,t[r++]=i&63|128):(i&64512)===Z.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===Z.MIN_LOW_SURROGATE?(i=Z.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[r++]=i>>18|240,t[r++]=i>>12&63|128,t[r++]=i>>6&63|128,t[r++]=i&63|128):(t[r++]=i>>12|224,t[r++]=i>>6&63|128,t[r++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){dB||(dB=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return dB.decode(t)}else{let t=[],r=0,s=0;for(;r<e.length;){let i=e[r++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[r++];t[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[r++],c=e[r++],u=e[r++],l=((i&7)<<18|(o&63)<<12|(c&63)<<6|u&63)-Z.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(Z.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(Z.MIN_LOW_SURROGATE+(l&1023))}else{let o=e[r++],c=e[r++];t[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|c&63)}}return t.join("")}}},_p=(n=[],e=0)=>{let t=Object.create(null);for(let r=0;r<n.length;r++){let s=n[r],i=e+r;t[s]=i,t[i]=s}return Object.freeze(t)},fs=class CB{static Encoding=_p(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===CB.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===CB.Encoding.UTF_16}},V5=class extends fs{constructor(n=null){super(),this.bytes=n}getEncoding(){return fs.Encoding.UTF_8}asCharSequence(){return W.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},F8=class extends fs{constructor(n=null){super(),this.charSequence=n}getEncoding(){return fs.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return W.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},ds=class{static utf16(n){return W.checkInput(n),new F8(n)}static utf8(n){return W.isByteArray(n)?new V5(n):new V5(W.stringToUtf8ByteArray(n))}},vt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},k8=class li extends vt{static RUNE_ERROR_STEP=Z.RUNE_ERROR<<3|1;constructor(e,t=0,r=e.length){super(),this.bytes=e,this.start=t,this.end=r}hasString(e,t){let r=e.bytes;if(r.length===0)return!0;let s=this.indexOf(this.bytes,r,this.start+t);return s!==-1&&s<=this.end-r.length}hasAnyString(e,t){return e.automaton8().searchUTF8(this.bytes,this.start+t,this.end)}step(e){if(e+=this.start,e>=this.end)return vt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let r,s,i=128,o=191;if(t>=194&&t<=223)r=2,s=t&31;else if(t>=224&&t<=239)r=3,s=t&15,t===224?i=160:t===237&&(o=159);else if(t>=240&&t<=244)r=4,s=t&7,t===240?i=144:t===244&&(o=143);else return li.RUNE_ERROR_STEP;if(e+r>this.end)return li.RUNE_ERROR_STEP;let c=this.bytes[e+1]&255;if(c<i||c>o)return li.RUNE_ERROR_STEP;if(s=s<<6|c&63,r>2){let u=this.bytes[e+2]&255;if((u&192)!==128)return li.RUNE_ERROR_STEP;if(s=s<<6|u&63,r>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return li.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|r}index(e,t){t+=this.start;let r=this.indexOf(this.bytes,e.prefixUTF8,t);return r<0?r:r-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--],t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let o=this.step(s-this.start);t=s+(o&7)===e?o>>3:Z.RUNE_ERROR}}let r=e<this.end?this.step(e-this.start)>>3:-1;return W.emptyOpContext(t,r)}indexOf(e,t,r=0){let s=t.length;if(s===0)return r<=this.end?r:-1;let i=t[0],o=this.end-s,c=typeof e.indexOf=="function",u=r;for(;u<=o;){if(c){if(u=e.indexOf(i,u),u===-1||u>o)return-1}else{for(;u<=o&&e[u]!==i;)u++;if(u>o)return-1}let l=!0;for(let h=1;h<s;h++)if(e[u+h]!==t[h]){l=!1;break}if(l)return u;u++}return-1}prefixLength(e){return e.prefixUTF8.length}},L8=class extends vt{constructor(n,e=0,t=n.length){super(),this.charSequence=n,this.start=e,this.end=t}hasString(n,e){let t=this.charSequence.indexOf(n.str,this.start+e);return t!==-1&&t<=this.end-n.str.length}hasAnyString(n,e){return n.automaton16().searchUTF16(this.charSequence,this.start+e,this.end)}step(n){if(n+=this.start,n>=this.end)return vt.EOF();let e=this.charSequence.charCodeAt(n);if(e<Z.MIN_HIGH_SURROGATE||e>Z.MAX_HIGH_SURROGATE||n+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(n+1);return t>=Z.MIN_LOW_SURROGATE&&t<=Z.MAX_LOW_SURROGATE?(e-Z.MIN_HIGH_SURROGATE)*1024+(t-Z.MIN_LOW_SURROGATE)+Z.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(n,e){e+=this.start;let t=this.charSequence.indexOf(n.prefix,e);return t<0||t>this.end-n.prefix.length?-1:t-e}context(n){n+=this.start;let e=n>this.start&&n<=this.end?this.charSequence.charCodeAt(n-1):-1,t=n<this.end?this.charSequence.charCodeAt(n):-1;return W.emptyOpContext(e,t)}prefixLength(n){return n.prefix.length}},Pe=class{static fromUTF8(n,e=0,t=n.length){return new k8(n,e,t)}static fromUTF16(n,e=0,t=void 0){return W.checkInput(n),new L8(n,e,t??n.length)}},U5=class yp{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(r=>{let s=r.codePointAt(0);return s===G.CODES["\\"]||s===G.CODES.$?`\\${r}`:r}).join(""):e.indexOf("$")<0?e:e.split("").map(r=>r.codePointAt(0)===G.CODES.$?"$$":r).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let r=this.patternInput.re2();this.patternGroupCount=r.numberOfCapturingGroups(),this.groups=[],this.namedGroups=r.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=r.numberOfInstructions(),this.lookbehindState=null,t instanceof fs?this.resetMatcherInput(t):W.isByteArray(t)?this.resetMatcherInput(ds.utf8(t)):this.resetMatcherInput(ds.utf16(t))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof fs||(W.isByteArray(e)?e=ds.utf8(e):e=ds.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Nt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Nt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Nt(`group '${e}' not found`);e=s}let t=this.start(e),r=this.end(e);return t<0&&r<0?null:this.substring(t,r)}getNamedGroups(){if(!this.hasMatch)throw new Nt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Nt(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new Nt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.matcherInputLength,r=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],t,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!r[0])throw new Nt("inconsistency in matching group data");this.groups=r[1],this.hasGroups=!0}matches(){return this.genMatch(0,U.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,U.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Nt(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Pe.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Pe.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,U.UNANCHORED)}genMatch(e,t){let r=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState);return r[0]?(this.groups=r[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?W.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){let r="",s=this.start(),i=this.end();return this.appendPos<s&&(r+=this.substring(this.appendPos,s)),this.appendPos=i,r+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),r}appendReplacementInternalJava(e){let t="",r=0,s=e.length,i=0;for(;i<s;){let o=e.codePointAt(i);if(o===G.CODES["\\"]){if(r<i&&(t+=e.substring(r,i)),i++,i>=s)throw new Nt("character to be escaped is missing");r=i,i++;continue}if(o===G.CODES.$){if(r<i&&(t+=e.substring(r,i)),i+1>=s)throw new Nt("Illegal group reference: group index is missing");let c=e.codePointAt(i+1);if(G.CODES[0]<=c&&c<=G.CODES[9]){let u=c-G.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<G.CODES[0]||d>G.CODES[9]||u*10+d-G.CODES[0]>this.patternGroupCount)break;u=u*10+d-G.CODES[0]}if(u>this.patternGroupCount)throw new Nt(`n > number of groups: ${u}`);let h=this.group(u);h!==null&&(t+=h),i=l,r=i}else if(c===G.CODES["{"]){let u=i+2;for(;u<s&&e.codePointAt(u)!==G.CODES["}"];)u++;if(u>=s)throw new Nt("named capture group is missing trailing '}'");let l=e.substring(i+2,u),h=this.group(l);h!==null&&(t+=h),i=u+1,r=i}else throw new Nt("Illegal group reference");continue}i++}return r<s&&(t+=e.substring(r,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,r=this.patternGroupCount,s="",i=0;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===G.CODES.$)s+="$",i+=2;else if(c===G.CODES["&"])s+=this.group(0),i+=2;else if(c===G.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===G.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let u=1,l=c-48,h=e.charCodeAt(i+2);if(t(h)&&l*10+h-48<=r&&(u=2,l=l*10+h-48),l>=1&&l<=r){let d=this.group(l);d!==null&&(s+=d)}else s+=e.substring(i,i+1+u);i+=1+u}else if(c===G.CODES["<"]&&this.hasNamedGroups){let u=e.indexOf(">",i+2);if(u<0)s+="$<",i+=2;else{let l=e.substring(i+2,u);if(Object.hasOwn(this.namedGroups,l)){let h=this.group(l);h!==null&&(s+=h)}i=u+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,r=!1){let s="";this.reset();let i=typeof e=="function",o=null;if(i){if(this.groupCount()>=yp.MAX_REPLACER_ARGS)throw new Nt("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(e,r),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let r="",s=this.start(),i=this.end();this.appendPos<s&&(r+=this.substring(this.appendPos,s)),this.appendPos=i;let o=this.matchArray();return o.push(s,t),this.hasNamedGroups&&o.push(this.namedGroupsObject()),r+=String(e(...o)),r}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let r=this.group(t);e.push(r===null?void 0:r)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},F=class ot{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return ot.RUNE<=e&&e<=ot.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let r of e)t+=W.escapeRune(r);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&U.FOLD_CASE)!==0?Z.equalsIgnoreCase(o,e):e===o}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let r=0,s=t>>1;for(;s>1;){let o=s>>1;r+=this.runes[r+o<<1]<=e?o:0,s-=o}r+=this.runes[r<<1]<=e?1:0;let i=r-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&U.FOLD_CASE)!==0?Z.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let r=0,s=t>>1;for(;s>1;){let o=s>>1;r+=this.runes[r+o<<1]<=e?o:0,s-=o}r+=this.runes[r<<1]<=e?1:0;let i=r-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case ot.ALT:return`alt -> ${this.out}, ${this.arg}`;case ot.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case ot.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case ot.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case ot.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case ot.FAIL:return"fail";case ot.NOP:return`nop -> ${this.out}`;case ot.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case ot.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case ot.RUNE:return this.runes===null?"rune <null>":["rune ",ot.escapeRunes(this.runes),(this.arg&U.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case ot.RUNE1:return`rune1 ${ot.escapeRunes(this.runes)} -> ${this.out}`;case ot.RUNE_ANY:return`any -> ${this.out}`;case ot.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},G5=class wp{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,wp.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,r=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));r.set(this.denseCaps),this.denseCaps=r}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},M8=class{constructor(n){this.pos=-1,this.pcs=new Int32Array(n.numInst()),this.size=0,this.lbTable=new Int32Array(n.numLb+1)}reset(){this.pos=-1,this.size=0}},Dp=class Ip{static fromRE2(e){let t=new Ip;return t.prog=e.prog,t.re2=e,t.q0=new G5(t.prog.numInst()),t.q1=new G5(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?W.emptyInts():W.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,r,s=null){let i=this.re2.cond;if(i===W.EMPTY_ALL||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let o=this.prog.numLb>0,c=t,u=t,l=!1;o&&(s!==null&&s.pos>=0&&s.pos<=t?(u=s.pos,l=!0):u=0);let h=o&&s!==null,d=this.q0,m=this.q1,C=e.step(u),p=C>>3,T=C&7,N=-1,H=0;C!==vt.EOF()&&(C=e.step(u+T),N=C>>3,H=C&7);let M;for(u===0?M=W.emptyOpContext(-1,p):M=e.context(u),o&&(l?this.restoreLookbehinds(s,d,M):this.spawnLookbehinds(d,u,M));;){if(d.mainThreads===0){if((i&W.EMPTY_BEGIN_TEXT)!==0&&u!==0||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&u!==0||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&N!==this.re2.prefixRune&&e.canCheckPrefix()){let oe=e.index(this.re2,u);if(oe<0)break;u+=oe,C=e.step(u),p=C>>3,T=C&7,C=e.step(u+T),N=C>>3,H=C&7,M=e.context(u)}}u>=c&&(h&&(this.saveLookbehinds(s,d,u),h=!1),!this.matched&&(u===0||r===U.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=u),this.add(d,this.prog.start,u,this.matchcap,0,M)));let q=u+T;if(M=e.context(q),this.step(d,m,u,q,p,M,r,u===e.endPos()),T===0||this.ncap===0&&this.matched)break;u+=T,p=N,T=H,p!==-1&&(C=e.step(u+T),N=C>>3,H=C&7);let K=d;d=m,m=K}return d.clear(),m.clear(),this.matched}matchSet(e,t,r){let s=this.re2.cond;if(s===W.EMPTY_ALL)return[];if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,o=t,c=this.q0,u=this.q1,l=e.step(i),h=l>>3,d=l&7,m=-1,C=0;l!==vt.EOF()&&(l=e.step(i+d),m=l>>3,C=l&7);let p=i===0?W.emptyOpContext(-1,h):e.context(i),T=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(c,i,p);!(c.mainThreads===0&&((s&W.EMPTY_BEGIN_TEXT)!==0&&i!==0||(r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&i!==0));){(i===0||r===U.UNANCHORED)&&i>=o&&this.add(c,this.prog.start,i,this.matchcap,0,p);let N=i+d;p=e.context(N);for(let M=0;M<c.size;M++){let q=c.densePcs[M],K=this.prog.inst[q],oe=M*this.ncap,Y=!1;switch(K.op){case F.MATCH:if(r===U.ANCHOR_BOTH&&i!==e.endPos())break;T.add(K.arg);break;case F.RUNE:Y=K.matchRune(h);break;case F.RUNE1:Y=h===K.runes[0];break;case F.RUNE_ANY:Y=!0;break;case F.RUNE_ANY_NOT_NL:Y=h!==10;break;default:continue}Y&&this.add(u,K.out,N,c.denseCaps,oe,p)}if(c.clear(),d===0)break;i+=d,h=m,d=C,h!==-1&&(l=e.step(i+d),m=l>>3,C=l&7);let H=c;c=u,u=H}return u.clear(),Array.from(T).sort((N,H)=>N-H)}step(e,t,r,s,i,o,c,u){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],m=h*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[m])continue;let C=this.prog.inst[d],p=!1;switch(C.op){case F.MATCH:if(c===U.ANCHOR_BOTH&&!u)break;if(this.ncap>0&&(!l||!this.matched||this.matchcap[1]<r)){e.denseCaps[m+1]=r;for(let T=0;T<this.ncap;T++)this.matchcap[T]=e.denseCaps[m+T]}l||(e.size=0),this.matched=!0;break;case F.RUNE:p=C.matchRune(i);break;case F.RUNE1:p=i===C.runes[0];break;case F.RUNE_ANY:p=!0;break;case F.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,C.out,s,e.denseCaps,m,o)}e.clear()}spawnLookbehinds(e,t,r){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,r)}restoreLookbehinds(e,t,r){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,r)}saveLookbehinds(e,t,r){let s=0;for(let i=0;i<t.size;i++){let o=t.densePcs[i];this.prog.lbInst[o]===1&&F.isRuneOp(this.prog.inst[o].op)&&(e.pcs[s++]=o)}e.size=s,e.pos=r,e.lbTable.set(this.lbTable)}add(e,t,r,s,i,o){let c=this.addStack,u=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case F.FAIL:t=0;break;case F.ALT:case F.ALT_MATCH:c[u++]=d.arg,c[u++]=0,t=d.out;break;case F.EMPTY_WIDTH:t=(d.arg&~o)===0?d.out:0;break;case F.NOP:t=d.out;break;case F.CAPTURE:d.arg<this.ncap&&(c[u++]=-d.arg-1,c[u++]=s[i+d.arg],s[i+d.arg]=r),t=d.out;break;case F.LB_WRITE:this.lbTable[Math.abs(d.arg)]=r,t=d.out;break;case F.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===r?d.out:0:t=this.lbTable[-d.arg]!==r?d.out:0;break;case F.MATCH:case F.RUNE:case F.RUNE1:case F.RUNE_ANY:case F.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let m=h*this.ncap;m+this.ncap>e.denseCaps.length&&e.growCaps(m+this.ncap);for(let C=0;C<this.ncap;C++)e.denseCaps[m+C]=s[i+C]}t=0;break;default:throw new hu("unhandled")}}if(u===0)return;u-=2;let l=c[u];l<0?(s[i-l-1]=c[u+1],t=0):t=l}}},V8=(n,e,t)=>{let r=-2128831035;for(let s=0;s<n.length;s++)r^=n[s],r=Math.imul(r,16777619);r^=e,r=Math.imul(r,16777619);for(let s=0;s<t.length;s++)r^=t[s],r=Math.imul(r,16777619);return r},H5=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},q5=(n,e,t,r)=>n.flag===t&&H5(n.nfaStates,e)&&H5(n.matchIDs,r),fB=[],Jo=-1,iu=class{constructor(n,e,t){this.nfaStates=n,this.flag=e,this.isMatch=(e&yB.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},yB=class at{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let r=0;r<e.numInst();r++){let s=e.getInst(r).op;if(s===F.LB_WRITE||s===F.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case F.RUNE:case F.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&U.FOLD_CASE)!==0)for(let o=Z.simpleFold(i.runes[0]);o!==i.runes[0];o=Z.simpleFold(o))t(o,o)}else for(let o=0;o<i.runes.length;o+=2)t(i.runes[o],i.runes[o+1]);break;case F.RUNE_ANY_NOT_NL:t(10,10);break;case F.EMPTY_WIDTH:(i.arg&(W.EMPTY_BEGIN_LINE|W.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(W.EMPTY_WORD_BOUNDARY|W.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let r=new Int32Array(Z.MAX_LATIN1+1);for(let s=0;s<=Z.MAX_LATIN1;s++)r[s]=this.searchClass(s);this.latin1Class=r}runeClass(e){return e<=Z.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,r=0,s=t.length;for(;r<s;){let i=r+s>>1;t[i]<=e?r=i+1:s=i}return r}closure(e,t){let r=new Set,s=Array.from(e),i=0;for(;s.length>0;){let o=s.pop();if(o===0||r.has(o))continue;r.add(o);let c=this.prog.getInst(o);switch(c.op){case F.ALT:case F.ALT_MATCH:s.push(c.out),s.push(c.arg);break;case F.NOP:case F.CAPTURE:s.push(c.out);break;case F.EMPTY_WIDTH:i|=c.arg,(c.arg&~t)===0&&s.push(c.out)}}return{pcs:Array.from(r).sort((o,c)=>o-c),needflags:i}}getState(e,t,r){let s=V8(e,t,r),i=this.stateCache.get(s);if(i instanceof iu){if(q5(i,e,t,r))return i}else if(i!==void 0){for(let u=0;u<i.length;u++)if(q5(i[u],e,t,r))return i[u]}let o=at.stateCost(e,r);if(this.memBudget<o)return null;this.memBudget-=o;let c=new iu(e,t,r);return i===void 0?this.stateCache.set(s,c):i instanceof iu?this.stateCache.set(s,[i,c]):i.push(c),this.stateCount++,c}static stateCost(e,t){let r=t.length===0?0:at.ARRAY_OVERHEAD+at.ELEMENT_SIZE*t.length;return at.STATE_OVERHEAD+at.ELEMENT_SIZE*e.length+r}*cachedStates(){for(let e of this.stateCache.values())e instanceof iu?yield e:yield*e}makeState(e,t,r){let s=this.closure(e,t&at.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=at.FLAG_MATCH),i|=s.needflags<<at.FLAG_NEED_SHIFT,this.getState(s.pcs,i,r)}allocTable(e,t){let r=this.numClasses+1,s=at.TABLE_OVERHEAD+at.ELEMENT_SIZE*r;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(r).fill(null);return t===U.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,r,s){let i=s===U.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let M=i[t];if(M!==null)return M}else if(i=this.allocTable(e,s),i===null)return null;let o=e.flag>>>at.FLAG_NEED_SHIFT,c=e.flag&at.FLAG_EMPTY_MASK,u=c,l=0;r===10&&(u|=W.EMPTY_END_LINE,l|=W.EMPTY_BEGIN_LINE),r===Jo&&(u|=W.EMPTY_END_LINE|W.EMPTY_END_TEXT);let h=(e.flag&at.FLAG_LAST_WORD)!==0,d=r!==Jo&&W.isWordRune(r);u|=d===h?W.EMPTY_NO_WORD_BOUNDARY:W.EMPTY_WORD_BOUNDARY;let m=e.nfaStates;(u&~c&o)!==0&&(m=this.closure(m,u).pcs);let C=[],p=!1,T=fB;for(let M=0;M<m.length;M++){let q=this.prog.getInst(m[M]);q.op===F.MATCH?(p||(p=!0,T=[]),T.push(q.arg)):r!==Jo&&F.isRuneOp(q.op)&&q.matchRune(r)&&C.push(q.out)}T.length>1&&T.sort((M,q)=>M-q),s===U.UNANCHORED&&r!==Jo&&C.push(this.prog.start);let N=l;p&&(N|=at.FLAG_MATCH),d&&(N|=at.FLAG_LAST_WORD);let H=this.makeState(C,N,T);return H===null?null:(i[t]=H,H)}start(e,t){let r=e.context(t),s;if((r&W.EMPTY_BEGIN_TEXT)!==0)s=W.EMPTY_BEGIN_TEXT|W.EMPTY_BEGIN_LINE;else if((r&W.EMPTY_BEGIN_LINE)!==0)s=W.EMPTY_BEGIN_LINE;else{let o=e.step(t),c=o>=0&&W.isWordRune(o>>3);s=(r&W.EMPTY_WORD_BOUNDARY)!==0!==c?at.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,fB),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,fB),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,r,s,i,o){let c=this.step(e,t,r,s);if(c!==null)return c;if(o.resetPos>=0&&i-o.resetPos<at.PROGRESS_PER_STATE*this.stateCount)return null;o.resetPos=i;let u=this.resetCache(e);return u===null?null:(c=this.step(u,t,r,s),c)}run(e,t,r,s,i){let o=e.endPos(),c=this.latin1Class,u=r===U.UNANCHORED,l={resetPos:-1},h=t;for(;h<o;){let d=e.step(h),m=d>>3,C=d&7;if(C===0)break;let p=m<=Z.MAX_LATIN1?c[m]:this.runeClass(m),T=u&&s.next!==null?s.next[p]:null;if(T===null&&(T=this.stepOrReset(s,p,m,r,h,l),T===null))return null;if(s=T,s.isMatch&&i(s,!1))return!0;if(!u&&s.nfaStates.length===0)return!1;h+=C}return s=this.stepOrReset(s,this.numClasses,Jo,r,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,r){if(this.failed)return null;if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,r,s,(i,o)=>r!==U.ANCHOR_BOTH||o)}matchSet(e,t,r){if(this.failed)return null;if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,o=(c,u)=>{if(r!==U.ANCHOR_BOTH||u)for(let l=0;l<c.matchIDs.length;l++)i.add(c.matchIDs[l]);return!1};return this.run(e,t,r,s,o)===null?null:Array.from(i).sort((c,u)=>c-u)}},U8=32,G8=500,pB=256,H8=262144,q8=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(pB),this.jobArg=new Uint8Array(pB),this.jobPos=new Int32Array(pB),this.jobLen=0,this.visited=new Uint32Array(0)}reset(n,e,t){this.end=e,this.jobLen=0,this.ncap=t;let r=n.numInst()*(e+1)+U8-1>>>5;this.visited.length<r?this.visited=new Uint32Array(r):this.visited.fill(0,0,r),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(n,e){let t=n*(this.end+1)+e,r=t>>>5,s=1<<(t&31);return(this.visited[r]&s)!==0?!1:(this.visited[r]|=s,!0)}push(n,e,t,r){if(n.prog.getInst(e).op!==F.FAIL&&(r||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let o=new Uint8Array(s);o.set(this.jobArg),this.jobArg=o;let c=new Int32Array(s);c.set(this.jobPos),this.jobPos=c}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=r?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(n,e,t,r,s){let i=n.longest;for(this.push(n,t,r,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],c=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(o,u));){l=!1;let h=n.prog.getInst(o);switch(h.op){case F.FAIL:break;case F.ALT:if(c){c=!1,o=h.arg;continue}else{this.push(n,o,u,!0),o=h.out;continue}case F.ALT_MATCH:{let d=n.prog.getInst(h.out);if(F.isRuneOp(d.op)){this.push(n,h.arg,u,!1),o=h.arg,u=this.end;continue}this.push(n,h.out,this.end,!1),o=h.out;continue}case F.RUNE:{let d=e.step(u);if(d===vt.EOF()||!h.matchRune(d>>3))break;u+=d&7,o=h.out;continue}case F.RUNE1:{let d=e.step(u);if(d===vt.EOF()||d>>3!==h.runes[0])break;u+=d&7,o=h.out;continue}case F.RUNE_ANY_NOT_NL:{let d=e.step(u);if(d===vt.EOF()||d>>3===10)break;u+=d&7,o=h.out;continue}case F.RUNE_ANY:{let d=e.step(u);if(d===vt.EOF())break;u+=d&7,o=h.out;continue}case F.CAPTURE:if(c){this.cap[h.arg]=u;break}else{h.arg<this.ncap&&(this.push(n,o,this.cap[h.arg],!0),this.cap[h.arg]=u),o=h.out;continue}case F.EMPTY_WIDTH:{let d=e.context(u);if((h.arg&~d)!==0)break;o=h.out;continue}case F.NOP:o=h.out;continue;case F.MATCH:{if(s===U.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);let d=this.matchcap[1];if((d===-1||i&&u>0&&u>d)&&this.matchcap.set(this.cap),!i||u===this.end)return!0;break}case F.LB_WRITE:case F.LB_CHECK:throw new hu("Backtracker cannot evaluate Lookbehind instructions");default:throw new hu("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},ou=[],au=class Tp{static shouldBacktrack(e){return e.numInst()<=G8}static maxBitStateLen(e){return Tp.shouldBacktrack(e)?Math.floor(H8/e.numInst()):0}static execute(e,t,r,s,i){let o=e.cond;if(o===W.EMPTY_ALL||(s===U.ANCHOR_START||s===U.ANCHOR_BOTH)&&r!==0||(o&W.EMPTY_BEGIN_TEXT)!==0&&r!==0)return null;let c=ou.length>0?ou.pop():new q8,u=t.endPos();c.reset(e.prog,u,i);let l=!1;if((o&W.EMPTY_BEGIN_TEXT)!==0||s===U.ANCHOR_START||s===U.ANCHOR_BOTH)c.ncap>0&&(c.cap[0]=r),c.tryBacktrack(e,t,e.prog.start,r,s)&&(l=!0);else{let d=-1;for(;r<=u&&d!==0;r+=d){if(e.prefix.length>0){let C=t.index(e,r);if(C<0)break;r+=C}if(c.ncap>0&&(c.cap[0]=r),c.tryBacktrack(e,t,e.prog.start,r,s)){l=!0;break}let m=t.step(r);d=m===vt.EOF()?0:m&7}}if(!l)return ou.push(c),null;let h=i===0?[]:W.toArray(c.matchcap.subarray(0,i));return ou.push(c),h}},j5=class{constructor(n){this.sparse=new Uint32Array(n),this.dense=new Uint32Array(n),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(n){return n<this.sparse.length&&this.sparse[n]<this.size&&this.dense[this.sparse[n]]===n}insert(n){this.contains(n)||this.insertNew(n)}insertNew(n){n>=this.sparse.length||(this.sparse[n]=this.size,this.dense[this.size]=n,this.size++)}},j8=(n,e,t,r)=>{let s=n.length,i=e.length,o=0,c=0,u=[],l=[],h=!0,d=-1,m=C=>{let p=C?n:e,T=C?o:c,N=C?t:r;return d>0&&p[T]<=u[d]?!1:(u.push(p[T],p[T+1]),C?o+=2:c+=2,d+=2,l.push(N),!0)};for(;o<s||c<i;)if(c>=i?h=m(!0):o>=s||e[c]<n[o]?h=m(!1):h=m(!0),!h)return null;return{merged:u,next:l}},J8=class{constructor(n){this.start=n.start,this.numCap=n.numCap,this.inst=new Array(n.inst.length);for(let e=0;e<n.inst.length;e++){let t=n.inst[e],r=new F(t.op);r.out=t.out,r.arg=t.arg,r.runes=t.runes?new Int32Array(t.runes):new Int32Array(0),r.next=null,this.inst[e]=r}}},K8=n=>{let e=new J8(n);for(let t=0;t<e.inst.length;t++){let r=e.inst[t];if(r.op!==F.ALT&&r.op!==F.ALT_MATCH)continue;let s="out",i="arg",o=e.inst[r[i]];if(o.op!==F.ALT&&o.op!==F.ALT_MATCH&&(s="arg",i="out",o=e.inst[r[i]],o.op!==F.ALT&&o.op!==F.ALT_MATCH))continue;let c=e.inst[r[s]];if(c.op===F.ALT||c.op===F.ALT_MATCH)continue;let u="out",l="arg",h=!1;o.out===t?h=!0:o.arg===t&&(h=!0,u="arg",l="out"),h&&(o[u]=r[s]),r[s]===o[u]&&(r[i]=o[l])}return e},z8=n=>{if(n.inst.length>=1e3)return null;let e=new j5(n.inst.length),t=new j5(n.inst.length),r=new Array(n.inst.length),s=new Array(n.inst.length).fill(!1),i=o=>{let c=!0,u=n.inst[o];if(t.contains(o))return!0;switch(t.insert(o),u.op){case F.ALT:case F.ALT_MATCH:{c=i(u.out)&&i(u.arg);let l=s[u.out],h=s[u.arg];if(l&&h)return!1;if(h){let p=u.out;u.out=u.arg,u.arg=p;let T=l;l=h,h=T}l&&(s[o]=!0,u.op=F.ALT_MATCH);let d=r[u.out]||[],m=r[u.arg]||[],C=j8(d,m,u.out,u.arg);if(!C)return!1;r[o]=new Int32Array(C.merged),u.next=new Uint32Array(C.next);break}case F.CAPTURE:case F.EMPTY_WIDTH:case F.NOP:c=i(u.out),s[o]=s[u.out],r[o]=r[u.out]?new Int32Array(r[u.out]):new Int32Array(0),u.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(u.out);break;case F.MATCH:case F.FAIL:s[o]=u.op===F.MATCH;break;case F.RUNE:{if(s[o]=!1,u.next&&u.next.length>0)break;if(e.insert(u.out),!u.runes||u.runes.length===0){r[o]=new Int32Array(0),u.next=new Uint32Array([u.out]);break}let l=[];if(u.runes.length===1&&(u.arg&U.FOLD_CASE)!==0){let h=u.runes[0];l.push(h,h);for(let d=Z.simpleFold(h);d!==h;d=Z.simpleFold(d))l.push(d,d);l.sort((d,m)=>d-m)}else for(let h=0;h<u.runes.length;h++)l.push(u.runes[h]);r[o]=new Int32Array(l),u.next=new Uint32Array(Math.floor(l.length/2)+1).fill(u.out),u.op=F.RUNE;break}case F.RUNE1:{if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out);let l=[];if((u.arg&U.FOLD_CASE)!==0){let h=u.runes[0];l.push(h,h);for(let d=Z.simpleFold(h);d!==h;d=Z.simpleFold(d))l.push(d,d);l.sort((d,m)=>d-m)}else l.push(u.runes[0],u.runes[0]);r[o]=new Int32Array(l),u.next=new Uint32Array(Math.floor(l.length/2)+1).fill(u.out),u.op=F.RUNE;break}case F.RUNE_ANY:if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),r[o]=new Int32Array([0,Z.MAX_RUNE]),u.next=new Uint32Array([u.out]);break;case F.RUNE_ANY_NOT_NL:if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),r[o]=new Int32Array([0,9,11,Z.MAX_RUNE]),u.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(u.out)}return c};for(e.clear(),e.insert(n.start);!e.empty();)if(t.clear(),!i(e.next()))return null;for(let o=0;o<n.inst.length;o++)r[o]&&(n.inst[o].runes=r[o]);return n},W8=(n,e)=>{for(let t=0;t<e.inst.length;t++){let r=e.inst[t];switch(r.op){case F.ALT:case F.ALT_MATCH:case F.RUNE:break;case F.CAPTURE:case F.EMPTY_WIDTH:case F.NOP:case F.MATCH:case F.FAIL:n.inst[t].next=null;break;case F.RUNE1:case F.RUNE_ANY:case F.RUNE_ANY_NOT_NL:n.inst[t].next=null,n.inst[t].op=r.op,n.inst[t].runes=r.runes?new Int32Array(r.runes):new Int32Array(0)}}},J5=class bp{static compile(e){if(e.start===0||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==F.EMPTY_WIDTH||(t.arg&W.EMPTY_BEGIN_TEXT)===0)return null;let r=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===F.ALT||e.inst[i].op===F.ALT_MATCH){r=!0;break}for(let i=0;i<e.inst.length;i++){let o=e.inst[i],c=e.inst[o.out].op;switch(o.op){case F.ALT:case F.ALT_MATCH:if(c===F.MATCH||e.inst[o.arg].op===F.MATCH)return null;break;case F.EMPTY_WIDTH:if(c===F.MATCH){if((o.arg&W.EMPTY_END_TEXT)===W.EMPTY_END_TEXT)continue;return null}break;default:if(c===F.MATCH&&r)return null}}let s=K8(e);return s=z8(s),s!==null&&W8(s,e),s}static next(e,t){let r=e.matchRunePos(t);return r>=0?e.next[r]:e.op===F.ALT_MATCH?e.out:0}static execute(e,t,r,s,i){let o=e.onepass;if(!o)return null;let c=new Int32Array(i).fill(-1),u=!1,l=t.step(r),h=l>>3,d=l&7,m=vt.EOF(),C=-1,p=0;l!==vt.EOF()&&(m=t.step(r+d),m!==vt.EOF()&&(C=m>>3,p=m&7));let T=r===0?W.emptyOpContext(-1,h):t.context(r),N=o.start,H;for(;;){switch(H=o.inst[N],N=H.out,H.op){case F.MATCH:return s===U.ANCHOR_BOTH&&r!==t.endPos()?null:(u=!0,c.length>0&&(c[0]=0,c[1]=r),i===0?[]:W.toArray(c));case F.RUNE:if(!H.matchRune(h))return null;break;case F.RUNE1:if(h!==H.runes[0])return null;break;case F.RUNE_ANY:break;case F.RUNE_ANY_NOT_NL:if(h===10)return null;break;case F.ALT:case F.ALT_MATCH:N=bp.next(H,h);continue;case F.FAIL:return null;case F.NOP:continue;case F.EMPTY_WIDTH:if((H.arg&~T)!==0)return null;continue;case F.CAPTURE:H.arg<c.length&&(c[H.arg]=r);continue;default:throw new hu("bad inst")}if(d===0)break;T=W.emptyOpContext(h,C),r+=d,h=C,d=p,h!==-1&&(m=t.step(r+d),m!==vt.EOF()?(C=m>>3,p=m&7):(C=-1,p=0))}return u?i===0?[]:W.toArray(c):null}},v=class ce{static Op=_p(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=ce.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===G.CODES["-"]?"\\":""}static fromRegexp(e){let t=new ce(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=ce.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=ce.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case ce.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case ce.Op.EMPTY_MATCH:e+="(?:)";break;case ce.Op.STAR:case ce.Op.PLUS:case ce.Op.QUEST:case ce.Op.REPEAT:{let t=this.subs[0];switch(t.op>ce.Op.CAPTURE||t.op===ce.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case ce.Op.STAR:e+="*";break;case ce.Op.PLUS:e+="+";break;case ce.Op.QUEST:e+="?";break;case ce.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&U.NON_GREEDY)!==0&&(e+="?");break}case ce.Op.CONCAT:for(let t of this.subs)t.op===ce.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case ce.Op.ALTERNATE:{let t="";for(let r of this.subs)e+=t,t="|",e+=r.appendTo();break}case ce.Op.LITERAL:(this.flags&U.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=W.escapeRune(t);(this.flags&U.FOLD_CASE)!==0&&(e+=")");break;case ce.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case ce.Op.ANY_CHAR:e+="(?s:.)";break;case ce.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case ce.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case ce.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==ce.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case ce.Op.BEGIN_TEXT:e+="\\A";break;case ce.Op.END_TEXT:(this.flags&U.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case ce.Op.BEGIN_LINE:e+="^";break;case ce.Op.END_LINE:e+="$";break;case ce.Op.WORD_BOUNDARY:e+="\\b";break;case ce.Op.NO_WORD_BOUNDARY:e+="\\B";break;case ce.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===Z.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let r=this.runes[t]+1,s=this.runes[t+1]-1;e+=ce.quoteIfHyphen(r),e+=W.escapeRune(r),r!==s&&(e+="-",e+=ce.quoteIfHyphen(s),e+=W.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let r=this.runes[t],s=this.runes[t+1];e+=ce.quoteIfHyphen(r),e+=W.escapeRune(r),r!==s&&(e+="-",e+=ce.quoteIfHyphen(s),e+=W.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0;if(this.op===ce.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let t of this.subs){let r=t.maxCap();e<r&&(e=r)}return e}equals(e){if(!(e!==null&&e instanceof ce)||this.op!==e.op)return!1;switch(this.op){case ce.Op.END_TEXT:if((this.flags&U.WAS_DOLLAR)!==(e.flags&U.WAS_DOLLAR))return!1;break;case ce.Op.LITERAL:case ce.Op.CHAR_CLASS:if((this.flags&U.FOLD_CASE)!==(e.flags&U.FOLD_CASE))return!1;if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let t=0;t<this.runes.length;t++)if(this.runes[t]!==e.runes[t])return!1;break;case ce.Op.ALTERNATE:case ce.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let t=0;t<this.subs.length;++t)if(!this.subs[t].equals(e.subs[t]))return!1;break;case ce.Op.STAR:case ce.Op.PLUS:case ce.Op.QUEST:if((this.flags&U.NON_GREEDY)!==(e.flags&U.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case ce.Op.REPEAT:if((this.flags&U.NON_GREEDY)!==(e.flags&U.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case ce.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case ce.Op.PLB:case ce.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1}return!0}},wB=class{static walk(n,e){let t=[],r=n,s;for(;;){if(r.subs.length===0)s=e.leaf(r);else{let i=e.enter(r);if(i.result===void 0){t.push({re:r,state:i,i:0}),r=r.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){r=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},K5=class{constructor(n,e){let t=new Map,r=[0],s=[0],i=[0],o=[0];for(let p of n){let T=0;for(let N=0;N<p.length;N++){let H=T*e+p[N],M=t.get(H);M===void 0&&(M=r.length,t.set(H,M),r.push(T),s.push(p[N]),i.push(i[T]+1),o.push(0)),T=M}o[T]=1}let c=r.length,u=new Int32Array(c-1);for(let p=1;p<c;p++)u[p-1]=p;u.sort((p,T)=>r[p]-r[T]||s[p]-s[T]);let l=new Int32Array(c+1);for(let p=1;p<c;p++)l[r[p]+1]++;for(let p=0;p<c;p++)l[p+1]+=l[p];let h=new Int32Array(c-1);for(let p=0;p<u.length;p++)h[p]=s[u[p]];this.childStart=l,this.childUnit=h,this.childNode=u;let d=new Int32Array(c);for(let p=0;p<c;p++)d[p]=p;d.sort((p,T)=>i[p]-i[T]);let m=new Int32Array(c),C=Uint8Array.from(o);for(let p=1;p<c;p++){let T=d[p],N=r[T];if(N!==0){let H=m[N],M=this.next(H,s[T]);for(;M<0&&H!==0;)H=m[H],M=this.next(H,s[T]);m[T]=M>=0?M:0}C[T]|=C[m[T]]}this.fail=m,this.match=C}next(n,e){let t=this.childStart[n],r=this.childStart[n+1],s=this.childUnit;for(;t<r;){let i=t+r>>1,o=s[i];if(o===e)return this.childNode[i];o<e?t=i+1:r=i}return-1}advance(n,e){for(;;){let t=this.next(n,e);if(t>=0)return t;if(n===0)return 0;n=this.fail[n]}}searchUTF16(n,e,t){let r=0;for(let s=e;s<t;s++)if(r=this.advance(r,n.charCodeAt(s)),this.match[r]===1)return!0;return!1}searchUTF8(n,e,t){let r=0;for(let s=e;s<t;s++)if(r=this.advance(r,n[s]),this.match[r]===1)return!0;return!1}},ge=class hi{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===hi.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let r=new Array(t.str.length);for(let s=0;s<t.str.length;s++)r[s]=t.str.charCodeAt(s);return r});this.ac16=new K5(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new K5(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t){switch(this.type){case hi.Type.NONE:return!0;case hi.Type.EXACT:return e.hasString(this,t);case hi.Type.AND:for(let r=0;r<this.subs.length;r++)if(!this.subs[r].eval(e,t))return!1;return!0;case hi.Type.OR:if(this.allExact)return e.hasAnyString(this,t);for(let r=0;r<this.subs.length;r++)if(this.subs[r].eval(e,t))return!0;return!1;default:return!0}}},Q8=class Bi{static build(e){return e?wB.walk(e,Bi.WALKER):new ge(ge.Type.NONE)}static WALKER={leaf:e=>Bi.leaf(e),enter:e=>Bi.enter(e),child:(e,t,r)=>Bi.child(e,t,r),leave:(e,t)=>Bi.leave(e,t)};static leaf(e){if(e.op!==v.Op.LITERAL)return new ge(ge.Type.NONE);if(e.runes.length===0||(e.flags&U.FOLD_CASE)!==0)return new ge(ge.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(Z.isUnsearchable(e.runes[s]))return new ge(ge.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let r=new ge(ge.Type.EXACT);return r.str=t,r.bytes=W.stringToUtf8ByteArray(r.str),r}static enter(e){switch(e.op){case v.Op.CAPTURE:case v.Op.PLUS:return{sub:null};case v.Op.REPEAT:return e.min>=1?{sub:null}:{result:new ge(ge.Type.NONE)};case v.Op.CONCAT:return{pf:new ge(ge.Type.AND),subs:[]};case v.Op.ALTERNATE:return{pf:new ge(ge.Type.OR),subs:[]};default:return{result:new ge(ge.Type.NONE)}}}static child(e,t,r){if(t.subs===void 0){t.sub=r;return}if(t.pf.type===ge.Type.AND){if(r.type===ge.Type.NONE)return;if(r.type===ge.Type.AND){for(let s=0;s<r.subs.length;s++)t.subs.push(r.subs[s]);return}t.subs.push(r);return}if(r.type===ge.Type.NONE){t.result=new ge(ge.Type.NONE);return}if(r.type===ge.Type.OR){for(let s=0;s<r.subs.length;s++)t.subs.push(r.subs[s]);return}t.subs.push(r)}static leave(e,t){if(t.subs===void 0)return t.sub;let r=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===ge.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(r.type===ge.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>ge.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new ge(ge.Type.NONE):l.length===1?l[0]:(r.subs=l,r.cost=h,r)}if(i.length===0)return new ge(ge.Type.NONE);if(i.length===1)return i[0];r.subs=i;let o=!0,c=0,u=0;for(let l of i)l.type!==ge.Type.EXACT?o=!1:u+=l.bytes.length,c+=l.cost;return o?u>ge.MAX_AC_UNITS?new ge(ge.Type.NONE):(r.allExact=!0,r.cost=1,r):c>ge.MAX_SCANS?new ge(ge.Type.NONE):(r.cost=c,r)}},Qt=class{constructor(n=0,e=0){this.head=n,this.tail=e}},$8=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(n){return this.inst[n]}numInst(){return this.inst.length}addInst(n){this.inst.push(new F(n))}markLookbehindInsts(){let n=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||n[t]===1)continue;n[t]=1;let r=this.inst[t];switch(r.op){case F.ALT:case F.ALT_MATCH:e.push(r.out,r.arg);break;case F.MATCH:case F.FAIL:break;default:e.push(r.out)}}this.lbInst=n}skipNop(n){let e=this.inst[n];for(;e.op===F.NOP||e.op===F.CAPTURE;)e=this.inst[n],n=e.out;return e}prefix(){let n="",e=this.skipNop(this.start);if(!F.isRuneOp(e.op)||e.runes.length!==1)return[e.op===F.MATCH,n];for(;F.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&U.FOLD_CASE)===0&&!Z.isUnsearchable(e.runes[0]);)n+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===F.MATCH,n]}startCond(){let n=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case F.EMPTY_WIDTH:n|=t.arg;break;case F.FAIL:return-1;case F.CAPTURE:case F.NOP:break;default:break e}e=t.out}return n}patch(n,e){let t=n.head;for(;t!==0;){let r=this.inst[t>>1];(t&1)===0?(t=r.out,r.out=e):(t=r.arg,r.arg=e)}}append(n,e){if(n.head===0)return e;if(e.head===0)return n;let t=this.inst[n.tail>>1];return(n.tail&1)===0?t.out=e.head:t.arg=e.head,new Qt(n.head,e.tail)}toString(){let n="";for(let e=0;e<this.inst.length;e++){let t=n.length;n+=e,e===this.start&&(n+="*"),n+="        ".substring(n.length-t),n+=this.inst[e],n+=`
`}return n}},Y8=new Int32Array([0,G.CODES[`
`]-1,G.CODES[`
`]+1,Z.MAX_RUNE]),z5=new Int32Array([0,Z.MAX_RUNE]),cu=class{constructor(n=0,e=new Qt,t=!1){this.i=n,this.out=e,this.nullable=t}},vp=class EB{static compileRegexp(e){let t=new EB,r=t.compile(e);return t.prog.patch(r.out,t.newInst(F.MATCH).i),t.prog.start=r.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new EB;if(e.length===0)return t.prog.start=t.newInst(F.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let r=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let o=t.compile(e[i]),c=t.newInst(F.MATCH);t.prog.getInst(c.i).arg=i,t.prog.patch(o.out,c.i),r.push(o.i)}let s=r[0];for(let i=1;i<r.length;i++){let o=t.newInst(F.ALT),c=t.prog.getInst(o.i);c.out=s,c.arg=r[i],s=o.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new $8,this.newInst(F.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,r)=>this.child(e,t,r),leave:(e,t)=>this.leave(e,t)}}newInst(e){return this.prog.addInst(e),new cu(this.prog.numInst()-1,new Qt,!0)}nop(){let e=this.newInst(F.NOP);return e.out=new Qt(e.i<<1,e.i<<1),e}fail(){return new cu}cap(e){let t=this.newInst(F.CAPTURE);return t.out=new Qt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new cu(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let r=this.newInst(F.ALT),s=this.prog.getInst(r.i);return s.out=e.i,s.arg=t.i,r.out=this.prog.append(e.out,t.out),r.nullable=e.nullable||t.nullable,r}loop(e,t){let r=this.newInst(F.ALT),s=this.prog.getInst(r.i);return t?(s.arg=e.i,r.out=new Qt(r.i<<1,r.i<<1)):(s.out=e.i,r.out=new Qt(r.i<<1|1,r.i<<1|1)),this.prog.patch(e.out,r.i),r}quest(e,t){if(e.i===0)return this.nop();let r=this.newInst(F.ALT),s=this.prog.getInst(r.i);return t?(s.arg=e.i,r.out=new Qt(r.i<<1,r.i<<1)):(s.out=e.i,r.out=new Qt(r.i<<1|1,r.i<<1|1)),r.out=this.prog.append(r.out,e.out),r}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new cu(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(F.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new Qt(t.i<<1,t.i<<1),t}rune(e,t){let r=this.newInst(F.RUNE);r.nullable=!1;let s=this.prog.getInst(r.i);return s.runes=e,t&=U.FOLD_CASE,(e.length!==1||Z.simpleFold(e[0])===e[0])&&(t&=~U.FOLD_CASE),s.arg=t,r.out=new Qt(r.i<<1,r.i<<1),(t&U.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=F.RUNE1:e.length===2&&e[0]===0&&e[1]===Z.MAX_RUNE?s.op=F.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===G.CODES[`
`]-1&&e[2]===G.CODES[`
`]+1&&e[3]===Z.MAX_RUNE&&(s.op=F.RUNE_ANY_NOT_NL),r}lookBehind(e,t){let r=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(F.LB_WRITE);this.prog.getInst(s.i).arg=r;let i=this.rune(z5,0),o=this.star(i,!0),c=this.cat(o,e);this.prog.patch(c.out,s.i);let u=this.newInst(F.LB_CHECK);return this.prog.getInst(u.i).arg=r,this.prog.lbStarts.push(c.i),Math.abs(r)>this.prog.numLb&&(this.prog.numLb=Math.abs(r)),u.out=new Qt(u.i<<1,u.i<<1),u}compile(e){return wB.walk(e,this.walker)}leaf(e){switch(e.op){case v.Op.NO_MATCH:return this.fail();case v.Op.EMPTY_MATCH:return this.nop();case v.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let r of e.runes){let s=this.runeCache.get(r);s===void 0&&(s=new Int32Array([r]),this.runeCache.set(r,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case v.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case v.Op.ANY_CHAR_NOT_NL:return this.rune(Y8,0);case v.Op.ANY_CHAR:return this.rune(z5,0);case v.Op.BEGIN_LINE:return this.empty(W.EMPTY_BEGIN_LINE);case v.Op.END_LINE:return this.empty(W.EMPTY_END_LINE);case v.Op.BEGIN_TEXT:return this.empty(W.EMPTY_BEGIN_TEXT);case v.Op.END_TEXT:return this.empty(W.EMPTY_END_TEXT);case v.Op.WORD_BOUNDARY:return this.empty(W.EMPTY_WORD_BOUNDARY);case v.Op.NO_WORD_BOUNDARY:return this.empty(W.EMPTY_NO_WORD_BOUNDARY);case v.Op.CONCAT:case v.Op.ALTERNATE:return this.nop();default:throw new zo("regexp: unhandled case in compile")}}enter(e){switch(e.op){case v.Op.PLB:case v.Op.NLB:case v.Op.STAR:case v.Op.PLUS:case v.Op.QUEST:return{sub:null};case v.Op.CAPTURE:return{bra:this.cap(e.cap<<1),sub:null};case v.Op.CONCAT:case v.Op.ALTERNATE:return{f:null};default:throw new zo("regexp: unhandled case in compile")}}child(e,t,r){e.op===v.Op.CONCAT?t.f=t.f===null?r:this.cat(t.f,r):e.op===v.Op.ALTERNATE?t.f=t.f===null?r:this.alt(t.f,r):t.sub=r}leave(e,t){switch(e.op){case v.Op.PLB:case v.Op.NLB:return this.lookBehind(t.sub,e.lb);case v.Op.CAPTURE:{let r=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),r)}case v.Op.STAR:return this.star(t.sub,(e.flags&U.NON_GREEDY)!==0);case v.Op.PLUS:return this.plus(t.sub,(e.flags&U.NON_GREEDY)!==0);case v.Op.QUEST:return this.quest(t.sub,(e.flags&U.NON_GREEDY)!==0);case v.Op.CONCAT:case v.Op.ALTERNATE:return t.f;default:throw new zo("regexp: unhandled case in compile")}}},Ap=class wt{static simplify(e){return e===null?null:wB.walk(e,wt.WALKER)}static WALKER={leaf:e=>wt.leaf(e),enter:e=>wt.enter(e),child:(e,t,r,s)=>wt.child(e,t,r,s),leave:(e,t)=>wt.leave(e,t)};static leaf(e){if(e.op===v.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new v(v.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===Z.MAX_RUNE)return new v(v.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===G.CODES[`
`]-1&&e.runes[2]===G.CODES[`
`]+1&&e.runes[3]===Z.MAX_RUNE)return new v(v.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case v.Op.PLB:case v.Op.NLB:case v.Op.CAPTURE:case v.Op.STAR:case v.Op.PLUS:case v.Op.QUEST:return{sub:null};case v.Op.CONCAT:case v.Op.ALTERNATE:return{subs:[],changed:!1};case v.Op.REPEAT:return e.min===0&&e.max===0?{result:new v(v.Op.EMPTY_MATCH)}:{sub:null};default:return{result:e}}}static child(e,t,r,s){if(t.subs===void 0){t.sub=r;return}if(r!==e.subs[s]&&(t.changed=!0),e.op===v.Op.CONCAT){if(r.op===v.Op.NO_MATCH){t.result=new v(v.Op.NO_MATCH);return}if(r.op===v.Op.EMPTY_MATCH){t.changed=!0;return}if(r.op===v.Op.CONCAT){t.changed=!0;for(let i=0;i<r.subs.length;i++)t.subs.push(r.subs[i]);return}}else{if(r.op===v.Op.NO_MATCH){t.changed=!0;return}if(r.op===v.Op.ALTERNATE){t.changed=!0;for(let i=0;i<r.subs.length;i++)t.subs.push(r.subs[i]);return}}t.subs.push(r)}static leave(e,t){switch(e.op){case v.Op.PLB:case v.Op.NLB:case v.Op.CAPTURE:{let r=t.sub;if(r!==e.subs[0]){let s=v.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[r],s}return e}case v.Op.CONCAT:case v.Op.ALTERNATE:if(t.changed){let r=t.subs;if(r.length===0)return new v(e.op===v.Op.CONCAT?v.Op.EMPTY_MATCH:v.Op.NO_MATCH);if(r.length===1)return r[0];let s=v.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=r,s}return e;case v.Op.STAR:case v.Op.PLUS:case v.Op.QUEST:return wt.simplify1(e.op,e.flags,t.sub,e);case v.Op.REPEAT:return wt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return wt.simplify1(v.Op.STAR,e.flags,t,null);if(e.min===1)return wt.simplify1(v.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(wt.simplify1(v.Op.PLUS,e.flags,t,null)),wt.concat(s)}if(e.min===1&&e.max===1)return t;let r=null;if(e.min>0){r=[];for(let s=0;s<e.min;s++)r.push(t)}if(e.max>e.min){let s=wt.simplify1(v.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=wt.simplify1(v.Op.QUEST,e.flags,wt.concat([t,s]),null);if(r===null)return s;r.push(s)}return r!==null?wt.concat(r):new v(v.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===v.Op.NO_MATCH)return new v(v.Op.NO_MATCH);if(i.op!==v.Op.EMPTY_MATCH){if(i.op===v.Op.CONCAT){for(let o=0;o<i.subs.length;o++)t.push(i.subs[o]);continue}t.push(i)}}if(t.length===0)return new v(v.Op.EMPTY_MATCH);if(t.length===1)return t[0];let r=new v(v.Op.CONCAT);return r.subs=t,r}static simplify1(e,t,r,s){if(r.op===v.Op.EMPTY_MATCH)return r;if(r.op===v.Op.NO_MATCH)return e===v.Op.PLUS?r:new v(v.Op.EMPTY_MATCH);if(e===r.op&&(t&U.NON_GREEDY)===(r.flags&U.NON_GREEDY))return r;if(s!==null&&s.op===e&&(s.flags&U.NON_GREEDY)===(t&U.NON_GREEDY)&&r===s.subs[0])return s;let i=new v(e);return i.flags=t,i.subs=[r],i}},De=class{constructor(n,e){this.sign=n,this.cls=e}},W5=[48,57],Q5=[9,10,12,13,32,32],$5=[48,57,65,90,95,95,97,122],Y5=new Map([["\\d",new De(1,W5)],["\\D",new De(-1,W5)],["\\s",new De(1,Q5)],["\\S",new De(-1,Q5)],["\\w",new De(1,$5)],["\\W",new De(-1,$5)]]),Z5=[48,57,65,90,97,122],X5=[65,90,97,122],ep=[0,127],tp=[9,9,32,32],np=[0,31,127,127],rp=[48,57],sp=[33,126],ip=[97,122],op=[32,126],ap=[33,47,58,64,91,96,123,126],cp=[9,13,32,32],up=[65,90],lp=[48,57,65,90,95,95,97,122],hp=[48,57,65,70,97,102],Bp=new Map([["[:alnum:]",new De(1,Z5)],["[:^alnum:]",new De(-1,Z5)],["[:alpha:]",new De(1,X5)],["[:^alpha:]",new De(-1,X5)],["[:ascii:]",new De(1,ep)],["[:^ascii:]",new De(-1,ep)],["[:blank:]",new De(1,tp)],["[:^blank:]",new De(-1,tp)],["[:cntrl:]",new De(1,np)],["[:^cntrl:]",new De(-1,np)],["[:digit:]",new De(1,rp)],["[:^digit:]",new De(-1,rp)],["[:graph:]",new De(1,sp)],["[:^graph:]",new De(-1,sp)],["[:lower:]",new De(1,ip)],["[:^lower:]",new De(-1,ip)],["[:print:]",new De(1,op)],["[:^print:]",new De(-1,op)],["[:punct:]",new De(1,ap)],["[:^punct:]",new De(-1,ap)],["[:space:]",new De(1,cp)],["[:^space:]",new De(-1,cp)],["[:upper:]",new De(1,up)],["[:^upper:]",new De(-1,up)],["[:word:]",new De(1,lp)],["[:^word:]",new De(-1,lp)],["[:xdigit:]",new De(1,hp)],["[:^xdigit:]",new De(-1,hp)]]),us=class uu{static charClassToString(e,t){let r="[";for(let s=0;s<t;s+=2){s>0&&(r+=" ");let i=e[s],o=e[s+1];i===o?r+=`0x${i.toString(16)}`:r+=`0x${i.toString(16)}-0x${o.toString(16)}`}return r+="]",r}static sortRanges(e,t){let r=t>>1,s=new Array(r);for(let o=0;o<r;o++)s[o]=o;s.sort((o,c)=>e[2*o]-e[2*c]||e[2*c+1]-e[2*o+1]);let i=e.slice(0,t);for(let o=0;o<r;o++)e[2*o]=i[2*s[o]],e[2*o+1]=i[2*s[o]+1]}constructor(e=W.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;uu.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let r=this.r[t],s=this.r[t+1];if(r<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=r,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&U.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let r=2;r<=4;r+=2)if(this.len>=r){let s=this.r[this.len-r],i=this.r[this.len-r+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-r]=e),t>i&&(this.r[this.len-r+1]=t),this}}return this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=Z.MIN_FOLD&&t>=Z.MAX_FOLD)return this.appendRange(e,t);if(t<Z.MIN_FOLD||e>Z.MAX_FOLD)return this.appendRange(e,t);e<Z.MIN_FOLD&&(this.appendRange(e,Z.MIN_FOLD-1),e=Z.MIN_FOLD),t>Z.MAX_FOLD&&(this.appendRange(Z.MAX_FOLD+1,t),t=Z.MAX_FOLD);for(let r=e;r<=t;r++){this.appendRange(r,r);for(let s=Z.simpleFold(r);s!==r;s=Z.simpleFold(s))this.appendRange(s,s)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let r=0;r<e.length;r+=2){let s=e[r],i=e[r+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=Z.MAX_RUNE&&this.appendRange(t,Z.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let r=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(r,s);continue}for(let o=r;o<=s;o+=i)this.appendRange(o,o)}return this}appendNegatedTable(e){let t=0;for(let r=0;r<e.length;++r){let s=e.getLo(r),i=e.getHi(r),o=e.getStride(r);if(o===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let c=s;c<=i;c+=o)t<=c-1&&this.appendRange(t,c-1),t=c+1}return t<=Z.MAX_RUNE&&this.appendRange(t,Z.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let r=0;r<this.len;r+=2){let s=this.r[r],i=this.r[r+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=Z.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=Z.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let r=e.cls;return t&&(r=new uu().appendFoldedClass(r).cleanClass().toArray()),this.appendClassWithSign(r,e.sign)}toString(){return uu.charClassToString(this.r,this.len)}},Z8=class{constructor(n){this.str=n,this.position=0}pos(){return this.position}rewindTo(n){this.position=n}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(n){this.position+=n}skipString(n){this.position+=n.length}pop(){let n=this.str.codePointAt(this.position);return this.position+=W.charCount(n),n}lookingAt(n){return this.str.startsWith(n,this.position)}rest(){return this.str.substring(this.position)}from(n){return this.str.substring(n,this.position)}toString(){return this.rest()}},Ko=class re{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new E(new Uint32Array([0,Z.MAX_RUNE,1]));static ASCII_TABLE=new E(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new E(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:re.ANY_TABLE,fold:re.ANY_TABLE,sign:1}:e==="Ascii"?{tab:re.ASCII_TABLE,fold:re.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Ut.CATEGORIES.get("Cn"),fold:Ut.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Ut.CATEGORIES.get("LC"),fold:Ut.FOLD_CATEGORIES.get("LC"),sign:1}:Ut.CATEGORIES.has(e)?{tab:Ut.CATEGORIES.get(e),fold:Ut.FOLD_CATEGORIES.get(e),sign:1}:Ut.SCRIPTS.has(e)?{tab:Ut.SCRIPTS.get(e),fold:Ut.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<Z.MIN_FOLD||e>Z.MAX_FOLD)return e;let t=e,r=e;for(e=Z.simpleFold(e);e!==r;e=Z.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===v.Op.EMPTY_MATCH)return null;if(e.op===v.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===v.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let r=new v(v.Op.LITERAL);return r.flags=t,r.runes=W.stringToRunes(e),r}static parse(e,t){return new re(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let r=re.parseInt(e);if(r===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=r;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=re.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),r<0||r>1e3||s===-2||s>1e3||s>=0&&r>s)throw new Ae(re.ERR_INVALID_REPEAT_SIZE,e.from(t));return r<<16|s&Z.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let r=e.codePointAt(t);if(r!==G.CODES._&&!W.isalnum(r))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=G.CODES[0]&&e.peek()<=G.CODES[9];)e.skip(1);let r=e.from(t);return r.length===0||r.length>1&&r.codePointAt(0)===G.CODES[0]?-1:r.length>8?-2:parseInt(r,10)}static isCharClass(e){return e.op===v.Op.LITERAL&&e.runes.length===1||e.op===v.Op.CHAR_CLASS||e.op===v.Op.ANY_CHAR_NOT_NL||e.op===v.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case v.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case v.Op.CHAR_CLASS:for(let r=0;r<e.runes.length;r+=2)if(e.runes[r]<=t&&t<=e.runes[r+1])return!0;return!1;case v.Op.ANY_CHAR_NOT_NL:return t!==G.CODES[`
`];case v.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case v.Op.ANY_CHAR:break;case v.Op.ANY_CHAR_NOT_NL:re.matchRune(t,G.CODES[`
`])&&(e.op=v.Op.ANY_CHAR);break;case v.Op.CHAR_CLASS:{let r=new us(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===v.Op.LITERAL?r.appendLiteral(t.runes[0],t.flags):r.appendClass(t.runes),e.runes=r.toGrowableArray();break}case v.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=v.Op.CHAR_CLASS,e.runes=new us().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new Ae(re.ERR_TRAILING_BACKSLASH);let r=e.pop();e:switch(r){case G.CODES[1]:case G.CODES[2]:case G.CODES[3]:case G.CODES[4]:case G.CODES[5]:case G.CODES[6]:case G.CODES[7]:if(!e.more()||e.peek()<G.CODES[0]||e.peek()>G.CODES[7])break;case G.CODES[0]:{let s=r-G.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<G.CODES[0]||e.peek()>G.CODES[7]);i++)s=s*8+e.peek()-G.CODES[0],e.skip(1);return s}case G.CODES.x:{if(!e.more())break;if(r=e.pop(),r===G.CODES["{"]){let o=0,c=0;for(;;){if(!e.more())break e;if(r=e.pop(),r===G.CODES["}"])break;let u=W.unhex(r);if(u<0||(c=c*16+u,c>Z.MAX_RUNE))break e;o++}if(o===0)break e;return c}let s=W.unhex(r);if(!e.more())break;r=e.pop();let i=W.unhex(r);if(s<0||i<0)break;return s*16+i}case G.CODES.a:return G.CODES["\x07"];case G.CODES.f:return G.CODES["\f"];case G.CODES.n:return G.CODES[`
`];case G.CODES.r:return G.CODES["\r"];case G.CODES.t:return G.CODES["	"];case G.CODES.v:return G.CODES["\v"];default:if(r<=Z.MAX_ASCII&&!W.isalnum(r))return r}throw new Ae(re.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Ae(re.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?re.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;if(e.op===v.Op.CAPTURE)return!0;if(e.subs){for(let t of e.subs)if(re.hasCapture(t))return!0}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new v(e),this.numRegexp+=1),t}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>re.MAX_RUNES)throw new Ae(re.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===v.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(re.MAX_SIZE/this.repeats)?this.repeats=re.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(re.MAX_SIZE/this.repeats))return;this.size=new Map;for(let t of this.stack)this.checkSize(t)}if(this.calcSize(e,!0)>re.MAX_SIZE)throw new Ae(re.ERR_LARGE)}calcSize(e,t=!1){if(!t&&this.size!==null&&this.size.has(e))return this.size.get(e);let r=0;switch(e.op){case v.Op.LITERAL:r=e.runes.length;break;case v.Op.PLB:case v.Op.NLB:case v.Op.CAPTURE:case v.Op.STAR:r=2+this.calcSize(e.subs[0]);break;case v.Op.PLUS:case v.Op.QUEST:r=1+this.calcSize(e.subs[0]);break;case v.Op.CONCAT:for(let s of e.subs)r=r+this.calcSize(s);break;case v.Op.ALTERNATE:for(let s of e.subs)r=r+this.calcSize(s);e.subs.length>1&&(r=r+e.subs.length-1);break;case v.Op.REPEAT:{let s=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?r=2+s:r=1+e.min*s;break}r=e.max*s+(e.max-e.min);break}}return r=Math.max(1,r),this.size===null&&(this.size=new Map),this.size.set(e,r),r}checkHeight(e){if(!(this.numRegexp<re.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let t of this.stack)this.checkHeight(t)}if(this.calcHeight(e,!0)>re.MAX_HEIGHT)throw new Ae(re.ERR_NESTING_DEPTH)}}calcHeight(e,t=!1){if(!t&&this.height!==null&&this.height.has(e))return this.height.get(e);let r=1;for(let s of e.subs){let i=this.calcHeight(s);r<1+i&&(r=1+i)}return this.height===null&&(this.height=new Map),this.height.set(e,r),r}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!v.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){if(this.numRunes+=e.runes.length,e.op===v.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~U.FOLD_CASE))return null;e.op=v.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~U.FOLD_CASE}else if(e.op===v.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&Z.simpleFold(e.runes[0])===e.runes[2]&&Z.simpleFold(e.runes[2])===e.runes[0]||e.op===v.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&Z.simpleFold(e.runes[0])===e.runes[1]&&Z.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|U.FOLD_CASE))return null;e.op=v.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|U.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let r=this.stack.length;if(r<2)return!1;let s=this.stack[r-1],i=this.stack[r-2];if(s.op!==v.Op.LITERAL||i.op!==v.Op.LITERAL||(s.flags&U.FOLD_CASE)!==(i.flags&U.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let o=0;o<s.runes.length;o++)i.runes.push(s.runes[o]);return e>=0?(s.runes=[e],s.flags=t,!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let r=this.newRegexp(v.Op.LITERAL);return r.flags=t,(t&U.FOLD_CASE)!==0&&(e=re.minFoldRune(e)),r.runes=[e],r}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}repeat(e,t,r,s,i,o){let c=this.flags;if((c&U.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),c^=U.NON_GREEDY),o!==-1))throw new Ae(re.ERR_INVALID_REPEAT_OP,i.from(o));let u=this.stack.length;if(u===0)throw new Ae(re.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[u-1];if(v.isPseudoOp(l.op))throw new Ae(re.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=r,h.flags=c,h.subs=[l],this.stack[u-1]=h,this.checkLimits(h),e===v.Op.REPEAT&&(t>=2||r>=2)&&!this.repeatIsValid(h,1e3))throw new Ae(re.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){if(e.op===v.Op.REPEAT){let r=e.max;if(r===0)return!0;if(r<0&&(r=e.min),r>t)return!1;r>0&&(t=Math.trunc(t/r))}for(let r of e.subs)if(!this.repeatIsValid(r,t))return!1;return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(v.Op.EMPTY_MATCH)):this.push(this.collapse(e,v.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(v.Op.NO_MATCH)):this.push(this.collapse(e,v.Op.ALTERNATE))}cleanAlt(e){e.op===v.Op.CHAR_CLASS&&(e.runes=new us(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===Z.MAX_RUNE?(e.runes=new Int32Array(0),e.op=v.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===G.CODES[`
`]-1&&e.runes[2]===G.CODES[`
`]+1&&e.runes[3]===Z.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=v.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let r=0;for(let c of e)r+=c.op===t?c.subs.length:1;let s=new Array(r).fill(null),i=0;for(let c of e)if(c.op===t){for(let u=0;u<c.subs.length;u++)s[i++]=c.subs[u];this.reuse(c)}else s[i++]=c;let o=this.newRegexp(t);if(o.subs=s,t===v.Op.ALTERNATE&&(o.subs=this.factor(o.subs),o.subs.length===1)){let c=o;o=o.subs[0],this.reuse(c)}return o}factor(e){if(e.length<2)return e;let t=0,r=e.length,s=0,i=null,o=0,c=0,u=0;for(let h=0;h<=r;h++){let d=null,m=0,C=0;if(h<r){let p=e[t+h];if(p.op===v.Op.CONCAT&&p.subs.length>0&&(p=p.subs[0]),p.op===v.Op.LITERAL&&(d=p.runes,m=p.runes.length,C=p.flags&U.FOLD_CASE),C===c){let T=0;for(;T<o&&T<m&&i[T]===d[T];)T++;if(T>0){o=T;continue}}}if(h!==u)if(h===u+1)e[s++]=e[t+u];else{let p=this.newRegexp(v.Op.LITERAL);p.flags=c,p.runes=i.slice(0,o);for(let H=u;H<h;H++)e[t+H]=this.removeLeadingString(e[t+H],o),this.checkLimits(e[t+H]);let T=this.collapse(e.slice(t+u,t+h),v.Op.ALTERNATE),N=this.newRegexp(v.Op.CONCAT);N.subs=[p,T],e[s++]=N}u=h,i=d,o=m,c=C}r=s,t=0,u=0,s=0;let l=null;for(let h=0;h<=r;h++){let d=null;if(!(h<r&&(d=re.leadingRegexp(e[t+h]),l!==null&&l.equals(d)&&(re.isCharClass(l)||l.op===v.Op.REPEAT&&l.min===l.max&&re.isCharClass(l.subs[0]))))){if(h!==u)if(h===u+1)e[s++]=e[t+u];else{let m=l;for(let T=u;T<h;T++){let N=T!==u;e[t+T]=this.removeLeadingRegexp(e[t+T],N),this.checkLimits(e[t+T])}let C=this.collapse(e.slice(t+u,t+h),v.Op.ALTERNATE),p=this.newRegexp(v.Op.CONCAT);p.subs=[m,C],e[s++]=p}u=h,l=d}}r=s,t=0,u=0,s=0;for(let h=0;h<=r;h++)if(!(h<r&&re.isCharClass(e[t+h]))){if(h!==u)if(h===u+1)e[s++]=e[t+u];else{let d=u;for(let C=u+1;C<h;C++){let p=e[t+d],T=e[t+C];(p.op<T.op||p.op===T.op&&(p.runes!==null?p.runes.length:0)<(T.runes!==null?T.runes.length:0))&&(d=C)}let m=e[t+u];e[t+u]=e[t+d],e[t+d]=m;for(let C=u+1;C<h;C++)re.mergeCharClass(e[t+u],e[t+C]),this.reuse(e[t+C]);this.cleanAlt(e[t+u]),e[s++]=e[t+u]}h<r&&(e[s++]=e[t+h]),u=h+1}r=s,t=0,u=0,s=0;for(let h=0;h<r;++h)h+1<r&&e[t+h].op===v.Op.EMPTY_MATCH&&e[t+h+1].op===v.Op.EMPTY_MATCH||(e[s++]=e[t+h]);return r=s,t=0,e.slice(t,r)}removeLeadingString(e,t){if(e.op===v.Op.CONCAT&&e.subs.length>0){let r=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=r,r.op===v.Op.EMPTY_MATCH)switch(this.reuse(r),e.subs.length){case 0:case 1:e.op=v.Op.EMPTY_MATCH,e.subs=v.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===v.Op.LITERAL&&(e.runes=e.runes.slice(t,e.runes.length),e.runes.length===0&&(e.op=v.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===v.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=v.Op.EMPTY_MATCH,e.subs=v.emptySubs();break;case 1:{let r=e;e=e.subs[0],this.reuse(r);break}}return e}return t&&this.reuse(e),this.newRegexp(v.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&U.LITERAL)!==0)return re.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,r=-1,s=new Z8(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case G.CODES["("]:if((this.flags&U.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&U.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.op(v.Op.LEFT_PAREN).cap=++this.numCap,s.skip(1);break;case G.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case G.CODES[")"]:this.parseRightParen(),s.skip(1);break;case G.CODES["^"]:(this.flags&U.ONE_LINE)!==0?this.op(v.Op.BEGIN_TEXT):this.op(v.Op.BEGIN_LINE),s.skip(1);break;case G.CODES.$:(this.flags&U.ONE_LINE)!==0?this.op(v.Op.END_TEXT).flags|=U.WAS_DOLLAR:this.op(v.Op.END_LINE),s.skip(1);break;case G.CODES["."]:(this.flags&U.DOT_NL)!==0?this.op(v.Op.ANY_CHAR):this.op(v.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case G.CODES["["]:this.parseClass(s);break;case G.CODES["*"]:case G.CODES["+"]:case G.CODES["?"]:{i=s.pos();let o=null;switch(s.pop()){case G.CODES["*"]:o=v.Op.STAR;break;case G.CODES["+"]:o=v.Op.PLUS;break;case G.CODES["?"]:o=v.Op.QUEST}this.repeat(o,t,r,i,s,e);break}case G.CODES["{"]:{let o=s.pos(),c=re.parseRepeat(s);if(c<0){s.rewindTo(o),this.literal(s.pop());break}i=o,t=c>>16,r=(c&Z.MAX_BMP)<<16>>16,this.repeat(v.Op.REPEAT,t,r,i,s,e);break}case G.CODES["\\"]:{let o=s.pos();if(s.skip(1),(this.flags&U.PERL_X)!==0&&s.more())switch(s.pop()){case G.CODES.A:this.op(v.Op.BEGIN_TEXT);break e;case G.CODES.b:this.op(v.Op.WORD_BOUNDARY);break e;case G.CODES.B:this.op(v.Op.NO_WORD_BOUNDARY);break e;case G.CODES.C:throw new Ae(re.ERR_INVALID_ESCAPE,"\\C");case G.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let m=l.codePointAt(d);this.literal(m),d+=W.charCount(m)}break e}case G.CODES.z:this.op(v.Op.END_TEXT);break e;default:s.rewindTo(o)}else s.rewindTo(o);let c=this.newRegexp(v.Op.CHAR_CLASS);if(c.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new us;if(this.parseUnicodeClass(s,l)){c.runes=l.toArray(),this.push(c);break e}}let u=new us;if(this.parsePerlClassEscape(s,u)){c.runes=u.toArray(),this.push(c);break e}s.rewindTo(o),this.reuse(c),this.literal(re.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Ae(re.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),r=e.rest();if(r.startsWith("(?P<")||r.startsWith("(?<")){let c=r.charAt(2)==="P"?4:3,u=r.indexOf(">");if(u<0)throw new Ae(re.ERR_INVALID_NAMED_CAPTURE,r);let l=r.substring(c,u);if(e.skipString(l),e.skip(c+1),!re.isValidCaptureName(l))throw new Ae(re.ERR_INVALID_NAMED_CAPTURE,r.substring(0,u+1));let h=this.op(v.Op.LEFT_PAREN);if(h.cap=++this.numCap,this.namedGroups[l])throw new Ae(re.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,o=!1;e:for(;e.more();){let c=e.pop();switch(c){case G.CODES.i:s|=U.FOLD_CASE,o=!0;break;case G.CODES.m:s&=~U.ONE_LINE,o=!0;break;case G.CODES.s:s|=U.DOT_NL,o=!0;break;case G.CODES.U:s|=U.NON_GREEDY,o=!0;break;case G.CODES["-"]:if(i<0)break e;i=-1,s=~s,o=!1;break;case G.CODES[":"]:case G.CODES[")"]:if(i<0){if(!o)break e;s=~s}c===G.CODES[":"]&&this.op(v.Op.LEFT_PAREN),this.flags=s;return;default:break e}}throw new Ae(re.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.newRegexp(v.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){let e=this.newRegexp(v.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(v.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===v.Op.VERTICAL_BAR&&re.isCharClass(this.stack[e-1])&&re.isCharClass(this.stack[e-3])){let t=this.stack[e-1],r=this.stack[e-3];if(t.op>r.op){let s=r;r=t,t=s,this.stack[e-3]=r}return re.mergeCharClass(r,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],r=this.stack[e-2];if(r.op===v.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=r,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Ae(re.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==v.Op.LEFT_PAREN)throw new Ae(re.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=t.flags,t.lb!==0){if(re.hasCapture(e))throw new Ae(re.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=v.Op.PLB:t.op=v.Op.NLB,t.subs=[e],this.push(t);return}t.cap===0?this.push(e):(t.op=v.Op.CAPTURE,t.subs=[e],this.push(t))}parsePerlClassEscape(e,t){let r=e.pos();if((this.flags&U.PERL_X)===0||!e.more()||e.pop()!==G.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(r),i=Y5.has(s)?Y5.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&U.FOLD_CASE)!==0),!0)}parseNamedClass(e,t){let r=e.rest(),s=r.indexOf(":]");if(s<0)return!1;let i=r.substring(0,s+2);e.skipString(i);let o=Bp.has(i)?Bp.get(i):null;if(o===null)throw new Ae(re.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(o,(this.flags&U.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let r=e.pos();if((this.flags&U.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===G.CODES.P&&(s=-1),!e.more())throw e.rewindTo(r),new Ae(re.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let o;if(i!==G.CODES["{"])o=W.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(r),new Ae(re.ERR_INVALID_CHAR_RANGE,e.rest());o=h.substring(0,d),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===G.CODES["^"]&&(s=0-s,o=o.substring(1));let c=re.unicodeTable(o);if(c===null)throw new Ae(re.ERR_INVALID_CHAR_RANGE,e.from(r));c.sign<0&&(s=0-s);let u=c.tab,l=c.fold;if((this.flags&U.FOLD_CASE)===0||l===null)t.appendTableWithSign(u,s);else{let h=new us().appendTable(u).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let r=this.newRegexp(v.Op.CHAR_CLASS);r.flags=this.flags;let s=new us,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&U.CLASS_NL)===0&&s.appendRange(G.CODES[`
`],G.CODES[`
`]));let o=!0;for(;!e.more()||e.peek()!==G.CODES["]"]||o;){if(e.more()&&e.lookingAt("-")&&(this.flags&U.PERL_X)===0&&!o){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new Ae(re.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;let c=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(c)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(c);let u=re.parseClassChar(e,t),l=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=re.parseClassChar(e,t),l<u)throw new Ae(re.ERR_INVALID_CHAR_RANGE,e.from(c))}(this.flags&U.FOLD_CASE)===0?s.appendRange(u,l):s.appendFoldedRange(u,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),r.runes=s.toArray(),this.push(r)}},X8=class hs{static initTest(e){let t=hs.compile(e),r=new hs(t.expr,t.prog,t.numSubexp,t.longest);return r.cond=t.cond,r.prefix=t.prefix,r.prefixUTF8=t.prefixUTF8,r.prefixComplete=t.prefixComplete,r.prefixRune=t.prefixRune,r.prefilter=t.prefilter,r.namedGroups=t.namedGroups,r}static compile(e){return hs.compileImpl(e,U.PERL,!1)}static compilePOSIX(e){return hs.compileImpl(e,U.POSIX,!0)}static compileImpl(e,t,r){let s=Ko.parse(e,t),i=s.maxCap(),o=s.namedGroups;s=Ap.simplify(s);let c=Q8.build(s),u=vp.compileRegexp(s),l=new hs(e,u,i,r);l.prefilter=c.type===ge.Type.NONE?null:c;let[h,d]=u.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=W.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=o,l}static match(e,t){return hs.compile(e).match(t)}constructor(e,t,r=0,s=0){this.expr=e,this.prog=t,this.numSubexp=r,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=J5.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new yB(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,r,s){if((r===U.ANCHOR_START||r===U.ANCHOR_BOTH)&&t!==0)return null;let i=-1,o=-1,c=e.prefixLength(this);if(r===U.UNANCHORED){let u=e.index(this,t);if(u<0)return null;i=t+u,o=i+c}else if(r===U.ANCHOR_BOTH){if(e.endPos()!==c||e.index(this,0)!==0)return null;i=0,o=c}else if(r===U.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,o=c}if(i<0)return null;if(s>0){let u=new Int32Array(s).fill(-1);return u[0]=i,u[1]=o,Array.from(u)}return[]}createLookbehindState(){return this.prog.numLb>0?new M8(this.prog):null}executeEngine(e,t,r,s,i=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,r,s);if(this.prefilter!==null&&r===U.UNANCHORED&&!this.prefilter.eval(e,t))return null;if(this.onepass!==null)return J5.execute(this,e,t,r,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=au.maxBitStateLen(this.prog)?au.execute(this,e,t,r,s):this.doExecuteNFA(e,t,r,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,r);if(o!==null)return o?[]:null;if(e.endPos()<=au.maxBitStateLen(this.prog))return au.execute(this,e,t,r,s)}return this.doExecuteNFA(e,t,r,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,r,s,i=null){let o=this.get();o||(o=Dp.fromRE2(this)),o.init(s);let c=o.match(e,t,r,i)?o.submatches():null;return this.put(o),c}match(e){return this.executeEngine(Pe.fromUTF16(e),0,U.UNANCHORED,0)!==null}matchWithGroup(e,t,r,s,i,o=null){return e instanceof fs||(W.isByteArray(e)?e=ds.utf8(e):e=ds.utf16(e)),this.matchMachineInput(e,t,r,s,i,o)}matchMachineInput(e,t,r,s,i,o=null){if(t>r)return[!1,null];let c=e.isUTF16Encoding()?Pe.fromUTF16(e.asCharSequence(),0,r):Pe.fromUTF8(e.asBytes(),0,r),u=this.executeEngine(c,t,s,2*i,o);return u===null?[!1,null]:[!0,u]}matchUTF8(e){return this.executeEngine(Pe.fromUTF8(e),0,U.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,r){let s=0,i=0,o="",c=Pe.fromUTF16(e),u=this.createLookbehindState(),l=0;for(;i<=e.length;){let h=this.executeEngine(c,i,U.UNANCHORED,2,u);if(h===null||h.length===0)break;o+=e.substring(s,h[0]),(h[1]>s||h[0]===0)&&(o+=t(e.substring(h[0],h[1])),l++),s=h[1];let d=c.step(i)&7;if(i+d>h[1]?i+=d:i+1>h[1]?i++:i=h[1],l>=r)break}return o+=e.substring(s),o}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let r=new Array(t).fill(-1);for(let s=0;s<e.length;s++)r[s]=e[s];e=r}return e}allMatches(e,t,r=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let o=0,c=0,u=-1,l=this.createLookbehindState();for(;c<t&&o<=i;){let h=this.executeEngine(e,o,U.UNANCHORED,this.prog.numCap,l);if(h===null||h.length===0)break;let d=!0;if(h[1]===o){h[0]===u&&(d=!1);let m=e.step(o);m<0?o=i+1:o+=m&7}else o=h[1];u=h[1],d&&(s.push(r(this.pad(h))),c++)}return s}findUTF8(e){let t=this.executeEngine(Pe.fromUTF8(e),0,U.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Pe.fromUTF8(e),0,U.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Pe.fromUTF16(e),0,U.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Pe.fromUTF16(e),0,U.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Pe.fromUTF8(e),0,U.UNANCHORED,this.prog.numCap);if(t===null)return null;let r=new Array(1+this.numSubexp).fill(null);for(let s=0;s<r.length;s++)2*s<t.length&&t[2*s]>=0&&(r[s]=e.slice(t[2*s],t[2*s+1]));return r}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Pe.fromUTF8(e),0,U.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Pe.fromUTF16(e),0,U.UNANCHORED,this.prog.numCap);if(t===null)return null;let r=new Array(1+this.numSubexp).fill(null);for(let s=0;s<r.length;s++)2*s<t.length&&t[2*s]>=0&&(r[s]=e.substring(t[2*s],t[2*s+1]));return r}findSubmatchIndex(e){return this.pad(this.executeEngine(Pe.fromUTF16(e),0,U.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let r=this.allMatches(Pe.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return r.length===0?null:r}findAllUTF8Index(e,t){let r=this.allMatches(Pe.fromUTF8(e),t,s=>s.slice(0,2));return r.length===0?null:r}findAll(e,t){let r=this.allMatches(Pe.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return r.length===0?null:r}findAllIndex(e,t){let r=this.allMatches(Pe.fromUTF16(e),t,s=>s.slice(0,2));return r.length===0?null:r}findAllUTF8Submatch(e,t){let r=this.allMatches(Pe.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.slice(s[2*o],s[2*o+1]));return i});return r.length===0?null:r}findAllUTF8SubmatchIndex(e,t){let r=this.allMatches(Pe.fromUTF8(e),t);return r.length===0?null:r}findAllSubmatch(e,t){let r=this.allMatches(Pe.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.substring(s[2*o],s[2*o+1]));return i});return r.length===0?null:r}findAllSubmatchIndex(e,t){let r=this.allMatches(Pe.fromUTF16(e),t);return r.length===0?null:r}},Py=class Bs{static UNANCHORED=U.UNANCHORED;static ANCHOR_START=U.ANCHOR_START;static ANCHOR_BOTH=U.ANCHOR_BOTH;constructor(e=Bs.UNANCHORED,t=0,r=8388608){if(![Bs.UNANCHORED,Bs.ANCHOR_START,Bs.ANCHOR_BOTH].includes(e))throw new Cp("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");W.checkFlags(t),this.anchor=e,this.jsFlags=t,this.maxMem=r;let s=U.PERL;(t&ft.DISABLE_UNICODE_GROUPS)!==0&&(s&=~U.UNICODE_GROUPS),(t&ft.LOOKBEHINDS)!==0&&(s|=U.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new zo("Cannot add patterns after compile");W.checkPattern(e);let t=e;(this.jsFlags&ft.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&ft.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&ft.MULTILINE)!==0&&(t=`(?m)${t}`);let r=Ko.parse(t,this.re2Flags);return this.regexps.push(Ap.simplify(r)),this.regexps.length-1}compile(){if(this.prog)return;let e=vp.compileSet(this.regexps);if(e.numInst()>Ko.MAX_SIZE)throw new zo(`${Ko.ERR_LARGE}: the set compiles to ${e.numInst()} instructions, more than ${Ko.MAX_SIZE}`);this.prog=e,this.dfa=new yB(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1}}match(e){this.prog||this.compile();let t=W.isByteArray(e)?Pe.fromUTF8(e):Pe.fromUTF16(e),r=U.UNANCHORED;this.anchor===Bs.ANCHOR_START?r=U.ANCHOR_START:this.anchor===Bs.ANCHOR_BOTH&&(r=U.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,r);if(s!==null)return s;let i=Dp.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,r)}},Sp=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],e7=n=>{let e=[],t=0;for(let[r,s]of n)r>t&&e.push([t,r-1]),t=s+1;return t<=Z.MAX_RUNE&&e.push([t,Z.MAX_RUNE]),e},lu=n=>`\\x{${n.toString(16).toUpperCase()}}`,Rp=n=>n.map(([e,t])=>e===t?lu(e):`${lu(e)}-${lu(t)}`).join(""),dp=Rp(Sp),t7=Rp(e7(Sp)),n7="[^\\n\\r\\x{2028}\\x{2029}]",r7="unsupported named backreference",fp="unsupported class set syntax of the v flag",s7=class $n{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let r=t+2;r<t+6;r++)if(!$n.isHexadecimal(e[r]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,r){let s=r,i=!0;for(let o=t;o<e.length;o++){let c=e[o];if(c===":")return s;if(c==="-"&&i)i=!1;else if(c==="s")s=i;else if(c!=="i"&&c!=="m")break}return r}static translate(e){let t="",r=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),r=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),typeof e!="string")return e;let o="",c=!1,u=e.length;u===0&&(o="(?:)",c=!0);let l=!1,h=0,d=[],m=!1,C=null,p=0;for(;p<u;){let N=e[p];if(N==="\\"){if(p+1<u)switch(N=e[p+1],N){case"\\":o+="\\\\",p+=2;continue;case"c":if(p+2<u){let q=e[p+2].charCodeAt(0);if(q>=65&&q<=90||q>=97&&q<=122){let K=q%32;o+="\\x",o+=(K>>4).toString(16).toUpperCase(),o+=(K&15).toString(16).toUpperCase(),p+=3,c=!0;continue}}o+="c",p+=2,c=!0;continue;case"u":if(p+2<u)if(e[p+2]==="{"){let q=p+3,K=!1,oe=!1;for(;q<u;){let Y=e[q];if(Y==="}"){oe=!0;break}if(!$n.isHexadecimal(Y))break;K=!0,q++}if(oe&&K){o+="\\x",p+=2,c=!0;continue}}else{let q=$n.unicodeEscapeAt(e,p);if(q>=0){let K=q>=55296&&q<=56319?$n.unicodeEscapeAt(e,p+6):-1;K>=56320&&K<=57343?(o+=lu((q-55296<<10)+(K-56320)+65536),p+=12):(o+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),c=!0;continue}}o+="u",p+=2,c=!0;continue;case"x":{let q=!1;if(p+2<u&&e[p+2]==="{"){let K=p+3,oe=!1,Y=!1;for(;K<u;){let b=e[K];if(b==="}"){Y=!0;break}if(!$n.isHexadecimal(b))break;oe=!0,K++}Y&&oe&&(q=!0)}else p+3<u&&$n.isHexadecimal(e[p+2])&&$n.isHexadecimal(e[p+3])&&(q=!0);q?(o+="\\x",p+=2):(o+="x",p+=2,c=!0);continue}case"s":case"S":{l?(o+=N==="s"?dp:t7,p+=2,e[p]==="-"&&!i&&(o+="\\-",p+=1)):(o+=(N==="s"?"[":"[^")+dp+"]",p+=2),c=!0;continue}case"k":if(!l&&C===null){let q=e[p+2]==="<"?e.indexOf(">",p+3):-1;C=q<0?"\\k":e.substring(p,q+1)}o+="k",p+=2,c=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":o+="\\"+N,p+=2;continue;default:{if(N==="q"&&l&&i)throw new Ae(fp,e.substring(h));let q=e.codePointAt(p+1);if(q>=48&&q<=57||q>=65&&q<=90||q>=97&&q<=122){let K=W.charCount(q);o+=e.substring(p+1,p+1+K),p+=K+1,c=!0}else{o+="\\";let K=W.charCount(q);o+=e.substring(p+1,p+1+K),p+=K+1}continue}}}else if(N==="/"){o+="\\/",p+=1,c=!0;continue}else if(N==="."&&!l&&r&&!s){o+=n7,p+=1,c=!0;continue}else{if(l&&i&&(N==="["||(N==="-"||N==="&")&&e[p+1]===N))throw new Ae(fp,e.substring(h));if(l&&N==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){o+="\\-",p+=1,c=!0;continue}else if(N==="["){if(!l&&e[p+1]==="]"){o+="[^\\x00-\\x{10FFFF}]",p+=2,c=!0;continue}if(!l&&e[p+1]==="^"&&e[p+2]==="]"){o+="[\\x00-\\x{10FFFF}]",p+=3,c=!0;continue}l||(h=p),l=!0}else if(N==="]")l=!1;else if(!l&&N==="("){if(d.push(s),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<u&&!"=!>)".includes(e[p+3])){m=!0,o+="(?P<",p+=3,c=!0;continue}s=$n.dotAllInGroup(e,p+2,s)}}else!l&&N===")"&&d.length>0&&(s=d.pop())}let H=e.codePointAt(p),M=W.charCount(H);o+=e.substring(p,p+M),p+=M}if(m&&C!==null)throw new Ae(r7,C);let T=c?o:e;return t.length>0?`(?${t})${T}`:T}},pp=(n,e)=>{let t=n.matchArray();return t.index=n.start(0),t.input=e,t.groups=n.namedGroupsObject(),t},Bu=class In{static CASE_INSENSITIVE=ft.CASE_INSENSITIVE;static DOTALL=ft.DOTALL;static MULTILINE=ft.MULTILINE;static DISABLE_UNICODE_GROUPS=ft.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=ft.LONGEST_MATCH;static LOOKBEHINDS=ft.LOOKBEHINDS;static quote(e){return W.quoteMeta(e)}static quoteReplacement(e,t=!1){return U5.quoteReplacement(e,t)}static translateRegExp(e){return s7.translate(e)}static compile(e,t=0){W.checkPattern(e),W.checkFlags(t);let r=e;(t&In.CASE_INSENSITIVE)!==0&&(r=`(?i)${r}`),(t&In.DOTALL)!==0&&(r=`(?s)${r}`),(t&In.MULTILINE)!==0&&(r=`(?m)${r}`);let s=U.PERL;(t&In.DISABLE_UNICODE_GROUPS)!==0&&(s&=~U.UNICODE_GROUPS),(t&In.LOOKBEHINDS)!==0&&(s|=U.LOOKBEHIND);let i=new In(e,t);return i.re2Input=X8.compileImpl(r,s,(t&In.LONGEST_MATCH)!==0),i}static matches(e,t){return In.compile(e).testExact(t)}static initTest(e,t,r){if(e==null)throw new Error("pattern is null");if(r==null)throw new Error("re2 is null");let s=new In(e,t);return s.re2Input=r,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return W.isByteArray(e)&&(e=ds.utf8(e)),new U5(this,e)}test(e){return W.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=W.isByteArray(e)?Pe.fromUTF8(e):Pe.fromUTF16(e);return this.re2Input.executeEngine(t,0,U.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?pp(t,e):null}split(e,t=0){let r=this.matcher(e),s=[],i=0,o=0;for(;r.find();){if(o===0&&r.end()===0){o=r.end();continue}if(t>0&&s.length===t-1)break;if(o===r.start()){if(t===0){i+=1,o=r.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(r.substring(o,r.start())),o=r.end()}if(t===0&&o!==r.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(r.substring(o,r.inputLength()))}return(t!==0||s.length===0&&!(o===r.inputLength()&&o>0))&&s.push(r.substring(o,r.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield pp(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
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
 */var Yi="13.5.0";function m3(n){Yi=n}/**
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
 */var _s=new wr("@firebase/firestore");function di(){return _s.logLevel}function ee(n,...e){if(_s.logLevel<=Ee.DEBUG){let t=e.map(If);_s.debug(`Firestore (${Yi}): ${n}`,...t)}}function rr(n,...e){if(_s.logLevel<=Ee.ERROR){let t=e.map(If);_s.error(`Firestore (${Yi}): ${n}`,...t)}}function en(n,...e){if(_s.logLevel<=Ee.WARN){let t=e.map(If);_s.warn(`Firestore (${Yi}): ${n}`,...t)}}function If(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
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
 */function se(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,g3(n,r,t)}function g3(n,e,t){let r=`FIRESTORE (${Yi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw rr(r),new Error(r)}function te(n,e,t,r){let s="Unexpected state";typeof t=="string"?s=t:r=t,n||g3(e,s,r)}function fe(n,e){return n}/**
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
 */function i7(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */var Di=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let s=i7(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%62))}return r}};function Ce(n,e){return n<e?-1:n>e?1:0}function oa(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let s=n.charAt(r),i=e.charAt(r);if(s!==i)return DB(s)===DB(i)?Ce(s,i):DB(s)?1:-1}return Ce(n.length,e.length)}var o7=55296,a7=57343;function DB(n){let e=n.charCodeAt(0);return e>=o7&&e<=a7}function Ii(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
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
 */var Le=class n{constructor(e,t){this.comparator=e,this.root=t||Sn.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Sn.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Sn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ci(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ci(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ci(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ci(this.root,e,this.comparator,!0)}},Ci=class{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Sn=class n{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??n.RED,this.left=s??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new n(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this,i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return n.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw se(43730,{key:this.key,value:this.value});if(this.right.isRed())throw se(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw se(27949);return e+(this.isRed()?0:1)}};Sn.EMPTY=null,Sn.RED=!0,Sn.BLACK=!1;Sn.EMPTY=new class{constructor(){this.size=0}get key(){throw se(57766)}get value(){throw se(16141)}get color(){throw se(16727)}get left(){throw se(29726)}get right(){throw se(36894)}copy(e,t,r,s,i){return this}insert(e,t,r){return new Sn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var et=class n{constructor(e){this.comparator=e,this.data=new Le(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new wu(this.data.getIterator())}getIteratorFrom(e){return new wu(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},wu=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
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
 */var L={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},J=class extends _t{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var Tn="__name__",Du=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&se(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&se(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let s=0;s<r;s++){let i=n.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return Ce(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),s=n.isNumericId(t);return r&&!s?-1:!r&&s?1:r&&s?n.extractNumericId(e).compare(n.extractNumericId(t)):oa(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Wn.fromString(e.substring(4,e.length-2))}},be=class n extends Du{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new J(L.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new n(t)}static emptyPath(){return new n([])}},c7=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ft=class fi extends Du{construct(e,t,r){return new fi(e,t,r)}static isValidIdentifier(e){return c7.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),fi.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Tn}static keyField(){return new fi([Tn])}static fromServerFormat(e){let t=[],r="",s=0,i=()=>{if(r.length===0)throw new J(L.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;s<e.length;){let c=e[s];if(c==="\\"){if(s+1===e.length)throw new J(L.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new J(L.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new J(L.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new fi(t)}static emptyPath(){return new fi([])}};/**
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
 */var Zt=class n{constructor(e){this.fields=e,e.sort(Ft.comparator)}static empty(){return new n([])}unionWith(e){let t=new et(Ft.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ii(this.fields,e.fields,(t,r)=>t.isEqual(r))}};/**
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
 */function ys(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Gr(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function C3(n,e){let t=[];for(let r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function E3(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */var ie=class n{constructor(e){this.path=e}static fromPath(e){return new n(be.fromString(e))}static fromName(e){return new n(be.fromString(e).popFirst(5))}static empty(){return new n(be.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&be.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return be.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new be(e.slice()))}};/**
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
 */function _3(n,e,t){if(!t)throw new J(L.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function y3(n,e,t,r){if(e===!0&&r===!0)throw new J(L.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Np(n){if(!ie.isDocumentKey(n))throw new J(L.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Pp(n){if(ie.isDocumentKey(n))throw new J(L.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function ka(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function La(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":se(12329,{type:typeof n})}function Kt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new J(L.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=La(n);throw new J(L.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function w3(n,e){if(e<=0)throw new J(L.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */function He(n,e){let t={typeString:n};return e&&(t.value=e),t}function Ma(n,e){if(!ka(n))throw new J(L.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0,o=e[r].optional;if(!(r in n)){if(o)continue;t=`JSON missing required field: '${r}'`;break}let c=n[r];if(s&&typeof c!==s){t=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&c!==i.value){t=`Expected '${r}' field to equal '${i.value}'`;break}}if(t)throw new J(L.INVALID_ARGUMENT,t);return!0}/**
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
 */var Op=-62135596800,xp=1e6,ke=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*xp);return new n(t,r)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new J(L.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,r;if(e>=0n)t=Number(e/1000000000n),r=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),r=0):(t=Number(e/1000000000n-1n),r=Number(s+1000000000n))}return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new J(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new J(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Op)throw new J(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new J(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/xp}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new J(L.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?Ce(this.nanoseconds,e.nanoseconds):Ce(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ma(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Op;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};ke._jsonSchemaVersion="firestore/timestamp/1.0",ke._jsonSchema={type:He("string",ke._jsonSchemaVersion),seconds:He("number"),nanoseconds:He("number")};/**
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
 */var Iu=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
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
 */var Fe=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Iu("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ce(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Fe.EMPTY_BYTE_STRING=new Fe("");var u7=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function sr(n){if(te(!!n,39018),typeof n=="string"){let e=0,t=u7.exec(n);if(te(!!t,46558,{timestamp:n}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Oe(n.seconds),nanos:Oe(n.nanos)}}function Oe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function an(n){return typeof n=="string"?Fe.fromBase64String(n):Fe.fromUint8Array(n)}/**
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
 */var D3="server_timestamp",I3="__type__",T3="__previous_value__",b3="__local_write_time__";function fl(n){return(n?.mapValue?.fields||{})[I3]?.stringValue===D3}function Va(n){let e=n.mapValue.fields[T3];return fl(e)?Va(e):e}function Ti(n){let e=sr(n.mapValue.fields[b3].timestampValue);return new ke(e.seconds,e.nanos)}/**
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
 */var RB=class{constructor(e,t,r,s,i,o,c,u,l,h,d,m,C){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=m,this.grpcFlowControlWindow=C}},Tu="(default)",aa=class n{constructor(e,t){this.projectId=e,this.database=t||Tu}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Tu}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function v3(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new J(L.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new aa(n.options.projectId,e)}/**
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
 */var Ue=class n{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let r=new n;return r.parse(e,t),r}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let r=this.I,s=this.V(e,r);if(s==0&&this.isEmpty(r)||(t+=s)<n.m)return;if(t>n.p)return void(this.exponent=Number(n.S));let i=this.v(t,r);this.D(t,i,r)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let r=0;for(;r<e.length&&e[r]==0;)r+=1;if(r==e.length)return 0;let s=-r;if(e.length-r>n.C){let i=e[n.C]>=5,o=new Array(n.C).fill(0);for(let c=0;c<n.C;c++)o[c]=e[c+r];i&&(s+=this.F(o)),e=o,r=0}for(let i=e.length-1;i>=r;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let r=0;r<t;r++){let s=e[r]%10n;e[r]=e[r]/10n,r+1<t&&(e[r+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let r=t[0]<<31n|t[1]>>1n,s=Number(r)/n.M;return Math.floor(Number(e)*n.N+this.log2(s))}log2(e){return n.B*Math.log(e)}D(e,t,r){let s=this.h;this.L(-t,s);let i=this.R;this.$(r,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=n.q)<=0||(t+=this.K(i),BigInt(t)>=n.S?this.exponent=Number(n.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(n.G[0],t);let r=n.G;e<0&&(e=-e,r=n.j);let s=n.H,i=32,o=!0;for(;e>0;)e>=s&&(o?(this.W(r[i],t),o=!1):this.J(t,r[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let r=0;r<t.length;r++)t[r]=e[r]}J(e,t,r){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,r),r[0]=e[0]+t[0]+BigInt(s)}Y(e,t,r){for(let s=0;s<r.length;s++)r[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let o=this.T[s]*this.P[i];r[i+s+1]=r[i+s+1]+(o&n.te)&0xffffffffffffffffn,r[i+s]=r[i+s]+(o>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)r[s-1]=r[s-1]+(r[s]>>32n)&0xffffffffffffffffn,r[s]&=n.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,r){for(let o=0;o<r.length;o++)r[o]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let o=i-1;o>=0;o--)for(let c=i-1;c>=0;c--){let u=e[o]*s[c];r[c+o+1]=r[c+o+1]+(u&n.te)&0xffffffffffffffffn,r[c+o]=r[c+o]+(u>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)r[o-1]=r[o-1]+(r[o]>>32n)&0xffffffffffffffffn,r[o]&=n.te}U(e){let t=e.length-1;e[0]&=n.te,e[t]*=10n;for(let r=t-1;r>=0;r--)e[r]=10n*e[r]+(e[r+1]>>32n)&0xffffffffffffffffn,e[r+1]&=n.te}k(e){let t=31-n.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&n._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.te,t[2]=e[2]>>32n,t[3]=e[2]&n.te,t[4]=e[3]>>32n,t[5]=e[3]&n.te}ie(e,t){let r=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let o=r+1-1;o>=1;o--)e[o]=e[o]>>i|e[o-1]<<s&n.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let o=1;o<r;o++)e[o]=0xffffffffffffffffn&(e[o]<<i&n.te|e[o+1]>>s);e[r]=e[r]<<i&n.te}}se(e,t,r){let s=t;e[s]=e[s]+r&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&n._e)!=0n;i--)e[i]&=n.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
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
 */var ct,Ei,NB,gu,Cu,Zo;Ue.C=59,Ue.p=646456993,Ue.m=-646457032,Ue.M=0xccccccccccccd00,Ue.oe=0x8000000000000000n,Ue.H=2147483648,Ue.te=0x00000000ffffffffn,Ue._e=0xffffffff00000000n,Ue.N=Math.log(10)/Math.log(2),Ue.B=1/Math.log(2),Ue.q=2147483647,Ue.S=0xffffffffn,Ue.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Ue.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Se=class n{constructor(e,t,r,s){this.negative=e,this.ae=t,this.u=r,this.l=s}exponent(){return this.ae-Ue.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===st(n,ct,"f",Ei)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===st(n,ct,"f",Ei)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,r;if(this.negative){if(!e.negative)return-1;t=1,r=-1}else{if(e.negative)return 1;t=-1,r=1}return this.ae<e.ae?t:this.ae>e.ae?r:this.u<e.u?t:this.u>e.u?r:this.l<e.l?t:this.l>e.l?r:0}debug(){return(this.negative?"+":"-")+st(n,ct,"m",NB).call(n,this.u)+st(n,ct,"m",NB).call(n,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.le:n.Ee;if(e===0)return Math.sign(1/e)>0?n.he:n.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let r=t.getBigUint64(0),s=BigInt.asUintN(64,r<<12n),i=2047&Number(r>>52n);if(i===0){let o=Ue.re(s);s=o<63?s<<BigInt(o+1):0n,i=-o}return new n(e<0,st(n,ct,"m",Zo).call(n,i-1023),s,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.le;if(e==="Infinity"||e==="+Infinity")return n.Ee;let t=new Array(e.length).fill(0),r=0,s=0,i=0,o=!1;for(e[r]==="-"?(o=!0,r++):e[r]==="+"&&r++;st(n,ct,"m",gu).call(n,e,r);)t[s++]=st(n,ct,"m",Cu).call(n,e,r++);if(e[r]==="."){let u=++r;for(;st(n,ct,"m",gu).call(n,e,r);)t[s++]=st(n,ct,"m",Cu).call(n,e,r++);i=u-r}if(e[r]==="e"||e[r]==="E"){let u=0;r++;let l=1;e[r]==="-"?(l=-1,r++):e[r]==="+"&&r++;let h=r;for(;st(n,ct,"m",gu).call(n,e,r);)if(u=10*u+st(n,ct,"m",Cu).call(n,e,r++),r-h>9)throw new Error("Exponent too large "+e);if(r===h)throw new Error("Invalid number "+e);i+=u*l}if(s===0||r!==e.length)throw new Error("Invalid number "+e);let c=Ue.A(t.slice(0,s),i);return new n(o,c.exponent,c.u,c.l)}};ct=Se,NB=function(e){return e.toString(16).padStart(16,"0")},gu=function(e,t){let r=e.codePointAt(t);return r!==void 0&&r>=48&&r<=57},Cu=function(e,t){return e.codePointAt(t)-48},Zo=function(e){return e+Ue.q},Ei={value:Number(Ue.S)},Se.he=new Se(!1,0,0n,0n),Se.Te=new Se(!0,0,0n,0n),Se.NaN=new Se(!1,st(Se,ct,"f",Ei),1n<<63n,0n),Se.le=new Se(!0,st(Se,ct,"f",Ei),0n,0n),Se.Ee=new Se(!1,st(Se,ct,"f",Ei),0n,0n),new Se(!0,st(Se,ct,"m",Zo).call(Se,63),0n,0n),new Se(!1,st(Se,ct,"m",Zo).call(Se,0),0n,0n),new Se(!0,st(Se,ct,"m",Zo).call(Se,0),0n,0n);/**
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
 */var Tf=-1;function Ua(n){return n==null}function bi(n){return n===0&&1/n==-1/0}function l7(n){return typeof n=="number"&&Number.isInteger(n)&&!bi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}function A3(n){return typeof n=="string"}/**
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
 */var pl="__type__",ml="__vector__",ws="value",h7="server_timestamp",bf="__min__",Ga="__max__",bn="__regex__",vi="pattern",Ai="options",Ds="__oid__",Hr="__int__",ir="__decimal128__",Yn="__request_timestamp__",ca="seconds",ua="increment",Si="__binary__",Ri={nullValue:"NULL_VALUE"},du={mapValue:{fields:{__type__:{stringValue:Ga}}}},Cw={mapValue:{fields:{[pl]:{stringValue:ml},[ws]:{arrayValue:{}}}}},Ew={mapValue:{fields:{[bf]:{nullValue:"NULL_VALUE"}}}},_w={mapValue:{fields:{[Ga]:{nullValue:"NULL_VALUE"}}}},yw={mapValue:{fields:{[Ds]:{stringValue:""}}}},ww={mapValue:{fields:{[Yn]:{mapValue:{fields:{[ca]:{integerValue:0},[ua]:{integerValue:0}}}}}}},Dw={mapValue:{fields:{[bn]:{mapValue:{fields:{[vi]:{stringValue:""},[Ai]:{stringValue:""}}}}}}},ye,$t;($t=ye||(ye={})).Pe="regexValue",$t.Ie="bsonObjectIdValue",$t.Re="int32Value",$t.Ae="decimal128Value",$t.Ve="bsonTimestampValue",$t.de="bsonBinaryValue",$t.fe="minKeyValue",$t.me="maxKeyValue",$t.pe="maxValue",$t.ge="vectorValue",$t.ye="serverTimestampValue",$t.we="regularMapValue";var Fp={[ml]:ye.ge,[Ga]:ye.pe,[h7]:ye.ye},S3={[bn]:ye.Pe,[Ds]:ye.Ie,[Hr]:ye.Re,[ir]:ye.Ae,[Yn]:ye.Ve,[Si]:ye.de,[bf]:ye.fe,[Ga]:ye.me},B7=new Set(Object.values(S3)),kt={booleanValue:!0},lt={booleanValue:!1};function We(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return se(28295,{value:n});switch(Af(n)){case ye.ye:return 6;case ye.pe:return 9007199254740991;case ye.ge:return 14;case ye.Pe:return 12;case ye.Ie:return 10;case ye.Re:case ye.Ae:return 3;case ye.Ve:return 5;case ye.de:return 8;case ye.fe:return 1;case ye.me:return 16;default:return 15}}function tn(n,e,t){if(n===e)return!0;let r=We(n);if(r!==We(e))return!1;switch(r){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return Ti(n).isEqual(Ti(e));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let c=sr(i.timestampValue),u=sr(o.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(i,o){return O3(i,o)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(i,o){return Oe(i.geoPointValue.latitude)===Oe(o.geoPointValue.latitude)&&Oe(i.geoPointValue.longitude)===Oe(o.geoPointValue.longitude)})(n,e);case 3:return(function(i,o,c){if(nn(i)&&nn(o))return N3(i,o)===0;if("integerValue"in i&&"integerValue"in o||Rr(i)&&Rr(o))return ha(i)===ha(o);let u,l;if("doubleValue"in i&&"doubleValue"in o)u=Oe(i.doubleValue),l=Oe(o.doubleValue);else{if(!c?.be)return!1;u=Oe(i.integerValue??i.doubleValue),l=Oe(o.integerValue??o.doubleValue)}return u===l?!!c?.Se||bi(u)===bi(l):!!(c===void 0||c.xe)&&isNaN(u)&&isNaN(l)})(n,e,t);case 13:return Ii(n.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>tn(s,i,t));case 14:case 15:return(function(i,o,c){let u=i.mapValue.fields||{},l=o.mapValue.fields||{};if(ys(u)!==ys(l))return!1;for(let h in u)if(u.hasOwnProperty(h)&&(l[h]===void 0||!tn(u[h],l[h],c)))return!1;return!0})(n,e,t);case 5:return P3(n,e)===0;case 12:return x3(n,e)===0;case 10:return F3(n,e)===0;default:return se(52216,{left:n})}}function la(n,e){return(n.values||[]).find(t=>tn(t,e))!==void 0}function Lt(n,e){if(n===e)return 0;let t=We(n),r=We(e);if(t!==r)return Ce(t,r);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return Ce(n.booleanValue,e.booleanValue);case 3:return Ba(n,e);case 4:return Lp(n.timestampValue,e.timestampValue);case 6:return Lp(Ti(n),Ti(e));case 7:return oa(n.stringValue,e.stringValue);case 8:return O3(n,e);case 9:return(function(i,o){let c=i.split("/"),u=o.split("/");for(let l=0;l<c.length&&l<u.length;l++){let h=Ce(c[l],u[l]);if(h!==0)return h}return Ce(c.length,u.length)})(n.referenceValue,e.referenceValue);case 11:return(function(i,o){let c=Ce(Oe(i.latitude),Oe(o.latitude));return c!==0?c:Ce(Oe(i.longitude),Oe(o.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return Mp(n.arrayValue,e.arrayValue);case 14:return(function(i,o){let c=i.fields||{},u=o.fields||{},l=c[ws]?.arrayValue,h=u[ws]?.arrayValue,d=Ce(l?.values?.length||0,h?.values?.length||0);return d!==0?d:Mp(l,h)})(n.mapValue,e.mapValue);case 15:return(function(i,o){if(i===du.mapValue&&o===du.mapValue)return 0;if(i===du.mapValue)return 1;if(o===du.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),l=o.fields||{},h=Object.keys(l);u.sort(),h.sort();for(let d=0;d<u.length&&d<h.length;++d){let m=oa(u[d],h[d]);if(m!==0)return m;let C=Lt(c[u[d]],l[h[d]]);if(C!==0)return C}return Ce(u.length,h.length)})(n.mapValue,e.mapValue);case 5:return P3(n,e);case 12:return x3(n,e);case 10:return F3(n,e);default:throw se(23264,{ve:t})}}function ha(n){let e;return e=Rr(n)?n.mapValue.fields[Hr].integerValue:n.integerValue||n.doubleValue,Oe(e)}function R3(n){return n.mapValue.fields[ir].stringValue}function Ba(n,e){if(nn(n)||nn(e))return N3(n,e);let t=ha(n),r=ha(e);return isNaN(t)?isNaN(r)?0:-1:isNaN(r)?1:Ce(t,r)}function N3(n,e){let t=kp(n),r=kp(e);return t.ue()&&r.ue()?0:t.isNaN()?r.isNaN()?0:-1:r.isNaN()?1:t.compareTo(r)}function kp(n){return nn(n)?Se.fromString(R3(n)):Se.fromNumber(ha(n))}function Lp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Ce(n,e);let t=sr(n),r=sr(e),s=Ce(t.seconds,r.seconds);return s!==0?s:Ce(t.nanos,r.nanos)}function Mp(n,e){let t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){let i=Lt(t[s],r[s]);if(i!==void 0&&i!==0)return i}return Ce(t.length,r.length)}function P3(n,e){let t=n.mapValue.fields?.[Yn].mapValue?.fields?.[ca],r=e.mapValue.fields?.[Yn].mapValue?.fields?.[ca],s=n.mapValue.fields?.[Yn].mapValue?.fields?.[ua],i=e.mapValue.fields?.[Yn].mapValue?.fields?.[ua],o=Ba(t,r);return o!==0?o:Ba(s,i)}function Vp(n){if("bytesValue"in n)return{subtype:0,bytes:an(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[Si],r=t?.bytesValue;if(!r)throw new Error("Received incorrect value for BsonBinaryData");let s=an(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],o=s.slice(1);return{subtype:i,bytes:Fe.fromUint8Array(o)}}function O3(n,e){let t=Vp(n),r=Vp(e);return t.subtype!==r.subtype?t.subtype<r.subtype?-1:1:t.bytes.compareTo(r.bytes)}function x3(n,e){let t=n.mapValue.fields,r=t?.[bn]?.mapValue?.fields?.[vi]?.stringValue??"",s=t?.[bn]?.mapValue?.fields?.[Ai]?.stringValue??"",i=e.mapValue.fields,o=i?.[bn]?.mapValue?.fields?.[vi]?.stringValue??"",c=i?.[bn]?.mapValue?.fields?.[Ai]?.stringValue??"",u=oa(r,o);return u!==0?u:Ce(s,c)}function F3(n,e){return oa(n.mapValue.fields?.[Ds]?.stringValue??"",e.mapValue.fields?.[Ds]?.stringValue??"")}function Ni(n){return PB(n)}function PB(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=sr(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return an(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ie.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(let i of t.values||[])s?s=!1:r+=",",r+=PB(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let o of r)i?i=!1:s+=",",s+=`${o}:${PB(t.fields[o])}`;return s+"}"})(n.mapValue):se(61005,{value:n})}function bu(n){switch(We(n)){case 0:case 2:return 4;case 3:return nn(n)?16:8;case 4:case 11:return 16;case 6:let e=Va(n);return e?16+bu(e):16;case 7:return 2*n.stringValue.length;case 8:return"bytesValue"in n?an(n.bytesValue).approximateByteSize():Up(n.mapValue);case 9:return n.referenceValue.length;case 13:return(function(r){return(r.values||[]).reduce((s,i)=>s+bu(i),0)})(n.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return Up(n.mapValue);default:throw se(13486,{value:n})}}function Up(n){let e=0;return Gr(n.fields,(t,r)=>{e+=t.length+bu(r)}),e}function vf(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function vn(n){return!!n&&"integerValue"in n}function An(n){return!!n&&"doubleValue"in n}function nn(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return ys(e)===1&&e[ir]&&!!e[ir].stringValue}function Rr(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return ys(e)===1&&e[Hr]?.integerValue!==void 0}function or(n){return vn(n)||An(n)||!!n&&Rr(n)||!!n&&nn(n)}function Pi(n){return!!n&&"arrayValue"in n}function Ht(n){return!!n&&"nullValue"in n}function ht(n){return!(!An(n)||!isNaN(Number(n.doubleValue)))||!(!nn(n)||R3(n)!=="NaN")}function Cs(n){return!!n&&"mapValue"in n}function Af(n){if(!n.mapValue?.fields)return ye.we;let e=n.mapValue.fields,t=e[pl]?.stringValue;if(t&&Fp[t])return Fp[t];if(ys(e)===1){let r=Object.keys(e);return S3[r[0]]??ye.we}return ye.we}function OB(n){return(n?.mapValue?.fields||{})[pl]?.stringValue===ml}function xB(n){return(n?.mapValue?.fields||{})[ws]?.arrayValue}function Xo(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Gr(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Xo(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Xo(n.arrayValue.values[t]);return e}return{...n}}/**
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
 */var It=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Cs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Xo(t)}setAll(e){let t=Ft.emptyPath(),r={},s=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=Xo(o):s.push(c.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){let t=this.field(e.popLast());Cs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return tn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Cs(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Gr(t,(s,i)=>e[s]=i);for(let s of r)delete e[s]}clone(){return new n(Xo(this.value))}};function k3(n){let e=[];return Gr(n.fields,(t,r)=>{let s=new Ft([t]);if(Cs(r)&&!(function(o){return B7.has(Af(o))})(r)){let i=k3(r.mapValue).fields;if(i.length===0)e.push(s);else for(let o of i)e.push(s.child(o))}else e.push(s)}),new Zt(e)}/**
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
 */function Sf(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:bi(e)?"-0":e}}function _i(n){return{integerValue:""+n}}function gl(n,e,t){return l7(e)?_i(e):Sf(n,e)}/**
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
 */var Oi=class{constructor(){this._=void 0}};function d7(n,e,t){return n instanceof Is?(function(s,i){let o={fields:{[I3]:{stringValue:D3},[b3]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&fl(i)&&(i=Va(i)),i&&(o.fields[T3]=i),{mapValue:o}})(t,e):n instanceof Ts?M3(n,e):n instanceof bs?V3(n,e):n instanceof vs?(function(s,i){let o=L3(s,i),c=Gp(o)+Gp(s.De);return nn(o)||nn(s.De)?{mapValue:{fields:{[ir]:{stringValue:c.toString()}}}}:Rr(o)?An(s.De)?{doubleValue:c}:vn(s.De)?{integerValue:c.toString()}:{mapValue:{fields:{[Hr]:_i(c)}}}:vn(o)&&(vn(s.De)||Rr(s.De))?_i(c):Sf(s.serializer,c)})(n,e):n instanceof xi?(function(s,i){return!or(i)||ht(s.De)?s.De:ht(i)?i:Ba(s.De,i)<0?s.De:i})(n,e):n instanceof Fi?(function(s,i){return!or(i)||ht(s.De)?s.De:ht(i)?i:Ba(s.De,i)>0?s.De:i})(n,e):void 0}function f7(n,e,t){return n instanceof Ts?M3(n,e):n instanceof bs?V3(n,e):t}function L3(n,e){return n instanceof vs?or(e)?e:{integerValue:0}:null}var Is=class extends Oi{},Ts=class extends Oi{constructor(e){super(),this.elements=e}};function M3(n,e){let t=U3(e);for(let r of n.elements)t.some(s=>tn(s,r))||t.push(r);return{arrayValue:{values:t}}}var bs=class extends Oi{constructor(e){super(),this.elements=e}};function V3(n,e){let t=U3(e);for(let r of n.elements)t=t.filter(s=>!tn(s,r));return{arrayValue:{values:t}}}var da=class extends Oi{constructor(e,t){super(),this.serializer=e,this.De=t}},vs=class extends da{},xi=class extends da{},Fi=class extends da{};function Gp(n){return vn(n)?Oe(n.integerValue):An(n)?Oe(n.doubleValue):Rr(n)?Oe(n.mapValue.fields[Hr].integerValue):nn(n)?parseFloat(n.mapValue.fields[ir].stringValue):0}function U3(n){return Pi(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */var FB=class{constructor(e,t){this.field=e,this.transform=t}};function p7(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof Ts&&s instanceof Ts||r instanceof bs&&s instanceof bs?Ii(r.elements,s.elements,tn):r instanceof vs&&s instanceof vs||r instanceof xi&&s instanceof xi||r instanceof Fi&&s instanceof Fi?tn(r.De,s.De):r instanceof Is&&s instanceof Is})(n.transform,e.transform)}var kB=class{constructor(e,t){this.version=e,this.transformResults=t}},Ot=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Eu(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var ki=class{};function G3(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Ss(n.key,Ot.none()):new As(n.key,n.data,Ot.none());{let t=n.data,r=It.empty(),s=new et(Ft.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new Nn(n.key,r,new Zt(s.toArray()),Ot.none())}}function m7(n,e,t){n instanceof As?(function(s,i,o){let c=s.value.clone(),u=qp(s.fieldTransforms,i,o.transformResults);c.setAll(u),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Nn?(function(s,i,o){if(!Eu(s.precondition,i))return void i.convertToUnknownDocument(o.version);let c=qp(s.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(H3(s)),u.setAll(c),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(n,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function ea(n,e,t,r){return n instanceof As?(function(i,o,c,u){if(!Eu(i.precondition,o))return c;let l=i.value.clone(),h=jp(i.fieldTransforms,u,o);return l.setAll(h),o.convertToFoundDocument(o.version,l).setHasLocalMutations(),null})(n,e,t,r):n instanceof Nn?(function(i,o,c,u){if(!Eu(i.precondition,o))return c;let l=jp(i.fieldTransforms,u,o),h=o.data;return h.setAll(H3(i)),h.setAll(l),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(n,e,t,r):(function(i,o,c){return Eu(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function g7(n,e){let t=null;for(let r of n.fieldTransforms){let s=e.data.field(r.field),i=L3(r.transform,s||null);i!=null&&(t===null&&(t=It.empty()),t.set(r.field,i))}return t||null}function Hp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Ii(r,s,(i,o)=>p7(i,o))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var As=class extends ki{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},Nn=class extends ki{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function H3(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function qp(n,e,t){let r=new Map;te(n.length===t.length,32656,{Ce:t.length,Fe:n.length});for(let s=0;s<t.length;s++){let i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,f7(o,c,t[s]))}return r}function jp(n,e,t){let r=new Map;for(let s of n){let i=s.transform,o=t.data.field(s.field);r.set(s.field,d7(i,o,e))}return r}var Ss=class extends ki{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},vu=class extends ki{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var Rs=class{constructor(e,t){this.position=e,this.inclusive=t}};function Jp(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){let i=e[s],o=n.position[s];if(i.field.isKeyField()?r=ie.comparator(ie.fromName(o.referenceValue),t.key):r=Lt(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Kp(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!tn(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var Au=class{},Ge=class n extends Au{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new MB(e,t,r):t==="array-contains"?new GB(e,r):t==="in"?new HB(e,r):t==="not-in"?new qB(e,r):t==="array-contains-any"?new jB(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new VB(e,r):new UB(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Lt(t,this.value)):t!==null&&We(this.value)===We(t)&&this.matchesComparison(Lt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return se(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},rn=class n extends Au{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new n(e,t)}matches(e){return q3(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function q3(n){return n.op==="and"}function j3(n){return C7(n)&&q3(n)}function C7(n){for(let e of n.filters)if(e instanceof rn)return!1;return!0}function LB(n){if(n instanceof Ge)return n.field.canonicalString()+n.op.toString()+Ni(n.value);if(j3(n))return n.filters.map(e=>LB(e)).join(",");{let e=n.filters.map(t=>LB(t)).join(",");return`${n.op}(${e})`}}function J3(n,e){return n instanceof Ge?(function(r,s){return s instanceof Ge&&r.op===s.op&&r.field.isEqual(s.field)&&tn(r.value,s.value)})(n,e):n instanceof rn?(function(r,s){return s instanceof rn&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,c)=>i&&J3(o,s.filters[c]),!0):!1})(n,e):void se(19439)}function K3(n){return n instanceof Ge?(function(t){return`${t.field.canonicalString()} ${t.op} ${Ni(t.value)}`})(n):n instanceof rn?(function(t){return t.op.toString()+" {"+t.getFilters().map(K3).join(" ,")+"}"})(n):"Filter"}var MB=class extends Ge{constructor(e,t,r){super(e,t,r),this.key=ie.fromName(r.referenceValue)}matches(e){let t=ie.comparator(e.key,this.key);return this.matchesComparison(t)}},VB=class extends Ge{constructor(e,t){super(e,"in",t),this.keys=z3("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},UB=class extends Ge{constructor(e,t){super(e,"not-in",t),this.keys=z3("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function z3(n,e){return(e.arrayValue?.values||[]).map(t=>ie.fromName(t.referenceValue))}var GB=class extends Ge{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Pi(t)&&la(t.arrayValue,this.value)}},HB=class extends Ge{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&la(this.value.arrayValue,t)}},qB=class extends Ge{constructor(e,t){super(e,"not-in",t)}matches(e){if(la(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!la(this.value.arrayValue,t)}},jB=class extends Ge{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Pi(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>la(this.value.arrayValue,r))}};/**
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
 */var Nr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function E7(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var he=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new ke(0,0))}static max(){return new n(new ke(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var Jt=class n{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,he.min(),he.min(),he.min(),It.empty(),0)}static newFoundDocument(e,t,r,s){return new n(e,1,t,he.min(),r,s,0)}static newNoDocument(e,t){return new n(e,2,t,he.min(),he.min(),It.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,he.min(),he.min(),It.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(he.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=It.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=It.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=he.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var fa=-1,Su=class{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}};Su.UNKNOWN_ID=-1;function _7(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=he.fromTimestamp(r===1e9?new ke(t+1,0):new ke(t,r));return new Ns(s,ie.empty(),e)}function y7(n){return new Ns(n.readTime,n.key,fa)}var Ns=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(he.min(),ie.empty(),fa)}static max(){return new n(he.max(),ie.empty(),fa)}};function w7(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ie.comparator(n.documentKey,e.documentKey),t!==0?t:Ce(n.largestBatchId,e.largestBatchId))}/**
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
 */var JB=class{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.Me=null}};function zp(n,e=null,t=[],r=[],s=null,i=null,o=null){return new JB(n,e,t,r,s,i,o)}function W3(n){let e=fe(n);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>LB(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>(function(i){return i.field.canonicalString()+i.dir})(r)).join(","),Ua(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Ni(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Ni(r)).join(",")),e.Me=t}return e.Me}function Q3(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!E7(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!J3(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Kp(n.startAt,e.startAt)&&Kp(n.endAt,e.endAt)}function ps(n){return!!n.isCorePipeline}function $3(n){return!!n.path&&ie.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */var Pr=class{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=u,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function D7(n,e,t,r,s,i,o,c){return new Pr(n,e,t,r,s,i,o,c)}function Ha(n){return new Pr(n)}function Wp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function I7(n){return ie.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function Rf(n){return n.collectionGroup!==null}function yi(n){let e=fe(n);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new et(Ft.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(l=>{l.isInequality()&&(c=c.add(l.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Nr(i,r))}),t.has(Ft.keyField().canonicalString())||e.Ne.push(new Nr(Ft.keyField(),r))}return e.Ne}function Rn(n){let e=fe(n);return e.Be||(e.Be=T7(e,yi(n))),e.Be}function T7(n,e){if(n.limitType==="F")return zp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new Nr(s.field,i)});let t=n.endAt?new Rs(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Rs(n.startAt.position,n.startAt.inclusive):null;return zp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Cl(n,e){let t=n.filters.concat([e]);return new Pr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Y3(n,e){let t=n.explicitOrderBy.concat([e]);return new Pr(n.path,n.collectionGroup,t,n.filters.slice(),n.limit,n.limitType,n.startAt,n.endAt)}function pa(n,e,t){return new Pr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function b7(n,e){return Q3(Rn(n),Rn(e))&&n.limitType===e.limitType}function ta(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>K3(s)).join(", ")}]`),Ua(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>Ni(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>Ni(s)).join(",")),`Target(${r})`})(Rn(n))}; limitType=${n.limitType})`}function El(n,e){return e.isFoundDocument()&&(function(r,s){let i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ie.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(let i of yi(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(let i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(o,c,u){let l=Jp(o,c,u);return o.inclusive?l<=0:l<0})(r.startAt,yi(r),s)||r.endAt&&!(function(o,c,u){let l=Jp(o,c,u);return o.inclusive?l>=0:l>0})(r.endAt,yi(r),s))})(n,e)}function Nf(n){return(e,t)=>{let r=!1;for(let s of yi(n)){let i=v7(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function v7(n,e,t){let r=n.field.isKeyField()?ie.comparator(e.key,t.key):(function(i,o,c){let u=o.data.field(i),l=c.data.field(i);return u!==null&&l!==null?Lt(u,l):se(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return se(19790,{direction:n.dir})}}/**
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
 */var KB=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var Ke,Ie;function Z3(n){switch(n){case L.OK:return se(64938);case L.CANCELLED:case L.UNKNOWN:case L.DEADLINE_EXCEEDED:case L.RESOURCE_EXHAUSTED:case L.INTERNAL:case L.UNAVAILABLE:case L.UNAUTHENTICATED:return!1;case L.INVALID_ARGUMENT:case L.NOT_FOUND:case L.ALREADY_EXISTS:case L.PERMISSION_DENIED:case L.FAILED_PRECONDITION:case L.ABORTED:case L.OUT_OF_RANGE:case L.UNIMPLEMENTED:case L.DATA_LOSS:return!0;default:return se(15467,{code:n})}}function X3(n){if(n===void 0)return rr("GRPC error has no .code"),L.UNKNOWN;switch(n){case Ke.OK:return L.OK;case Ke.CANCELLED:return L.CANCELLED;case Ke.UNKNOWN:return L.UNKNOWN;case Ke.DEADLINE_EXCEEDED:return L.DEADLINE_EXCEEDED;case Ke.RESOURCE_EXHAUSTED:return L.RESOURCE_EXHAUSTED;case Ke.INTERNAL:return L.INTERNAL;case Ke.UNAVAILABLE:return L.UNAVAILABLE;case Ke.UNAUTHENTICATED:return L.UNAUTHENTICATED;case Ke.INVALID_ARGUMENT:return L.INVALID_ARGUMENT;case Ke.NOT_FOUND:return L.NOT_FOUND;case Ke.ALREADY_EXISTS:return L.ALREADY_EXISTS;case Ke.PERMISSION_DENIED:return L.PERMISSION_DENIED;case Ke.FAILED_PRECONDITION:return L.FAILED_PRECONDITION;case Ke.ABORTED:return L.ABORTED;case Ke.OUT_OF_RANGE:return L.OUT_OF_RANGE;case Ke.UNIMPLEMENTED:return L.UNIMPLEMENTED;case Ke.DATA_LOSS:return L.DATA_LOSS;default:return se(39323,{code:n})}}(Ie=Ke||(Ke={}))[Ie.OK=0]="OK",Ie[Ie.CANCELLED=1]="CANCELLED",Ie[Ie.UNKNOWN=2]="UNKNOWN",Ie[Ie.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ie[Ie.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ie[Ie.NOT_FOUND=5]="NOT_FOUND",Ie[Ie.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ie[Ie.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ie[Ie.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ie[Ie.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ie[Ie.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ie[Ie.ABORTED=10]="ABORTED",Ie[Ie.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ie[Ie.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ie[Ie.INTERNAL=13]="INTERNAL",Ie[Ie.UNAVAILABLE=14]="UNAVAILABLE",Ie[Ie.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var ar=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Gr(this.inner,(t,r)=>{for(let[s,i]of r)e(s,i)})}isEmpty(){return E3(this.inner)}size(){return this.innerSize}};/**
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
 */var A7=new Le(ie.comparator);function xt(){return A7}var e6=new Le(ie.comparator);function pi(...n){let e=e6;for(let t of n)e=e.insert(t.key,t);return e}function t6(n){let e=e6;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function br(){return na()}function n6(){return na()}function na(){return new ar(n=>n.toString(),(n,e)=>n.isEqual(e))}var S7=new Le(ie.comparator),R7=new et(ie.comparator);function _e(...n){let e=R7;for(let t of n)e=e.add(t);return e}var N7=new et(Ce);function P7(){return N7}/**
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
 */var O7=null;/**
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
 */function x7(){return new TextEncoder}/**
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
 */var F7=new Wn([4294967295,4294967295],0);function Qp(n){let e=x7().encode(n),t=new oB;return t.update(e),new Uint8Array(t.digest())}function $p(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Wn([t,r],0),new Wn([s,i],0)]}var zB=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ms(`Invalid padding: ${t}`);if(r<0)throw new ms(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ms(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ms(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Wn.fromNumber(this.$e)}ke(e,t,r){let s=e.add(t.multiply(Wn.fromNumber(r)));return s.compare(F7)===1&&(s=new Wn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=Qp(e),[r,s]=$p(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(r,s,i);if(!this.Qe(o))return!1}return!0}static create(e,t,r){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new n(i,s,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.$e===0)return;let t=Qp(e),[r,s]=$p(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(r,s,i);this.qe(o)}}qe(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},ms=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var ma=class n{constructor(e,t,r,s,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let s=new Map;return s.set(e,ga.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(he.min(),s,new Le(Ce),xt(),xt(),_e())}},ga=class n{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,_e(),_e(),_e())}};/**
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
 */var wi=class{constructor(e,t,r,s){this.Ke=e,this.removedTargetIds=t,this.key=r,this.We=s}},Ru=class{constructor(e,t){this.targetId=e,this.Ge=t}},Nu=class{constructor(e,t,r=Fe.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}},Pu=class{constructor(e){this.targetId=e,this.je=0,this.ze=Yp(),this.He=Fe.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=_e(),t=_e(),r=_e();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:se(38017,{changeType:i})}}),new ga(this.He,this.Je,e,t,r)}nt(){this.Ye=!1,this.ze=Yp()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,te(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},$o="WatchChangeAggregator",WB=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=xt(),this.Et=fu(),this.ht=xt(),this.Tt=fu(),this.Pt=new Le(Ce)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let r=this.ct.get(t);if(r)switch(e.state){case 0:this.dt(t)&&r.et(e.resumeToken);break;case 1:r._t(),r.Ze||r.nt(),r.et(e.resumeToken);break;case 2:r._t(),r.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(r.ot(),r.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),r.et(e.resumeToken));break;default:se(56790,{state:e.state})}else ee($o,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((r,s)=>{this.dt(s)&&t(s)})}gt(e){return ps(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:$3(e)}yt(e){let t=e.targetId,r=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(r===0){let o=new ie(ps(i)?be.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,o,Jt.newNoDocument(o,he.min()))}else te(r===1,20013,"Single document existence filter with count: "+r);else{let o=this.bt(t);if(o!==r){let c=this.St(e),u=c?this.xt(c,e,o):1;if(u!==0){this.ft(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}O7?.o((function(h,d,m,C,p){let T={localCacheCount:h,existenceFilterCount:d.count,databaseId:m.database,projectId:m.projectId},N=d.unchangedNames;return N&&(T.bloomFilter={applied:p===0,hashCount:N?.hashCount??0,bitmapLength:N?.bits?.bitmap?.length??0,padding:N?.bits?.padding??0,mightContain:H=>C?.mightContain(H)??!1}),T})(o,e.Ge,this.ut.vt(),c,u))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t,o,c;try{o=an(r).toUint8Array()}catch(u){if(u instanceof Iu)return en("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new zB(o,s,i)}catch(u){return en(u instanceof ms?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.$e===0?null:c}xt(e,t,r){return t.Ge.count===r-this.Dt(e,t.targetId)?0:2}Dt(e,t){let r=this.ut.getRemoteKeysForTarget(t),s=0;return r.forEach(i=>{let o=this.ut.vt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,o)=>{let c=this.wt(o);if(c){if(i.current&&this.gt(c.target)){let u=ps(c.target)?be.fromString(c.target.getPipelineDocuments()[0]):c.target.path,l=new ie(u);this.Ft(l).has(o)||this.Ot(o,l)||this.At(o,l,Jt.newNoDocument(l,e))}i.Xe&&(t.set(o,i.tt()),i.nt())}});let r=_e();this.Tt.forEach((i,o)=>{let c=!0;o.forEachWhile(u=>{let l=this.wt(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.lt.forEach((i,o)=>o.setReadTime(e)),this.ht.forEach((i,o)=>o.setReadTime(e));let s=new ma(e,t,this.Pt,this.lt,this.ht,r);return this.lt=xt(),this.Et=fu(),this.ht=xt(),this.Tt=fu(),this.Pt=new Le(Ce),s}Rt(e,t){let r=this.ct.get(e);if(!r||!this.dt(e))return void ee($o,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;r.rt(t.key,s),ps(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,r){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),r&&(ps(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,r):this.lt=this.lt.insert(t,r))):ee($o,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let r=t.tt();return this.ut.getRemoteKeysForTarget(e).size+r.addedDocuments.size-r.removedDocuments.size}st(e){let t=this.ct.get(e);t||(ee($o,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new Pu(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new et(Ce),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new et(Ce),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||ee($o,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new Pu(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function fu(){return new Le(ie.comparator)}function Yp(){return new Le(ie.comparator)}var k7={asc:"ASCENDING",desc:"DESCENDING"},L7={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},M7={and:"AND",or:"OR"},QB=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function $B(n,e){return n.useProto3Json||Ua(e)?e:{value:e}}function ra(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Pf(n){let e=sr(n);return new ke(e.seconds,e.nanos)}function YB(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function _u(n,e){return ra(n,e.toTimestamp())}function qt(n){return te(!!n,49232),he.fromTimestamp(Pf(n))}function Of(n,e){return ZB(n,e).canonicalString()}function ZB(n,e){let t=(function(s){return new be(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function r6(n){let e=be.fromString(n);return te(u6(e),10190,{key:e.toString()}),e}function Ca(n,e){return Of(n.databaseId,e.path)}function sa(n,e){let t=r6(e);if(t.get(1)!==n.databaseId.projectId)throw new J(L.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new J(L.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ie(i6(t))}function s6(n,e){return Of(n.databaseId,e)}function V7(n){let e=r6(n);return e.length===4?be.emptyPath():i6(e)}function XB(n){return new be(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function i6(n){return te(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Zp(n,e,t){return{name:Ca(n,e),fields:t.value.mapValue.fields}}function U7(n,e){return"found"in e?(function(r,s){te(!!s.found,43571),s.found.name,s.found.updateTime;let i=sa(r,s.found.name),o=qt(s.found.updateTime),c=s.found.createTime?qt(s.found.createTime):he.min(),u=new It({mapValue:{fields:s.found.fields}});return Jt.newFoundDocument(i,o,c,u)})(n,e):"missing"in e?(function(r,s){te(!!s.missing,3894),te(!!s.readTime,22933);let i=sa(r,s.missing),o=qt(s.readTime);return Jt.newNoDocument(i,o)})(n,e):se(7234,{result:e})}function G7(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:se(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(te(h===void 0||typeof h=="string",58123),Fe.fromBase64String(h||"")):(te(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Fe.fromUint8Array(h||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(l){let h=l.code===void 0?L.UNKNOWN:X3(l.code);return new J(h,l.message||"")})(o);t=new Nu(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let s=sa(n,r.document.name),i=qt(r.document.updateTime),o=r.document.createTime?qt(r.document.createTime):he.min(),c=new It({mapValue:{fields:r.document.fields}}),u=Jt.newFoundDocument(s,i,o,c),l=r.targetIds||[],h=r.removedTargetIds||[];t=new wi(l,h,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let s=sa(n,r.document),i=r.readTime?qt(r.readTime):he.min(),o=Jt.newNoDocument(s,i),c=r.removedTargetIds||[];t=new wi([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let s=sa(n,r.document),i=r.removedTargetIds||[];t=new wi([],i,s,null)}else{if(!("filter"in e))return se(11601,{Bt:e});{e.filter;let r=e.filter;r.targetId;let{count:s=0,unchangedNames:i}=r,o=new KB(s,i),c=r.targetId;t=new Ru(c,o)}}return t}function o6(n,e){let t;if(e instanceof As)t={update:Zp(n,e.key,e.value)};else if(e instanceof Ss)t={delete:Ca(n,e.key)};else if(e instanceof Nn)t={update:Zp(n,e.key,e.data),updateMask:Y7(e.fieldMask)};else{if(!(e instanceof vu))return se(16599,{Lt:e.type});t={verify:Ca(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>(function(i,o){let c=o.transform;if(c instanceof Is)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Ts)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof bs)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof vs)return{fieldPath:o.field.canonicalString(),increment:c.De};if(c instanceof xi)return{fieldPath:o.field.canonicalString(),minimum:c.De};if(c instanceof Fi)return{fieldPath:o.field.canonicalString(),maximum:c.De};throw se(20930,{transform:o.transform})})(0,r))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:_u(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:se(27497)})(n,e.precondition)),t}function H7(n,e){return n&&n.length>0?(te(e!==void 0,14353),n.map(t=>(function(s,i){let o=s.updateTime?qt(s.updateTime):qt(i);return o.isEqual(he.min())&&(o=qt(i)),new kB(o,s.transformResults||[])})(t,e))):[]}function q7(n,e){return{documents:[s6(n,e.path)]}}function j7(n,e){let t={structuredQuery:{}},r=e.path,s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=s6(n,s);let i=(function(l){if(l.length!==0)return c6(rn.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let o=(function(l){if(l.length!==0)return l.map(h=>(function(m){return{field:mi(m.field),direction:W7(m.dir)}})(h))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=$B(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function J7(n){let e=V7(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,s=null;if(r>0){te(r===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let m=a6(d);return m instanceof rn&&j3(m)?m.getFilters():[m]})(t.where));let o=[];t.orderBy&&(o=(function(d){return d.map(m=>(function(p){return new Nr(gi(p.field),(function(N){switch(N){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(m))})(t.orderBy));let c=null;t.limit&&(c=(function(d){let m;return m=typeof d=="object"?d.value:d,Ua(m)?null:m})(t.limit));let u=null;t.startAt&&(u=(function(d){let m=!!d.before,C=d.values||[];return new Rs(C,m)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let m=!d.before,C=d.values||[];return new Rs(C,m)})(t.endAt)),D7(e,s,o,i,c,"F",u,l)}function K7(n,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return se(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function z7(n,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(n))}}}}function a6(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=gi(t.unaryFilter.field);return Ge.create(r,"==",{doubleValue:NaN});case"IS_NULL":let s=gi(t.unaryFilter.field);return Ge.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=gi(t.unaryFilter.field);return Ge.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=gi(t.unaryFilter.field);return Ge.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return se(61313);default:return se(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Ge.create(gi(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return se(58110);default:return se(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return rn.create(t.compositeFilter.filters.map(r=>a6(r)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return se(1026)}})(t.compositeFilter.op))})(n):se(30097,{filter:n})}function W7(n){return k7[n]}function Q7(n){return L7[n]}function $7(n){return M7[n]}function mi(n){return{fieldPath:n.canonicalString()}}function gi(n){return Ft.fromServerFormat(n.fieldPath)}function c6(n){return n instanceof Ge?(function(t){if(t.op==="=="){if(ht(t.value))return{unaryFilter:{field:mi(t.field),op:"IS_NAN"}};if(Ht(t.value))return{unaryFilter:{field:mi(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(ht(t.value))return{unaryFilter:{field:mi(t.field),op:"IS_NOT_NAN"}};if(Ht(t.value))return{unaryFilter:{field:mi(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:mi(t.field),op:Q7(t.op),value:t.value}}})(n):n instanceof rn?(function(t){let r=t.getFilters().map(s=>c6(s));return r.length===1?r[0]:{compositeFilter:{op:$7(t.op),filters:r}}})(n):se(54877,{filter:n})}function Y7(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function u6(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function l6(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function Ea(n,e){let t={fields:{}};return e.forEach((r,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=r._toProto(n)}),{mapValue:t}}function Ou(n){return{stringValue:n}}/**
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
 */function _l(n){return new QB(n,!0)}/**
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
 */var Li=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var Mi=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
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
 */var un=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new J(L.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(Fe.fromBase64String(e),t)}catch(r){throw new J(L.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+r)}}static fromUint8Array(e,t=0){return new n(Fe.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Ma(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};un._jsonSchemaVersion="firestore/bytes/1.0",un._jsonSchema={type:He("string",un._jsonSchemaVersion),bytes:He("string"),subtype:{...He("number"),optional:!0}};/**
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
 */var Vi=class{constructor(e){this.stringValue=e,this.value=Se.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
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
 */var Ps=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new J(L.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ft(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function h6(){return new Ps(Tn)}/**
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
 */var Os=class{constructor(e){this._methodName=e}};/**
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
 */var Xn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new J(L.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new J(L.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ce(this._lat,e._lat)||Ce(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Ma(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Xn._jsonSchemaVersion="firestore/geoPoint/1.0",Xn._jsonSchema={type:He("string",Xn._jsonSchemaVersion),latitude:He("number"),longitude:He("number")};/**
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
 */var Ui=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var xs=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};xs.MAX_KEY_VALUE_INSTANCE=null;/**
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
 */var Fs=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};Fs.MIN_KEY_VALUE_INSTANCE=null;/**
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
 */var ut=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};ut.UNAUTHENTICATED=new ut(null),ut.GOOGLE_CREDENTIALS=new ut("google-credentials-uid"),ut.FIRST_PARTY=new ut("first-party-uid"),ut.MOCK_USER=new ut("mock-user");/**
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
 */var Xt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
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
 */var xu=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Fu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(ut.UNAUTHENTICATED))}shutdown(){}},e1=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},ku=class{constructor(e){this.Qt=e,this.currentUser=ut.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){te(this.Kt===void 0,42304);let r=this.qt,s=u=>this.qt!==r?(r=this.qt,t(u)):Promise.resolve(),i=new Xt;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new Xt,e.enqueueRetryable(()=>s(this.currentUser))};let o=()=>{let u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{ee("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),o())};this.Qt.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.Qt.getImmediate({optional:!0});u?c(u):(ee("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Xt)}},0),o()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.qt!==e?(ee("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(te(typeof r.accessToken=="string",31837,{Gt:r}),new xu(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return te(e===null||typeof e=="string",2055,{jt:e}),new ut(e)}},t1=class{constructor(e,t,r){this.zt=e,this.Ht=t,this.Jt=r,this.type="FirstParty",this.user=ut.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},n1=class{constructor(e,t,r){this.zt=e,this.Ht=t,this.Jt=r}getToken(){return Promise.resolve(new t1(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(ut.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Lu=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Mu=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Bt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){te(this.Kt===void 0,3512);let r=i=>{if(i.error!=null)return ee("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let o=i.token!==this.en;return this.en=i.token,ee("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>r(i))};let s=i=>{ee("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):ee("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Lu(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(te(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new Lu(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function B6(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */var r1=class{nn(e){}shutdown(){}};/**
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
 */var Xp="ConnectivityMonitor",Vu=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){ee(Xp,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){ee(Xp,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var pu=null;function s1(){return pu===null?pu=(function(){return 268435456+Math.round(2147483648*Math.random())})():pu++,"0x"+pu.toString(16)}/**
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
 */var IB="RestConnection",Z7={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},i1=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${r}/databases/${s}`,this.In=this.databaseId.database===Tu?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Rn(e,t,r,s,i){let o=s1(),c=this.An(e,t.toUriEncodedString());ee(IB,`Sending RPC '${e}' ${o}:`,c,r);let u={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(u,s,i);let{host:l}=new URL(c),h=qn(l);return this.dn(e,c,u,r,h).then(d=>(ee(IB,`Received RPC '${e}' ${o}: `,d),d),d=>{throw en(IB,`RPC '${e}' ${o} failed with error: `,d,"url: ",c,"request:",r),d})}fn(e,t,r,s,i,o){return this.Rn(e,t,r,s,i)}Vn(e,t,r){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Yi})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let r=Z7[e],s=`${this.Tn}/v1/${t}:${r}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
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
 */var o1=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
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
 */var Dt="WebChannelConnection",Yo=(n,e,t)=>{n.listen(e,r=>{try{t(r)}catch(s){setTimeout(()=>{throw s},0)}})},Uu=class n extends i1{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!n.Bn){let e=lB();Yo(e,uB.STAT_EVENT,t=>{t.stat===nu.PROXY?ee(Dt,"STAT_EVENT: detected buffering proxy"):t.stat===nu.NOPROXY&&ee(Dt,"STAT_EVENT: detected no buffering proxy")}),n.Bn=!0}}dn(e,t,r,s,i){let o=s1();return new Promise((c,u)=>{let l=new aB;l.setWithCredentials(!0),l.listenOnce(cB.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case jo.NO_ERROR:let d=l.getResponseJson();ee(Dt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(d)),c(d);break;case jo.TIMEOUT:ee(Dt,`RPC '${e}' ${o} timed out`),u(new J(L.DEADLINE_EXCEEDED,"Request time out"));break;case jo.HTTP_ERROR:let m=l.getStatus();if(ee(Dt,`RPC '${e}' ${o} failed with status:`,m,"response text:",l.getResponseText()),m>0){let C=l.getResponseJson();Array.isArray(C)&&(C=C[0]);let p=C?.error;if(p&&p.status&&p.message){let T=(function(H){let M=H.toLowerCase().replace(/_/g,"-");return Object.values(L).indexOf(M)>=0?M:L.UNKNOWN})(p.status);u(new J(T,p.message))}else u(new J(L.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new J(L.UNAVAILABLE,"Connection failed."));break;default:se(9055,{Ln:e,streamId:o,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{ee(Dt,`RPC '${e}' ${o} completed.`)}});let h=JSON.stringify(s);ee(Dt,`RPC '${e}' ${o} sending request:`,s),l.send(t,"POST",h,r,15)})}kn(e,t,r){let s=s1(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Vn(c.initMessageHeaders,t,r),c.encodeInitMessageHeaders=!0;let l=i.join("");ee(Dt,`Creating RPC '${e}' stream ${s}: ${l}`,c);let h=o.createWebChannel(l,c);this.Qn(h);let d=!1,m=!1,C=new o1({mn:p=>{m?ee(Dt,`Not sending because RPC '${e}' stream ${s} is closed:`,p):(d||(ee(Dt,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),ee(Dt,`RPC '${e}' stream ${s} sending:`,p),h.send(p))},pn:()=>h.close()});return Yo(h,ui.EventType.OPEN,()=>{m||(ee(Dt,`RPC '${e}' stream ${s} transport opened.`),C.Dn())}),Yo(h,ui.EventType.CLOSE,()=>{m||(m=!0,ee(Dt,`RPC '${e}' stream ${s} transport closed`),C.Fn(),this.qn(h))}),Yo(h,ui.EventType.ERROR,p=>{m||(m=!0,en(Dt,`RPC '${e}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),C.Fn(new J(L.UNAVAILABLE,"The operation could not be completed")))}),Yo(h,ui.EventType.MESSAGE,p=>{if(!m){let T=p.data[0];te(!!T,16349);let N=T,H=N?.error||N[0]?.error;if(H){ee(Dt,`RPC '${e}' stream ${s} received error:`,H);let M=H.status,q=(function(Y){let b=Ke[Y];if(b!==void 0)return X3(b)})(M),K=H.message;M==="NOT_FOUND"&&K.includes("database")&&K.includes("does not exist")&&K.includes(this.databaseId.database)&&en(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),q===void 0&&(q=L.INTERNAL,K="Unknown error status: "+M+" with message "+H.message),m=!0,C.Fn(new J(q,K)),h.close()}else ee(Dt,`RPC '${e}' stream ${s} received:`,T),C.On(T)}}),n.Nn(),setTimeout(()=>{C.Cn()},0),C}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,r){super.Vn(e,t,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return hB()}};/**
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
 */function X7(n){return new Uu(n)}Uu.Bn=!1;var _a=class{constructor(e,t,r=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=r,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),r=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-r);s>0&&ee("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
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
 */var e3="PersistentStream",Gu=class{constructor(e,t,r,s,i,o,c,u){this.Kn=e,this.tr=r,this.nr=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new _a(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===L.RESOURCE_EXHAUSTED?(rr(t.toString()),rr("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===L.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.rr===t&&this.dr(r,s)},r=>{e(()=>{let s=new J(L.UNKNOWN,"Fetching auth token failed: "+r.message);return this.mr(s)})})}dr(e,t){let r=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{r(()=>this.listener.gn())}),this.stream.wn(()=>{r(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{r(()=>this.mr(s))}),this.stream.onMessage(s=>{r(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return ee(e3,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(ee(e3,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},a1=class extends Gu{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=G7(this.serializer,e),r=(function(i){if(!("targetChange"in i))return he.min();let o=i.targetChange;return o.targetIds&&o.targetIds.length?he.min():o.readTime?qt(o.readTime):he.min()})(e);return this.listener.yr(t,r)}wr(e){let t={};t.database=XB(this.serializer),t.addTarget=(function(i,o){let c,u=o.target;if(c=ps(u)?{pipelineQuery:z7(i,u)}:$3(u)?{documents:q7(i,u)}:{query:j7(i,u).$t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=YB(i,o.resumeToken);let l=$B(i,o.expectedCount);l!==null&&(c.expectedCount=l)}else if(o.snapshotVersion.compareTo(he.min())>0){c.readTime=ra(i,o.snapshotVersion.toTimestamp());let l=$B(i,o.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let r=K7(this.serializer,e);r&&(t.labels=r),this.Pr(t)}br(e){let t={};t.database=XB(this.serializer),t.removeTarget=e,this.Pr(t)}},c1=class extends Gu{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return te(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,te(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){te(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=H7(e.writeResults,e.commitTime),r=qt(e.commitTime);return this.listener.Cr(r,t)}Fr(){let e={};e.database=XB(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>o6(this.serializer,r))};this.Pr(t)}};/**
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
 */var u1=class{},l1=class extends u1{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new J(L.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,r,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Rn(e,ZB(t,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new J(L.UNKNOWN,i.toString())})}fn(e,t,r,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.fn(e,ZB(t,r),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new J(L.UNKNOWN,o.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function e9(n,e,t,r){return new l1(n,e,t,r)}/**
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
 */var t9="ComponentProvider",t3=new Map;function n9(n,e,t,r,s){return new RB(n,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,B6(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,r,s._customHeaders,s.grpcFlowControlWindow)}/**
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
 */var n3={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},d6=41943040,Yt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};Yt.DEFAULT_COLLECTION_PERCENTILE=10,Yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Yt.DEFAULT=new Yt(d6,Yt.DEFAULT_COLLECTION_PERCENTILE,Yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Yt.DISABLED=new Yt(-1,0,0);/**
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
 */var Gi=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.Nr(r),this.Br=r=>t.writeSequenceNumber(r))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Gi.Lr=-1;/**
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
 */var r9="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",h1=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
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
 */async function Zi(n){if(n.code!==L.FAILED_PRECONDITION||n.message!==r9)throw n;ee("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var j=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&se(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&t()},u=>r(u))}),o=!0,i===s&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(s=>s?n.resolve(s):r());return t}static forEach(e,t){let r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new n((r,s)=>{let i=e.length,o=new Array(i),c=0;for(let u=0;u<i;u++){let l=u;t(e[l]).next(h=>{o[l]=h,++c,c===i&&r(o)},h=>s(h))}})}static doWhile(e,t){return new n((r,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}};/**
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
 */function s9(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Xi(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var r3="LruGarbageCollector",i9=1048576;function s3([n,e],[t,r]){let s=Ce(n,t);return s===0?Ce(e,r):s}var B1=class{constructor(e){this.ui=e,this.buffer=new et(s3),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();s3(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},d1=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){ee(r3,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Xi(t)?ee(r3,"Ignoring IndexedDB error during garbage collection: ",t):await Zi(t)}await this.Ti(3e5)})}},f1=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return j.resolve(Gi.Lr);let r=new B1(t);return this.Pi.forEachTarget(e,s=>r.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>r.Ei(s))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Pi.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(ee("LruGarbageCollector","Garbage collection skipped; disabled"),j.resolve(n3)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(ee("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),n3):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let r,s,i,o,c,u,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(ee("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,o=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(r=d,c=Date.now(),this.removeTargets(e,r,t))).next(d=>(i=d,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(d=>(l=Date.now(),di()<=Ee.DEBUG&&ee("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${d} documents in `+(l-u)+`ms
Total Duration: ${l-h}ms`),j.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function o9(n,e){return new f1(n,e)}/**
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
 */var f6="firestore.googleapis.com",i3=!0,Hu=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new J(L.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=f6,this.ssl=i3}else this.host=e.host,this.ssl=e.ssl??i3;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=d6;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<i9)throw new J(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(y3("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=B6(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new J(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new J(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new J(L.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new J(L.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(r,s){if(r===s)return!0;if(!r||!s)return!1;let i=Object.keys(r),o=Object.keys(s);if(i.length!==o.length)return!1;for(let c of i)if(r[c]!==s[c])return!1;return!0})(this._customHeaders,e._customHeaders)}},yl=class{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Hu({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new J(L.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new J(L.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Hu(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Fu;switch(r.type){case"firstParty":return new n1(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new J(L.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=t3.get(t);r&&(ee(t9,"Removing Datastore"),t3.delete(t),r.terminate())})(this),Promise.resolve()}};function p6(n,e,t,r={}){n=Kt(n,yl);let s=qn(e),i=n._getSettings(),o={...i,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;s&&yo(`https://${c}`),i.host!==f6&&i.host!==c&&en("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...i,host:c,ssl:s,emulatorOptions:r};if(!Hn(u,o)&&(n._setSettings(u),r.mockUserToken)){let l,h;if(typeof r.mockUserToken=="string")l=r.mockUserToken,h=ut.MOCK_USER;else{l=i4(r.mockUserToken,n._app?.options.projectId);let d=r.mockUserToken.sub||r.mockUserToken.user_id;if(!d)throw new J(L.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new ut(d)}n._authCredentials=new e1(new xu(l,h))}}/**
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
 */var Pn=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},qe=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new er(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Ma(t,n._jsonSchema))return new n(e,r||null,new ie(be.fromString(t.referencePath)))}};qe._jsonSchemaVersion="firestore/documentReference/1.0",qe._jsonSchema={type:He("string",qe._jsonSchemaVersion),referencePath:He("string")};var er=class n extends Pn{constructor(e,t,r){super(e,t,Ha(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new qe(this.firestore,null,new ie(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Mt(n,e,...t){if(n=Ne(n),_3("collection","path",e),n instanceof yl){let r=be.fromString(e,...t);return Pp(r),new er(n,null,r)}{if(!(n instanceof qe||n instanceof er))throw new J(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(be.fromString(e,...t));return Pp(r),new er(n.firestore,null,r)}}function Qe(n,e,...t){if(n=Ne(n),arguments.length===1&&(e=Di.newId()),_3("doc","path",e),n instanceof yl){let r=be.fromString(e,...t);return Np(r),new qe(n,null,new ie(r))}{if(!(n instanceof qe||n instanceof er))throw new J(L.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(be.fromString(e,...t));return Np(r),new qe(n.firestore,n instanceof er?n.converter:null,new ie(r))}}/**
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
 */var Hi=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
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
 */var jt=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ma(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new J(L.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};jt._jsonSchemaVersion="firestore/vectorValue/1.0",jt._jsonSchema={type:He("string",jt._jsonSchemaVersion),vectorValues:He("object")};/**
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
 */var a9=/^__.*__$/,p1=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Nn(e,this.data,this.fieldMask,t,this.fieldTransforms):new As(e,this.data,t,this.fieldTransforms)}},qu=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Nn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function m6(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw se(40011,{dataSource:n})}}var m1=class n{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Ju(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(m6(this.dataSource)&&a9.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},g1=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||_l(e)}createContext(e,t,r,s=!1){return new m1({dataSource:e,methodName:t,targetDoc:r,path:Ft.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function wl(n){let e=n._freezeSettings(),t=_l(n._databaseId);return new g1(n._databaseId,!!e.ignoreUndefinedProperties,t)}function xf(n,e,t,r,s,i={}){let o=n.createContext(i.merge||i.mergeFields?2:0,e,t,s);Ff("Data must be an object, but it was:",o,r);let c=_6(r,o),u,l;if(i.merge)u=new Zt(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){let h=[];for(let d of i.mergeFields){let m=cr(e,d,t);if(!o.contains(m))throw new J(L.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);D6(h,m)||h.push(m)}u=new Zt(h),l=o.fieldTransforms.filter(d=>u.covers(d.field))}else u=null,l=o.fieldTransforms;return new p1(new It(c),u,l)}var ju=class n extends Os{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var C1=class n extends Os{_toFieldTransform(e){return new FB(e.path,new Is)}isEqual(e){return e instanceof n}};function g6(n,e,t,r){let s=n.createContext(1,e,t);Ff("Data must be an object, but it was:",s,r);let i=[],o=It.empty();Gr(r,(u,l)=>{let h=kf(e,u,t);l=Ne(l);let d=s.childContextForFieldPath(h);if(l instanceof ju)i.push(h);else{let m=Or(l,d);m!=null&&(i.push(h),o.set(h,m))}});let c=new Zt(i);return new qu(o,c,s.fieldTransforms)}function C6(n,e,t,r,s,i){let o=n.createContext(1,e,t),c=[cr(e,r,t)],u=[s];if(i.length%2!=0)throw new J(L.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(cr(e,i[m])),u.push(i[m+1]);let l=[],h=It.empty();for(let m=c.length-1;m>=0;--m)if(!D6(l,c[m])){let C=c[m],p=u[m];p=Ne(p);let T=o.childContextForFieldPath(C);if(p instanceof ju)l.push(C);else{let N=Or(p,T);N!=null&&(l.push(C),h.set(C,N))}}let d=new Zt(l);return new qu(h,d,o.fieldTransforms)}function E6(n,e,t,r=!1){return Or(t,n.createContext(r?4:3,e))}function Or(n,e,t){if(w6(n=Ne(n)))return Ff("Unsupported field value:",e,n),_6(n,e);if(n instanceof Os)return(function(s,i){if(!m6(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let o=[],c=0;for(let u of s){let l=Or(u,i.childContextForArray(c));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),c++}return{arrayValue:{values:o}}})(n,e)}return(function(s,i,o){if((s=Ne(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return gl(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let c=ke.fromDate(s);return{timestampValue:ra(i.serializer,c)}}if(s instanceof ke){let c=new ke(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:ra(i.serializer,c)}}if(y6(s)){let c=ke.fromInstant(s),u=new ke(c.seconds,1e3*Math.floor(c.nanoseconds/1e3));return{timestampValue:ra(i.serializer,u)}}if(s instanceof Xn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof un)return s.subtype===0?{bytesValue:YB(i.serializer,s._byteString)}:(function(u,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[Si]:{bytesValue:YB(u,Fe.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof qe){let c=i.databaseId,u=s.firestore._databaseId;if(!u.isEqual(c))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${c.projectId}/${c.database}`);return{referenceValue:Of(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof jt)return(function(u,l){let h=u instanceof jt?u.toArray():u;return{mapValue:{fields:{[pl]:{stringValue:ml},[ws]:{arrayValue:{values:h.map(m=>{if(typeof m!="number")throw l.createError("VectorValues must only contain numeric values.");return Sf(l.serializer,m)})}}}}}})(s,i);if(s instanceof Hi)return(function(u){return{mapValue:{fields:{[bn]:{mapValue:{fields:{[vi]:{stringValue:u.pattern},[Ai]:{stringValue:u.options}}}}}}}})(s);if(s instanceof Li)return(function(u){return{mapValue:{fields:{[Ds]:{stringValue:u.value}}}}})(s);if(s instanceof Ui)return(function(u){return{mapValue:{fields:{[Hr]:_i(u.value)}}}})(s);if(s instanceof Vi)return(function(u){return{mapValue:{fields:{[ir]:{stringValue:u.stringValue}}}}})(s);if(s instanceof Mi)return(function(u){return{mapValue:{fields:{[Yn]:{mapValue:{fields:{[ca]:_i(u.seconds),[ua]:_i(u.increment)}}}}}}})(s);if(s instanceof Fs)return(function(){return{mapValue:{fields:{[bf]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof xs)return(function(){return{mapValue:{fields:{[Ga]:{nullValue:"NULL_VALUE"}}}}})();if(l6(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${La(s)}`)})(n,e)}function _6(n,e){let t={};return E3(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Gr(n,(r,s)=>{let i=Or(s,e.childContextForField(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function y6(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function w6(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ke||n instanceof Xn||n instanceof un||n instanceof qe||n instanceof Os||n instanceof jt||n instanceof Fs||n instanceof xs||n instanceof Ui||n instanceof Vi||n instanceof Hi||n instanceof Li||n instanceof Mi||y6(n)||l6(n))}function Ff(n,e,t){if(!w6(t)||!ka(t)){let r=La(t);throw r==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+r)}}function cr(n,e,t){if((e=Ne(e))instanceof Ps)return e._internalPath;if(typeof e=="string")return kf(n,e);throw Ju("Field path arguments must be of type string or ",n,!1,void 0,t)}var c9=new RegExp("[~\\*/\\[\\]]");function kf(n,e,t){if(e.search(c9)>=0)throw Ju(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Ps(...e.split("."))._internalPath}catch{throw Ju(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Ju(n,e,t,r,s){let i=r&&!r.isEmpty(),o=s!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${r}`),o&&(u+=` in document ${s}`),u+=")"),new J(L.INVALID_ARGUMENT,c+n+u)}function D6(n,e){return n.some(t=>t.isEqual(e))}function I6(n){return typeof n._readUserData=="function"}/**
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
 */var Tt=class n{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let r=It.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let o=e[s],c;i.nestedOptions&&ka(o)?c={mapValue:{fields:new n(i.nestedOptions).getOptionsProto(t,o)}}:o&&(c=Or(o,t)??void 0),c&&r.set(Ft.fromServerFormat(i.serverName),c)}}return r}getOptionsProto(e,t,r){let s=this._getKnownOptions(t,e);if(r){let i=new Map(C3(r,(o,c)=>[Ft.fromServerFormat(c),o!==void 0?Or(o,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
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
 */function u9(n){return typeof n=="object"&&n!==null&&!!("nullValue"in n&&(n.nullValue===null||n.nullValue==="NULL_VALUE")||"booleanValue"in n&&(n.booleanValue===null||typeof n.booleanValue=="boolean")||"integerValue"in n&&(n.integerValue===null||typeof n.integerValue=="number"||typeof n.integerValue=="string")||"doubleValue"in n&&(n.doubleValue===null||typeof n.doubleValue=="number")||"timestampValue"in n&&(n.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(n.timestampValue))||"stringValue"in n&&(n.stringValue===null||typeof n.stringValue=="string")||"bytesValue"in n&&(n.bytesValue===null||n.bytesValue instanceof Uint8Array)||"referenceValue"in n&&(n.referenceValue===null||typeof n.referenceValue=="string")||"geoPointValue"in n&&(n.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(n.geoPointValue))||"arrayValue"in n&&(n.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(n.arrayValue))||"mapValue"in n&&(n.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!ka(t.fields))})(n.mapValue))||"fieldReferenceValue"in n&&(n.fieldReferenceValue===null||typeof n.fieldReferenceValue=="string")||"functionValue"in n&&(n.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(n.functionValue))||"pipelineValue"in n&&(n.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(n.pipelineValue)))}function qr(){return new C1("serverTimestamp")}function T6(n){return new jt(n)}/**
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
 */function z(n){let e;return n instanceof On?n:(e=ka(n)?h9(n):n instanceof Array?B9(n):b6(n,void 0),e)}function TB(n){if(n instanceof On)return n;if(n instanceof jt)return ya(n);if(Array.isArray(n))return ya(T6(n));throw new Error("Unsupported value: "+typeof n)}function Dl(n){return A3(n)?yu(n):z(n)}var On=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new k("add",[this,z(e)],"add")}asBoolean(){if(this instanceof Fr)return this;if(this instanceof qi)return new zu(this);if(this instanceof xr)return new y1(this);if(this instanceof k)return new Ku(this);throw new J("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new k("subtract",[this,z(e)],"subtract")}multiply(e){return new k("multiply",[this,z(e)],"multiply")}divide(e){return new k("divide",[this,z(e)],"divide")}mod(e){return new k("mod",[this,z(e)],"mod")}equal(e){return new k("equal",[this,z(e)],"equal").asBoolean()}notEqual(e){return new k("not_equal",[this,z(e)],"notEqual").asBoolean()}lessThan(e){return new k("less_than",[this,z(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new k("less_than_or_equal",[this,z(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new k("greater_than",[this,z(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new k("greater_than_or_equal",[this,z(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let r=[e,...t].map(s=>z(s));return new k("array_concat",[this,...r],"arrayConcat")}arrayContains(e){return new k("array_contains",[this,z(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new gs(e.map(z),"arrayContainsAll"):e;return new k("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new gs(e.map(z),"arrayContainsAny"):e;return new k("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new k("array_reverse",[this])}arrayLength(){return new k("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new gs(e.map(z),"equalAny"):e;return new k("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new gs(e.map(z),"notEqualAny"):e;return new k("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new k("exists",[this],"exists").asBoolean()}charLength(){return new k("char_length",[this],"charLength")}like(e){return new k("like",[this,z(e)],"like").asBoolean()}regexContains(e){return new k("regex_contains",[this,z(e)],"regexContains").asBoolean()}regexFind(e){return new k("regex_find",[this,z(e)],"regexFind")}regexFindAll(e){return new k("regex_find_all",[this,z(e)],"regexFindAll")}regexMatch(e){return new k("regex_match",[this,z(e)],"regexMatch").asBoolean()}stringContains(e){return new k("string_contains",[this,z(e)],"stringContains").asBoolean()}startsWith(e){return new k("starts_with",[this,z(e)],"startsWith").asBoolean()}endsWith(e){return new k("ends_with",[this,z(e)],"endsWith").asBoolean()}toLower(){return new k("to_lower",[this],"toLower")}toUpper(){return new k("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(z(e)),new k("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(z(e)),new k("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(z(e)),new k("rtrim",t,"rtrim")}type(){return new k("type",[this])}isType(e){return new k("is_type",[this,ya(e)],"isType").asBoolean()}stringConcat(e,...t){let r=[e,...t].map(z);return new k("string_concat",[this,...r],"stringConcat")}stringIndexOf(e){return new k("string_index_of",[this,z(e)],"stringIndexOf")}stringRepeat(e){return new k("string_repeat",[this,z(e)],"stringRepeat")}stringReplaceAll(e,t){return new k("string_replace_all",[this,z(e),z(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new k("string_replace_one",[this,z(e),z(t)],"stringReplaceOne")}concat(e,...t){let r=[e,...t].map(z);return new k("concat",[this,...r],"concat")}reverse(){return new k("reverse",[this],"reverse")}arrayFilter(e,t){return new k("array_filter",[this,z(e),t],"arrayFilter")}arrayTransform(e,t){return new k("array_transform",[this,z(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,r){return new k("array_transform",[this,z(e),z(t),r],"arrayTransformWithIndex")}arraySlice(e,t){let r=[this,z(e)];return t!==void 0&&r.push(z(t)),new k("array_slice",r,"arraySlice")}arrayFirst(){return new k("array_first",[this],"arrayFirst")}arrayFirstN(e){return new k("array_first_n",[this,z(e)],"arrayFirstN")}arrayLast(){return new k("array_last",[this],"arrayLast")}arrayLastN(e){return new k("array_last_n",[this,z(e)],"arrayLastN")}arrayMaximum(){return new k("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new k("maximum_n",[this,z(e)],"arrayMaximumN")}arrayMinimum(){return new k("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new k("minimum_n",[this,z(e)],"arrayMinimumN")}arrayIndexOf(e){return new k("array_index_of",[this,z(e),z("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new k("array_index_of",[this,z(e),z("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new k("array_index_of_all",[this,z(e)],"arrayIndexOfAll")}byteLength(){return new k("byte_length",[this],"byteLength")}ceil(){return new k("ceil",[this])}floor(){return new k("floor",[this])}abs(){return new k("abs",[this])}exp(){return new k("exp",[this])}mapGet(e){return new k("map_get",[this,ya(e)],"mapGet")}mapSet(e,t,...r){let s=[this,z(e),z(t),...r.map(z)];return new k("map_set",s,"mapSet")}mapKeys(){return new k("map_keys",[this],"mapKeys")}mapValues(){return new k("map_values",[this],"mapValues")}mapEntries(){return new k("map_entries",[this],"mapEntries")}getField(e){return new k("get_field",[this,z(e)],"get_field")}count(){return Gt._create("count",[this],"count")}sum(){return Gt._create("sum",[this],"sum")}average(){return Gt._create("average",[this],"average")}minimum(){return Gt._create("minimum",[this],"minimum")}maximum(){return Gt._create("maximum",[this],"maximum")}first(){return Gt._create("first",[this],"first")}last(){return Gt._create("last",[this],"last")}arrayAgg(){return Gt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Gt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Gt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let r=[e,...t];return new k("maximum",[this,...r.map(z)],"logicalMaximum")}logicalMinimum(e,...t){let r=[e,...t];return new k("minimum",[this,...r.map(z)],"minimum")}vectorLength(){return new k("vector_length",[this],"vectorLength")}cosineDistance(e){return new k("cosine_distance",[this,TB(e)],"cosineDistance")}dotProduct(e){return new k("dot_product",[this,TB(e)],"dotProduct")}euclideanDistance(e){return new k("euclidean_distance",[this,TB(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new k("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new k("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new k("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new k("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new k("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new k("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new k("timestamp_add",[this,z(e),z(t)],"timestampAdd")}timestampSubtract(e,t){return new k("timestamp_subtract",[this,z(e),z(t)],"timestampSubtract")}timestampDiff(e,t){return new k("timestamp_diff",[this,Dl(e),z(t)],"timestampDiff")}timestampExtract(e,t){let r=[this,z(e)];return t&&r.push(z(t)),new k("timestamp_extract",r,"timestampExtract")}documentId(){return new k("document_id",[this],"documentId")}parent(){return new k("parent",[this],"parent")}substring(e,t){let r=z(e);return new k("substring",t===void 0?[this,r]:[this,r,z(t)],"substring")}arrayGet(e){return new k("array_get",[this,z(e)],"arrayGet")}isError(){return new k("is_error",[this],"isError").asBoolean()}ifError(e){let t=new k("if_error",[this,z(e)],"ifError");return e instanceof Fr?t.asBoolean():t}isAbsent(){return new k("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new k("map_remove",[this,z(e)],"mapRemove")}mapMerge(e,...t){let r=z(e),s=t.map(z);return new k("map_merge",[this,r,...s],"mapMerge")}pow(e){return new k("pow",[this,z(e)])}trunc(e){return e===void 0?new k("trunc",[this]):new k("trunc",[this,z(e)],"trunc")}round(e){return e===void 0?new k("round",[this]):new k("round",[this,z(e)],"round")}collectionId(){return new k("collection_id",[this])}length(){return new k("length",[this])}ln(){return new k("ln",[this])}sqrt(){return new k("sqrt",[this])}stringReverse(){return new k("string_reverse",[this])}ifAbsent(e){return new k("if_absent",[this,z(e)],"ifAbsent")}ifNull(e){return new k("if_null",[this,z(e)],"ifNull")}coalesce(e,...t){return new k("coalesce",[this,z(e),...t.map(z)],"coalesce")}join(e){return new k("join",[this,z(e)],"join")}log10(){return new k("log10",[this])}arraySum(){return new k("sum",[this])}split(e){return new k("split",[this,z(e)])}timestampTruncate(e,t){let r=[this,z(e)];return t&&r.push(z(t)),new k("timestamp_trunc",r)}ascending(){return d9(this)}descending(){return f9(this)}as(e){return new _1(this,e,"as")}},Gt=class n{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,r){let s=new n(e,t);return s._methodName=r,s}as(e){return new E1(this,e,"as")}over(e){return new D1(this.name,this.params,new w1(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},E1=class{constructor(e,t,r){this.aggregate=e,this.alias=t,this._methodName=r}_readUserData(e){this.aggregate._readUserData(e)}},_1=class{constructor(e,t,r){this.expr=e,this.alias=t,this._methodName=r,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},gs=class extends On{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},xr=class extends On{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new k("geo_distance",[this,z(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function yu(n){return l9(n,"field")}function l9(n,e){return new xr(typeof n=="string"?Tn===n?h6()._internalPath:cr("field",n):n._internalPath,e)}var qi=class n extends On{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new n(e,void 0);return t._protoValue=e,t}_toProto(e){return te(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,u9(this._protoValue)||(this._protoValue=Or(this.value,e))}};function ya(n,e){return b6(n,"constant")}function b6(n,e){let t=new qi(n,e);return typeof n=="boolean"?new zu(t):t}var k=class extends On{constructor(e,t,r,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,r!==void 0&&(this._methodName=r),s!==void 0&&(this._options=s)}get _optionsUtil(){return new Tt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Fr=class n extends On{get _methodName(){return this._expr._methodName}countIf(){return Gt._create("count_if",[this],"countIf")}not(){return new k("not",[this],"not").asBoolean()}conditional(e,t){return new k("conditional",[this,e,t],"conditional")}ifError(e){let t=z(e),r=new k("if_error",[this,t],"ifError");return t instanceof n?r.asBoolean():r}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},Ku=class extends Fr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},zu=class extends Fr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},y1=class extends Fr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function h9(n,e){let t=[];for(let r in n)if(Object.prototype.hasOwnProperty.call(n,r)){let s=n[r];t.push(ya(r)),t.push(z(s))}return new k("map",t,"map")}function B9(n){return(function(t,r){return new k("array",t.map(s=>z(s)),r)})(n,"array")}function d9(n){return new Wu(Dl(n),"ascending","ascending")}function f9(n){return new Wu(Dl(n),"descending","descending")}var Wu=class{constructor(e,t,r){this.expr=e,this.direction=t,this._methodName=r,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Ou(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function bB(n){return n instanceof On}var w1=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(Dl),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(r=>r._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(r=>r._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(bB(t.preceding)&&t.preceding._readUserData(e),bB(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let r={};t.preceding!==void 0&&(r.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(r.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(r.unit=Ou(s)),{mapValue:{fields:r}}}frameBoundToProto(e,t,r){if(typeof t=="number")return gl(e,t);if(A3(t))return Ou(t);if(bB(t))return t._toProto(e);throw new J("invalid-argument",`Invalid window frame bound: '${r}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},D1=class{constructor(e,t=[],r,s){this.name=e,this.params=t,this.window=r,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new I1(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},I1=class{constructor(e,t,r){this.windowFunction=e,this.alias=t,this._methodName=r}_readUserData(e){this.windowFunction._readUserData(e)}};/**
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
 */var At=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},Qu=class extends At{get _name(){return"add_fields"}get _optionsUtil(){return new Tt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.fields)]}}_readUserData(e){super._readUserData(e),kr(this.fields,e)}};var $u=class extends At{get _name(){return"aggregate"}get _optionsUtil(){return new Tt({})}constructor(e,t,r){super(r),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.accumulators),Ea(e,this.groups)]}}_readUserData(e){super._readUserData(e),kr(this.groups,e),kr(this.accumulators,e)}},Yu=class extends At{get _name(){return"distinct"}get _optionsUtil(){return new Tt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.groups)]}}_readUserData(e){super._readUserData(e),kr(this.groups,e)}},ji=class extends At{get _name(){return"collection"}get _optionsUtil(){return new Tt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=p9(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Ji=class extends At{get _name(){return"collection_group"}get _optionsUtil(){return new Tt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var wa=class extends At{get _name(){return"database"}get _optionsUtil(){return new Tt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Da=class extends At{get _name(){return"documents"}get _optionsUtil(){return new Tt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new J(L.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let r=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(r);if(s.size!==r.length)throw new J(L.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=r,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Ki=class extends At{get _name(){return"where"}get _optionsUtil(){return new Tt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),kr(this.condition,e)}};var ur=class extends At{get _name(){return"limit"}get _optionsUtil(){return new Tt({})}constructor(e,t){te(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[gl(e,this.limit)]}}},Zu=class extends At{get _name(){return"offset"}get _optionsUtil(){return new Tt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[gl(e,this.offset)]}}},T1=class extends At{get _name(){return"select"}get _optionsUtil(){return new Tt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Ea(e,this.selections)]}}_readUserData(e){super._readUserData(e),kr(this.selections,e)}},cn=class extends At{get _name(){return"sort"}get _optionsUtil(){return new Tt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),kr(this.orderings,e)}};var b1=class n extends At{get _name(){return"replace_with"}get _optionsUtil(){return new Tt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Ou(n.Si)]}}_readUserData(e){super._readUserData(e),kr(this.map,e)}};b1.Si="full_replace";function p9(n){let e=typeof n=="string"?n:n.path;return e.startsWith("/")?e:"/"+e}function kr(n,e){return I6(n)?n._readUserData(e):Array.isArray(n)?n.forEach(t=>t._readUserData(e)):n instanceof Map?n.forEach(t=>t._readUserData(e)):Object.values(n).forEach(t=>t._readUserData(e)),n}/**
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
 */var v1=class n{constructor(e,t,r,s){this._db=e,this.userDataReader=t,this._userDataWriter=r,this.stages=s}Fi(e,t){let r=this.userDataReader.createContext(3,e);return I6(t)?t._readUserData(r):Array.isArray(t)?t.forEach(s=>s._readUserData(r)):t.forEach(s=>s._readUserData(r)),t}where(e){let t=this.stages.map(r=>r);return this.Fi("where",e),t.push(new Ki(e,{})),new n(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map(r=>r);return t.push(new ur(e,{})),new n(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let r=this.stages.map(s=>s);return"orderings"in e?r.push(new cn(this.Fi("sort",e.orderings),{})):r.push(new cn(this.Fi("sort",[e,...t]),{})),new n(this._db,this.userDataReader,this._userDataWriter,r)}Oi(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}};// Copyright 2024 Google LLC* @license
var pt=class{constructor(e,t,r){this.serializer=e,this.stages=t,this.listenOptions=r,this.isCorePipeline=!0}getPipelineCollection(){return Il(this)}getPipelineCollectionGroup(){return Lf(this)}getPipelineCollectionId(){return m9(this)}getPipelineDocuments(){return A1(this)}getPipelineFlavor(){return(function(t){let r="exact";return t.stages.forEach((s,i)=>{s._name!==Yu.name&&s._name!==$u.name||(r="keyless"),s._name===T1.name&&r==="exact"&&(r="augmented"),s._name===Qu.name&&i<t.stages.length-1&&r==="exact"&&(r="augmented")}),r})(this)}getPipelineSourceType(){return vr(this)}};function vr(n){let e=n.stages[0];return e instanceof ji||e instanceof Ji||e instanceof wa||e instanceof Da?e._name:"unknown"}function Il(n){if(vr(n)==="collection")return n.stages[0].gi}function Lf(n){if(vr(n)==="collection_group")return n.stages[0].collectionId}function m9(n){switch(vr(n)){case"collection":return be.fromString(Il(n)).lastSegment();case"collection_group":return Lf(n);default:return}}function A1(n){if(vr(n)==="documents")return n.stages[0].yi}var R=class n{constructor(e,t){this.type=e,this.value=t}static Mi(){return new n("ERROR",void 0)}static Ni(){return new n("UNSET",void 0)}static Bi(){return new n("NULL",Ri)}static newValue(e){return Ht(e)?new n("NULL",Ri):(function(r){return!!r&&"booleanValue"in r})(e)?new n("BOOLEAN",e):vn(e)?new n("INT",e):An(e)?new n("DOUBLE",e):(function(r){return!!r&&"timestampValue"in r&&!!r.timestampValue})(e)?new n("TIMESTAMP",e):(function(r){return!!r&&"stringValue"in r})(e)?new n("STRING",e):(function(r){return!!r&&"bytesValue"in r})(e)?new n("BYTES",e):e.referenceValue?new n("REFERENCE",e):e.geoPointValue?new n("GEO_POINT",e):Pi(e)?new n("ARRAY",e):OB(e)?new n("VECTOR",e):Cs(e)?new n("MAP",e):new n("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function ia(n){if(!n.Li())return n.value}function v6(n){return n instanceof Fr?n._expr:n}function ue(n){if((n=v6(n))instanceof xr)return new S1(n);if(n instanceof qi)return new R1(n);if(n instanceof gs)return new N1(n);if(n instanceof k){if(n.name==="add")return new P1(n);if(n.name==="subtract")return new O1(n);if(n.name==="multiply")return new x1(n);if(n.name==="divide")return new F1(n);if(n.name==="mod")return new k1(n);if(n.name==="and")return new L1(n);if(n.name==="equal")return new $1(n);if(n.name==="not_equal")return new Y1(n);if(n.name==="less_than")return new Z1(n);if(n.name==="less_than_or_equal")return new X1(n);if(n.name==="greater_than")return new ed(n);if(n.name==="greater_than_or_equal")return new td(n);if(n.name==="array_concat")return new nd(n);if(n.name==="array_reverse")return new rd(n);if(n.name==="array_contains")return new sd(n);if(n.name==="array_contains_all")return new id(n);if(n.name==="array_contains_any")return new od(n);if(n.name==="array_length")return new ad(n);if(n.name==="array_element")return new cd(n);if(n.name==="equal_any")return new Xu(n);if(n.name==="not_equal_any")return new U1(n);if(n.name==="is_nan")return new G1(n);if(n.name==="is_not_nan")return new H1(n);if(n.name==="is_null")return new q1(n);if(n.name==="is_not_null")return new j1(n);if(n.name==="is_error")return new J1(n);if(n.name==="exists")return new K1(n);if(n.name==="not")return new zi(n);if(n.name==="or")return new M1(n);if(n.name==="xor")return new V1(n);if(n.name==="conditional")return new z1(n);if(n.name==="maximum")return new W1(n);if(n.name==="minimum")return new Q1(n);if(n.name==="reverse")return new ud(n);if(n.name==="replace_first")return new ld(n);if(n.name==="replace_all")return new hd(n);if(n.name==="char_length")return new Bd(n);if(n.name==="byte_length")return new dd(n);if(n.name==="like")return new fd(n);if(n.name==="regex_contains")return new pd(n);if(n.name==="regex_match")return new md(n);if(n.name==="string_contains")return new gd(n);if(n.name==="starts_with")return new Cd(n);if(n.name==="ends_with")return new Ed(n);if(n.name==="to_lower")return new _d(n);if(n.name==="to_upper")return new yd(n);if(n.name==="trim")return new wd(n);if(n.name==="string_concat")return new Dd(n);if(n.name==="map_get")return new Id(n);if(n.name==="cosine_distance")return new Td(n);if(n.name==="dot_product")return new bd(n);if(n.name==="euclidean_distance")return new vd(n);if(n.name==="vector_length")return new Ad(n);if(n.name==="unix_micros_to_timestamp")return new Sd(n);if(n.name==="timestamp_to_unix_micros")return new Pd(n);if(n.name==="unix_millis_to_timestamp")return new Rd(n);if(n.name==="timestamp_to_unix_millis")return new Od(n);if(n.name==="unix_seconds_to_timestamp")return new Nd(n);if(n.name==="timestamp_to_unix_seconds")return new xd(n);if(n.name==="timestamp_add")return new Fd(n);if(n.name==="timestamp_subtract")return new kd(n)}throw new Error(`Unknown Expr : ${n}`)}var S1=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Tn)return R.newValue({referenceValue:Ca(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return R.newValue({timestampValue:_u(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return R.newValue({timestampValue:_u(e.serializer,t.createTime)});let r=t.data.field(this.expr._fieldPath);return r?fl(r)?R.newValue((function(i,o){if(i.serverTimestampBehavior==="estimate")return{timestampValue:_u(i.serializer,he.fromTimestamp(Ti(o)))};if(i.serverTimestampBehavior==="previous"){let c=Va(o);if(c)return c}return{nullValue:"NULL_VALUE"}})(e,r)):R.newValue(r):R.Ni()}},R1=class{constructor(e){this.expr=e}evaluate(e,t){return R.newValue(this.expr._getValue())}},N1=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.fi.map(s=>ue(s).evaluate(e,t));return r.some(s=>s.Li())?R.Mi():R.newValue({arrayValue:{values:r.map(s=>s.value)}})}};function mt(n){return An(n)?Number(n.doubleValue):Number(n.integerValue)}function xn(n){return BigInt(n.integerValue)}var g9=BigInt("0x7fffffffffffffff"),C9=-BigInt("0x8000000000000000"),ks=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length>=2,24778);let r=ue(this.expr.params[0]).evaluate(e,t),s=ue(this.expr.params[1]).evaluate(e,t),i=this.Ui(r,s);for(let o of this.expr.params.slice(2)){let c=ue(o).evaluate(e,t);i=this.Ui(i,c)}return i}Ui(e,t){if(e.Li()||t.Li())return R.Mi();if(e.$i()||t.$i())return R.Bi();let r=e.value,s=t.value;if(!An(r)&&!vn(r)||!An(s)&&!vn(s))return R.Mi();if(An(r)||An(s)){let i=this.ki(r,s);return i?R.newValue(i):R.Mi()}if(vn(r)&&vn(s)){let i=this.Qi(r,s);return i===void 0?R.Mi():typeof i=="number"?R.newValue({doubleValue:i}):i<C9||i>g9?R.Mi():R.newValue({integerValue:`${i}`})}return R.Mi()}};function lr(n,e){return We(n)!==We(e)?"TYPE_MISMATCH":ht(n)||ht(e)?"NOT_EQ":Ht(n)&&Ht(e)?"EQ":Ht(n)||Ht(e)?"NULL":Pi(n)&&Pi(e)?(function(r,s){if(r.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let o=0;o<(r.values?.length??0);o++){let c=r.values[o],u=s.values[o];switch(lr(c,u)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:se(44609,{qi:c,Ki:u})}}return i?"NULL":"EQ"})(n.arrayValue,e.arrayValue):OB(n)&&OB(e)||Cs(n)&&Cs(e)?(function(r,s){let i=r.fields||{},o=s.fields||{};if(ys(i)!==ys(o))return"NOT_EQ";let c=!1;for(let u in i)if(i.hasOwnProperty(u)){if(o[u]===void 0)return"NOT_EQ";switch(lr(i[u],o[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":c=!0}}return c?"NULL":"EQ"})(n.mapValue,e.mapValue):(function(r,s){return tn(r,s,{xe:!1,be:!0,Se:!0})})(n,e)?"EQ":"NOT_EQ"}var P1=class extends ks{Qi(e,t){return xn(e)+xn(t)}ki(e,t){return{doubleValue:mt(e)+mt(t)}}},O1=class extends ks{constructor(e){super(e),this.expr=e}Qi(e,t){return xn(e)-xn(t)}ki(e,t){return{doubleValue:mt(e)-mt(t)}}},x1=class extends ks{constructor(e){super(e),this.expr=e}Qi(e,t){return xn(e)*xn(t)}ki(e,t){return{doubleValue:mt(e)*mt(t)}}},F1=class extends ks{constructor(e){super(e),this.expr=e}Qi(e,t){let r=xn(t);if(r!==BigInt(0))return xn(e)/r}ki(e,t){let r=mt(t);return r===0?{doubleValue:bi(r)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:mt(e)/r}}},k1=class extends ks{constructor(e){super(e),this.expr=e}Qi(e,t){let r=xn(t);if(r!==BigInt(0))return xn(e)%r}ki(e,t){let r=mt(t);if(r!==0)return{doubleValue:mt(e)%r}}},L1=class{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=ue(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(!o.value?.booleanValue)return R.newValue(lt);break;case"NULL":s=!0;break;default:r=!0}}return r?R.Mi():s?R.Bi():R.newValue(kt)}},zi=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,9634);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return R.newValue({booleanValue:!r.value?.booleanValue});case"NULL":return R.Bi();default:return R.Mi()}}},M1=class{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=ue(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(o.value?.booleanValue)return R.newValue(kt);break;case"NULL":s=!0;break;default:r=!0}}return r?R.Mi():s?R.Bi():R.newValue(lt)}},V1=class n{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=ue(i).evaluate(e,t);switch(o.type){case"BOOLEAN":r=n.xor(r,!!o.value?.booleanValue);break;case"NULL":s=!0;break;default:return R.Mi()}}return s?R.Bi():R.newValue({booleanValue:r})}static xor(e,t){return(e||t)&&!(e&&t)}},Xu=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,55094);let r=!1,s=ue(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":r=!0;break;case"ERROR":case"UNSET":return R.Mi()}let i=ue(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return R.Mi()}if(r)return R.Bi();for(let o of i.value?.arrayValue?.values??[])switch(Ht(s.value)&&Ht(o)?"EQ":lr(s.value,o)){case"EQ":return R.newValue(kt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:se(44608,{value:s.value,candidate:o})}return r?R.Bi():R.newValue(lt)}},U1=class{constructor(e){this.expr=e}evaluate(e,t){return new zi(new k("not",[new k("equal_any",this.expr.params)])).evaluate(e,t)}},G1=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,23322);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return R.newValue(lt);case"DOUBLE":return R.newValue({booleanValue:isNaN(mt(r.value))});case"NULL":return R.Bi();default:return R.Mi()}}},H1=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,50406),new zi(new k("not",[new k("is_nan",this.expr.params)])).evaluate(e,t)}},q1=class{constructor(e){this.expr=e}evaluate(e,t){switch(te(this.expr.params.length===1,23123),ue(this.expr.params[0]).evaluate(e,t).type){case"NULL":return R.newValue(kt);case"UNSET":case"ERROR":return R.Mi();default:return R.newValue(lt)}}},j1=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,23167),new zi(new k("not",[new k("is_null",this.expr.params)])).evaluate(e,t)}},J1=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,5228),ue(this.expr.params[0]).evaluate(e,t).type==="ERROR"?R.newValue(kt):R.newValue(lt)}},K1=class{constructor(e){this.expr=e}evaluate(e,t){switch(te(this.expr.params.length===1,6877),ue(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return R.Mi();case"UNSET":return R.newValue(lt);default:return R.newValue(kt)}}},z1=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===3,11706);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return r.value?.booleanValue?ue(this.expr.params[1]).evaluate(e,t):ue(this.expr.params[2]).evaluate(e,t);case"NULL":return ue(this.expr.params[2]).evaluate(e,t);default:return R.Mi()}}},W1=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(i=>ue(i).evaluate(e,t)),s;for(let i of r)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Lt(i.value,s.value)>0?i:s}return s===void 0?R.Bi():s}},Q1=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(i=>ue(i).evaluate(e,t)),s;for(let i of r)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Lt(i.value,s.value)<0?i:s}return s===void 0?R.Bi():s}},Lr=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ERROR":case"UNSET":return R.Mi()}let s=ue(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return R.Mi()}return this.Wi(r,s)}},$1=class extends Lr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return R.newValue(kt);if(e.$i()||t.$i()||ht(e.value)||ht(t.value)||We(e.value)!==We(t.value))return R.newValue(lt);switch(lr(e.value,t.value)){case"EQ":return R.newValue(kt);case"NOT_EQ":return R.newValue(lt);case"NULL":return R.Bi();default:se(44615,{left:e,right:t})}}},Y1=class extends Lr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(lr(e.value,t.value)){case"EQ":return R.newValue(lt);case"NOT_EQ":case"TYPE_MISMATCH":return R.newValue(kt);case"NULL":return R.Bi();default:se(44614,{left:e,right:t})}}},Z1=class extends Lr{constructor(e){super(e),this.expr=e}Wi(e,t){return We(e.value)!==We(t.value)||ht(e.value)||ht(t.value)?R.newValue(lt):R.newValue({booleanValue:Lt(e.value,t.value)<0})}},X1=class extends Lr{constructor(e){super(e),this.expr=e}Wi(e,t){return We(e.value)!==We(t.value)||ht(e.value)||ht(t.value)?R.newValue(lt):lr(e.value,t.value)==="EQ"?R.newValue(kt):R.newValue({booleanValue:Lt(e.value,t.value)<0})}},ed=class extends Lr{constructor(e){super(e),this.expr=e}Wi(e,t){return We(e.value)!==We(t.value)||ht(e.value)||ht(t.value)?R.newValue(lt):R.newValue({booleanValue:Lt(e.value,t.value)>0})}},td=class extends Lr{constructor(e){super(e),this.expr=e}Wi(e,t){return We(e.value)!==We(t.value)||ht(e.value)||ht(t.value)?R.newValue(lt):lr(e.value,t.value)==="EQ"?R.newValue(kt):R.newValue({booleanValue:Lt(e.value,t.value)>0})}},nd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},rd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,216);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return R.Bi();case"ARRAY":{let s=r.value.arrayValue?.values??[];return R.newValue({arrayValue:{values:[...s].reverse()}})}default:return R.Mi()}}},sd=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===2,52884),new Xu(new k("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},id=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,1392);let r=!1,s=ue(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return R.Mi()}let i=ue(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return R.Mi()}if(r)return R.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of o){let l=!1;r=!1;for(let h of c){switch(Ht(u)&&Ht(h)?"EQ":lr(u,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:se(44613,{value:h,search:u})}if(l)break}if(!l)return R.newValue(lt)}return R.newValue(kt)}},od=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,2680);let r=!1,s=ue(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return R.Mi()}let i=ue(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return R.Mi()}if(r)return R.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of c)for(let l of o)switch(Ht(u)&&Ht(l)?"EQ":lr(u,l)){case"EQ":return R.newValue(kt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:se(60403,{value:u,search:l})}return r?R.Bi():R.newValue(lt)}},ad=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,38605);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return R.Bi();case"ARRAY":return R.newValue({integerValue:`${r.value?.arrayValue?.values?.length??0}`});default:return R.Mi()}}},cd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},ud=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,1508);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return R.Bi();case"BYTES":{let s=r.value?.bytesValue;if(typeof s=="string"){let i=Fe.fromBase64String(s).toUint8Array();return i.reverse(),R.newValue({bytesValue:Fe.fromUint8Array(i).toBase64()})}return R.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=r.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),o=Array.from(i,c=>c.segment).reverse();return R.newValue({stringValue:o.join("")})}default:return R.Mi()}}},ld=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},hd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Bd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,19400);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return R.Bi();case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=o.codePointAt(u+1);h!==void 0&&h>=56320&&h<=57343?(c+=1,u++):c+=1}else c+=1;else c+=1;else{if(!(l<=1114111))return;c+=1,u++}}return c})(r.value.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}default:return R.Mi()}}},dd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,8486);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BYTES":{let s=r.value?.bytesValue;return typeof s=="string"?R.newValue({integerValue:Fe.fromBase64String(s).toUint8Array().length}):R.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=o.codePointAt(u+1);if(h===void 0||!(h>=56320&&h<=57343))return;c+=4,u++}}else if(l<=127)c+=1;else if(l<=2047)c+=2;else if(l<=65535)c+=3;else{if(!(l<=1114111))return;c+=4,u++}}return c})(r.value?.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}case"NULL":return R.Bi();default:return R.Mi()}}},Mr=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let r=!1,s=ue(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":r=!0;break;default:return R.Mi()}let i=ue(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":r=!0;break;default:return R.Mi()}return r?R.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},fd=class extends Mr{Gi(e,t){try{let r=(function(o){let c="";for(let u=0;u<o.length;u++){let l=o.charAt(u);switch(l){case"_":c+=".";break;case"%":c+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":c+="\\"+l;break;default:c+=l}}return"^"+c+"$"})(t),s=Bu.compile(r);return R.newValue({booleanValue:s.matches(e)})}catch(r){return en(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${r}`),R.Mi()}}},pd=class extends Mr{Gi(e,t){try{let r=Bu.compile(t);return R.newValue({booleanValue:r.test(e)})}catch{return en(`Invalid regex pattern found in regex_contains: ${t}, returning error`),R.Mi()}}},md=class extends Mr{Gi(e,t){try{return R.newValue({booleanValue:Bu.compile(t).matches(e)})}catch{return en(`Invalid regex pattern found in regex_match: ${t}, returning error`),R.Mi()}}},gd=class extends Mr{Gi(e,t){return R.newValue({booleanValue:e.includes(t)})}},Cd=class extends Mr{Gi(e,t){return R.newValue({booleanValue:e.startsWith(t)})}},Ed=class extends Mr{Gi(e,t){return R.newValue({booleanValue:e.endsWith(t)})}},_d=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,29079);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return R.newValue({stringValue:r.value?.stringValue?.toLowerCase()});case"NULL":return R.Bi();default:return R.Mi()}}},yd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,60487);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return R.newValue({stringValue:r.value?.stringValue?.toUpperCase()});case"NULL":return R.Bi();default:return R.Mi()}}},wd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,28544);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return R.newValue({stringValue:r.value?.stringValue?.trim()});case"NULL":return R.Bi();default:return R.Mi()}}},Dd=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(o=>ue(o).evaluate(e,t)),s="",i=!1;for(let o of r)switch(o.type){case"STRING":s+=o.value.stringValue;break;case"NULL":i=!0;break;default:return R.Mi()}return i?R.Bi():R.newValue({stringValue:s})}},Id=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,4483);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"UNSET":return R.Ni();case"MAP":break;default:return R.Mi()}let s=ue(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return R.Mi();let i=r.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?R.Ni():R.newValue(i)}},Ia=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let r=!1,s=ue(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":r=!0;break;default:return R.Mi()}let i=ue(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":r=!0;break;default:return R.Mi()}if(r)return R.Bi();let o=xB(s.value),c=xB(i.value);if(o===void 0||c===void 0||o.values?.length!==c.values?.length)return R.Mi();let u=this.ji(o,c);return u===void 0||isNaN(u)?R.Mi():R.newValue({doubleValue:u})}},Td=class extends Ia{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return;let i=0,o=0,c=0;for(let l=0;l<r.length;l++){if(!or(r[l])||!or(s[l]))return;let h=mt(r[l]),d=mt(s[l]);i+=h*d,o+=h*h,c+=d*d}let u=Math.sqrt(o)*Math.sqrt(c);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}},bd=class extends Ia{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return 0;let i=0;for(let o=0;o<r.length;o++){if(!or(r[o])||!or(s[o]))return;i+=mt(r[o])*mt(s[o])}return i}},vd=class extends Ia{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return 0;let i=0;for(let o=0;o<r.length;o++){if(!or(r[o])||!or(s[o]))return;let c=mt(r[o]),u=mt(s[o]);i+=Math.pow(c-u,2)}return Math.sqrt(i)}},Ad=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,39044);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"VECTOR":{let s=xB(r.value);return R.newValue({integerValue:s?.values?.length??0})}case"NULL":return R.Bi();default:return R.Mi()}}},Ta=BigInt(-62135596800),ba=BigInt(253402300799),el=BigInt(1e3),Ar=BigInt(1e6),E9=Ta*el,_9=ba*el+BigInt(999),y9=Ta*Ar,w9=ba*Ar+BigInt(999999);function Mf(n){return n>=y9&&n<=w9}function A6(n){return n>=Ta&&n<=ba}function va(n,e){let t=BigInt(n);return!(t<Ta||t>ba)&&!(e<0||e>=1e9)&&(t!==Ta||e===0)&&!(t===ba&&e>999999999)}function S6(n,e){return e<0?{seconds:n-1,nanos:e+1e9}:{seconds:n,nanos:e}}function Vf(n){return BigInt(n.seconds)*Ar+BigInt(Math.trunc(n.nanoseconds/1e3))}var Aa=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return this.toTimestamp(BigInt(r.value.integerValue));case"NULL":return R.Bi();default:return R.Mi()}}},Sd=class extends Aa{toTimestamp(e){if(!Mf(e))return R.Mi();let t=Number(e/Ar),r=Number(e%Ar*BigInt(1e3)),s=S6(t,r);return t=s.seconds,r=s.nanos,va(t,r)?R.newValue({timestampValue:{seconds:t,nanos:r}}):R.Mi()}},Rd=class extends Aa{toTimestamp(e){if(!(function(o){return o>=E9&&o<=_9})(e))return R.Mi();let t=Number(e/el),r=Number(e%el*BigInt(1e6)),s=S6(t,r);return t=s.seconds,r=s.nanos,va(t,r)?R.newValue({timestampValue:{seconds:t,nanos:r}}):R.Mi()}},Nd=class extends Aa{toTimestamp(e){if(!A6(e))return R.Mi();let t=Number(e);return R.newValue({timestampValue:{seconds:t,nanos:0}})}},Sa=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let r=ue(this.expr.params[0]).evaluate(e,t);switch(r.type){case"TIMESTAMP":break;case"NULL":return R.Bi();default:return R.Mi()}let s=Pf(r.value.timestampValue);return va(s.seconds,s.nanoseconds)?this.zi(s):R.Mi()}},Pd=class extends Sa{zi(e){let t=Vf(e);return Mf(t)?R.newValue({integerValue:`${t.toString()}`}):R.Mi()}},Od=class extends Sa{zi(e){let t=Vf(e),r=t/BigInt(1e3),s=t%BigInt(1e3);return r>BigInt(0)||s===BigInt(0)?R.newValue({integerValue:r.toString()}):R.newValue({integerValue:(r-BigInt(1)).toString()})}},xd=class extends Sa{zi(e){let t=BigInt(e.seconds);return A6(t)?R.newValue({integerValue:t.toString()}):R.Mi()}},tl=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let r=!1,s=ue(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":r=!0;break;default:return R.Mi()}let i=ue(this.expr.params[1]).evaluate(e,t),o;switch(i.type){case"STRING":if(o=(function(M){switch(M){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),o===void 0)return R.Mi();break;case"NULL":r=!0;break;default:return R.Mi()}let c=ue(this.expr.params[2]).evaluate(e,t);switch(c.type){case"INT":break;case"NULL":r=!0;break;default:return R.Mi()}if(r)return R.Bi();let u=BigInt(c.value.integerValue),l;try{switch(o){case"microsecond":l=u;break;case"millisecond":l=u*BigInt(1e3);break;case"second":l=u*BigInt(1e6);break;case"minute":l=u*BigInt(6e7);break;case"hour":l=u*BigInt(36e8);break;case"day":l=u*BigInt(864e8);break;default:return R.Mi()}if(o!=="microsecond"&&u!==BigInt(0)&&l/u!==BigInt(this.Hi(o)))return R.Mi()}catch(H){return en(`Error during timestamp arithmetic: ${H}`),R.Mi()}let h=Pf(s.value.timestampValue);if(!va(h.seconds,h.nanoseconds))return R.Mi();let d=Vf(h),m=this.Ji(d,l);if(!Mf(m))return R.Mi();let C=Number(m/Ar),p=m%Ar,T=Number((p<0?p+Ar:p)*BigInt(1e3)),N=p<0?C-1:C;return va(N,T)?R.newValue({timestampValue:{seconds:N,nanos:T}}):R.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Fd=class extends tl{Ji(e,t){return e+t}},kd=class extends tl{Ji(e,t){return e-t}};/**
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
 */function Ra(n){if((n=v6(n))instanceof xr)return`fld(${n.fieldName})`;if(n instanceof qi)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof qe?`ref(${t.path})`:t instanceof jt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(n.value)})`;if(n instanceof k)return`fn(${n.name},[${n.params.map(Ra).join(",")}])`;if(n.expressionType==="ListOfExpressions")return`list([${n.fi.map(Ra).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(n,null,2)}`)}function D9(n){if(n instanceof Qu)return`${n._name}(${mu(n.fields)})`;if(n instanceof $u){let e=`${n._name}(${mu(n.accumulators)})`;return n.groups.size>0&&(e+=`grouping(${mu(n.groups)})`),e}if(n instanceof Yu)return`${n._name}(${mu(n.groups)})`;if(n instanceof ji)return`${n._name}(${n.gi})`;if(n instanceof Ji)return`${n._name}(${n.collectionId})`;if(n instanceof wa)return`${n._name}()`;if(n instanceof Da)return`${n._name}(${n.yi.sort()})`;if(n instanceof Ki)return`${n._name}(${Ra(n.condition)})`;if(n instanceof ur)return`${n._name}(${n.limit})`;if(n instanceof cn)return`${n._name}(${(function(t){return t.map(r=>`${Ra(r.expr)}${r.direction}`).join(",")})(n.orderings)})`;throw new Error(`Unrecognized stage ${n._name}`)}function mu(n){return`${Array.from(n.entries()).sort().map(([e,t])=>`${e}=${Ra(t)}`).join(",")}`}function tr(n){return n.stages.map(e=>D9(e)).join("|")}function R6(n,e){return tr(n)===tr(e)}function Xe(n){return n instanceof pt}function o3(n){return Xe(n)?tr(n):ta(n)}function N6(n){return Xe(n)?tr(n):(function(t){return`${W3(Rn(t))}|lt:${t.limitType}`})(n)}function Tl(n,e){return n instanceof pt&&e instanceof pt?R6(n,e):!(n instanceof pt&&!(e instanceof pt)||!(n instanceof pt)&&e instanceof pt)&&b7(n,e)}function P6(n){return ps(n)?tr(n):W3(n)}function O6(n,e){return n instanceof pt&&e instanceof pt?R6(n,e):!(n instanceof pt&&!(e instanceof pt)||!(n instanceof pt)&&e instanceof pt)&&Q3(n,e)}function I9(n,e){let t=(function(s){let i=!1,o=[];for(let c of s)if(c instanceof cn)if(i=!0,c.orderings.some(u=>u.expr instanceof xr&&u.expr.fieldName===Tn))o.push(c);else{let u=c.orderings.map(l=>l);u.push(yu(Tn).ascending()),o.push(new cn(u,{}))}else c instanceof ur&&(i||(o.push(new cn([yu(Tn).ascending()],{})),i=!0)),o.push(c);return i||o.push(new cn([yu(Tn).ascending()],{})),o})(n.stages);if(n.userDataReader){let r=n.userDataReader.createContext(3,"toCorePipeline");t.forEach(s=>s._readUserData(r))}return new pt(n.userDataReader.serializer,t,e)}/**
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
 */var Ld=class{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&m7(i,e,r[s])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=ea(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=ea(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=n6();return this.mutations.forEach(s=>{let i=e.get(s.key),o=i.overlayedDocument,c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;let u=G3(o,c);u!==null&&r.set(s.key,u),o.isValidDocument()||o.convertToNoDocument(he.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),_e())}isEqual(e){return this.batchId===e.batchId&&Ii(this.mutations,e.mutations,(t,r)=>Hp(t,r))&&Ii(this.baseMutations,e.baseMutations,(t,r)=>Hp(t,r))}},Md=class n{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){te(e.mutations.length===r.length,58842,{Yi:e.mutations.length,Zi:r.length});let s=(function(){return S7})(),i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new n(e,t,r,s)}};/**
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
 */var x6="";function T9(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=a3(e)),e=b9(n.get(t),e);return a3(e)}function b9(n,e){let t=e,r=n.length;for(let s=0;s<r;s++){let i=n.charAt(s);switch(i){case"\0":t+="";break;case x6:t+="";break;default:t+=i}}return t}function a3(n){return n+x6+""}/**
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
 */var v9="remoteDocuments",F6="owner";var k6="mutationQueues";var L6="mutations";/**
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
 */var M6="documentMutations",A9="remoteDocumentsV14";var V6="remoteDocumentGlobal";var U6="targets";var G6="targetDocuments";var H6="targetGlobal",q6="collectionParents";var j6="clientMetadata";var J6="bundles";var K6="namedQueries";var S9="indexConfiguration";var R9="indexState";var N9="indexEntries";var z6="documentOverlays";var P9="globals";var O9=[k6,L6,M6,v9,U6,F6,H6,G6,j6,V6,q6,J6,K6],Tw=[...O9,z6],x9=[k6,L6,M6,A9,U6,F6,H6,G6,j6,V6,q6,J6,K6,z6],F9=x9,k9=[...F9,S9,R9,N9];var bw=[...k9,P9];/**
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
 */var Vd=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var Wi=class n{constructor(e,t,r,s,i=he.min(),o=he.min(),c=Fe.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var Ud=class{constructor(e){this.es=e}};function L9(n){let e=J7({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?pa(e,e.limit,"L"):e}/**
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
 */var nl=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Oe(e.integerValue));else if("doubleValue"in e){let r=Oe(e.doubleValue);this.ds(r,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(an(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let r=Af(e);if(r===ye.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(r===ye.ge)this.Ss(e.mapValue,t);else if(r===ye.me)this.As(t,999);else if(r===ye.fe)this.As(t,7);else if(r===ye.de){let s=e.mapValue?.fields,i=s?.[Si],o=i?.bytesValue,c=an(o).toUint8Array();if(c[0]===0){let u=c.slice(1);this.As(t,30),t.ys(Fe.fromUint8Array(u)),this.gs(t)}else this.xs(e.mapValue,t)}else if(r===ye.Pe)this.vs(e.mapValue,t);else if(r===ye.Ve)this.Ds(e.mapValue,t);else if(r===ye.Ie)this.Cs(e.mapValue,t);else if(r===ye.Re)this.Fs(e.mapValue,t);else if(r===ye.Ae){let s=parseFloat(e.mapValue.fields[ir].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):se(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),bi(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Oe(e.fields[Hr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=sr(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let r=e.fields||{};this.As(t,55);for(let s of Object.keys(r))this.ps(s,t),this.Is(r[s],t)}Ss(e,t){let r=e.fields||{};this.As(t,53);let s=ws,i=r[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Oe(i)),this.ps(s,t),this.Is(r[s],t)}Ms(e,t){let r=e.values||[];this.As(t,50);for(let s of r)this.Is(s,t)}ws(e,t){this.As(t,37);let r=e.split("/").filter(s=>s.length>0);ie.fromSegments(r.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let r=e.fields||{};r&&this.Os(r[Yn].mapValue,t)}Cs(e,t){this.As(t,43);let r=e.fields||{},s=r[Ds]?.stringValue||"";t.ys(an(s))}xs(e,t){this.As(t,31);let r=e.fields||{},s=r[Si]?.bytesValue||"";t.ys(an(s)),this.gs(t)}vs(e,t){this.As(t,47);let r=e.fields||{},s=r[bn]?.mapValue?.fields||{};s&&(t.Ls(s[vi]?.stringValue||""),t.Ls(s[Ai]?.stringValue||"")),this.gs(t)}};nl.$s=new nl;/**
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
 */var Gd=class{constructor(){this.f_=new Hd}addToCollectionParentIndex(e,t){return this.f_.add(t),j.resolve()}getCollectionParents(e,t){return j.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return j.resolve()}deleteFieldIndex(e,t){return j.resolve()}deleteAllFieldIndexes(e){return j.resolve()}createTargetIndexes(e,t){return j.resolve()}getDocumentsMatchingTarget(e,t){return j.resolve(null)}getIndexType(e,t){return j.resolve(0)}getFieldIndexes(e,t){return j.resolve([])}getNextCollectionGroupToUpdate(e){return j.resolve(null)}getMinOffset(e,t){return j.resolve(Ns.min())}getMinOffsetFromCollectionGroup(e,t){return j.resolve(Ns.min())}updateCollectionGroup(e,t,r){return j.resolve()}updateIndexEntries(e,t){return j.resolve()}},Hd=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new et(be.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new et(be.comparator)).toArray()}};/**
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
 */var vw=new Uint8Array(0);/**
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
 */var Ls=class n{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new n(0)}static j_(){return new n(-1)}};/**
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
function W6(n,e){let t=e;for(let r of n.stages)t=V9({serializer:n.serializer,serverTimestampBehavior:n.listenOptions?.serverTimestampBehavior},r,t);return t}function bl(n,e){return W6(n,[e]).length>0}function M9(n,e){return Xe(n)?bl(n,e):El(n,e)}function V9(n,e,t){if(e instanceof ji)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&`/${c.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Ki)return(function(s,i,o){return o.filter(c=>{let u=ia(ue(i.condition).evaluate(s,c));return u!==void 0&&tn(u,kt)})})(n,e,t);if(e instanceof Ji)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&c.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof wa)return(function(s,i,o){return o.filter(c=>c.isFoundDocument())})(0,0,t);if(e instanceof Da)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&i.wi.has(c.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof ur)return(function(s,i,o){return o.slice(0,i.limit)})(0,e,t);if(e instanceof cn)return(function(s,i,o){let c=i.orderings.map(u=>({no:ue(u.expr),direction:u.direction}));return[...o].sort((u,l)=>{for(let{no:h,direction:d}of c){let m=ia(h.evaluate(s,u)),C=ia(h.evaluate(s,l)),p=Lt(m??Ri,C??Ri);if(p!==0)return d==="ascending"?p:-p}return 0})})(n,e,t);throw new Error(`Unknown stage: ${e._name}`)}function qd(n){let e=(function(r){for(let s=r.stages.length-1;s>=0;s--){let i=r.stages[s];if(i instanceof cn)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(n);return(t,r)=>{for(let s of e){let i=ia(ue(s.expr).evaluate({serializer:n.serializer},t)),o=ia(ue(s.expr).evaluate({serializer:n.serializer},r)),c=Lt(i||Ri,o||Ri);if(c!==0)return s.direction==="ascending"?c:-c}return 0}}function vB(n){for(let e=n.stages.length-1;e>=0;e--){let t=n.stages[e];if(t instanceof ur)return{limit:t.limit}}}/**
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
 */var jd=class{constructor(){this.changes=new ar(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Jt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?j.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var Jd=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var Kd=class{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&ea(r.mutation,s,Zt.empty(),ke.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,_e()).next(()=>r))}getLocalViewOfDocuments(e,t,r=_e()){let s=br();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let o=pi();return i.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let r=br();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,_e()))}populateOverlays(e,t,r){let s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,s){let i=xt(),o=na(),c=(function(){return na()})();return t.forEach((u,l)=>{let h=r.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof Nn)?i=i.insert(l.key,l):h!==void 0?(o.set(l.key,h.mutation.getFieldMask()),ea(h.mutation,l,h.mutation.getFieldMask(),ke.now())):o.set(l.key,Zt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((l,h)=>o.set(l,h)),t.forEach((l,h)=>c.set(l,new Jd(h,o.get(l)??null))),c))}recalculateAndSaveOverlays(e,t){let r=na(),s=new Le((o,c)=>o-c),i=_e();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let l=t.get(u);if(l===null)return;let h=r.get(u)||Zt.empty();h=c.applyToLocalView(l,h),r.set(u,h);let d=(s.get(c.batchId)||_e()).add(u);s=s.insert(c.batchId,d)})}).next(()=>{let o=[],c=s.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,h=u.value,d=n6();h.forEach(m=>{if(!i.has(m)){let C=G3(t.get(m),r.get(m));C!==null&&d.set(m,C),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,l,d))}return j.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return Xe(t)?this.getDocumentsMatchingPipeline(e,t,r,s):I7(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Rf(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{let o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):j.resolve(br()),c=fa,u=i;return o.next(l=>j.forEach(l,(h,d)=>(c<d.largestBatchId&&(c=d.largestBatchId),i.get(h)?j.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{u=u.insert(h,m)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,u,l,_e())).next(h=>({batchId:c,changes:t6(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ie(t)).next(r=>{let s=pi();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){let i=t.collectionGroup,o=pi();return this.indexManager.getCollectionParents(e,i).next(c=>j.forEach(c,u=>{let l=(function(d,m){return new Pr(m,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,r,s).next(h=>{h.forEach((d,m)=>{o=o.insert(d,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>El(t,c)))}getDocumentsMatchingPipeline(e,t,r,s){if(vr(t)==="collection_group"){let i=Lf(t),o=pi();return this.indexManager.getCollectionParents(e,i).next(c=>j.forEach(c,u=>{let l=(function(d,m){let C=d.stages.map(p=>p instanceof Ji?new ji(m.canonicalString(),{}):p);return new pt(d.serializer,C)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,l,r,s).next(h=>{h.forEach((d,m)=>{o=o.insert(d,m)})})}).next(()=>o))}{let i;return this.getOverlaysForPipeline(e,t,r.largestBatchId).next(o=>{switch(i=o,vr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s);case"documents":let c=_e();for(let u of A1(t))c=c.add(ie.fromPath(u));return this.remoteDocumentCache.getEntries(e,c);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new J("invalid-argument",`Invalid pipeline source to execute offline: ${tr(t)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>bl(t,c)))}}retrieveMatchingLocalDocuments(e,t,r){e.forEach((i,o)=>{let c=o.getKey();t.get(c)===null&&(t=t.insert(c,Jt.newInvalidDocument(c)))});let s=pi();return t.forEach((i,o)=>{let c=e.get(i);c!==void 0&&ea(c.mutation,o,Zt.empty(),ke.now()),r(o)&&(s=s.insert(i,o))}),s}getOverlaysForPipeline(e,t,r){switch(vr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,be.fromString(Il(t)),r);case"collection_group":throw new J("invalid-argument",`Unexpected collection group pipeline: ${tr(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,A1(t).map(s=>ie.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,r);default:throw new J("invalid-argument",`Failed to get overlays for pipeline: ${tr(t)}`)}}};/**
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
 */var zd=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return j.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:qt(s.createTime)}})(t)),j.resolve()}getNamedQuery(e,t){return j.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:L9(s.bundledQuery),readTime:qt(s.readTime)}})(t)),j.resolve()}};/**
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
 */var Wd=class{constructor(){this.overlays=new Le(ie.comparator),this.ho=new Map}getOverlay(e,t){return j.resolve(this.overlays.get(t))}getOverlays(e,t){let r=br();return j.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}getAllOverlays(e,t){let r=br();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&r.set(s,i)}),j.resolve(r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.hs(e,t,i)}),j.resolve()}removeOverlaysForBatchId(e,t,r){let s=this.ho.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(r)),j.resolve()}getOverlaysForCollection(e,t,r){let s=br(),i=t.length+1,o=new ie(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return j.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new Le((l,h)=>l-h),o=this.overlays.getIterator();for(;o.hasNext();){let l=o.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>r){let h=i.get(l.largestBatchId);h===null&&(h=br(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let c=br(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((l,h)=>c.set(l,h)),!(c.size()>=s)););return j.resolve(c)}hs(e,t,r){let s=this.overlays.get(r.key);if(s!==null){let o=this.ho.get(s.largestBatchId).delete(r.key);this.ho.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Vd(t,r));let i=this.ho.get(t);i===void 0&&(i=_e(),this.ho.set(t,i)),this.ho.set(t,i.add(r.key))}};/**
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
 */var Qd=class{constructor(){this.sessionToken=Fe.EMPTY_BYTE_STRING}getSessionToken(e){return j.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,j.resolve()}};/**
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
 */var Na=class{constructor(){this.To=new et(ze.Po),this.Io=new et(ze.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let r=new ze(e,t);this.To=this.To.add(r),this.Io=this.Io.add(r)}Ao(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vo(new ze(e,t))}fo(e,t){e.forEach(r=>this.removeReference(r,t))}mo(e){let t=new ie(new be([])),r=new ze(t,e),s=new ze(t,e+1),i=[];return this.Io.forEachInRange([r,s],o=>{this.Vo(o),i.push(o.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new ie(new be([])),r=new ze(t,e),s=new ze(t,e+1),i=_e();return this.Io.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){let t=new ze(e,0),r=this.To.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},ze=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ie.comparator(e.key,t.key)||Ce(e.wo,t.wo)}static Ro(e,t){return Ce(e.wo,t.wo)||ie.comparator(e.key,t.key)}};/**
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
 */var $d=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new et(ze.Po)}checkEmpty(e){return j.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new Ld(i,t,r,s);this.mutationQueue.push(o);for(let c of s)this.bo=this.bo.add(new ze(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return j.resolve(o)}lookupMutationBatch(e,t){return j.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,s=this.xo(r),i=s<0?0:s;return j.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return j.resolve(this.mutationQueue.length===0?Tf:this.ss-1)}getAllMutationBatches(e){return j.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new ze(t,0),s=new ze(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([r,s],o=>{let c=this.So(o.wo);i.push(c)}),j.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new et(Ce);return t.forEach(s=>{let i=new ze(s,0),o=new ze(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,o],c=>{r=r.add(c.wo)})}),j.resolve(this.vo(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,s=r.length+1,i=r;ie.isDocumentKey(i)||(i=i.child(""));let o=new ze(new ie(i),0),c=new et(Ce);return this.bo.forEachWhile(u=>{let l=u.key.path;return!!r.isPrefixOf(l)&&(l.length===s&&(c=c.add(u.wo)),!0)},o),j.resolve(this.vo(c))}vo(e){let t=[];return e.forEach(r=>{let s=this.So(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){te(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.bo;return j.forEach(t.mutations,s=>{let i=new ze(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=r})}cs(e){}containsKey(e,t){let r=new ze(t,0),s=this.bo.firstAfterOrEqual(r);return j.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,j.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var Yd=class{constructor(e){this.Co=e,this.docs=(function(){return new Le(ie.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Co(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return j.resolve(r?r.document.mutableCopy():Jt.newInvalidDocument(t))}getEntries(e,t){let r=xt();return t.forEach(s=>{let i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Jt.newInvalidDocument(s))}),j.resolve(r)}getAllEntries(e){let t=xt();return this.docs.forEach((r,s)=>{t=t.insert(r,s.document)}),j.resolve(t)}getDocumentsMatchingQuery(e,t,r,s){let i,o;Xe(t)?(i=be.fromString(Il(t)),o=h=>bl(t,h)):(i=t.path,o=h=>El(t,h));let c=xt(),u=new ie(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(u);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||w7(y7(d),r)<=0||(s.has(d.key)||o(d))&&(c=c.insert(d.key,d.mutableCopy()))}return j.resolve(c)}getAllFromCollectionGroup(e,t,r,s){se(9500)}Fo(e,t){return j.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new Zd(this)}getSize(e){return j.resolve(this.size)}},Zd=class extends jd{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(r)}),j.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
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
 */var Xd=class{constructor(e){this.persistence=e,this.Oo=new ar(t=>P6(t),O6),this.lastRemoteSnapshotVersion=he.min(),this.highestTargetId=0,this.Mo=0,this.No=new Na,this.targetCount=0,this.Bo=Ls.G_()}forEachTarget(e,t){return this.Oo.forEach((r,s)=>t(s)),j.resolve()}getLastRemoteSnapshotVersion(e){return j.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return j.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),j.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Mo&&(this.Mo=t),j.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Ls(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,j.resolve()}updateTargetData(e,t){return this.J_(t),j.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,j.resolve()}removeTargets(e,t,r){let s=0,i=[];return this.Oo.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Oo.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),j.waitFor(i).next(()=>s)}getTargetCount(e){return j.resolve(this.targetCount)}getTargetData(e,t){let r=this.Oo.get(t)||null;return j.resolve(r)}addMatchingKeys(e,t,r){return this.No.Ao(t,r),j.resolve()}removeMatchingKeys(e,t,r){this.No.fo(t,r);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),j.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),j.resolve()}getMatchingKeysForTargetId(e,t){let r=this.No.yo(t);return j.resolve(r)}containsKey(e,t){return j.resolve(this.No.containsKey(t))}};/**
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
 */var rl=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Gi(0),this.Uo=!1,this.Uo=!0,this.ko=new Qd,this.referenceDelegate=e(this),this.Qo=new Xd(this),this.indexManager=new Gd,this.remoteDocumentCache=(function(s){return new Yd(s)})(r=>this.referenceDelegate.qo(r)),this.serializer=new Ud(t),this.Ko=new zd(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Wd,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.Lo[e.toKey()];return r||(r=new $d(t,this.referenceDelegate),this.Lo[e.toKey()]=r),r}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,r){ee("MemoryPersistence","Starting transaction:",e);let s=new ef(this.$o.next());return this.referenceDelegate.Wo(),r(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return j.or(Object.values(this.Lo).map(r=>()=>r.containsKey(e,t)))}},ef=class extends h1{constructor(e){super(),this.currentSequenceNumber=e}},tf=class n{constructor(e){this.persistence=e,this.zo=new Na,this.Ho=null}static Jo(e){return new n(e)}get Yo(){if(this.Ho)return this.Ho;throw se(60996)}addReference(e,t,r){return this.zo.addReference(r,t),this.Yo.delete(r.toString()),j.resolve()}removeReference(e,t,r){return this.zo.removeReference(r,t),this.Yo.add(r.toString()),j.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),j.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return j.forEach(this.Yo,r=>{let s=ie.fromPath(r);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,he.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(r=>{r?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return j.or([()=>j.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},sl=class n{constructor(e,t){this.persistence=e,this.Xo=new ar(r=>T9(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=o9(this,t)}static Jo(e,t){return new n(e,t)}Wo(){}Go(e){return j.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>t.next(s=>r+s))}Z_(e){let t=0;return this.Ri(e,r=>{t++}).next(()=>t)}Ri(e,t){return j.forEach(this.Xo,(r,s)=>this.eo(e,r,s).next(i=>i?j.resolve():t(s)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,o=>this.eo(e,o,t).next(c=>{c||(r++,i.removeEntry(o,he.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),j.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.Xo.set(r,e.currentSequenceNumber),j.resolve()}removeReference(e,t,r){return this.Xo.set(r,e.currentSequenceNumber),j.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),j.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=bu(e.data.value)),t}eo(e,t,r){return j.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return j.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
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
 */var nf=class n{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.Ua=r,this.ka=s}static Qa(e,t){let r=_e(),s=_e();for(let i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new n(e,t.fromCache,r,s)}};/**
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
 */function U9(n,e){return ie.comparator(n.key,e.key)}/**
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
 */var rf=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var sf=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return h4()?8:s9(rt())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,r,s){let i={result:null};return this.za(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ha(e,t,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;let o=new rf;return this.Ja(e,t,o).next(c=>{if(i.result=c,this.Ka)return this.Ya(e,t,o,c.size)})}).next(()=>i.result)}Ya(e,t,r,s){return Xe(t)?j.resolve():r.documentReadCount<this.Wa?(di()<=Ee.DEBUG&&ee("QueryEngine","SDK will not create cache indexes for query:",ta(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),j.resolve()):(di()<=Ee.DEBUG&&ee("QueryEngine","Query:",ta(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Ga*s?(di()<=Ee.DEBUG&&ee("QueryEngine","The SDK decides to create cache indexes for query:",ta(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Rn(t))):j.resolve())}za(e,t){if(Xe(t))return j.resolve(null);let r=t;if(Wp(r))return j.resolve(null);let s=Rn(r);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(r.limit!==null&&i===1&&(r=pa(r,null,"F"),s=Rn(r)),this.indexManager.getDocumentsMatchingTarget(e,s).next(o=>{let c=_e(...o);return this.ja.getDocuments(e,c).next(u=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(r,u);return this.Xa(r,h,c,l.readTime)?this.za(e,pa(r,null,"F")):this.eu(e,h,r,l)}))})))}Ha(e,t,r,s){return(Xe(t)?(function(o){for(let c of o.stages){if(c instanceof ur||c instanceof Zu)return!1;if(c instanceof Ki){if(c.condition instanceof Ku&&c.condition._expr.name==="exists"&&c.condition._expr.params[0]instanceof xr&&c.condition._expr.params[0].fieldName===Tn)continue;return!1}}return!0})(t):Wp(t))||s.isEqual(he.min())?j.resolve(null):this.ja.getDocuments(e,r).next(i=>{let o=this.Za(t,i);return this.Xa(t,o,r,s)?j.resolve(null):(di()<=Ee.DEBUG&&ee("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),o3(t)),this.eu(e,o,t,_7(s,fa)).next(c=>c))})}Za(e,t){let r,s;return Xe(e)?(r=new et(U9),s=i=>bl(e,i)):(r=new et(Nf(e)),s=i=>El(e,i)),t.forEach((i,o)=>{s(o)&&(r=r.add(o))}),r}Xa(e,t,r,s){if(Xe(e))return(function(c){return c.stages.some(u=>u instanceof ur||u instanceof Zu)})(e);if(e.limit===null)return!1;if(r.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,r){return di()<=Ee.DEBUG&&ee("QueryEngine","Using full collection scan to execute query:",o3(t)),this.ja.getDocumentsMatchingQuery(e,t,Ns.min(),r)}eu(e,t,r,s){return this.ja.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}};/**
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
 */var Uf="LocalStore",G9=3e8,of=class{constructor(e,t,r,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new Le(Ce),this.ru=new ar(i=>P6(i),O6),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(r)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Kd(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function H9(n,e,t,r){return new of(n,e,t,r)}async function Q6(n,e){let t=fe(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{let o=[],c=[],u=_e();for(let l of s){o.push(l.batchId);for(let h of l.mutations)u=u.add(h.key)}for(let l of i){c.push(l.batchId);for(let h of l.mutations)u=u.add(h.key)}return t.localDocuments.getDocuments(r,u).next(l=>({ou:l,removedBatchIds:o,addedBatchIds:c}))})})}function q9(n,e){let t=fe(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,h){let d=l.batch,m=d.keys(),C=j.resolve();return m.forEach(p=>{C=C.next(()=>h.getEntry(u,p)).next(T=>{let N=l.docVersions.get(p);te(N!==null,48541),T.version.compareTo(N)<0&&(d.applyToRemoteDocument(T,l),T.isValidDocument()&&(T.setReadTime(l.commitVersion),h.addEntry(T)))})}),C.next(()=>c.mutationQueue.removeMutationBatch(u,d))})(t,r,e,i).next(()=>i.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=_e();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e))).next(()=>t.localDocuments.getDocuments(r,s))})}function $6(n){let e=fe(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function j9(n,e){let t=fe(n),r=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let o=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let c=[];e.targetChanges.forEach((h,d)=>{let m=s.get(d);if(!m)return;c.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let C=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?C=C.withResumeToken(Fe.EMPTY_BYTE_STRING,he.min()).withLastLimboFreeSnapshotVersion(he.min()):h.resumeToken.approximateByteSize()>0&&(C=C.withResumeToken(h.resumeToken,r)),s=s.insert(d,C),(function(T,N,H){return T.resumeToken.approximateByteSize()===0||N.snapshotVersion.toMicroseconds()-T.snapshotVersion.toMicroseconds()>=G9?!0:H.addedDocuments.size+H.modifiedDocuments.size+H.removedDocuments.size>0})(m,C,h)&&c.push(t.Qo.updateTargetData(i,C))});let u=xt(),l=_e();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),c.push(J9(i,o,e.documentUpdates).next(h=>{u=h.au,l=h.uu})),!r.isEqual(he.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(h)}return j.waitFor(c).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,l)).next(()=>u)}).then(i=>(t.nu=s,i))}function J9(n,e,t){let r=_e(),s=_e();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let o=xt();return t.forEach((c,u)=>{let l=i.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(he.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):ee(Uf,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)}),{au:o,uu:s}})}function K9(n,e){let t=fe(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=Tf),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function z9(n,e){let t=fe(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Qo.getTargetData(r,e).next(i=>i?(s=i,j.resolve(s)):t.Qo.allocateTargetId(r).next(o=>(s=new Wi(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Qo.addTargetData(r,s).next(()=>s))))}).then(r=>{let s=t.nu.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(r.targetId,r),t.ru.set(e,r.targetId)),r})}async function af(n,e,t){let r=fe(n),s=r.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Xi(o))throw o;ee(Uf,`Failed to update sequence numbers for target ${e}: ${o}`)}r.nu=r.nu.remove(e),r.ru.delete(s.target)}function c3(n,e,t){let r=fe(n),s=he.min(),i=_e();return r.persistence.runTransaction("Execute query","readwrite",o=>(function(u,l,h){let d=fe(u),m=d.ru.get(h);return m!==void 0?j.resolve(d.nu.get(m)):d.Qo.getTargetData(l,h)})(r,o,Xe(e)?e:Rn(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Qo.getMatchingKeysForTargetId(o,c.targetId).next(u=>{i=u})}).next(()=>r.tu.getDocumentsMatchingQuery(o,e,t?s:he.min(),t?i:_e())).next(c=>(W9(r,c),{documents:c,cu:i})))}function W9(n,e){e.forEach((t,r)=>{let s=r.key.getCollectionGroup(),i=n.iu.get(s)||he.min();r.readTime.compareTo(i)>0&&n.iu.set(s,r.readTime)})}/**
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
 */var cf=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(rr(t),this.Au=!1):ee("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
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
 */var Fn="RemoteStore",uf=class{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Ls(1e3),this.xu=new Ls(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(o=>{r.enqueueAndForget(async()=>{Us(this)&&(ee(Fn,"Restarting streams for network reachability change."),await(async function(u){let l=fe(u);l.vu.add(4),await qa(l),l.Fu.set("Unknown"),l.vu.delete(4),await vl(l)})(this))})}),this.Fu=new cf(r,s)}};async function vl(n){if(Us(n))for(let e of n.Du)await e(!0)}async function qa(n){for(let e of n.Du)await e(!1)}function lf(n,e){return n.wu.get(e)||void 0}function Y6(n,e){let t=fe(n),r=lf(t,e.targetId);if(r!==void 0&&t.yu.has(r))return;let s=(function(c,u){let l=lf(c,u);l!==void 0&&c.bu.delete(l);let h=(function(m,C){return C%2!=0?m.xu.next():m.Su.next()})(c,u);return c.wu.set(u,h),c.bu.set(h,u),h})(t,e.targetId);ee(Fn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Wi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),jf(t)?qf(t):eo(t).cr()&&Hf(t,i)}function Gf(n,e){let t=fe(n),r=eo(t),s=lf(t,e);ee(Fn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),r.cr()&&Z6(t,s),t.yu.size===0&&(r.cr()?r.hr():Us(t)&&t.Fu.set("Unknown"))}function Hf(n,e){if(n.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(he.min())>0){let t=n.bu.get(e.targetId);if(t===void 0)return void ee(Fn,"SDK target ID not found for remote ID: "+e.targetId);let r=n.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(r)}eo(n).wr(e)}function Z6(n,e){n.Ou.st(e),eo(n).br(e)}function qf(n){n.Ou=new WB({getRemoteKeysForTarget:e=>{let t=n.bu.get(e);return t!==void 0?n.remoteSyncer.getRemoteKeysForTarget(t):_e()},Nt:e=>n.yu.get(e)||null,vt:()=>n.datastore.serializer.databaseId}),eo(n).start(),n.Fu.Vu()}function jf(n){return Us(n)&&!eo(n).ur()&&n.yu.size>0}function Us(n){return fe(n).vu.size===0}function X6(n){n.Ou=void 0}async function Q9(n){n.Fu.set("Online")}async function $9(n){n.yu.forEach((e,t)=>{Hf(n,e)})}async function Y9(n,e){X6(n),jf(n)?(n.Fu.mu(e),qf(n)):n.Fu.set("Unknown")}async function Z9(n,e,t){if(n.Fu.set("Online"),e instanceof Nu&&e.state===2&&e.cause)try{await(async function(s,i){let o=i.cause;for(let c of i.targetIds){if(s.yu.has(c)){let u=s.bu.get(c);u!==void 0&&(await s.remoteSyncer.rejectListen(u,o),s.wu.delete(u),s.bu.delete(c)),s.yu.delete(c)}s.Ou.removeTarget(c)}})(n,e)}catch(r){ee(Fn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await il(n,r)}else if(e instanceof wi?n.Ou.It(e):e instanceof Ru?n.Ou.yt(e):n.Ou.Vt(e),!t.isEqual(he.min()))try{let r=await $6(n.localStore);t.compareTo(r)>=0&&await(function(i,o){let c=i.Ou.Ct(o);c.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,o))}}),c.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Fe.EMPTY_BYTE_STRING,d.snapshotVersion)),Z6(i,l);let m=new Wi(d.target,l,h,d.sequenceNumber);Hf(i,m)});let u=(function(h,d){let m=new Map;d.targetChanges.forEach((p,T)=>{let N=h.bu.get(T);N!==void 0&&m.set(N,p)});let C=new Le(Ce);return d.targetMismatches.forEach((p,T)=>{let N=h.bu.get(p);N!==void 0&&(C=C.insert(N,T))}),new ma(d.snapshotVersion,m,C,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,c);return i.remoteSyncer.applyRemoteEvent(u)})(n,t)}catch(r){ee(Fn,"Failed to raise snapshot:",r),await il(n,r)}}async function il(n,e,t){if(!Xi(e))throw e;n.vu.add(1),await qa(n),n.Fu.set("Offline"),t||(t=()=>$6(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{ee(Fn,"Retrying IndexedDB access"),await t(),n.vu.delete(1),await vl(n)})}function em(n,e){return e().catch(t=>il(n,t,e))}async function Al(n){let e=fe(n),t=Vr(e),r=e.gu.length>0?e.gu[e.gu.length-1].batchId:Tf;for(;X9(e);)try{let s=await K9(e.localStore,r);if(s===null){e.gu.length===0&&t.hr();break}r=s.batchId,eE(e,s)}catch(s){await il(e,s)}tm(e)&&nm(e)}function X9(n){return Us(n)&&n.gu.length<10}function eE(n,e){n.gu.push(e);let t=Vr(n);t.cr()&&t.Sr&&t.vr(e.mutations)}function tm(n){return Us(n)&&!Vr(n).ur()&&n.gu.length>0}function nm(n){Vr(n).start()}async function tE(n){Vr(n).Fr()}async function nE(n){let e=Vr(n);for(let t of n.gu)e.vr(t.mutations)}async function rE(n,e,t){let r=n.gu.shift(),s=Md.from(r,e,t);await em(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await Al(n)}async function sE(n,e){e&&Vr(n).Sr&&await(async function(r,s){if((function(o){return Z3(o)&&o!==L.ABORTED})(s.code)){let i=r.gu.shift();Vr(r).Er(),await em(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Al(r)}})(n,e),tm(n)&&nm(n)}async function u3(n,e){let t=fe(n);t.asyncQueue.verifyOperationInProgress(),ee(Fn,"RemoteStore received new credentials");let r=Us(t);t.vu.add(3),await qa(t),r&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await vl(t)}async function iE(n,e){let t=fe(n);e?(t.vu.delete(2),await vl(t)):e||(t.vu.add(2),await qa(t),t.Fu.set("Unknown"))}function eo(n){return n.Mu||(n.Mu=(function(t,r,s){let i=fe(t);return i.Mr(),new a1(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{gn:Q9.bind(null,n),wn:$9.bind(null,n),Sn:Y9.bind(null,n),yr:Z9.bind(null,n)}),n.Du.push(async e=>{e?(n.Mu.Er(),jf(n)?qf(n):n.Fu.set("Unknown")):(await n.Mu.stop(),X6(n))})),n.Mu}function Vr(n){return n.Nu||(n.Nu=(function(t,r,s){let i=fe(t);return i.Mr(),new c1(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{gn:()=>Promise.resolve(),wn:tE.bind(null,n),Sn:sE.bind(null,n),Dr:nE.bind(null,n),Cr:rE.bind(null,n)}),n.Du.push(async e=>{e?(n.Nu.Er(),await Al(n)):(await n.Nu.stop(),n.gu.length>0&&(ee(Fn,`Stopping write stream with ${n.gu.length} pending writes`),n.gu=[]))})),n.Nu}/**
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
 */var Pa=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):rr("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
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
 */var hf=class n{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Xt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){let o=Date.now()+r,c=new n(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new J(L.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Jf(n,e){if(rr("AsyncQueue",`${e}: ${n}`),Xi(n))return new J(L.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */var ol=class{constructor(){this.activeTargetIds=P7()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Bf=class{constructor(){this.Qc=new ol,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,r){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new ol,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */function AB(){return typeof document<"u"?document:null}/**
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
 */var Oa=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ie.comparator(t.key,r.key):(t,r)=>ie.comparator(t.key,r.key),this.keyedMap=pi(),this.sortedSet=new Le(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var al=class{constructor(){this.Kc=new Le(ie.comparator)}track(e){let t=e.doc.key,r=this.Kc.get(t);r?e.type!==0&&r.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&r.type!==1?this.Kc=this.Kc.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.Kc=this.Kc.remove(t):e.type===1&&r.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):se(63341,{Bt:e,Wc:r}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,r)=>{e.push(r)}),e}},Qi=class n{constructor(e,t,r,s,i,o,c,u,l){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,r,s,i){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new n(e,t,Oa.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Tl(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}};/**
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
 */var df=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},ff=class{constructor(){this.queries=l3(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,r){let s=fe(t),i=s.queries;s.queries=l3(),i.forEach((o,c)=>{for(let u of c.zc)u.onError(r)})})(this,new J(L.ABORTED,"Firestore shutting down"))}};function l3(){return new ar(n=>N6(n),Tl)}async function Kf(n,e){let t=fe(n),r=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(r=2):(i=new df,r=e.Jc()?0:1);try{switch(r){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){let c=Jf(o,`Initialization of query '${Xe(e.query)?tr(e.query):ta(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&Wf(t)}async function zf(n,e){let t=fe(n),r=e.query,s=3,i=t.queries.get(r);if(i){let o=i.zc.indexOf(e);o>=0&&(i.zc.splice(o,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function oE(n,e){let t=fe(n),r=!1;for(let s of e){let i=s.query,o=t.queries.get(i);if(o){for(let c of o.zc)c.Xc(s)&&(r=!0);o.jc=s}}r&&Wf(t)}function aE(n,e,t){let r=fe(n),s=r.queries.get(e);if(s)for(let i of s.zc)i.onError(t);r.queries.delete(e)}function Wf(n){n.Yc.forEach(e=>{e.next()})}var pf;(function(n){n.Default="default",n.Cache="cache"})(pf||(pf={}));var xa=class{constructor(e,t,r){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=r||{}}Xc(e){if(!this.options.includeMetadataChanges){let r=[];for(let s of e.docChanges)s.type!==3&&r.push(s);e=new Qi(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let r=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Qi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==pf.Cache}};/**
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
 */var cl=class{constructor(e){this.key=e}},ul=class{constructor(e){this.key=e}},mf=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=_e(),this.mutatedKeys=_e(),this.Rl=Xe(e)?qd(e):Nf(e),this.Al=new Oa(this.Rl)}get Vl(){return this.Tl}dl(e,t){let r=t?t.fl:new al,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1,[u,l]=this.ml(this.query,s);e.inorderTraversal((d,m)=>{let C=s.get(d),p=M9(this.query,m)?m:null,T=!!C&&this.mutatedKeys.has(C.key),N=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations),H=!1;C&&p?C.data.isEqual(p.data)?T!==N&&(r.track({type:3,doc:p}),H=!0):this.pl(C,p)||(r.track({type:2,doc:p}),H=!0,(u&&this.Rl(p,u)>0||l&&this.Rl(p,l)<0)&&(c=!0)):!C&&p?(r.track({type:0,doc:p}),H=!0):C&&!p&&(r.track({type:1,doc:C}),H=!0,(u||l)&&(c=!0)),H&&(p?(o=o.add(p),i=N?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(Xe(this.query)){let d=[];o.forEach(p=>d.push(p));let m=W6(this.query,d),C=new Oa(qd(this.query));for(let p of m)C=C.add(p);o.forEach(p=>{C.has(p.key)||(i=i.delete(p.key),r.track({type:1,doc:p}))}),o=C}else{let d=this.yl(this.query);for(;o.size>h;){let m=d==="F"?o.last():o.first();o=o.delete(m.key),i=i.delete(m.key),r.track({type:1,doc:m})}}return{Al:o,fl:r,Xa:c,mutatedKeys:i}}gl(e){return Xe(e)?vB(e)?.limit:e.limit||void 0}yl(e){if(Xe(e)){let t=vB(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Xe(e)){let r=vB(e)?.limit;return[t.size===r?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let o=e.fl.Gc();o.sort((h,d)=>(function(C,p){let T=N=>{switch(N){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return se(20277,{Bt:N})}};return T(C)-T(p)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(r),s=s??!1;let c=t&&!s?this.bl():[],u=this.Il.size===0&&this.current&&!s?1:0,l=u!==this.Pl;return this.Pl=u,o.length!==0||l?{snapshot:new Qi(this.query,e.Al,i,o,e.mutatedKeys,u===0,l,!1,!!r&&r.resumeToken.approximateByteSize()>0),Sl:c}:{Sl:c}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new al,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=_e(),this.Al.forEach(r=>{this.xl(r.key)&&(this.Il=this.Il.add(r.key))});let t=[];return e.forEach(r=>{this.Il.has(r)||t.push(new ul(r))}),this.Il.forEach(r=>{e.has(r)||t.push(new cl(r))}),t}vl(e){this.Tl=e.cu,this.Il=_e();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Qi.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},Qf="SyncEngine",gf=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Cf=class{constructor(e){this.key=e,this.Cl=!1}},Ef=class{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Fl={},this.Ol=new ar(c=>N6(c),Tl),this.Ml=new Map,this.Nl=new Set,this.Bl=new Le(ie.comparator),this.Ll=new Map,this.$l=new Na,this.Ul={},this.kl=new Map,this.Ql=Ls.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function cE(n,e,t=!0){let r=cm(n),s,i=r.Ol.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await rm(r,e,t,!0),s}async function uE(n,e){let t=cm(n);await rm(t,e,!0,!1)}async function rm(n,e,t,r){let s=await z9(n.localStore,Xe(e)?e:Rn(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t),c;return r&&(c=await lE(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Y6(n.remoteStore,s),c}async function lE(n,e,t,r,s){n.Kl=(d,m,C)=>(async function(T,N,H,M){let q=N.view.dl(H);q.Xa&&(q=await c3(T.localStore,N.query,!1).then(({documents:b})=>N.view.dl(b,q)));let K=M&&M.targetChanges.get(N.targetId),oe=M&&M.targetMismatches.get(N.targetId)!=null,Y=N.view.applyChanges(q,T.isPrimaryClient,K,oe);return B3(T,N.targetId,Y.Sl),Y.snapshot})(n,d,m,C);let i=await c3(n.localStore,e,!0),o=new mf(e,i.cu),c=o.dl(i.documents),u=ga.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),l=o.applyChanges(c,n.isPrimaryClient,u);B3(n,t,l.Sl);let h=new gf(e,t,o);return n.Ol.set(e,h),n.Ml.has(t)?n.Ml.get(t).push(e):n.Ml.set(t,[e]),l.snapshot}async function hE(n,e,t){let r=fe(n),s=r.Ol.get(e),i=r.Ml.get(s.targetId);if(i.length>1)return r.Ml.set(s.targetId,i.filter(o=>!Tl(o,e))),void r.Ol.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await af(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&Gf(r.remoteStore,s.targetId),_f(r,s.targetId)}).catch(Zi)):(_f(r,s.targetId),await af(r.localStore,s.targetId,!0))}async function BE(n,e){let t=fe(n),r=t.Ol.get(e),s=t.Ml.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Gf(t.remoteStore,r.targetId))}async function dE(n,e,t){let r=_E(n);try{let s=await(function(o,c){let u=fe(o),l=ke.now(),h=c.reduce((C,p)=>C.add(p.key),_e()),d,m;return u.persistence.runTransaction("Locally write mutations","readwrite",C=>{let p=xt(),T=_e();return u.su.getEntries(C,h).next(N=>{p=N,p.forEach((H,M)=>{M.isValidDocument()||(T=T.add(H))})}).next(()=>u.localDocuments.getOverlayedDocuments(C,p)).next(N=>{d=N;let H=[];for(let M of c){let q=g7(M,d.get(M.key).overlayedDocument);q!=null&&H.push(new Nn(M.key,q,k3(q.value.mapValue),Ot.exists(!0)))}return u.mutationQueue.addMutationBatch(C,l,H,c)}).next(N=>{m=N;let H=N.applyToLocalDocumentSet(d,T);return u.documentOverlayCache.saveOverlays(C,N.batchId,H)})}).then(()=>({batchId:m.batchId,changes:t6(d)}))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(o,c,u){let l=o.Ul[o.currentUser.toKey()];l||(l=new Le(Ce)),l=l.insert(c,u),o.Ul[o.currentUser.toKey()]=l})(r,s.batchId,t),await ja(r,s.changes),await Al(r.remoteStore)}catch(s){let i=Jf(s,"Failed to persist write");t.reject(i)}}async function sm(n,e){let t=fe(n);try{let r=await j9(t.localStore,e);e.targetChanges.forEach((s,i)=>{let o=t.Ll.get(i);o&&(te(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.Cl=!0:s.modifiedDocuments.size>0?te(o.Cl,14607):s.removedDocuments.size>0&&(te(o.Cl,42227),o.Cl=!1))}),await ja(t,r,e)}catch(r){await Zi(r)}}function h3(n,e,t){let r=fe(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let s=[];r.Ol.forEach((i,o)=>{let c=o.view.Zc(e);c.snapshot&&s.push(c.snapshot)}),(function(o,c){let u=fe(o);u.onlineState=c;let l=!1;u.queries.forEach((h,d)=>{for(let m of d.zc)m.Zc(c)&&(l=!0)}),l&&Wf(u)})(r.eventManager,e),s.length&&r.Fl.yr(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function fE(n,e,t){let r=fe(n);r.sharedClientState.updateQueryState(e,"rejected",t);let s=r.Ll.get(e),i=s&&s.key;if(i){let o=new Le(ie.comparator);o=o.insert(i,Jt.newNoDocument(i,he.min()));let c=_e().add(i),u=new ma(he.min(),new Map,new Le(Ce),o,xt(),c);await sm(r,u),r.Bl=r.Bl.remove(i),r.Ll.delete(e),$f(r)}else await af(r.localStore,e,!1).then(()=>_f(r,e,t)).catch(Zi)}async function pE(n,e){let t=fe(n),r=e.batch.batchId;try{let s=await q9(t.localStore,e);om(t,r,null),im(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await ja(t,s)}catch(s){await Zi(s)}}async function mE(n,e,t){let r=fe(n);try{let s=await(function(o,c){let u=fe(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return u.mutationQueue.lookupMutationBatch(l,c).next(d=>(te(d!==null,37113),h=d.keys(),u.mutationQueue.removeMutationBatch(l,d))).next(()=>u.mutationQueue.performConsistencyCheck(l)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(l,h,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>u.localDocuments.getDocuments(l,h))})})(r.localStore,e);om(r,e,t),im(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await ja(r,s)}catch(s){await Zi(s)}}function im(n,e){(n.kl.get(e)||[]).forEach(t=>{t.resolve()}),n.kl.delete(e)}function om(n,e,t){let r=fe(n),s=r.Ul[r.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ul[r.currentUser.toKey()]=s}}function _f(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Ml.get(e))n.Ol.delete(r),t&&n.Fl.Wl(r,t);n.Ml.delete(e),n.isPrimaryClient&&n.$l.mo(e).forEach(r=>{n.$l.containsKey(r)||am(n,r)})}function am(n,e){n.Nl.delete(e.path.canonicalString());let t=n.Bl.get(e);t!==null&&(Gf(n.remoteStore,t),n.Bl=n.Bl.remove(e),n.Ll.delete(t),$f(n))}function B3(n,e,t){for(let r of t)r instanceof cl?(n.$l.addReference(r.key,e),gE(n,r)):r instanceof ul?(ee(Qf,"Document no longer in limbo: "+r.key),n.$l.removeReference(r.key,e),n.$l.containsKey(r.key)||am(n,r.key)):se(19791,{Gl:r})}function gE(n,e){let t=e.key,r=t.path.canonicalString();n.Bl.get(t)||n.Nl.has(r)||(ee(Qf,"New document in limbo: "+t),n.Nl.add(r),$f(n))}function $f(n){for(;n.Nl.size>0&&n.Bl.size<n.maxConcurrentLimboResolutions;){let e=n.Nl.values().next().value;n.Nl.delete(e);let t=new ie(be.fromString(e)),r=n.Ql.next();n.Ll.set(r,new Cf(t)),n.Bl=n.Bl.insert(t,r),Y6(n.remoteStore,new Wi(Rn(Ha(t.path)),r,"TargetPurposeLimboResolution",Gi.Lr))}}async function ja(n,e,t){let r=fe(n),s=[],i=[],o=[];r.Ol.isEmpty()||(r.Ol.forEach((c,u)=>{o.push(r.Kl(u,e,t).then(l=>{if((l||t)&&r.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,h?"current":"not-current")}if(l){s.push(l);let h=nf.Qa(u.targetId,l);i.push(h)}}))}),await Promise.all(o),r.Fl.yr(s),await(async function(u,l){let h=fe(u);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>j.forEach(l,m=>j.forEach(m.Ua,C=>h.persistence.referenceDelegate.addReference(d,m.targetId,C)).next(()=>j.forEach(m.ka,C=>h.persistence.referenceDelegate.removeReference(d,m.targetId,C)))))}catch(d){if(!Xi(d))throw d;ee(Uf,"Failed to update sequence numbers: "+d)}for(let d of l){let m=d.targetId;if(!d.fromCache){let C=h.nu.get(m),p=C.snapshotVersion,T=C.withLastLimboFreeSnapshotVersion(p);h.nu=h.nu.insert(m,T)}}})(r.localStore,i))}async function CE(n,e){let t=fe(n);if(!t.currentUser.isEqual(e)){ee(Qf,"User change. New user:",e.toKey());let r=await Q6(t.localStore,e);t.currentUser=e,(function(i,o){i.kl.forEach(c=>{c.forEach(u=>{u.reject(new J(L.CANCELLED,o))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await ja(t,r.ou)}}function EE(n,e){let t=fe(n),r=t.Ll.get(e);if(r&&r.Cl)return _e().add(r.key);{let s=_e(),i=t.Ml.get(e);if(!i)return s;for(let o of i??[]){let c=t.Ol.get(o);s=s.unionWith(c.view.Vl)}return s}}function cm(n){let e=fe(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=sm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=EE.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=fE.bind(null,e),e.Fl.yr=oE.bind(null,e.eventManager),e.Fl.Wl=aE.bind(null,e.eventManager),e}function _E(n){let e=fe(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=pE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=mE.bind(null,e),e}var Ms=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=_l(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return H9(this.persistence,new sf,e.initialUser,this.serializer)}Hl(e){return new rl(tf.Jo,this.serializer)}zl(e){return new Bf}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Ms.provider={build:()=>new Ms};var ll=class extends Ms{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){te(this.persistence.referenceDelegate instanceof sl,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new d1(r,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?Yt.withCacheSize(this.cacheSizeBytes):Yt.DEFAULT;return new rl(r=>sl.Jo(r,t),this.serializer)}};var $i=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>h3(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=CE.bind(null,this.syncEngine),await iE(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new ff})()}createDatastore(e){let t=_l(e.databaseInfo.databaseId),r=X7(e.databaseInfo);return e9(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,o,c){return new uf(r,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,t=>h3(this.syncEngine,t,0),(function(){return Vu.En()?new Vu:new r1})())}createSyncEngine(e,t){return(function(s,i,o,c,u,l,h){let d=new Ef(s,i,o,c,u,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=fe(t);ee(Fn,"RemoteStore shutting down."),r.vu.add(5),await qa(r),r.Cu.shutdown(),r.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};$i.provider={build:()=>new $i};/**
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
 */var yf=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new J(L.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(s,i){let o=fe(s),c={documents:i.map(d=>Ca(o.serializer,d))},u=await o.fn("BatchGetDocuments",o.serializer.databaseId,be.emptyPath(),c,i.length),l=new Map;u.forEach(d=>{let m=U7(o.serializer,d);l.set(m.key.toString(),m)});let h=[];return i.forEach(d=>{let m=l.get(d.toString());te(!!m,55234,{key:d}),h.push(m)}),h})(this.datastore,e);return t.forEach(r=>this.recordVersion(r)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Ss(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,r)=>{let s=ie.fromPath(r);this.mutations.push(new vu(s,this.precondition(s)))}),await(async function(r,s){let i=fe(r),o={writes:s.map(c=>o6(i.serializer,c))};await i.Rn("Commit",i.serializer.databaseId,be.emptyPath(),o)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw se(50498,{eE:e.constructor.name});t=he.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new J(L.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(he.min())?Ot.exists(!1):Ot.updateTime(t):Ot.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(he.min()))throw new J(L.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ot.updateTime(t)}return Ot.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var wf=class{constructor(e,t,r,s,i){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=s,this.deferred=i,this.tE=r.maxAttempts,this.ar=new _a(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new yf(this.datastore),t=this.iE(e);t&&t.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.sE(s)}))}).catch(r=>{this.sE(r)})})}iE(e){try{let t=this.updateFunction(e);return!Ua(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!Z3(t)}return!1}};/**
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
 */var Ur="FirestoreClient",Df=class{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this._databaseInfo=s,this.user=ut.UNAUTHENTICATED,this.clientId=Di.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{ee(Ur,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(ee(Ur,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Xt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Jf(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function SB(n,e){n.asyncQueue.verifyOperationInProgress(),ee(Ur,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await Q6(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function d3(n,e){n.asyncQueue.verifyOperationInProgress();let t=await yE(n);ee(Ur,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>u3(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>u3(e.remoteStore,s)),n._onlineComponents=e}async function yE(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){ee(Ur,"Using user provided OfflineComponentProvider");try{await SB(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===L.FAILED_PRECONDITION||s.code===L.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;en("Error using user provided cache. Falling back to memory cache: "+t),await SB(n,new Ms)}}else ee(Ur,"Using default OfflineComponentProvider"),await SB(n,new ll(void 0));return n._offlineComponents}async function Yf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(ee(Ur,"Using user provided OnlineComponentProvider"),await d3(n,n._uninitializedComponentsProvider._online)):(ee(Ur,"Using default OnlineComponentProvider"),await d3(n,new $i))),n._onlineComponents}function wE(n){return Yf(n).then(e=>e.syncEngine)}function DE(n){return Yf(n).then(e=>e.datastore)}async function hl(n){let e=await Yf(n),t=e.eventManager;return t.onListen=cE.bind(null,e.syncEngine),t.onUnlisten=hE.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=uE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=BE.bind(null,e.syncEngine),t}function um(n,e,t,r){let s=new Pa(r),i=new xa(e,s,t);return n.asyncQueue.enqueueAndForget(async()=>Kf(await hl(n),i)),()=>{s.Lu(),n.asyncQueue.enqueueAndForget(async()=>zf(await hl(n),i))}}function lm(n,e,t={}){let r=new Xt;return n.asyncQueue.enqueueAndForget(async()=>(function(i,o,c,u,l){let h=new Pa({next:m=>{h.Lu(),o.enqueueAndForget(()=>zf(i,d));let C=m.docs.has(c);!C&&m.fromCache?l.reject(new J(L.UNAVAILABLE,"Failed to get document because the client is offline.")):C&&m.fromCache&&u&&u.source==="server"?l.reject(new J(L.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(m)},error:m=>l.reject(m)}),d=new xa(Ha(c.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return Kf(i,d)})(await hl(n),n.asyncQueue,e,t,r)),r.promise}function hm(n,e,t={}){let r=new Xt;return n.asyncQueue.enqueueAndForget(async()=>(function(i,o,c,u,l){let h=new Pa({next:m=>{h.Lu(),o.enqueueAndForget(()=>zf(i,d)),m.fromCache&&u.source==="server"?l.reject(new J(L.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(m)},error:m=>l.reject(m)}),d=new xa(c instanceof v1?I9(c):c,h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return Kf(i,d)})(await hl(n),n.asyncQueue,e,t,r)),r.promise}function Bm(n,e){let t=new Xt;return n.asyncQueue.enqueueAndForget(async()=>dE(await wE(n),e,t)),t.promise}function dm(n,e,t){let r=new Xt;return n.asyncQueue.enqueueAndForget(async()=>{let s=await DE(n);new wf(n.asyncQueue,s,t,e,r).nE()}),r.promise}/**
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
 */var Ja=class{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new qe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new IE(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(cr("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},IE=class extends Ja{data(){return super.data()}};/**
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
 */var Fa=class{convertValue(e,t="none"){switch(We(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Rr(e))return this.convertToInt32Value(e.mapValue);if(nn(e))return this.convertToDecimal128Value(e.mapValue)}return Oe(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(an(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return xs.instance();case 1:return Fs.instance();default:throw se(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Gr(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){let t=e.fields?.[ws].arrayValue?.values?.map(r=>Oe(r.doubleValue));return new jt(t)}convertToBsonObjectId(e){let t=e.fields?.[Ds]?.stringValue??"";return new Li(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Si],r=t?.bytesValue;if(!r)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=an(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],o=s.slice(1);return new un(Fe.fromUint8Array(o),i)}convertToBsonTimestamp(e){let t=e.fields?.[Yn],r=Number(t?.mapValue?.fields?.[ca]?.integerValue),s=Number(t?.mapValue?.fields?.[ua]?.integerValue);return new Mi(r,s)}convertToRegexValue(e){let t=e.fields?.[bn]?.mapValue?.fields?.[vi]?.stringValue??"",r=e.fields?.[bn]?.mapValue?.fields?.[Ai]?.stringValue??"";return new Hi(t,r)}convertToInt32Value(e){let t=Number(e.fields?.[Hr]?.integerValue);return new Ui(t)}convertToDecimal128Value(e){let t=e.fields?.[ir]?.stringValue??"";return new Vi(t)}convertGeoPoint(e){return new Xn(Oe(e.latitude),Oe(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Va(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Ti(e));default:return null}}convertTimestamp(e){let t=sr(e);return new ke(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=be.fromString(e);te(u6(r),9688,{name:e});let s=new aa(r.get(1),r.get(3)),i=new ie(r.popFirst(5));return s.isEqual(t)||rr(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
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
 */function Zf(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Bl=class extends Fa{constructor(e){super(),this.firestore=e}convertBytes(e){return new un(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new qe(this.firestore,null,t)}};/**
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
 */var f3="AsyncQueue",dl=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new _a(this,"async_queue_retry"),this.TE=()=>{let r=AB();r&&ee(f3,"Visibility state changed to "+r.visibilityState),this.ar.er()},this.PE=e;let t=AB();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=AB();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new Xt;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!Xi(e))throw e;ee(f3,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(r=>{throw this.cE=r,this.lE=!1,rr("INTERNAL UNHANDLED ERROR: ",p3(r)),r}).then(r=>(this.lE=!1,r))));return this.PE=t,t}enqueueAfterDelay(e,t,r){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=hf.createAndSchedule(this,e,t,r,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&se(47125,{dE:p3(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function p3(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */var ln=class extends yl{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new dl,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new dl(e),this._firestoreClient=void 0,await e}}};function Xf(n,e){let t=typeof n=="object"?n:Do(),r=typeof n=="string"?n:e||Tu,s=ri(t,"firestore").getImmediate({identifier:r});if(!s._initialized){let i=mc("firestore");i&&p6(s,...i)}return s}function to(n){if(n._terminated)throw new J(L.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||TE(n),n._firestoreClient}function TE(n){let e=n._freezeSettings(),t=n9(n._databaseId,n._app?.options.appId||"",n._persistenceKey,n._app?.options.apiKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Df(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(n._componentsProvider))}/**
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
 */var Vs=class extends Fa{constructor(e){super(),this.firestore=e}convertBytes(e){return new un(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new qe(this.firestore,null,t)}};/**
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
 */var Zn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},nr=class n extends Ja{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Es(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(cr("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new J(L.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};nr._jsonSchemaVersion="firestore/documentSnapshot/1.0",nr._jsonSchema={type:He("string",nr._jsonSchemaVersion),bundleSource:He("string","DocumentSnapshot"),bundleName:He("string"),bundle:He("string")};var Es=class extends nr{data(e={}){return super.data(e)}},Sr=class n{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Zn(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new Es(this._firestore,this._userDataWriter,r.key,r,new Zn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new J(L.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{Xe(s._snapshot.query)?qd(s._snapshot.query):Nf(s.query._query);let u=new Es(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Zn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{let u=new Es(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Zn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return c.type!==0&&(l=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),h=o.indexOf(c.doc.key)),{type:bE(c.type),doc:u,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new J(L.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Di.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function bE(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return se(61501,{type:n})}}/**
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
 */Sr._jsonSchemaVersion="firestore/querySnapshot/1.0",Sr._jsonSchema={type:He("string",Sr._jsonSchemaVersion),bundleSource:He("string","QuerySnapshot"),bundleName:He("string"),bundle:He("string")};/**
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
 */function vE(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new J(L.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var za=class{},Wa=class extends za{};function no(n,e,...t){let r=[];e instanceof za&&r.push(e),r=r.concat(t),(function(i){let o=i.filter(u=>u instanceof e2).length,c=i.filter(u=>u instanceof Sl).length;if(o>1||o>0&&c>0)throw new J(L.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let s of r)n=s._apply(n);return n}var Sl=class n extends Wa{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return _m(e._query,t),new Pn(e.firestore,e.converter,Cl(e._query,t))}_parse(e){let t=wl(e.firestore);return(function(i,o,c,u,l,h,d){let m;if((function(T,N){if(typeof T=="number"&&isNaN(T)&&N!=="=="&&N!=="!="&&N!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(T===null&&N!=="=="&&N!=="!="&&N!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,h),l.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new J(L.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){pm(d,h);let p=[];for(let T of d)p.push(fm(u,i,T));m={arrayValue:{values:p}}}else m=fm(u,i,d)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||pm(d,h),m=E6(c,o,d,h==="in"||h==="not-in");return Ge.create(l,h,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Em(n,e,t){let r=e,s=cr("where",n);return Sl._create(s,r,t)}var e2=class n extends za{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:rn.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let o=s,c=i.getFlattenedFilters();for(let u of c)_m(o,u),o=Cl(o,u)})(e._query,t),new Pn(e.firestore,e.converter,Cl(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var t2=class n extends Wa{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=(function(s,i,o){if(s.startAt!==null)throw new J(L.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new J(L.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Nr(i,o)})(e._query,this._field,this._direction);return new Pn(e.firestore,e.converter,Y3(e._query,t))}};function Rl(n,e="asc"){let t=e,r=cr("orderBy",n);return t2._create(r,t)}var n2=class n extends Wa{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new Pn(e.firestore,e.converter,pa(e._query,this._limit,this._limitType))}};function s2(n){return w3("limit",n),n2._create("limit",n,"F")}function fm(n,e,t){if(typeof(t=Ne(t))=="string"){if(t==="")throw new J(L.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Rf(e)&&t.indexOf("/")!==-1)throw new J(L.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(be.fromString(t));if(!ie.isDocumentKey(r))throw new J(L.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return vf(n,new ie(r))}if(t instanceof qe)return vf(n,t._key);throw new J(L.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${La(t)}.`)}function pm(n,e){if(!Array.isArray(n)||n.length===0)throw new J(L.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function _m(n,e){let t=(function(s,i){for(let o of s)for(let c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new J(L.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new J(L.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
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
 */function mm(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}/**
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
 */var AE={maxAttempts:5};/**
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
 */function Ka(n,e){if((n=Ne(n)).firestore!==e)throw new J(L.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */var SE=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=wl(e)}get(e){let t=Ka(e,this._firestore),r=new Bl(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return se(24041);let i=s[0];if(i.isFoundDocument())return new Ja(this._firestore,r,i.key,i,t.converter);if(i.isNoDocument())return new Ja(this._firestore,r,t._key,null,t.converter);throw se(18433,{doc:i})})}set(e,t,r){let s=Ka(e,this._firestore),i=Zf(s.converter,t,r),o=xf(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,t,r,...s){let i=Ka(e,this._firestore),o;return o=typeof(t=Ne(t))=="string"||t instanceof Ps?C6(this._dataReader,"Transaction.update",i._key,t,r,s):g6(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,o),this}delete(e){let t=Ka(e,this._firestore);return this._transaction.delete(t._key),this}};/**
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
 */var r2=class extends SE{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Ka(e,this._firestore),r=new Vs(this._firestore);return super.get(e).then(s=>new nr(this._firestore,r,t._key,s._document,new Zn(!1,!1),t.converter))}};function Gs(n,e,t){n=Kt(n,ln);let r={...AE,...t};(function(o){if(o.maxAttempts<1)throw new J(L.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r);let s=to(n);return dm(s,i=>e(new r2(n,i)),r)}/**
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
 */function jr(n){n=Kt(n,qe);let e=Kt(n.firestore,ln),t=to(e);return lm(t,n._key,{source:"server"}).then(r=>wm(e,n,r))}function Hs(n){n=Kt(n,Pn);let e=Kt(n.firestore,ln),t=to(e),r=new Vs(e);return hm(t,n._query,{source:"server"}).then(s=>new Sr(e,r,n,s))}function Nl(n,e,t){n=Kt(n,qe);let r=Kt(n.firestore,ln),s=Zf(n.converter,e,t),i=wl(r);return ym(r,[xf(i,"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,Ot.none())])}function i2(n){return ym(Kt(n.firestore,ln),[new Ss(n._key,Ot.none())])}function hr(n,...e){n=Ne(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||mm(e[r])||(t=e[r++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(mm(e[r])){let l=e[r];e[r]=l.next?.bind(l),e[r+1]=l.error?.bind(l),e[r+2]=l.complete?.bind(l)}let i,o,c;if(n instanceof qe)o=Kt(n.firestore,ln),c=Ha(n._key.path),i={next:l=>{e[r]&&e[r](wm(o,n,l))},error:e[r+1],complete:e[r+2]};else{let l=Kt(n,Pn);o=Kt(l.firestore,ln),c=l._query;let h=new Vs(o);i={next:d=>{e[r]&&e[r](new Sr(o,h,l,d))},error:e[r+1],complete:e[r+2]},vE(n._query)}let u=to(o);return um(u,c,s,i)}function ym(n,e){let t=to(n);return Bm(t,e)}function wm(n,e,t){let r=t.docs.get(e._key),s=new Vs(n);return new nr(n,s,e._key,r,new Zn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */var gm="@firebase/firestore",Cm="4.21.0";(function(e,t=!0){m3(Dr),_n(new St("firestore",(r,{instanceIdentifier:s,options:i})=>{let o=r.getProvider("app").getImmediate(),c=new ln(new ku(r.getProvider("auth-internal")),new Mu(o,r.getProvider("app-check-internal")),v3(o,s),o);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),Rt(gm,Cm,e),Rt(gm,Cm,"esm2020")})();var le=n=>document.getElementById(n),Br=n=>{le("msg").textContent=n},o2=(n,e,t)=>{let r=document.createElement("button");r.textContent=e,r.onclick=t,n.append(r)};function Dm(n,e,t){let r={},s,i,o="",c=[],u=[],l=0,h=()=>r.nickname||s?.name||i?.displayName||i?.email?.split("@")[0]||"\u7528\u6237";function d(){let M=le("face"),q=r.photo||i?.photoURL||"";M.hidden=!/^(data:image\/jpeg;base64,|https:\/\/(?:[a-z0-9-]+\.)*googleusercontent\.com\/)/i.test(q),le("initial").hidden=!M.hidden,le("initial").textContent=Array.from(h())[0],M.onerror=()=>{M.hidden=!0,le("initial").hidden=!1},M.hidden?M.removeAttribute("src"):M.src=q,s?.active&&le("who").lastChild?.nodeType===3&&(le("who").lastChild.textContent=h()+" \xB7 "+{admin:"\u7BA1\u7406\u5458",owner:"\u8D85\u7EA7\u7BA1\u7406\u5458",viewer:"\u89C2\u5BDF\u5458"}[s.role]),le("avatar").title=h()+" \xB7 \u8D26\u53F7\u8BBE\u7F6E"}le("avatar").onclick=()=>{le("nickname").value=h().slice(0,24),o=r.photo||"",le("photoFile").value="",le("identity").textContent=i.email+" \xB7 "+({admin:"\u7BA1\u7406\u5458",owner:"\u8D85\u7EA7\u7BA1\u7406\u5458",viewer:"\u89C2\u5BDF\u5458"}[s?.role]||"\u5F85\u6388\u6743"),le("accountNote").textContent="",le("account").showModal()},le("signout").onclick=t,le("resetPhoto").onclick=()=>{o="",le("photoFile").value="",le("accountNote").textContent="\u4FDD\u5B58\u540E\u6062\u590D\u9ED8\u8BA4\u5934\u50CF"},le("photoFile").onchange=async M=>{let q=M.target.files[0];if(q){le("saveProfile").disabled=!0;try{if(q.size>8e6||!["image/png","image/jpeg","image/webp"].includes(q.type))throw Error();let K=await createImageBitmap(q),oe=document.createElement("canvas"),Y=Math.min(K.width,K.height);oe.width=oe.height=128,oe.getContext("2d").drawImage(K,(K.width-Y)/2,(K.height-Y)/2,Y,Y,0,0,128,128),K.close(),o=oe.toDataURL("image/jpeg",.82),le("accountNote").textContent="\u5DF2\u5C45\u4E2D\u88C1\u526A\uFF0C\u4FDD\u5B58\u540E\u751F\u6548"}catch{le("accountNote").textContent="\u8BF7\u9009\u62E9 8 MB \u4EE5\u5185\u7684 JPG\u3001PNG \u6216 WebP"}finally{le("saveProfile").disabled=!1}}},le("saveProfile").onclick=async()=>{let M=le("nickname").value.trim();if(!M)return le("accountNote").textContent="\u8BF7\u586B\u5199\u6635\u79F0";try{await Nl(Qe(e,"profiles",i.uid),{nickname:M,photo:o}),le("account").close()}catch{le("accountNote").textContent="\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u6743\u9650"}},le("forgot").onclick=async()=>{if(le("email").reportValidity()){try{await Zh(n,le("email").value.trim())}catch{}Br("\u5982\u679C\u8BE5\u90AE\u7BB1\u652F\u6301\u5BC6\u7801\u767B\u5F55\uFF0C\u8BF7\u67E5\u6536\u91CD\u7F6E\u90AE\u4EF6\uFF1B\u672A\u6536\u5230\u8BF7\u68C0\u67E5\u5730\u5740\u3001\u5783\u573E\u90AE\u4EF6\u6216\u7A0D\u540E\u91CD\u8BD5\u3002")}},le("verify").onclick=async()=>{try{await Zc(i),Br("\u9A8C\u8BC1\u90AE\u4EF6\u5DF2\u53D1\u9001\uFF0C\u5B8C\u6210\u540E\u70B9\u51FB\u300C\u6211\u5DF2\u9A8C\u8BC1\u300D\u3002")}catch{Br("\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}};async function m(M,q){await Gs(e,async K=>{let oe=Qe(e,"accessRequests",M.uid),Y=(await K.get(oe)).data();Y&&(Y.status!=="pending"||Y.verified===M.emailVerified)||(await K.get(Qe(e,"roles",M.uid))).exists()||K.set(oe,{name:q.slice(0,24),email:M.email,status:"pending",verified:M.emailVerified,at:qr()})})}le("verified").onclick=async()=>{try{if(await $c(i),await i.getIdToken(!0),!i.emailVerified)return Br("\u5C1A\u672A\u5B8C\u6210\u9A8C\u8BC1\uFF0C\u8BF7\u68C0\u67E5\u6536\u4EF6\u7BB1\u3002");await m(i,h()),Br("\u90AE\u7BB1\u5DF2\u9A8C\u8BC1\uFF0C\u8BF7\u7B49\u5F85\u5BA1\u6279\u3002")}catch{Br("\u9A8C\u8BC1\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002")}};function C(){++l,u.splice(0).forEach(M=>M()),c=[],s=null,le("requests").replaceChildren(),le("accessHelp").hidden=!0,le("presence").textContent="";for(let M of["manage","teamBar"])le(M).textContent="\u56E2\u961F\u6743\u9650"}function p(M){let q=le("requests");q.replaceChildren();for(let K of["manage","teamBar"])le(K).textContent="\u56E2\u961F\u6743\u9650"+(M.size?" \xB7 "+M.size+" \u5F85\u5BA1":"");for(let K of M.docs){let oe=K.data(),Y=document.createElement("section");Y.textContent=oe.name+" \xB7 "+oe.email+" \xB7 "+(oe.verified?"\u90AE\u7BB1\u5DF2\u9A8C\u8BC1":"\u7B49\u5F85\u90AE\u7BB1\u9A8C\u8BC1"),q.append(Y);let b=async w=>{if(confirm("\u8BF7\u6838\u5BF9 "+oe.email+" \u7684\u8EAB\u4EFD\u3002\u786E\u8BA4"+{admin:"\u6388\u4E88\u7BA1\u7406\u5458\u6743\u9650\uFF08\u542B\u6240\u6709\u6210\u5458\u8054\u7CFB\u65B9\u5F0F\uFF09",viewer:"\u8BBE\u4E3A\u89C2\u5BDF\u5458\uFF08\u53EF\u67E5\u770B\u5168\u90E8\u8131\u654F\u9879\u76EE\uFF09",reject:"\u62D2\u7EDD\u7533\u8BF7"}[w]+"\uFF1F"))try{await Gs(e,async y=>{let S=Qe(e,"roles",K.id),I=(await y.get(K.ref)).data();if(I?.status!=="pending"||I.email!==oe.email||I.name!==oe.name||(await y.get(S)).exists())throw Error();if(w!=="reject"){if(!I.verified)throw Error();y.set(S,{role:w,name:I.name,active:!0,icon:w})}y.update(K.ref,{status:w==="reject"?"rejected":"approved"})}),le("manage").onclick()}catch{alert("\u5BA1\u6279\u672A\u5B8C\u6210\uFF0C\u8BF7\u5237\u65B0\u5E76\u6838\u5BF9\u6743\u9650\u6216\u91CD\u590D\u8D26\u53F7")}};oe.verified&&(o2(Y,"\u6279\u51C6\u89C2\u5BDF\u5458",()=>b("viewer")),o2(Y,"\u6279\u51C6\u7BA1\u7406\u5458",()=>b("admin"))),o2(Y,"\u62D2\u7EDD",()=>b("reject"))}}let T=()=>{};function N(M){C(),T(),i=M,r={},le("account").close(),le("avatar").hidden=!M,M&&(d(),T=hr(Qe(e,"profiles",M.uid),q=>{i===M&&(r=q.data()||{},d())},()=>{}))}async function H(M,q){C(),s=M,d();let K=i,oe=l;if(M){if(M.active&&M.role!=="viewer"){M.role==="owner"&&u.push(hr(no(Mt(e,"accessRequests"),Em("status","==","pending")),y=>{oe===l&&p(y)},()=>{le("requests").textContent="\u52A0\u8F7D\u7533\u8BF7\u5931\u8D25"}));let Y=()=>{let y=c.filter(I=>I.at&&Date.now()-I.at.toMillis()<15e4),S=le("presence");S.replaceChildren();for(let I of y.slice(0,4)){let P=document.createElement("span");P.textContent=Array.from(I.name||"\u7BA1")[0],P.title=I.name,S.append(P)}y.length&&S.append(" "+y.length+" \u4EBA\u6D3B\u8DC3"),S.setAttribute("aria-label","\u8FD1\u671F\u6D3B\u8DC3\uFF1A"+y.map(I=>I.name).join("\u3001")),le("presence").title=y.map(I=>I.name).join("\u3001")},b=()=>{document.hidden||Nl(Qe(e,"presence",K.uid),{name:h().slice(0,24),at:qr()}).catch(()=>{}),Y()};u.push(hr(Mt(e,"presence"),y=>{oe===l&&(c=y.docs.map(S=>({...S.data(),id:S.id})),Y())},()=>{})),b();let w=setInterval(b,6e4);u.push(()=>clearInterval(w)),le("presence").onclick=()=>alert("\u6700\u8FD1\u7EA6\u4E24\u5206\u949F\u6D3B\u8DC3\uFF1A"+le("presence").title)}}else try{let Y=Qe(e,"profiles",K.uid);q&&!(await jr(Y)).exists()&&(await Nl(Y,{nickname:q,photo:""}),K.emailVerified||await Zc(K).catch(()=>Br("\u8BF7\u70B9\u51FB\u91CD\u65B0\u53D1\u9001\u9A8C\u8BC1\u90AE\u4EF6")));let b=(await jr(Y)).data()?.nickname||h();if(oe!==l||(await m(K,b),oe!==l))return;u.push(hr(Qe(e,"accessRequests",K.uid),w=>{if(oe!==l)return;let y=w.data();le("accessHelp").hidden=y?.status!=="pending"||y.verified,le("result").textContent=y?.status==="rejected"?"\u7533\u8BF7\u672A\u901A\u8FC7\uFF0C\u8BF7\u8054\u7CFB\u8D1F\u8D23\u4EBA\u3002":y?.verified?"\u5DF2\u63D0\u4EA4\u7533\u8BF7\uFF0C\u5BA1\u6279\u901A\u8FC7\u540E\u672C\u9875\u81EA\u52A8\u66F4\u65B0\u3002":"\u8BF7\u5B8C\u6210\u90AE\u7BB1\u9A8C\u8BC1\u540E\u7B49\u5F85\u8D85\u7EA7\u7BA1\u7406\u5458\u5BA1\u6279\u3002"},()=>Br("\u7533\u8BF7\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55")))}catch{oe===l&&Br("\u7533\u8BF7\u672A\u63D0\u4EA4\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u6216\u8054\u7CFB\u8D85\u7EA7\u7BA1\u7406\u5458\u3002")}}return{begin:N,role:H,clear:C,lookup:M=>c.find(q=>q.id===M)?.name}}var Im={settings:"workspaceSettings",projects:"projects",members:"members",contacts:"memberContacts",cameras:"cameras",logistics:"shipments",pictures:"media"};function Tm(n,e){if(!Object.hasOwn(Im,n)||!/^[-a-zA-Z0-9_]+$/.test(e))throw Error("\u65E0\u6548\u8BB0\u5F55");return[Im[n],e]}function ro(n){if(!n?.toDate)return"\u6B63\u5728\u786E\u8BA4\u65F6\u95F4\u2026";let e=new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23",timeZoneName:"shortOffset"}).formatToParts(n.toDate()),t=Object.fromEntries(e.map(r=>[r.type,r.value]));return t.month+"/"+t.day+" "+t.hour+":"+t.minute+":"+t.second+" "+t.timeZoneName.replace("GMT","UTC")}var bm={\u5317\u4EAC:[434.1,169.1],\u5929\u6D25:[441.9,178.5],\u6CB3\u5317\u7701:[415,191.5],\u77F3\u5BB6\u5E84:[415,191.5],\u5510\u5C71:[451.8,172.4],\u79E6\u7687\u5C9B:[465.9,168.7],\u90AF\u90F8:[414.9,208.7],\u90A2\u53F0:[415.1,203.2],\u4FDD\u5B9A:[424.8,181.6],\u5F20\u5BB6\u53E3:[418.8,158.3],\u627F\u5FB7:[449.4,156.3],\u6CA7\u5DDE:[438.6,188.3],\u5ECA\u574A:[437,173.7],\u8861\u6C34:[426.7,195.2],\u5C71\u897F\u7701:[395.5,193.7],\u592A\u539F:[395.5,193.7],\u5927\u540C:[403,166.9],\u9633\u6CC9:[405.8,193.7],\u957F\u6CBB:[401.1,213.7],\u664B\u57CE:[398.5,222],\u6714\u5DDE:[394.3,176],\u664B\u4E2D:[397.4,195.6],\u8FD0\u57CE:[380,227.7],\u5FFB\u5DDE:[397.3,187],\u4E34\u6C7E:[385.2,215],\u5415\u6881:[381.3,197.7],\u5185\u8499\u53E4\u81EA\u6CBB\u533A:[386.7,158.2],\u547C\u548C\u6D69\u7279:[386.7,158.2],\u5305\u5934:[368.4,160.1],\u4E4C\u6D77:[338.3,171.9],\u8D64\u5CF0:[459.6,140.7],\u901A\u8FBD:[492.6,124.6],\u9102\u5C14\u591A\u65AF:[369.9,170.2],\u547C\u4F26\u8D1D\u5C14:[467.6,57.4],\u5DF4\u5F66\u6DD6\u5C14:[344.2,158.9],\u4E4C\u5170\u5BDF\u5E03:[401.1,155.6],\u5174\u5B89\u76DF:[490.7,95.1],\u9521\u6797\u90ED\u52D2\u76DF:[430.9,120.7],\u963F\u62C9\u5584\u76DF:[327.1,181.9],\u8FBD\u5B81\u7701:[504.3,146.4],\u6C88\u9633:[504.3,146.4],\u5927\u8FDE:[486.2,181],\u978D\u5C71:[500,154.7],\u629A\u987A:[509.2,145.5],\u672C\u6EAA:[507.7,152.4],\u4E39\u4E1C:[513.8,166.5],\u9526\u5DDE:[481.4,154.6],\u8425\u53E3:[492.4,160],\u961C\u65B0:[486.5,143.9],\u8FBD\u9633:[501.8,152.8],\u76D8\u9526:[490.7,154.5],\u94C1\u5CAD:[508.4,140.5],\u671D\u9633:[474.5,149.1],\u846B\u82A6\u5C9B:[478.6,158.9],\u5409\u6797\u7701:[523.2,121.4],\u957F\u6625:[523.2,121.4],\u5409\u6797:[535.5,121.9],\u56DB\u5E73:[513.7,130],\u8FBD\u6E90:[521.5,133.2],\u901A\u5316:[529.4,147.3],\u767D\u5C71:[534.3,144.7],\u677E\u539F:[518.2,106.6],\u767D\u57CE:[498.4,100.6],\u5EF6\u8FB9\u671D\u9C9C\u65CF\u81EA\u6CBB\u5DDE:[565.1,133.1],\u9ED1\u9F99\u6C5F\u7701:[536.4,98.9],\u54C8\u5C14\u6EE8:[536.4,98.9],\u9F50\u9F50\u54C8\u5C14:[509.6,79.9],\u9E21\u897F:[579.8,104.4],\u9E64\u5C97:[572.8,80],\u53CC\u9E2D\u5C71:[581.6,88.3],\u5927\u5E86:[521.1,88.9],\u4F0A\u6625:[559,75.3],\u4F73\u6728\u65AF:[573.6,86.3],\u4E03\u53F0\u6CB3:[580.2,98.7],\u7261\u4E39\u6C5F:[566.2,113],\u9ED1\u6CB3:[545,45],\u7EE5\u5316:[539.9,88.4],\u5927\u5174\u5B89\u5CAD\u5730\u533A:[517.1,20],\u4E0A\u6D77:[484.7,273.2],\u6C5F\u82CF\u7701:[457.7,263.5],\u5357\u4EAC:[457.7,263.5],\u65E0\u9521:[473,269.1],\u5F90\u5DDE:[441.8,236.9],\u5E38\u5DDE:[469.5,266.7],\u82CF\u5DDE:[476.2,272.4],\u5357\u901A:[478.6,263.8],\u8FDE\u4E91\u6E2F:[461.8,232.8],\u6DEE\u5B89:[460.2,244.8],\u76D0\u57CE:[471.4,247.5],\u626C\u5DDE:[464.2,259.3],\u9547\u6C5F:[464.5,261.5],\u6CF0\u5DDE:[469.2,258.2],\u5BBF\u8FC1:[452.8,240.4],\u6D59\u6C5F\u7701:[471.5,284.6],\u676D\u5DDE:[471.5,284.6],\u5B81\u6CE2:[485.5,289.6],\u6E29\u5DDE:[476.7,312],\u5609\u5174:[477.5,278.8],\u6E56\u5DDE:[471,277.6],\u7ECD\u5174:[475.8,288],\u91D1\u534E:[466.5,298.9],\u8862\u5DDE:[458.7,300.7],\u821F\u5C71:[491.1,287.8],\u53F0\u5DDE:[484.3,304.1],\u4E3D\u6C34:[469.2,306.6],\u5B89\u5FBD\u7701:[442.8,265.7],\u5408\u80A5:[442.8,265.7],\u829C\u6E56:[453.8,272.1],\u868C\u57E0:[443.6,252.7],\u6DEE\u5357:[440.2,256.2],\u9A6C\u978D\u5C71:[455.1,267.7],\u6DEE\u5317:[437.9,240.3],\u94DC\u9675:[448.2,276.8],\u5B89\u5E86:[440.4,281.9],\u9EC4\u5C71:[453.2,291.5],\u6EC1\u5DDE:[453.2,260.4],\u961C\u9633:[428.2,253.2],\u5BBF\u5DDE:[439.8,244.4],\u516D\u5B89:[435.1,267],\u4EB3\u5DDE:[427.8,241.6],\u6C60\u5DDE:[444.9,280.1],\u5BA3\u57CE:[457.6,276.7],\u798F\u5EFA\u7701:[463.1,335.1],\u798F\u5DDE:[463.1,335.1],\u53A6\u95E8:[451.1,354.1],\u8386\u7530:[460.1,342.8],\u4E09\u660E:[446.4,332.8],\u6CC9\u5DDE:[455.9,349.1],\u6F33\u5DDE:[446.6,353.9],\u5357\u5E73:[451.8,328.4],\u9F99\u5CA9:[440.3,346.9],\u5B81\u5FB7:[465.3,328.1],\u6C5F\u897F\u7701:[428.9,303.9],\u5357\u660C:[428.9,303.9],\u666F\u5FB7\u9547:[442.1,296.5],\u840D\u4E61:[408.5,316.5],\u4E5D\u6C5F:[429.9,291.5],\u65B0\u4F59:[419.3,314.3],\u9E70\u6F6D:[440.3,309.1],\u8D63\u5DDE:[419.4,337.8],\u5409\u5B89:[419.9,322.7],\u5B9C\u6625:[413.9,314.3],\u629A\u5DDE:[433.6,312.2],\u4E0A\u9976:[449.7,306.7],\u5C71\u4E1C\u7701:[440,207.9],\u6D4E\u5357:[440,207.9],\u9752\u5C9B:[473.6,215],\u6DC4\u535A:[450.5,206.2],\u67A3\u5E84:[445.6,229.7],\u4E1C\u8425:[456.6,198.8],\u70DF\u53F0:[483.9,197.5],\u6F4D\u574A:[461.1,207.5],\u6D4E\u5B81:[435.9,223],\u6CF0\u5B89:[441.3,213.7],\u5A01\u6D77:[491.2,197.9],\u65E5\u7167:[464.6,222.9],\u4E34\u6C82:[453.3,227.2],\u5FB7\u5DDE:[433.1,198.6],\u804A\u57CE:[429.8,210.5],\u6EE8\u5DDE:[450.2,199.4],\u83CF\u6CFD:[424.7,225],\u6CB3\u5357\u7701:[406.7,230.9],\u90D1\u5DDE:[406.7,230.9],\u5F00\u5C01:[413.4,230.4],\u6D1B\u9633:[394.3,232],\u5E73\u9876\u5C71:[403.1,243.2],\u5B89\u9633:[413.5,214.8],\u9E64\u58C1:[413,219],\u65B0\u4E61:[408.8,224.4],\u7126\u4F5C:[402.4,225.1],\u6FEE\u9633:[420.4,218.8],\u8BB8\u660C:[408.3,239.7],\u6F2F\u6CB3:[410.3,245.1],\u4E09\u95E8\u5CE1:[381.9,230.7],\u5357\u9633:[395.4,252],\u5546\u4E18:[426.5,234.8],\u4FE1\u9633:[410.8,262.5],\u5468\u53E3:[416.5,244.6],\u9A7B\u9A6C\u5E97:[410.2,252.2],\u6D4E\u6E90:[395.9,226.9],\u6E56\u5317\u7701:[413,281],\u6B66\u6C49:[413,281],\u9EC4\u77F3:[420.8,285.4],\u5341\u5830:[377.9,256.2],\u5B9C\u660C:[382.9,279.6],\u8944\u9633:[391.4,263.5],\u9102\u5DDE:[418.9,283.2],\u8346\u95E8:[392,275.6],\u5B5D\u611F:[409.3,276.9],\u8346\u5DDE:[392.4,284.1],\u9EC4\u5188:[418.8,282.6],\u54B8\u5B81:[413.3,290],\u968F\u5DDE:[403.7,267.4],\u6069\u65BD\u571F\u5BB6\u65CF\u82D7\u65CF\u81EA\u6CBB\u5DDE:[364.9,284.6],\u4ED9\u6843:[404.5,283.6],\u6F5C\u6C5F:[399,282.9],\u5929\u95E8:[401.7,280.2],\u795E\u519C\u67B6\u6797\u533A:[376.7,267.1],\u6E56\u5357\u7701:[399.8,309.7],\u957F\u6C99:[399.8,309.7],\u682A\u6D32:[401.5,314],\u6E58\u6F6D:[399.4,314],\u8861\u9633:[396.1,325.2],\u90B5\u9633:[384.7,321.1],\u5CB3\u9633:[401.3,295.6],\u5E38\u5FB7:[386.9,299.5],\u5F20\u5BB6\u754C:[374.8,298.5],\u76CA\u9633:[393.6,305.2],\u90F4\u5DDE:[400.3,338.5],\u6C38\u5DDE:[386.1,330.8],\u6000\u5316:[369.8,317.4],\u5A04\u5E95:[390.1,315.3],\u6E58\u897F\u571F\u5BB6\u65CF\u82D7\u65CF\u81EA\u6CBB\u5DDE:[367.4,308.2],\u5E7F\u4E1C\u7701:[402.8,370.5],\u5E7F\u5DDE:[402.8,370.5],\u97F6\u5173:[405.9,350.4],\u6DF1\u5733:[410.9,377.4],\u73E0\u6D77:[405.5,381.3],\u6C55\u5934:[437.1,367.5],\u4F5B\u5C71:[401.2,371.7],\u6C5F\u95E8:[400.9,376.9],\u6E5B\u6C5F:[373.6,392.7],\u8302\u540D:[379.2,388.1],\u8087\u5E86:[394.7,371.4],\u60E0\u5DDE:[414.1,371],\u6885\u5DDE:[431.2,356.4],\u6C55\u5C3E:[423.6,374.7],\u6CB3\u6E90:[417,363],\u9633\u6C5F:[389.8,385.7],\u6E05\u8FDC:[400.5,363.8],\u4E1C\u839E:[407.5,371.4],\u4E2D\u5C71:[403.8,377.7],\u6F6E\u5DDE:[436.3,364.1],\u63ED\u9633:[433.6,365.5],\u4E91\u6D6E:[390.4,372.8],\u5E7F\u897F\u58EE\u65CF\u81EA\u6CBB\u533A:[353.2,374.1],\u5357\u5B81:[353.2,374.1],\u67F3\u5DDE:[364.1,356.2],\u6842\u6797:[373,344.7],\u68A7\u5DDE:[383,366.3],\u5317\u6D77:[361.2,390.3],\u9632\u57CE\u6E2F:[353.5,388.6],\u94A6\u5DDE:[356.2,384.4],\u8D35\u6E2F:[366,370.9],\u7389\u6797:[371.5,376.4],\u767E\u8272:[336.2,361.2],\u8D3A\u5DDE:[385.5,355],\u6CB3\u6C60:[350.6,351.6],\u6765\u5BBE:[362.3,363.2],\u5D07\u5DE6:[343.5,379.2],\u6D77\u5357\u7701:[373.3,407.6],\u6D77\u53E3:[373.3,407.6],\u4E09\u4E9A:[365.1,429],\u4E09\u6C99:[393.5,446],\u510B\u5DDE:[365.8,413.8],\u4E94\u6307\u5C71:[365.2,422.7],\u743C\u6D77:[374.7,417],\u6587\u660C:[377.5,412.6],\u4E07\u5B81:[373.9,422.4],\u4E1C\u65B9:[356.5,418.8],\u5B9A\u5B89\u53BF:[373.5,411.8],\u5C6F\u660C\u53BF:[371,415.6],\u6F84\u8FC8\u53BF:[370.1,411.2],\u4E34\u9AD8\u53BF:[366.9,409.1],\u767D\u6C99\u9ECE\u65CF\u81EA\u6CBB\u53BF:[364.5,417.3],\u660C\u6C5F\u9ECE\u65CF\u81EA\u6CBB\u53BF:[360.5,416.9],\u4E50\u4E1C\u9ECE\u65CF\u81EA\u6CBB\u53BF:[361.8,423],\u9675\u6C34\u9ECE\u65CF\u81EA\u6CBB\u53BF:[370.4,425.9],\u4FDD\u4EAD\u9ECE\u65CF\u82D7\u65CF\u81EA\u6CBB\u53BF:[367,424.4],\u743C\u4E2D\u9ECE\u65CF\u82D7\u65CF\u81EA\u6CBB\u53BF:[368.4,419.6],\u91CD\u5E86:[335,293.6],\u56DB\u5DDD\u7701:[310.7,280.1],\u6210\u90FD:[310.7,280.1],\u81EA\u8D21:[317.7,295.8],\u6500\u679D\u82B1:[287.2,329],\u6CF8\u5DDE:[324.4,301.3],\u5FB7\u9633:[314,274.5],\u7EF5\u9633:[317.4,270.4],\u5E7F\u5143:[328.3,258.8],\u9042\u5B81:[325.7,281.8],\u5185\u6C5F:[320.7,293],\u4E50\u5C71:[307.6,293],\u5357\u5145:[330.8,278.5],\u7709\u5C71:[308.3,287.4],\u5B9C\u5BBE:[316.3,302.9],\u5E7F\u5B89:[336.3,282.5],\u8FBE\u5DDE:[345,273.5],\u96C5\u5B89:[300,288.1],\u5DF4\u4E2D:[337.5,265.7],\u8D44\u9633:[316.4,286.5],\u963F\u575D\u85CF\u65CF\u7F8C\u65CF\u81EA\u6CBB\u5DDE:[292.2,265.2],\u7518\u5B5C\u85CF\u65CF\u81EA\u6CBB\u5DDE:[289.6,287.4],\u51C9\u5C71\u5F5D\u65CF\u81EA\u6CBB\u5DDE:[292.6,313.4],\u8D35\u5DDE\u7701:[337.1,329.1],\u8D35\u9633:[337.1,329.1],\u516D\u76D8\u6C34:[318.5,329],\u9075\u4E49:[339.4,315.5],\u5B89\u987A:[329.3,333.1],\u6BD5\u8282:[322.9,320.4],\u94DC\u4EC1:[361.9,315.4],\u9ED4\u897F\u5357\u5E03\u4F9D\u65CF\u82D7\u65CF\u81EA\u6CBB\u5DDE:[319,346.9],\u9ED4\u4E1C\u5357\u82D7\u65CF\u4F97\u65CF\u81EA\u6CBB\u5DDE:[349.8,329],\u9ED4\u5357\u5E03\u4F9D\u65CF\u82D7\u65CF\u81EA\u6CBB\u5DDE:[345.2,332.9],\u4E91\u5357\u7701:[297.1,347.5],\u6606\u660E:[297.1,347.5],\u66F2\u9756:[308,342],\u7389\u6EAA:[295.4,355.8],\u4FDD\u5C71:[261.7,346.7],\u662D\u901A:[307.2,320],\u4E3D\u6C5F:[272.3,325.5],\u666E\u6D31:[279.7,374.7],\u4E34\u6CA7:[270.9,361.4],\u695A\u96C4\u5F5D\u65CF\u81EA\u6CBB\u5DDE:[285.5,347.5],\u7EA2\u6CB3\u54C8\u5C3C\u65CF\u5F5D\u65CF\u81EA\u6CBB\u5DDE:[303.8,367.6],\u6587\u5C71\u58EE\u65CF\u82D7\u65CF\u81EA\u6CBB\u5DDE:[312.4,367.6],\u897F\u53CC\u7248\u7EB3\u50A3\u65CF\u81EA\u6CBB\u5DDE:[278,384],\u5927\u7406\u767D\u65CF\u81EA\u6CBB\u5DDE:[272.3,340.9],\u5FB7\u5B8F\u50A3\u65CF\u666F\u9887\u65CF\u81EA\u6CBB\u5DDE:[255.8,354.8],\u6012\u6C5F\u5088\u50F3\u65CF\u81EA\u6CBB\u5DDE:[258.5,337.8],\u8FEA\u5E86\u85CF\u65CF\u81EA\u6CBB\u5DDE:[267.1,314.1],\u897F\u85CF\u81EA\u6CBB\u533A:[181.3,292.1],\u9655\u897F\u7701:[359.5,236.8],\u7518\u8083\u7701:[308.2,215.3],\u9752\u6D77\u7701:[287.8,208.5],\u897F\u5B81:[287.8,208.5],\u6D77\u4E1C:[291,210],\u6D77\u5317\u85CF\u65CF\u81EA\u6CBB\u5DDE:[279,204.5],\u9EC4\u5357\u85CF\u65CF\u81EA\u6CBB\u5DDE:[290.2,221.8],\u6D77\u5357\u85CF\u65CF\u81EA\u6CBB\u5DDE:[276.2,212.6],\u679C\u6D1B\u85CF\u65CF\u81EA\u6CBB\u5DDE:[272.4,234.3],\u7389\u6811\u85CF\u65CF\u81EA\u6CBB\u5DDE:[240.1,252],\u6D77\u897F\u8499\u53E4\u65CF\u85CF\u65CF\u81EA\u6CBB\u5DDE:[243.7,199.5],\u5B81\u590F\u56DE\u65CF\u81EA\u6CBB\u533A:[332.8,186.4],\u94F6\u5DDD:[332.8,186.4],\u77F3\u5634\u5C71:[333.8,179.8],\u5434\u5FE0:[332,192.2],\u56FA\u539F:[332.9,215.9],\u4E2D\u536B:[321.9,197.8],\u65B0\u7586\u7EF4\u543E\u5C14\u81EA\u6CBB\u533A:[146.2,122.5],\u53F0\u6E7E\u7701:[485.1,347.5],\u9999\u6E2F\u7279\u522B\u884C\u653F\u533A:[411.7,380.2],\u6FB3\u95E8\u7279\u522B\u884C\u653F\u533A:[405.5,381.6],\u62C9\u8428:[181.3,292.1],\u65E5\u5580\u5219:[158.9,296.8],\u660C\u90FD:[241.8,274.4],\u6797\u829D:[213.6,292.1],\u5C71\u5357:[187.7,297.2],\u90A3\u66F2:[190.6,270.3],\u963F\u91CC\u5730\u533A:[71.1,258],\u897F\u5B89:[359.5,236.8],\u94DC\u5DDD:[359.8,229],\u5B9D\u9E21:[341.4,235.6],\u54B8\u9633:[357.1,236],\u6E2D\u5357:[365,234],\u5EF6\u5B89:[364.9,208.8],\u6C49\u4E2D:[340.3,251.1],\u6986\u6797:[367.4,188.5],\u5B89\u5EB7:[360.3,255.7],\u5546\u6D1B:[369.4,241.6],\u5170\u5DDE:[308.2,215.3],\u5609\u5CEA\u5173:[252.8,170.6],\u91D1\u660C:[291.9,185.8],\u767D\u94F6:[311.7,209.5],\u5929\u6C34:[327.2,233.1],\u6B66\u5A01:[296.3,192.8],\u5F20\u6396:[274.6,180.8],\u5E73\u51C9:[336.8,221.5],\u9152\u6CC9:[255.1,171.1],\u5E86\u9633:[346.4,219.2],\u5B9A\u897F:[316.3,221],\u9647\u5357:[319.3,247.3],\u4E34\u590F\u56DE\u65CF\u81EA\u6CBB\u5DDE:[302.1,220.8],\u7518\u5357\u85CF\u65CF\u81EA\u6CBB\u5DDE:[299.1,228.2],\u4E4C\u9C81\u6728\u9F50:[146.2,122.5],\u514B\u62C9\u739B\u4F9D:[118.7,100.8],\u5410\u9C81\u756A:[161.8,132.6],\u54C8\u5BC6:[205.1,134],\u660C\u5409\u56DE\u65CF\u81EA\u6CBB\u5DDE:[143,119.8],\u535A\u5C14\u5854\u62C9\u8499\u53E4\u81EA\u6CBB\u5DDE:[90.7,109.2],\u5DF4\u97F3\u90ED\u695E\u8499\u53E4\u81EA\u6CBB\u5DDE:[131.5,146.8],\u963F\u514B\u82CF\u5730\u533A:[72.7,154],\u514B\u5B5C\u52D2\u82CF\u67EF\u5C14\u514B\u5B5C\u81EA\u6CBB\u5DDE:[31.7,171.4],\u5580\u4EC0\u5730\u533A:[29.9,174.4],\u548C\u7530\u5730\u533A:[69.3,202.7],\u4F0A\u7281\u54C8\u8428\u514B\u81EA\u6CBB\u5DDE:[83.2,120.9],\u5854\u57CE\u5730\u533A:[99.9,87],\u963F\u52D2\u6CF0\u5730\u533A:[151.4,73.8],\u77F3\u6CB3\u5B50:[130.4,116.3],\u963F\u62C9\u5C14:[82.9,161.5],\u56FE\u6728\u8212\u514B:[60.8,169.6],\u4E94\u5BB6\u6E20:[145.3,118],\u5317\u5C6F:[148.2,79.8],\u94C1\u95E8\u5173:[125,146.1],\u53CC\u6CB3:[93.5,109.9],\u53EF\u514B\u8FBE\u62C9:[76.4,123.8],\u6606\u7389:[62.9,201.5],\u80E1\u6768\u6CB3:[118.3,111.7],\u4EAC\u90FD:[627.7,227.88],\u4F50\u8D3A:[570.9,248.91],\u718A\u672C:[578.07,256.22],\u9AD8\u677E:[610.37,237.52],\u540D\u53E4\u5C4B:[639.1,225.84],\u5B87\u90FD\u5BAB:[667.81,207.87],\u7532\u5E9C:[656.86,221.16],\u5927\u6D25:[631.1,225.04],\u524D\u6865:[659.22,209.72],\u4ED9\u53F0:[678.7,188.76],\u9759\u5188:[652.25,226.56],\u6C34\u6237:[672.65,211.89],\u90A3\u9738:[546.8,333.48],\u5C71\u5F62:[671.49,186.79],\u548C\u6B4C\u5C71:[623.43,241.08],\u957F\u5D0E:[557.54,255.76],\u79CB\u7530:[674.37,171.67],\u5188\u5C71:[607.84,229.31],\u798F\u5188:[574,244.92],\u5C90\u961C:[640.63,218.41],\u9752\u68EE:[674.86,157.43],\u5927\u962A:[625,231.72],\u957F\u91CE:[650.97,214.64],\u5927\u5206:[583.53,249.42],\u6D25:[635.22,234.12],\u5E7F\u5C9B:[597.66,232.19],\u672D\u5E4C:[683.5,131.28],\u795E\u6237:[622,231.72],\u5343\u53F6:[672.3,221.97],\u5BCC\u5C71:[642.67,208.49],\u4E1C\u4EAC:[666.9,219.72],\u57FC\u7389:[662.82,215.74],\u5C71\u53E3:[585.23,236.93],\u798F\u5C9B:[671.34,199.39],\u91D1\u6CFD:[639.83,202.44],\u798F\u4E95:[634.36,218.21],\u677E\u5C71:[597.02,245.76],\u5948\u826F:[628.97,236.15],\u677E\u6C5F:[594.14,228.56],\u76DB\u5188:[683.63,172.81],\u9E1F\u53D6:[612.58,223.97],\u5FB7\u5C9B:[611.77,241.31],\u9E7F\u513F\u5C9B:[579.93,268.91],\u65B0\u6F5F:[661.59,196.27],\u9AD8\u77E5:[600.59,248.38],\u5BAB\u5D0E:[581.91,262.8],\u6A2A\u6EE8:[666.4,222.72],\u51FD\u9986:[677.3,146.76],\u5C0F\u6A3D:[680,129.72],\u5DDD\u5D0E:[667,221.64],\u9570\u4ED3:[665.5,224.16],\u5B87\u6CBB:[628,229.44],\u53F0\u4E1C\u53BF:[480.27,373.96],\u5B9C\u5170\u53BF:[486.47,352.21],\u53F0\u5317:[485.64,346.98],\u4E91\u6797\u53BF:[474.03,363.89],\u6843\u56ED:[482.56,349.74],\u5C4F\u4E1C\u53BF:[476.55,379.31],\u53F0\u4E2D:[478.17,357.36],\u53F0\u5357:[473.36,370.19],\u57FA\u9686:[487.07,346.63],\u8FDE\u6C5F\u53BF:[475.03,331.58],\u5357\u6295\u53BF:[479.33,361.91],\u6F8E\u6E56\u53BF:[464.32,369.55],\u82D7\u6817\u53BF:[478.75,353.82],\u5609\u4E49:[474.51,366.25],\u65B0\u7AF9\u53BF:[481.5,351.76],\u65B0\u5317:[487.72,348.16],\u82B1\u83B2\u53BF:[483.95,363.19],\u9AD8\u96C4:[476.35,372.32],\u5F70\u5316\u53BF:[474.95,360.1],\u5609\u4E49\u53BF:[475.1,366.9],\u91D1\u95E8\u53BF:[453.83,354.51],\u65B0\u7AF9:[479.6,350.6],\u65B0\u52A0\u5761:[308.2,631.8],"\u65B0\u52A0\u5761\xB7\u4E2D\u533A":[308.5,632.16],"\u65B0\u52A0\u5761\xB7\u4E1C\u5317\u533A":[308.9,631.44],"\u65B0\u52A0\u5761\xB7\u897F\u5317\u533A":[307.7,631.2],"\u65B0\u52A0\u5761\xB7\u4E1C\u5357\u533A":[309.2,632.16],"\u65B0\u52A0\u5761\xB7\u897F\u5357\u533A":[307.3,632.04],\u963F\u62C9\u5DF4\u9A6C\u5DDE:[2002.65,256.51],\u963F\u62C9\u65AF\u52A0\u5DDE:[1340.9,-106.47],\u4E9A\u5229\u6851\u90A3\u5DDE:[1753.42,237.98],\u963F\u80AF\u8272\u5DDE:[1945.53,230.97],\u52A0\u5229\u798F\u5C3C\u4E9A\u5DDE:[1670.07,200.72],\u79D1\u7F57\u62C9\u591A\u5DDE:[1814.48,180.01],\u5EB7\u6D85\u72C4\u683C\u5DDE:[2143.34,149.78],\u7279\u62C9\u534E\u5DDE:[2114.21,178.29],\u534E\u76DB\u987F\u7279\u533A:[2099.96,181.29],\u4F5B\u7F57\u91CC\u8FBE\u5DDE:[2053.27,311.25],\u4F50\u6CBB\u4E9A\u5DDE:[2037.35,255.86],\u590F\u5A01\u5937\u5DDE:[1315.37,412.7],\u7231\u8FBE\u8377\u5DDE:[1715.18,102.03],\u4F0A\u5229\u8BFA\u4F0A\u5DDE:[1975.48,171.04],\u5370\u7B2C\u5B89\u7EB3\u5DDE:[2008.31,170.71],\u827E\u5965\u74E6\u5DDE:[1938.65,144.71],\u582A\u8428\u65AF\u5DDE:[1886.69,186.02],\u80AF\u5854\u57FA\u5DDE:[2022.6,194.4],\u8DEF\u6613\u65AF\u5B89\u90A3\u5DDE:[1944.24,275.84],\u7F05\u56E0\u5DDE:[2177.26,104.89],\u9A6C\u91CC\u5170\u5DDE:[2102.32,182.21],\u9A6C\u8428\u8BF8\u585E\u5DDE:[2149.03,141.69],\u5BC6\u6B47\u6839\u5DDE:[2017.94,123.22],\u660E\u5C3C\u82CF\u8FBE\u5DDE:[1924.92,90.69],\u5BC6\u897F\u897F\u6BD4\u5DDE:[1972.6,256.94],\u5BC6\u82CF\u91CC\u5DDE:[1945.17,188.32],\u8499\u5927\u62FF\u5DDE:[1776.66,87.63],\u5185\u5E03\u62C9\u65AF\u52A0\u5DDE:[1869.64,149.97],\u5185\u534E\u8FBE\u5DDE:[1703.33,185.99],\u65B0\u7F55\u5E03\u4EC0\u5C14\u5DDE:[2154.45,120],\u65B0\u6CFD\u897F\u5DDE:[2125.99,165.88],\u65B0\u58A8\u897F\u54E5\u5DDE:[1809.55,238.01],\u7EBD\u7EA6\u5DDE:[2109.35,134.62],\u5317\u5361\u7F57\u6765\u7EB3\u5DDE:[2065.97,225.39],\u5317\u8FBE\u79D1\u4ED6\u5DDE:[1865.54,78.4],\u4FC4\u4EA5\u4FC4\u5DDE:[2042.63,165.58],\u4FC4\u514B\u62C9\u4F55\u9A6C\u5DDE:[1897.84,224.18],\u4FC4\u52D2\u5188\u5DDE:[1664.81,118.49],\u5BBE\u5915\u6CD5\u5C3C\u4E9A\u5DDE:[2091.88,156.05],\u7F57\u5F97\u5C9B\u5DDE:[2154.08,147.97],\u5357\u5361\u7F57\u6765\u7EB3\u5DDE:[2064.39,244.61],\u5357\u8FBE\u79D1\u4ED6\u5DDE:[1867.46,117.4],\u7530\u7EB3\u897F\u5DDE:[2006.51,218.03],\u5F97\u514B\u8428\u65AF\u5DDE:[1873.14,273.66],\u72B9\u4ED6\u5DDE:[1754.51,174],\u4F5B\u8499\u7279\u5DDE:[2142.27,121.55],\u5F17\u5409\u5C3C\u4E9A\u5DDE:[2087.67,191.97],\u534E\u76DB\u987F\u5DDE:[1663.62,80.7],\u897F\u5F17\u5409\u5C3C\u4E9A\u5DDE:[2067.37,180.96],\u5A01\u65AF\u5EB7\u661F\u5DDE:[1966.22,111.29],\u6000\u4FC4\u660E\u5DDE:[1794.5,132]};function vm(n,e){let t=new Map(n.m.map(r=>[r.id,r]));return n.p.flatMap(r=>{let s=e.find(h=>h.id===r.id);if(!s||s.enabled===!1)return[];let i=(s.auto?r.name:s.title)?.trim();if(!i)return[];let o=n.c.filter(h=>h.pid===r.id).map((h,d)=>{let m=h.ids.map(M=>{let q=t.get(M),K=h.addressSlots?.[M];return q?.deleted?"":(!K||+K===(q?.currentSlot||1)?q:q?.otherAddress)?.city});!m[0]&&h.manualCity&&(m[0]=h.manualCity);let C=[h.origin||(h.type==="\u5916\u6D3E"?"\u91CD\u5E86":""),...m,h.lab,"\u91CD\u5E86"],p=0;for(;p<C.length-1&&h.legs?.[p]?.state==="\u5DF2\u7B7E\u6536";)p++;let T=h.legs?.[p]?.state,N=M=>typeof M=="string"&&Object.hasOwn(bm,M),H=s.route?C.filter(N):[];return{number:d+1,step:s.route?C.slice(0,p+1).filter(N).length-1:-1,code:s.details?String(h.num||"").slice(0,32):"",model:s.details?String(h.model||"").slice(0,60):"",link:s.links&&h.pub==="\u5DF2\u53D1\u5E03"?NE(h.post):"",frames:/^\d{1,4}$/.test(String(h.frames))?Number(h.frames):null,valid:/^\d{1,4}$/.test(String(h.valid))?Number(h.valid):null,posted:h.pub==="\u5DF2\u53D1\u5E03"&&/^\d{4}-\d{2}-\d{2}$/.test(h.posted)?h.posted:"",route:H,status:p===C.length-1?"\u5DF2\u56DE\u603B\u90E8":T==="\u5F02\u5E38"?"\u7269\u6D41\u5F02\u5E38":T==="\u8FD0\u8F93\u4E2D"?"\u8FD0\u8F93\u4E2D":p>m.length?"\u51B2\u626B\u5E97":p?"\u62CD\u6444\u4E2D":m.length?"\u5F85\u53D1\u8D27":"\u5F85\u5206\u914D",lab:["\u51B2\u626B\u4E2D","\u5DF2\u8FD4\u56FE","\u5DF2\u5F52\u6863"].includes(h.digital)?h.digital:"\u5F85\u51B2\u626B",pub:["\u6574\u7406\u4E2D","\u5F85\u53D1\u5E03","\u5DF2\u53D1\u5E03"].includes(h.pub)?h.pub:"\u672A\u53D1\u5E03"}}),c=new Set(n.c.filter(h=>h.pid===r.id).flatMap(h=>h.ids)),u=h=>n.m.filter(d=>!d.deleted&&h(d)).length,l=h=>typeof h=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(h)?h:"";return[{key:s.key||"",title:i.slice(0,100),completed:r.completed===!0,poster:s.poster&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(r.poster||"")?r.poster:"",cameras:o,code:Object.hasOwn(RE,r.code)?r.code:"",start:l(r.start),end:l(r.end),members:u(h=>h.projects?.includes(r.id)),assigned:u(h=>c.has(h.id))}]})}var RE={SP:["\u6625\u5B63","#137750","#def5e8"],SU:["\u590F\u5B63","#905b00","#fff1c7"],AU:["\u79CB\u5B63","#a4401b","#ffe6d9"],WI:["\u51AC\u5B63","#2868b6","#e0efff"],EX:["\u5FEB\u95EA / \u5916\u6D3E","#a22f69","#fde3ef"],TEST:["\u6D4B\u8BD5","#7343bb","#eee5ff"]};function NE(n){try{let e=new URL(n);if(e.protocol==="https:"&&!e.username&&!e.password)return e.href}catch{}return""}function a2(n,e){let t=n("viewBody"),r=t.querySelector("iframe");r||(r=document.createElement("iframe"),r.title="\u6F02\u6D41\u76F8\u673A \xB7 \u53EA\u8BFB\u5DE5\u4F5C\u533A",r.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox"),r.referrerPolicy="no-referrer",r.onload=()=>{r.ready60=!0,r.send60?.()},r.src="/workspace.html?v=060#readonly",t.replaceChildren(r)),r.send60=()=>r.contentWindow?.postMessage({type:"view60",projects:e,dark:document.documentElement.classList.contains("night")},"*"),r.ready60&&r.send60()}function Qa(n){if(n.schema!==1||![n.p,n.m,n.c].every(Array.isArray))throw Error("\u683C\u5F0F\u4E0D\u652F\u6301");for(let h of[n.p,n.m,n.c])if(h.some(d=>!d?.id)||new Set(h.map(d=>d.id)).size!==h.length)throw Error("\u7F3A\u5931\u6216\u91CD\u590D ID");let e=new Set(n.p.map(h=>h.id)),t=new Set(n.m.map(h=>h.id));if(n.c.some(h=>!e.has(h.pid)||!Array.isArray(h.ids)||h.ids.some(d=>!t.has(d))))throw Error("\u76F8\u673A\u5173\u8054\u7F3A\u5931");let r=[],s=(h,d,m)=>r.push([h,JSON.stringify(d),JSON.stringify(m)]),{p:i,m:o,c,images:u,...l}=n;s("settings",0,l);for(let h of i)s("projects",h.id,h);for(let h of o){let d={},m={};for(let[C,p]of Object.entries(h))(["id","role","deleted","starred","joined","everJoined","status"].includes(C)?d:m)[C]=p;s("members",h.id,d),s("contacts",h.id,m)}for(let h of c){let{legs:d,addressSlots:m,...C}=h;s("cameras",h.id,C),s("logistics",h.id,{legs:d,addressSlots:m})}for(let[h,d]of Object.entries(u||{}))s("pictures",h,d);return r}function Am(n){let e=r=>n.filter(s=>s[0]===r).map(([,s,i])=>[JSON.parse(s),JSON.parse(i)]),t=(r,s)=>{let i=new Map(e(s));return e(r).map(([o,c])=>{if(!i.has(o))throw Error("\u8BB0\u5F55\u4E0D\u5B8C\u6574");return{...c,...i.get(o)}})};return{...e("settings")[0][1],p:e("projects").map(r=>r[1]),m:t("members","contacts"),c:t("cameras","logistics"),images:Object.fromEntries(e("pictures"))}}function Sm(n,e=new Map,t=()=>crypto.randomUUID()){let r=[],s=Qa(n).map(([o,c,u])=>{let l=e.get(o+":"+c);if(l?.value===u)return[o,c,l.id];if(new TextEncoder().encode(u).length>9e5)throw Error("\u5355\u6761\u8BB0\u5F55\u8D85\u8FC7 900 KB");let h=t();return r.push({type:o,key:c,id:h,value:u}),[o,c,h]}),i=JSON.stringify(s);if(r.length>490||new TextEncoder().encode(i).length>8e5||new TextEncoder().encode(JSON.stringify(r)).length>69e5)throw Error("\u5355\u6B21\u53D8\u66F4\u8FC7\u5927\uFF0C\u9700\u5206\u6279\u8FC1\u79FB");return{writes:r,manifest:i}}var $a=(n,e)=>JSON.stringify(n)===JSON.stringify(e);function Ya(n){Qa(n);let e=new Set(n.p.map(t=>t.id));if(n.m.some(t=>t.projects?.some(r=>!e.has(r))))throw Error("\u6210\u5458\u5173\u8054\u7684\u9879\u76EE\u5DF2\u5220\u9664");return n}function Rm(n,e,t){let r=({rev:o,p:c,m:u,c:l,images:h,...d})=>d;if(!$a(r(n),r(e))||!$a(r(n),r(t)))throw Error("\u5DE5\u4F5C\u533A\u5DF2\u66FF\u6362\uFF0C\u65E0\u6CD5\u5408\u5E76");let s={...t,rev:Math.max(e.rev,t.rev)+1};function i(o){let c=m=>new Map(o==="images"?Object.entries(m.images||{}):m[o].map(C=>[C.id,C])),[u,l,h]=[n,e,t].map(c),d=new Map(h);for(let m of new Set([...u.keys(),...l.keys()])){let C=l.get(m),p=u.get(m),T=h.get(m);if(!($a(C,p)||$a(C,T))){if(!$a(p,T))throw Error("\u53CC\u65B9\u4FEE\u6539\u4E86\u540C\u4E00\u6761"+{p:"\u9879\u76EE",m:"\u6210\u5458",c:"\u76F8\u673A",images:"\u56FE\u7247"}[o]+"\u8BB0\u5F55");C===void 0?d.delete(m):d.set(m,C)}}return o==="images"?Object.fromEntries(d):[...d.values()]}for(let o of["p","m","c","images"])s[o]=i(o);for(let o of s.c)for(let c of o.ids)if(s.m.find(u=>u.id===c)?.deleted&&!n.c.some(u=>u.id===o.id&&u.ids.includes(c)))throw Error("\u65B0\u5206\u914D\u7684\u6210\u5458\u5DF2\u5220\u9664");return Ya(s)}function c2(n,e){return n.id!==e.id?[]:["p","m","c"].flatMap(t=>e[t].filter(r=>!r.deleted&&!n[t].some(s=>s.id===r.id&&!s.deleted)).map(r=>[t,r]))}function Nm(n,e,t,r){let s=structuredClone(n);if(!c2(n,e).some(([i,o])=>i===t&&o.id===r.id))throw Error("\u8BB0\u5F55\u5DF2\u5B58\u5728\u6216\u5DE5\u7A0B\u4E0D\u540C");if(s[t]=s[t].filter(i=>i.id!==r.id),s[t].push(structuredClone(r)),t==="p"){for(let i of e.c.filter(o=>o.pid===r.id)){if(s.c.some(o=>o.id===i.id))throw Error("\u76F8\u673A\u7F16\u53F7\u51B2\u7A81");s.c.push(i)}for(let i of s.m)!i.deleted&&e.m.some(o=>o.id===i.id&&o.projects?.includes(r.id))&&(i.projects=[...new Set([...i.projects||[],r.id])])}return t==="m"&&(s.m.at(-1).projects=(r.projects||[]).filter(i=>s.p.some(o=>o.id===i))),s.rev++,Ya(s)}function Pl(n){let e=new Map,t=(o,c)=>Qe(n,...Tm(o,c));async function r(o,c){if(!o?.manifest)return o;let u=JSON.parse(o.manifest),l=new Map,h=[];for(let m=0;m<u.length;m+=24)h.push(...await Promise.all(u.slice(m,m+24).map(async([C,p,T])=>{let N=C+":"+p,H=e.get(N),M=H?.id===T?H.value:(await jr(t(C,T))).data()?.value;if(!M)throw Error("\u6570\u636E\u4E0D\u5B8C\u6574");return l.set(N,{value:M,id:T}),[C,p,M]})));let d=JSON.stringify(Am(h));return c&&(e=l),{...o,payload:d}}function s(o,c,u,l,h){let d=JSON.parse(u),{writes:m,manifest:C}=Sm(d,e);for(let{type:K,id:oe,value:Y}of m)o.set(t(K,oe),{value:Y});let p=Qe(Mt(n,"auditLogs")),T=qr(),N={projects:d.p.length,members:d.m.filter(K=>!K.deleted).length,cameras:d.c.length},H=new Set(JSON.parse(C).map(([K,oe])=>K+":"+oe)),M=[...e.keys()].filter(K=>!H.has(K)),q=[...new Set([...m.map(K=>K.type),...M.map(K=>K.split(":")[0])])].join(",");return o.set(p,{uid:h,at:T,version:l,changes:m.length+M.length,details:q}),o.set(Qe(n,"summaries","counts"),{...N,version:l}),o.set(c,{version:l,uid:h,at:T,manifest:C,log:p.id}),()=>{for(let K of M)e.delete(K);for(let K of m)e.set(K.type+":"+K.key,K)}}function i(o){if(!o.manifest){e.clear();return}let c=new Map(JSON.parse(o.manifest).map(([u,l,h])=>[u+":"+l,h]));e=new Map(Qa(JSON.parse(o.payload)).map(([u,l,h])=>[u+":"+l,{value:h,id:c.get(u+":"+l)}]))}return{read:r,commit:s,accept:i}}var PE="firebase",OE="13.5.1";/**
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
 */Rt(PE,OE,"app");var A=n=>document.getElementById(n);function Jr(n,e){n==="host"&&e==="\u8BFB\u53D6\u5931\u8D25"&&(A("msg").textContent="\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5")}A("updates").onclick=()=>A("news").showModal();for(let n of[`V0.6.0 \u7EDF\u4E00\u5DE5\u4F5C\u533A
### \u4F53\u9A8C\u4FEE\u590D
- \u5168\u90E8\u9879\u76EE\u7EDF\u4E00\u8131\u654F\u5C55\u793A\uFF0C\u56E2\u961F\u8D26\u53F7\u53EF\u901A\u8FC7\u53D7\u4FE1\u670D\u52A1\u5220\u9664\u3002\u53EA\u8BFB\u5361\u7247\u4E0E\u5B8C\u6574\u5730\u56FE\u3001\u79FB\u52A8\u83DC\u5355\u3001\u5934\u50CF\u4E0E\u6DF1\u8272\u6A21\u5F0F\u3002`,`V0.5.9 \u534F\u4F5C\u4E0E\u79FB\u52A8\u7AEF
### \u5DE5\u4F5C\u533A
- \u624B\u673A\u62BD\u5C49\u83DC\u5355\u3001\u5168\u5C40\u89C2\u5BDF\u5458\u8303\u56F4\u3001\u64CD\u4F5C\u8BB0\u5F55\u4E0E\u56DE\u6536\u7AD9\u3002`,`V0.5.8 \u8D26\u53F7\u5BA1\u6279\u4E0E\u8DE8\u65F6\u533A\u534F\u4F5C
### \u56E2\u961F
- \u652F\u6301\u6635\u79F0\u3001\u5934\u50CF\u3001\u90AE\u7BB1\u9A8C\u8BC1\u3001\u5BC6\u7801\u627E\u56DE\u4E0E\u5F85\u5BA1\u6279\u63D0\u9192\u3002\u6309\u8D26\u53F7\u5F00\u653E\u89C2\u5BDF\u5458\u9879\u76EE\u3002
- \u540C\u6B65\u680F\u4F7F\u7528\u67E5\u770B\u8005\u5F53\u5730\u65F6\u95F4\u53CA UTC \u504F\u79FB\u3002\u4F18\u5316\u4FDD\u5B58\u5EF6\u8FDF\u548C\u6D3B\u52A8\u63D0\u793A\u3002
- Excel \u4E0E\u6210\u5458\u5BFC\u5165\u6A21\u677F\u652F\u6301\u4E24\u5957\u6536\u4EF6\u5730\u5740\uFF1B\u65E7 23 \u5217\u683C\u5F0F\u7EE7\u7EED\u53EF\u7528\u3002
- Firestore \u4E1A\u52A1\u96C6\u5408\u6539\u4E3A\u7A33\u5B9A\u540D\u79F0\uFF0C\u65E7\u5E93\u53EA\u4F5C\u8FC1\u79FB\u6765\u6E90\u3002`,`V0.5.7 \u89C2\u5BDF\u5458\u9879\u76EE\u4E0E\u8D26\u53F7\u6CE8\u518C
### \u56E2\u961F\u534F\u4F5C
- \u89C2\u5BDF\u5458\u53EF\u6D4F\u89C8\u9879\u76EE\u5361\u7247\u3001\u9879\u76EE\u8BE6\u60C5\u548C\u83B7\u51C6\u5C55\u793A\u7684\u8DEF\u7EBF\u3002\u52FE\u9009\u9879\u76EE\u540E\u9ED8\u8BA4\u4F7F\u7528\u5F53\u524D\u9879\u76EE\u540D\uFF0C\u4E5F\u53EF\u8BBE\u7F6E\u522B\u540D\u3002
- \u652F\u6301\u90AE\u7BB1\u6CE8\u518C\u4E0E\u7B49\u5F85\u6388\u6743\uFF0C\u4F18\u5316\u6DF1\u8272\u5BFC\u822A\u3001\u7AD9\u70B9\u56FE\u6807\u548C\u767B\u5F55\u5165\u53E3\u3002`,`V0.5.6 \u81EA\u52A8\u63A5\u6536\u4E0E\u53EA\u8BFB\u770B\u677F
### \u4E91\u7AEF\u5DE5\u4F5C\u533A
- \u5404\u9875\u9762\u7A7A\u95F2\u65F6\u81EA\u52A8\u63A5\u6536\u4E91\u7AEF\u7248\u672C\uFF0C\u7F16\u8F91\u4E2D\u6682\u7F13\u5237\u65B0\u3002\u6062\u590D\u83DC\u5355\u5206\u5C42\u5C55\u793A\u3002
- \u8D85\u7BA1\u53EF\u6309\u9879\u76EE\u8BBE\u7F6E\u89C2\u5BDF\u5458\u5C55\u793A\u540D\u79F0\uFF0C\u57CE\u5E02\u8DEF\u7EBF\u9700\u53E6\u884C\u5F00\u542F\u3002
- \u5916\u89C2\u5207\u6362\u79FB\u81F3\u5DE6\u4E0B\u89D2\uFF0C\u767B\u5F55\u9875\u65B0\u589E\u66F4\u65B0\u8BB0\u5F55\uFF0C\u79FB\u9664\u6D4B\u8BD5\u4FE1\u53F7\u3002`,`V0.5.5 \u56E2\u961F\u534F\u4F5C\u4E0E\u6570\u636E\u4FDD\u62A4
### \u5DE5\u4F5C\u533A
- \u7A7A\u95F2\u65F6\u63A5\u6536\u66F4\u65B0\uFF0C\u51B2\u7A81\u65F6\u53EF\u5C1D\u8BD5\u6309\u8BB0\u5F55\u5408\u5E76\uFF1B\u652F\u6301\u5F53\u524D\u6807\u7B7E\u9875\u4E34\u65F6\u8349\u7A3F\u3002
- \u4ECE\u8FD1\u671F\u5386\u53F2\u627E\u56DE\u5DF2\u5220\u8BB0\u5F55\uFF0C\u652F\u6301\u52A0\u5BC6\u5907\u4EFD\u9884\u89C8\u3002\u4EC5\u9650\u865A\u6784\u6570\u636E\u3002
- \u89D2\u8272\u56FE\u6807\u3001\u56E2\u961F\u6743\u9650\u4E0E\u4FDD\u5B58\u8BB0\u5F55\u5206\u680F\uFF0C\u70B9\u51FB\u5916\u89C2\u56FE\u6807\u5207\u6362\u4E3B\u9898\u3002`,`V0.5.4 \u8D26\u53F7\u4E0E\u5206\u533A\u5B58\u50A8
### \u5171\u4EAB\u6D4B\u8BD5
- \u65B0\u589E UID \u6388\u6743\u3001\u89C2\u5BDF\u5458\u7EDF\u8BA1\u4E0E\u5DE5\u7A0B\u4FDD\u5B58\u8BB0\u5F55\u3002
- \u62C6\u5206\u9879\u76EE\u3001\u6210\u5458\u3001\u8054\u7CFB\u65B9\u5F0F\u3001\u76F8\u673A\u3001\u7269\u6D41\u53CA\u56FE\u7247\uFF1B\u652F\u6301\u6D45\u8272\u3001\u6DF1\u8272\u548C\u8DDF\u968F\u7CFB\u7EDF\u3002`,`V0.5.3 \u5171\u4EAB\u534F\u4F5C
### \u5DE5\u4F5C\u533A
- \u8FDB\u5165\u540E\u81EA\u52A8\u8F7D\u5165\uFF0C\u63D0\u4EA4\u540E\u5EF6\u8FDF\u4FDD\u5B58\uFF0C\u4FDD\u7559\u624B\u52A8\u4FDD\u5B58\u4E0E\u51B2\u7A81\u63D0\u793A\u3002
- \u6574\u5408\u5DE5\u5177\u680F\uFF0C\u663E\u793A\u8D26\u53F7\u4E0E\u4FEE\u6539\u65F6\u95F4\uFF1B\u6700\u8FD1\u4E94\u4EFD\u5386\u53F2\u53EF\u6062\u590D\u4E3A\u8349\u7A3F\u3002`,`V0.5.2 \u4E91\u7AEF\u5DE5\u4F5C\u533A
### \u5171\u4EAB\u6D4B\u8BD5
- \u652F\u6301\u624B\u52A8\u4FDD\u5B58\u3001\u8F7D\u5165\u3001\u7248\u672C\u901A\u77E5\u53CA\u5E76\u53D1\u8986\u76D6\u4FDD\u62A4\u3002`,`V0.5.1 \u5728\u7EBF\u7BA1\u7406\u754C\u9762\u6D4B\u8BD5
### \u5728\u7EBF\u7CFB\u7EDF
- \u63A5\u5165\u539F V0.1.0 \u7BA1\u7406\u754C\u9762\u53CA\u73B0\u6709\u529F\u80FD\uFF0C\u767B\u5F55\u5E76\u901A\u8FC7\u6D4B\u8BD5\u767D\u540D\u5355\u540E\u53EF\u8FDB\u5165\u4E34\u65F6\u5DE5\u4F5C\u533A\u3002
- \u4FDD\u7559\u4E91\u7AEF\u8054\u673A\u8BCA\u65AD\u9875\uFF1B\u4E1A\u52A1\u6570\u636E\u4E0D\u4E0A\u4F20\u3001\u4E0D\u4FDD\u5B58\u5230\u6D4F\u89C8\u5668\u6301\u4E45\u5B58\u50A8\uFF0C\u5237\u65B0\u6216\u9000\u51FA\u540E\u6E05\u7A7A\u3002
- \u6682\u505C\u771F\u5B9E\u5DE5\u7A0B\u5BFC\u5165\u3002\u4FDD\u7559\u6D4B\u8BD5\u5DE5\u7A0B\u5BFC\u51FA\uFF1B\u5386\u53F2\u672C\u5730\u7248\u4E0D\u53D7\u5F71\u54CD\u3002
- \u51C6\u5907 cloud-beta \u5206\u652F\u4E13\u7528 Hosting \u81EA\u52A8\u90E8\u7F72\u5DE5\u4F5C\u6D41\uFF0C\u5C1A\u672A\u8FDE\u63A5 GitHub\u3002
- \u4E2D\u56FD\u5927\u9646\u7F51\u7EDC\u517C\u5BB9\u6027\u3001\u751F\u4EA7\u6743\u9650\u3001\u4E1A\u52A1\u4E91\u540C\u6B65\u4ECD\u5F85\u9A8C\u8BC1\u3002`,`V0.5.0 \u4E91\u7AEF\u8FDE\u63A5\u6D4B\u8BD5
### \u5728\u7EBF\u7CFB\u7EDF
- \u65B0\u589E Firebase Hosting\u3001Authentication \u4E0E Firestore \u6D4B\u8BD5\u4FE1\u53F7\u8BFB\u5199\u3002
- \u901A\u8FC7\u6D4B\u8BD5\u4EBA\u5458 UID \u767D\u540D\u5355\u4FDD\u62A4\u6D4B\u8BD5\u4FE1\u53F7\uFF0C\u652F\u6301\u8DE8\u8BBE\u5907\u5B9E\u65F6\u76D1\u542C\u3002`,`V0.1.0 \u53CC\u5730\u5740\u3001\u9879\u76EE\u5907\u6CE8\u4E0E\u8DEF\u7EBF\u56FE\u5BFC\u51FA \xB7 \u672C\u5730\u7248
 
### \u9879\u76EE\u7BA1\u7406

- \u65B0\u5EFA\u548C\u7F16\u8F91\u9879\u76EE\u65F6\u53EF\u586B\u5199\u591A\u884C\u5907\u6CE8\uFF0C\u5217\u8868\u663E\u793A\u6458\u8981\uFF0C\u8BE6\u60C5\u663E\u793A\u5168\u6587\u3002

### \u6210\u5458\u6863\u6848

- \u624B\u673A\u53F7\u79FB\u81F3\u6536\u4EF6\u5730\u5740\uFF0C\u6BCF\u5957\u5730\u5740\u53EF\u5355\u72EC\u4FDD\u5B58\u533A\u53F7\u53CA\u53F7\u7801\u3002
- \u589E\u52A0\u56FD\u9645\u533A\u53F7\u9009\u62E9\u3001\u53F7\u7801\u683C\u5F0F\u9884\u89C8\u53CA\u5355\u4EBA\u548C\u6279\u91CF\u5BFC\u5165\u8BC6\u522B\uFF0C\u6A21\u677F\u4FDD\u7559 23 \u5217\u3002
- \u7F8E\u56FD\u5730\u5740\u6309\u95E8\u724C\u8857\u9053\u3001\u516C\u5BD3\u5355\u5143\u3001\u57CE\u5E02\u3001\u5DDE\u548C\u90AE\u7F16\u6392\u5217\u3002

- \u4FEE\u590D\u6210\u5458\u6863\u6848\u300C\u5176\u4ED6\u5E74\u4EFD\u300D\u6587\u5B57\u88AB\u88C1\u5207\u7684\u95EE\u9898\u3002
 
### \u53CC\u5730\u5740\u7BA1\u7406

- \u6BCF\u4F4D\u6210\u5458\u53EF\u4FDD\u5B58\u4E24\u5957\u72EC\u7ACB\u6536\u4EF6\u5730\u5740\uFF0C\u5E76\u6307\u5B9A\u73B0\u7528\u5730\u5740\u3002\u65E7\u5730\u5740\u4FDD\u7559\u4E3A\u5730\u5740\u4E00\u3002
- \u65B0\u5206\u914D\u7684\u76F8\u673A\u9ED8\u8BA4\u4F7F\u7528\u5F53\u65F6\u7684\u73B0\u7528\u5730\u5740\u3002\u5207\u6362\u73B0\u7528\u5730\u5740\u4E0D\u6539\u53D8\u5DF2\u5206\u914D\u76F8\u673A\u7684\u5730\u5740\u9009\u62E9\uFF0C\u4ECD\u53EF\u5728\u62CD\u6444\u4E0E\u7269\u6D41\u4E2D\u624B\u52A8\u4FEE\u6539\u3002

### \u6210\u5458\u7BA1\u7406

- \u5728\u540D\u5355\u53F3\u4E0B\u89D2\u65B0\u589E\u60AC\u6D6E\u6309\u94AE\uFF0C\u53EF\u4E00\u952E\u56DE\u5230\u9876\u90E8\u6216\u76F4\u63A5\u65B0\u5EFA\u6210\u5458\uFF0C\u65E0\u9700\u6EDA\u56DE\u5DE5\u5177\u680F\u3002

### \u5BFC\u822A\u4E0E\u5DE5\u7A0B\u4FDD\u62A4

- \u6240\u6709\u9875\u9762\u589E\u52A0\u56DE\u5230\u9876\u90E8\u6309\u94AE\u3002\u9879\u76EE\u9875\u548C\u6210\u5458\u9875\u5206\u522B\u63D0\u4F9B\u5FEB\u6377\u65B0\u5EFA\u9879\u76EE\u3001\u5FEB\u6377\u65B0\u5EFA\u6210\u5458\u3002
- \u9009\u62E9\u5BFC\u5165\u6587\u4EF6\u524D\u63D0\u793A\u8986\u76D6\u98CE\u9669\uFF0C\u53EF\u53D6\u6D88\u6216\u5148\u5907\u4EFD\u5F53\u524D\u5DE5\u7A0B\u3002

### \u6F02\u6D41\u5730\u56FE

- \u76F8\u673A\u7F16\u53F7\u548C\u72B6\u6001\u4FDD\u7559\u5728\u9996\u884C\uFF0C\u6240\u5C5E\u9879\u76EE\u72EC\u5360\u7B2C\u4E8C\u884C\u3002

- \u4F18\u5148\u6309\u9996\u4F4D\u62CD\u6444\u6210\u5458\u7684\u5730\u5740\u5B9A\u4F4D\uFF0C\u5176\u6B21\u4F7F\u7528\u8D77\u59CB\u57CE\u5E02\uFF0C\u6700\u540E\u4F7F\u7528\u6307\u5B9A\u9996\u7AD9\u57CE\u5E02\u3002\u4E09\u9879\u90FD\u65E0\u6CD5\u5B9A\u4F4D\u65F6\u9690\u85CF\u8BE5\u8DEF\u7EBF\u3002
- \u8DEF\u7EBF\u9ED8\u8BA4\u6309\u76F8\u673A\u7F16\u53F7\u964D\u5E8F\u6392\u5217\uFF0C\u4ECD\u53EF\u624B\u52A8\u5207\u6362\u5E76\u4FDD\u5B58\u504F\u597D\u3002

### \u8DEF\u7EBF\u5BFC\u51FA

- \u4E24\u79CD SVG \u8DEF\u7EBF\u56FE\u7EDF\u4E00\u91C7\u7528\u5730\u56FE\u3001\u56FE\u4F8B\u548C\u5206\u76F8\u673A\u8DEF\u7EBF\u5361\u7247\u5E03\u5C40\uFF0C\u6309\u5F53\u524D\u7B5B\u9009\u8303\u56F4\u81EA\u52A8\u8C03\u6574\u5730\u56FE\u89C6\u91CE\u3002
- \u542B\u59D3\u540D\u7248\u4FDD\u7559\u9690\u79C1\u786E\u8BA4\uFF0C\u5E76\u5728\u56FE\u4E0A\u6807\u660E\u4EC5\u9650\u5185\u90E8\u4F7F\u7528\u3002
`,`V0.0.9 \u6210\u5458\u7BA1\u7406\u4E0E\u5168\u7403\u8DEF\u7EBF \xB7 \u672C\u5730\u7248

### \u9879\u76EE\u7BA1\u7406

- \u9879\u76EE\u5217\u8868\u548C\u8BE6\u60C5\u9875\u7EDF\u4E00\u6309\u300C\u9879\u76EE\u603B\u4EBA\u6570\u300D\u300C\u5DF2\u5206\u914D\u4EBA\u6570\u300D\u300C\u672C\u9879\u76EE\u76F8\u673A\u6570\u300D\u6392\u5217\u7EDF\u8BA1\u6570\u636E\u3002

### \u6210\u5458\u7BA1\u7406

- \u6839\u636E\u59D3\u540D\u3001\u6635\u79F0\u548C\u7A97\u53E3\u5BBD\u5EA6\u81EA\u52A8\u8C03\u6574\u6BCF\u884C\u5361\u7247\u6570\u91CF\uFF0C\u6700\u591A\u56DB\u5217\u3002
- \u5728\u9875\u9762\u9876\u90E8\u663E\u793A\u300C\u7B5B\u9009\u4EBA\u6570 / \u603B\u4EBA\u6570\u300D\uFF0C\u968F\u641C\u7D22\u548C\u7B5B\u9009\u6761\u4EF6\u540C\u6B65\u66F4\u65B0\u3002
- \u6309\u9879\u76EE\u7B5B\u9009\u65F6\uFF0C\u5217\u51FA\u6240\u6709\u5E26\u8BE5\u9879\u76EE\u6807\u7B7E\u7684\u6210\u5458\uFF0C\u5305\u62EC\u5C1A\u672A\u5206\u914D\u76F8\u673A\u7684\u6210\u5458\u3002
- \u65B0\u589E\u300C\u53EA\u770B\u5DF2\u5206\u914D\u76F8\u673A\u300D\u9009\u9879\uFF0CExcel \u5BFC\u51FA\u8303\u56F4\u4E0E\u7B5B\u9009\u7ED3\u679C\u4E00\u81F4\u3002
- \u5206\u522B\u7528\u4E24\u4E2A\u6807\u7B7E\u663E\u793A\u662F\u5426\u53C2\u52A0\u8FC7\u9879\u76EE\u3001\u662F\u5426\u5DF2\u5206\u914D\u76F8\u673A\u3002
- \u6210\u5458\u5361\u7247\u76F4\u63A5\u663E\u793A\u5907\u6CE8\u3002\u661F\u6807\u6210\u5458\u7F6E\u9876\u663E\u793A\uFF0C\u4E5F\u53EF\u5355\u72EC\u7B5B\u9009\u3002
- \u56FD\u5185\u5730\u5740\u4F18\u5148\u663E\u793A\u57CE\u5E02\uFF0C\u6D77\u5916\u5730\u5740\u4FDD\u7559\u56FD\u5BB6\u540D\uFF0C\u5982\u300C\u7F8E\u56FD-\u52A0\u5229\u798F\u5C3C\u4E9A\u5DDE\u300D\u300C\u65E5\u672C-\u4E1C\u4EAC\u300D\u3002

### \u6210\u5458\u6863\u6848\u4E0E\u5BFC\u5165

- \u5C06\u624B\u673A\u53F7\u4E0E\u90AE\u7BB1\u3001\u5FAE\u4FE1\u6635\u79F0\u4E0E\u5FAE\u4FE1\u53F7\u5206\u522B\u653E\u5728\u540C\u4E00\u884C\uFF0C\u7EDF\u4E00\u65E5\u671F\u3001\u4E0B\u62C9\u6846\u548C\u5E74\u4EFD\u9009\u9879\u7684\u9AD8\u5EA6\u3002
- \u79FB\u9664\u300C\u4EC5\u540D\u5FC5\u586B\u300D\u63D0\u793A\uFF0C\u5C06\u300C\u8BC6\u522B\u300D\u6309\u94AE\u79FB\u81F3\u8F93\u5165\u6846\u53F3\u4FA7\uFF0C\u81EA\u52A8\u533A\u5206\u6536\u4EF6\u4FE1\u606F\u548C\u5355\u4EBA\u6A21\u677F\u3002
- \u652F\u6301\u5728\u6210\u5458\u7BA1\u7406\u9875\u4E0B\u8F7D\u300C\u6F02\u6D41\u76F8\u673A_\u6210\u5458\u5BFC\u5165Skill.txt\u300D\u3002
- \u5355\u4EBA\u548C\u6279\u91CF\u5BFC\u5165\u7EDF\u4E00\u4F7F\u7528 23 \u5217\u7AD6\u7EBF\u5206\u9694\u6A21\u677F\uFF0C\u66F4\u65B0\u8F93\u5165\u6846\u793A\u4F8B\uFF0C\u79FB\u9664\u65E7\u7248 JSON \u5BFC\u5165\u3002

### \u76F8\u673A\u4E0E\u7269\u6D41

- \u76F8\u673A\u6863\u6848\u6807\u9898\u4F18\u5148\u663E\u793A\u6240\u5C5E\u9879\u76EE\uFF0C\u62CD\u6444\u4E3B\u9898\u6539\u4E3A\u8F85\u52A9\u4FE1\u606F\u3002
- \u5728\u57FA\u672C\u4FE1\u606F\u4E2D\u65B0\u589E\u5907\u6CE8\u548C\u52A0\u6025\u9009\u9879\u3002\u76F8\u673A\u5361\u7247\u76F4\u63A5\u663E\u793A\u5907\u6CE8\uFF0C\u52A0\u6025\u76F8\u673A\u4EE5\u7EA2\u8272\u7A81\u51FA\u663E\u793A\u3002

### \u6F02\u6D41\u5730\u56FE

- \u65B0\u589E\u4E16\u754C\u5730\u56FE\uFF0C\u652F\u6301\u6A2A\u5411\u5FAA\u73AF\u62D6\u52A8\u3002
- \u65B0\u589E\u97E9\u56FD\u3001\u6FB3\u5927\u5229\u4E9A\u3001\u65B0\u897F\u5170\u53CA\u4E1C\u5357\u4E9A\u7B49\u56FD\u5BB6\u7EA7\u7AD9\u70B9\uFF0C\u65E0\u9700\u9009\u62E9\u7701\u5E02\u3002
- \u5C06\u5730\u56FE\u79FB\u81F3\u9875\u9762\u9876\u90E8\uFF0C\u6309\u76F8\u673A\u5728\u4E0B\u65B9\u5206\u5361\u663E\u793A\u8DEF\u7EBF\u548C\u8FDB\u5EA6\u3002
- \u5DF2\u89C4\u5212\u7684\u8DEF\u7EBF\u65E0\u9700\u7B49\u5230\u53D1\u8D27\u5373\u53EF\u67E5\u770B\u3002\u672A\u5230\u8FBE\u8DEF\u6BB5\u4F7F\u7528\u865A\u7EBF\uFF0C\u5DF2\u7B7E\u6536\u8DEF\u6BB5\u4F7F\u7528\u5B9E\u7EBF\u3002
- \u4FEE\u590D\u653E\u5927\u5730\u56FE\u65F6\u8DEF\u7EBF\u8FC7\u7C97\u7684\u95EE\u9898\uFF0C\u7F29\u653E\u65F6\u7EBF\u5BBD\u4FDD\u6301\u4E3A 2 px\u3002

### \u8DEF\u7EBF\u5BFC\u51FA

- \u63D0\u4F9B\u8131\u654F\u548C\u542B\u59D3\u540D\u4E24\u79CD SVG \u8DEF\u7EBF\u56FE\u3002\u4E24\u79CD\u6587\u4EF6\u5747\u4E0D\u542B\u7535\u8BDD\u548C\u8BE6\u7EC6\u5730\u5740\u3002
- \u5BFC\u51FA\u542B\u59D3\u540D\u8DEF\u7EBF\u56FE\u524D\uFF0C\u987B\u9605\u8BFB\u9690\u79C1\u63D0\u793A\u5E76\u786E\u8BA4\u4F7F\u7528\u6743\u9650\u3002
`,`V0.0.8 \u6210\u5458\u5F55\u5165\u4E0E\u5E74\u5EA6\u7BA1\u7406 \xB7 \u672C\u5730\u7248

### \u6210\u5458\u7BA1\u7406

- \u5C06\u59D3\u540D\u62C6\u4E3A\u300C\u59D3\u300D\u548C\u300C\u540D\u300D\uFF0C\u53EA\u586B\u540D\u5373\u53EF\u5EFA\u6863\uFF0C\u652F\u6301\u4EC5\u63D0\u4F9B\u82F1\u6587\u540D\u7684\u6210\u5458\u3002
- \u5728\u59D3\u540D\u4E0B\u65B9\u663E\u793A\u5FAE\u4FE1\u6635\u79F0\uFF0C\u672A\u586B\u5199\u65F6\u663E\u793A\u300C\u672A\u586B\u6635\u79F0\u300D\u3002
- \u6536\u4EF6\u5730\u533A\u9ED8\u8BA4\u4E3A\u7A7A\uFF0C\u5361\u7247\u6807\u51FA\u5C1A\u672A\u786E\u8BA4\u7684\u7535\u8BDD\u3001\u5730\u5740\u548C\u5FAE\u4FE1\u53F7\u7B49\u4FE1\u606F\u3002
- \u6536\u4EF6\u8D44\u6599\u4E0D\u5B8C\u6574\u65F6\u7981\u7528\u590D\u5236\u6309\u94AE\uFF0C\u8865\u9F50\u540E\u53EF\u590D\u5236\u5230\u5FEB\u9012\u5C0F\u7A0B\u5E8F\u3002
- \u65B0\u589E\u5FAE\u4FE1\u4E3B\u52A8\u62A5\u540D\u9009\u9879\uFF0C\u5206\u914D\u76F8\u673A\u65F6\u4F18\u5148\u5B89\u6392\u4E3B\u52A8\u62A5\u540D\u7684\u6210\u5458\u3002
- \u6839\u636E\u76F8\u673A\u5206\u914D\u8BB0\u5F55\u6807\u8BB0\u300C\u672A\u53C2\u52A0\u8FC7\u300D\u6210\u5458\u3002

### \u5B66\u4E1A\u4E0E\u53C2\u4E0E\u5E74\u4EFD

- \u7533\u8BF7\u5E74\u4EFD\u3001\u6BD5\u4E1A\u5E74\u4EFD\u548C\u5E74\u7EA7\u652F\u6301\u81EA\u52A8\u6362\u7B97\uFF0C\u4E5F\u53EF\u624B\u52A8\u4FEE\u6B63\u3002
- \u6839\u636E\u52A0\u5165\u65F6\u95F4\u548C\u6240\u9009\u9879\u76EE\u81EA\u52A8\u52FE\u9009\u53C2\u4E0E\u5E74\u4EFD\uFF0C\u4FDD\u7559\u624B\u52A8\u53D6\u6D88\u7684\u9009\u62E9\u3002

### \u540D\u5355\u5BFC\u5165\u4E0E\u5BFC\u51FA

- \u65B0\u589E\u5355\u4EBA\u548C\u6279\u91CF\u6587\u672C\u5BFC\u5165\uFF0C\u5F53\u65F6\u4F7F\u7528 JSON Lines \u683C\u5F0F\uFF0C\u540E\u7EED\u7531 V0.0.9 \u7684\u987A\u5E8F\u6A21\u677F\u53D6\u4EE3\u3002
- \u652F\u6301\u6309\u7B5B\u9009\u7ED3\u679C\u5BFC\u51FA Excel \u540D\u5355\u3002\u6587\u4EF6\u4E0D\u52A0\u5BC6\uFF0C\u5BFC\u51FA\u524D\u987B\u786E\u8BA4\u9690\u79C1\u63D0\u793A\u3002

### \u7F8E\u56FD\u7EBF\u8DEF

- \u65B0\u589E\u7F8E\u56FD 50 \u5DDE\u53CA\u534E\u76DB\u987F\u7279\u533A\u7684\u5730\u5740\u9009\u9879\u3001\u5DDE\u7EA7\u5730\u56FE\u548C\u8DE8\u6D0B\u8DEF\u7EBF\u3002
- \u6279\u91CF\u5BFC\u5165\u652F\u6301\u5DDE\u540D\u548C\u4E24\u5B57\u6BCD\u7F29\u5199\u3002\u57CE\u5E02\u4E0E\u90AE\u7F16\u53EF\u7A0D\u540E\u8865\u586B\uFF0C\u590D\u5236\u5BC4\u4EF6\u8D44\u6599\u524D\u987B\u8865\u9F50\u3002
`,`V0.0.7 \u9879\u76EE\u5C55\u793A\u4E0E\u5BC4\u4EF6\u5FEB\u6377\u64CD\u4F5C

### \u9879\u76EE\u7BA1\u7406

- \u56FA\u5B9A\u5DF2\u5206\u914D\u4EBA\u6570\u3001\u76F8\u673A\u548C\u652F\u51FA\u4E09\u5217\u7684\u4F4D\u7F6E\uFF0C\u907F\u514D\u6D77\u62A5\u548C\u91D1\u989D\u957F\u5EA6\u5F71\u54CD\u5BF9\u9F50\u3002
- \u9879\u76EE\u8BE6\u60C5\u91C7\u7528\u6BDB\u73BB\u7483\u80CC\u666F\uFF0C\u4FDD\u7559\u6E05\u6670\u6D77\u62A5\u7F29\u7565\u56FE\uFF0C\u5E76\u964D\u4F4E\u80CC\u666F\u6A21\u7CCA\u5EA6\u3002
- \u65E0\u6D77\u62A5\u9879\u76EE\u4F7F\u7528\u76F8\u540C\u5916\u6846\uFF0C\u6309\u5B63\u8282\u6216\u9879\u76EE\u7C7B\u578B\u663E\u793A\u67D4\u548C\u5E95\u8272\u3002

### \u6210\u5458\u7BA1\u7406

- \u5728\u6536\u4EF6\u5730\u5740\u9875\u4E00\u952E\u590D\u5236\u59D3\u540D\u3001\u7535\u8BDD\u3001\u7701\u5E02\u53CA\u4E24\u884C\u5730\u5740\u3002\u6D4F\u89C8\u5668\u9650\u5236\u526A\u8D34\u677F\u65F6\u63D0\u4F9B\u624B\u52A8\u590D\u5236\u6846\u3002
- \u6210\u5458\u5361\u7247\u53EA\u4FDD\u7559\u5E74\u4EFD\u6807\u7B7E\uFF0C\u4E0D\u518D\u91CD\u590D\u663E\u793A\u300C\u53C2\u4E0E\u5E74\u4EFD\u300D\u5B57\u6837\u3002

### \u76F8\u673A\u4E0E\u53D1\u5E03

- \u76F8\u673A\u578B\u53F7\u6539\u7528\u4E0B\u62C9\u83DC\u5355\uFF0C\u652F\u6301\u5185\u7F6E\u578B\u53F7\u548C\u5DF2\u5BFC\u5165\u5DE5\u7A0B\u4E2D\u7684\u5386\u53F2\u578B\u53F7\u3002
- \u6DFB\u52A0\u53D1\u5E03\u94FE\u63A5\u540E\uFF0C\u70B9\u51FB\u300C\u67E5\u770B\u53D1\u5E03\u5185\u5BB9\u300D\u53EF\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u539F\u6587\uFF0C\u70B9\u51FB\u5361\u7247\u5176\u4ED6\u4F4D\u7F6E\u4ECD\u53EF\u7F16\u8F91\u3002

### \u5BFC\u822A\u4E0E\u64CD\u4F5C

- \u5C06\u53D1\u5E03\u7BA1\u7406\u79FB\u81F3\u8D39\u7528\u5206\u6790\u4E0A\u65B9\uFF0C\u9876\u680F\u4F9D\u6B21\u663E\u793A\u5BFC\u5165\u5DE5\u7A0B\u3001\u5BFC\u51FA\u5DE5\u7A0B\u548C\u65B0\u5EFA\u7A7A\u767D\u5DE5\u4F5C\u533A\u3002
- \u5BFC\u5165\u548C\u5BFC\u51FA\u6309\u94AE\u7EDF\u4E00\u4F7F\u7528\u9ED1\u8272\u6587\u5B57\uFF0C\u5BFC\u5165\u7BAD\u5934\u671D\u4E0B\uFF0C\u5BFC\u51FA\u7BAD\u5934\u671D\u4E0A\u3002
- \u66F4\u65B0\u8BB0\u5F55\u9ED8\u8BA4\u5C55\u5F00\u6700\u65B0\u7248\u672C\uFF0C\u5386\u53F2\u7248\u672C\u53EF\u72EC\u7ACB\u5C55\u5F00\u3002

### \u95EE\u9898\u4FEE\u590D

- \u4FEE\u590D\u641C\u7D22\u6846\u8F93\u5165\u51B2\u7A81\uFF0C\u652F\u6301\u8F93\u5165\u641C\u7D22\u3001\u56DE\u8F66\u548C\u70B9\u51FB\u641C\u7D22\u6309\u94AE\u3002
- \u9650\u5236\u9875\u9762\u6A2A\u5411\u56DE\u5F39\uFF0C\u4FDD\u6301\u5730\u56FE\u7F29\u653E\u65F6\u5730\u540D\u548C\u8282\u70B9\u7684\u663E\u793A\u5927\u5C0F\u7A33\u5B9A\u3002
`,`V0.0.6 \u5E74\u5EA6\u540D\u5355\u4E0E\u8DE8\u56FD\u5730\u5740

### \u6210\u5458\u7BA1\u7406

- \u652F\u6301\u4E3A\u5355\u4E2A\u6210\u5458\u9009\u62E9\u591A\u4E2A\u53C2\u4E0E\u5E74\u4EFD\uFF0C\u4E5F\u53EF\u6279\u91CF\u589E\u51CF\u5E74\u4EFD\u6807\u7B7E\u3002
- \u652F\u6301\u7EC4\u5408\u7B5B\u9009\u5E74\u4EFD\u3001\u72B6\u6001\u548C\u9879\u76EE\u3002\u65E7\u6863\u6848\u4E0D\u81EA\u52A8\u7EED\u5165\u4E0B\u4E00\u5E74\u5EA6\u3002
- \u4FEE\u590D\u5206\u7EC4\u4E2D\u53EA\u6709\u4E00\u4EBA\u65F6\u5361\u7247\u5360\u6EE1\u6574\u884C\u7684\u95EE\u9898\u3002

### \u9879\u76EE\u7BA1\u7406

- \u5C06\u6D77\u62A5\u79FB\u81F3\u9879\u76EE\u540D\u79F0\u53F3\u4FA7\uFF0C\u7EDF\u4E00\u5217\u8868\u5DE6\u4FA7\u7684\u6807\u9898\u4F4D\u7F6E\u3002
- \u4FEE\u590D\u5916\u6D3E\u548C\u6D4B\u8BD5\u9879\u76EE\u65E0\u6CD5\u9009\u62E9\u5E74\u4EFD\u7684\u95EE\u9898\u3002\u4FEE\u6539\u5E74\u4EFD\u53EA\u5F71\u54CD\u540E\u7EED\u76F8\u673A\u7F16\u53F7\uFF0C\u4E0D\u6539\u5199\u65E7\u7F16\u53F7\u6216\u81EA\u5B9A\u4E49\u540D\u79F0\u3002

### \u5730\u5740\u4E0E\u5730\u56FE

- \u6210\u5458\u5730\u5740\u3001\u76F8\u673A\u8D77\u70B9\u3001\u6307\u5B9A\u9996\u7AD9\u3001\u51B2\u626B\u5E97\u548C\u7269\u6D41\u9014\u7ECF\u5730\u7EDF\u4E00\u6309\u56FD\u5BB6\u3001\u5730\u533A\u3001\u57CE\u5E02\u9010\u7EA7\u9009\u62E9\u3002
- \u589E\u52A0\u65E5\u672C\u5C90\u961C\u53BF\u9AD8\u5C71\u5E02\uFF0C\u6269\u5927\u5730\u56FE\u62D6\u52A8\u8303\u56F4\uFF0C\u89E3\u51B3\u65E5\u672C\u4E1C\u90E8\u65E0\u6CD5\u67E5\u770B\u7684\u95EE\u9898\u3002
- \u6309\u90FD\u9053\u5E9C\u53BF\u6807\u8BB0\u65E5\u672C\u7EBF\u8DEF\uFF1A\u7070\u8272\u8868\u793A\u672A\u5230\u8FBE\uFF0C\u9EC4\u8272\u8868\u793A\u62CD\u6444\u4E2D\uFF0C\u7EFF\u8272\u8868\u793A\u5DF2\u8F6C\u5BC4\u6216\u5B8C\u6210\u3002

### \u5DE5\u4F5C\u533A

- \u5C06\u5BFC\u5165\u3001\u5BFC\u51FA\u548C\u65B0\u5EFA\u7A7A\u767D\u5DE5\u4F5C\u533A\u79FB\u81F3\u5168\u5C40\u9876\u680F\uFF0C\u5207\u6362\u9875\u9762\u540E\u4ECD\u53EF\u4F7F\u7528\u3002
`,`V0.0.5 \u4E9A\u6D32\u8DEF\u7EBF\u3001\u9879\u76EE\u6D77\u62A5\u4E0E\u51B2\u626B\u5206\u6790

### \u9879\u76EE\u7BA1\u7406

- \u5C06\u300C\u6570\u636E\u603B\u89C8\u300D\u66F4\u540D\u4E3A\u300C\u9879\u76EE\u7BA1\u7406\u300D\uFF0C\u65B0\u589E\u5B63\u8282\u3001\u5916\u6D3E\u548C\u6D4B\u8BD5\u9879\u76EE\u7B5B\u9009\u3002
- \u6839\u636E\u5E74\u4EFD\u548C\u5B63\u8282\u81EA\u52A8\u751F\u6210\u300C2027\u6625\u5B63\u300D\u7B49\u9879\u76EE\u540D\u79F0\u3002
- \u652F\u6301\u4E0A\u4F20\u3001\u5C55\u793A\u53CA\u79FB\u9664\u9879\u76EE\u6D77\u62A5\u3002

### \u6210\u5458\u7BA1\u7406

- \u6309\u6D3B\u8DC3\u3001\u5F85\u786E\u8BA4\u3001\u6682\u505C\u53C2\u4E0E\u548C\u5DF2\u9000\u51FA\u5206\u7EC4\u7EDF\u8BA1\u4EBA\u6570\uFF0C\u652F\u6301\u53E0\u52A0\u9879\u76EE\u7B5B\u9009\u3002

### \u76F8\u673A\u4E0E\u5730\u56FE

- \u6307\u5B9A\u9996\u7AD9\u57CE\u5E02\u65F6\uFF0C\u4F18\u5148\u4F7F\u7528\u8BE5\u57CE\u5E02\u800C\u975E\u9996\u4F4D\u6210\u5458\u7684\u5730\u5740\u3002
- \u5916\u6D3E\u76F8\u673A\u9ED8\u8BA4\u4ECE\u91CD\u5E86\u51FA\u53D1\u3002EX \u540E\u7684\u4E24\u4F4D\u57CE\u5E02\u7F29\u5199\u53EF\u624B\u52A8\u4FEE\u6539\uFF0C\u90E8\u5206\u57CE\u5E02\u652F\u6301\u81EA\u52A8\u5EFA\u8BAE\u3002
- \u65B0\u589E\u4E9A\u6D32\u3001\u65E5\u672C\u548C\u65B0\u52A0\u5761\u89C6\u89D2\uFF0C\u663E\u793A\u65E5\u672C\u90FD\u9053\u5E9C\u53BF\u8FB9\u754C\u3002
- \u8865\u5145\u65E5\u672C\u90E8\u5206\u57CE\u5E02\u3001\u65B0\u52A0\u5761\u5730\u533A\u53CA\u53F0\u6E7E\u7701\u53BF\u5E02\u9009\u9879\u3002

### \u51B2\u626B\u5206\u6790

- \u6309\u9879\u76EE\u663E\u793A\u51FA\u7247\u7387\u73AF\u5F62\u56FE\uFF0C\u652F\u6301\u5C55\u5F00\u67E5\u770B\u5355\u53F0\u76F8\u673A\u660E\u7EC6\u3002
- \u51FA\u7247\u7387\u6309\u6709\u6548\u7167\u7247\u5408\u8BA1\u9664\u4EE5\u5DF2\u8BB0\u5F55\u603B\u5F20\u6570\u8BA1\u7B97\u3002\u7A7A\u767D\u8BB0\u5F55\u4E0D\u8BA1\uFF0C\u660E\u786E\u586B\u5165\u7684\u96F6\u5F20\u8BA1\u5165\u7EDF\u8BA1\u3002

### \u5DE5\u4F5C\u533A

- \u6E05\u7A7A\u524D\u663E\u793A\u8BB0\u5F55\u6570\u91CF\uFF0C\u652F\u6301\u53D6\u6D88\u3001\u5148\u5BFC\u51FA\u6216\u52FE\u9009\u786E\u8BA4\u540E\u6E05\u7A7A\u3002
- \u5C06 R \u7F16\u53F7\u6539\u4E3A\u300C\u4FDD\u5B58\u8BA1\u6570\u300D\uFF0C\u65B0\u589E\u53EF\u6298\u53E0\u7684\u7248\u672C\u66F4\u65B0\u8BB0\u5F55\u3002
`,`V0.0.4 \u8DE8\u9879\u76EE\u7EDF\u8BA1\u4E0E\u5DE5\u7A0B\u4EA4\u63A5

### \u51B2\u626B\u4E0E\u8D39\u7528\u5206\u6790

- Film Lab \u548C\u8D39\u7528\u5206\u6790\u65B0\u589E\u300C\u6240\u6709\u9879\u76EE\u300D\u9009\u9879\uFF0C\u652F\u6301\u67E5\u770B\u5168\u5C40\u6C47\u603B\u6216\u5355\u4E2A\u9879\u76EE\u3002
- \u6309\u7B5B\u9009\u8303\u56F4\u7EDF\u8BA1\u603B\u652F\u51FA\u3001\u5404\u9879\u8D39\u7528\u548C\u91C7\u8D2D\u5747\u4EF7\u3002\u672A\u586B\u5199\u91C7\u8D2D\u4EF7\u7684\u76F8\u673A\u4E0D\u8BA1\u5165\u5747\u4EF7\u3002

### \u6863\u6848\u4E0E\u5217\u8868

- \u6210\u5458\u6863\u6848\u5206\u4E3A\u57FA\u672C\u8D44\u6599\u3001\u6536\u4EF6\u5730\u5740\u548C\u6D3B\u52A8\u9879\u76EE\u4E09\u4E2A\u9009\u9879\u5361\u3002
- \u7528\u4E0D\u540C\u989C\u8272\u533A\u5206\u76F8\u673A\u3001\u7269\u6D41\u3001\u51B2\u626B\u548C\u53D1\u5E03\u72B6\u6001\u3002
- \u9879\u76EE\u652F\u6301\u6309\u5F00\u59CB\u65E5\u671F\u3001\u540D\u79F0\u3001\u76F8\u673A\u6570\u548C\u4EBA\u6570\u6392\u5E8F\u3002\u5404\u4E1A\u52A1\u9875\u5206\u522B\u8BB0\u4F4F\u5F53\u524D\u6D4F\u89C8\u5668\u7684\u6392\u5E8F\u504F\u597D\u3002

### \u5DE5\u7A0B\u5BFC\u51FA

- \u5DE5\u7A0B\u6587\u4EF6\u7EDF\u4E00\u547D\u540D\u4E3A\u300C\u6F02\u6D41\u76F8\u673A_YYYYMMDD_HHmmss.drift\u300D\uFF0C\u65F6\u95F4\u53D6\u81EA\u5BFC\u51FA\u8BBE\u5907\u7684\u672C\u5730\u65F6\u949F\u3002
`,`V0.0.3 \u9879\u76EE\u540D\u5355\u4E0E\u76F8\u673A\u5206\u7EC4

### \u6210\u5458\u7BA1\u7406

- \u9ED8\u8BA4\u663E\u793A\u5B8C\u6574\u540D\u518C\uFF0C\u300C\u672A\u5206\u914D\u300D\u4EC5\u5217\u51FA\u672A\u7ED1\u5B9A\u4EFB\u4F55\u76F8\u673A\u7684\u6210\u5458\u3002
- \u8BE5\u7248\u672C\u6309\u76F8\u673A\u5206\u914D\u8BB0\u5F55\u7B5B\u9009\u9879\u76EE\u6210\u5458\uFF0CV0.0.9 \u8D77\u6539\u4E3A\u6309\u9879\u76EE\u6807\u7B7E\u7B5B\u9009\u3002
- \u652F\u6301\u5728\u9879\u76EE\u548C\u6210\u5458\u6863\u6848\u4E24\u5904\u8C03\u6574\u9879\u76EE\u5F52\u5C5E\u3002\u79FB\u51FA\u9879\u76EE\u524D\u987B\u5148\u89E3\u9664\u5BF9\u5E94\u7684\u76F8\u673A\u7ED1\u5B9A\u3002

### \u76F8\u673A\u4E0E\u53D1\u5E03

- \u76F8\u673A\u6309\u9879\u76EE\u5206\u7EC4\uFF0C\u7D27\u51D1\u5361\u7247\u7A81\u51FA\u663E\u793A\u7F16\u53F7\u3001\u72B6\u6001\u3001\u5F53\u524D\u57CE\u5E02\u548C\u7269\u6D41\u8FDB\u5EA6\u3002
- \u53D1\u5E03\u7BA1\u7406\u6539\u7528\u6309\u9879\u76EE\u5206\u7EC4\u7684\u5C0F\u5361\u7247\u3002

### \u6F02\u6D41\u5730\u56FE

- \u652F\u6301\u540C\u65F6\u67E5\u770B\u591A\u4E2A\u9879\u76EE\u7684\u6F02\u6D41\u8DEF\u7EBF\u3002
`,`V0.0.2 \u9879\u76EE\u5361\u7247\u4E0E\u6210\u5458\u5206\u7C7B

### \u9879\u76EE\u7BA1\u7406

- \u9879\u76EE\u5361\u7247\u6309\u5F00\u59CB\u65E5\u671F\u4ECE\u65B0\u5230\u65E7\u6392\u5217\uFF0C\u70B9\u51FB\u5373\u53EF\u8FDB\u5165\u8BE6\u60C5\u3002
- \u4E3A\u6625\u3001\u590F\u3001\u79CB\u3001\u51AC\u3001\u5916\u6D3E\u548C\u6D4B\u8BD5\u9879\u76EE\u5206\u522B\u8BBE\u7F6E\u989C\u8272\u4E0E\u6807\u8BC6\u3002
- \u5728\u9879\u76EE\u4E2D\u53EF\u9009\u62E9\u5DF2\u6709\u6210\u5458\u6216\u65B0\u5EFA\u6863\u6848\uFF0C\u540C\u4E00\u6210\u5458\u53EF\u52A0\u5165\u591A\u4E2A\u9879\u76EE\u3002

### \u6210\u5458\u7BA1\u7406

- \u65B0\u589E\u8D1F\u8D23\u8001\u5E08\u3001\u8D1F\u8D23\u4EBA\u548C\u53C2\u4E0E\u4EBA\u5458\u4E09\u79CD\u7C7B\u522B\u3002
- \u6839\u636E\u5206\u914D\u60C5\u51B5\u5224\u65AD\u6D3B\u8DC3\u6216\u5F85\u786E\u8BA4\u72B6\u6001\uFF0C\u652F\u6301\u624B\u52A8\u6539\u4E3A\u6682\u505C\u53C2\u4E0E\u6216\u5DF2\u9000\u51FA\u3002

### \u76F8\u673A\u4E0E\u5730\u56FE

- \u76F8\u673A\u8BE6\u60C5\u6309\u7528\u9014\u5206\u680F\uFF0C\u7F29\u5C0F Film Lab \u5361\u7247\uFF0C\u65B9\u4FBF\u6BD4\u8F83\u591A\u53F0\u76F8\u673A\u3002
- \u5C06\u7F29\u5C0F\u3001\u653E\u5927\u548C\u590D\u4F4D\u6309\u94AE\u5408\u5E76\u4E3A\u4E00\u7EC4\u3002
`,`V0.0.1 \u7A7A\u767D\u5DE5\u4F5C\u533A\u4E0E\u57FA\u7840\u7BA1\u7406

### \u9879\u76EE\u4E0E\u6210\u5458

- \u63D0\u4F9B\u4E0D\u542B\u9ED8\u8BA4\u5B66\u751F\u6863\u6848\u7684\u7A7A\u767D\u5DE5\u4F5C\u533A\uFF0C\u652F\u6301\u56DB\u5B63\u9879\u76EE\u3001\u72EC\u7ACB\u5916\u6D3E\u9879\u76EE\u548C\u6D4B\u8BD5\u9879\u76EE\u3002
- \u521D\u7248\u5EFA\u6863\u8981\u6C42\u586B\u5199\u59D3\u540D\u3001\u5FAE\u4FE1\u53F7\u3001\u7535\u8BDD\u3001\u7701\u5E02\u548C\u7B2C\u4E00\u884C\u5730\u5740\uFF0C\u90AE\u7BB1\u53CA\u7B2C\u4E8C\u884C\u5730\u5740\u9009\u586B\u3002
- \u652F\u6301\u7C98\u8D34\u6536\u4EF6\u4FE1\u606F\uFF0C\u81EA\u52A8\u8BC6\u522B\u540E\u53EF\u624B\u52A8\u6821\u6B63\u3002
- \u652F\u6301\u5355\u72EC\u6216\u6279\u91CF\u5220\u9664\u6210\u5458\uFF0C\u5DF2\u7ED1\u5B9A\u7684\u8FD0\u5355\u4FDD\u7559\u533F\u540D\u7AD9\u4F4D\u3002
- \u5220\u9664\u9879\u76EE\u65F6\u4FDD\u7559\u5168\u5C40\u6210\u5458\u6863\u6848\u3002

### \u6F02\u6D41\u6D41\u7A0B

- \u5173\u8054\u76F8\u673A\u91C7\u8D2D\u3001\u53C2\u4E0E\u6210\u5458\u3001\u5206\u6BB5\u8FD0\u5355\u3001\u51B2\u626B\u8FD4\u56FE\u3001\u8D39\u7528\u53CA\u53D1\u5E03\u8BB0\u5F55\u3002
- \u6F02\u6D41\u5730\u56FE\u652F\u6301\u6EDA\u8F6E\u7F29\u653E\u548C\u9F20\u6807\u62D6\u52A8\u3002

### \u5DE5\u7A0B\u5907\u4EFD

- \u652F\u6301\u52A0\u5BC6\u5BFC\u5165\u548C\u5BFC\u51FA\u5DE5\u7A0B\uFF0C\u5BC6\u7801\u81F3\u5C11 8 \u4F4D\uFF0C\u987B\u5305\u542B\u82F1\u6587\u5927\u5199\u5B57\u6BCD\u3001\u5C0F\u5199\u5B57\u6BCD\u548C\u534A\u89D2\u7279\u6B8A\u7B26\u53F7\u3002
`]){let[e,...t]=n.split(`
`),r=document.createElement("details"),s=document.createElement("summary");s.textContent=e,r.append(s);for(let i of t.filter(o=>o.startsWith("- "))){let o=document.createElement("p");o.textContent=i.slice(2),r.append(o)}r.open=!A("notes").childElementCount,A("notes").append(r)}function l2(n){A("msg").textContent=n.code==="permission-denied"?"\u5C1A\u672A\u6388\u6743\uFF0C\u8BF7\u8054\u7CFB\u9879\u76EE\u6240\u6709\u8005\u6838\u5BF9 UID \u4E0E\u6570\u636E\u5E93\u89C4\u5219\u3002":"\u64CD\u4F5C\u672A\u5B8C\u6210\uFF1A"+(n.code||"\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u9879\u76EE\u914D\u7F6E")}var bt,Pm=matchMedia("(prefers-color-scheme:dark)"),xE={auto:"M3 4h18v13H3z M12 17v4m-4 0h8",light:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5L20 20M4 20l1.5-1.5M18.5 5.5L20 4",dark:"M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",owner:"M3 6l5 5 4-8 4 8 5-5-2 11H5z M6 21h12",admin:"M12 2l9 4v6q-1 6-9 10-8-4-9-10V6z M8 12l3 3 5-6",viewer:"M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"};function h2(n){let e=document.createElement("template");return e.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+xE[n]+'"/></svg>',e.content.firstChild}var u2={auto:"\u8DDF\u968F\u7CFB\u7EDF",light:"\u6D45\u8272",dark:"\u6DF1\u8272"},Om=n=>({auto:"light",light:"dark",dark:"auto"})[n]||"auto";function Ol(){let n=A("theme"),e=Object.hasOwn(u2,n.value)?n.value:"auto";n.replaceChildren(h2(e)),n.title=u2[e]+" \xB7 \u70B9\u51FB\u5207\u6362\u5230"+u2[Om(e)],n.setAttribute("aria-label",n.title);let t=e==="dark"||e==="auto"&&Pm.matches;document.documentElement.classList.toggle("night",t),bt?.postMessage({theme:t}),A("viewBody").querySelector("iframe")?.contentWindow?.postMessage({type:"theme60",dark:t},"*");try{localStorage.setItem("appearance054",e)}catch{}}try{A("theme").value=localStorage.getItem("appearance054")||"auto"}catch{}A("theme").onclick=()=>{A("theme").value=Om(A("theme").value),Ol()};Pm.onchange=Ol;Ol();async function FE(){if(location.protocol==="file:")return;let n=await fetch("/__/firebase/init.json",{cache:"no-store",signal:AbortSignal.timeout(12e3)});if(!n.ok)throw Error();let e=await n.json();if(e.projectId!=="drifting-camera-os"||!e.apiKey)throw Error("\u9879\u76EE\u914D\u7F6E\u4E0D\u5339\u914D");let t=ph(e),r=Yh(t,{persistence:Xc,popupRedirectResolver:iB}),s=Xf(t);Jr("host",e.projectId,!0);let i=()=>{},o=0,c=!1,u=A("workspaceFrame"),l=Qe(s,"workspaces","shared"),h,d,m,C,p=!1,T=!1,N=!1,H,M=!1,q=null,K=V=>Qe(s,"snapshots","abcde"[V%5]),oe=V=>V?.uid?(V.uid===r.currentUser?.uid?"\u6211":zs.lookup(V.uid)||V.uid.slice(0,8))+" \xB7 "+ro(V.at):"",Y=null,b=Pl(s),w={owner:"\u8D85\u7EA7\u7BA1\u7406\u5458",admin:"\u7BA1\u7406\u5458",viewer:"\u89C2\u5BDF\u5458"},y=()=>Y?.active&&Y.role==="owner",S=()=>{},I=Qe(s,"observerFeed","shared");function P(V,X){let Q=JSON.parse(V),ae=vm(Q,Q.p.map(pe=>({id:pe.id,auto:!0,enabled:!0,route:!0,details:!0,poster:!0,links:!0}))),we=JSON.stringify(ae);if(new Blob([we]).size>=8e5){for(let pe of[...ae].sort((de,Be)=>Be.poster.length-de.poster.length))if(pe.poster="",we=JSON.stringify(ae),new Blob([we]).size<8e5)break}if(new Blob([we]).size>=8e5)throw Error("\u53EA\u8BFB\u6570\u636E\u8D85\u51FA\u5355\u6587\u6863\u5BB9\u91CF");return{data:we,version:X}}async function D(V){if(!(!y()||!V?.payload))try{let X=P(V.payload,V.version);await Gs(s,async Q=>{let ae=await Q.get(l),we=await Q.get(I);y()&&ae.data()?.version===V.version&&(we.data()?.version!==V.version||we.data()?.data!==X.data)&&Q.set(I,X)})}catch{alert("\u53EA\u8BFB\u770B\u677F\u521D\u59CB\u5316\u5931\u8D25\uFF0C\u8BF7\u6838\u5BF9\u89C4\u5219\u548C\u6570\u636E\u5927\u5C0F\u3002")}}let gt=G4(U4(t,"asia-east2"),"removeTeamAccount");async function kn(V,X,Q){if(!(!y()||V===r.currentUser?.uid)&&confirm("\u6C38\u4E45\u5220\u9664\u300C"+X+"\u300D\u7684\u767B\u5F55\u8D26\u53F7\u3001\u6743\u9650\u3001\u7533\u8BF7\u548C\u4E2A\u4EBA\u8D44\u6599\uFF1F\u9879\u76EE\u3001\u76F8\u673A\u3001\u4E1A\u52A1\u6210\u5458\u53CA\u5386\u53F2\u64CD\u4F5C\u4FDD\u7559\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002")&&prompt("\u6838\u5BF9\u8D26\u53F7 UID\uFF1A"+V+"\u3002\u8BF7\u8F93\u5165\u672B\u516D\u4F4D\u786E\u8BA4\u6C38\u4E45\u5220\u9664\uFF1A")===V.slice(-6)){Q.disabled=!0;try{if((await gt({uid:V})).data?.deleted!==!0)throw Error();alert("\u767B\u5F55\u8D26\u53F7\u548C\u56E2\u961F\u8D44\u6599\u5DF2\u5220\u9664\u3002")}catch(ae){alert(ae.code==="functions/unauthenticated"?"\u8BF7\u91CD\u65B0\u767B\u5F55\u8D85\u7BA1\u8D26\u53F7\u540E\u518D\u5220\u9664\u3002":"\u672A\u786E\u8BA4\u5220\u9664\u5B8C\u6210\u3002\u8BF7\u68C0\u67E5\u5220\u9664\u670D\u52A1\u3001\u7F51\u7EDC\u548C\u6743\u9650\uFF1B\u82E5\u663E\u793A\u5F85\u6E05\u7406\uFF0C\u53EF\u91CD\u8BD5\u3002")}finally{Q.disabled=!1,y()&&A("manage").onclick()}}}let so=V=>Qe(s,"roles",V);function io(V,X){let Q=document.createElement("p");return Q.textContent=X,V.append(Q),Q}let Kr=new Set,dr=null;function qs(V){for(let X of["accounts","events","staffForm"])A(X).hidden=X!==V;A("members").setAttribute("aria-pressed",String(V!=="events")),A("activity").setAttribute("aria-pressed",String(V==="events"))}A("members").onclick=A("back").onclick=()=>qs("accounts"),A("activity").onclick=()=>qs("events"),A("dismiss").onclick=()=>A("panel").close();function oo(V="",X={role:"viewer",name:"",active:!0}){dr=V,A("fid").readOnly=!!V,A("fid").value=V;for(let Q of["name","role","active"])A("f"+Q).value=String(X[Q]);A("editTitle").textContent=V?"\u7F16\u8F91\u8D26\u53F7":"\u6DFB\u52A0\u8D26\u53F7",qs("staffForm"),A(V?"fname":"fid").focus()}A("addUser").onclick=()=>oo(),A("teamBar").onclick=()=>A("manage").click(),A("manage").onclick=async()=>{let V=o,X=A("team"),Q=A("logRows");qs("accounts"),A("addUser").disabled=!0,A("panel").open||A("panel").showModal(),X.textContent=Q.textContent="\u8BFB\u53D6\u4E2D\u2026";try{let ae=await Hs(Mt(s,"roles")),we=new Map((await Hs(Mt(s,"profiles"))).docs.map(Be=>[Be.id,Be.data().nickname]));if(V!==o||!y())return;X.replaceChildren(),Kr=new Set;let pe=new Map;ae.forEach(Be=>{let ve=Be.data();Kr.add(Be.id),pe.set(Be.id,we.get(Be.id)||ve.name);let Te=document.createElement("div");if(Te.className="person",Te.innerHTML="<i></i><div><b></b><small></small></div>",Te.firstChild.className="badge "+ve.role,Te.firstChild.append(h2(ve.role)),Te.querySelector("b").textContent=pe.get(Be.id)+(Be.id===r.currentUser.uid?"\uFF08\u6211\uFF09":""),Te.querySelector("small").textContent=w[ve.role]+" \xB7 "+(ve.active?ve.role==="owner"?"\u7BA1\u7406\u6743\u9650\u4E0E\u5168\u90E8\u8D44\u6599":ve.role==="admin"?"\u8BFB\u5199\u8D44\u6599\u53CA\u8054\u7CFB\u65B9\u5F0F":"\u53EA\u8BFB\u67E5\u770B\u5168\u90E8\u8131\u654F\u9879\u76EE":"\u5DF2\u505C\u7528"),X.append(Te),ve.role==="owner")return;let Et=document.createElement("button");Et.textContent="\u7F16\u8F91",Et.onclick=()=>oo(Be.id,ve),Et.disabled=!!ve.deleting,Te.append(Et);let Ye=document.createElement("button");Ye.className="erase60",Ye.textContent=ve.deleting?"\u91CD\u8BD5\u6E05\u7406":"\u6C38\u4E45\u5220\u9664",Ye.onclick=()=>kn(Be.id,pe.get(Be.id),Ye),Te.append(Ye)}),A("addUser").disabled=!1;let de=await Hs(no(Mt(s,"auditLogs"),Rl("at","desc"),s2(12)));if(V!==o||!y())return;Q.textContent=de.empty?"\u6682\u65E0\u4FDD\u5B58\u8BB0\u5F55":"",de.forEach(Be=>{let ve=Be.data();io(Q,"\u7248\u672C "+ve.version+" \xB7 "+(pe.get(ve.uid)||"\u539F\u8D26\u53F7")+" \xB7 \u66F4\u65B0 "+ve.changes+" \u6761 \xB7 "+(ve.details?ve.details.split(",").map(Te=>({projects:"\u9879\u76EE",members:"\u6210\u5458",contacts:"\u6863\u6848",logistics:"\u7269\u6D41",settings:"\u5DE5\u7A0B",pictures:"\u56FE\u7247",cameras:"\u76F8\u673A"})[Te]||Te).join("\u3001")+" \xB7 ":"")+ro(ve.at))})}catch{Q.textContent="\u4FDD\u5B58\u8BB0\u5F55\u8BFB\u53D6\u5931\u8D25",A("addUser").disabled&&(X.textContent="\u8D26\u53F7\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650")}},A("staffForm").onsubmit=async V=>{V.preventDefault();let X=A("fid").value.trim();if(!dr)return alert("\u65B0\u8D26\u53F7\u8BF7\u901A\u8FC7\u5F85\u5BA1\u7533\u8BF7\u6DFB\u52A0");if(dr!==X)return alert("\u8BF7\u91CD\u65B0\u9009\u62E9\u8D26\u53F7");if(!(!y()||!confirm("\u89C2\u5BDF\u5458\u53EF\u67E5\u770B\u5168\u90E8\u8131\u654F\u9879\u76EE\u3002\u786E\u8BA4\u4FDD\u5B58 "+A("fname").value+" \u7684\u6743\u9650\uFF1F\u8BF7\u6838\u5BF9 UID\uFF1A"+X)))try{let Q={name:A("fname").value.trim(),role:A("frole").value,icon:A("frole").value,active:A("factive").value==="true"};await Gs(s,async ae=>{let we=(await ae.get(so(X))).data();if(!we||we.role==="owner")throw Error();ae.set(so(X),Q)}),A("staffForm").reset(),A("manage").onclick()}catch{alert("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u6838\u5BF9 UID\u3001\u6635\u79F0\u53CA\u6743\u9650")}};function Ln(){clearTimeout(H),C&&!N&&!p&&T&&m===d.version&&(H=setTimeout(()=>$e(!0),750))}let Ct=null,Mn=!1,fr=!1,zr=[],Vn=()=>"drift055:"+r.currentUser.uid;function hn(){if(r.currentUser)try{C?sessionStorage.setItem(Vn(),JSON.stringify({base:m,draft:C})):sessionStorage.removeItem(Vn()),Mn=!1}catch{Mn=!0}}function Za(){if(!fr){fr=!0;try{let V=JSON.parse(sessionStorage.getItem(Vn()));if(!V?.draft)return;if(Ya(JSON.parse(V.draft)),V.base!==m){if(confirm("\u4E34\u65F6\u8349\u7A3F\u57FA\u4E8E\u65E7\u7248\u672C\u3002\u6253\u5F00\u5B83\u4EE5\u5BFC\u51FA\u5907\u4EFD\uFF1F\u4E0D\u80FD\u76F4\u63A5\u8986\u76D6\u4E91\u7AEF\u3002\u53D6\u6D88\u5C06\u4E22\u5F03\u6B64\u8349\u7A3F\u3002"))return m=V.base,Ct=null,Bn({payload:V.draft},!0,!0);hn();return}confirm("\u68C0\u6D4B\u5230\u672C\u6807\u7B7E\u9875\u672A\u4FDD\u5B58\u7684\u8349\u7A3F\uFF0C\u6062\u590D\u4E3A\u5F85\u786E\u8BA4\u8349\u7A3F\uFF1F")?Bn({payload:V.draft},!0,!0):hn()}catch{}}}async function Bn(V,X=!1,Q=!1,ae=!1,we=null){if(!T||p||!M)return;clearTimeout(H),p=!0,q={row:V,restore:Q,remote:we,live:ae},je();let pe=o;ae||(u.inert=!0);try{let de=await b.read(V,!1);if(pe!==o||!bt||q?.row!==V)return;if(ae&&C){p=!1,u.inert=!1,je(),Ln();return}q.row=de,bt.postMessage({initial:X,restore:Q,live:ae,payload:de.payload})}catch{pe===o&&(p=!1,u.inert=m==null,je("\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6"))}}function je(V){if(M&&T&&m==null&&!p&&!V&&u.inert)return Bn(d,!0);A("legacy").hidden=!0,A("blank").hidden=A("historyBtn").hidden=!y(),A("historyBtn").disabled=p||!T||!M||m!==d?.version,A("blank").disabled=p||m==null,A("exportBtn").disabled=p||m==null,A("syncState").parentElement.querySelector("strong").textContent="V0.6.0",A("syncState").onclick=()=>{d?.uid&&alert("\u6700\u8FD1\u7F16\u8F91\uFF1A"+oe(d)+" \xB7 \u4E91\u7AEF\u7248\u672C "+d.version)},A("syncState").title=d?.uid?"\u6700\u8FD1\u7F16\u8F91\uFF1A"+oe(d)+" \xB7 \u4E91\u7AEF\u7248\u672C "+d.version:"";let X=d&&m!==d.version;A("syncState").textContent=V||(T?p?"\u6B63\u5728\u540C\u6B65\u2026":X?C?"\u4E91\u7AEF\u6709\u65B0\u7248\u672C\uFF0C\u8BF7\u5148\u5408\u5E76\u6216\u5BFC\u51FA":"\u4E91\u7AEF\u6709\u66F4\u65B0 \xB7 \u7F16\u8F91\u7ED3\u675F\u540E\u81EA\u52A8\u63A5\u6536":C?N?"\u8349\u7A3F \xB7 \u9700\u624B\u52A8\u4FDD\u5B58":"\u7B49\u5F85\u540C\u6B65\u2026":m===0?"\u5C1A\u672A\u5EFA\u5E93 \xB7 \u9996\u6B21\u4FDD\u5B58\u540E\u521B\u5EFA\u6570\u636E":"\u6700\u8FD1\u540C\u6B65 "+ro(d?.at):d?"\u79BB\u7EBF \xB7 \u7B49\u5F85\u91CD\u65B0\u8FDE\u63A5":"\u6B63\u5728\u8FDE\u63A5\u4E91\u7AEF\u2026"),A("merge").hidden=!X||!C||!Ct||N||p||!T,Mn&&C&&(A("syncState").textContent+=" \xB7 \u4E34\u65F6\u5907\u4EFD\u5931\u8D25\uFF0C\u8BF7\u5BFC\u51FA"),A("pull").hidden=!(X&&C||V?.includes("\u8BFB\u53D6\u5931\u8D25")),A("pull").textContent=m==null?"\u91CD\u8BD5\u8BFB\u53D6":"\u52A0\u8F7D\u65B0\u7248\u672C",A("push").hidden=!C||!!X,A("pull").disabled=!T||p||!bt,A("push").disabled=!T||p||!C||!!X}function Xa(){fr=Mn=!1,Ct=null,zr=[],clearTimeout(H),M=N=!1,q=null,A("versions").close(),A("rows").replaceChildren(),h?.(),bt?.close(),bt=d=m=C=null,p=T=!1,je()}window.addEventListener("beforeunload",V=>{C&&(V.preventDefault(),V.returnValue=!0)});function dn(V=!1){c&&M&&T&&m!=null&&d?.version>m&&!p&&!C&&!document.hidden&&!A("workspaceShell").hidden&&!document.querySelector("dialog[open]")&&(V===!0?Bn(d,!1,!1,!0):bt?.postMessage("idle?"))}document.addEventListener("visibilitychange",dn),window.addEventListener("pageshow",dn),setInterval(dn,1200);function ec(){u.inert=!0;let V=o;h=hr(l,{includeMetadataChanges:!0},X=>{V!==o||X.metadata.hasPendingWrites||(T=!X.metadata.fromCache,T&&(d=X.exists()?X.data():{version:0,payload:null},m!=null&&Ln(),dn()),je())},X=>{V===o&&(T=!1,je("\u5171\u4EAB\u8BFB\u53D6\u5931\u8D25\uFF1A"+X.code))})}window.addEventListener("message",V=>{if(V.source!==u.contentWindow||V.origin!=="null"||V.data!=="ready054"||!u.dataset.loaded||bt)return;let X=new MessageChannel;bt=X.port1,bt.onmessage=({data:Q})=>{if(bt===X.port1){if(Q==="ready"&&(M=!0,Ol()),Q==="idle")return dn(!0);if(Q?.draft&&(C=Q.draft,N=Q.manualOnly,hn(),Ln()),Q==="loaded"){let ae=q.remote||!q.restore&&q.row;ae&&(m=ae.version,Ct=ae.payload,b.accept(ae),D(ae)),N=q.restore,C=N?q.row.payload:null,p=!1,u.inert=!1,fr?hn():queueMicrotask(Za)}(Q==="cancel"||Q==="failed")&&(p=!1,u.inert=m==null,Ln()),je(Q==="failed"?"\u8F7D\u5165\u5931\u8D25":null)}},A("pull").onclick=()=>{!T||p||!d||Bn(d)},V.source.postMessage("connect054","*",[X.port2]),je()}),A("exportBtn").onclick=()=>bt.postMessage("export"),A("blank").onclick=()=>{A("versions").close(),bt.postMessage("blank")},A("importFile").onclick=()=>{let V=document.createElement("input");V.type="file",V.accept=".drift",V.onchange=()=>{V.files[0]&&y()&&bt&&!p&&(A("versions").close(),bt.postMessage({backupFile:V.files[0]}))},V.click()},A("merge").onclick=async()=>{let V=C,X=d,Q=o;if(!(!V||!Ct||p||N)){p=!0,u.inert=!0,je();try{let ae=await b.read(X,!1);if(o!==Q)return;if(V!==C||d.version!==X.version)throw Error("\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5");let we=Rm(JSON.parse(Ct),JSON.parse(V),JSON.parse(ae.payload));if(p=!1,u.inert=!1,confirm("\u4FEE\u6539\u6CA1\u6709\u91CD\u53E0\u3002\u5408\u5E76\u4E3A\u8349\u7A3F\uFF0C\u68C0\u67E5\u540E\u518D\u4FDD\u5B58\u5230\u4E91\u7AEF\uFF1F"))return Bn({payload:JSON.stringify(we)},!0,!0,!1,ae)}catch(ae){o===Q&&alert(ae.message+"\u3002\u672A\u8986\u76D6\u8349\u7A3F\uFF0C\u8BF7\u5148\u5BFC\u51FA\u5907\u4EFD\u3002")}o===Q&&(p=!1,u.inert=!1,je())}},A("trash").onclick=async()=>{let V=A("rows"),X=o,Q=Ct,ae=zt;if(C||!Q||p)return alert("\u8BF7\u5148\u4FDD\u5B58\u5F53\u524D\u5DE5\u7A0B");let we=JSON.parse(Q);A("explain").textContent="\u4EC5\u4FDD\u7559\u65B0\u7248\u5220\u9664\u64CD\u4F5C\u7684\u6062\u590D\u5165\u53E3 30 \u5929\u3002\u79FB\u9664\u5165\u53E3\u4E0D\u4F1A\u62B9\u9664\u72EC\u7ACB\u5386\u53F2\u5FEB\u7167\u6216\u5907\u4EFD\u3002",V.textContent="\u8BFB\u53D6\u4E2D\u2026";try{let pe=await Hs(no(Mt(s,"recycleBin"),Rl("at","desc")));if(X!==o||ae!==zt)return;V.replaceChildren();for(let de of pe.docs){let Be=de.data(),ve=30-Math.floor((Date.now()-Be.at.toMillis())/864e5);if(ve<=0){await i2(de.ref);continue}let Te=document.createElement("div");io(Te,ro(Be.at)+" \xB7 \u5269\u4F59\u7EA6 "+ve+" \u5929");for(let[Ye,fn]of JSON.parse(Be.entries)){let Ve=document.createElement("button");Ve.textContent="\u67E5\u770B\u5E76\u6062\u590D"+{p:"\u9879\u76EE\u53CA\u76F8\u673A",m:"\u6210\u5458",c:"\u76F8\u673A"}[Ye]+" \xB7 "+String(fn).slice(-5),Ve.onclick=async()=>{try{let ao=JSON.parse((await b.read(Be,!1)).payload),pn=ao[Ye].find(xl=>xl.id===fn);if(!pn||X!==o||ae!==zt||C||p||Ct!==Q||d.version!==m||!(await jr(de.ref)).exists()||X!==o||ae!==zt||Date.now()-Be.at.toMillis()>=2592e6||C||p||Ct!==Q||d.version!==m)throw Error();let Wr=JSON.stringify(Nm(we,ao,Ye,pn));if(!confirm("\u6062\u590D\u300C"+(pn.name||pn.num||fn)+"\u300D\u5230\u8349\u7A3F\uFF1F\u6838\u5BF9\u540E\u624B\u52A8\u4FDD\u5B58\u3002"))return;A("versions").close(),Bn({payload:Wr},!1,!0)}catch{alert("\u8BB0\u5F55\u5DF2\u6062\u590D\u3001\u8FC7\u671F\u3001\u5173\u8054\u4E0D\u5B8C\u6574\u6216\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u68C0\u67E5")}},Te.append(Ve)}let Et=document.createElement("button");Et.textContent="\u79FB\u9664\u6B64\u7EC4\u6062\u590D\u5165\u53E3",Et.onclick=async()=>{if(confirm("\u6C38\u4E45\u79FB\u9664\u8FD9\u7EC4\u56DE\u6536\u7AD9\u5165\u53E3\uFF1F\u72EC\u7ACB\u5386\u53F2\u7248\u672C\u4ECD\u4FDD\u7559\u3002"))try{await i2(de.ref),Te.remove()}catch{alert("\u672A\u80FD\u79FB\u9664")}},Te.append(Et),V.append(Te)}V.children.length||(V.textContent="\u56DE\u6536\u7AD9\u4E3A\u7A7A")}catch{V.textContent="\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u89C4\u5219\u5E76\u91CD\u8BD5"}},A("activity59").onclick=async()=>{let V=++zt,X=A("rows");A("vmenu").hidden=!0,A("sub56").hidden=!1,A("vh").textContent="\u64CD\u4F5C\u8BB0\u5F55",A("explain").textContent="\u6700\u8FD1 30 \u6B21\u4E91\u7AEF\u4FDD\u5B58 \xB7 \u5F53\u5730\u65F6\u95F4",X.textContent="\u8BFB\u53D6\u4E2D\u2026";try{let[Q,ae]=await Promise.all([Hs(Mt(s,"roles")),Hs(no(Mt(s,"auditLogs"),Rl("at","desc"),s2(30)))]);if(V!==zt||!y())return;let we=new Map(Q.docs.map(pe=>[pe.id,pe.data().name]));X.textContent=ae.empty?"\u6682\u65E0\u8BB0\u5F55":"",ae.forEach(pe=>{let de=pe.data();io(X,ro(de.at)+" \xB7 "+(we.get(de.uid)||"\u539F\u8D26\u53F7")+" \xB7 "+(de.details||"").split(",").map(Be=>({projects:"\u9879\u76EE",members:"\u6210\u5458",contacts:"\u6863\u6848",logistics:"\u7269\u6D41",settings:"\u8BBE\u7F6E",pictures:"\u56FE\u7247",cameras:"\u76F8\u673A"})[Be]||"\u5DE5\u4F5C\u533A").join("\u3001")+" \xB7 "+de.changes+" \u6761")})}catch{X.textContent="\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"}};let zt=0;function js(){zt++,A("vmenu").hidden=!1,A("sub56").hidden=!0,A("vh").textContent="\u5386\u53F2\u4E0E\u6062\u590D"}A("historyBtn").onclick=()=>{js(),A("versions").showModal()},A("return56").onclick=js;let Js=A("trash").onclick;A("trash").onclick=()=>{++zt,A("vmenu").hidden=!0,A("sub56").hidden=!1,A("vh").textContent="\u56DE\u6536\u7AD9",Js()},A("cloud56").onclick=()=>tc(!1);async function tc(V){let X=o,Q=A("rows"),ae=++zt;A("vmenu").hidden=!0,A("sub56").hidden=!1,A("vh").textContent=V?"\u56DE\u6536\u7AD9":"\u4E91\u7AEF\u5386\u53F2\u7248\u672C",A("explain").textContent="\u6700\u8FD1 5 \u4E2A\u7248\u672C \xB7 \u6062\u590D\u540E\u5148\u9884\u89C8\uFF0C\u4FDD\u5B58\u540E\u624D\u4F1A\u5171\u4EAB\u3002",zr=[],Q.textContent="\u8BFB\u53D6\u4E2D\u2026";try{let we=await Promise.all([0,1,2,3,4].map(de=>jr(K(de))));if(X!==o)return;Q.textContent="\u6682\u65E0\u5386\u53F2\u7248\u672C";let pe=we.filter(de=>de.exists()).map(de=>de.data()).sort((de,Be)=>Be.version-de.version);if(ae!==zt)return;if(zr=pe,V){if(C||!Ct||p){Q.textContent="\u8BF7\u5148\u4FDD\u5B58\u5F53\u524D\u5DE5\u7A0B";return}return Js()}A("vh").textContent="\u4E91\u7AEF\u5386\u53F2\u7248\u672C\uFF08"+pe.length+"\uFF09",pe.length&&Q.replaceChildren();for(let de of pe){let Be=document.createElement("button");Be.textContent="\u6062\u590D v"+de.version+" \xB7 "+oe(de),Be.onclick=()=>{if(p||!T||m!==d.version)return alert("\u8BF7\u5173\u95ED\u5386\u53F2\u5E76\u6838\u5BF9\u4E91\u7AEF\u7248\u672C");A("versions").close(),Bn(de,!1,!0)},Q.append(Be)}}catch{Q.textContent="\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u65B0\u7248\u89C4\u5219"}}window.addEventListener("online",()=>{c&&T&&!p&&(Ln(),dn())}),A("push").onclick=()=>$e(!1);async function $e(V){if(clearTimeout(H),V&&N)return;if(V&&m===0)return N=!0,je("\u9996\u6B21\u5EFA\u5E93\uFF0C\u8BF7\u70B9\u201C\u4FDD\u5B58\u5230\u4E91\u7AEF\u201D\u786E\u8BA4");if(!c||!T||p||!C||d.version!==m)return;if(m===0&&!y())return N=!0,je("\u8BF7\u8D85\u7EA7\u7BA1\u7406\u5458\u5148\u521D\u59CB\u5316");try{Ya(JSON.parse(C))}catch(pe){N=!0,je("\u672A\u4FDD\u5B58\uFF1A"+pe.message);return}if(new Blob([C]).size>32e6)return N=!0,je("\u8D85\u51FA\u5BB9\u91CF\uFF0C\u8BF7\u5148\u5BFC\u51FA"),alert("\u8D85\u8FC7 32 MB\uFF0C\u8BF7\u5148\u5BFC\u51FA\u8349\u7A3F\uFF0C\u51CF\u5C11\u56FE\u7247\u540E\u518D\u4FDD\u5B58\u3002");if(!V&&!confirm("\u5C06\u6574\u4E2A\u8349\u7A3F\u4FDD\u5B58\u5230\u5171\u4EAB\u5DE5\u4F5C\u533A\u5E76\u66FF\u6362\u4E0A\u4E00\u7248\uFF0C\u542F\u7528\u7684\u7BA1\u7406\u5458\u53EF\u89C1\u3002\u786E\u8BA4\u4FDD\u5B58\uFF1F"))return;let X=C,Q=m,ae=o,we=r.currentUser.uid;p=!0,je();try{let pe=await Gs(s,async de=>{let Be=await de.get(l);if(ae!==o||!c)throw Error();if((Be.exists()?Be.data().version:0)!==Q)throw Error("conflict");if(de.set(I,P(X,Q+1)),Be.exists()){let ve=Ct&&JSON.parse(Ct),Te=JSON.parse(X);if(ve&&ve.id===Te.id){let Et=c2(Te,ve).filter(([Ye,fn])=>Ye!=="c"||Te.p.some(Ve=>Ve.id===fn.pid));Et.length&&de.set(Qe(Mt(s,"recycleBin")),{manifest:Be.data().manifest,entries:JSON.stringify(Et.map(([Ye,fn])=>[Ye,fn.id])),at:qr(),version:Q})}de.set(K(Q),Be.data())}return b.commit(de,l,X,Q+1,we)});if(ae!==o)return;pe(),Ct=X,m=Q+1,d.version<m&&(d={version:m,payload:X,uid:we}),C===X&&(C=null,N=!1,hn(),bt.postMessage("saved")),C&&hn(),p=!1,je(),Ln()}catch(pe){ae===o&&(p=!1,N=N||pe.message!=="conflict",je(pe.message==="conflict"?"\u7248\u672C\u51B2\u7A81\uFF0C\u8BF7\u5148\u5BFC\u51FA\u518D\u8F7D\u5165":"\u672A\u4FDD\u5B58\uFF1A"+(pe.code||"\u8BF7\u91CD\u8BD5")))}}function tt(){A("viewer").hidden=!0,A("workspaceShell").hidden=!0,A("topbar").hidden=A("diagnostic").hidden=!1}function pr(){S(),A("logRows").replaceChildren(),A("viewBody").replaceChildren(),A("panel").close(),A("team").replaceChildren(),A("staffForm").reset(),Xa(),tt(),u.src="about:blank",u.dataset.loaded=""}function Ks(V){c=V,A("enter").disabled=!V,V?je():tt()}A("enter").onclick=()=>{if(Y?.active&&Y.role==="viewer"){A("diagnostic").hidden=A("topbar").hidden=!0,A("viewer").hidden=!1;return}!c||!r.currentUser||(u.dataset.loaded||(ec(),u.src="/workspace.html?v=060",u.dataset.loaded="yes"),A("topbar").hidden=A("diagnostic").hidden=!0,A("workspaceShell").hidden=!1)};for(let V of["historyBtn","exportBtn","teamBar"]){let X=A(V),Q=document.createElement("button");Q.textContent=X.textContent,Q.type="button";let ae=()=>{Q.hidden=A("workspaceShell").hidden||X.hidden,Q.disabled=X.disabled},we=new MutationObserver(ae);for(let pe of[X,A("workspaceShell")])we.observe(pe,{attributes:!0,attributeFilter:["hidden","disabled"]});Q.onclick=()=>{A("account").close(),X.click()},A("quick60").append(Q),ae()}function nc(){if(!(u.dataset.loaded&&!confirm("\u9000\u51FA\u4F1A\u4E22\u5931\u672A\u4E0A\u4F20\u7684\u8349\u7A3F\u3002\u786E\u8BA4\u9000\u51FA\uFF1F"))){try{sessionStorage.removeItem(Vn())}catch{}nB(r).catch(l2)}}let zs=Dm(r,s,nc),sn="";A("submit").disabled=A("google").disabled=!1;let Un=!1;function Ws(V){Un=V,A("nickBox").hidden=A("newName").disabled=!V,A("forgot").hidden=V,A("loginTitle").textContent=V?"\u6CE8\u518C\u8D26\u53F7":"\u8D26\u53F7\u767B\u5F55",A("submit").textContent=V?"\u6CE8\u518C\u5E76\u767B\u5F55":"\u767B\u5F55",A("switchAuth").textContent=V?"\u5DF2\u6709\u8D26\u53F7\uFF1F\u8FD4\u56DE\u767B\u5F55":"\u6CE8\u518C\u8D26\u53F7",A("repeatBox").hidden=A("repeat").disabled=!V,A("pw").autocomplete=V?"new-password":"current-password",A("pw").value=A("repeat").value=A("msg").textContent=""}A("switchAuth").onclick=()=>Ws(!Un);async function Qs(V){let X=["submit","google","switchAuth"].map(A);X.forEach(Q=>Q.disabled=!0),A("msg").textContent="";try{await V()}catch(Q){sn="",Q.code==="auth/email-already-in-use"?(Ws(!1),A("msg").textContent="\u8BE5\u90AE\u7BB1\u5DF2\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55\uFF0C\u6216\u4F7F\u7528\u539F\u6765\u7684 Google \u8D26\u53F7\u3002",A("pw").focus()):A("msg").textContent={"auth/weak-password":"\u5BC6\u7801\u5F3A\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u8BBE\u7F6E\u66F4\u957F\u3001\u66F4\u590D\u6742\u7684\u5BC6\u7801\u3002","auth/invalid-credential":"\u90AE\u7BB1\u6216\u5BC6\u7801\u4E0D\u6B63\u786E\uFF0C\u8BF7\u91CD\u8BD5\u3002","auth/operation-not-allowed":"\u6B64\u767B\u5F55\u65B9\u5F0F\u672A\u542F\u7528\uFF0C\u8BF7\u8054\u7CFB\u8D85\u7EA7\u7BA1\u7406\u5458\u3002"}[Q.code]||"\u64CD\u4F5C\u672A\u5B8C\u6210\uFF1A"+(Q.code||"\u8BF7\u68C0\u67E5\u7F51\u7EDC")}finally{X.forEach(Q=>Q.disabled=!1),A("pw").value=A("repeat").value=""}}A("login").onsubmit=V=>{if(V.preventDefault(),Un&&A("pw").value!==A("repeat").value){A("msg").textContent="\u4E24\u6B21\u8F93\u5165\u7684\u5BC6\u7801\u4E0D\u4E00\u81F4";return}if(sn=Un?A("newName").value.trim():"",Un&&!sn){A("msg").textContent="\u8BF7\u586B\u5199\u6635\u79F0";return}Qs(()=>(Un?Xh:eB)(r,A("email").value.trim(),A("pw").value))},A("copyUid").onclick=async()=>{try{await navigator.clipboard.writeText(r.currentUser.uid),A("copyUid").textContent="\u5DF2\u590D\u5236 UID"}catch{A("copyUid").textContent="\u8BF7\u624B\u52A8\u590D\u5236\u4E0A\u65B9 UID"}},A("google").onclick=()=>Qs(()=>sB(r,new as)),tB(r,V=>{i(),zs.begin(V);let X=sn;sn="",Y=null,b=Pl(s),A("teamBar").hidden=A("manage").hidden=!0;let Q=++o;if(pr(),Ks(!1),A("msg").textContent="",A("login").hidden=!!V,A("work").hidden=!V,Jr("read","\u7B49\u5F85\u6388\u6743"),Jr("write","\u672A\u6D4B\u8BD5"),Jr("live","\u672A\u8FDE\u63A5"),Jr("auth",V?"\u5DF2\u767B\u5F55":"\u672A\u767B\u5F55",!!V),A("who").textContent=V?"\u5F53\u524D UID\uFF1A"+V.uid:"",A("result").textContent="\u7B49\u5F85\u670D\u52A1\u5668\u54CD\u5E94",A("loginTitle").textContent=V?"\u6211\u7684\u8D26\u53F7":"\u8D26\u53F7\u767B\u5F55",A("copyUid").hidden=A("enter").hidden=!0,!V){Ws(!1);return}let ae=!1,we=hr(so(V.uid),{includeMetadataChanges:!0},pe=>{if(Q!==o||pe.metadata.fromCache||pe.metadata.hasPendingWrites)return;let de=pe.data();if(Y&&(!de?.active||de.role!==Y.role)){try{sessionStorage.removeItem(Vn())}catch{}pr(),b=Pl(s)}if(Y=de,zs.role(de,X),A("teamBar").hidden=A("manage").hidden=!y()||!Y?.active,A("result").textContent="",A("enter").hidden=!Y?.active,A("copyUid").hidden=!0,A("copyUid").textContent="\u590D\u5236 UID",A("loginTitle").textContent="\u6211\u7684\u8D26\u53F7",!Y?.active){ae=!Y,Ks(!1),A("loginTitle").textContent=Y?"\u8D26\u53F7\u5DF2\u505C\u7528":"\u7B49\u5F85\u8D85\u7EA7\u7BA1\u7406\u5458\u6388\u6743",A("who").textContent=V.email||"",A("result").textContent=Y?"\u5982\u9700\u91CD\u65B0\u542F\u7528\uFF0C\u8BF7\u8054\u7CFB\u8D85\u7EA7\u7BA1\u7406\u5458\u3002":"\u6B63\u5728\u63D0\u4EA4\u8D26\u53F7\u7533\u8BF7\u2026";return}A("msg").textContent="",Jr("read",w[Y.role],!0),Jr("live","\u5DF2\u8FDE\u63A5",!0),A("who").textContent=Y.name+" \xB7 "+w[Y.role],A("who").prepend(h2(Y.role)),Ks(Y.role!=="viewer"),S(),A("enter").textContent=Y.role==="viewer"?"\u8FDB\u5165\u53EA\u8BFB\u5DE5\u4F5C\u533A":"\u8FDB\u5165\u7BA1\u7406\u7CFB\u7EDF",Y.role==="viewer"&&(A("enter").disabled=!1,A("viewStatus").textContent="\u6B63\u5728\u540C\u6B65\u2026",S=hr(I,{includeMetadataChanges:!0},Be=>{if(Q!==o||Y!==de||Be.metadata.fromCache)return;let ve=Be.data(),Te=JSON.parse(ve?.data||"[]");a2(A,Te),A("viewStatus").textContent="\u5DF2\u5F00\u653E "+Te.length+" \u4E2A\u9879\u76EE",A("result").textContent=A("viewStatus").textContent+(Te.length?" \xB7 "+Te.slice(0,3).map(Et=>Et.title).join("\u3001"):"")},()=>{Q===o&&Y===de&&(a2(A,[]),A("result").textContent=A("viewStatus").textContent="\u770B\u677F\u4E0D\u53EF\u7528\uFF0C\u8BF7\u8054\u7CFB\u8D1F\u8D23\u4EBA")})),ae&&(ae=!1,A("enter").click())},pe=>{Q===o&&(zs.clear(),pr(),Ks(!1),l2(pe))});i=()=>{we(),S()}})}FE().catch(n=>{Jr("host","\u8BFB\u53D6\u5931\u8D25"),l2(n)});})();
