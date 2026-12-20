export const buckets={settings:'workspaceSettings',projects:'projects',members:'members',contacts:'memberContacts',cameras:'cameras',logistics:'shipments',pictures:'media'}
export function revision(type,id){
 if(!Object.hasOwn(buckets,type)||!/^[-a-zA-Z0-9_]+$/.test(id))throw Error('无效记录')
 return [buckets[type],id]
}
export function clock(at){
 if(!at?.toDate)return '正在确认时间…'
 const parts=new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',timeZoneName:'shortOffset'}).formatToParts(at.toDate())
 const fields=Object.fromEntries(parts.map(p=>[p.type,p.value]))
 return fields.month+'/'+fields.day+' '+fields.hour+':'+fields.minute+':'+fields.second+' '+fields.timeZoneName.replace('GMT','UTC')
}
