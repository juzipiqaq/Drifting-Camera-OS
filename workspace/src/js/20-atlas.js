function shareMap(personal=false){
 const a=selected().filter(located)
 if(!a.length)return alert('当前没有可定位的路线')
 const xml=new DOMParser().parseFromString(mapView(a,true,true),'image/svg+xml')
 const map=xml.querySelector('svg svg')
 const points=[...map.querySelectorAll('circle')].map(n=>[+n.getAttribute('cx'),+n.getAttribute('cy')])
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 const min=Math.min(...xs),max=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys)
 const w=Math.max(210,(max-min)*1.28,(bottom-top)*2.54),k=w/1120
 map.setAttribute('viewBox',[(min+max-w)/2,(top+bottom-w/2)/2,w,w/2].join(' '))
 for(const [key,val] of Object.entries({x:40,y:126,width:1120,height:560}))map.setAttribute(key,val)
 map.querySelectorAll('text:not([paint-order])').forEach(n=>n.remove())
 map.querySelectorAll('circle').forEach(n=>{n.setAttribute('r',7*k);n.setAttribute('stroke-width',2*k)})
 const placed=[]
 for(const n of map.querySelectorAll('text')){
  const p=cities[n.textContent];if(!p)continue
  let x=p[0]+10*k,y=p[1]-9*k
  const len=n.textContent.length*15*k
  if(x+len>(min+max+w)/2)x=p[0]-10*k-len
  for(let j=0;j<5&&placed.some(([l,r,t])=>l<x+len&&r>x&&Math.abs(t-y)<18*k);j++)y+=20*k
  placed.push([x,x+len,y])
  for(const [key,val] of Object.entries({x,y,'font-size':15*k,'font-weight':600,'stroke-width':4*k}))n.setAttribute(key,val)
 }
 const navy='#152f46',blue='#1261bc',muted='#526d83'
 const rect=(x,y,w,h,fill='#fff',r=18)=>'<rect x="'+x+'" y="'+y+'" rx="'+r+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'
 const txt=(x,y,v,size=16,fill=navy,weight=500)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-weight="'+weight+'">'+esc(v)+'</text>'
 let s=txt(40,43,'漂流相机   /   DRIFTING CAMERA',15,blue,700)+txt(40,91,'漂流路线与进度',34,navy,700)+txt(340,88,a.length+' 台相机   ·   '+today(),17,muted)
 s+=rect(926,48,234,44,personal?'#ffe6de':'#dceefc',22)+txt(950,76,personal?'含成员姓名   /   仅限内部使用':'脱敏路线图   /   不含姓名',16,personal?'#9e311e':blue,600)
 s+='<defs><clipPath id="frame">'+rect(40,126,1120,560,'white',22)+'</clipPath></defs>'+rect(40,126,1120,560,'#eaf5fc',22)+'<g clip-path="url(#frame)">'+new XMLSerializer().serializeToString(map)+'</g>'
 s+='<path d="M48 722h42" stroke="#2668bf" stroke-width="3"/><path d="M216 722h42" stroke="#2668bf" stroke-width="3" stroke-dasharray="6 5"/>'+txt(102,728,'已签收')+txt(270,728,'未到达')
 ;['拍摄中','已完成','在途位置','待到达'].forEach((v,i)=>{s+=rect(560+i*157,715,14,14,['#ffbf26','#16aa77','#1267ed','#9aaabb'][i],7)+txt(584+i*157,728,v)})
 let y=758
 a.forEach(c=>{
  const stations=stopsOf(c).map((city,j)=>(city||'地点待定')+(personal&&c.ids[j]?'（'+(member(c.ids[j])?.name||'')+'）':''))
  const route=[c.origin,...stations,c.lab&&'冲扫 · '+c.lab,'重庆总部'].filter(Boolean).join('   →   ')
  const lines=route.match(/.{1,56}/gu)||[],h=94+lines.length*26
  s+=rect(40,y,1120,h)+rect(62,y+24,6,h-48,color(c),3)+txt(88,y+44,c.num,22,color(c),700)+txt(368,y+43,personal?projectBy(c.pid)?.name:'漂流路线',17,muted)+rect(984,y+16,148,38,'#eff5fa',16)+txt(1006,y+41,progress(c).status,16,navy,600)
  lines.forEach((line,i)=>s+=txt(88,y+82+i*26,line,17))
  y+=h+14
 })
 s+=txt(40,y+25,'路线示意，非实时定位    /    DataV · Natural Earth · dataofjapan',14,muted)
 download(personal?'漂流路线_含姓名.svg':'漂流路线.svg','<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="'+(y+56)+'" viewBox="0 0 1200 '+(y+56)+'" font-family="PingFang SC, Microsoft YaHei, sans-serif">'+rect(0,0,1200,y+56,'#f4f7fb',0)+s+'</svg>','image/svg+xml')
}
