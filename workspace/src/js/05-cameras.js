function editC(i) { if(db.c[i])pid=db.c[i].pid;
  let c = db.c[i] || {
    id: uid(),
    pid,
    num: code(projectType()),
    date: today(),
    model: models[0],
    type: projectType(),
    ids: [],
    legs: [],
  };
  draft = c;D.routeSlots={...c.addressSlots};
  modal(
    "相机档案 · " + esc(project().name)+(project().theme?'<small class=themeLine>'+esc(project().theme)+'</small>':''),
    '<div id=base><div class="fields camAlert">'+field("note","备注",c.note)+'<label class=starOnly><input type=checkbox name=urgent '+(c.urgent?'checked':'')+'> 加急处理</label></div><details>' + "<summary>粘贴淘宝订单文字</summary><textarea id=paste></textarea>" +
      btn("识别订单", "parseText(true)") +
      "</details>" +
      fields(
        field(
          "type",
          "用途",
          c.type,
          [projectType()],
          'onchange="changeType()"',
        ),
        req("num", "内部编号（可改）", c.num),
        field(
          "model",
          "相机型号",
          c.model,
          [...new Set([...models, ...db.c.map(x=>x.model),...Object.keys(db.images||{})].filter(Boolean))],
          'onchange="preview()" required',
        ),
        upload + "<div id=pic></div>",
        field("date", "采购日期", c.date, "date"),
        fee("price", "单台采购价 ¥", c.price),
        field("order", "订单编号", c.order),
        field("assigned", "成员分配日期", c.assigned, "date"),
        cityF("origin", "起始城市", originOf(c)),
        cityF("manualCity","指定首站城市（地图优先使用首位成员地址）",c.manualCity),
        (c.type==="外派"?field("suffix","EX 后两位 · 城市缩写",c.suffix||c.num.match(/^\d{2}EX([A-Z]{2})/)?.[1]||"XX","text",'required pattern="[A-Za-z]{2}" maxlength=2 oninput="updateCityCode(true)"'):""),
        cityF("lab", "冲扫店城市", c.lab),
      ) +
      "</div><div id=move><div id=flow59></div><h3>拍摄顺序</h3><div class=row>" +
      btn("推荐分配", "autoPlan()") +
      btn("＋ 增加一站", "addStop()") +
      btn("移除末站", "removeStop()") +
      "</div><small>★ 微信主动报名优先，同级按距离推荐；跳过无城市、已分配、暂停及退出成员；保存前可调整。</small><div id=stops></div><h3>物流 · 手动更新</h3><div id=ship></div></div><div id=film><h3>Film Lab · 冲扫与返图</h3>" +
      fields(
        field("store", "冲扫店名", c.store),
        field("digital", "电子素材", c.digital, [
          "待冲扫",
          "冲扫中",
          "已返图",
          "已归档",
        ]),
        fee("printFee", "冲洗费 ¥", c.printFee),
        fee("scanFee", "扫描费 ¥", c.scanFee),
        field("link", "电子素材链接", c.link)+'<div id="asset59">'+asset59(c.link)+'</div>',
        fee("other", "其他支出 ¥", c.other),
        field("valid", "有效照片数", c.valid, "number", "min=0"),
        field("frames", "总张数", c.frames || 27, "number", "min=1"),
      ) +
      "</div><div id=publish><h3>作品发布</h3>" +
      fields(
        field("pub", "进度", c.pub, ["未发布", "整理中", "待发布", "已发布"]),
        field("channel", "平台", c.channel || "小红书"),
        field("post", "发布链接", c.post),
        field("posted", "发布日期", c.posted, "date"),
      ) +
      "</div>",
    async (v) => {
      if (db.c.some((x) => x.id !== c.id && x.num === v.num.trim()))
        throw Error("相机编号重复");
      v.urgent=!!v.urgent;v.num = v.num.trim();
      if (+v.valid > +v.frames) throw Error("有效张数不能超过总张数");
      let ids = choices().filter(Boolean);
      if (new Set(ids).size !== ids.length)
        throw Error("同一台相机不能重复安排成员");
      if (v.type === "常规" && ids.length > 3) throw Error("常规漂流最多三人");
      let ls = readLegs();
      for (let k = 0; k < ls.length; k++) {
        let l = ls[k];
        if (k && ls[k - 1].state !== "已签收" && l.state !== "待寄出")
          throw Error("请先确认上一段已签收");
        if (l.loc && !Object.hasOwn(cities, norm(l.loc)))
          throw Error("物流城市请从列表选择");
        l.loc = norm(l.loc);
      }
      for (let k of ["origin", "lab","manualCity"]) {
        v[k] = norm(v[k]);
        if (v[k] && !Object.hasOwn(cities, v[k]))
          throw Error("请选择列表内城市");
      }
      if(v.suffix)v.suffix=v.suffix.toUpperCase();
      if (!ids.length && !v.manualCity && ls.some((l) => l.state !== "待寄出"))
        throw Error("请先分配成员");
      if (!v.assigned && ids.length) v.assigned = today();
      let img = await picture($("#photo").files[0]);
      if (img) db.images[v.model] = img;
      v.addressSlots=Object.fromEntries(ids.map(id=>[id,D.routeSlots[id]||member(id)?.currentSlot||1]));
      Object.assign(c, v, { ids, legs: ls });
      if (i == null) db.c.push(c);
      filter = "";
    },
  );
  showStops(
    c.ids.concat(
      Array(Math.max(0, (c.type === "常规" ? 3 : 1) - c.ids.length)).fill(""),
    ),
  );
  D.querySelector("form").addEventListener("input",paintFlow59);
  preview();
  const parts=['base','move','film','publish'].map(id=>$('#'+id))
  parts[0].insertAdjacentHTML('beforebegin','<div class=camTabs>'+['基本信息','拍摄与物流','冲扫与返图','发布'].map((t,k)=>btn(t,'camTab('+k+')')).join('')+'</div>')
  D.querySelector('form').addEventListener('invalid',e=>{let n=parts.findIndex(x=>x.contains(e.target));if(n>=0){camTab(n);let d=e.target.closest("details");if(d)d.open=true}},true)
  camTab(page===4||page===7?2:page===6?3:page===2&&i!=null?1:0)

if(i!=null) D.querySelector("form").insertAdjacentHTML("beforeend",btn("删除相机","deleteCam("+i+")","danger"));
}
function preview() {
  $("#pic").innerHTML = cameraPic({ model: el("model").value });
}
function choices() {
  return [...D.querySelectorAll(".stop")].map((s) => s.value);
}
function changeType() {
  let t = el("type").value;
  el("num").value = code(t);
  let a = choices().filter(Boolean);
  while (a.length < (t === "常规" ? 3 : 1)) a.push("");
  showStops(a);
}
function addStop() {
  showStops([...choices(), ""]);
}
function removeStop() {
  showStops(choices().slice(0, -1));
}
function showStops(a) {
  $("#stops").innerHTML = a
    .map(
      (id, i) =>
        '<div class="row route"><b>0' +
        (i + 1) +
        '</b><select class=stop onchange="shipping()">' +
        opts(
          [
            ["", "选择成员"],
            ...people().sort(priority).concat(db.m.filter(m=>m.deleted&&draft.ids.includes(m.id))).map((m) => [
              m.id,
              (m.signup==='是'?'★ ':'')+m.name + " · " + (m.city||'地址未确认') + " · " + state(m),
            ]),
          ],
          id,
        ) +
        "</select></div>",
    )
    .join("");
  shipping();
}
function autoPlan() {
  let a = choices(),
    used = cams()
      .filter((c) => c !== draft)
      .flatMap((c) => c.ids),
    pool = people().filter(m=>!m.role||m.role==="参与人员").filter(
      (m) =>
        cities[m.city] &&
        !used.includes(m.id) &&
        !["暂停参与", "已退出", "待确认"].includes(m.override),
    ),
    from = cities[norm(el("manualCity").value)] || cities[norm(el("origin").value)] || cities["重庆"];
  if (!pool.length) return alert("没有可推荐的未分配成员");
  let dist = (m) =>
    Math.hypot(cities[m.city][0] - from[0], cities[m.city][1] - from[1]);
  showStops(
    a.map(() => {
      pool.sort((x, y) => priority(x,y)||dist(x) - dist(y));
      let m = pool.shift();
      if (m) from = cities[m.city];
      return m?.id || "";
    }),
  );
}
function readLegs() {
  return [...D.querySelectorAll(".leg")].map((d) =>
    Object.fromEntries(
      [...d.querySelectorAll("[data-k]")].map((x) => [x.dataset.k, x.value]),
    ),
  );
}
function shipping() {
  addressOptions();
  let box = $("#ship"),
    ids = choices().filter(Boolean),
    names = [draft.type==="外派"?"外派起点":"商家", ...ids.map((i) => member(i)?.name||el("manualCity").value), "冲扫店", "重庆总部"],
    keys = (a) =>
      ["shop", ...a, "lab"].map((x, i) => x + "_" + [...a, "lab", "hq"][i]),
    old = box.dataset.ids ? JSON.parse(box.dataset.ids) : [...draft.ids],
    data = box.dataset.ids ? readLegs() : draft.legs;
  if(!ids.length&&el("manualCity").value){ids.push("manual");names.splice(1,0,el("manualCity").value)}
  if(!old.length&&draft.manualCity&&!box.dataset.ids)old.push("manual")
  const cache=box.routeCache??=new Map()
  keys(old).forEach((key,i)=>{if(data[i])cache.set(key,data[i])})
  box.dataset.ids = JSON.stringify(ids);
  box.innerHTML =
    keys(ids)
      .map((k, i) => {
        let l = cache.get(k) || {};
        return (
          "<details class=leg><summary>" +
          esc(names[i] + " → " + names[i + 1]) +
          "　" +
          badgeFor(l.state || "待寄出") +
          " " +
          esc(l.no) +
          "</summary>" +
          fields(
            field("co", "快递公司", l.co),
            field("no", "运单号", l.no)+'<button type=button onclick="copy59(this)">复制运单号</button>',
            field("state", "状态", l.state, [
              "待寄出",
              "运输中",
              "已签收",
              "异常",
            ]),
            cityF("loc", "最新途经城市", l.loc),
            field("sent", "寄出", l.sent, "date"),
            field("got", "签收", l.got, "date"),
            fee("fee", "运费 ¥", l.fee),
          ).replaceAll("name=", "data-k=") +
          "</details>"
        );
      })
      .join("") +
    "<small>变更拍摄顺序会移除不再匹配的运单。末段为机身及底片回寄。</small>";
  paintFlow59()
}
const color = (c) =>
    colors[db.c.indexOf(c)] ||
    "hsl(" + ((db.c.indexOf(c) * 137.5) % 360) + ",65%,45%)",
  selected = () => scopeCams().filter((c) => !filter || c.id === filter);
