function analysisPage(a){
 let cards=sortedProjects().filter(p=>scope==='*'||scope===p.id).map(p=>{
 let all=a.filter(c=>c.pid===p.id),valid=all.filter(c=>c.valid!=null&&String(c.valid).trim()!==''&&Number.isInteger(+c.valid)&&Number.isInteger(+c.frames)&&+c.frames>0&&+c.valid>=0&&+c.valid<=+c.frames)
 const total=valid.reduce((n,c)=>n+Number(c.frames),0),good=valid.reduce((n,c)=>n+Number(c.valid),0),percent=total?100*good/total:0
 return '<section><header><h2>'+esc(p.name)+'</h2>'+pill(valid.length+' / '+all.length+' 台已统计')+'</header><div class=row><div class=pie style="--rate:'+percent+'%;--good:'+(total?'#13866d':'#e3e8ef')+'"><b>'+(total?percent.toFixed(1)+'%':'暂无数据')+'</b></div><div><b>有效 '+good+' 张</b><br>未出片 '+(total-good)+' 张<br><small>合计 '+total+' 张</small></div></div><details><summary>查看单机数据</summary>'+all.map(c=>'<div class="line row" onclick="editC('+db.c.indexOf(c)+')">'+esc(c.num)+'<span class=right>'+(valid.includes(c)?esc(c.valid)+' / '+esc(c.frames)+' · '+(100*c.valid/c.frames).toFixed(1)+'%':'未统计')+'</span></div>').join('')+'</details></section>'
 }).join('')
 return '<p>出片率 = 有效照片合计 ÷ 已录入的总张数。空白或无效数据不计入，已填 0 张会计入。</p><div class="grid yields">'+cards+'</div>'
}
