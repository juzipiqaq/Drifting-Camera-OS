// Run from repository root. Uses ADC, never reads an exported user's .drift file.
import {initializeApp} from 'firebase-admin/app'
import {getFirestore} from 'firebase-admin/firestore'
import {revision} from '../../src/schema.js'
import {join,split} from '../../src/records.js'
import assert from 'node:assert/strict'
const demo=process.env.FIRESTORE_EMULATOR_HOST
const projectId=demo?'demo-drifting-camera':'drifting-camera-os'
const mode=process.argv[2]||'--check'
assert(['--check','--apply'].includes(mode))
if(mode==='--apply')assert.equal(process.argv[3],projectId,'需要明确指定目标项目')
console.log('目标：',projectId,mode)
if(!demo&&mode==='--apply')assert.equal(process.argv[4],'--old-writes-blocked','须先停写并发布新规则')
const db=getFirestore(initializeApp({projectId}))
const docs=new Map(),final=new Map()
const read=async path=>{
 const d=await db.doc(path).get()
 return d.data()
}
const head=await read('heads054/shared'),summary=await read('summary054/counts')
assert(head?.manifest&&summary?.version===head.version,'旧库缺失或汇总版本不一致')
const people=await db.collection('staff054').get()
assert(people.docs.some(s=>s.data().role==='owner'&&s.data().active===true),'无可用超管')
assert(people.size<450,'账号数量超出原子切换范围')
for(const s of people.docs){
 const x=s.data()
 assert(['owner','admin','viewer'].includes(x.role)&&typeof x.active==='boolean','角色异常')
 final.set('roles/'+s.id,x)
}
const histories=await db.collection('history054').get()
for(const row of [head,...histories.docs.map(s=>s.data())]){
 const refs=JSON.parse(row.manifest)
 const rows=[]
 for(let i=0;i<refs.length;i+=12){
  rows.push(...await Promise.all(refs.slice(i,i+12).map(async ([kind,key,id])=>{
   const path=revision(kind,id).join('/')
   if(!docs.has(path)){
    const data=await read('records054/'+kind+'/items/'+id)
    assert(typeof data?.value==='string','缺少记录：'+path)
    docs.set(path,data)
   }
   return [kind,key,docs.get(path).value]
  })))
 }
 const a=join(rows)
 const canonical=rs=>rs.map(([t,k,v])=>[t,k,JSON.parse(v)]).sort((a,b)=>JSON.stringify(a.slice(0,2)).localeCompare(JSON.stringify(b.slice(0,2))))
 assert.deepEqual(canonical(split(a)),canonical(rows),'记录重组不一致')
 if(row===head){
  assert(a.p.length===summary.projects&&a.m.filter(m=>!m.deleted).length===summary.members&&a.c.length===summary.cameras,'统计不一致')
  console.log('当前版本',head.version,'项目',a.p.length,'成员',summary.members,'相机',a.c.length)
 }
}
for(const s of histories.docs)docs.set('snapshots/'+s.id,s.data())
for(const s of (await db.collection('audit054').get()).docs)docs.set('auditLogs/'+s.id,s.data())
final.set('workspaces/shared',head);final.set('summaries/counts',summary)
final.set('sharingPolicies/settings',{readers:[],config:'{"audiences":[]}'})
final.set('system/schema',{version:2,sourceVersion:head.version})
for(const col of ['roles','workspaces','system','sharingPolicies','viewerBoards','summaries']){
 assert((await db.collection(col).limit(1).get()).empty,'目标已有 '+col+'，停止以避免覆盖')
}
console.log('待核对/复制',docs.size,'条，历史',histories.size,'账号',people.size,'；旧观察员范围不自动继承。')
const pending=[]
for(const [path,data] of docs){
 const d=await db.doc(path).get()
 if(d.exists)assert.deepEqual(d.data(),data,'已有目标数据不一致：'+path)
 else pending.push([path,data])
}
if(mode==='--check')console.log('预检通过，没有写入。正式复制前须暂停编辑并发布新规则。')
else{
 for(let i=0;i<pending.length;i+=6){
  const b=db.batch()
  for(const [path,data] of pending.slice(i,i+6))b.create(db.doc(path),data)
  await b.commit()
 }
 for(const [path,data] of docs)assert.deepEqual((await db.doc(path).get()).data(),data,'复制核对失败：'+path)
 await db.runTransaction(async tx=>{
  const before=await tx.get(db.doc('heads054/shared'))
  assert.deepEqual(before.data(),head,'迁移时旧版仍在写入')
  const now=await tx.get(db.collection('staff054'))
  assert.deepEqual(now.docs.map(x=>[x.id,x.data()]),people.docs.map(x=>[x.id,x.data()]),'账号变动，停止')
  for(const [path,data] of final)tx.create(db.doc(path),data)
 })
 for(const [path,data] of final)assert.deepEqual((await db.doc(path).get()).data(),data,'切换后核对失败')
 console.log('复制与核对完成，旧数据未删除。请重新按人分配观察员项目。')
}
await db.terminate()
