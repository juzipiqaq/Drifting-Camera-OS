import {initializeApp} from 'firebase/app'
import {initializeAuth,browserSessionPersistence,browserPopupRedirectResolver,signInWithPopup,signInWithEmailAndPassword,GoogleAuthProvider,onAuthStateChanged,signOut} from 'firebase/auth'
import {getFirestore,doc,onSnapshot,setDoc,serverTimestamp} from 'firebase/firestore'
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
 function diagnose(){el('workspaceShell').hidden=true;el('topbar').hidden=el('diagnostic').hidden=false}
 function resetWorkspace(){diagnose();frame.src='about:blank';frame.dataset.loaded=''}
 function access(ok){ready=ok;el('enter').disabled=el('send').disabled=!ok;if(!ok)diagnose()}
 el('enter').onclick=()=>{if(!ready||!auth.currentUser)return;if(!frame.dataset.loaded){frame.src='/workspace.html';frame.dataset.loaded='yes'}el('topbar').hidden=el('diagnostic').hidden=true;el('workspaceShell').hidden=false}
 el('diagnose').onclick=diagnose
 function logout(){if(frame.dataset.loaded&&!confirm('退出将清空临时工作区。确认退出？'))return;signOut(auth).catch(report)}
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
