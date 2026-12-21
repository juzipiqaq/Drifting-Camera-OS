function mapView(a, full, share = false) {
  a=a.filter(located)
  let mode=share?"亚洲":full?area:a.some(c=>route(c).some(n=>asiaCities[n]&&cities[n][2]!=="台湾省"))?"亚洲":"中国";
  const hasUS=a.some(c=>route(c).some(isUS)||legs(c).some(l=>isUS(l.loc)))
  if(!full||share||area==='自动')mode=hasUS?'跨洋':full?'亚洲':mode
  if((full&&!share&&area==="自动")|| (hasUS||a.some(c=>route(c).some(simple)))&&(share||!full||area==="自动"))mode="世界"
  const unit=mode==='世界'?4:mode==='跨洋'?3:mode==='新加坡'?.017:mode==='日本'?.5:mode==='亚洲'?2.25:1;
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
      path = mapPath(c);const direct=!c.lab&&stopsOf(c).length;if(direct)path.splice(-2,1);
    path.forEach((n, i) => {
      let z = cities[n],
        b = cities[path[i + 1]];
      
      if(z&&b)b=[b[0]+Math.round((z[0]-b[0])/3600)*3600,b[1]];
      if (!z) return;
      let [x, y, p] = z;
      if (i <= r.i && (view60 || (i > 0 && i <= stopsOf(c).length))) {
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
          '" stroke-width="' + 2 + '" ' +
          (i >= r.i || direct&&i===path.length-2&&r.i<route(c).length-1
            ? 'stroke-dasharray="' + (5*unit)+' '+(4*unit)+'" opacity="' +
              (r.trans && i === r.i ? 1 : 0.68) +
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
      ? a.flatMap(c=>c.ids.map(id=>({...member(id),city:cameraAddress(c,id)?.city}))).filter(m=>!m.deleted)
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
        db.m.findIndex(x=>x.id===m.id) +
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
    '</g><use href="#mapTiles" x="-7200"/><use href="#mapTiles" x="7200"/><use href="#mapTiles" x="-3600"/><use href="#mapTiles" x="3600"/></svg></svg>';
  if(full&&!share)svg=svg.replace('660 610','660 396').replace('height="610"','height="396"')
  svg=svg.replace(/<path (?![^>]*vector-effect)/g,'<path vector-effect="non-scaling-stroke" ').replace(/stroke-width="[0-9.]+" stroke-dasharray="[^"]+"/g,'stroke-width="2" stroke-dasharray="6 5"')
  if (share) return svg.replace('overflow="visible"','overflow="hidden"');
  return (
    "<div class=map>" +
    svg +
    "</div><small>已到达成员站 · " +
    lit.size +
    " 个地区 / " +
    points.size +
    " 站点　｜　DataV / Natural Earth / dataofjapan · 内部路线示意</small>"
  );
}
function mapPage(a) {
  let s = selected().filter(located);
  return (
    '<header class=mapbar><select id=area onchange="area=this.value;zoom=1;render()">'+opts(["自动","世界","大洋洲","亚洲","中国","日本","新加坡","美国"],area)+'</select><select onchange="filter=this.value;render()">' +
    opts([["", "全部相机"], ...a.map((c) => [c.id, c.num+" · "+db.p.find(p=>p.id===c.pid).name])], filter) +
    "</select>"+(view60?"":"<label><input type=checkbox " +
    (layer ? "checked" : "") +
    ' onchange="layer=this.checked;render()"> 成员图层</label>') +
    "<div class=zoomset>"+btn("−", "mapScale(zoom-.5)") +
    btn("＋", "mapScale(zoom+.5)") +
    btn("复位","zoom=1;render()")+"</div>"+btn("导出脱敏路线图", "shareMap()", "primary")+btn("导出含姓名路线图","privateMap()") +
    "</header><div class=routeLayout><section>" +
    mapView(s, true) +
    "<p>🟡 拍摄　🟢 完成　🔵 在途最近城市</p><small>美日分区：黄为拍摄中，绿为已转寄或完成，灰为未到达；多台重叠时优先显示拍摄中。实线为签收段，虚线为运输或计划。海外位置仅为区域示意。非 GPS；城市缺失时不绘制对应线段。</small></section><section><h3>路线与进度</h3><div class=routeCards>" +
    s
      .map(
        (c) =>
          '<div class="routeCard '+(c.urgent?'rush':'')+'" style="--route:'+color(c)+'" '+(view60?'data-readonly="(':'onclick="editC(') +
          db.c.indexOf(c) +
          ')"><b style="color:' +
          color(c) +
          '">● ' +
          urgentTitle(c)+esc(c.num) +
          "</b>　" +
          badgeFor(progress(c).status) + "<div class=routeProject>"+esc(db.p.find(p=>p.id===c.pid).name)+"</div>"+
          "<p>" +
          esc(mapPath(c).filter((n,i,a)=>n&&n!==a[i-1]).join(" → ")) +
          "</p>" +
          (layer ? c.ids.map((i) => pill(member(i).name)).join(" ") : "") +
          "</div>",
      )
      .join("") +
    "</div></section></div>"
  );
}
function privateMap(){
 const a=selected().filter(located)
 D.innerHTML='<h2>导出含姓名路线图？</h2><p>本次导出 '+a.length+' 台相机的路线、站点与成员姓名，不含电话和详细地址。</p><p><b>SVG 文件没有加密。</b>请仅交给获授权的负责人，不要上传至公开仓库或发到群聊。使用后请妥善保管或删除。</p><label><input id=permit type=checkbox> 已确认导出范围和使用权限</label><br>'+btn('取消','D.close()')+' <button id=confirmExport disabled class=primary>确认导出含姓名路线图</button>'
 $('#permit').onchange=e=>$('#confirmExport').disabled=!e.target.checked
 $('#confirmExport').onclick=()=>{if($('#permit').checked){D.close();shareMap(true)}}
 D.showModal()
}
function located(c){if(view60)return c.path.some(n=>Object.hasOwn(cities,n));return [cameraAddress(c,c.ids[0])?.city,c.origin,c.manualCity].some(n=>Object.hasOwn(cities,n))}
function mapPath(c){if(view60)return route(c);
 const path=route(c)
 path[0]=c.origin||''
 if(!path[1]&&c.ids.length)path[1]=path[0]
 return path
}
