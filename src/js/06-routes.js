function mapView(a, full, share = false) {
  let mode=share?"亚洲":full?area:a.some(c=>route(c).some(n=>asiaCities[n]&&cities[n][2]!=="台湾省"))?"亚洲":"中国";
  const unit=mode==='新加坡'?.017:mode==='日本'?.5:mode==='亚洲'?2.25:1;
  let lit = new Set(), finished=new Set(), shooting=new Set(),
    lines = "",
    dots = "",
    labels = [],
    seen = new Set(),
    points = new Set();
  function point(n, fill, t) {
    let z = cities[n];
    if (!z) return;
    let [x, y] = z;
    dots +=
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="' + (4.2*unit) + '" fill="' +
      fill +
      '" stroke="white" stroke-width="' + (1.2*unit) + '"><title>' +
      esc(t) +
      "</title></circle>";
    if (!seen.has(n)) {
      seen.add(n);
      labels.push([x, y, n]);
    }
  }
  for (let c of a) {
    let r = progress(c),
      path = route(c);if(!c.lab&&stopsOf(c).length)path=path.slice(0,-2);
    path.forEach((n, i) => {
      let z = cities[n],
        b = cities[path[i + 1]];
      if (!z) return;
      let [x, y, p] = z;
      if (i <= r.i && i > 0 && i <= stopsOf(c).length) {
        lit.add(p);
        if(i<r.i||i===r.i&&r.trans)finished.add(p)
        else if(i===r.i&&r.status==='拍摄中')shooting.add(p)
        points.add(n);
      }
      if (b)
        lines +=
          '<path d="M' +
          x +
          " " +
          y +
          "L" +
          b[0] +
          " " +
          b[1] +
          '" fill="none" stroke="' +
          color(c) +
          '" stroke-width="' + (2*unit) + '" ' +
          (i >= r.i
            ? 'stroke-dasharray="' + (5*unit)+' '+(4*unit)+'" opacity="' +
              (r.trans && i === r.i ? 1 : 0.36) +
              '"'
            : "") +
          "/>";
      point(
        n,
        i < r.i || (i===r.i&&r.trans&&i>0) || r.i === route(c).length - 1
          ? "#16aa77"
          : i === r.i && !r.trans && r.status === "拍摄中"
            ? "#ffbf26"
            : "#9aaabb",
        c.num + " · " + n,
      );
    });
    if (r.trans) point(r.city, "#1267ed", "在途 · " + r.city);
  }
  let marks =
    full && layer && !share
      ? db.m.filter(m=>!m.deleted && a.some(c=>c.ids.includes(m.id)))
      : [];
  for (let m of marks) {
    let z = cities[m.city];
    if (z)
      dots +=
        '<circle cx="' +
        z[0] +
        '" cy="' +
        z[1] +
        '" r="' + (7*unit) + '" fill="transparent" vector-effect="non-scaling-stroke" stroke="#526f95" onclick="editM(' +
        db.m.indexOf(m) +
        ')" style="cursor:pointer"><title>' +
        esc(m.name) +
        "</title></circle>";
  }
  let svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 610" style="width:' +
    100 +
    '%">' + geoStart(mode,lit,finished,shooting)+
    Object.entries(provinces)
      .map(
        ([n, d]) =>
          '<path d="' +
          d +
          '" fill="' +
          (lit.has(n) ? "#bfd9f9" : "#e1e9f0") +
          '" stroke="#fff" stroke-width=".65"><title>' +
          esc(n) +
          "</title></path>",
      )
      .join("") +
    '<path fill="none" stroke="#51687d" stroke-width="1.25" d="'+chinaLine+'"/>'+lines +
    dots +
    labels
      .map(
        ([x, y, n]) =>
          '<text x="' +
          (x + 5*unit) +
          '" y="' +
          (y - 5*unit) +
          '" font-size="' + (10*unit) + '" stroke="white" stroke-width="' + (2.5*unit) + '" paint-order="stroke" fill="#18344e">' +
          esc(n) +
          "</text>",
      )
      .join("") +
    "</svg></svg>";
  if (share) return svg;
  return (
    "<div class=map>" +
    svg +
    "</div><small>已到达成员站 · " +
    lit.size +
    " 个省级地区 / " +
    points.size +
    " 城市　｜　DataV / Natural Earth / dataofjapan · 内部路线示意</small>"
  );
}
function mapPage(a) {
  let s = selected();
  return (
    '<header class=mapbar><select id=area onchange="area=this.value;zoom=1;render()">'+opts(["亚洲","中国","日本","新加坡"],area)+'</select><select onchange="filter=this.value;render()">' +
    opts([["", "全部相机"], ...a.map((c) => [c.id, c.num+" · "+db.p.find(p=>p.id===c.pid).name])], filter) +
    "</select><label><input type=checkbox " +
    (layer ? "checked" : "") +
    ' onchange="layer=this.checked;render()"> 成员图层</label>' +
    "<div class=zoomset>"+btn("−", "mapScale(zoom-.5)") +
    btn("＋", "mapScale(zoom+.5)") +
    btn("复位","zoom=1;render()")+"</div>"+btn("导出脱敏路线图", "shareMap()", "primary") +
    "</header><div class=split><section>" +
    mapView(s, true) +
    "<p>🟡 拍摄　🟢 完成　🔵 在途最近城市</p><small>日本分区：黄为拍摄中，绿为已转寄或完成，灰为未到达；多台重叠时优先显示拍摄中。实线为签收段，虚线为运输或计划。非 GPS；城市缺失时不绘制对应线段。</small></section><section><h3>路线与进度</h3>" +
    s
      .map(
        (c) =>
          '<div class=line onclick="editC(' +
          db.c.indexOf(c) +
          ')"><b style="color:' +
          color(c) +
          '">● ' +
          esc(c.num) +
          "</b>　" +
          badgeFor(progress(c).status) + " "+esc(db.p.find(p=>p.id===c.pid).name)+
          "<p>" +
          esc(route(c).filter(Boolean).join(" → ")) +
          "</p>" +
          (layer ? c.ids.map((i) => pill(member(i).name)).join(" ") : "") +
          "</div>",
      )
      .join("") +
    "</section></div>"
  );
}
function shareMap() {
  let a = selected(),
    s = mapView(a, true, true)
      .replace("660 610", "660 " + (650 + a.length * 48))
      .replace(/<\/svg>$/, "");
  s +=
    '<rect y="610" width="660" height="' +
    (40 + a.length * 48) +
    '" fill="white"/><text x="16" y="630" font-size="13">漂流相机 · 每人按分配张数拍摄后转寄　｜　示意 · DataV / Natural Earth / dataofjapan</text>';
  a.forEach((c, i) => {
    s +=
      '<text x="16" y="' +
      (653 + i * 48) +
      '" fill="' +
      color(c) +
      '" font-size="12">' +
      esc(c.num + " · " + progress(c).status) +
      '</text><text x="16" y="' +
      (671 + i * 48) +
      '" font-size="11">' +
      esc(
        [
          originOf(c)||"商家",
          ...stopsOf(c).map(
            (id, j) =>
              "第" +
              (j + 1) +
              "站 " +
              id +
              (c.type === "常规" ? " (9张)" : ""),
          ),
          "冲扫返图",
          "底片回重庆",
        ].join(" → "),
      ) +
      "</text>";
  });
  download("漂流路线.svg", s + "</svg>", "image/svg+xml");
}
