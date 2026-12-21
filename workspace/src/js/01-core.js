const view60=globalThis.location?.hash==="#readonly";
let manualOnly=false,cloudPort=null;
const simplePlaces={韩国:[128,36],泰国:[101,15],越南:[108,16],马来西亚:[102,4],印度尼西亚:[110,-7],菲律宾:[121,15],柬埔寨:[105,12],老挝:[103,19],缅甸:[96,21],文莱:[114.7,4.5],东帝汶:[126,-8.8],澳大利亚:[134,-25],新西兰:[175,-39],马尔代夫:[73.5,4.2],斯里兰卡:[80.7,7.8],阿联酋:[54,24]};for(const [k,[x,y]] of Object.entries(simplePlaces))cities[k]=[(x-73)*10,(54-y)*12,k];function simple(k){return Object.hasOwn(simplePlaces,k)}
const $ = (s) => document.querySelector(s),
  D = $("dialog"),
  esc = (x) =>
    String(x ?? "").replace(
      /[&<>"']/g,
      (t) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[t],
    ),
  uid = () => crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join(""),
  today = () => new Date().toLocaleDateString("sv-SE"),
  money = (n) => "¥" + Number(n).toFixed(2),
  models = [
    "富士 Simple ACE",
    "富士 写ルンです 27",
    "富士 QuickSnap",
    "乐凯 Lucky M1",
    "乐凯 摄影节联名款",
  ],
  tabs = [
    "项目管理",
    "成员管理",
    "相机与物流",
    "漂流地图",
    "Film Lab 冲扫",
    "费用分析",
    "发布管理","冲扫分析","更新记录",
  ],
  colors = ["#1673f6", "#ed6353", "#8256d9", "#009a98", "#dd5899", "#947036"],
  key = "drift001";
function fresh() {
  return { schema: 1, id: uid(), rev: 0, p: [], m: [], c: [], images: {} };
}
function exportName(d=new Date()){
 const two=n=>String(n).padStart(2,'0')
 return '漂流相机_'+d.getFullYear()+two(d.getMonth()+1)+two(d.getDate())+'_'+two(d.getHours())+two(d.getMinutes())+two(d.getSeconds())+'.drift'
}
const camSort=[['num','编号升序'],['-num','编号降序'],['-date','采购日期 · 新到旧'],['date','采购日期 · 旧到新'],['model','机型名称'],['status','相机状态']]
const sortSets=[
 [['-start','开始日期 · 新到旧'],['start','开始日期 · 旧到新'],['name','名称 A–Z'],['-name','名称 Z–A'],['-quantity','相机数量 · 多到少'],['-count','参与人数 · 多到少']],
 [['original','录入顺序'],['name','姓名 A–Z'],['-name','姓名 Z–A'],['city','城市'],['grad','毕业年份升序'],['-times','参与次数 · 多到少']],
 [...camSort,['-price','单价 · 高到低'],['price','单价 · 低到高']],
 [camSort[1],camSort[0],...camSort.slice(2)],
 [...camSort,['digital','冲扫状态'],['-labCost','冲扫费 · 高到低']],
 [...camSort,['-cost','总费用 · 高到低'],['cost','总费用 · 低到高'],['-price','单价 · 高到低'],['price','单价 · 低到高']],
 [...camSort,['-posted','发布日期 · 新到旧'],['posted','发布日期 · 旧到新'],['pub','发布状态']]
]
const sortPrefs=sortSets.map((items,k)=>{try{const v=storage.getItem('driftSort:'+k);if(items.some(x=>x[0]===v))return v}catch{}return items[0][0]})
function sortControl(k){
 return '<label class=sortLabel>'+['项目','成员','相机','路线','冲扫','明细','发布'][k]+'排序 <select id="sort'+k+'" onchange="changeSort('+k+',this.value)">'+opts(view60?sortSets[k].filter(([v])=>!/(cost|price|date)/i.test(v)):sortSets[k],sortPrefs[k])+'</select></label>'
}
function changeSort(k,v){sortPrefs[k]=v;try{storage.setItem('driftSort:'+k,v)}catch{}render()}
function ordered(rows,k){
 const pref=sortPrefs[k]||'original',key=pref.replace(/^-/,'')
 if(!pref||key==='original')return rows.slice()
 const get=x=>{
 switch(key){
 case 'quantity':return db.c.filter(c=>c.pid===x.id).length
 case 'count':return view60?x.assigned:assigned(x.id).length
 case 'times':return hist(x).length
 case 'status':return progress(x).status
 case 'labCost':return (+x.printFee||0)+(+x.scanFee||0)
 case 'cost':return cost(x)
 case 'digital':return x.digital||'待冲扫'
 case 'pub':return x.pub||'未发布'
 case 'price':return x.price==null||x.price===''?'':Number(x.price)
 default:return x[key]??''
 }}
 const coll=new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'})
 return rows.map(x=>[x,get(x)]).sort(([,a],[,b])=>a===''||b===''?Number(a==='')-Number(b===''):(pref.startsWith('-')?-1:1)*(typeof a==='number'&&typeof b==='number'?a-b:coll.compare(a,b))).map(([x])=>x)
}

const statuses=['活跃','待确认','暂停参与','已退出']
let yearFilter=''
function memberYears(m){
 return [...new Set((Array.isArray(m.years)?m.years:[]).map(String).filter(y=>/^\d{4}$/.test(y)))].sort().reverse()
}
function yearOptions(){
 const now=new Date().getFullYear()
 return [...new Set([String(now),String(now+1),...db.m.flatMap(memberYears),...db.p.map(p=>String(p.year||p.start||'').slice(0,4)),...Array.from({length:51},(_,i)=>String(2000+i))])].filter(y=>/^\d{4}$/.test(y))
}
function yearSelect(){
 return '<select id=yearPick aria-label="参与年份" onchange="yearFilter=this.value;list()">'+opts([['','全部参与年份'],['-','未标记年份'],...yearOptions().map(y=>[y,y+' 年'])],yearFilter)+'</select>'
}
function matchYear(m){
 const years=memberYears(m)
 return !yearFilter||(yearFilter==='-'?!years.length:years.includes(yearFilter))
}
function yearTags(m){
 const years=memberYears(m)
 return years.length?'<div class=yearTags aria-label="参与年份">'+years.map(y=>'<b>'+y+'</b>').join('')+'</div>':''
}
function yearEditor(m){
 const years=memberYears(m),now=new Date().getFullYear()
 const shown=[...new Set([...years,...[now-1,now,now+1].map(String)])].sort()
 return '<div class="wide yearEditor"><b>参与年份 · 可多选</b><div class=row id=yearChoices>'+shown.map(y=>yearBox(y,years.includes(y))).join('')+'<select aria-label="其他年份" onchange="addYear(this)">'+opts([['','其他年份'],...yearOptions().filter(y=>!shown.includes(y))])+'</select></div><small>加入日期和新选项目会勾选对应年份，手动取消优先。</small></div>'
}
function yearBox(y,on){return '<label><input type=checkbox name=years value="'+y+'" '+(on?'checked':'')+'> '+y+'</label>'}
function addYear(sel){
 if(!sel.value)return
 sel.insertAdjacentHTML('beforebegin',yearBox(sel.value,true))
 sel.selectedOptions[0].remove();sel.value=''
}
function editSelectedYears(){
 const members=[...document.querySelectorAll('.pick:checked')].map(x=>db.m[x.value])
 if(!members.length)return alert('请先勾选成员')
 modal('批量设置参与年份 · '+members.length+' 人','<p>'+members.map(m=>esc(m.name)).join('、')+'</p>'+fields(field('op','操作','add',[['add','添加年份'],['remove','移除年份']]),field('tagYear','参与年份',yearFilter&&yearFilter!=='-'?yearFilter:'',[['','请选择年份'],...yearOptions()],'required'))+'<p>仅更改所选年份，其他年份、活动项目和相机记录不受影响。</p>',v=>{
  for(const m of members){
   const tags=new Set(memberYears(m))
   if(v.op==='add')tags.add(v.tagYear);else tags.delete(v.tagYear)
   const excluded=new Set(m.excluded||[]);if(v.op==='add')excluded.delete(v.tagYear);else excluded.add(v.tagYear);m.excluded=[...excluded]
   m.years=[...tags].sort().reverse()
  }
 })
}
let statusFilter='',groupFilter='all',area='自动',showRoster=true,scope="*",detail=false;let db = fresh(),
  page = 0,
  pid = null,
  filter = "",
  layer = true,
  zoom = 1,
  search = "",
  draft;
try {
  db = JSON.parse(storage.getItem(key)) || db;
} catch {}
const project = () => db.p.find((p) => p.id === pid),
  member = (id) => db.m.find((m) => m.id === id),
  cams = () => db.c.filter((c) => c.pid === pid),
  people = () => db.m.filter((m) => m.projects.includes(pid)),
  hist = (m) => db.c.filter((c) => c.ids.includes(m.id)),
  route = (c) => view60 ? c.path.slice() : [
    originOf(c),
    ...stopsOf(c),
    c.lab,
    "重庆",
  ],
  legs = (c) =>
    route(c)
      .slice(1)
      .map((_, i) => c.legs[i] || {}),
  cost = (c) =>
    [
      c.price,
      c.printFee,
      c.scanFee,
      c.other,
      ...legs(c).map((l) => l.fee),
    ].reduce((a, b) => a + (+b || 0), 0);
function progress(c) {
  if(view60)return {status:c.status,i:c.status==='已回总部'?c.path.length-1:c.step,trans:false,city:c.path.join(' → ')||'—'}
  let a = legs(c),
    i = a.findIndex((l) => l.state != "已签收");
  if (i < 0) i = a.length;
  let l = a[i] || {},
    trans = l.state === "运输中",
    status =
      l.state === "异常"
        ? "物流异常"
        : trans
          ? "运输中"
          : i === a.length
            ? "已回总部"
            : i > stopsOf(c).length
              ? "冲扫店"
              : i
                ? "拍摄中"
                : stopsOf(c).length
                  ? "待发货"
                  : "待分配";
  return { i, trans, status, city: l.loc && trans ? l.loc : route(c)[i] };
}
const opts = (a, v) =>
    a
      .map((x) => {
        let [k, t] = Array.isArray(x) ? x : [x, x];
        return (
          '<option value="' +
          esc(k) +
          '" ' +
          (k == v ? "selected" : "") +
          ">" +
          esc(t) +
          "</option>"
        );
      })
      .join(""),
  btn = (t, fn, cls = "") =>
    view60&&!/^(go\(|mapScale\(|zoom=1;render\(\))/.test(fn)?"" :
    '<button type=button class="' +
    cls +
    '" onclick="' +
    fn +
    '">' +
    t +
    "</button>",
  field = (k, t, v = "", type = "text", extra = "") =>
    "<label>" +
    t +
    (Array.isArray(type)
      ? '<select name="' + k + '" ' + extra + ">" + opts(type, v) + "</select>"
      : '<input name="' +
        k +
        '" value="' +
        esc(v) +
        '" type="' +
        type +
        '" ' +
        extra +
        ">") +
    "</label>",
  cityF = (k,t,v)=>locationPicker(k,t,v),
  fee = (k, t, v) => field(k, t, v, "number", "min=0 step=0.01"),
  pill = (t) => "<span class=pill>" + esc(t) + "</span>",
  empty = "<p>暂无记录</p>",
  stats = (a) =>
    '<div class="grid stats">' +
    a
      .map(
        ([t, v]) =>
          "<section><small>" +
          t +
          "</small><strong>" +
          v +
          "</strong></section>",
      )
      .join("") +
    "</div>";
$("#towns").innerHTML = opts(Object.keys(cities));
