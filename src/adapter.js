import {revision} from './schema.js'
import {split,join,plan} from './records.js'
import {doc,getDocFromServer,serverTimestamp,collection} from 'firebase/firestore'
export function adapter(db){
 let cache=new Map()
 const record=(type,id)=>doc(db,...revision(type,id))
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
  const log=doc(collection(db,'auditLogs')),at=serverTimestamp()
  const counts={projects:a.p.length,members:a.m.filter(m=>!m.deleted).length,cameras:a.c.length}
  const active=new Set(JSON.parse(manifest).map(([t,k])=>t+':'+k))
  const removed=[...cache.keys()].filter(k=>!active.has(k))
  const details=[...new Set([...writes.map(r=>r.type),...removed.map(k=>k.split(':')[0])])].join(',')
  tx.set(log,{uid,at,version,changes:writes.length+removed.length,details})

  tx.set(doc(db,'summaries','counts'),{...counts,version})
  tx.set(shared,{version,uid,at,manifest,log:log.id})
  return ()=>{for(const k of removed)cache.delete(k);for(const r of writes)cache.set(r.type+':'+r.key,r)}
 }
 function accept(row){
  if(!row.manifest){cache.clear();return}
  const refs=new Map(JSON.parse(row.manifest).map(([t,k,id])=>[t+':'+k,id]))
  cache=new Map(split(JSON.parse(row.payload)).map(([t,k,value])=>[t+':'+k,{value,id:refs.get(t+':'+k)}]))
 }
 return {read,commit,accept}
}
