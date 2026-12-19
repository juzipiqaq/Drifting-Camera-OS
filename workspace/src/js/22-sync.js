if(parent!==window){
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.data!=='connect054'||!e.ports[0]||cloudPort)return
  cloudPort=e.ports[0]
  cloudPort.onmessage=({data})=>{
   if(typeof data?.theme==='boolean'){document.documentElement.classList.toggle('night',data.theme);return}
   if(data?.backupFile){
    if(D.open)return alert('请先关闭编辑窗口')
    restore({files:[data.backupFile]});return
   }
   if(data==='export')return backup()
   if(data==='blank')return clearAll()
   if(data==='saved'){manualOnly=false;return}
   if(data.live&&(pid!=null||page!==0||D.open||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select,[contenteditable]')||JSON.stringify(db)!==data.before))return cloudPort.postMessage('cancel')
   if(!data.live&&!data.initial&&!confirm('用选定版本替换当前草稿和未提交的表单？需要保留时请先取消并导出。'))return cloudPort.postMessage('cancel')
   const old=db
   try{
    db=data.payload?JSON.parse(data.payload):fresh()
    if(data.live){render()}else{D.close();pid=null;scope='*';groupFilter='all';go(0)}
    storage.setItem(key,JSON.stringify(db))
    manualOnly=!!data.restore;cloudPort.postMessage('loaded')
   }catch{db=old;render();cloudPort.postMessage('failed')}
  }
  cloudPort.postMessage('ready')
 })
 parent.postMessage('ready054','*')
}
