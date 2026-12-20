const schoolKeys=['apply','grad','level']
let manualSchool,excludedYears
function fullName({family='',given=''}){return [family,given].filter(Boolean).join(/[a-z]/i.test(family+given)?' ':'')}
function missingInfo(m){
 return '<div class=missing>'+[!m.phone&&'电话',!(m.city&&m.address&&(m.country!=="美国"||m.usCity&&m.zip))&&'地址',!m.wx&&'微信号'].filter(Boolean).map(t=>'<span>'+t+'未确认</span>').join('')+'</div>'
}
function schoolYear(){let d=new Date();return d.getFullYear()+(d.getMonth()>=7?1:0)}
function infer(data,key){
 const v=+data[key],g=key==='grad'?v:key==='apply'?v+1:schoolYear()+12-v,n=12+schoolYear()-g
 return {grad:String(g),apply:String(g-1),level:n>=1&&n<=12?String(n):''}
}
function academic(m){
 const key=schoolKeys.find(k=>m[k])
 if(!key)return {grad:'',apply:'',level:''}
 const r=infer(m,key)
 for(const k of m.fixed||[])if(m[k])r[k]=m[k]
 return r
}
function schoolFields(m){
 const r=academic(m)
 return schoolKeys.map((k,i)=>field(k,['申请年份','毕业年份','年级（1–12）'][i],r[k],'number',(i===2?'min=1 max=12':'min=1900 max=2200')+' onchange="adjustSchool(this.name)"')).join('')+'<small class=wide>8 月升年级。首项自动换算，修改其他项可单独覆盖。 '+btn('清空重填','resetSchool()')+'</small>'
}
function resetSchool(){manualSchool.clear();for(const k of schoolKeys)el(k).value=''}
function adjustSchool(key){
 if(!el(key).value)manualSchool.delete(key);else manualSchool.add(key)
 const base=[...manualSchool][0],values=base?infer({[base]:el(base).value},base):{}
 for(const k of schoolKeys)if(!manualSchool.has(k))el(k).value=values[k]||''
}
function projectYear(id){const p=projectBy(id);return String(p?.year||p?.start||'').slice(0,4)}
function suggestYear(m,y){if(y&&!m.excluded?.includes(y))m.years=[...new Set([...memberYears(m),y])]}
function tick(y){
 if(!/^\d{4}$/.test(y)||excludedYears.has(y))return
 const sel=$('#yearChoices select'),box=D.querySelector('[name=years][value="'+y+'"]')
 if(box)box.checked=true
 else {sel.insertAdjacentHTML('beforebegin',yearBox(y,true));[...sel.options].find(o=>o.value===y)?.remove()}
}
function setupEntry(m){
 manualSchool=new Set(m.fixed||[]);excludedYears=new Set(m.excluded||[])
 if(!db.m.includes(m))m.projects.forEach(id=>tick(projectYear(id)))
 const form=D.querySelector('form')
 form.addEventListener('change',({target:t})=>{
  if(t.name==='joined')tick(t.value.slice(0,4))
  if(t.name==='membership'&&t.checked)tick(projectYear(t.value))
  if(t.name==='years')t.checked?excludedYears.delete(t.value):excludedYears.add(t.value)
 })
}
const rosterFields={姓:'family',名:'given',手机号:'phone',微信号:'wx',微信昵称:'nick',邮箱:'email',申请年份:'apply',毕业年份:'grad',年级:'level',加入时间:'joined',主动报名:'signup',成员类别:'role',成员状态:'override',参与年份:'years',国家:'country',地区:'province',城市:'city',邮编:'zip',地址一:'address',地址二:'address2',活动项目:'projects',星标:'starred',备注:'note'}
function parseRow(line){
 const raw=readRecord(line),dual=raw.dual
 delete raw.dual
 if(!raw||Array.isArray(raw)||typeof raw!=='object')throw Error('请按模板填写')
 const m={id:uid(),projects:[],years:[],role:'参与人员',override:'',city:'',country:'',province:'',address:'',address2:'',phone:'',wx:''}
 for(const [key,val] of Object.entries(raw)){
  if(!Object.hasOwn(rosterFields,key))throw Error('未知字段：'+key)
  if(val==null||val==='')continue
  const k=rosterFields[key]
  if(['projects','years'].includes(k)){
   if(!Array.isArray(val))throw Error(key+' 应为数组')
   m[k]=[...new Set(val.map(x=>String(x).trim()))]
  }else{
   if(!['string','number'].includes(typeof val))throw Error(key+' 类型不符')
   if(String(val).trim())m[k]=String(val).trim()
  }
 }
 if(!m.given)throw Error('缺少名')
 m.name=fullName(m)
 if(m.starred&&!['是','否'].includes(m.starred))throw Error('星标请填是或否');m.starred=m.starred==='是'
 if(m.override==='自动')m.override=''
 if(m.signup&&!['未确认','是','否'].includes(m.signup))throw Error('主动报名请填是、否或未确认')
 if(!['参与人员','负责人','负责老师'].includes(m.role)||m.override&&!statuses.includes(m.override))throw Error('请检查成员类别或状态')
 if(m.joined&&(!/^\d{4}-\d\d-\d\d$/.test(m.joined)||isNaN(Date.parse(m.joined))||new Date(m.joined).toISOString().slice(0,10)!==m.joined))throw Error('加入时间应为有效 YYYY-MM-DD')
 m.fixed=schoolKeys.filter(k=>m[k])
 if(m.fixed.some(k=>k==='level'?!/^([1-9]|1[0-2])$/.test(m[k]):!/^\d{4}$/.test(m[k])))throw Error('年份应为四位，年级应为 1–12')
 Object.assign(m,academic(m))
 if(m.years.some(y=>!/^\d{4}$/.test(y)))throw Error('参与年份须为四位')
 m.projects=m.projects.map(t=>{const ps=db.p.filter(p=>p.name===t);if(ps.length!==1)throw Error('项目不存在或重名：'+t);return ps[0].id})
 suggestYear(m,m.joined?.slice(0,4));m.projects.forEach(id=>suggestYear(m,projectYear(id)))
 normalizeAddress58(m)
 if(dual){
  const [slot,phone,country,province,city,zip,address,address2]=dual
  if(slot&&!['1','2'].includes(slot))throw Error('现用地址应为 1 或 2')
  const other={phone,country,province,city,zip,address,address2,usCity:''}
  normalizeAddress58(other)
  m.currentSlot=Number(slot||1)
  if(m.currentSlot===2){
   if(![country,province,city,zip,address,address2].some(Boolean))throw Error('地址二为空，不能设为现用')
   m.otherAddress=addressData(m);Object.assign(m,other)
  }else m.otherAddress=other
 }
 return m
}
function normalizeAddress58(m){
 if(['USA','US','United States'].includes(m.country))m.country='美国'
 if(m.country==='美国'||stateName(m.province)){
  const st=stateName(m.province)
  if(m.province&&!st)throw Error('请检查州名称或缩写')
  m.country='美国';m.usCity=m.city===st?'':m.city;m.city=m.province=st||''
 }
 if(simple(m.country)){m.city=m.province=m.country}
 if(m.province&&japan['日本 · '+m.province])m.province='日本 · '+m.province
 if(m.city){
  m.city=norm(m.city)
  if(!Object.hasOwn(cities,m.city))throw Error('城市未匹配，请把原地址填入地址一')
  m.province||=cities[m.city][2]
  if(cities[m.city][2]!==m.province)throw Error('城市与地区不符')
 }
 if(m.province){
  m.country||=countryOf(m.province)
  if(!regions.includes(m.province)||countryOf(m.province)!==m.country)throw Error('地区未匹配，请核对或将原地址填入地址一')
 }
 if(m.country&&!countryList.includes(m.country))throw Error('国家未匹配，请将原地址填入地址一')
 m.phone=phoneInfo(m.phone,dialRegion(m.country)).phone
 return m
}
function fillOne(){
 try{
  const raw=$('#paste').value.trim(),m=parseRow(raw),obj=readRecord(raw)
  if(obj.dual&&!confirm('将按模板替换表单内两套收件地址及电话，空栏也会清空。继续？'))return
  for(const [key,k] of Object.entries(rosterFields)){
   if(obj.dual&&['phone','address','address2','zip'].includes(k))continue
   if(!Object.hasOwn(obj,key)||['projects','years','province','country','city',...schoolKeys].includes(k))continue
   if(k==='starred'){el(k).checked=m.starred;continue}
   if(m[k])el(k==='given'?'name':k).value=m[k]
  }
  if(m.fixed.length){manualSchool=new Set(m.fixed);schoolKeys.forEach(k=>el(k).value=m[k])}
  if(obj.dual)D.importSlots(m)
  else if(m.country==="美国"){el("usCity").value=m.usCity||"";el("zip").value=m.zip||""}
  if(!obj.dual&&m.country){el('country').value=m.country;setRegions(m.province,m.city);if(!m.city)el('city').value=''}
  if(m.phone&&!obj.dual)syncPhone(true,true)
  for(const input of D.querySelectorAll('[name=membership]'))if(m.projects.includes(input.value))input.checked=true
  m.years.forEach(tick)
  $('#oneMsg').textContent='已填入表单，请核对后保存。'
 }catch(e){$('#oneMsg').textContent='请粘贴一行模板：'+e.message}
}
function bulkEntry(){
 let ready=[]
 modal('批量导入成员','<p>下载导入模板（Skill），按顺序每人一行，空栏保留分隔符。仅新增，不覆盖已有成员。先预览，再勾选保存。</p><textarea id=batch rows=7 placeholder=\'|Alex|||||||||||||||||||||\'></textarea>'+btn('预览并检查','previewRows()')+'<div id=review></div>',(_,f)=>{
 const picks=f.getAll('importRow').map(i=>ready[i])
 if(!picks.length)throw Error('请先预览并勾选有效成员')
 db.m.push(...picks);go(1)
 })
 const submit=D.querySelector('.primary')
 submit.disabled=true
 $('#batch').oninput=()=>{ready=[];submit.disabled=true;$('#review').replaceChildren()}
 window.previewRows=()=>{
 ready=[]
 const seen=db.m.filter(x=>!x.deleted)
 $('#review').innerHTML=$('#batch').value.split(/\r?\n/).map((line,i)=>{
 if(!line.trim())return ''
 try{
 if([columns,cols58].some(c=>line.trim()===c.join('|')))return '';const m=parseRow(line),dup=seen.some(x=>x.name===m.name||m.wx&&x.wx===m.wx||[m.phone,m.otherAddress?.phone].some(t=>t&&[x.phone,x.otherAddress?.phone].includes(t))||m.email&&m.email.toLowerCase()===x.email?.toLowerCase())
 seen.push(m);ready.push(m)
 return '<label class=line><input type=checkbox name=importRow value="'+(ready.length-1)+'" '+(dup?'':'checked')+'> 第 '+(i+1)+' 行 · '+esc(m.name)+'　'+esc(locationName(m))+(m.currentSlot?' · 现用地址'+m.currentSlot:'')+' '+(dup?'疑似重复，请核对':'')+missingInfo(m)+'</label>'
 }catch(e){return '<p role=alert>第 '+(i+1)+' 行：'+esc(e.message)+'</p>'}
 }).join('')
 submit.disabled=!ready.length
 }
}
function priority(a,b){return Number(b.signup==='是')-Number(a.signup==='是')}
function entryTags(m){
 return '<div class=entryTags>'+(m.signup==='是'?pill('微信主动报名'):'')+pill(participated(m)?'参加过':'未参加过')+pill(hist(m).length?'已分配相机':'未分配相机')+'</div>'
}
