function exportRoster(){
 const rows=filteredRoster()
 if(!rows.length)return alert('当前筛选下没有成员')
 D.innerHTML='<h2>导出 '+rows.length+' 位成员的个人信息？</h2><p>将导出当前筛选与搜索结果中的全部成员，不限于勾选项。包含电话、微信号、邮箱和收件地址等个人资料。</p><p><b>Excel 文件没有加密。</b>请仅交给获授权的负责人，不要上传至公开仓库或发到群聊。使用后请妥善保管或删除。</p><label><input id=permit type=checkbox> 已确认导出范围和使用权限</label><br>'+btn('取消','D.close()')+' <button id=confirmExport disabled class=primary>确认导出 Excel</button>'
 $('#permit').onchange=e=>$('#confirmExport').disabled=!e.target.checked
 $('#confirmExport').onclick=()=>{
 const data=rows.map(m=>{
  const item={...m,...academic(m),starred:m.starred?"是":"否",city:m.country==="美国"?m.usCity:m.city,given:m.given||m.name,signup:m.signup||'未确认',override:m.override||'自动',projects:m.projects.map(id=>projectBy(id)?.name).join('、'),years:memberYears(m).join('、'),country:m.country||(m.city?countryOf(cities[m.city]?.[2]):'')}
  return [m.name,...Object.values(rosterFields).map(k=>item[k]??''),statusOf(m),participated(m)?'已参加':'未参加过',hist(m).length,hist(m).map(c=>c.num).join('、')]
 })
 const bytes=workbook([['姓名',...Object.keys(rosterFields),'当前状态','参与历史','分配次数','相机编号'],...data])
 download('漂流相机_成员名单_'+today()+'.xlsx',bytes,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');D.close()
 }
 D.showModal()
}
function workbook(rows){
 const files={},ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',main=ns+'spreadsheetml/2006/main'
 const add=(name,content)=>files[name]=fflate.strToU8('<?xml version="1.0" encoding="UTF-8"?>'+content)
 const link=(name,type,target)=>add(name,'<Relationships xmlns="'+ns+'package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/'+type+'" Target="'+target+'"/></Relationships>')
 link('_rels/.rels','officeDocument','xl/workbook.xml')
 link('xl/_rels/workbook.xml.rels','worksheet','worksheets/sheet1.xml')
 add('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>')
 add('xl/workbook.xml','<workbook xmlns="'+main+'" xmlns:r="'+rel+'"><sheets><sheet name="成员名单" sheetId="1" r:id="rId1"/></sheets></workbook>')
 const col=i=>(i>=26?col(Math.floor(i/26)-1):'')+String.fromCharCode(65+i%26)
 const widths=rows[0].map((v,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+(/地址|项目|备注|邮箱|编号/.test(v)?36:18)+'" customWidth="1"/>').join('')
 const sheet=rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+col(j)+(i+1)+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'')+'</t></is></c>').join('')+'</row>').join('')
 add('xl/worksheets/sheet1.xml','<worksheet xmlns="'+main+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+widths+'</cols><sheetData>'+sheet+'</sheetData><autoFilter ref="A1:'+col(rows[0].length-1)+rows.length+'"/></worksheet>')
 return fflate.zipSync(files)
}
