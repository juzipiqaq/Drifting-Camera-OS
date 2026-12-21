function projectType(){return ({EX:'外派',TEST:'测试'})[project().code]||'常规'}
function migrateSpecial(a){
 const groups=new Map()
 for(const c of a.c){
  let p=a.p.find(x=>x.id===c.pid),code=({外派:'EX',测试:'TEST'})[c.type]
  if(!code||p.code===code)continue
  let key=p.start.slice(0,4)+code
  if(!groups.has(key)){let q={id:uid(),name:key+' · '+c.type,theme:'独立'+c.type,start:p.start,end:'',code};groups.set(key,q);a.p.push(q)}
  c.pid=groups.get(key).id
  for(let id of c.ids){let m=a.m.find(x=>x.id===id);if(!m.deleted&&!m.projects.includes(c.pid))m.projects.push(c.pid)}
 }
}
function selectVisible(){let a=[...document.querySelectorAll('.pick')],v=!a.every(x=>x.checked);a.forEach(x=>x.checked=v)}
function deleteSelected(){removeMembers([...document.querySelectorAll('.pick:checked')].map(x=>db.m[x.value]))}
function removeMembers(ms){
 if(!ms.length)return alert('请勾选要删除的成员')
 if(!confirm('从全部项目移除 '+ms.length+' 位成员的档案？涉及 '+ms.reduce((n,m)=>n+hist(m).length,0)+' 次相机分配。保留匿名站位和原运单。仅退出当前项目请到「全部成员」取消勾选。'))return
 if(ms.some(m=>hist(m).length)&&!confirm('有关联相机，删除成员后相机、运单和匿名站位都会保留。确认继续？'))return
 db.m=db.m.flatMap(m=>!ms.includes(m)?[m]:hist(m).length?[{id:m.id,name:'已删除成员',deleted:true,projects:[],city:''}]:[])
 D.close();save()
}
function deleteProject(){
 let p=project()
 if(!confirm('删除「'+p.name+'」及旗下 '+cams().length+' 台相机、物流、冲扫、费用和发布记录？保留全局成员档案。成功同步后可在历史与恢复中找回（30 天）。'))return
 db.c=db.c.filter(c=>c.pid!==pid);db.p=db.p.filter(x=>x.id!==pid);db.m.forEach(m=>m.projects=m.projects.filter(x=>x!==pid));filter='';detail=false;pid=null;save()
}
function deleteCam(i){if(confirm('删除 '+db.c[i].num+' 和关联的物流、费用、冲扫及发布记录？成功同步后可在历史与恢复中找回（30 天）。')){db.c.splice(i,1);filter='';D.close();save()}}
function icon(i){
 let path=['M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 6 0 0 1 16 0v2Z','M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17','M3 3h18v18H3ZM7 3v18M17 3v18M7 12h10M3 8h4M3 16h4M17 8h4M17 16h4','M12 2v20M18 6c-2-3-12-3-12 2s12 3 12 8-10 5-12 2','M22 2 2 10l8 4 4 8ZM10 14 22 2','M12 2v10h10A10 10 0 1 1 12 2M16 2v6h6Q21 3 16 2','M3 5h18v15H3ZM7 10h10M7 15h6'][i]
 return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'
}
