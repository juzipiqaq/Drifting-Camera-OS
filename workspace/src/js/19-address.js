function addressData(m){
 return Object.fromEntries(['phone','country','province','city','usCity','zip','address','address2'].map(k=>[k,String(m?.[k]??'').trim()]))
}
function addressAt(m,n){
 return !n||Number(n)===(m?.currentSlot||1)?m:m?.otherAddress
}
function cameraAddress(c,id){return addressAt(member(id),c.addressSlots?.[id])}
function setupAddresses(m){
 const active=m.currentSlot||1, slots={ [active]:addressData(m),[3-active]:addressData(m.otherAddress) }
 setupPhone();addressLayout();syncPhone(true,true);let viewing=active
 const host=el('country').closest('.fields')
 host.insertAdjacentHTML('afterbegin','<div class="wide addrBar"><button type=button>地址一</button><button type=button>地址二</button><label><input type=checkbox id=currentSlot> 设为现用地址</label></div>')
 const bar=host.querySelector('.addrBar'),check=bar.querySelector('input')
 function capture(){
  const a=slots[viewing]=addressData(Object.fromEntries(Object.keys(slots[1]).map(k=>[k,el(k).value])))
  a.phone=phoneInfo(a.phone,$('#dialCode').value||dialRegion(a.country)).phone
  if(a.country!=='美国')a.usCity=''
 }
 function refresh(){
  check.checked=viewing===D.activeAddress;check.disabled=check.checked
  bar.querySelectorAll('button').forEach((b,i)=>{
   b.setAttribute('aria-pressed',i+1===viewing)
   b.textContent='地址'+(i?'二':'一')+(i+1===D.activeAddress?' · 现用':'')
   b.onclick=()=>{
    capture();viewing=i+1
    const a=slots[viewing]
    el('country').value=a.country||countryOf(a.province)||''
    if(!a.country&&!a.province&&!a.city)el('country').value=''
    setRegions(a.province,a.city)
    for(const k of ['phone','address','address2','usCity','zip'])el(k).value=a[k];syncPhone(true,true)
    $('#copyFallback').hidden=true;$('#copyFallback').value='';$('#copyStatus').textContent='复制当前查看的地址，用于快递小程序快速填写'
    refresh()
   }
  })
 }
 D.activeAddress=active;check.onchange=()=>{D.activeAddress=viewing;refresh()};refresh()
 D.importSlots=m=>{
  slots[1]=addressData(addressAt(m,1));slots[2]=addressData(addressAt(m,2))
  D.activeAddress=viewing=m.currentSlot
  const a=slots[viewing]
  el('country').value=a.country;setRegions(a.province,a.city);el('city').value=a.city
  for(const k of ['phone','address','address2','usCity','zip'])el(k).value=a[k]
  syncPhone(true,true);$('#copyFallback').hidden=true;$('#copyFallback').value='';$('#copyStatus').textContent='请核对收件信息';refresh()
 }
 D.collectAddresses=v=>{
  capture()
  const a=slots[D.activeAddress],other=slots[3-D.activeAddress]
  if(!a.country&&!a.address&&other.country&&D.activeAddress!==active)throw Error('请为现用地址选择国家，或将另一地址设为现用。')
  Object.assign(v,a,{currentSlot:D.activeAddress,otherAddress:other})
 }
}
function addressOptions(){
 D.querySelectorAll('#stops .stop').forEach(s=>{
  s.parentNode.querySelector('.addrChoice')?.remove()
  const m=member(s.value)
  if(!m||m.deleted)return
  const pick=document.createElement('select')
  pick.className='addrChoice';pick.setAttribute('aria-label',m.name+'的本机收件地址')
  for(const n of [0,1,2]){
   const a=addressAt(m,n)||{}
   if(n&&!a.country&&!a.city&&!a.address&&!D.routeSlots[m.id])continue
   pick.add(new Option((n?'地址'+(n===1?'一':'二'):'现用（分配后固定）')+' · '+locationName(a)+(a.address?' · '+a.address.slice(0,16):''),String(n)))
  }
  pick.value=String(D.routeSlots[m.id]||0)
  pick.onchange=()=>{D.routeSlots[m.id]=Number(pick.value)}
  s.after(pick)
 })
}
