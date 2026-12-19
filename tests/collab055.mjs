import {merge,recover,removed} from '../src/collab.js'
import assert from 'node:assert/strict'
const b={schema:1,id:'x',rev:1,p:[{id:'p'}],m:[{id:'m',projects:['p']}],c:[{id:'c',pid:'p',ids:['m']}],images:{}}
const l=structuredClone(b),r=structuredClone(b)
l.p[0].name='local';r.m[0].name='remote'
const x=merge(b,l,r)
assert.equal(x.p[0].name,'local');assert.equal(x.m[0].name,'remote')
r.p[0].name='other';assert.throws(()=>merge(b,l,r))
const empty={...b,p:[],c:[],m:[{id:'m',projects:[]}]}
assert.throws(()=>merge(b,l,empty));assert.equal(removed(empty,b).length,2)
assert.deepEqual(recover(empty,b,'p',b.p[0]),{...b,rev:2})
assert.throws(()=>recover(empty,b,'c',b.c[0]))
assert.throws(()=>merge(b,l,{...b,id:'other'}))
console.log('OK: merge, conflict, deletion, recovery, links, workspace isolation')
