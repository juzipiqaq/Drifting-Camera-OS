// Each immutable revision is addressed by its collection and a random ID.
// The head preserves ordering and references; old heads remain recoverable.
export function split(a){
 if(a.schema!==1||![a.p,a.m,a.c].every(Array.isArray))throw Error('格式不支持')
 for(const list of [a.p,a.m,a.c]){
  if(list.some(x=>!x?.id)||new Set(list.map(x=>x.id)).size!==list.length)throw Error('缺失或重复 ID')
 }
 const projects=new Set(a.p.map(x=>x.id)),members=new Set(a.m.map(x=>x.id))
 if(a.c.some(x=>!projects.has(x.pid)||!Array.isArray(x.ids)||x.ids.some(id=>!members.has(id))))throw Error('相机关联缺失')
 const out=[],add=(type,key,value)=>out.push([type,JSON.stringify(key),JSON.stringify(value)])
 const {p,m,c,images,...rest}=a
 add('settings',0,rest)
 for(const x of p)add('projects',x.id,x)
 for(const x of m){
  const basic={},privateData={}
  for(const [k,v] of Object.entries(x))(['id','role','deleted','starred','joined','everJoined','status'].includes(k)?basic:privateData)[k]=v
  add('members',x.id,basic);add('contacts',x.id,privateData)
 }
 for(const x of c){
  const {legs,addressSlots,...camera}=x
  add('cameras',x.id,camera);add('logistics',x.id,{legs,addressSlots})
 }
 for(const [k,v] of Object.entries(images||{}))add('pictures',k,v)
 return out
}
export function join(rows){
 const list=t=>rows.filter(r=>r[0]===t).map(([,k,v])=>[JSON.parse(k),JSON.parse(v)])
 const merge=(a,b)=>{const parts=new Map(list(b));return list(a).map(([k,v])=>{if(!parts.has(k))throw Error('记录不完整');return {...v,...parts.get(k)}})}
 return {...list('settings')[0][1],p:list('projects').map(r=>r[1]),m:merge('members','contacts'),c:merge('cameras','logistics'),images:Object.fromEntries(list('pictures'))}
}
export function plan(a,known=new Map(),uuid=()=>crypto.randomUUID()){
 const writes=[],refs=split(a).map(([type,key,value])=>{
  const old=known.get(type+':'+key)
  if(old?.value===value)return [type,key,old.id]
  if(new TextEncoder().encode(value).length>900000)throw Error('单条记录超过 900 KB')
  const id=uuid();writes.push({type,key,id,value});return [type,key,id]
 })
 const manifest=JSON.stringify(refs)
 if(writes.length>490||new TextEncoder().encode(manifest).length>800000||new TextEncoder().encode(JSON.stringify(writes)).length>6900000)throw Error('单次变更过大，需分批迁移')
 return {writes,manifest}
}
