import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const source=readFileSync(new URL('../workspace/src/js/22-sync.js',import.meta.url),'utf8')
let receive
const output=[],port={postMessage:m=>output.push(m)}
const ctx={window:{addEventListener:(t,fn)=>{receive=fn}},parent:{postMessage(){}},cloudPort:null,D:{open:false},document:{querySelector:()=>null},db:{},page:3,pid:'p',project:()=>true,scope:'*',storage:{setItem(){}},key:'test',render(){},manualOnly:false}
vm.createContext(ctx);vm.runInContext(source,ctx)
receive({source:ctx.parent,data:'connect054',ports:[port]})
assert.equal(output.pop(),'ready')
const send=data=>port.onmessage({data})
for(let page=0;page<=8;page++){
 ctx.page=page;send('idle?');assert.equal(output.pop(),'idle')
 send({live:true,payload:JSON.stringify({page})});assert.equal(output.pop(),'loaded')
 assert.equal(ctx.db.page,page);assert.equal(ctx.page,page)
}
ctx.D.open=true;send({live:true,payload:'{}'});assert.equal(output.pop(),'cancel')
ctx.D.open=false;vm.runInContext('changed056=true',ctx);send('idle?');assert.equal(output.length,0)
send('saved');send('idle?');assert.equal(output.pop(),'idle')
console.log('OK: simulated live updates, dialog and draft guards')
