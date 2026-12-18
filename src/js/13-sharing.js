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
 const name=get('name'),phone=get('phone'),country=get('country'),region=get('province'),city=get('city')
 if(!name||!phone||!region||!city||!get('address'))return ''
 const tail=[get('address'),get('address2')].filter(Boolean).join(' ')
 let prefix=''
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
 return [name,phone,prefix+tail].join(' ')
}
async function copyShipping(){
 const msg=$('#copyStatus'),box=$('#copyFallback'),text=shippingText()
 box.hidden=true;box.value=''
 if(!text){msg.textContent='请先补齐姓名、电话、地区、城市和详细地址。';return}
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
 return '<h1>更新记录</h1>'+releases.map(([version,title,items],i)=>
  '<details class=release '+(i===0?'open':'')+'><summary><b>'+esc(version)+'　'+esc(title)+'</b></summary><ul>'+
  items.map(([area,note])=>'<li><b>'+esc(area)+'</b><span>'+esc(note)+'</span></li>').join('')+'</ul></details>').join('')
}
