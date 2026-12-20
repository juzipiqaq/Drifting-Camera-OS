let onlyStar=false
function projectSize(id){return db.m.filter(m=>!m.deleted&&(m.projects.includes(id))).length}
function starButton(m){
 return '<button type=button class="starBtn" title="切换星标" aria-pressed="'+!!m.starred+'" onclick="event.stopPropagation();toggleStar('+db.m.indexOf(m)+')">'+(m.starred?'★':'☆')+'</button>'
}
function toggleStar(i){db.m[i].starred=!db.m[i].starred;save()}
function noteBlock(x){return x.note?.trim()?'<div class=cardNote>'+esc(x.note)+'</div>':''}
function urgentTitle(c){return c.urgent?'<span class=urgentTitle>加急</span> ':''}
const columns='姓|名|手机号|邮箱|微信昵称|微信号|申请年份|毕业年份|年级|加入时间|主动报名|成员类别|成员状态|参与年份|国家|地区|城市|邮编|地址一|地址二|活动项目|星标|备注'.split('|')
const cols58=[...columns.slice(0,18),'地址一行1','地址一行2',...columns.slice(20),'现用地址','地址二电话','地址二国家','地址二地区','地址二城市','地址二邮编','地址二行1','地址二行2']
const importSkill=@@skill
function downloadSkill(){download('漂流相机_成员导入Skill.txt','\uFEFF'+importSkill,'text/plain;charset=utf-8')}
function isTemplate(){return /^\s*\{/.test($('#paste').value)||$('#paste').value.includes('|')}
function readRecord(line){
 if(line.trim().startsWith('{'))throw Error('请使用新版竖线模板')
 if(line.includes('\n'))throw Error('单人导入只能粘贴一行')
 const values=line.trim().split('|')
 if(values.length!==columns.length&&values.length!==cols58.length)throw Error('需要 31 或旧版 23'+' 列，当前 '+values.length+' 列；空栏保留分隔符')
 const record={}
 columns.forEach((k,i)=>{
  const value=values[i].trim()
  if(value)record[k]=['参与年份','活动项目'].includes(k)?value.split(/[,，、]/).map(x=>x.trim()).filter(Boolean):value
 })
 if(values.length===31)record.dual=values.slice(23).map(x=>x.trim())
 return record
}
function locationName(m){
 const p=m.province||cities[m.city]?.[2]||'',c=m.country||(p?countryOf(p):'')
 if(!c||c==='中国')return m.city||p||c||'—'
 const sub=c==='美国'?p:c==='日本'?(m.city||p.replace('日本 · ','')):c==='新加坡'?(m.city||'').replace(/^新加坡·?/,''):''
 return sub?c+'-'+sub:c
}
function participated(m){return !!(m.everJoined||m.projects?.length||hist(m).length)}
function sizeRoster(){
 const groups=[...document.querySelectorAll('.statusGroup .grid')]
 if(!groups.length)return
 let desired=220;const ctx=document.createElement('canvas').getContext('2d')
 for(const n of document.querySelectorAll('.memberName>*')){n.title=n.textContent;const st=getComputedStyle(n);ctx.font=st.fontWeight+' '+st.fontSize+' '+st.fontFamily;desired=Math.max(desired,Math.min(550,ctx.measureText(n.textContent).width+140))}
 const w=groups[0].clientWidth
 const cols=Math.min(4,Math.max(1,Math.floor((w+10)/(desired+10))))
 groups.forEach(g=>g.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))')
}
window.addEventListener('resize',sizeRoster)
