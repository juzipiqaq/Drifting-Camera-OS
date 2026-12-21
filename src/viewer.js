import {points,land} from './atlas.js'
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
   return {number:i+1,
    code:opt.details?String(c.num||'').slice(0,32):'',model:opt.details?String(c.model||'').slice(0,60):'',
    link:opt.links&&c.pub==='已发布'?post(c.post):'',
    frames:/^\d{1,4}$/.test(String(c.frames))?Number(c.frames):null,
    valid:/^\d{1,4}$/.test(String(c.valid))?Number(c.valid):null,
    posted:c.pub==='已发布'&&/^\d{4}-\d{2}-\d{2}$/.test(c.posted)?c.posted:'',
    route:opt.route?stops.filter(x=>typeof x==='string'&&Object.hasOwn(points,x)):[],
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
function icon(i){
 let path=['M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 6 0 0 1 16 0v2Z','M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17','M3 3h18v18H3ZM7 3v18M17 3v18M7 12h10M3 8h4M3 16h4M17 8h4M17 16h4','M12 2v20M18 6c-2-3-12-3-12 2s12 3 12 8-10 5-12 2','M22 2 2 10l8 4 4 8ZM10 14 22 2','M12 2v10h10A10 10 0 1 1 12 2M16 2v6h6Q21 3 16 2','M3 5h18v15H3ZM7 10h10M7 15h6'][i]
 return '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'
}
function post(url){
 try{const u=new URL(url);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href}catch{}
 return ''
}
export function board(el,projects){
 const tabs=['项目管理','相机与物流','漂流地图','Film Lab 冲扫','发布管理','更新记录']
 const target=el('viewBody')
 let index=Number(target.dataset.tab)||0
 function node(parent,tag,text){
  const x=document.createElement(tag);x.textContent=text;parent.append(x);return x
 }
 const list=[...projects].sort((a,b)=>(b.start||'').localeCompare(a.start||''))
 let selected=list.find(p=>p.key&&p.key===target.dataset.focus)
 function paint(){
  target.dataset.tab=index;target.replaceChildren()
  const nav=node(target,'nav','')
  const brand=node(nav,'strong','漂流相机')
  const logo=document.createElement('img');logo.src='/brand.png';logo.alt='';brand.prepend(logo)
  tabs.forEach((t,i)=>{const b=node(nav,'button',t);b.insertAdjacentHTML('afterbegin',icon([0,2,3,4,6,8][i]));b.className=i===index?'primary':'';b.onclick=()=>{if(i===5)return el('news').showModal();index=i;selected=null;paint()}})
  if(selected){
   const back=node(target,'button','‹  全部项目')
   back.onclick=()=>{selected=null;paint()}
  }else node(target,'h1',tabs[index])
  target.dataset.focus=selected?.key||''
  if(!projects.length)node(target,'p','暂未开放项目，请联系超级管理员。')
  for(const p of selected?[selected]:list){
   const cs=p.cameras
   if(!index){
    const tile=node(target,selected?'section':'button','')
    tile.className='vcard'
    const [label,fg,bg]=types[p.code]||['项目','#305176','#dfedff']
    const tag=node(tile,'span',label);tag.className='tag57';tag.style.color=fg;tag.style.background=bg
    node(tag,'span',p.code||'')
    const name=node(tile,'span','');name.className='vname'
    node(name,'b',(p.completed?'✓ ':'')+p.title)
    if(p.poster&&/^data:image\/jpeg;base64,/.test(p.poster)){
     const pic=node(tile,'img','');pic.src=p.poster;pic.alt='项目海报';pic.className='pic59'
     if(selected){tile.classList.add('glass59');tile.style.setProperty('--cover','url("'+p.poster+'")')}
    }
    node(name,'small',p.start?(p.start+(p.end?' 至 '+p.end:' 起')):'')
    const stats=node(tile,'span','');stats.className='vstats'
    for(const [k,v] of [['项目总人数',p.members],['已分配人数',p.assigned],['本项目相机数',cs.length],['已发布',cs.filter(c=>c.pub==='已发布').length]]){
     if(v==null)continue
     const stat=node(stats,'span','');node(stat,'small',k);node(stat,'b',v)
    }
    if(!selected){
     node(tile,'span','›').className='arrow57'
     tile.onclick=()=>{selected=p;paint();target.querySelector('button:not(nav button)')?.focus();window.scrollTo(0,0)}
     continue
    }
   }
   const card=node(target,'section','')
   node(card,'h2',selected?'相机与物流':p.title)
   if(!cs.length){node(card,'p','暂无相机');continue}
   if(index===2||(selected&&cs.some(c=>c.route.length>1))){
    const routes=cs.map(c=>c.route.filter(n=>Object.hasOwn(points,n))).filter(r=>r.length>1)
    if(!routes.length){node(card,'p','暂无已开放的城市路线');continue}
    const xy=routes.flat().map(n=>points[n]),xs=xy.map(a=>a[0]),ys=xy.map(a=>a[1])
    const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(130,Math.max(...xs)-x+80),h=Math.max(100,Math.max(...ys)-y+80)
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox',[x-40,y-40,w,h].join(' '));svg.style='width:100%;height:250px'
    function draw(t,attrs){const g=document.createElementNS(svg.namespaceURI,t);for(const [k,v] of Object.entries(attrs))g.setAttribute(k,v);svg.append(g)}
    draw('path',{d:land,fill:'currentColor',opacity:'.12'})
    routes.forEach((r,i)=>{const color=['#2982fd','#0bab91','#da8544'][i%3]
     draw('polyline',{points:r.map(n=>points[n].join(',')).join(' '),stroke:color,fill:'none','stroke-width':Math.max(w,h)/170})
     for(const n of r)draw('circle',{cx:points[n][0],cy:points[n][1],r:Math.max(w,h)/90,fill:color})
    });card.append(svg)
   }
   for(const c of cs){
    const row=node(card,'div','');row.className='rail'
    node(row,'b',c.code||'相机 '+String(c.number).padStart(2,'0'))
    if(c.model)node(row,'small',c.model)
    node(row,'span',[ [c.status,c.lab,c.pub,c.route.join(' → ')].filter(Boolean).join(' · '),c.status,c.route.join(' → ')||'未开放',c.lab,c.pub][index])
    if((index===3||selected)&&c.frames)node(row,'small','有效 '+(c.valid??'—')+' / '+c.frames+' 张')
    if((index===4||selected)&&c.posted)node(row,'small',c.posted)
    if((index===4||selected)&&post(c.link)){
     const a=node(row,'a','查看发布 ↗');a.href=post(c.link);a.target='_blank';a.rel='noopener noreferrer'
    }
   }
  }
 }
 paint()
}
