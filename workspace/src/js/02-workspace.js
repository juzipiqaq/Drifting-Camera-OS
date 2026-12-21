function save() {
  if(view60)return;
  changed056=true;
  for(const m of db.m)if(!m.deleted&&participated(m))m.everJoined=true;db.rev++;
  try {
    storage.setItem(key, JSON.stringify(db));
    cloudPort?.postMessage({draft:JSON.stringify(db),manualOnly});
  } catch {
    alert("临时保存失败，请导出工程。");
  }
  render();
}
function go(i,focus=false) {if(view60&&![0,2,3,4,6,8].includes(i))return;onlyStar=false;yearFilter=statusFilter="";showRoster=true; scope=focus?pid:"*"; if(i===0)detail=false;
  page = i;
  filter = search = "";
  zoom = 1;
  render();
}
function render() {
  cloudPort?.postMessage({section:page});
  for(const m of db.m)if(participated(m))m.everJoined=true;
  if (!project()) pid = db.p[0]?.id;
  $("nav").innerHTML = (view60?[0,2,3,4,6,8]:[0,1,2,3,4,6,5,7,8])
    .map(i =>
      btn(
        "<b>" + icon(i) + "</b>" + tabs[i],
        "go(" + i + ")",
        page === i ? "on" : "",
      ),
    )
    .join("");
  $("#info").textContent =
    "当前草稿 · 修改计数 " + db.rev + "　请手动保存到云端";
  let p = project(),
    a = scoped()?scopeCams():cams(),
    top =
      "<header><div><small>漂流相机　/　" +
      esc(scoped()&&scope==="*"?"所有项目":scope==="-"&&page===1?"未分配":p?.name || "工作区") +
      "</small><h1>" +
      tabs[page] + (page===1?'<span id=rosterCount aria-live=polite></span>':"") +
      "</h1></div><div class=row>" +
      (page===1?'<label class=starOnly><input type=checkbox id=starFilter '+(onlyStar?'checked':'')+' onchange="onlyStar=this.checked;runQuery()"> 仅看星标</label>'+yearSelect()+'<select id=statusPick aria-label="成员状态" onchange="statusFilter=this.value;list()">'+opts([["","全部状态"],...statuses.map(x=>[x,x])],statusFilter)+"</select>":"") + (scoped()?scopeSelect():p
        ? '<select onchange="pid=this.value;page?go(page):openProject(pid)">' +
          opts(
            sortedProjects().map((x) => [x.id, x.name]),
            pid,
          ) +
          "</select>"
        : "") +
      btn("＋ 新建项目", "editP()", "primary") +
      "</div></header>";
  if(view60&&!db.p.length&&page!==8){$("main").innerHTML="<h1>"+tabs[page]+"</h1><section>暂无获授权的项目</section>";return}
  if(page===8){$("main").innerHTML=changes()+rosterTools();return}
  if(!page&&(!detail||!p)){
    $("main").innerHTML='<header><div><small>漂流相机　/　全部项目</small><h1>项目管理</h1></div>'+btn('＋ 新建项目','editP()','primary')+'</header>'+overview()+rosterTools()
    return
  }
  let body = "";
  if (!p && page!==1) body = "<section>从新建一个季度项目开始。</section>";
  else if (!page)
    body =
      btn('‹ 全部项目','go(0)')+heroStart(p)+'<header class=projectTitle><div><h2>'+esc(p.name)+'　' +
      esc(p.theme) +
      "</h2><small>" +
      esc(p.start) +
      " — " +
      esc(p.end) +
      "</small>"+projectNote(p)+"</div>" + poster(p)+
      btn("编辑项目", "editP(true)")+btn("删除项目","deleteProject()","danger") +
      "</header>" +
      stats([
        ["项目总人数",view60?p.members:projectSize(pid)],["已分配人数",view60?p.assigned:assigned(pid).length],["本项目相机数",a.length],
        ["正在拍摄", a.filter((c) => progress(c).status === "拍摄中").length],
        ["累计支出", view60?"—":money(a.reduce((s, c) => s + cost(c), 0))],
      ]) +
      "</div>" + "<div class=split><section><header><h3>漂流足迹</h3>" +
      btn("展开地图 ↗", "go(3,true)") +
      "</header>" +
      mapView(a, false) +
      "</section><section><header><h3>相机动态</h3>" +
      btn("＋ 相机", "editC()") +
      "</header>" +
      cameraRows(a) +
      "<br>" +
      (view60?"<hr><h3>项目成员</h3><small>无权查看成员名单</small>":rosterPanel()) +
      "</section></div>";
  else if (page === 3) body = mapPage(a);
  else if (page === 5) body = finance(a);else if(page===7)body=analysisPage(a);
  else {
    let members = page === 1;
    body =
      '<header><form class=queryBar onsubmit="event.preventDefault();runQuery()"><input type=search id=queryInput aria-label="搜索" placeholder="搜索城市、编号或关键词" value="' +
      esc(search) +
      '" oninput="runQuery()"><button type=submit>搜索</button></form><div class=row>' +
      (members
        ? (scope!=="*"&&scope!=="-"?btn(showRoster?"只看已分配相机":"显示项目全员","showRoster=!showRoster;render()")+btn("增减项目成员","pool()"):"")+btn("全选当前结果","selectVisible()")+btn("批量设置年份","editSelectedYears()")+btn("批量删除档案","deleteSelected()","danger") +
          btn("下载导入模板（Skill）","downloadSkill()")+btn("批量导入","bulkEntry()")+btn("导出 Excel","exportRoster()")+btn("＋ 新建成员", "editM()", "primary")
        : page === 2
          ? btn("＋ 新建相机", "chooseProject()", "primary")
          : "") +
      "</div></header><div id=list></div>";
  }
  if(page&&page!==5&&page<7&&(p||page===1))top+='<div class=sortbar>'+([2,4,6].includes(page)&&scope==='*'?sortControl(0):'')+sortControl(page)+'</div>'
  $("main").innerHTML = top + body + rosterTools();
  if(page===1)$("#list").insertAdjacentHTML("beforebegin","<p><small>项目可在档案中多选。项目筛选按成员的项目标签匹配，含未分配相机的成员。</small></p>");if ($("#list")) list(); if(page===3&&$(".map"))panMap();
}
function cameraRows(a) {
  return (
    a
      .map((c) => {
        let r = progress(c);
        return (
          '<div class="row line '+(c.urgent?'rush':'')+'" '+(view60?'data-readonly="(':'onclick="editC(') +
          db.c.indexOf(c) +
          ')"><div><b>' +
          urgentTitle(c)+esc(c.num) +
          "</b>"+noteBlock(c)+"<br><small>" +
          esc(c.model) +
          " · " +
          esc(r.city) +
          "</small></div><span class=right>" +
          badgeFor(r.status) +
          "</span></div>"
        );
      })
      .join("") || empty
  );
}
function statusOf(m){return statuses.includes(m.override)?m.override:hist(m).some(inScope)?"活跃":"待确认"}
function memberFlag(m){
 const st=statusOf(m)
 const cl=({"活跃":"active","待确认":"pending","暂停参与":"paused","已退出":"left"})[st]||"left"
 return '<span class="memberFlag '+cl+'">'+esc(st)+'</span>'
}
function state(m){return m.override||phase(m)}
function phase(m) {
  let h = hist(m);
  return (
    (h.some(
      (c) =>
        inScope(c) && c.ids[progress(c).i - 1] === m.id && progress(c).status === "拍摄中",
    )
      ? "拍摄中"
      : h.some(inScope)
        ? "已分配"
        : "待分配")
  );
}
function grade(m) {
  if(m.fixed?.includes("level")&&m.level)return "Grade "+esc(m.level);
  let d = new Date(),
    n = 12 + d.getFullYear() + (d.getMonth() >= 7 ? 1 : 0) - m.grad;
  return !m.grad
    ? "毕业年份待填"
    : n > 12
      ? "已毕业"
      : n > 0
        ? "Grade " + n
        : "未入学";
}
function runQuery(){search=$('#queryInput').value;list()}
function list() { if([2,4,6].includes(page))return grouped();
  const rows=filteredRoster();$("#rosterCount").textContent=rows.length+" / "+db.m.filter(m=>!m.deleted).length+" 人"
 const card=              (m) =>
                '<article onclick="editM(' +
                db.m.indexOf(m) +
                ')"><header><div class=row><input type="checkbox" aria-label="选择成员" class="pick" onclick="event.stopPropagation()" value="'+db.m.indexOf(m)+'">' +
                (m.img
                  ? '<img class=avatar src="' + esc(m.img) + '">'
                  : "<i>" + esc(m.name[0]) + "</i>") +
                '<span class=memberName><b>'+esc(m.name)+'</b><small>'+esc(m.nick?.trim()||"未填昵称")+'</small></span></div>'+
                starButton(m) +
                "</header>" +memberFlag(m)+" "+pill(m.role||"参与人员")+"<br>" +
                esc(locationName(m)) + (m.otherAddress?.country?" · 现用地址"+(m.currentSlot===2?"二":"一"):"") +
                " · " +
                ((!m.role||m.role==="参与人员")?grade(m):"团队成员") +
                " · " +
                hist(m).length +
                " 次"+noteBlock(m)+entryTags(m)+missingInfo(m)+yearTags(m)+"<div class=tags>"+projectLabels(m)+"</div><small>" +
                "</small></article>"
 const topStars=rows.filter(m=>m.starred)
 const stars=topStars.length?'<section class="statusGroup stars"><header><b>★ 星标提醒　'+topStars.length+' 人</b></header><div class=grid>'+topStars.map(card).join('')+'</div></section>':''
 $("#list").innerHTML=stars+statuses.filter(st=>!statusFilter||st===statusFilter).map(st=>{
 const group=rows.filter(m=>!m.starred&&statusOf(m)===st)
 return group.length?'<section class="statusGroup"><header><div class=row>'+memberFlag(group[0])+'<small>'+group.length+' 人</small></div></header><div class=grid>'+group.map(card).join("")+'</div></section>':''
 }).join("")||empty;sizeRoster()
}
function cameraPic(c) {
  return db.images[c.model]
    ? '<img style="height:72px;display:block" src="' +
        esc(db.images[c.model]) +
        '">'
    : '<svg style="width:110px" viewBox="0 0 130 78"><rect x="3" y="7" width="120" height="64" rx="12" fill="#222b33"/><path fill="' +
        (c.model.includes("乐凯") ? "#da7440" : "#14986f") +
        '" d="M19 7H88V71H19Z"/><circle cx="53" cy="41" r="23" fill="#10191e" stroke="#667781" stroke-width="3"/><circle cx="53" cy="41" r="10" fill="#243e56"/><circle cx="50" cy="37" r="3" fill="white"/><rect x="83" y="14" width="33" height="15" rx="3" fill="#e1e7ee"/></svg>';
}
function modal(title, body, submit) {
  D.innerHTML =
    "<form><header><h2>" +
    title +
    "</h2><div>" +
    btn("取消", "D.close()") +
    " <button class=primary>保存</button></div></header>" +
    body +
    "</form>";
  D.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    try {
      let f = new FormData(e.target),
        v = Object.fromEntries(f);
      if ((await submit(v, f)) === false) return;
      D.close();
      save();
    } catch (err) {
      alert(err.message);
    }
  };
  D.showModal();
  D.scrollTop = 0;
}
const fields = (...a) => "<div class=fields>" + a.join("") + "</div>",
  req = (k, t, v) => field(k, t, v, "text", 'required pattern=".*\\S.*"'),
  norm = (s) => s.trim().replace(/市$/, "");

function filteredRoster(){return ordered(visibleMembers().filter(m=>!onlyStar||m.starred).filter(m=>!statusFilter||statusOf(m)===statusFilter).filter(matchYear).filter(m=>[m.name,m.nick,m.note,...Object.values(addressData(m.otherAddress)),m.usCity,m.zip,locationName(m),m.country,m.city,m.role,m.phone,m.wx,m.email,m.address,m.address2,m.province,m.grad,...memberYears(m),...m.projects.map(id=>projectBy(id)?.name),statusOf(m),...hist(m).map(c=>c.num)].join(" ").toLowerCase().includes(search.trim().toLowerCase())),1)}
