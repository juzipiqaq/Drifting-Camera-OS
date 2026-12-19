import {split,join,plan} from '../src/records.js'
import assert from 'node:assert/strict'
const x={schema:1,id:'a',rev:2,p:[{id:'p',note:'x'}],m:[{id:'m',phone:'test',otherAddress:{phone:'2'}}],c:[{pid:'p',id:'c',ids:['m'],legs:[{state:'a'}],addressSlots:{m:2}}],images:{a:'a'}}
assert.deepEqual(join(split(x)),x)
const cache=new Map(plan(x).writes.map(r=>[r.type+':'+r.key,r]))
assert(!cache.get('members:"m"').value.includes('phone'))
x.m[0].phone='new'
assert.deepEqual(plan(x,cache).writes.map(r=>r.type),['contacts'])
assert.throws(()=>split({...x,m:[]}))
assert.throws(()=>split({...x,m:[...x.m,...x.m]}))
console.log('OK: schema 1, links, split, contact-only write, invalid records')
