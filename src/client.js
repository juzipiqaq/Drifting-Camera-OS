import {accounts} from './accounts.js'
import {clock} from './schema.js'
import {board,preview} from './viewer.js'
import {merge,removed,recover,validate} from './collab.js'
import {adapter} from './adapter.js'
import {plan} from './records.js'
import {initializeApp} from 'firebase/app'
import {createUserWithEmailAndPassword,initializeAuth,browserLocalPersistence,setPersistence,browserSessionPersistence,browserPopupRedirectResolver,signInWithPopup,signInWithEmailAndPassword,GoogleAuthProvider,onAuthStateChanged,signOut} from 'firebase/auth'
import {writeBatch,deleteDoc,getDocsFromServer,collection,query,orderBy,limit,getFirestore,getDocFromServer,doc,onSnapshot,runTransaction,setDoc,serverTimestamp} from 'firebase/firestore'
const el=id=>document.getElementById(id)
function mark(id,text){if(id==='host'&&text==='读取失败')el('msg').textContent='连接失败，请刷新重试'}
function report(e){el('msg').textContent=e.code==='permission-denied'?'尚未授权，请联系项目所有者核对 UID 与数据库规则。':'操作未完成：'+(e.code||'请检查网络和项目配置')}
let port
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
  el('viewBody').querySelector('iframe')?.contentWindow?.postMessage({type:'theme60',dark},'*')
  try{localStorage.setItem('appearance054',value)}catch{}
 }
 try{el('theme').value=localStorage.getItem('appearance054')||'auto'}catch{}
 el('theme').onclick=()=>{el('theme').value=nextMode(el('theme').value);theme()};media.onchange=theme;theme()
