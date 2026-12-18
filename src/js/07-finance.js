function finance(a) {
  let b = a
      .filter((c) => c.price !== "" && c.price != null)
      .sort((x, y) => x.date.localeCompare(y.date)),
    max = Math.max(1, ...b.map((c) => +c.price)),
    sum = (f) => a.reduce((s, c) => s + f(c), 0),
    xy = (c, i) => [
      40 + (i * 620) / Math.max(1, b.length - 1),
      165 - (c.price / max) * 125,
    ],
    total = sum(cost);
  return (
    stats([
      [scope==="*"?"所有项目总支出":"项目总支出", money(total)],
      ["采购支出", money(sum((c) => +c.price || 0))],
      [
        "平均单价",
        b.length ? money(sum((c) => +c.price || 0) / b.length) : "—",
      ],
      [
        "冲扫支出",
        money(
          sum(
            (c) => +c.printFee + +c.scanFee || +c.printFee || +c.scanFee || 0,
          ),
        ),
      ],
    ]) +
    "<section><h3>采购单价 · 按日期排列</h3><small>每点一台，悬停查看日期与编号，空价不计均值</small>" +
    (b.length
      ? '<svg viewBox="0 0 710 205"><polyline points="' +
        b.map(xy).join(" ") +
        '" stroke="#1673f6" stroke-width="2" fill="none"/>' +
        b
          .map((c, i) => {
            let [x, y] = xy(c, i);
            return (
              '<circle cx="' +
              x +
              '" cy="' +
              y +
              '" r="6" fill="#1673f6"><title>' +
              esc(c.date + " " + c.num + " ¥" + c.price) +
              "</title></circle>" +
              (b.length < 10
                ? '<text x="' +
                  x +
                  '" y="' +
                  (y - 14) +
                  '" text-anchor="middle">¥' +
                  esc(c.price) +
                  '</text><text x="' +
                  x +
                  '" y="192" text-anchor="middle" font-size="12">' +
                  esc(c.date.slice(5)) +
                  "</text>"
                : "")
            );
          })
          .join("") +
        "</svg>"
      : empty) +
    "</section><section class=scroll><header><b>费用明细</b>"+sortControl(5)+"</header><table><tr><th>项目</th><th>相机</th><th>采购</th><th>物流</th><th>冲洗</th><th>扫描</th><th>其他</th><th>合计</th></tr>" +
    a
      .map(
        (c) =>
          '<tr onclick="editC(' +
          db.c.indexOf(c) +
          ')"><td>' +
          esc(projectBy(c.pid).name)+"</td><td>"+esc(c.num) +
          "</td>" +
          [
            c.price,
            legs(c).reduce((s, l) => s + (+l.fee || 0), 0),
            c.printFee,
            c.scanFee,
            c.other,
            cost(c),
          ]
            .map((x) => "<td>" + money(x || 0) + "</td>")
            .join("") +
          "</tr>",
      )
      .join("") +
    "</table></section>"
  );
}
