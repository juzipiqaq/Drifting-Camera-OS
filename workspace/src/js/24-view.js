// The sandbox receives the same public projection as the old dashboard, never a workspace draft.
if(view60){
 document.documentElement.classList.add('readonly60')
 layer=false
 window.addEventListener('message',event=>{
  if(event.source!==parent||parent===window)return
  const msg=event.data
  if(!['theme60','view60'].includes(msg?.type))return
  document.documentElement.classList.toggle('night',msg.dark===true)
  if(msg.type!=='view60'||!Array.isArray(msg.projects))return
  const next=fresh()
  next.m=[];next.c=[];next.p=[]
  const count=v=>Number.isSafeInteger(v)&&v>=0?v:'—'
  msg.projects.forEach((project,i)=>{
   const id='p'+i
   next.p.push({id,name:String(project.title||'—'),theme:'',code:project.code||'',completed:project.completed===true,
    start:project.start||'',end:project.end||'',poster:project.poster||'',members:count(project.members),assigned:count(project.assigned)})
   for(const [j,c] of (project.cameras||[]).entries()){
    const path=(c.route||[]).filter(n=>typeof n==='string'&&Object.hasOwn(cities,n))
    next.c.push({id:id+'c'+j,pid:id,num:c.code||'—',model:c.model||'—',type:'—',ids:[],legs:[],path,
     step:Number.isInteger(c.step)?Math.min(c.step,path.length-1):-1,status:c.status||'—',digital:c.lab||'—',pub:c.pub||'—',post:c.pub==='已发布'&&/^https:\/\//i.test(c.link)?c.link:'',
     posted:c.posted||'',frames:count(c.frames),valid:count(c.valid)})
   }
  })
  const before=project()?.name
  db=next
  if(!project()||before!==project().name){detail=false;pid=null;scope='*';filter='';zoom=1}
  if(!db.c.some(c=>c.id===filter))filter=''
  render()
 })
}
