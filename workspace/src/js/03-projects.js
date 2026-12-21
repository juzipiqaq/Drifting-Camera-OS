function editP(edit) {
  let p = edit ? project() : { id: uid(), start: today() };
  modal(
    "项目设置",
    fields(
      '<div class=wide>'+poster(p)+'<label>项目海报 · 本地压缩保存<input type=file accept="image/*" id=posterFile></label>'+(p.poster?'<label><input type=checkbox id=removePoster> 移除当前海报</label>':'')+'</div>',
      field("code","项目类型 / 代码",p.code,[["SP","SP · 春季"],["SU","SU · 夏季"],["AU","AU · 秋季"],["WI","WI · 冬季"],["EX","EX · 独立外派"],["TEST","TEST · 独立测试"]],edit&&cams().length?'disabled':'onchange="seasonChanged()"'),
      field("year","年份",p.year||p.start.slice(0,4),Array.from({length:51},(_,i)=>String(2000+i)),'onchange="seasonChanged()"'),
      req("name", "项目名称", p.name),
      '<label><input type=checkbox name=completed '+(p.completed?'checked':'')+'> 项目已完成</label>',
      field("theme", "拍摄主题", p.theme),
      field("start", "开始日期", p.start, "date", "required"),
      field("end", "截止日期", p.end, "date"),
      '<label class=wide>项目备注<textarea name=note rows=3 placeholder="记录项目安排、待办或注意事项">'+esc(p.note)+'</textarea></label>',

    ),
    async (v) => {
      v.completed=!!v.completed;v.code=v.code||p.code
      
      if (v.end && v.start > v.end) throw Error("截止日期早于开始日期");
      v.poster=await picture($("#posterFile").files[0],$("#removePoster")?.checked?"":p.poster);Object.assign(p, v);
      if (!edit) db.p.push(p);
      pid = p.id;detail=!!edit;groupFilter="all";
      filter = "";
      page = 0;
    },
  );
  seasonChanged(!!edit)
  $("#posterFile").onchange=async e=>{let img=await picture(e.target.files[0]);if(img){D.querySelector(".poster")?.remove();e.target.parentElement.insertAdjacentHTML("beforebegin",poster({poster:img}));if($("#removePoster"))$("#removePoster").checked=false}}
}
function seasons(){return {SP:'春季',SU:'夏季',AU:'秋季',WI:'冬季'}}
function seasonChanged(keep=false){
 const kind=el('code').value,season=seasons()[kind],y=el('year'),n=el('name')
 y.parentElement.hidden=false;y.disabled=false
 n.readOnly=!!season&&!keep
 if(keep&&season&&n.value===y.value+season)n.dataset.auto=n.value
 if(!keep){
 if(season){n.value=n.dataset.auto=y.value+season;let d=el("start");if(d.value.slice(0,4)!==y.value)d.value=y.value+'-'+({SP:'03',SU:'06',AU:'09',WI:'12'})[kind]+'-01'}
 else if(n.dataset.auto===n.value)n.value=''
 }
}
function pool() {
  modal(
    "增减项目成员 · 勾选加入，取消勾选移出",
    db.m.filter(m=>!m.deleted)
      .map(
        (m) =>
          '<label class=line><input type=checkbox name=ids value="' +
          esc(m.id) +
          '" ' +
          (m.projects.includes(pid) ? "checked" : "") +
          ">" +
          esc(m.name + " · " + m.city+" · "+(m.role||"参与人员")) +
          "</label>",
      )
      .join("") || empty,
    (_, f) => {
      let s = f.getAll("ids");
      if (cams().some((c) => c.ids.some((i) => !member(i).deleted && !s.includes(i))))
        throw Error("请先在相机与物流中解除绑定："+cams().filter(c=>c.ids.some(i=>!member(i).deleted&&!s.includes(i))).map(c=>c.num).join("、"));
      for(const m of db.m)if(s.includes(m.id)&&!m.projects.includes(pid))suggestYear(m,projectYear(pid))
      for (let m of db.m)
        m.projects = m.projects
          .filter((x) => x !== pid)
          .concat(s.includes(m.id) ? [pid] : []);
    },
  );
}
async function picture(file, old) {
  if (!file?.size) return old;
  let b = await createImageBitmap(file),
    s = Math.min(1, 400 / Math.max(b.width, b.height)),
    a = document.createElement("canvas");
  a.width = b.width * s;
  a.height = b.height * s;
  a.getContext("2d").drawImage(b, 0, 0, a.width, a.height);
  return a.toDataURL("image/jpeg", 0.78);
}
const upload =
  '<label>选择图片（本地缩略图）<input type=file accept="image/*" id=photo></label>';
