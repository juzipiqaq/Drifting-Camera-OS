import {split} from './records.js'
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
export function validate(a){
 split(a)
 const ids=new Set(a.p.map(p=>p.id))
 if(a.m.some(m=>m.projects?.some(id=>!ids.has(id))))throw Error('成员关联的项目已删除')
 return a
}
export function merge(original,local,remote){
 const meta=({rev,p,m,c,images,...x})=>x
 if(!eq(meta(original),meta(local))||!eq(meta(original),meta(remote)))throw Error('工作区已替换，无法合并')
 const out={...remote,rev:Math.max(local.rev,remote.rev)+1}
 function rows(k){
  const map=a=>new Map(k==='images'?Object.entries(a.images||{}):a[k].map(x=>[x.id,x]))
  const [b,l,r]=[original,local,remote].map(map),merged=new Map(r)
  for(const id of new Set([...b.keys(),...l.keys()])){
   const v=l.get(id),prev=b.get(id),other=r.get(id)
   if(eq(v,prev)||eq(v,other))continue
   if(!eq(prev,other))throw Error('双方修改了同一条'+({p:'项目',m:'成员',c:'相机',images:'图片'})[k]+'记录')
   if(v===undefined)merged.delete(id);else merged.set(id,v)
  }
  return k==='images'?Object.fromEntries(merged):[...merged.values()]
 }
 for(const k of ['p','m','c','images'])out[k]=rows(k)
 for(const c of out.c)for(const id of c.ids){
  if(out.m.find(m=>m.id===id)?.deleted&&!original.c.some(x=>x.id===c.id&&x.ids.includes(id)))throw Error('新分配的成员已删除')
 }
 return validate(out)
}
export function removed(a,old){
 if(a.id!==old.id)return []
 return ['p','m','c'].flatMap(k=>old[k].filter(x=>!x.deleted&&!a[k].some(y=>y.id===x.id&&!y.deleted)).map(x=>[k,x]))
}
export function recover(a,old,k,x){
 const out=structuredClone(a)
 if(!removed(a,old).some(([t,v])=>t===k&&v.id===x.id))throw Error('记录已存在或工程不同')
 out[k]=out[k].filter(y=>y.id!==x.id);out[k].push(structuredClone(x))
 if(k==='p'){
  for(const c of old.c.filter(c=>c.pid===x.id)){
   if(out.c.some(y=>y.id===c.id))throw Error('相机编号冲突')
   out.c.push(c)
  }
  for(const m of out.m)if(!m.deleted&&old.m.some(y=>y.id===m.id&&y.projects?.includes(x.id)))m.projects=[...new Set([...(m.projects||[]),x.id])]
 }
 if(k==='m')out.m.at(-1).projects=(x.projects||[]).filter(id=>out.p.some(p=>p.id===id))
 out.rev++
 return validate(out)
}
