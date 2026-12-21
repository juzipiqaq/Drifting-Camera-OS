function sortedProjects(){return ordered(db.p,0)}
function openProject(id){scope=id;pid=id;detail=true;page=0;filter=search='';zoom=1;render();window.scrollTo(0,0)}
function heroStart(p){
 const img=poster(p)
 if(img)return '<div class="glassHero">'+img.replace('class=poster','class=backPoster aria-hidden=true')
 const tint=({SP:'#c8e9d7',SU:'#fae8bf',AU:'#f8dbce',WI:'#cde4fb',EX:'#f5d6e5',TEST:'#e1d9f4'})[p.code]||'#dee8f3'
 return '<div class="glassHero tinted" style="--tint:'+esc(tint)+'">'
}
function overview(){
 const types={SP:['春季','#137750','#def5e8'],SU:['夏季','#a36500','#fff1c7'],AU:['秋季','#b44b23','#ffe6d9'],WI:['冬季','#2868b6','#e0efff'],EX:['快闪 / 外派','#b33c77','#fde3ef'],TEST:['测试','#7343bb','#eee5ff']}
 if(!db.p.length)return '<section><h2>还没有项目</h2>点击「新建项目」，创建季度漂流、快闪外派或测试项目。</section>'
 const visible=sortedProjects().filter(p=>groupFilter==='all'||(groupFilter==='season'?seasons()[p.code]:p.code===groupFilter))
 return '<header><div class=row><select id=kindFilter onchange="groupFilter=this.value;render()">'+opts([['all','全部项目'],['season','季节项目'],['EX','外派'],['TEST','测试']],groupFilter)+'</select><small>'+visible.length+' 个项目</small></div>'+sortControl(0)+'</header>'+(visible.length?'':empty)+visible.map(p=>{
 const [label,fg,bg]=types[p.code]||['其他','#455464','#efefff'],a=db.c.filter(c=>c.pid===p.id),n=view60?p.assigned:assigned(p.id).length
 return '<button class=projectCard style="--fg:'+fg+';--bg:'+bg+'" onclick="openProject(db.p['+db.p.indexOf(p)+'].id)"><span class=season>'+(p.completed?'<i class="done59" aria-label="已完成">✓</i>':'')+''+label+'<small>'+esc(p.code)+'</small></span><span class=pname><b>'+esc(p.name)+'</b><span>'+esc(p.theme)+'</span><small>'+esc(p.start)+(p.end?' 至 '+esc(p.end):' 起')+'</small>'+projectNote(p)+'</span>'+poster(p)+'<span class=counts>'+[['项目总人数',view60?p.members:projectSize(p.id)],['已分配人数',n],['本项目相机数',a.length],['支出',view60?'—':money(a.reduce((s,c)=>s+cost(c),0))]].map(([t,v])=>'<span><small>'+t+'</small><b>'+v+'</b></span>').join('')+'</span><span class=arrow>›</span></button>'}).join('')
}
function camTab(n){['base','move','film','publish'].forEach((id,k)=>{$('#'+id).hidden=n!==k;D.querySelectorAll('.camTabs button')[k].classList.toggle('on',n===k)});D.scrollTop=0}
function journey(c){let r=progress(c);return '<div class=journey>'+route(c).map((city,k)=>'<span class="'+(k<r.i||r.status==='已回总部'?'past':k===r.i?'now':'')+'">'+esc(city||['商家',...c.ids.map((_,j)=>'第'+(j+1)+'站'),'冲扫店','总部'][k])+'</span>').join('')+'</div>'}
function scoped(){return page>=1 && page<=7}
function inScope(c){return c.pid===pid||(scoped()&&scope==='*')}
function assigned(id){return db.m.filter(m=>!m.deleted&&hist(m).some(c=>c.pid===id))}
function visibleMembers(){return scope==='*'?db.m.filter(m=>!m.deleted):scope==='-'?db.m.filter(m=>!m.deleted&&!hist(m).length):db.m.filter(m=>!m.deleted&&m.projects.includes(scope)&&(showRoster||hist(m).some(c=>c.pid===scope)))}
function scopeCams(){return ordered(db.c.filter(c=>scope==='*'||c.pid===scope),page)}
function scopeSelect(){return '<select id=scopePick aria-label="项目筛选" onchange="changeScope(this.value)">'+opts([['*','所有项目'],...(page===1?[['-','未分配']]:[]),...sortedProjects().map(p=>[p.id,p.name])],scope)+'</select>'}
function changeScope(v){showRoster=true;scope=v;if(projectBy(v))pid=v;filter=search='';zoom=1;render()}
function projectBy(v){return db.p.find(p=>p.id===v)}
function chooseProject(){
 if(scope!=='*'||db.p.length===1)return editC()
 D.innerHTML='<header><h2>选择相机所属项目</h2>'+btn('取消','D.close()')+'</header>'+sortedProjects().map(p=>btn(esc(p.name)+' · '+esc(p.code),'startCamera('+db.p.indexOf(p)+')','projectChoice')).join('')
 D.showModal()
}
function startCamera(i){D.close();pid=db.p[i].id;editC()}
function grouped(){
 const lab=page===4,pub=page===6,q=search.trim().toLowerCase()
 $('#list').innerHTML=sortedProjects().filter(p=>scope==='*'||scope===p.id).map(p=>{
 const a=ordered(db.c.filter(c=>c.pid===p.id&&[p.name,c.num,c.model,c.type,c.channel,c.order,c.store,c.pub,c.digital,c.post,c.note,...legs(c).flatMap(l=>[l.no,l.co]),...route(c),...c.ids.map(i=>member(i).name)].join(' ').toLowerCase().includes(q)),page)
 if(!a.length&&(q||pub||lab))return ''
 return '<section class=group><header><h2>'+esc(p.name)+' <small>· '+a.length+' 台</small></h2>'+(pub||lab?'':btn('＋ 相机','startCamera('+db.p.indexOf(p)+')'))+'</header><div class="grid compact">'+(a.map(c=>{
 let r=progress(c),line=lab?'冲洗 '+money(c.printFee||0)+' · 扫描 '+money(c.scanFee||0)+(c.link?' · 已存链接':''):pub?[c.channel||'未选平台',c.posted||'未填日期',c.post&&!postButton(c.post)?'请核对链接':''].filter(Boolean).join(' · '):[r.city||'城市待填',c.ids.length+' 位成员',legs(c).filter(l=>l.state==='已签收').length+'/'+legs(c).length+' 段签收'].join(' · ')
 if(view60)line=lab?'有效 '+(c.valid??'—')+' / '+(c.frames??'—')+' 张 · 费用 —':pub?(c.posted||'—'):(r.city+' · 成员 —')
 return '<article class="'+(c.urgent?'rush':'')+'" '+(view60?'':'onclick="editC('+db.c.indexOf(c)+')"')+'><header><b>'+urgentTitle(c)+esc(c.num)+'</b>'+badgeFor(lab?c.digital||'待冲扫':pub?c.pub||'未发布':r.status)+'</header>'+noteBlock(c)+'<div class=model>'+esc(c.model)+' · '+esc(c.type)+'</div><small>'+esc(line)+'</small>'+(lab?asset59(c.link):pub?postButton(c.post):'')+'</article>'
 }).join('')||'<small>尚未添加相机</small>')+'</div></section>'
 }).join('')||empty
}
function projectLabels(m){
 return sortedProjects().filter(p=>m.projects.includes(p.id)).map(p=>pill(p.name)).join('')||'<small>未加入项目</small>'
}
function projectChoices(m){
 return '<h3>参与项目 · 可多选</h3><small>取消勾选只退出该项目，不删除档案。加入项目不自动分配相机。</small><div class=projectList>'+(sortedProjects().map(p=>{
 const joined=m.projects.includes(p.id),nums=hist(m).filter(c=>c.pid===p.id).map(c=>c.num)
 return '<label class=line><input type=checkbox name=membership value="'+esc(p.id)+'" '+(joined?'checked':'')+'> '+esc(p.name)+'　'+esc(nums.join(' / ')||p.code)+'</label>'
 }).join('')||'<small>暂无项目，可先保存档案</small>')+'</div>'
}
function checkBindings(m,chosen){
 const blocked=hist(m).filter(c=>!chosen.includes(c.pid))
 if(blocked.length)throw Error('请先在「相机与物流」中解除 '+blocked.map(c=>c.num).join('、')+' 的拍摄绑定，再移出项目。')
}
function leaveProject(index){
 let m=db.m[index],next=m.projects.filter(id=>id!==pid)
 try{checkBindings(m,next)}catch(e){return alert(e.message)}
 if(confirm('将「'+m.name+'」移出「'+project().name+'」？保留档案和其他项目。')){m.projects=next;save()}
}
function rosterPanel(){
 return '<hr><h3>项目成员 · '+people().length+' 人</h3><div class=row>'+btn('增减项目成员','pool()')+btn('＋ 新建成员','editM()')+'</div>'+(people().map(m=>{
 let i=db.m.indexOf(m),camsFor=hist(m).filter(c=>c.pid===pid).map(c=>c.num)
 return '<div class="row line rosterItem">'+btn(esc(m.name),'editM('+i+')')+'<small>'+esc(camsFor.join(' / ')||'未分配相机')+'</small>'+btn('移出项目','leaveProject('+i+')','right danger')+'</div>'
 }).join('')||'<p>暂无项目成员</p>')
}
function badgeFor(status){
 const tone=({'待发货':'amber','待寄出':'amber','待冲扫':'amber','待发布':'amber','运输中':'blue','拍摄中':'yellow','冲扫店':'purple','冲扫中':'purple','整理中':'purple','已返图':'teal','已签收':'green','已回总部':'green','已归档':'green','已发布':'green','物流异常':'red','异常':'red'})[status]||'gray'
 return '<span class="statusBadge '+tone+'">'+esc(status)+'</span>'
}
function memberTabs(m){
 const form=D.querySelector('form'),grid=form.querySelector('.fields'),choices=form.querySelector('.projectList')
 const bar=document.createElement('div');bar.className='camTabs memberTabs'
 grid.before(bar)
 const panels=['基本资料','收件地址','活动项目'].map((title,i)=>{
  const button=document.createElement('button');button.type='button';button.textContent=title
  button.onclick=()=>select(i);bar.append(button)
  const panel=document.createElement('div');bar.parentNode.insertBefore(panel,grid);return panel
 })
 function select(i){
   panels.forEach((p,k)=>{p.hidden=k!==i;bar.children[k].classList.toggle('on',i===k);bar.children[k].setAttribute('aria-pressed',String(i===k))})
 }
 const address=document.createElement('div');address.className='fields'
 panels[1].append(address)
 for(const name of ['phone','country','province','city','usCity','zip','address','address2']){
   const label=el(name).closest('label');address.append(label.closest('.wide')||label)
 }
 address.insertAdjacentHTML('beforeend','<div class="wide copyTools">'+btn('复制收件信息','copyShipping()')+'<small id=copyStatus role=status>用于顺丰等快递小程序的地址栏快速填写</small><textarea hidden readonly id=copyFallback aria-label="收件信息"></textarea></div>')
 panels[0].append(grid,el('note').closest('label'))
 const title=choices.previousElementSibling.previousElementSibling
 panels[2].append(title,choices.previousElementSibling,choices)
 const history=hist(m)
 if(history.length)panels[2].insertAdjacentHTML('beforeend','<h3>相机记录</h3>'+history.map(c=>'<div class="line row"><b>'+esc(c.num)+'</b> '+esc(projectBy(c.pid).name)+'<span class=right>'+badgeFor(progress(c).status)+'</span></div>').join(''))
 form.addEventListener('invalid',event=>{const i=panels.findIndex(p=>p.contains(event.target));if(i>=0&&form.querySelector(':invalid')===event.target)select(i)},true)
 const parse=$('#paste').nextElementSibling
 parse.addEventListener('click',()=>select(isTemplate()?0:1))
 select(0)
}
function poster(p){return /^data:image\/jpeg;base64,/.test(p.poster||'')?'<img class=poster alt="项目海报" src="'+esc(p.poster)+'">':''}
function originOf(c){return c.origin||(c.type==='外派'?'重庆':'')}
function stopsOf(c){const stops=c.ids.map(i=>cameraAddress(c,i)?.city||"");if(!stops[0]&&c.manualCity)stops[0]=c.manualCity;return stops}
function updateCityCode(manual=false){
 const city=norm(el('manualCity').value),suffix=el('suffix')
 if(!manual)shipping()
 if(!suffix)return
 if(!manual&&(!suffix.value||suffix.value==='XX'||suffix.dataset.auto===suffix.value)){
 suffix.value=usStates[city]?.[0]||({高山:'GS',东京:'DJ',新加坡:'XJ',大阪:'DB',京都:'JD',重庆:'CQ',北京:'BJ',上海:'SH',杭州:'HZ',温州:'WZ',青岛:'QD',台北:'TB',成都:'CD',深圳:'SZ',广州:'GZ'})[city]||'XX'
 suffix.dataset.auto=suffix.value
 }
 suffix.value=suffix.value.toUpperCase()
 if(/^[A-Z]{2}$/.test(suffix.value)){
 let current=el('num').value,parts=current.match(/^(\d{2}EX)(?:[A-Z]{2})?(\d+)$/)
 let next=parts?parts[1]+suffix.value+parts[2]:code('外派',suffix.value)
 el('num').value=db.c.some(x=>x!==draft&&x.num===next)?code('外派',suffix.value):next
 }
}
function clearAll(){
 D.innerHTML='<h2>新建空白工作区？</h2><p>将清空当前设备上的 '+db.p.length+' 个项目、'+db.m.filter(m=>!m.deleted).length+' 位成员与 '+db.c.length+' 台相机及其关联记录。无法撤销。</p><p>建议先导出加密工程。导出不会清空工作区。</p><label class=line><input id=consent type=checkbox onchange="document.querySelector(\'#erase\').disabled=!this.checked"> 我已备份或确认不再需要这些数据</label><div class=row>'+btn('取消','D.close()')+btn('导出工程','D.close();backup()','primary')+'<button disabled id=erase class=danger onclick="resetWorkspace()">确定清空</button></div>';D.showModal()
}
function resetWorkspace(){if(!$('#consent')?.checked)return;D.close();manualOnly=true;db=fresh();detail=false;pid=null;groupFilter='all';scope='*';page=0;filter=search='';save()}
function projectNote(p){return p.note?.trim()?'<span class=projectNote>备注：'+esc(p.note)+'</span>':''}
