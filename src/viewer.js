import {points} from './atlas.js'
export function preview(a,choices){
 const members=new Map(a.m.map(m=>[m.id,m]))
 return a.p.flatMap(p=>{
  const opt=choices.find(o=>o.id===p.id)
  if(!opt||opt.enabled===false)return []
  const title=(opt.auto?p.name:opt.title)?.trim()
  if(!title)return []
  const cameras=a.c.filter(c=>c.pid===p.id).map((c,i)=>{
   const cities=c.ids.map(id=>{
    const m=members.get(id),slot=c.addressSlots?.[id]
    return m?.deleted?'':(!slot||+slot===(m?.currentSlot||1)?m:m?.otherAddress)?.city
   })
   if(!cities[0]&&c.manualCity)cities[0]=c.manualCity
   const stops=[c.origin||(c.type==='外派'?'重庆':''),...cities,c.lab,'重庆']
   let n=0
   while(n<stops.length-1&&c.legs?.[n]?.state==='已签收')n++
   const state=c.legs?.[n]?.state
   const known=x=>typeof x==='string'&&Object.hasOwn(points,x)
   const visible=opt.route?stops.filter(known):[]
   return {number:i+1,
    step:opt.route?stops.slice(0,n+1).filter(known).length-1:-1,
    code:opt.details?String(c.num||'').slice(0,32):'',model:opt.details?String(c.model||'').slice(0,60):'',
    link:opt.links&&c.pub==='已发布'?post(c.post):'',
    frames:/^\d{1,4}$/.test(String(c.frames))?Number(c.frames):null,
    valid:/^\d{1,4}$/.test(String(c.valid))?Number(c.valid):null,
    posted:c.pub==='已发布'&&/^\d{4}-\d{2}-\d{2}$/.test(c.posted)?c.posted:'',
    route:visible,
    status:n===stops.length-1?'已回总部':state==='异常'?'物流异常':state==='运输中'?'运输中':n>cities.length?'冲扫店':n?'拍摄中':cities.length?'待发货':'待分配',
    lab:['冲扫中','已返图','已归档'].includes(c.digital)?c.digital:'待冲扫',
    pub:['整理中','待发布','已发布'].includes(c.pub)?c.pub:'未发布'}
  })
  const ids=new Set(a.c.filter(c=>c.pid===p.id).flatMap(c=>c.ids))
  const count=fn=>a.m.filter(m=>!m.deleted&&fn(m)).length
  const date=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)?d:''
  return [{key:opt.key||'',title:title.slice(0,100),completed:p.completed===true,poster:opt.poster&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.poster||'')?p.poster:'',cameras,code:Object.hasOwn(types,p.code)?p.code:'',
   start:date(p.start),end:date(p.end),members:count(m=>m.projects?.includes(p.id)),assigned:count(m=>ids.has(m.id))}]
 })
}
const types={SP:['春季','#137750','#def5e8'],SU:['夏季','#905b00','#fff1c7'],AU:['秋季','#a4401b','#ffe6d9'],WI:['冬季','#2868b6','#e0efff'],EX:['快闪 / 外派','#a22f69','#fde3ef'],TEST:['测试','#7343bb','#eee5ff']}
function post(url){
 try{const u=new URL(url);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href}catch{}
 return ''
}
export function board(el,projects){
 const host=el('viewBody')
 let frame=host.querySelector('iframe')
 if(!frame){
  frame=document.createElement('iframe')
  frame.title='漂流相机 · 只读工作区'
  frame.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox')
  frame.referrerPolicy='no-referrer'
  frame.onload=()=>{frame.ready60=true;frame.send60?.()}
  frame.src='/workspace.html?v=060#readonly'
  host.replaceChildren(frame)
 }
 frame.send60=()=>frame.contentWindow?.postMessage({type:'view60',projects,dark:document.documentElement.classList.contains('night')},'*')
 if(frame.ready60)frame.send60()
}
