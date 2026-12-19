import {merge,removed,recover,validate} from './collab.js'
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
 const paths={
 auto:'M3 4h18v13H3z M12 17v4m-4 0h8',
 light:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5L20 20M4 20l1.5-1.5M18.5 5.5L20 4',
 dark:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
 owner:'M3 6l5 5 4-8 4 8 5-5-2 11H5z M6 21h12',
 admin:'M12 2l9 4v6q-1 6-9 10-8-4-9-10V6z M8 12l3 3 5-6',
 viewer:'M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0'}
 function glyph(k){
 const t=document.createElement('template')
 t.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
 return t.content.firstChild
 }
 const modes={auto:'跟随系统',light:'浅色',dark:'深色'},nextMode=v=>({auto:'light',light:'dark',dark:'auto'})[v]||'auto'
 function theme(){
  const t=el('theme'),value=Object.hasOwn(modes,t.value)?t.value:'auto'
  t.replaceChildren(glyph(value));t.title=modes[value]+' · 点击切换到'+modes[nextMode(value)];t.setAttribute('aria-label',t.title)
  const dark=value==='dark'||(value==='auto'&&media.matches)
  document.documentElement.classList.toggle('night',dark)
  port?.postMessage({theme:dark})
  try{localStorage.setItem('appearance054',value)}catch{}
 }
 try{el('theme').value=localStorage.getItem('appearance054')||'auto'}catch{}
 el('theme').onclick=()=>{el('theme').value=nextMode(el('theme').value);theme()};media.onchange=theme;theme()
 const profile=uid=>doc(db,'staff054',uid)
 function listRow(node,txt){const p=document.createElement('p');p.textContent=txt;node.append(p);return p}
 let known=new Set(),editing=null
 function tab(id){
  for(const k of ['accounts','events','staffForm'])el(k).hidden=k!==id
  el('members').setAttribute('aria-pressed',String(id!=='events'))
  el('activity').setAttribute('aria-pressed',String(id==='events'))
 }
 el('members').onclick=el('back').onclick=()=>tab('accounts')
 el('activity').onclick=()=>tab('events')
 el('dismiss').onclick=()=>el('panel').close()
 function edit(uid='',p={role:'viewer',name:'',active:true}){
  editing=uid;el('fid').readOnly=!!uid;el('fid').value=uid
  for(const k of ['name','role','active'])el('f'+k).value=String(p[k])
  el('editTitle').textContent=uid?'编辑账号':'添加账号'
  tab('staffForm');el(uid?'fname':'fid').focus()
 }
 el('addUser').onclick=()=>edit()
 el('teamBar').onclick=()=>el('manage').click()
 el('manage').onclick=async()=>{
  const session=epoch,out=el('team'),logs=el('logRows')
  tab('accounts');el('addUser').disabled=true
  if(!el('panel').open)el('panel').showModal()
  out.textContent=logs.textContent='读取中…'
  try{
   const people=await getDocsFromServer(collection(db,'staff054'))
   if(session!==epoch||!owner())return
   out.replaceChildren();known=new Set();const names=new Map()
   people.forEach(d=>{
    const p=d.data();known.add(d.id);names.set(d.id,p.name)
    const line=document.createElement('div');line.className='person'
    line.innerHTML='<i></i><div><b></b><small></small></div>'
    line.firstChild.className='badge '+p.role;line.firstChild.append(glyph(p.role))
    line.querySelector('b').textContent=p.name+(d.id===auth.currentUser.uid?'（我）':'')
    line.querySelector('small').textContent=roles[p.role]+' · '+(!p.active?'已停用':p.role==='owner'?'管理权限与全部资料':p.role==='admin'?'读写资料及联系方式':'仅查看汇总数量')
    out.append(line)
    if(p.role==='owner')return
    const b=document.createElement('button');b.textContent='编辑';b.onclick=()=>edit(d.id,p);line.append(b)
   })
   el('addUser').disabled=false
   const rows=await getDocsFromServer(query(collection(db,'audit054'),orderBy('at','desc'),limit(12)))
   if(session!==epoch||!owner())return
   logs.textContent=rows.empty?'暂无保存记录':''
   rows.forEach(d=>{const r=d.data();listRow(logs,'版本 '+r.version+' · '+(names.get(r.uid)||'原账号')+' · 更新 '+r.changes+' 条 · '+r.at.toDate().toLocaleString())})
  }catch{logs.textContent='保存记录读取失败';if(el('addUser').disabled)out.textContent='账号读取失败，请检查权限'}
 }
 el('staffForm').onsubmit=async e=>{
  e.preventDefault()
  const uid=el('fid').value.trim()
  if(!editing&&known.has(uid))return alert('该账号已存在，请从列表编辑')
  if(!owner()||!confirm('确认保存 '+el('fname').value+' 的权限？请核对 UID：'+uid))return
  try{
   await setDoc(profile(uid),{name:el('fname').value.trim(),role:el('frole').value,icon:el('frole').value,active:el('factive').value==='true'})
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
   if(session===epoch&&latest.version===0&&!draft&&!busy&&confirm('V0.5.3 云端：'+a.p.length+' 项目、'+a.m.length+' 成员、'+a.c.length+' 相机。仅预览虚构资料，点击“保存到云端”后才迁移。继续？'))loadRow(old,false,true)
  }catch(e){alert('无法迁移：'+e.message)}
 }
 function schedule(){
  clearTimeout(delay)
  if(draft&&!manual&&!busy&&online&&base===latest.version)delay=setTimeout(()=>saveCloud(true),3000)
 }
 let original=null,held=false,checked=false,historyList=[]
 const draftKey=()=> 'drift055:'+auth.currentUser.uid
 function stash(){
  if(!auth.currentUser)return
  try{
   if(draft)sessionStorage.setItem(draftKey(),JSON.stringify({base,draft}))
   else sessionStorage.removeItem(draftKey())
   held=false
  }catch{held=true}
 }
 function resume(){
  if(checked)return
  checked=true
  try{
   const item=JSON.parse(sessionStorage.getItem(draftKey()))
   if(!item?.draft)return
   validate(JSON.parse(item.draft))
   if(item.base!==base){
    if(confirm('临时草稿基于旧版本。打开它以导出备份？不能直接覆盖云端。取消将丢弃此草稿。')){
     base=item.base;original=null;return loadRow({payload:item.draft},true,true)
    }
    stash();return
   }
   if(confirm('检测到本标签页未保存的草稿，恢复为待确认草稿？'))loadRow({payload:item.draft},true,true)
   else stash()
  }catch{}
 }
 async function loadRow(row,initial=false,restore=false,live=false,remote=null){
  if(!online||busy||!linked)return
  clearTimeout(delay);busy=true;loading={row,restore,remote,live};show()
  const session=epoch
  frame.inert=true
  try{
   const full=await storage.read(row,false)
   if(session!==epoch||!port||loading?.row!==row)return
   if(live&&draft){busy=false;frame.inert=false;show();return}
   loading.row=full;port.postMessage({initial,restore,live,before:live?original:null,payload:full.payload})
  }catch{if(session===epoch){busy=false;frame.inert=base==null;show('读取失败，请重新读取')}}
 }
 function show(message){
  if(linked&&online&&base==null&&!busy&&!message&&frame.inert)return loadRow(latest,true)
  el('legacy').hidden=!owner()||base!==0||!!draft||busy||latest?.version!==0;el('blank').hidden=el('historyBtn').hidden=!owner();el('historyBtn').disabled=busy||!online||!linked||base!==latest?.version
  el('blank').disabled=busy||base==null
  el('exportBtn').disabled=busy||base==null
  const who=auth.currentUser
  const info=(me?.name||who?.email||who?.uid?.slice(0,8)||'')+(latest?.uid?' · 最近：'+label(latest):'')
  el('syncState').parentElement.querySelector('strong').textContent='V0.5.5 · '+info
  const stale=latest&&base!==latest.version
  el('syncState').textContent=message||(!online?'云端未连接':busy?'处理中…':stale?'请载入云端 v'+latest.version+(draft?'（先导出草稿）':''):draft?(manual?'草稿 · 需手动保存':'待自动保存'):base===0?'尚未建库 · 首次保存后创建数据':'已同步 v'+base)
  el('merge').hidden=!stale||!draft||!original||manual||busy||!online
  if(held&&draft)el('syncState').textContent+=' · 临时备份失败，请导出'
  el('pull').hidden=!(stale||base==null||message?.includes('读取失败'))
  el('pull').textContent=base==null?'重试读取':'加载新版本'
  el('push').hidden=!draft||!!stale
  el('pull').disabled=!online||busy||!port
  el('push').disabled=!online||busy||!draft||!!stale
 }
 function disconnect(){
  checked=held=false;original=null;historyList=[];clearTimeout(delay);linked=manual=false;loading=null;el('versions').close();el('rows').replaceChildren();off?.();port?.close();port=latest=base=draft=null;busy=online=false;show()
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
    if(base>0&&latest.version>base&&!draft&&!busy&&linked&&!document.hidden&&!document.querySelector('dialog[open]'))return loadRow(latest,false,false,true)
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
   if(data?.draft){draft=data.draft;manual=data.manualOnly;stash();schedule()}
   if(data==='loaded'){
    const head=loading.remote||(!loading.restore&&loading.row)
    if(head){base=head.version;original=head.payload;storage.accept(head)}
    manual=loading.restore;draft=manual?loading.row.payload:null;busy=false;frame.inert=false
    if(checked)stash();else queueMicrotask(resume)
   }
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
 el('blank').onclick=()=>{el('versions').close();port.postMessage('blank')}
 el('importFile').onclick=()=>{const input=document.createElement('input');input.type='file';input.accept='.drift'
  input.onchange=()=>{if(input.files[0]&&owner()&&port&&!busy){el('versions').close();port.postMessage({backupFile:input.files[0]})}};input.click()}
 el('merge').onclick=async()=>{
  const before=draft,target=latest,session=epoch
  if(!before||!original||busy||manual)return
  busy=true;frame.inert=true;show()
  try{
   const remote=await storage.read(target,false)
   if(epoch!==session)return
   if(before!==draft||latest.version!==target.version)throw Error('版本已变化，请重试')
   const result=merge(JSON.parse(original),JSON.parse(before),JSON.parse(remote.payload))
   busy=false;frame.inert=false
   if(confirm('修改没有重叠。合并为草稿，检查后再保存到云端？'))return loadRow({payload:JSON.stringify(result)},true,true,false,remote)
  }catch(e){if(epoch===session)alert(e.message+'。未覆盖草稿，请先导出备份。')}
  if(epoch===session){busy=false;frame.inert=false;show()}
 }
 el('trash').onclick=async()=>{
  const rows=el('rows'),session=epoch,source=original
  if(draft||!source||busy)return alert('请先保存当前工程')
  rows.textContent='正在检查历史版本…'
  const a=JSON.parse(source),seen=new Set(),buttons=[]
  try{
   for(const entry of historyList){
    const old=JSON.parse((await storage.read(entry,false)).payload)
    if(session!==epoch)return
    for(const [k,x] of removed(a,old)){
     const id=k+':'+x.id;if(seen.has(id))continue;seen.add(id)
     const b=document.createElement('button')
     b.textContent='找回'+({p:'项目（含相机）',m:'成员',c:'相机'})[k]+' · '+(x.name||x.num||x.id)+' · v'+entry.version
     b.onclick=()=>{
      if(draft||busy||original!==source||latest.version!==base)return alert('请先同步并重新打开')
      try{const payload=JSON.stringify(recover(a,old,k,x));el('versions').close();loadRow({payload},false,true)}
      catch{alert('关联数据缺失，请先恢复对应的项目或成员')}
     }
     buttons.push(b)
    }
   }
   rows.replaceChildren(...buttons);if(!buttons.length)rows.textContent='最近 5 个版本没有可找回的记录'
  }catch{rows.textContent='读取失败，请重新打开历史'}
 }
 el('historyBtn').onclick=async()=>{
  const session=epoch,rows=el('rows')
  historyList=[];el('trash').disabled=true;rows.textContent='读取中…';el('versions').showModal()
  try{
   const snapshots=await Promise.all([0,1,2,3,4].map(i=>getDocFromServer(hist(i))))
   if(session!==epoch)return
   rows.textContent='暂无历史版本'
   const list=snapshots.filter(s=>s.exists()).map(s=>s.data()).sort((a,b)=>b.version-a.version)
   historyList=list;el('trash').disabled=false;if(list.length)rows.replaceChildren()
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
  if(auto&&base===0){manual=true;return show('首次建库，请点“保存到云端”确认')}
  if(!ready||!online||busy||!draft||latest.version!==base)return
  if(base===0&&!owner()){manual=true;return show('请超级管理员先初始化')}
  try{validate(JSON.parse(draft))}catch(e){manual=true;show('未保存：'+e.message);return}
  if(new Blob([draft]).size>32000000){manual=true;show('超出容量，请先导出');return alert('超过 32 MB，请先导出草稿，减少图片后再保存。')}
  if(!auto&&!confirm('将整个草稿保存到共享测试区并替换上一版，启用的管理员可见。仅限虚构资料，确认保存？'))return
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
   apply();original=payload;base=expected+1
   if(latest.version<base)latest={version:base,payload}
   if(draft===payload){draft=null;manual=false;stash();port.postMessage('saved')}
   if(draft)stash();busy=false;show();schedule()
  }catch(e){if(session===epoch){busy=false;manual=manual||e.message!=='conflict';show(e.message==='conflict'?'版本冲突，请先导出再载入':'未保存：'+(e.code||'请重试'))}}
 }
 function diagnose(){el('topbar').append(el('theme'));el('workspaceShell').hidden=true;el('topbar').hidden=el('diagnostic').hidden=false}
 function resetWorkspace(){el('panel').close();el('team').replaceChildren();el('staffForm').reset();disconnect();diagnose();frame.src='about:blank';frame.dataset.loaded=''}
 function access(ok){ready=ok;el('enter').disabled=el('send').disabled=!ok;if(!ok)diagnose();else show()}
 el('enter').onclick=()=>{if(!ready||!auth.currentUser)return;if(!frame.dataset.loaded){connect();frame.src='/workspace.html?v=055';frame.dataset.loaded='yes'}el('topbar').hidden=el('diagnostic').hidden=true;el('workspaceBar').prepend(el('theme'));el('workspaceShell').hidden=false}
 el('diagnose').onclick=diagnose
 function logout(){if(frame.dataset.loaded&&!confirm('退出会丢失未上传的草稿。确认退出？'))return;try{sessionStorage.removeItem(draftKey())}catch{};signOut(auth).catch(report)}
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
  stop();me=null;storage=adapter(db);el('teamBar').hidden=el('manage').hidden=true;const session=++epoch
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
   el('teamBar').hidden=el('manage').hidden=!owner()||!me?.active
   el('send').hidden=me?.role==='viewer'
   el('result').textContent=''
   if(!me?.active){access(false);mark('read','待授权');el('msg').textContent='请联系负责人核对上方 UID';return}
   el('msg').textContent=''
   mark('read',roles[me.role],true);mark('live','已连接',true)
   el('who').textContent=me.name+' · '+roles[me.role];el('who').prepend(glyph(me.role))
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
