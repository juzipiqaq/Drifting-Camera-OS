import {remove} from '../tools/database/remove.js'
import assert from 'node:assert/strict'
const records=new Map([['roles/owner1',{role:'owner',active:true}],['roles/admin1',{role:'admin',active:true}],['roles/owner2',{role:'owner',active:true}],['projects/admin1',{name:'keep'}]])
const db={doc:x=>x,runTransaction:f=>f({get:k=>({data:()=>records.get(k)}),set:(k,v)=>records.set(k,v),update:(k,v)=>records.set(k,{...records.get(k),...v}),delete:k=>records.delete(k)})}
let calls=0
const del=(by,uid,error)=>remove(db,{async deleteUser(id){calls++;assert.equal(records.get('roles/'+id).active,false);if(error)throw {code:error}}},by,uid,1,c=>{throw Error(c)})
for(const pair of [['owner1','owner1'],['owner1','owner2'],['admin1','owner2'],['owner1','absent'],['viewer','admin1']])await assert.rejects(del(...pair))
assert.equal(calls,0)
await assert.rejects(del('owner1','admin1','auth/internal-error'))
assert(records.get('roles/admin1').deleting)
await del('owner1','admin1','auth/user-not-found')
assert(!records.has('roles/admin1')&&records.has('projects/admin1'))
records.set('roles/viewer1',{role:'viewer',active:true})
await del('owner1','viewer1')
assert.equal(records.get('accountRemovals/viewer1').state,'deleted')
console.log('OK: simulated owner checks, retry, missing Auth account and project retention')
