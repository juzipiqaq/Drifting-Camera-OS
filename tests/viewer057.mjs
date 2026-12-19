import {preview} from '../src/viewer056.js'
import assert from 'node:assert/strict'
const p={id:'p',code:'SP',name:'春季',start:'2027-01-01',theme:'PRIVATE'}
const a={p:[p,{id:'x',name:'PRIVATE'}],m:[{id:'a',name:'PRIVATE',projects:['p']}],c:[{pid:'p',ids:['a'],note:'PRIVATE'}]}
const cfg=[{id:'p',auto:true,enabled:true}]
const read=()=>preview(a,cfg)
assert.equal(read().length,1)
assert.equal(read()[0].assigned,1)
assert.equal(read()[0].members,1)
assert.equal(read()[0].title,p.name)
p.name='新名称'
assert.equal(read()[0].title,p.name)
assert(!JSON.stringify(read()).includes('PRIVATE'))
cfg[0]={id:'p',title:'旧别名'}
assert.equal(read()[0].title,'旧别名')
cfg[0].enabled=false
assert.deepEqual(read(),[])
console.log('OK: viewer selection, counts, rename, alias and exclusions')
