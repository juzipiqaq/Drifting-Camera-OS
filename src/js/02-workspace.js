function save() {
  db.rev++;
  try {
    localStorage.setItem(key, JSON.stringify(db));
  } catch {
    alert("本地保存失败，请立即导出工程备份。");
  }
  render();
}
function go(i,focus=false) {yearFilter=statusFilter="";showRoster=false; scope=focus?pid:"*"; if(i===0)detail=false;
  page = i;
  filter = search = "";
  zoom = 1;
  render();
}
function render() {
  if (!project()) pid = db.p[0]?.id;
  $("nav").innerHTML = [0,1,2,3,4,6,5,7,8]
    .map(i =>
      btn(
        "<b>" + icon(i) + "</b>" + tabs[i],
        "go(" + i + ")",
        page === i ? "on" : "",
      ),
    )
    .join("");
  $("#info").textContent =
    (db.demo ? "模拟工作区" : "本地工作区") + " · 保存计数 " + db.rev + "　非实时同步";
  let p = project(),
    a = scoped()?scopeCams():cams(),
    top =
      "<header><div><small>漂流相机　/　" +
      esc(scoped()&&scope==="*"?"所有项目":scope==="-"&&page===1?"未分配":p?.name || "工作区") +
      "</small><h1>" +
      tabs[page] +
      "</h1></div><div class=row>" +
      (page===1?yearSelect()+'<select id=statusPick aria-label="成员状态" onchange="statusFilter=this.value;list()">'+opts([["","全部状态"],...statuses.map(x=>[x,x])],statusFilter)+"</select>":"") + (scoped()?scopeSelect():p
        ? '<select onchange="pid=this.value;page?go(page):openProject(pid)">' +
          opts(
            sortedProjects().map((x) => [x.id, x.name]),
            pid,
          ) +
          "</select>"
        : "") +
      btn("＋ 新建项目", "editP()", "primary") +
      "</div></header>";
  if(page===8){$("main").innerHTML=changes();return}
  if(!page&&(!detail||!p)){
    $("main").innerHTML='<header><div><small>漂流相机　/　全部项目</small><h1>项目管理</h1></div>'+btn('＋ 新建项目','editP()','primary')+'</header>'+overview()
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
      "</small></div>" + poster(p)+
      btn("编辑项目", "editP(true)")+btn("删除项目","deleteProject()","danger") +
      "</header>" +
      stats([
        ["本项目相机", a.length],
        ["已分配成员", assigned(pid).length],
        ["正在拍摄", a.filter((c) => progress(c).status === "拍摄中").length],
        ["累计支出", money(a.reduce((s, c) => s + cost(c), 0))],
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
      rosterPanel() +
      "</section></div>";
  else if (page === 3) body = mapPage(a);
  else if (page === 5) body = finance(a);else if(page===7)body=analysisPage(a);
  else {
    let members = page === 1;
    body =
      '<header><form class=queryBar onsubmit="event.preventDefault();runQuery()"><input type=search id=queryInput aria-label="搜索" placeholder="搜索姓名、城市或编号" value="' +
      esc(search) +
      '" oninput="runQuery()"><button type=submit>搜索</button></form><div class=row>' +
      (members
        ? (scope!=="*"&&scope!=="-"?btn(showRoster?"只看已分配相机":"显示项目全员","showRoster=!showRoster;render()")+btn("增减项目成员","pool()"):"")+btn("全选当前结果","selectVisible()")+btn("批量设置年份","editSelectedYears()")+btn("批量删除档案","deleteSelected()","danger") +
          btn("＋ 新建成员", "editM()", "primary")
        : page === 2
          ? btn("＋ 新建相机", "chooseProject()", "primary")
          : "") +
      "</div></header><div id=list></div>";
  }
  if(page&&page!==5&&page<7&&(p||page===1))top+='<div class=sortbar>'+([2,4,6].includes(page)&&scope==='*'?sortControl(0):'')+sortControl(page)+'</div>'
  $("main").innerHTML = top + body;
  if(page===1)$("#list").insertAdjacentHTML("beforebegin","<p><small>项目可在档案中多选。按项目筛选时默认只看已分配相机的成员。</small></p>");if ($("#list")) list(); if(page===3&&$(".map"))panMap();
}
function cameraRows(a) {
  return (
    a
      .map((c) => {
        let r = progress(c);
        return (
          '<div class="row line" onclick="editC(' +
          db.c.indexOf(c) +
          ')"><div><b>' +
          esc(c.num) +
          "</b><br><small>" +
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
  const rows=ordered(visibleMembers().filter(matchYear).filter(m=>[m.name,m.nick,m.city,m.role,m.phone,m.wx,m.email,m.address,m.address2,m.province,m.grad,...memberYears(m),...m.projects.map(id=>projectBy(id)?.name),statusOf(m),...hist(m).map(c=>c.num)].join(" ").toLowerCase().includes(search.trim().toLowerCase())),1)
 const card=              (m) =>
                '<article onclick="editM(' +
                db.m.indexOf(m) +
                ')"><header><div class=row><input type="checkbox" aria-label="选择成员" class="pick" onclick="event.stopPropagation()" value="'+db.m.indexOf(m)+'">' +
                (m.img
                  ? '<img class=avatar src="' + esc(m.img) + '">'
                  : "<i>" + esc(m.name[0]) + "</i>") +
                "<b>" +
                esc(m.name) +
                "</b></div>" +
                memberFlag(m) +
                "</header>" +pill(m.role||"参与人员")+"　"+esc(phase(m))+"<br>" +
                esc(m.city) +
                " · " +
                ((!m.role||m.role==="参与人员")?grade(m):"团队成员") +
                " · " +
                hist(m).length +
                " 次<br><small>" +
                esc(m.nick || "未填昵称") + "</small>"+yearTags(m)+"<div class=tags>"+projectLabels(m)+"</div><small>" +
                "</small></article>"
 $("#list").innerHTML=statuses.filter(st=>!statusFilter||st===statusFilter).map(st=>{
 const group=rows.filter(m=>statusOf(m)===st)
 return group.length?'<section class="statusGroup"><header><div class=row>'+memberFlag(group[0])+'<small>'+group.length+' 人</small></div></header><div class=grid>'+group.map(card).join("")+'</div></section>':''
 }).join("")||empty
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
