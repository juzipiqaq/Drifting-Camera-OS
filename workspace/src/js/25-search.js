;(()=>{
 const box=$('#lookup61'),term=$('#term61'),out=$('#matches61')
 const draw=()=>{
  out.replaceChildren()
  const query=term.value.trim().toLowerCase(),source=db
  if(!query)return
  const add=(text,fields,open)=>{
   if(!fields.join(' ').toLowerCase().includes(query))return
   const b=document.createElement('button')
   b.textContent=text
   b.onclick=()=>{if(db!==source)return draw();box.close();open()}
   out.append(b)
  }
  for(const p of db.p)add('项目 · '+p.name,[p.name,p.theme],()=>openProject(p.id))
  for(const c of db.c){
   const fields=[c.num,c.model,...route(c)]
   if(!view60)fields.push(...legs(c).map(x=>x.no))
   add('相机 · '+c.num+' · '+c.model,fields,()=>{go(2);search=c.num;render()})
  }
  if(!view60)db.m.forEach(m=>{
   if(!m.deleted)add('成员 · '+m.name,[m.name,m.city],()=>{
    const i=db.m.indexOf(m);if(i>=0&&!m.deleted)editM(i)
   })
  })
  if(!out.children.length)out.textContent='未找到匹配结果'
 }
 term.oninput=draw
 $('#find61').onclick=()=>{
  if(document.querySelector('dialog[open]'))return
  if(document.body.classList.contains('drawer59'))drawer59(false)
  term.placeholder=view60?'项目、相机编号、型号、路线':'项目、成员、相机、路线、快递单号'
  term.value='';draw();box.showModal();term.focus()
 }
 document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#find61').click()}
 })
})()
