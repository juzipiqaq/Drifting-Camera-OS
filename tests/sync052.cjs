const vm=require('vm'),assert=require('assert'),src=require('fs').readFileSync('src/client.js','utf8')
let row,watch=[]
const snap=()=>({metadata:{},exists:()=>!!row,data:()=>row})
function session(){
 const controls={},el=k=>controls[k]??={},frame={contentWindow:{postMessage(){ }},dataset:{loaded:true}}
 const ctx={frame,window:{addEventListener(k,f){this[k]=f}},el,doc(){},db:{},auth:{currentUser:{uid:'tester'}},epoch:1,ready:true,confirm:()=>true,Blob,MessageChannel:class{port1={}},serverTimestamp:()=>1,onSnapshot(a,b,f){watch.push(f);f(snap())},runTransaction:(db,f)=>f({get:snap,set:(k,v)=>row=v})}
 vm.createContext(ctx)
 vm.runInContext(src.slice(src.indexOf(' const shared='),src.indexOf(' function diagnose'))+';connect()',ctx)
 ctx.window.message({origin:'null',source:frame.contentWindow,data:'ready052'})
 return {write:d=>vm.runInContext('port.onmessage({data:{draft:"'+d+'"}})',ctx),save:el('push').onclick,controls}
}
;(async()=>{const a=session(),b=session();a.write('A');b.write('B');await a.save();await b.save();assert.equal(row.payload,'A');assert.match(b.controls.syncState.textContent,/冲突/);watch.forEach(f=>f(snap()));assert(b.controls.push.disabled);assert.match(b.controls.syncState.textContent,/载入云端 v1/);console.log('OK')})()
