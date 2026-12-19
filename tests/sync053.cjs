const vm=require('vm'),assert=require('assert'),src=require('fs').readFileSync('src/client.js','utf8')
let store={},watch=[]
const snapshot=k=>({metadata:{},exists:()=>!!store[k],data:()=>store[k]})
function session(){
 let timer,port
 const controls={},el=k=>controls[k]??={parentElement:{querySelector:()=>({})}},frame={contentWindow:{postMessage(){}},dataset:{loaded:true}}
 const ctx={frame,window:{addEventListener(k,f){this[k]=f}},el,doc:(_,c,k)=>k,db:{},auth:{currentUser:{uid:'tester'}},epoch:1,ready:true,confirm:()=>true,Blob,
 setTimeout:f=>timer=f,clearTimeout:()=>timer=null,
 MessageChannel:class{port1=port={postMessage(d){if(typeof d==='object')port.onmessage({data:'loaded'})}}},
 serverTimestamp:()=>({toDate:()=>new Date()}),onSnapshot(k,b,f){watch.push(()=>f(snapshot(k)));f(snapshot(k))},
 runTransaction:(db,f)=>f({get:snapshot,set:(k,v)=>store[k]=v})}
 vm.createContext(ctx)
 vm.runInContext(src.slice(src.indexOf(' const shared='),src.indexOf(' function diagnose'))+';connect()',ctx)
 ctx.window.message({origin:'null',source:frame.contentWindow,data:'ready053'})
 port.onmessage({data:'ready'})
 assert(!frame.inert)
 return {write:(draft,manualOnly=false)=>port.onmessage({data:{draft,manualOnly}}),save:el('push').onclick,controls,auto:()=>timer?.(),restore:()=>vm.runInContext('loadRow({payload:"A"},false,true)',ctx)}
}
;(async()=>{
 const a=session(),b=session()
 a.write('A');b.write('B');await a.auto();await b.save()
 assert.equal(store.shared.payload,'A');assert.match(b.controls.syncState.textContent,/冲突/)
 watch.forEach(f=>f());assert(b.controls.push.disabled)
 for(let n=2;n<=7;n++){a.write('v'+n);await a.auto()}
 assert.deepEqual(Object.keys(store).filter(k=>k!='shared').map(k=>store[k].version).sort(),[2,3,4,5,6])
 const c=session();c.restore();await c.auto();assert.equal(store.shared.version,7)
 await c.save();assert.equal(store.shared.payload,'A');assert.equal(store.shared.version,8)
 c.write('empty',true);await c.auto();assert.equal(store.shared.version,8)
 console.log('OK: load, auto-save, conflict, history rotation, restore, blank')
})()
