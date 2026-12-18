function editM(i) {
  let m = db.m[i] || { id: uid(), projects: page===0&&detail&&pid?[pid]:[] },
    h = hist(m),
    dates = h
      .map((c) => c.assigned || c.date)
      .filter(Boolean)
      .sort();
  modal(
    "成员档案",
    "<small>首次分配 " +
      esc(dates[0] || "—") +
      " · " +
      h.length +
      " 次 · " +
      grade(m) +
      " · " +
      esc(state(m)) +
      "</small><p>" +
      esc(h.map((c) => c.num).join(" / ")) +
      '</p><textarea id=paste placeholder="粘贴：张三 13800000000 浙江省杭州市…"></textarea>' +
      btn("识别收件信息", "parseText(false)")+'<small id=hint aria-live=polite>　识别后请核对红星必填项</small>' +
      fields(
        req("name", star("姓名"), m.name),
        field("nick", "微信昵称", m.nick),
        req("wx", star("微信号"), m.wx),
        field("phone",star("手机号"),m.phone,"tel",'required pattern=".*[0-9].*" autocomplete="tel"'),
        field("email", "邮箱", m.email, "email"),
        field(
          "grad",
          "毕业年份（8 月升年级）",
          m.grad,
          "number",
          "min=1990 max=2100",
        ),
        '<div class=wide>'+field('country',star('国家'),countryOf(m.province||cities[m.city]?.[2]),countryList,'required onchange="setRegions()"')+'</div>',
        field("province",star("省份 / 都道府县 / 地区"),"",[],'required onchange="setCities()"'),
        field("city",star("城市"),"",[], "required"),
        '<div class=wide>'+req("address",star("地址第一行 · 区县、街道及门牌号"),m.address)+'</div>',
        '<div class=wide>'+field("address2","地址第二行 · 楼栋、单元、房间号（选填）",m.address2)+'</div>',
        field("role","成员类别",m.role||"参与人员",["参与人员","负责老师","负责人"]),field("override", "成员状态", m.override, [
          ["", "自动"],
          "活跃",
          "待确认",
          "暂停参与",
          "已退出",
        ]),
        yearEditor(m),upload,
      ) +
      projectChoices(m)+field("note", "备注", m.note),
    async (v,f) => {
      v.years=f.getAll("years")
      const chosen=f.getAll("membership")
      delete v.membership
      checkBindings(m,chosen)
      v.projects=chosen
      for(const k of ["name","phone","wx","address","address2"])v[k]=v[k].trim();
      if(v.country!==countryOf(v.province)||cities[v.city]?.[2]!==v.province)throw Error("请核对省份与城市");
      if (v.city && !Object.hasOwn(cities, v.city))
        throw Error("请选择城市列表中的地级市");
      if (
        h.length &&
        m.city !== v.city &&
        !confirm("更改城市将更新已关联的路线，继续？")
      )
        return false;
      v.img = await picture($("#photo").files[0], m.img);
      Object.assign(m, v);
      if (i == null){db.m.push(m);if(page===1){scope="*";yearFilter=statusFilter=search=""}}
    },
  );
setRegions(m.province||cities[m.city]?.[2],m.city);memberTabs(m);
if(i!=null&&!m.deleted) D.querySelector("form").insertAdjacentHTML("beforeend",btn("删除全局档案","removeMembers([db.m["+i+"]])","danger"));
}
function parseText(order) {
  let t = $("#paste").value,
    f = D.querySelector("form").elements;
  function put(k, x) {
    if (x) f.namedItem(k).value = x;
  }
  if (order) {
    put("order", t.match(/(?:订单号|订单编号)[:：\s]*(\w+)/)?.[1]);
    put("date", t.match(/20\d\d-\d\d-\d\d/)?.[0]);
    put("price", t.match(/(?:单价|实付|¥|￥)[:：¥￥\s]*([\d.]+)/)?.[1]);
    alert("请核对日期及单价，整单实付不一定是单台价格。");
    return;
  }
  const phone=t.match(/(?:\+?86[ -]?)?1[3-9]\d[ -]?\d{4}[ -]?\d{4}/)?.[0],
    email=t.match(/[\w.%-]+@[\w.-]+\.\w+/)?.[0],
    wx=t.match(/(?:微信号?|WeChat)\s*[:：]?\s*([\w-]+)/i),
    name=t.match(/(?:收件人|收货人|姓名)\s*[:：]?\s*([\u4e00-\u9fff·]{2,5}?)(?=\s|[,，;；]|电话|手机|1\d|$)/)?.[1]||
      t.match(/^\s*([\u4e00-\u9fff·]{2,5})(?=[，,\s]*(?:\+?86)?1[3-9])/u)?.[1]
  put('name',name);put('phone',phone?.replace(/[ -]/g,''));put('email',email);put('wx',wx?.[1])
  let rest=t.replace(wx?.[0]||'','').replace(email||'','').replace(phone||'','').replace(name||'','')
    .replace(/收货地址|收件地址|所在地区|详细地址|收件人|收货人|姓名|联系电话|手机号码?|手机|电话|地址|邮箱|[:：]/g,' ').trim()
  const sep=/^[\s,，;；、/\-]+/
  rest=rest.replace(sep,'').replace(/^中国\s*/,'')
  rest=rest.replace(/^日本\s*/,'').replaceAll('臺','台').replaceAll('縣','县').replaceAll('灣','湾').replaceAll('東','东').replaceAll('義','义').replaceAll('園','园').replaceAll('県','县').replaceAll('飛騨高山','高山').replaceAll('飞驒高山','高山').replaceAll('東京都','东京都')
  const jp=Object.keys(japan).find(n=>rest.startsWith(n.slice(5)))
  if(jp)rest=jp+rest.slice(jp.slice(5).length)
  let prov=regions.find(p=>rest.startsWith(p))
  if(!prov)prov=regions.find(p=>{let k=shortRegion(p);return rest.startsWith(k)&&!rest.startsWith(k+'市')})
  if(prov)rest=rest.slice(rest.startsWith(prov)?prov.length:shortRegion(prov).length).replace(sep,'')
  let city=Object.keys(cities).filter(n=>regions.indexOf(n)<0&&(!prov||cities[n][2]===prov)&&rest.startsWith(n)).sort((a,b)=>b.length-a.length)[0]
  if(city){prov=cities[city][2];rest=rest.slice(city.length).replace(/^市/,'').replace(sep,'')}
  if(prov){el('country').value=countryOf(prov);setRegions(prov,city)}
  const parts=rest.split(/[\n；;]+/).map(x=>x.trim()).filter(Boolean)
  if(parts.length){put('address',parts[0]);el('address2').value=parts.slice(1).join(' ')}
  $('#hint').textContent=prov&&el('city').value?'　已匹配省市，请核对地址后保存。':'　省市未完整匹配，请手动选择。'
}
cities["高山"]=asiaCities["高山"]=[642.5,214.32,"日本 · 岐阜县"]
const regions=[...Object.keys(provinces).filter(Boolean),...Object.keys(japan).sort(),"新加坡共和国"]
function star(label){return label+' <span style="color:#d02739">*</span>'}
function shortRegion(p){return p.replace(/壮族自治区|回族自治区|维吾尔自治区|自治区|省|市|特别行政区/,'')}
const countryList=['中国','日本','新加坡']
function countryOf(p){return p?.startsWith('日本 · ')?'日本':p==='新加坡共和国'?'新加坡':'中国'}
function regionOptions(country,p){
 const rs=regions.filter(v=>countryOf(v)===country)
 return opts([['','请选择地区'],...rs.map(v=>[v,v.replace('日本 · ','')])],p||(rs.length===1?rs[0]:''))
}
function townOptions(p,selected,auto=false){
 let ns=Object.keys(cities).filter(n=>cities[n][2]===p&&n!==p)
 if(p&&!ns.length)ns=[p]
 return opts([['','请选择城市'],...ns.map(n=>[n,n==='高山'?'高山市（飞驒高山）':p==='台湾省'&&!n.endsWith('县')?n+'市':n])],selected||(auto&&ns.length===1?ns[0]:''))
}
function setRegions(p,city){
 el('province').innerHTML=regionOptions(el('country').value,p)
 setCities(city)
}
function setCities(selected){el('city').innerHTML=townOptions(el('province').value,selected,true)}
function locationPicker(k,t,v){
 const p=cities[v]?.[2],country=countryOf(p)
 return '<div class="wide geoPicker"><b>'+t+'</b><div class=geoRow><select aria-label="'+t+' · 国家" onchange="geoChange(this,0)">'+opts(countryList,country)+'</select><select aria-label="'+t+' · 地区" onchange="geoChange(this,1)">'+regionOptions(country,p)+'</select><select aria-label="'+t+' · 城市" name="'+k+'" onchange="geoChange(this,2)">'+townOptions(p,v)+'</select></div></div>'
}
function geoChange(node,step){
 const [country,region,city]=node.parentNode.querySelectorAll('select')
 if(!step)region.innerHTML=regionOptions(country.value)
 if(step<2)city.innerHTML=townOptions(region.value,'',true)
 if(city.name==='manualCity')updateCityCode()
}
function code(type,suffix="XX") {
  let p = project(),
    prefix =
      (p.year||p.start).slice(2, 4) + { 常规: p.code, 外派: "EX"+suffix, 测试: "TEST" }[type];
  for (let i = 1; ; i++) {
    let n = prefix + String(i).padStart(3, "0");
    if (!db.c.some((c) => c.num === n)) return n;
  }
}
const el = (k) => D.querySelector("form").elements.namedItem(k);
