import {sendEmailVerification,sendPasswordResetEmail,reload} from 'firebase/auth'
import {collection,doc,onSnapshot,setDoc,runTransaction,serverTimestamp,getDocFromServer,query,where} from 'firebase/firestore'
const $=id=>document.getElementById(id)
const msg=(s)=>{$('msg').textContent=s;if(/连接|网络/.test(s))$('probe61').hidden=false}
const button=(host,text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;host.append(b)}
export function accounts(auth,db,logout){
 let section=0,excluded=new Set(),pending=null,refresh=()=>{}
 let prefs={},staff,user,photo='',online=[],stops=[],nonce=0
 const name=()=>prefs.nickname||staff?.name||user?.displayName||user?.email?.split('@')[0]||'用户'
 function paint(){
  const img=$('face'),url=prefs.photo||user?.photoURL||''
  img.hidden=!/^(data:image\/jpeg;base64,|https:\/\/(?:[a-z0-9-]+\.)*googleusercontent\.com\/)/i.test(url)
  $('initial').hidden=!img.hidden
  $('initial').textContent=Array.from(name())[0]
  img.onerror=()=>{img.hidden=true;$('initial').hidden=false}
  if(!img.hidden)img.src=url
  else img.removeAttribute('src')
  if(staff?.active&&$('who').lastChild?.nodeType===3)$('who').lastChild.textContent=name()+' · '+({admin:'管理员',owner:'超级管理员',viewer:'观察员'}[staff.role])
  $('avatar').title=name()+' · 账号设置'
 }
 $('avatar').onclick=()=>{
  $('nickname').value=name().slice(0,24);photo=prefs.photo||'';$('photoFile').value=''
  $('identity').textContent=user.email+' · '+({admin:'管理员',owner:'超级管理员',viewer:'观察员'}[staff?.role]||'待授权')
  $('accountNote').textContent='';$('account').showModal()
 }
 $('signout').onclick=logout
 $('resetPhoto').onclick=()=>{photo='';$('photoFile').value='';$('accountNote').textContent='保存后恢复默认头像'}
 $('photoFile').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  $('saveProfile').disabled=true
  try{
   if(f.size>8000000||!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error()
   const img=await createImageBitmap(f),canvas=document.createElement('canvas'),s=Math.min(img.width,img.height)
   canvas.width=canvas.height=128
   canvas.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,128,128)
   img.close();photo=canvas.toDataURL('image/jpeg',0.82)
   $('accountNote').textContent='已居中裁剪，保存后生效'
  }catch{$('accountNote').textContent='请选择 8 MB 以内的 JPG、PNG 或 WebP'}
  finally{$('saveProfile').disabled=false}
 }
 $('saveProfile').onclick=async()=>{
  const nickname=$('nickname').value.trim()
  if(!nickname)return $('accountNote').textContent='请填写昵称'
  try{await setDoc(doc(db,'profiles',user.uid),{nickname,photo});$('account').close()}catch{$('accountNote').textContent='保存失败，请检查网络和权限'}
 }
 $('forgot').onclick=async()=>{
  if(!$('email').reportValidity())return
  try{await sendPasswordResetEmail(auth,$('email').value.trim())}catch(e){if(e.code==='auth/network-request-failed')return msg('账号服务连接失败，请检查网络。')}
  msg('如果该邮箱支持密码登录，请查收重置邮件；未收到请检查地址、垃圾邮件或稍后重试。')
 }
 $('verify').onclick=async()=>{
  try{await sendEmailVerification(user);msg('验证邮件已发送，完成后点击「我已验证」。')}catch(e){msg(e.code==='auth/network-request-failed'?'无法连接验证服务，请检查网络后重试。':'未能发送，请稍后重试并检查垃圾邮件。')}
 }
 async function request(u,n){
  await runTransaction(db,async tx=>{
   const ref=doc(db,'accessRequests',u.uid),prev=(await tx.get(ref)).data()
   if(prev&&(prev.status!=='pending'||prev.verified===u.emailVerified))return
   if((await tx.get(doc(db,'roles',u.uid))).exists())return
   tx.set(ref,{name:n.slice(0,24),email:u.email,status:'pending',verified:u.emailVerified,at:serverTimestamp()})
  })
 }
 $('verified').onclick=async()=>{
  try{await reload(user);await user.getIdToken(true);if(!user.emailVerified)return msg('尚未完成验证，请检查收件箱。')
   await request(user,name());msg('邮箱已验证，请等待审批。')}catch(e){msg(e.code==='auth/network-request-failed'?'无法连接验证服务，请检查网络。':'验证刷新失败，请重新登录。')}
 }
 function clear(){
  excluded.clear();pending=null;refresh=()=>{};$('online61').close();$('list61').replaceChildren();$('presence').title='';$('presence').removeAttribute('aria-label');++nonce;stops.splice(0).forEach(f=>f());online=[];staff=null
  $('requests').replaceChildren();$('accessHelp').hidden=true;$('presence').textContent=''
  for(const k of ['manage','teamBar'])$(k).textContent='团队权限'
 }
 function renderRequests(snapshot){
  pending=snapshot
  const docs=snapshot.docs.filter(d=>!excluded.has(d.id)),snap={docs,size:docs.length}
  const root=$('requests');root.replaceChildren()
  for(const k of ['manage','teamBar'])$(k).textContent='团队权限'+(snap.size?' · '+snap.size+' 待审':'')
  for(const d of snap.docs){
   const r=d.data(),row=document.createElement('section')
   row.textContent=r.name+' · '+r.email+' · '+(r.verified?'邮箱已验证':'等待邮箱验证')
   root.append(row)
   const decide=async role=>{
    if(!confirm('请核对 '+r.email+' 的身份。确认'+({admin:'授予管理员权限（含所有成员联系方式）',viewer:'设为观察员（可查看全部脱敏项目）',reject:'拒绝申请'}[role])+'？'))return
    try{
     await runTransaction(db,async tx=>{
      const p=doc(db,'roles',d.id),v=(await tx.get(d.ref)).data()
      if(v?.status!=='pending'||v.email!==r.email||v.name!==r.name||(await tx.get(p)).exists())throw Error()
      if(role!=='reject'){
       if(!v.verified)throw Error()
       tx.set(p,{role,name:v.name,active:true,icon:role})
      }
      tx.update(d.ref,{status:role==='reject'?'rejected':'approved'})
     })
     $('manage').onclick()
    }catch{alert('审批未完成，请刷新并核对权限或重复账号')}
   }
   if(r.verified){button(row,'批准观察员',()=>decide('viewer'));button(row,'批准管理员',()=>decide('admin'))}
   button(row,'拒绝',()=>decide('reject'))
  }
 }
 let profileOff=()=>{}
 function begin(u){
  clear();section=0;profileOff();user=u;prefs={};$('account').close();$('avatar').hidden=!u
  if(!u)return
  paint()
  profileOff=onSnapshot(doc(db,'profiles',u.uid),s=>{if(user===u){prefs=s.data()||{};paint();refresh()}},()=>{})
 }
 async function role(p,registration){
  clear();staff=p;paint()
  const u=user,id=nonce
  if(!p){
   try{
    const ref=doc(db,'profiles',u.uid)
    if(registration&&!((await getDocFromServer(ref)).exists())){
     await setDoc(ref,{nickname:registration,photo:''})
     if(!u.emailVerified)await sendEmailVerification(u).catch(()=>msg('请点击重新发送验证邮件'))
    }
    const n=(await getDocFromServer(ref)).data()?.nickname||name()
    if(id!==nonce)return
    await request(u,n)
    if(id!==nonce)return
    stops.push(onSnapshot(doc(db,'accessRequests',u.uid),s=>{
     if(id!==nonce)return
     const r=s.data()
     $('accessHelp').hidden=r?.status!=='pending'||r.verified
     $('result').textContent=r?.status==='rejected'?'申请未通过，请联系负责人。':r?.verified?'已提交申请，审批通过后本页自动更新。':'请完成邮箱验证后等待超级管理员审批。'
    },()=>msg('申请读取失败，请重新登录')))
   }catch{if(id===nonce)msg('申请未提交，请重新登录或联系超级管理员。')}
  }else if(p.active&&p.role!=='viewer'){
   if(p.role==='owner')stops.push(onSnapshot(query(collection(db,'accessRequests'),where('status','==','pending')),s=>{if(id===nonce)renderRequests(s)},()=>{$('requests').textContent='加载申请失败'}))
   const draw=()=>{
    const active=online.filter(x=>x.at&&Date.now()-x.at.toMillis()<150000).sort((a,b)=>b.at.toMillis()-a.at.toMillis())
    const bar=$('presence'),list=$('list61');bar.replaceChildren();list.replaceChildren()
    $('count62').textContent=active.length+' 人'
    if(!active.length)list.textContent='暂无近期活跃的管理员'
    function portrait(person){
     const item=document.createElement('span'),initial=Array.from(person.name||'管')[0]
     item.title=person.name;item.textContent=initial
     if(/^(data:image\/jpeg;base64,|https:\/\/(?:[a-z0-9-]+\.)*googleusercontent\.com\/)/i.test(person.photo||'')){
      const img=document.createElement('img');img.alt=initial;img.referrerPolicy='no-referrer'
      img.onerror=()=>{item.textContent=initial};item.replaceChildren(img);img.src=person.photo
     }
     return item
    }
    for(const person of active){
     const row=document.createElement('div')
     row.className='member62';row.setAttribute('role','listitem')
     const face=portrait(person);face.className='face62';face.setAttribute('aria-hidden','true')
     const body=document.createElement('div'),title=document.createElement('strong'),meta=document.createElement('small'),time=document.createElement('time')
     title.textContent=(person.name||'管理员')+(person.id===u.uid?'（我）':'')
     const area=['项目管理','成员管理','相机与物流','漂流地图','Film Lab','费用分析','发布管理','冲扫分析','更新记录'][person.section]
     meta.textContent=[person.role==='owner'?'超级管理员':'管理员',area].filter(Boolean).join(' · ')
     const at=person.at.toDate()
     time.dateTime=at.toISOString();time.textContent=at.toLocaleTimeString('zh-CN',{hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'})
     body.append(title,meta);row.append(face,body,time);list.append(row)
     if(bar.children.length<4)bar.append(portrait(person))
    }
    if(active.length)bar.append(' '+active.length+' 人活跃')
    bar.setAttribute('aria-label','近期活跃：'+active.map(x=>x.name).join('、'))
    $('presence').title=active.map(x=>x.name).join('、')
   }
   const beat=()=>{if(id!==nonce)return;if(!document.hidden)setDoc(doc(db,'presence',u.uid),{name:name().slice(0,24),section,role:p.role,photo:(prefs.photo||u.photoURL||'').slice(0,47999),at:serverTimestamp()}).catch(()=>{});draw()}
   stops.push(onSnapshot(collection(db,'presence'),s=>{if(id===nonce){online=s.docs.map(d=>({...d.data(),id:d.id}));draw()}},()=>{}))
   refresh=beat;beat();const timer=setInterval(beat,60000);stops.push(()=>clearInterval(timer))
   $('presence').onclick=()=>{draw();$('online61').showModal()}
  }
 }
 return {begin,role,clear,section:i=>{section=i},exclude:ids=>{excluded=new Set(ids);if(pending)renderRequests(pending)},lookup:uid=>online.find(r=>r.id===uid)?.name}
}
