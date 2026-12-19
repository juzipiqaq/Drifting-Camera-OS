import {split,join,plan} from './records.js'
import {doc,getDocFromServer,serverTimestamp,collection} from 'firebase/firestore'
export function adapter(db){
 let cache=new Map()
 const record=(type,id)=>doc(db,'records054',type,'items',id)
 async function read(row,current){
  if(!row?.manifest)return row
  const refs=JSON.parse(row.manifest),next=new Map(),rows=[]
  for(let i=0;i<refs.length;i+=24){
   rows.push(...await Promise.all(refs.slice(i,i+24).map(async([t,k,id])=>{
    const name=t+':'+k,old=cache.get(name)
    const value=old?.id===id?old.value:(await getDocFromServer(record(t,id))).data()?.value
    if(!value)throw Error('数据不完整')
    next.set(name,{value,id});return [t,k,value]
   })))
  }
  const payload=JSON.stringify(join(rows))
  if(current)cache=next
  return {...row,payload}
 }
 function commit(tx,shared,payload,version,uid){
  const a=JSON.parse(payload),{writes,manifest}=plan(a,cache)
  for(const {type,id,value} of writes)tx.set(record(type,id),{value})
  const log=doc(collection(db,'audit054')),at=serverTimestamp()
  const counts={projects:a.p.length,members:a.m.filter(m=>!m.deleted).length,cameras:a.c.length}
  tx.set(log,{uid,at,version,changes:writes.length})
  tx.set(doc(db,'summary054','counts'),{...counts,version})
  tx.set(shared,{version,uid,at,manifest,log:log.id})
  return ()=>{for(const r of writes)cache.set(r.type+':'+r.key,r)}
 }
 function accept(row){
  if(!row.manifest){cache.clear();return}
  const refs=new Map(JSON.parse(row.manifest).map(([t,k,id])=>[t+':'+k,id]))
  cache=new Map(split(JSON.parse(row.payload)).map(([t,k,value])=>[t+':'+k,{value,id:refs.get(t+':'+k)}]))
 }
 return {read,commit,accept}
}
