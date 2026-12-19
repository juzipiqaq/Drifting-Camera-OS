if(parent!==window){
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.data!=='connect052'||!e.ports[0]||cloudPort)return
  cloudPort=e.ports[0]
  cloudPort.onmessage=({data})=>{
   if(!confirm('用云端版本替换当前草稿和未提交的表单？需要保留时请先取消并导出。'))return cloudPort.postMessage('cancel')
   const old=db
   try{
    db=data?JSON.parse(data):fresh()
    D.close();pid=null;scope='*';groupFilter='all';go(0)
    storage.setItem(key,JSON.stringify(db))
    cloudPort.postMessage('loaded')
   }catch{db=old;render();cloudPort.postMessage('failed')}
  }
  cloudPort.postMessage('ready')
 })
 parent.postMessage('ready052','*')
}
