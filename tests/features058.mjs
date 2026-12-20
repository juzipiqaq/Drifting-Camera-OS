import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync as read} from 'node:fs'
import {clock,revision} from '../src/schema.js'
import {preview} from '../src/viewer056.js'
const at={toDate:()=>new Date('2026-12-20T06:59:31Z')}
process.env.TZ='America/Los_Angeles'
assert.match(clock(at),/22:59:31/)
process.env.TZ='Asia/Shanghai'
assert.match(clock(at),/14:59:31/)
assert.deepEqual(revision('contacts','abc'),['memberContacts','abc'])
assert.throws(()=>revision('bad','secret'))
const project={id:'p',name:'A'},camera={pid:'p',ids:['m'],num:'N',model:'MODEL',post:'https://example.org/',pub:'已发布',address:'PRIVATE',link:'PRIVATE'}
const x={p:[project],c:[camera],m:[{id:'m',name:'PRIVATE',phone:'PRIVATE',otherAddress:{address:'PRIVATE'}}]}
const c={id:'p',auto:true}
assert(!JSON.stringify(preview(x,[c])).includes('PRIVATE'))
assert.equal(preview(x,[c])[0].cameras[0].link,'')
c.links=true
assert.equal(preview(x,[c])[0].cameras[0].link,camera.post)
camera.post='javascript:void(0)'
assert.equal(preview(x,[c])[0].cameras[0].link,'')
const src=n=>read('workspace/src/js/'+n+'.js','utf8')
const skill=read('workspace/docs/Drift-Import.txt','utf8')
const ctx={window:{addEventListener(){}},Uint8Array,TextEncoder,TextDecoder,uid:()=>1,cities:{},stateName:()=>'',simple:()=>false,countryList:[],phoneInfo:phone=>({phone}),dialRegion:()=>'',memberYears:()=>[],hist:()=>[],statusOf:()=>'',esc:String}
vm.createContext(ctx)
for(const n of ['00-fflate','18-reminders','19-address','15-entry','16-export'])vm.runInContext(src(n).replace('@@skill',JSON.stringify(skill)),ctx)
const legacy=Array(23).fill('');legacy[1]='A';legacy[18]='First';legacy[19]='Unit 01'
assert.equal(ctx.parseRow(legacy.join('|')).address2,'Unit 01')
const fields=[...legacy,'2','+123','','','','00009','Second','Unit 02']
const m=ctx.parseRow(fields.join('|'))
assert.equal(m.address,'Second');assert.equal(m.otherAddress.address,'First')
assert.equal(ctx.readRecord(skill.split('\n')[5]).dual.length,8)
const rows=ctx.rosterTable58([m]),lookup=k=>rows[1][rows[0].indexOf(k)]
assert.equal(lookup('地址一行2'),'Unit 01');assert.equal(lookup('地址二行1'),'Second');assert.equal(lookup('地址二邮编'),'00009')
assert.equal(rows[0].length,rows[1].length)
const zip=ctx.fflate.unzipSync(ctx.workbook(rows))
assert.match(ctx.fflate.strFromU8(zip['xl/worksheets/sheet1.xml']),/00009/)
assert.throws(()=>ctx.parseRow(fields.slice(1).join('|')))
console.log('OK: clocks, new paths, viewer fields, links, 23/31 columns, both address slots and XLSX')
