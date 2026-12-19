import {preview} from '../src/viewer056.js'
import assert from 'node:assert/strict'
const secret='PRIVATE',a={p:[{id:'p',name:secret}],m:[{id:'m',city:'北京',name:secret,phone:secret}],c:[{pid:'p',num:secret,ids:['m'],origin:'重庆',lab:secret,link:secret,post:secret,note:secret,legs:[{state:'运输中',order:secret}],digital:'已返图',pub:'整理中'}]}
assert.deepEqual(preview(a,[]),[])
const choices=[{id:'p',title:'春季'}]
assert.deepEqual(preview(a,choices)[0].cameras[0].route,[])
choices[0].route=true
const result=preview(a,choices)
assert(!JSON.stringify(result).includes(secret))
assert.equal(result[0].cameras[0].status,'运输中')
assert(result[0].cameras[0].route.includes('北京'))
console.log('OK: viewer opt-in, route, status and private field exclusion')
