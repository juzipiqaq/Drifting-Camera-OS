import {initializeTestEnvironment,assertFails} from '@firebase/rules-unit-testing'
import {doc,getDocFromServer,setDoc,runTransaction,setLogLevel,updateDoc,serverTimestamp} from 'firebase/firestore'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
setLogLevel('silent')
const projectId='demo-drifting-camera'
const port=Number(process.env.FIRESTORE_EMULATOR_HOST?.split(':').pop()||8181)
const env=await initializeTestEnvironment({projectId,firestore:{host:'127.0.0.1',port,rules:readFileSync('firestore.rules','utf8')}})
const write=(db,path,data)=>setDoc(doc(db,path),data)
const read=(db,path)=>getDocFromServer(doc(db,path))
const role=role=>({name:'Demo',icon:'icon',role,active:true})
try{
 await env.clearFirestore()
 await env.withSecurityRulesDisabled(async c=>{const db=c.firestore();await write(db,'roles/o',role('owner'))})
 const user=(uid,v=true)=>env.authenticatedContext(uid,{email:uid+'@example.org',email_verified:v}).firestore()
 const o=user('o'),v=user('v'),a=user('a'),guest=user('g',false),anon=env.unauthenticatedContext().firestore()
 const req=(id,verified)=>({name:'Test',email:id+'@example.org',verified,at:serverTimestamp(),status:'pending'})
 await assertFails(write(guest,'accessRequests/g',req('g',true)))
 await write(guest,'accessRequests/g',req('g',false))
 await assertFails(updateDoc(doc(o,'accessRequests/g'),{status:'approved'}))
 await write(v,'accessRequests/v',req('v',true))
 await assertFails(write(v,'roles/v',role('owner')))
 await write(v,'profiles/v',{nickname:'A',photo:''})
 await assertFails(write(v,'profiles/v',{nickname:'A',photo:'',role:'admin'}))
 await runTransaction(o,async tx=>{tx.set(doc(o,'roles/v'),role('viewer'));tx.update(doc(o,'accessRequests/v'),{status:'approved'})})
 await write(o,'roles/a',role('admin'))
 await assertFails(write(a,'roles/a',role('owner')))
 await write(a,'presence/a',{name:'Demo',at:serverTimestamp()})
 await write(a,'presence/a',{name:'Demo',at:serverTimestamp(),role:'admin',section:4,photo:''})
 await assertFails(write(a,'presence/a',{name:'Demo',at:serverTimestamp(),role:'owner',section:0,photo:''}))
 await assertFails(read(v,'presence/a'))
 const path='workspaces/shared',ref=doc(o,path)
 const head=async(db,n)=>{
  const log=String(n).padStart(20,'0'),at=serverTimestamp(),uid=n===1?'o':'a'
  await runTransaction(db,async tx=>{
   const r=doc(db,path),old=await tx.get(r)
   if(n===2)tx.set(doc(db,'snapshots/b'),old.data())
   tx.set(doc(db,'memberContacts/'+n),{value:'PRIVATE'})
   tx.set(doc(db,'auditLogs/'+log),{uid,version:n,changes:1,details:'contacts',at})
   tx.set(doc(db,'summaries/counts'),{version:n,projects:0,members:1,cameras:0})
   tx.set(r,{version:n,manifest:'[]',log,at,uid})
   if(n===2){
    tx.set(doc(db,'observerFeed/shared'),{version:n,data:'[]'})
    tx.set(doc(db,'recycleBin/demo'),{version:1,manifest:'[]',entries:'[]',at})
   }
  })
 }
 await head(o,1);await head(a,2)
 await read(o,'observerFeed/shared')
 await assertFails(read(a,'observerFeed/shared'))
 const off={active:false,removed:true}
 await assertFails(updateDoc(doc(a,'roles/v'),off))
 await assertFails(updateDoc(doc(o,'roles/o'),off))
 await assertFails(updateDoc(doc(o,'roles/v'),{...off,role:'owner'}))
 await assertFails(read(v,'viewerBoards/v'))
 await assertFails(write(o,'sharingPolicies/settings',{config:'{}',readers:['v']}))
 await assertFails(write(o,'accountRemovals/a',{locked:true}))
 for(const p of [path,'memberContacts/1','viewerBoards/other','sharingPolicies/settings','profiles/a','roles/o','records054/contacts/items/1','staff054/v','viewer056/dashboard','snapshots/b','accessRequests/g'])await assertFails(read(v,p))
 for(const db of [guest,anon])for(const p of [path,'viewerBoards/v','memberContacts/1'])await assertFails(read(db,p))
 await assertFails(write(v,'viewerBoards/v',{version:2,data:'[]'}))
 assert.equal((await read(v,'observerFeed/shared')).data().version,2)
 assert((await read(o,'recycleBin/demo')).exists())
 for(const x of [guest,anon,a,v])await assertFails(read(x,'recycleBin/demo'))
 for(const x of [guest,anon])await assertFails(read(x,'observerFeed/shared'))
 await assertFails(write(v,'observerFeed/shared',{version:2,data:'[]'}))
 await runTransaction(o,async tx=>{
  tx.update(doc(o,'roles/v'),off)
  tx.delete(doc(o,'presence/v'))
 })
 await assertFails(read(v,'observerFeed/shared'));await assertFails(read(v,'viewerBoards/v'))
 await env.withSecurityRulesDisabled(async c=>{await write(c.firestore(),"accountRemovals/v",{state:"deleted"})})
 await assertFails(write(v,"profiles/v",{nickname:"test",photo:""}))
 await assertFails(updateDoc(doc(o,"roles/v"),{active:true}))
 console.log('PASS: approvals, role isolation, live save, history, redaction boundaries, revocation')
}finally{await env.cleanup()}
