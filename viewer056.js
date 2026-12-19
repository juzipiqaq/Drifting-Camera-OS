import {points,land} from './atlas056.js'
export function preview(a,choices){
 const members=new Map(a.m.map(m=>[m.id,m]))
 return a.p.flatMap(p=>{
  const opt=choices.find(o=>o.id===p.id)
  if(!opt||!opt.title?.trim())return []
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
   return {number:i+1,route:opt.route?stops.filter(x=>typeof x==='string'&&Object.hasOwn(points,x)):[],
    status:n===stops.length-1?'已回总部':state==='异常'?'物流异常':state==='运输中'?'运输中':n>cities.length?'冲扫店':n?'拍摄中':cities.length?'待发货':'待分配',
    lab:['冲扫中','已返图','已归档'].includes(c.digital)?c.digital:'待冲扫',
    pub:['整理中','待发布','已发布'].includes(c.pub)?c.pub:'未发布'}
  })
  return [{title:opt.title.trim().slice(0,48),cameras}]
 })
}
export function board(el,projects){
 const tabs=['项目管理','相机与物流','漂流地图','Film Lab 冲扫','发布管理']
 const target=el('viewBody')
 let index=Number(target.dataset.tab)||0
 function node(parent,tag,text){
  const x=document.createElement(tag);x.textContent=text;parent.append(x);return x
 }
 function paint(){
  target.dataset.tab=index;target.replaceChildren()
  const nav=node(target,'nav','')
  tabs.forEach((t,i)=>{const b=node(nav,'button',t);b.className=i===index?'primary':'';b.onclick=()=>{index=i;paint()}})
  if(!projects.length)node(target,'p','暂未开放项目，请联系超级管理员。')
  for(const p of projects){
   const card=node(target,'section','')
   node(card,'h2',p.title)
   const cs=p.cameras
   if(!index||!cs.length){node(card,'p',cs.length+' 台相机 · '+cs.filter(c=>c.pub==='已发布').length+' 台已发布');continue}
   if(index===2){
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
    node(row,'b','相机 '+String(c.number).padStart(2,'0'))
    node(row,'span',[null,c.status,c.route.join(' → ')||'未开放',c.lab,c.pub][index])
   }
  }
 }
 paint()
}
