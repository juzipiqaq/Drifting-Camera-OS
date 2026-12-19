function isUS(p){return Object.hasOwn(usStates,p)}
function stateName(v){
 const q=String(v||'').trim().toLowerCase()
 return Object.keys(usStates).find(n=>[n,n.replace(/州$/,''),...usStates[n].slice(0,2),...({CA:['加州'],TX:['德州','德克萨斯州'],MA:['麻州'],DC:['D.C.','Washington DC','华盛顿哥伦比亚特区']}[usStates[n][0]]||[])].some(x=>x.toLowerCase()===q))
}
function usFields(){
 const us=el('country').value==='美国'
 el('province').parentElement.hidden=simple(el('country').value);el('city').parentElement.hidden=us||simple(el('country').value)
 for(const k of ['usCity','zip'])el(k).parentElement.hidden=!us;addressLayout()
}
function usMap(lit,finished,shooting){
 return Object.entries(usStates).map(([n,[code,en,x,y,d]])=>{
 const fill=shooting.has(n)?'#ffe098':finished.has(n)?'#9ddfc0':lit.has(n)?'#bfd9f9':'#e1e9f0'
 return '<path class="usState" d="'+d+'" fill="'+fill+'" stroke="#8299ad" stroke-width=".8" vector-effect="non-scaling-stroke"><title>'+n+' · '+en+' ('+code+')</title></path>'+(lit.has(n)?'':'<text text-anchor="middle" fill="#526878" font-size="10" x="'+x+'" y="'+y+'">'+code+'</text>')
 }).join('')
}
