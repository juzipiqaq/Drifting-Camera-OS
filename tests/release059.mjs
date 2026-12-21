import {preview} from '../src/viewer.js'
import {recover,removed} from '../src/collab.js'
import {split,join} from '../src/records.js'
import assert from 'node:assert/strict'
const a={schema:1,id:'w',rev:1,p:[{name:'Winter',code:'WI',completed:true,id:'p',poster:'data:image/jpeg;base64,AAAA'}],m:[{name:'PRIVATE',phone:'PRIVATE',address:'PRIVATE',projects:['p'],id:'m'}],c:[{id:'c',pid:'p',ids:['m'],num:'101',link:'PRIVATE',note:'PRIVATE',digital:'已归档',model:'test',pub:'已发布',post:'https://example.org/film'}]}
const entry={id:'p',auto:true,poster:true,details:true,links:true}
const [v]=preview(a,[entry])
assert(v.completed&&v.poster===a.p[0].poster&&v.cameras[0].code==='101')
assert(!JSON.stringify(v).includes('PRIVATE'))
assert.deepEqual(preview(a,[{...entry,enabled:false}]),[])
assert.equal(join(split(a)).p[0].completed,true)
const next={...a,m:[{id:'m',deleted:true,projects:[]}]}
assert.equal(removed(next,a).length,1)
assert.deepEqual(recover(next,a,'m',a.m[0]).c,a.c)
console.log('OK: completed project, poster opt-in, redaction, member recovery and camera retention')
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const host={},legs=[{state:'已签收',got:'2026-12-02'},{state:'运输中',loc:'杭州'}]
const ctx={$:()=>host,D:{querySelectorAll:()=>legs.map(()=>({querySelector:()=>({firstChild:{textContent:'甲 → 乙'}})}))},readLegs:()=>legs,el:()=>({value:'26EXCQ001'}),esc:String}
vm.runInNewContext(readFileSync('workspace/src/js/23-ui.js','utf8').split('function paintFlow59()')[1].replace(/^/,'function paintFlow59()')+';paintFlow59()',ctx)
assert(host.innerHTML.includes('26EXCQ001')&&host.innerHTML.includes('1 / 2')&&host.innerHTML.includes('杭州'))
console.log('OK: camera number and live shipment timeline')
