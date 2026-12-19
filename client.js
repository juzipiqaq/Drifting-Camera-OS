import {adapter} from './adapter.js'
import {plan} from './records.js'
import {initializeApp} from 'firebase/app'
import {initializeAuth,browserSessionPersistence,browserPopupRedirectResolver,signInWithPopup,signInWithEmailAndPassword,GoogleAuthProvider,onAuthStateChanged,signOut} from 'firebase/auth'
import {getDocsFromServer,collection,query,orderBy,limit,getFirestore,getDocFromServer,doc,onSnapshot,runTransaction,setDoc,serverTimestamp} from 'firebase/firestore'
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
 const shared=doc(db,'heads054','shared')
 let port,off,latest,base,draft,busy=false,online=false
 let manual=false,delay,linked=false,loading=null
 const hist=v=>doc(db,'history054','abcde'[v%5])
 const label=r=>r?.uid?(r.uid===auth.currentUser?.uid?'我':r.uid.slice(0,8))+' · '+r.at.toDate().toLocaleString():''
 let me=null,storage=adapter(db)
 const roles={owner:'超级管理员',admin:'管理员',viewer:'观察员'}
 const owner=()=>me?.role==='owner'
 const media=matchMedia('(prefers-color-scheme:dark)')
 function theme(){
  const value=el('theme').value
  const dark=value==='dark'||(value==='auto'&&media.matches)
  document.documentElement.classList.toggle('night',dark)
  port?.postMessage({theme:dark})
  try{localStorage.setItem('appearance054',value)}catch{}
 }
 try{el('theme').value=localStorage.getItem('appearance054')||'auto'}catch{}
 el('theme').onchange=theme;media.onchange=theme;theme()
 const profile=uid=>doc(db,'staff054',uid)
 function listRow(node,txt){const p=document.createElement('p');p.textContent=txt;node.append(p);return p}
 el('manage').onclick=async()=>{
  const session=epoch,out=el('team')
  el('panel').showModal();out.textContent='读取中…'
  try{
   const people=await getDocsFromServer(collection(db,'staff054'))
   const logs=await getDocsFromServer(query(collection(db,'audit054'),orderBy('at','desc'),limit(12)))
   if(session!==epoch||!owner())return
   out.replaceChildren()
   people.forEach(d=>{
    const p=d.data(),line=listRow(out,p.icon+' '+p.name+' · '+roles[p.role]+(p.active?'':' · 已停用')+' · '+d.id)
    if(p.role==='owner')return
    const b=document.createElement('button');b.textContent='编辑'
    b.onclick=()=>{for(const k of ['name','role','icon','active'])el('f'+k).value=String(p[k]);el('fid').value=d.id}
    line.append(b)
   })
   listRow(out,'最近 12 次工程保存')
   logs.forEach(d=>{const r=d.data();listRow(out,'v'+r.version+' · '+label(r)+' · 写入 '+r.changes+' 条')})
  }catch{out.textContent='读取失败，请检查权限'}
 }
 el('staffForm').onsubmit=async e=>{
  e.preventDefault()
  const uid=el('fid').value.trim()
  if(!owner()||!confirm('确认修改此 UID 的权限？请先核对账号身份。'))return
  try{
   await setDoc(profile(uid),{name:el('fname').value.trim(),role:el('frole').value,icon:el('ficon').value,active:el('factive').value==='true'})
   el('staffForm').reset();el('manage').onclick()
  }catch{alert('保存失败，请核对 UID、昵称及权限')}
 }
 el('legacy').onclick=async()=>{
  const session=epoch
  if(!owner()||latest?.version!==0||busy||draft)return
  try{
   const old=(await getDocFromServer(doc(db,'betaWorkspaces','shared'))).data()
   if(!old)return alert('没有旧版工程')
   const a=JSON.parse(old.payload);plan(a)
   if(session===epoch&&latest.version===0&&!draft&&!busy&&confirm('旧云端：'+a.p.length+' 项目、'+a.m.length+' 成员、'+a.c.length+' 相机。仅虚构资料，载入为草稿？'))loadRow(old,false,true)
  }catch(e){alert('无法迁移：'+e.message)}
 }
 function schedule(){
  clearTimeout(delay)
  if(draft&&!manual&&!busy&&online&&base===latest.version)delay=setTimeout(()=>saveCloud(true),3000)
 }
 async function loadRow(row,initial=false,restore=false){
  if(!online||busy||!linked)return
  clearTimeout(delay);busy=true;loading={row,restore};show()
  const session=epoch
  frame.inert=true
  try{
   const full=await storage.read(row,!restore)
   if(session!==epoch||!port||loading?.row!==row)return
   loading.row=full;port.postMessage({initial,restore,payload:full.payload})
  }catch{if(session===epoch){busy=false;frame.inert=base==null;show('读取失败，请点载入最新')}}
 }
 function show(message){
  if(linked&&online&&base==null&&!busy&&!message&&frame.inert)return loadRow(latest,true)
  el('legacy').hidden=!owner()||base!==0||!!draft||busy||latest?.version!==0;el('blank').hidden=el('historyBtn').hidden=!owner();el('historyBtn').disabled=busy||!online||!linked||base!==latest?.version
  el('blank').disabled=busy||base==null
  el('exportBtn').disabled=busy||base==null
  const who=auth.currentUser
  const info=(me?.name||who?.email||who?.uid?.slice(0,8)||'')+(latest?.uid?' · 最近：'+label(latest):'')
  el('syncState').parentElement.querySelector('strong').textContent='V0.5.4 · '+info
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
  if(e.source!==frame.contentWindow||e.origin!=='null'||e.data!=='ready054'||!frame.dataset.loaded||port)return
  const ch=new MessageChannel()
  port=ch.port1
  port.onmessage=({data})=>{
   if(port!==ch.port1)return
   if(data==='ready'){linked=true;theme()}
   if(data?.draft){draft=data.draft;manual=data.manualOnly;schedule()}
   if(data==='loaded'){base=loading.restore?base:loading.row.version;manual=loading.restore;draft=manual?loading.row.payload:null;busy=false;frame.inert=false}
   if(data==='cancel'||data==='failed'){busy=false;frame.inert=base==null;schedule()}
   show(data==='failed'?'载入失败':null)
  }
  el('pull').onclick=()=>{
   if(!online||busy||!latest)return
   loadRow(latest)
  }
  e.source.postMessage('connect054','*',[ch.port2]);show()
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
  if(auto&&base===0){manual=true;return show('首次建库，请点立即保存确认')}
  if(!ready||!online||busy||!draft||latest.version!==base)return
  if(base===0&&!owner()){manual=true;return show('请超级管理员先初始化')}
  try{plan(JSON.parse(draft))}catch(e){manual=true;show('未保存：'+e.message);return}
  if(new Blob([draft]).size>32000000){manual=true;show('超出容量，请先导出');return alert('超过 32 MB，请先导出草稿，减少图片后再保存。')}
  if(!auto&&!confirm('将整个草稿保存到共享测试区并替换上一版，所有测试账号可见。仅限虚构资料，确认保存？'))return
  const payload=draft,expected=base,session=epoch,uid=auth.currentUser.uid
  busy=true;show()
  try{
   const apply=await runTransaction(db,async tx=>{
    const s=await tx.get(shared)
    if(session!==epoch||!ready)throw Error()
    if((s.exists()?s.data().version:0)!==expected)throw Error('conflict')
    if(s.exists())tx.set(hist(expected),s.data())
    return storage.commit(tx,shared,payload,expected+1,uid)
   })
   if(session!==epoch)return
   apply();base=expected+1
   if(latest.version<base)latest={version:base,payload}
   if(draft===payload){draft=null;manual=false;port.postMessage('saved')}
   busy=false;show();schedule()
  }catch(e){if(session===epoch){busy=false;manual=true;show(e.message==='conflict'?'版本冲突，请先导出再载入':'未保存：'+(e.code||'请重试'))}}
 }
 function diagnose(){el('topbar').append(el('theme'));el('workspaceShell').hidden=true;el('topbar').hidden=el('diagnostic').hidden=false}
 function resetWorkspace(){el('panel').close();el('team').replaceChildren();el('staffForm').reset();disconnect();diagnose();frame.src='about:blank';frame.dataset.loaded=''}
 function access(ok){ready=ok;el('enter').disabled=el('send').disabled=!ok;if(!ok)diagnose();else show()}
 el('enter').onclick=()=>{if(!ready||!auth.currentUser)return;if(!frame.dataset.loaded){connect();frame.src='/workspace.html?v=054';frame.dataset.loaded='yes'}el('topbar').hidden=el('diagnostic').hidden=true;el('workspaceBar').prepend(el('theme'));el('workspaceShell').hidden=false}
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
  stop();me=null;storage=adapter(db);el('manage').hidden=true;const session=++epoch
  resetWorkspace();access(false);el('msg').textContent=''
  el('login').hidden=!!user;el('work').hidden=!user
  mark('read','等待授权');mark('write','未测试');mark('live','未连接')
  mark('auth',user?'已登录':'未登录',!!user)
  el('who').textContent=user?'当前 UID：'+user.uid:''
  el('result').textContent='等待服务器响应'
  if(!user)return
  const watch=onSnapshot(profile(user.uid),{includeMetadataChanges:true},s=>{
   if(session!==epoch||s.metadata.fromCache||s.metadata.hasPendingWrites)return
   const next=s.data()
   if(me&&(!next?.active||next.role!==me.role))resetWorkspace()
   me=next
   el('manage').hidden=!owner()||!me?.active
   el('send').hidden=me?.role==='viewer'
   el('result').textContent=''
   if(!me?.active){access(false);mark('read','待授权');el('msg').textContent='请联系负责人核对上方 UID';return}
   el('msg').textContent=''
   mark('read',roles[me.role],true);mark('live','已连接',true)
   el('who').textContent=me.icon+' '+me.name+' · '+roles[me.role]+' · UID：'+user.uid
   access(me.role!=='viewer')
   if(me.role==='viewer'){
    el('result').textContent='仅查看统计'
    getDocFromServer(doc(db,'summary054','counts')).then(d=>{
     if(session!==epoch||me!==next)return
     const r=d.data()
     el('result').textContent=r?'项目 '+r.projects+' · 成员 '+r.members+' · 相机 '+r.cameras:'暂无统计'
    }).catch(report)
   }
  },e=>{if(session===epoch){resetWorkspace();access(false);report(e)}})
  const pulseOff=onSnapshot(pulse,s=>{if(session===epoch&&me?.active&&me.role!=='viewer')el('result').textContent=s.exists()?'测试码：'+s.data().code:'已连接'},()=>{})
  stop=()=>{watch();pulseOff()}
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
