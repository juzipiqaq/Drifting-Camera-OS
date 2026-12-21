let changed056=false;
if(parent!==window&&!window.location?.hash?.includes("readonly")){
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.data!=='connect054'||!e.ports[0]||cloudPort)return
  cloudPort=e.ports[0]
  const blocked=()=>D.open||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select,[contenteditable]')||changed056
  cloudPort.onmessage=({data})=>{
   if(data==='idle?'){if(!blocked())cloudPort.postMessage('idle');return}
   if(typeof data?.theme==='boolean'){document.documentElement.classList.toggle('night',data.theme);return}
   if(data?.backupFile){
    if(D.open)return alert('请先关闭编辑窗口')
    restore({files:[data.backupFile]});return
   }
   if(data==='export')return backup()
   if(data==='blank')return clearAll()
   if(data==='saved'){manualOnly=false;changed056=false;return}
   if(data.live&&blocked())return cloudPort.postMessage('cancel')
   if(!data.live&&!data.initial&&!confirm('用选定版本替换当前草稿和未提交的表单？需要保留时请先取消并导出。'))return cloudPort.postMessage('cancel')
   const old=db
   try{
    db=data.payload?JSON.parse(data.payload):fresh()
    if(data.live){if(!project()){detail=false;pid=null}if(scope!=='*'&&scope!=='-'&&!db.p.some(p=>p.id===scope))scope='*';render()}else{D.close();pid=null;scope='*';groupFilter='all';go(0)}
    storage.setItem(key,JSON.stringify(db))
    changed056=manualOnly=!!data.restore;cloudPort.postMessage('loaded')
   }catch{db=old;render();cloudPort.postMessage('failed')}
  }
  cloudPort.postMessage('ready')
 })
 parent.postMessage('ready054','*')
}
