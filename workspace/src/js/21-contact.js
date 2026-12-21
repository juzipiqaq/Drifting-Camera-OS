function dialRegion(country){
 return ({中国:'CN',美国:'US',日本:'JP',新加坡:'SG',韩国:'KR',泰国:'TH',越南:'VN',马来西亚:'MY',印度尼西亚:'ID',菲律宾:'PH',柬埔寨:'KH',老挝:'LA',缅甸:'MM',文莱:'BN',东帝汶:'TL',澳大利亚:'AU',新西兰:'NZ',马尔代夫:'MV',斯里兰卡:'LK',阿联酋:'AE'})[country]||''
}
function phoneInfo(raw,iso=''){
 const value=String(raw||'').normalize('NFKC').trim().replace(/^00/,'+')
 if(!value)return {phone:'',iso,local:''}
 if(!iso&&/^1[3-9]\d{9}$/.test(value))iso='CN'
 let p
 try{p=libphonenumber.parsePhoneNumberFromString(value,{defaultCountry:iso||undefined,extract:false})}catch{}
 if(!p||!p.isPossible())return {phone:value,local:value,iso}
 const region=p.country||(iso&&libphonenumber.getCountryCallingCode(iso)===p.countryCallingCode?iso:'')
 return {phone:p.number,iso:region,local:region?p.formatNational():p.number,preview:p.formatInternational()}
}
function setupPhone(){
 const input=el('phone'),holder=input.closest('label')
 const row=document.createElement('div');row.className='wide phoneRow'
 row.innerHTML='<label>国际区号<select id=dialCode aria-label="国际区号"></select></label><small id=phonePreview aria-live=polite></small>'
 holder.before(row);row.insertBefore(holder,row.lastChild)
 const sel=$('#dialCode'),names=new Intl.DisplayNames(['zh-CN'],{type:'region'})
 sel.add(new Option('自动识别',''))
 for(const iso of new Set(['CN','US','JP','SG','HK','MO','TW','KR','AU','GB','CA',...libphonenumber.getCountries()])){
  sel.add(new Option('+'+libphonenumber.getCountryCallingCode(iso)+' '+names.of(iso),iso))
 }
 sel.onchange=()=>syncPhone(false)
 input.oninput=()=>syncPhone(false)
 input.onblur=()=>syncPhone(true)
}
function syncPhone(format=false,reset=false){
 const sel=$('#dialCode'),input=el('phone')
 if(!sel)return
 if(reset)sel.value=''
 const info=phoneInfo(input.value,sel.value||dialRegion(el('country').value))
 if(info.preview){
  if(format||/^\s*(\+|00)/.test(input.value))sel.value=info.iso
  if(format)input.value=info.local
 }
 $('#phonePreview').textContent=info.preview||(!input.value?'': '号码尚未识别，请核对区号和位数')
}
function addressLayout(){
 const us=el('country').value==='美国'
 const keys=us?['address','address2','usCity','province','zip','city']:['province','city','usCity','zip','address','address2']
 const copy=$('.copyTools')
 if(!copy)return
 for(const k of keys){
  const input=el(k),label=input.closest('label')
  if(k==='address'||k==='address2'){
   label.firstChild.textContent=k==='address'?(us?'Address Line 1 · 门牌号和街道':'地址第一行 · 区县、街道及门牌号'):(us?'Address Line 2 · 公寓、单元或房间号':'地址第二行 · 楼栋、单元、房间号')
  }
  copy.before(label.closest('.wide')||label)
 }
 syncPhone()
}
function importWarning(){
 D.innerHTML='<h2>导入工程将替换当前工作区</h2><p>当前有 '+db.p.length+' 个项目、'+db.m.filter(m=>!m.deleted).length+' 位成员、'+db.c.length+' 台相机。导入后不会合并，未备份的变更可能丢失。</p><label><input id=importAware type=checkbox> 我已了解覆盖风险</label><p class=row>'+btn('取消','D.close()')+btn('先导出工程','D.close();backup()')+'<button type=button class=danger disabled id=importContinue>继续导入</button></p>'
 $('#importAware').onchange=e=>$('#importContinue').disabled=!e.target.checked
 $('#importContinue').onclick=()=>{if($('#importAware').checked){D.close();document.querySelector("#file").click()}}
 D.showModal()
}
function rosterTools(){
 const extra=view60?null:page===1?['快捷新建成员','editM()']:page===0?['快捷新建项目','editP()']:null
 return '<div class=rosterTools><button type=button title="回到顶部" aria-label="回到顶部" onclick="window.scrollTo({top:0,behavior:matchMedia(\'(prefers-reduced-motion: reduce)\').matches?\'instant\':\'smooth\'})">↑</button>'+(extra?'<button type=button class=primary title="'+extra[0]+'" aria-label="'+extra[0]+'" onclick="'+extra[1]+'">＋</button>':'')+'</div>'
}
