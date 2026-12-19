function mapScale(next,x,y){
 const svg=$('.pan > svg'),b=svg.viewBox.baseVal,rect=svg.getBoundingClientRect()
 const u=((x??rect.left+rect.width/2)-rect.left)/rect.width,v=((y??rect.top+rect.height/2)-rect.top)/rect.height
 const z=Math.max(1,Math.min(32,next)),w=660/z,h=396/z
 svg.setAttribute('viewBox',[b.x+(b.width-w)*u,b.y+(b.height-h)*v,w,h].join(' '))
 wrapMap(svg);zoom=z
 resizeLabels(svg)
}
function resizeLabels(svg){
 const layer=svg.querySelector('svg'),scale=layer.getScreenCTM()?.a
 if(!scale)return
 const markers=layer.querySelectorAll('circle')
 for(const mark of markers){
  const ring=mark.hasAttribute('onclick')
  mark.setAttribute('r',(ring?8:4.5)/scale)
  if(!ring)mark.setAttribute('stroke-width',1.2/scale)
 }
 const used=[]
 const labels=[...layer.querySelectorAll('text')].reverse()
 for(const t of labels){
  const city=t.hasAttribute('paint-order'),size=(city?12:10)/scale
  t.setAttribute('font-size',size)
  t.style.display=''
  let x=+t.getAttribute('x'),y=+t.getAttribute('y')
  if(city){
   const pos=cities[t.textContent]
   if(pos){x=pos[0]+6/scale;y=pos[1]-6/scale}
   t.setAttribute('stroke-width',2.4/scale)
  }
  const w=size*t.textContent.length
  if(!city)x-=w/2
  const hits=()=>used.some(r=>x<r[2]&&x+w>r[0]&&y-size<r[3]&&y>r[1])
  if(city&&hits())y+=size*1.9
  if(hits()){t.style.display='none';continue}
  if(city){t.setAttribute('x',x);t.setAttribute('y',y)}
  used.push([x-1/scale,y-size,x+w+1/scale,y+2/scale])
 }
}
document.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||e.ctrlKey)return
 for(let node=e.target;node&&node!==document.body;node=node.parentElement){
  if(node.matches?.('input,textarea')||(/auto|scroll/.test(getComputedStyle(node).overflowX)&&node.scrollWidth>node.clientWidth))return
 }
 e.preventDefault()
},{passive:false})
function wrapMap(svg){
 const b=svg.viewBox.baseVal,v=svg.querySelector('svg').viewBox.baseVal,k=Math.min(660/v.width,396/v.height)
 const cx=v.x+v.width/2+(b.x+b.width/2-330)/k
 b.x-=Math.floor((cx+950)/3600)*3600*k
}
function panMap(){
 const box=$('.map'),svg=box.querySelector('svg')
 let drag,moved=false
 box.classList.add('pan')
 mapScale(zoom)
 if(window.driftResize)window.driftResize.disconnect()
 window.driftResize=new ResizeObserver(()=>resizeLabels(svg));window.driftResize.observe(svg)
 box.onwheel=e=>{e.preventDefault();if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){const b=svg.viewBox.baseVal;b.x+=e.deltaX*b.width/svg.clientWidth;wrapMap(svg);return}mapScale(zoom*Math.exp(-e.deltaY*(e.deltaMode?.045:.002)),e.clientX,e.clientY)}
 box.onpointerdown=e=>{
  if(e.button!==0)return
  moved=false
  const b=svg.viewBox.baseVal
  drag=[e.clientX,e.clientY,b.x,b.y,b.width/svg.clientWidth]
 }
 box.onpointermove=e=>{
  if(!drag||!e.buttons)return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(Math.hypot(dx,dy)>3){
   moved=true;box.setPointerCapture(e.pointerId)
   const b=svg.viewBox.baseVal
   b.x=drag[2]-dx*drag[4];b.y=drag[3]-dy*drag[4];wrapMap(svg)
  }
 }
 box.onpointerup=box.onpointercancel=()=>drag=null
 box.addEventListener('click',e=>{if(moved)e.stopPropagation()},true)
}
