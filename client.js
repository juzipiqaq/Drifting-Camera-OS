import {initializeApp} from 'firebase/app'
import {initializeAuth,browserSessionPersistence,browserPopupRedirectResolver,signInWithPopup,signInWithEmailAndPassword,GoogleAuthProvider,onAuthStateChanged,signOut} from 'firebase/auth'
import {getFirestore,getDocFromServer,doc,onSnapshot,runTransaction,setDoc,serverTimestamp} from 'firebase/firestore'
const el=id=>document.getElementById(id)
function mark(id,text,ok=false){el(id).textContent=text;el(id).dataset.ok=ok?'yes':'no'}
function report(e){el('msg').textContent=e.code==='permission-denied'?'尚未授权，请联系项目所有者核对 UID 与数据库规则。':'操作未完成：'+(e.code||'请检查网络和项目配置')}
async function start(){
 if(location.protocol==='file:')return
 const response=await fetch('/__/firebase/init.json',{cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!response.ok)throw Error()
 const config=await response.json()
 if(config.projectId!=='drifting-camera-os'||!config.apiKey)throw Error('项目配置不匹配')
 const app=initializeApp(config)
 const auth=initializeAuth(app,{persistence:browserSessionPersistence,popupRedirectResolver:browserPopupRedirectResolver})
 const db=getFirestore(app),pulse=doc(db,'cloudTests','pulse')
 mark('host',config.projectId,true)
 let stop=()=>{},epoch=0,ready=false
 const frame=el('workspaceFrame')
 const shared=doc(db,'betaWorkspaces','shared')
 let port,off,latest,base,draft,busy=false,online=false
 let manual=false,delay,linked=false,loading=null
 const hist=v=>doc(db,'betaHistory','abcde'[v%5])
 const label=r=>r?.uid?(r.uid===auth.currentUser?.uid?'我':r.uid.slice(0,8))+' · '+r.at.toDate().toLocaleString():''
 function schedule(){
  clearTimeout(delay)
  if(draft&&!manual&&!busy&&online&&base===latest.version)delay=setTimeout(()=>saveCloud(true),3000)
 }
 function loadRow(row,initial=false,restore=false){
  if(!online||busy||!linked)return
  clearTimeout(delay);busy=true;loading={row,restore};show()
  port.postMessage({initial,restore,payload:row.payload})
 }
 function show(message){
  if(linked&&online&&base==null&&!busy&&!message&&frame.inert)return loadRow(latest,true)
  el('historyBtn').disabled=busy||!online||!linked||base!==latest?.version
  el('blank').disabled=busy||base==null
  el('exportBtn').disabled=busy||base==null
  const who=auth.currentUser
  const info=(who?.email||who?.uid?.slice(0,8)||'')+(latest?.uid?' · 最近：'+label(latest):'')
  el('syncState').parentElement.querySelector('strong').textContent='V0.5.3 · '+info
  const stale=latest&&base!==latest.version
  el('syncState').textContent=message||(!online?'云端未连接':busy?'处理中…':stale?'请载入云端 v'+latest.version+(draft?'（先导出草稿）':''):draft?(manual?'草稿 · 需手动保存':'待自动保存'):'已同步 v'+base)
  el('pull').disabled=!online||busy||!port
  el('push').disabled=!online||busy||!draft||!!stale
 }
 function disconnect(){
  clearTimeout(delay);linked=manual=false;loading=null;el('versions').close();el('rows').replaceChildren();off?.();port?.close();port=latest=base=draft=null;busy=online=false;show()
 }
 window.addEventListener('beforeunload',e=>{if(draft){e.preventDefault();e.returnValue=true}})
 function connect(){
  frame.inert=true;const session=epoch
  off=onSnapshot(shared,{includeMetadataChanges:true},s=>{
   if(session!==epoch||s.metadata.hasPendingWrites)return
   online=!s.metadata.fromCache
   if(online){
    latest=s.exists()?s.data():{version:0,payload:null}
    if(base!=null)schedule()
   }
   show()
  },e=>{if(session===epoch){online=false;show('共享读取失败：'+e.code)}})
 }
 window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||e.origin!=='null'||e.data!=='ready053'||!frame.dataset.loaded||port)return
  const ch=new MessageChannel()
  port=ch.port1
  port.onmessage=({data})=>{
   if(port!==ch.port1)return
   if(data==='ready')linked=true
   if(data?.draft){draft=data.draft;manual=data.manualOnly;schedule()}
   if(data==='loaded'){base=loading.restore?base:loading.row.version;manual=loading.restore;draft=manual?loading.row.payload:null;busy=false;frame.inert=false}
   if(data==='cancel'||data==='failed'){busy=false;schedule()}
   show(data==='failed'?'载入失败':null)
  }
  el('pull').onclick=()=>{
   if(!online||busy||!latest)return
   loadRow(latest)
  }
  e.source.postMessage('connect053','*',[ch.port2]);show()
 })
 el('exportBtn').onclick=()=>port.postMessage('export')
 el('blank').onclick=()=>port.postMessage('blank')
 el('historyBtn').onclick=async()=>{
  const session=epoch,rows=el('rows')
  rows.textContent='读取中…';el('versions').showModal()
  try{
   const snapshots=await Promise.all([0,1,2,3,4].map(i=>getDocFromServer(hist(i))))
   if(session!==epoch)return
   rows.textContent='暂无历史版本'
   const list=snapshots.filter(s=>s.exists()).map(s=>s.data()).sort((a,b)=>b.version-a.version)
   if(list.length)rows.replaceChildren()
   for(const r of list){
    const b=document.createElement('button')
    b.textContent='恢复 v'+r.version+' · '+label(r)
    b.onclick=()=>{
     if(busy||!online||base!==latest.version)return alert('请关闭历史并核对云端版本')
     el('versions').close();loadRow(r,false,true)
    }
    rows.append(b)
   }
  }catch{rows.textContent='读取失败，请检查网络和新版规则'}
 }
 el('push').onclick=()=>saveCloud(false)
 async function saveCloud(auto){
  clearTimeout(delay)
  if(auto&&manual)return
  if(!ready||!online||busy||!draft||latest.version!==base)return
  if(new Blob([draft]).size>900000){manual=true;show('超出容量，请先导出');return alert('超过 900 KB，请先导出草稿，减少图片后再保存。')}
  if(!auto&&!confirm('将整个草稿保存到共享测试区并替换上一版，所有测试账号可见。仅限虚构资料，确认保存？'))return
  const payload=draft,expected=base,session=epoch,uid=auth.currentUser.uid
  busy=true;show()
  try{
   await runTransaction(db,async tx=>{
    const s=await tx.get(shared)
    if(session!==epoch||!ready)throw Error()
    if((s.exists()?s.data().version:0)!==expected)throw Error('conflict')
    if(s.exists())tx.set(hist(expected),s.data())
    tx.set(shared,{version:expected+1,payload,uid,at:serverTimestamp()})
   })
   if(session!==epoch)return
   base=expected+1
   if(latest.version<base)latest={version:base,payload}
   if(draft===payload){draft=null;manual=false;port.postMessage('saved')}
   busy=false;show();schedule()
  }catch(e){if(session===epoch){busy=false;manual=true;show(e.message==='conflict'?'版本冲突，请先导出再载入':'未保存：'+(e.code||'请重试'))}}
 }
 function diagnose(){el('workspaceShell').hidden=true;el('topbar').hidden=el('diagnostic').hidden=false}
 function resetWorkspace(){disconnect();diagnose();frame.src='about:blank';frame.dataset.loaded=''}
 function access(ok){ready=ok;el('enter').disabled=el('send').disabled=!ok;if(!ok)diagnose();else show()}
 el('enter').onclick=()=>{if(!ready||!auth.currentUser)return;if(!frame.dataset.loaded){connect();frame.src='/workspace.html?v=053';frame.dataset.loaded='yes'}el('topbar').hidden=el('diagnostic').hidden=true;el('workspaceShell').hidden=false}
 el('diagnose').onclick=diagnose
 function logout(){if(frame.dataset.loaded&&!confirm('退出会丢失未上传的草稿。确认退出？'))return;signOut(auth).catch(report)}
 el('exitWorkspace').onclick=logout
 el('submit').disabled=el('google').disabled=false
 function login(fn){
  el('msg').textContent='';mark('auth','登录中')
  fn().catch(e=>{mark('auth','登录失败');report(e)}).finally(()=>{el('pw').value=''})
 }
 el('login').onsubmit=e=>{e.preventDefault();login(()=>signInWithEmailAndPassword(auth,el('email').value.trim(),el('pw').value))}
 el('google').onclick=()=>login(()=>signInWithPopup(auth,new GoogleAuthProvider()))
 el('logout').onclick=logout
 onAuthStateChanged(auth,user=>{
  stop();const session=++epoch
  resetWorkspace();access(false);el('msg').textContent=''
  el('login').hidden=!!user;el('work').hidden=!user
  mark('read','等待授权');mark('write','未测试');mark('live','未连接')
  mark('auth',user?'已登录':'未登录',!!user)
  el('who').textContent=user?'当前 UID：'+user.uid:''
  el('result').textContent='等待服务器响应'
  if(!user)return
  const timer=setTimeout(()=>{if(!ready)mark('read','响应缓慢，请检查网络')},12000)
  const unsubscribe=onSnapshot(pulse,{includeMetadataChanges:true},snap=>{
   if(session!==epoch||snap.metadata.hasPendingWrites)return
   if(snap.metadata.fromCache){mark('live','等待服务器');access(false);return}
   clearTimeout(timer);mark('read','已获授权',true);mark('live','已连接',true)
   access(true)
   el('result').textContent=snap.exists()?'最新测试码：'+snap.data().code+' · '+snap.data().at.toDate().toLocaleString():'连接成功，请发送首个测试信号'
  },e=>{if(session!==epoch)return;clearTimeout(timer);resetWorkspace();access(false);mark('read','读取失败');mark('live','未连接');report(e)})
  stop=()=>{clearTimeout(timer);unsubscribe()}
 })
 el('send').onclick=async()=>{
  if(!ready)return
  const session=epoch,code=crypto.randomUUID().slice(0,8).toUpperCase()
  el('send').disabled=true;mark('write','等待服务器确认')
  try{await setDoc(pulse,{code,at:serverTimestamp()});if(session===epoch)mark('write','已确认 · '+code,true)}
  catch(e){if(session===epoch){mark('write','失败');report(e)}}
  finally{if(session===epoch)el('send').disabled=!ready}
 }
}
start().catch(e=>{mark('host','读取失败');report(e)})
