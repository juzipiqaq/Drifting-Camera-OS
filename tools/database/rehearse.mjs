import {initializeApp} from 'firebase-admin/app'
import {getFirestore,Timestamp} from 'firebase-admin/firestore'
import {plan} from '../../src/records.js'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const projectId='demo-drifting-camera'
assert(/^127\.0\.0\.1:\d+$/.test(process.env.FIRESTORE_EMULATOR_HOST||''),'仅可连接本机模拟器')
const db=getFirestore(initializeApp({projectId}))
await db.doc('staff054/demo').set({name:'Demo',role:'owner',active:true})
const a={schema:1,id:'abc',rev:1,p:[{id:'p'}],m:[{id:'m',currentSlot:2,otherAddress:{zip:'00220'}}],c:[{id:'c',pid:'p',ids:['m'],addressSlots:{m:1},legs:[]}],images:{}}
const {writes,manifest}=plan(a)
for(const x of writes)await db.doc('records054/'+x.type+'/items/'+x.id).set({value:x.value})
const h={version:2,manifest,uid:'demo',at:Timestamp.now(),log:'12345678901234567890'}
await db.doc('heads054/shared').set(h)
await db.doc('history054/b').set({...h,version:1})
await db.doc('summary054/counts').set({projects:1,members:1,cameras:1,version:2})
await db.doc('audit054/'+h.log).set({uid:'demo',changes:1,version:2,at:h.at})
const run=mode=>spawnSync(process.execPath,['tools/database/migrate.mjs',mode,projectId],{encoding:'utf8'})
for(const mode of ['--check','--apply']){
 const s=run(mode);console.log(s.stdout);assert.equal(s.status,0,s.stderr)
 if(mode==='--check')assert(!(await db.doc('workspaces/shared').get()).exists)
}
assert.notEqual(run('--apply').status,0)
assert.equal((await db.doc('snapshots/b').get()).data().version,1)
assert.equal((await db.doc('heads054/shared').get()).data().manifest,(await db.doc('workspaces/shared').get()).data().manifest)
console.log('PASS: read-only preflight, copy, history, duplicate guard')
await db.terminate()
