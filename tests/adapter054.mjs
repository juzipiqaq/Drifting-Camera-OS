import {adapter} from '../src/adapter.js'
import {initializeApp} from 'firebase/app'
import {getFirestore} from 'firebase/firestore'
import assert from 'node:assert/strict'
const db=getFirestore(initializeApp({projectId:'demo-drift'})),api=adapter(db)
let writes=[]
const tx={set:(ref,value)=>writes.push([ref.path,value])}
const a={schema:1,id:'test',p:[],m:[{id:'m',phone:'test'}],c:[],images:{}}
const save=v=>api.commit(tx,{path:'head'},JSON.stringify(a),v,'uid')()
save(1)
assert.equal(writes.length,6)
assert.deepEqual(JSON.parse((await api.read(writes.at(-1)[1],true)).payload),a)
writes=[];a.m[0].phone='test2';save(2)
assert.equal(writes.length,4);assert.match(writes[0][0],/memberContacts/)
assert(!JSON.stringify(writes.slice(1)).includes('test2'))
console.log('OK: offline write plan, cache and private record update')
