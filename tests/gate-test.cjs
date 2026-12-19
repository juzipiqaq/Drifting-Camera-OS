const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const source=fs.readFileSync('src/client.js','utf8').split('\n').filter(x=>!x.startsWith('import ')).join('\n');
const elements=new Map();
const el=id=>{if(!elements.has(id))elements.set(id,{disabled:true,hidden:false,dataset:{},value:'',textContent:'',src:''});return elements.get(id)};
const auth={currentUser:null};let authCb,snapCb,errCb;
const ctx={location:{protocol:'https:'},document:{getElementById:el},fetch:async()=>({ok:true,json:async()=>({projectId:'drifting-camera-os',apiKey:'mock'})}),AbortSignal,initializeApp:x=>x,initializeAuth:()=>auth,browserSessionPersistence:{},browserPopupRedirectResolver:{},getFirestore:()=>({}),doc:()=>({}),onAuthStateChanged:(a,cb)=>{authCb=cb;cb(null)},onSnapshot:(d,o,cb,e)=>{snapCb=cb;errCb=e;return ()=>{}},setTimeout,clearTimeout,signOut:async()=>{auth.currentUser=null;authCb(null)},confirm:()=>true,crypto:require('crypto').webcrypto};
vm.createContext(ctx);vm.runInContext(source,ctx);
setImmediate(()=>{
 assert(el('enter').disabled);assert.equal(el('workspaceFrame').src,'about:blank');
 auth.currentUser={uid:'test'};authCb(auth.currentUser);assert(el('enter').disabled);
 snapCb({metadata:{fromCache:true,hasPendingWrites:false}});assert(el('enter').disabled);
 snapCb({metadata:{fromCache:false,hasPendingWrites:false},exists:()=>false});assert(!el('enter').disabled);
 el('enter').onclick();assert.equal(el('workspaceFrame').src,'/workspace.html');assert(!el('workspaceShell').hidden);
 el('diagnose').onclick();assert(el('workspaceShell').hidden);el('enter').onclick();assert(!el('workspaceShell').hidden);
 errCb({code:'permission-denied'});assert(el('enter').disabled);assert(el('workspaceShell').hidden);assert.equal(el('workspaceFrame').src,'about:blank');
 authCb(null);assert(!el('login').hidden);console.log('PASS: simulated authorization, cached response rejected, workspace toggle, denial and reset');
});
