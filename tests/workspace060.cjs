const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const script=fs.readFileSync('public/workspace.html','utf8').split('<script>')[1].split('</script>')[0]
for(const ro of [true,false]){
const el=()=>({classList:{add(){},toggle(){}},addEventListener(){},setAttribute(){},innerHTML:''})
const dom={main:el(),nav:el(),'#list':el()},events=[]
const ctx={console,document:{documentElement:el(),body:el(),querySelector:s=>s==='.map'||s==='#list'&&!dom.main.innerHTML.includes('id=list')?null:dom[s]??=el(),addEventListener(){}},location:{hash:ro?'#readonly':''},parent:{postMessage(){}},addEventListener:(t,fn)=>{if(t==='message')events.push(fn)},crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,URL,Intl,scrollTo(){},setTimeout,clearTimeout}
ctx.window=ctx;vm.createContext(ctx)
const run=x=>vm.runInContext(x,ctx)
run(script)
if(!ro){assert(dom.main.innerHTML.includes('新建项目'));continue}
assert.equal(events.length,1)
const send=projects=>events[0]({source:ctx.parent,data:{type:'view60',projects}})
send([{title:'观察',members:7,assigned:3,code:'WI',poster:'data:image/jpeg;base64,AAAA',cameras:[{code:'26WI001',model:'富士',route:['重庆','上海'],pub:'已发布',link:'https://example.org/',lab:'已归档',status:'拍摄中',note:'SECRET'}]}])
for(const code of ['go(0)','openProject(pid)','go(2)','go(3)','go(4)','go(6)','go(8)']){
 run(code)
 const s=dom.main.innerHTML+(dom.main.innerHTML.includes('id=list')?dom['#list'].innerHTML:'')
 console.log('OK: simulated workspace',code)
 if(code!=="go(8)")assert(!/SECRET|onclick="edit|新建项目|新建相机|成员图层|导出含姓名|增减项目/.test(s))
 if(code==='go(0)')assert(s.includes('class=projectCard')&&s.includes('class=poster'))
 if(code==='go(3)')assert(s.includes('id=scopePick')&&s.includes('id=area')&&s.includes('<svg')&&s.includes('26WI001'))
 if(['go(2)','go(4)','go(6)'].includes(code))assert(s.includes('<article')&&s.includes('26WI001'))
}
}