async function start(){
 if(location.protocol==='file:')return
 const response=await fetch('/__/firebase/init.json',{cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!response.ok)throw Error()
 const config=await response.json()
 if(config.projectId!=='drifting-camera-os'||!config.apiKey)throw Error('项目配置不匹配')
 const app=initializeApp(config)
 const auth=initializeAuth(app,{persistence:[browserSessionPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver})
 const db=getFirestore(app)
 mark('host',config.projectId,true)
 let stop=()=>{},epoch=0,ready=false
 const frame=el('workspaceFrame')
 const shared=doc(db,'workspaces','shared')
 let off,latest,base,draft,busy=false,online=false
 let manual=false,delay,linked=false,loading=null
 const hist=v=>doc(db,'snapshots','abcde'[v%5])
 const label=r=>r?.uid?(r.uid===auth.currentUser?.uid?'我':(account.lookup(r.uid)||r.uid.slice(0,8)))+' · '+clock(r.at):''
 let me=null,storage=adapter(db)
 const roles={owner:'超级管理员',admin:'管理员',viewer:'观察员'}
 const owner=()=>me?.active&&me.role==='owner'
 let viewOff=()=>{}
 const feed=doc(db,'observerFeed','shared')
 function displayData(payload,version){
  const a=JSON.parse(payload)
  const rows=preview(a,a.p.map(p=>({id:p.id,auto:true,enabled:true,route:true,details:true,poster:true,links:true})))
  let data=JSON.stringify(rows)
  if(new Blob([data]).size>=800000){
   for(const p of [...rows].sort((x,y)=>y.poster.length-x.poster.length)){
    p.poster=''
    data=JSON.stringify(rows)
    if(new Blob([data]).size<800000)break
   }
  }
  if(new Blob([data]).size>=800000)throw Error('只读数据超出单文档容量')
  return {data,version}
 }
 async function initializeFeed(head){
  if(!owner()||!head?.payload)return
  const session=epoch;el('feed61').hidden=true
  try{
   await runTransaction(db,async tx=>{
    const h=await tx.get(shared),old=await tx.get(feed)
    if(session!==epoch||!owner()||h.data()?.version!==head.version||old.data()?.version===head.version)return
    tx.set(feed,displayData(head.payload,head.version))
   })
  }catch(e){
   if(session!==epoch||!owner())return
   const warn=el('feed61');warn.hidden=false
   warn.textContent='只读看板未更新 · '+(e.code==='permission-denied'?'请检查规则':e.message?.includes('容量')?'数据过大':e.code||'连接异常')+' · 重试'
   warn.onclick=()=>initializeFeed({payload:original,version:base})
  }
 }
 const profile=uid=>doc(db,'roles',uid)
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
   const people=await getDocsFromServer(collection(db,'roles'))
   const nicknames=new Map((await getDocsFromServer(collection(db,'profiles'))).docs.map(d=>[d.id,d.data().nickname]))
   if(session!==epoch||!owner())return
   out.replaceChildren();known=new Set();const names=new Map()
   account.exclude(people.docs.map(d=>d.id))
   people.forEach(d=>{
    const p=d.data();known.add(d.id);if(p.removed)return;names.set(d.id,nicknames.get(d.id)||p.name)
    const line=document.createElement('div');line.className='person'
    line.innerHTML='<i></i><div><b></b><small></small></div>'
    line.firstChild.className='badge '+p.role;line.firstChild.append(glyph(p.role))
    line.querySelector('b').textContent=names.get(d.id)+(d.id===auth.currentUser.uid?'（我）':'')
    line.querySelector('small').textContent=roles[p.role]+' · '+(!p.active?'已停用':p.role==='owner'?'管理权限与全部资料':p.role==='admin'?'读写资料及联系方式':'只读查看全部脱敏项目')
    out.append(line)
    if(p.role==='owner')return
    const b=document.createElement('button');b.textContent='编辑';b.onclick=()=>edit(d.id,p);b.disabled=!!p.deleting;line.append(b)
    const remove=document.createElement('button')
    remove.textContent='移出团队';remove.disabled=b.disabled
    remove.onclick=async()=>{
     if(!owner()||session!==epoch||d.id===auth.currentUser.uid)return
     if(!confirm('移出「'+names.get(d.id)+'」并撤销工作区权限？不删除 Firebase 登录账号、个人资料或项目。'))return
     if(!confirm('请核对 UID：'+d.id+'。移出后不再显示，也不能自行重新申请。确定继续？'))return
     remove.disabled=b.disabled=true
     try{
      await runTransaction(db,async tx=>{
       const x=(await tx.get(d.ref)).data()
       if(session!==epoch||!owner()||!x||x.role!==p.role||x.name!==p.name||x.deleting||x.removed||x.active!==p.active)throw Error()
       tx.update(d.ref,{active:false,removed:true})
       tx.delete(doc(db,'presence',d.id))
      })
      if(session===epoch)line.remove()
     }catch{remove.disabled=b.disabled=false;alert('未移出，请重新打开团队权限核对状态。')}
    }
    line.append(remove)
   })
   el('addUser').disabled=false
   const rows=await getDocsFromServer(query(collection(db,'auditLogs'),orderBy('at','desc'),limit(12)))
   if(session!==epoch||!owner())return
   logs.textContent=rows.empty?'暂无保存记录':''
   rows.forEach(d=>{const r=d.data();listRow(logs,'版本 '+r.version+' · '+(names.get(r.uid)||'原账号')+' · 更新 '+r.changes+' 条 · '+(r.details?r.details.split(',').map(k=>({projects:'项目',members:'成员',contacts:'档案',logistics:'物流',settings:'工程',pictures:'图片',cameras:'相机'}[k]||k)).join('、')+' · ':'')+clock(r.at))})
  }catch{logs.textContent='保存记录读取失败';if(el('addUser').disabled)out.textContent='账号读取失败，请检查权限'}
 }
 el('staffForm').onsubmit=async e=>{
  e.preventDefault()
  const uid=el('fid').value.trim()
  if(!editing)return alert('新账号请通过待审申请添加')
  if(editing!==uid)return alert('请重新选择账号')
  if(!owner()||!confirm('观察员可查看全部脱敏项目。确认保存 '+el('fname').value+' 的权限？请核对 UID：'+uid))return
  try{
   const value={name:el('fname').value.trim(),role:el('frole').value,icon:el('frole').value,active:el('factive').value==='true'}
   await runTransaction(db,async tx=>{
    const role=(await tx.get(profile(uid))).data()
    if(!role||role.removed||role.role==='owner')throw Error()
    tx.set(profile(uid),value)
   })
   el('staffForm').reset();el('manage').onclick()
  }catch{alert('保存失败，请核对 UID、昵称及权限')}
 }
 function schedule(){
  clearTimeout(delay)
  if(draft&&!manual&&!busy&&online&&base===latest.version)delay=setTimeout(()=>saveCloud(true),750)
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
  if(!live)frame.inert=true
  try{
   const full=await storage.read(row,false)
   if(session!==epoch||!port||loading?.row!==row)return
   if(live&&draft){busy=false;frame.inert=false;show();schedule();return}
   loading.row=full;port.postMessage({initial,restore,live,payload:full.payload})
  }catch{if(session===epoch){busy=false;frame.inert=base==null;show('读取失败，请重新读取')}}
 }
 function show(message){
  if(linked&&online&&base==null&&!busy&&!message&&frame.inert)return loadRow(latest,true)
  el('legacy').hidden=true;el('blank').hidden=el('historyBtn').hidden=!owner();el('historyBtn').disabled=busy||!online||!linked||base!==latest?.version
  el('blank').disabled=busy||base==null
  el('exportBtn').disabled=busy||base==null
  el('syncState').parentElement.querySelector('strong').textContent='V0.6.2'
  el('syncState').onclick=()=>{if(latest?.uid)alert('最近编辑：'+label(latest)+' · 云端版本 '+latest.version)}
  el('syncState').title=latest?.uid?'最近编辑：'+label(latest)+' · 云端版本 '+latest.version:''
  const stale=latest&&base!==latest.version
  el('syncState').textContent=message||(!online?(latest?'离线 · 等待重新连接':'正在连接云端…'):busy?'正在同步…':stale?(draft?'云端有新版本，请先合并或导出':'云端有更新 · 编辑结束后自动接收'):draft?(manual?'草稿 · 需手动保存':'等待同步…'):base===0?'尚未建库 · 首次保存后创建数据':'最近同步 '+clock(latest?.at))
  el('merge').hidden=!stale||!draft||!original||manual||busy||!online
  if(held&&draft)el('syncState').textContent+=' · 临时备份失败，请导出'
  el('pull').hidden=!(stale&&draft||message?.includes('读取失败'))
  el('pull').textContent=base==null?'重试读取':'加载新版本'
  el('push').hidden=!draft||!!stale
  el('pull').disabled=!online||busy||!port
  el('push').disabled=!online||busy||!draft||!!stale
 }
 function disconnect(){
  checked=held=false;original=null;historyList=[];clearTimeout(delay);linked=manual=false;loading=null;el('versions').close();el('rows').replaceChildren();off?.();port?.close();port=latest=base=draft=null;busy=online=false;show()
 }
 window.addEventListener('beforeunload',e=>{if(draft||busy&&original){e.preventDefault();e.returnValue=true}})
 function catchUp(idle=false){
  if(ready&&linked&&online&&base!=null&&latest?.version>base&&!busy&&!draft&&!document.hidden&&!el('workspaceShell').hidden&&!document.querySelector('dialog[open]')){if(idle===true)loadRow(latest,false,false,true);else port?.postMessage('idle?')}
 }
 document.addEventListener('visibilitychange',catchUp)
 window.addEventListener('pageshow',catchUp)
 setInterval(catchUp,1200)
 function connect(){
  frame.inert=true;const session=epoch
  off=onSnapshot(shared,{includeMetadataChanges:true},s=>{
   if(session!==epoch||s.metadata.hasPendingWrites)return
   online=!s.metadata.fromCache
   if(online){
    latest=s.exists()?s.data():{version:0,payload:null}
    if(base!=null)schedule()
    catchUp()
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
   if(Number.isInteger(data?.section))account.section(data.section)
   if(data==='ready'){linked=true;theme()}
   if(data==='idle')return catchUp(true)
   if(data?.draft){draft=data.draft;manual=data.manualOnly;stash();schedule()}
   if(data==='loaded'){
    const head=loading.remote||(!loading.restore&&loading.row)
    if(head){base=head.version;original=head.payload;storage.accept(head);initializeFeed(head)}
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
  const rows=el('rows'),session=epoch,source=original,seq=seq56
  if(draft||!source||busy)return alert('请先保存当前工程')
  const a=JSON.parse(source)
  el('explain').textContent='仅保留新版删除操作的恢复入口 30 天。移除入口不会抹除独立历史快照或备份。'
  rows.textContent='读取中…'
  try{
   const list=await getDocsFromServer(query(collection(db,'recycleBin'),orderBy('at','desc')))
   if(session!==epoch||seq!==seq56)return
   rows.replaceChildren()
   const chosen=new Set(),bulk=document.createElement('button')
   function count(){bulk.disabled=!chosen.size;bulk.textContent='移除选中恢复入口（'+chosen.size+' 组）'}
   bulk.onclick=async()=>{
    if(!chosen.size||chosen.size>400)return alert('一次请选择 1 至 400 组')
    if(!owner()||session!==epoch||seq!==seq56||!confirm('永久移除 '+chosen.size+' 组恢复入口？不删除项目和独立历史版本。'))return
    bulk.disabled=true
    try{const batch=writeBatch(db);for(const ref of chosen)batch.delete(ref);await batch.commit();if(session===epoch&&seq===seq56)el('trash').click()}
    catch{count();alert('移除失败，请检查权限和网络')}
   }
   for(const d of list.docs){
    const data=d.data(),days=30-Math.floor((Date.now()-data.at.toMillis())/86400000)
    if(days<=0){await deleteDoc(d.ref);continue}
    const line=document.createElement('div')
    const check=document.createElement('input');check.type='checkbox';check.setAttribute('aria-label','选择本组')
    check.onchange=()=>{if(check.checked)chosen.add(d.ref);else chosen.delete(d.ref);count()}
    line.append(check)
    listRow(line,clock(data.at)+' · 剩余约 '+days+' 天')
    for(const [k,id] of JSON.parse(data.entries)){
     const b=document.createElement('button')
     b.textContent='查看并恢复'+({p:'项目及相机',m:'成员',c:'相机'})[k]+' · '+String(id).slice(-5)
     b.onclick=async()=>{
      try{
       const old=JSON.parse((await storage.read(data,false)).payload)
       const x=old[k].find(y=>y.id===id)
       if(!x||session!==epoch||seq!==seq56||draft||busy||original!==source||latest.version!==base||!(await getDocFromServer(d.ref)).exists())throw Error()
       if(session!==epoch||seq!==seq56||Date.now()-data.at.toMillis()>=2592000000||draft||busy||original!==source||latest.version!==base)throw Error()
       const payload=JSON.stringify(recover(a,old,k,x))
       if(!confirm('恢复「'+(x.name||x.num||id)+'」到草稿？核对后手动保存。'))return
       el('versions').close();loadRow({payload},false,true)
      }catch{alert('记录已恢复、过期、关联不完整或版本已变化，请重新检查')}
     }
     line.append(b)
    }
    const del=document.createElement('button');del.textContent='移除此组恢复入口'
    del.onclick=async()=>{if(confirm('永久移除这组回收站入口？独立历史版本仍保留。'))try{await deleteDoc(d.ref);chosen.delete(d.ref);count();line.remove()}catch{alert('未能移除')}}
    line.append(del);rows.append(line)
   }
   if(!rows.children.length)rows.textContent='回收站为空';else{count();rows.prepend(bulk)}
  }catch{rows.textContent='读取失败，请确认规则并重试'}
 }
 el('activity59').onclick=async()=>{
  const seq=++seq56,rows=el('rows')
  el('vmenu').hidden=true;el('sub56').hidden=false;el('vh').textContent='操作记录';el('explain').textContent='最近 30 次云端保存 · 当地时间'
  rows.textContent='读取中…'
  try{
   const [people,logs]=await Promise.all([getDocsFromServer(collection(db,'roles')),getDocsFromServer(query(collection(db,'auditLogs'),orderBy('at','desc'),limit(30)))])
   if(seq!==seq56||!owner())return
   const names=new Map(people.docs.map(d=>[d.id,d.data().name]))
   rows.textContent=logs.empty?'暂无记录':''
   let day=''
   logs.forEach(d=>{const r=d.data(),date=r.at.toDate().toLocaleDateString()
    if(day!==date){day=date;const h=document.createElement('h3');h.textContent=day;rows.append(h)}
    listRow(rows,'v'+r.version+' · '+clock(r.at)+' · '+(names.get(r.uid)||'原账号')+' · '+(r.details||'').split(',').map(k=>({projects:'项目',members:'成员',contacts:'档案',logistics:'物流',settings:'设置',pictures:'图片',cameras:'相机'}[k]||'工作区')).join('、')+' · '+r.changes+' 条')})
  }catch{rows.textContent='读取失败，请重试'}
 }
 let seq56=0
 function menu(){
  seq56++;el('vmenu').hidden=false;el('sub56').hidden=true;el('vh').textContent='历史与恢复';el('revision62').textContent='工作区 v'+base
 }
 el('historyBtn').onclick=()=>{menu();el('versions').showModal()}
 el('return56').onclick=menu
 const trash=el('trash').onclick
 el('trash').onclick=()=>{++seq56;el('vmenu').hidden=true;el('sub56').hidden=false;el('vh').textContent='回收站';trash()}
 el('cloud56').onclick=()=>history56(false)
 async function history56(bin){
  const session=epoch,rows=el('rows'),seq=++seq56
  el('vmenu').hidden=true;el('sub56').hidden=false;el('vh').textContent=bin?'回收站':'云端历史版本'
  el('explain').textContent='最近 5 个版本 · 恢复后先预览，保存后才会共享。'
  historyList=[];rows.textContent='读取中…'
  try{
   const snapshots=await Promise.all([0,1,2,3,4].map(i=>getDocFromServer(hist(i))))
   if(session!==epoch)return
   rows.textContent='暂无历史版本'
   const list=snapshots.filter(s=>s.exists()).map(s=>s.data()).sort((a,b)=>b.version-a.version)
   if(seq!==seq56)return
   historyList=list
   if(bin){if(draft||!original||busy){rows.textContent='请先保存当前工程';return}return trash()}
   el('vh').textContent='云端历史版本（'+list.length+'）'
   if(list.length)rows.replaceChildren()
   for(const r of list){
    const b=document.createElement('button')
    const card=document.createElement('div'),preview=document.createElement('section')
    b.textContent='对比 v'+r.version+' · '+label(r)
    const start=base
    const valid=()=>session===epoch&&seq===seq56&&owner()&&el('versions').open&&!busy&&!draft&&online&&start===base&&base===latest?.version
    b.onclick=async()=>{
     if(!valid())return alert('请先保存草稿并核对云端版本')
     b.disabled=true
     try{
      const full=await storage.read(r,false)
      if(!valid())return
      const now=JSON.parse(original),then=JSON.parse(full.payload)
      preview.innerHTML='<table><thead><tr><th>类型</th><th>当前</th><th>历史</th><th>变化</th></tr></thead><tbody></tbody></table>'
      for(const [key,title] of [['p','项目'],['m','成员'],['c','相机']]){
       const size=data=>data[key].filter(x=>!x.deleted).length
       const a=size(now),z=size(then),tr=preview.querySelector('tbody').insertRow()
       for(const v of [title,a,z,(z>a?'+':'')+(z-a)])tr.insertCell().textContent=v
      }
      const take=document.createElement('button');take.textContent='恢复 v'+r.version+' 到草稿'
      take.onclick=()=>{
       if(!valid())return alert('当前版本已变化，请重新对比')
       if(!confirm('数量相同的记录也可能有修改。载入历史版本作为草稿？手动保存后才会共享。'))return
       el('versions').close();loadRow(full,false,true)
      }
      preview.append(take);card.append(preview)
     }catch{alert('历史读取失败，请重试')}finally{b.disabled=false}
    }
    card.append(b);rows.append(card)
   }
  }catch{rows.textContent='读取失败，请检查网络和新版规则'}
 }
 window.addEventListener('online',()=>{if(ready&&online&&!busy){schedule();catchUp()}})
 el('push').onclick=()=>saveCloud(false)
 async function saveCloud(auto){
  clearTimeout(delay)
  if(auto&&manual)return
  if(auto&&base===0){manual=true;return show('首次建库，请点“保存到云端”确认')}
  if(!ready||!online||busy||!draft||latest.version!==base)return
  if(base===0&&!owner()){manual=true;return show('请超级管理员先初始化')}
  try{validate(JSON.parse(draft))}catch(e){manual=true;show('未保存：'+e.message);return}
  if(new Blob([draft]).size>32000000){manual=true;show('超出容量，请先导出');return alert('超过 32 MB，请先导出草稿，减少图片后再保存。')}
  if(!auto&&!confirm('将整个草稿保存到共享工作区并替换上一版，启用的管理员可见。确认保存？'))return
  const payload=draft,expected=base,session=epoch,uid=auth.currentUser.uid
  busy=true;show()
  try{
   const apply=await runTransaction(db,async tx=>{
    const s=await tx.get(shared)
    if(session!==epoch||!ready)throw Error()
    if((s.exists()?s.data().version:0)!==expected)throw Error('conflict')
    tx.set(feed,displayData(payload,expected+1))
    if(s.exists()){
     const prior=original&&JSON.parse(original),next=JSON.parse(payload)
     if(prior&&prior.id===next.id){
      const gone=removed(next,prior).filter(([k,x])=>k!=='c'||next.p.some(p=>p.id===x.pid))
      if(gone.length)tx.set(doc(collection(db,'recycleBin')),{manifest:s.data().manifest,entries:JSON.stringify(gone.map(([k,x])=>[k,x.id])),at:serverTimestamp(),version:expected})
     }
     tx.set(hist(expected),s.data())
    }
    return storage.commit(tx,shared,payload,expected+1,uid)
   })
   if(session!==epoch)return
   apply();original=payload;base=expected+1
   if(latest.version<base)latest={version:base,payload,uid}
   if(draft===payload){draft=null;manual=false;stash();port.postMessage('saved')}
   if(draft)stash();busy=false;show();schedule()
  }catch(e){if(session===epoch){busy=false;manual=manual||e.message!=='conflict';show(e.message==='conflict'?'版本冲突，请先导出再载入':'未保存：'+(e.code||'请重试'))}}
 }
 function diagnose(){el('viewer').hidden=true;el('workspaceShell').hidden=true;el('topbar').hidden=el('diagnostic').hidden=false}
 function resetWorkspace(){viewOff();el('logRows').replaceChildren();el('viewBody').replaceChildren();el('panel').close();el('team').replaceChildren();el('staffForm').reset();disconnect();diagnose();frame.src='about:blank';frame.dataset.loaded=''}
 function access(ok){ready=ok;el('enter').disabled=!ok;if(!ok)diagnose();else show()}

 el('enter').onclick=()=>{if(me?.active&&me.role==='viewer'){el('diagnostic').hidden=el('topbar').hidden=true;el('viewer').hidden=false;return}if(!ready||!auth.currentUser)return;if(!frame.dataset.loaded){connect();frame.src='/workspace.html?v=062';frame.dataset.loaded='yes'}el('topbar').hidden=el('diagnostic').hidden=true;el('workspaceShell').hidden=false}
 for(const id of ['historyBtn','exportBtn','teamBar']){
  const action=el(id),proxy=document.createElement('button')
  proxy.textContent=action.textContent;proxy.type='button'
  const syncAction=()=>{proxy.textContent=action.textContent;proxy.hidden=el('workspaceShell').hidden||action.hidden;proxy.disabled=action.disabled}
  const monitor=new MutationObserver(syncAction)
  for(const node of [action,el('workspaceShell')])monitor.observe(node,{childList:node===action,attributes:true,attributeFilter:['hidden','disabled']})
  proxy.onclick=()=>{el('account').close();action.click()}
  el('quick60').append(proxy);syncAction()
 }
 function logout(){if((draft||busy&&original)&&!confirm('退出会丢失未上传的草稿。确认退出？'))return;try{sessionStorage.removeItem(draftKey())}catch{};signOut(auth).catch(report)}
 el('homeExit62').onclick=logout
 const account=accounts(auth,db,logout)
 let registeringName=''
 el('submit').disabled=el('google').disabled=false
 let registering=false,waiting61=false
 function valid61(){
  const pw=el('pw').value,ok=!registering||(pw.length>=8&&/[A-Z]/.test(pw)&&/[a-z]/.test(pw))
  el('submit').disabled=waiting61||!ok
  el('hint61').hidden=!registering
  el('hint61').textContent=(ok?'✓ ':'')+'至少 8 位，包含英文大写和小写字母'
  return ok
 }
 el('pw').addEventListener('input',valid61)
 el('probe61').onclick=async()=>{
  const b=el('probe61');b.disabled=true;b.textContent='正在检查连接…'
  const result=await Promise.all([['网页','/__/firebase/init.json'],['认证','https://identitytoolkit.googleapis.com/'],['数据库','https://firestore.googleapis.com/']].map(async ([k,url])=>{
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000)
   try{await fetch(url,{signal:controller.signal,cache:'no-store',credentials:'omit',mode:'no-cors',referrerPolicy:'no-referrer'});return k+'有响应'}
   catch{return k+'未连接'}finally{clearTimeout(timer)}
  }))
  b.textContent=result.join(' · ')+'（仅测网络，点击重试）';b.disabled=false
 }
 function mode(value){
  registering=value
  el('nickBox').hidden=el('newName').disabled=!value
  el('forgot').hidden=value
  el('loginTitle').textContent=value?'注册账号':'账号登录'
  el('submit').textContent=value?'注册并登录':'登录'
  el('switchAuth').textContent=value?'已有账号？返回登录':'注册账号'
  el('repeatBox').hidden=el('repeat').disabled=!value
  el('pw').autocomplete=value?'new-password':'current-password'
  el('pw').value=el('repeat').value=el('msg').textContent='';valid61()
 }
 el('switchAuth').onclick=()=>mode(!registering)
 async function login(fn){
  if(waiting61)return;waiting61=true;el('probe61').hidden=true
  const buttons=['submit','google','switchAuth','remember61'].map(el)
  buttons.forEach(b=>b.disabled=true)
  el('msg').textContent=''
  try{await fn()}catch(e){
   registeringName=''
   if(e.code==='auth/network-request-failed'){el('msg').textContent='无法连接账号服务。请检查网络后重试。';el('probe61').hidden=false}
   else if(e.code==='auth/email-already-in-use'){
    mode(false);el('msg').textContent='该邮箱已注册，请直接登录，或使用原来的 Google 账号。';el('pw').focus()
   }else el('msg').textContent=({'auth/weak-password':'密码强度不足，请设置更长、更复杂的密码。','auth/invalid-credential':'邮箱或密码不正确，请重试。','auth/operation-not-allowed':'此登录方式未启用，请联系超级管理员。'})[e.code]||'操作未完成：'+(e.code||'请检查网络')
  }finally{buttons.forEach(b=>b.disabled=false);el('pw').value=el('repeat').value='';waiting61=false;valid61()}
 }
 el('login').onsubmit=e=>{
  e.preventDefault()
  if(waiting61||!valid61())return
  if(registering&&el('pw').value!==el('repeat').value){el('msg').textContent='两次输入的密码不一致';return}
  registeringName=registering?el('newName').value.trim():''
  if(registering&&!registeringName){el('msg').textContent='请填写昵称';return}
  login(()=>(registering?createUserWithEmailAndPassword:signInWithEmailAndPassword)(auth,el('email').value.trim(),el('pw').value))
 }
 el('copyUid').onclick=async()=>{try{await navigator.clipboard.writeText(auth.currentUser.uid);el('copyUid').textContent='已复制 UID'}catch{el('copyUid').textContent='请手动复制上方 UID'}}
 el('remember61').onchange=async()=>{
  if(waiting61)return
  waiting61=true
  const items=['google','submit','switchAuth','remember61'].map(el)
  items.forEach(item=>item.disabled=true)
  try{await setPersistence(auth,el('remember61').checked?browserLocalPersistence:browserSessionPersistence)}
  catch{el('remember61').checked=!el('remember61').checked;el('msg').textContent='无法更改登录保存方式，请检查浏览器存储权限。'}
  finally{items.forEach(item=>item.disabled=false);waiting61=false;valid61()}
 }
 el('google').onclick=()=>login(()=>signInWithPopup(auth,new GoogleAuthProvider()))

 onAuthStateChanged(auth,user=>{
  el('feed61').hidden=true;stop();account.begin(user);const registration=registeringName;registeringName='';me=null;storage=adapter(db);el('teamBar').hidden=el('manage').hidden=true;const session=++epoch
  resetWorkspace();access(false);el('msg').textContent=''
  el('login').hidden=!!user;el('work').hidden=!user
  mark('read','等待授权');mark('write','未测试');mark('live','未连接')
  mark('auth',user?'已登录':'未登录',!!user)
  el('who').textContent=user?'当前 UID：'+user.uid:''
  el('result').textContent='等待服务器响应'
  el('loginTitle').textContent=user?'我的账号':'账号登录'
  el('copyUid').hidden=el('enter').hidden=true
  if(!user){mode(false);el('remember61').checked=false;el('remember61').onchange();return}
  let pending=false
  const watch=onSnapshot(profile(user.uid),{includeMetadataChanges:true},s=>{
   if(session!==epoch||s.metadata.fromCache||s.metadata.hasPendingWrites)return
   const next=s.data()
   if(me&&(!next?.active||next.role!==me.role)){el('feed61').hidden=true;try{sessionStorage.removeItem(draftKey())}catch{};resetWorkspace();storage=adapter(db)}
   me=next;account.role(next,registration)
   el('teamBar').hidden=el('manage').hidden=!owner()||!me?.active

   el('result').textContent=''
   el('enter').hidden=!me?.active
   el('copyUid').hidden=true
   el('copyUid').textContent='复制 UID'
   el('loginTitle').textContent='我的账号'
   if(!me?.active){
    pending=!me;access(false);el('loginTitle').textContent=me?'账号已停用':'等待超级管理员授权'
    el('who').textContent=(user.email||'')
    el('result').textContent=me?'如需重新启用，请联系超级管理员。':'正在提交账号申请…'
    return
   }
   el('msg').textContent=''
   mark('read',roles[me.role],true);mark('live','已连接',true)
   el('who').textContent=me.name+' · '+roles[me.role];el('who').prepend(glyph(me.role))
   access(me.role!=='viewer')
   viewOff()
   el('enter').textContent=me.role==='viewer'?'进入只读工作区':'进入管理系统'
   if(me.role==='viewer'){
    el('enter').disabled=false
    el('viewStatus').textContent='正在同步…'
    viewOff=onSnapshot(feed,{includeMetadataChanges:true},d=>{
     if(session!==epoch||me!==next||d.metadata.fromCache)return
     const rec=d.data(),items=JSON.parse(rec?.data||'[]')
     board(el,items);el('viewStatus').textContent='已开放 '+items.length+' 个项目'
     el('result').textContent=el('viewStatus').textContent+(items.length?' · '+items.slice(0,3).map(x=>x.title).join('、'):'')
    },()=>{if(session===epoch&&me===next){board(el,[]);el('result').textContent=el('viewStatus').textContent='看板不可用，请联系负责人'}})

   }
   if(pending){pending=false;el('enter').click()}
  },e=>{if(session===epoch){account.clear();resetWorkspace();access(false);report(e)}})
  stop=()=>{watch();viewOff()}
 })
}
start().catch(e=>{mark('host','读取失败');report(e)})
