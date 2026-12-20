function postButton(raw){
 const match=String(raw||'').match(/https?:\/\/[^\s<>"'，。！？、【】（）]+/i)
 if(!match)return ''
 try{
  const url=new URL(match[0])
  if(!['http:','https:'].includes(url.protocol)||url.username||url.password)return ''
  return '<a class=postLink href="'+esc(url.href)+'" title="'+esc(url.host)+'" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">查看发布内容 ↗</a>'
 }catch{return ''}
}
function shippingText(){
 const get=k=>el(k).value.trim().replace(/\s+/g,' ')
 const name=fullName({family:get('family'),given:get('name')}),rawPhone=phoneInfo(get('phone'),$('#dialCode').value||dialRegion(get('country'))).phone,phone=get('country')==='中国'?rawPhone.replace(/^\+86/,''):rawPhone,country=get('country'),region=get('province'),city=get('city')
 if(!get("name")||!country||!phone||!region||!city||!get('address'))return ''
 const tail=[get('address'),get('address2')].filter(Boolean).join(' ')
 let prefix=''
 if(simple(country))return name+' '+phone+' '+country+' '+tail+(get('zip')?' '+get('zip'):'')
 if(country==='美国'){
  if(!get('usCity')||!get('zip')||!isUS(region))return ''
  return name+' '+phone+' '+tail+', '+get('usCity')+', '+usStates[region][0]+' '+get('zip')+', USA'
 }
 if(country==='中国'){
  const town=el('city').selectedOptions[0].textContent
  const part=town===region||town===shortRegion(region)||town===region.replace(/市$/,'')?'':town+(/市$|自治州$|地区$|盟$|县$|区$|旗$/.test(town)?'':'市')
  prefix=region+part
  if(tail.startsWith(prefix)||tail.startsWith(region))prefix=''
  else if(part&&tail.startsWith(part))prefix=region
 }else if(country==='日本'){
  const area=region.replace('日本 · ','')
  prefix='日本'+area+(shortRegion(area)===city||area===city+'都'?'':city+'市')+' '
 }else prefix=(city==='新加坡'?'新加坡':city.replace('·',' '))+' '
 return [name,phone,prefix+tail,get('zip')].filter(Boolean).join(' ')
}
async function copyShipping(){
 const msg=$('#copyStatus'),box=$('#copyFallback'),text=shippingText()
 box.hidden=true;box.value=''
 if(!text){msg.textContent='请补齐姓名、电话、地区、城市和详细地址；美国另需 ZIP。';return}
 try{await navigator.clipboard.writeText(text)}
 catch{
  box.hidden=false;box.value=text;box.select()
  let ok=false
  try{ok=document.execCommand('copy')}catch{}
  if(!ok){msg.textContent='浏览器未允许复制，请按 ⌘C 或 Ctrl+C。';return}
  box.hidden=true;box.value=''
 }
 msg.textContent='已复制姓名、电话和地址，请粘贴后核对。'
}
function changes(){
 return '<h1>更新记录</h1>'+releases.map(([version,title,groups],i)=>
  '<details class=release '+(i===0?'open':'')+'><summary><b>'+esc(version)+'　'+esc(title)+'</b></summary>'+
  groups.map(([area,notes])=>'<h3>'+esc(area)+'</h3><ul>'+notes.map(note=>'<li>'+esc(note)+'</li>').join('')+'</ul>').join('')+'</details>').join('')
}
