
function drawer59(open){
 document.body.classList.toggle('drawer59',open)
 $('#menu59').setAttribute('aria-expanded',String(open))
 $('main').inert=open
 if(open)$('#close59').focus();else $('#menu59').focus()
}
$('nav').addEventListener('click',e=>{if(e.target.closest('button')&&document.body.classList.contains('drawer59'))drawer59(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('drawer59'))drawer59(false)})
window.addEventListener('resize',()=>{if(innerWidth>920&&document.body.classList.contains('drawer59'))drawer59(false)})
function asset59(s){return postButton(s).replace('查看发布内容','前往素材')}
document.addEventListener('input',e=>{if(e.target.name==='link'&&$('#asset59'))$('#asset59').innerHTML=asset59(e.target.value)})
async function copy59(b){
 const input=b.closest('.leg').querySelector('[data-k=no]'),s=input.value.trim()
 if(!s)return input.focus()
 try{await navigator.clipboard.writeText(s)}catch{
 input.focus();input.select()
 if(!document.execCommand('copy'))return alert('运单号已选中，请手动复制')
 }
 b.textContent='已复制';setTimeout(()=>b.textContent='复制运单号',1500)
}
function paintFlow59(){
 const host=$('#flow59')
 if(!host||!$('#ship'))return
 const nodes=[...D.querySelectorAll('#ship details.leg')]
 const legs59=readLegs()
 const signed=legs59.filter(l=>l.state==='已签收').length
 const active=legs59.findIndex(l=>l.state!=='已签收')
 host.innerHTML='<header><strong>'+esc(el('num').value.trim()||'待填写编号')+'</strong><small>'+signed+' / '+nodes.length+' 段已签收</small></header>'+
 nodes.map((node,i)=>{
  const leg=legs59[i],done=leg.state==='已签收'
  const info=[leg.loc,leg.sent&&leg.sent+' 寄出',leg.got&&leg.got+' 签收'].filter(Boolean)
  return '<button type="button" data-leg="'+i+'" class="'+(leg.state==='异常'?'problem':done?'past':active===i?'now':'')+'"><span>'+esc(node.querySelector('summary').firstChild.textContent.trim())+(info.length?'<small>'+esc(info.join(' · '))+'</small>':'')+'</span><b>'+esc(leg.state||'待寄出')+' ›</b></button>'
 }).join('')
 host.onclick=e=>{
  const b=e.target.closest('[data-leg]');if(!b)return
  const item=nodes[+b.dataset.leg];item.open=true;item.scrollIntoView({block:'center',behavior:'smooth'})
 }
}
