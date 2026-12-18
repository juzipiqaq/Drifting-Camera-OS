from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv("CHROME","/usr/bin/chromium"),args=['--no-sandbox'])
 t=b.new_page();t.set_default_timeout(2000);t.on('pageerror',lambda x:print('ERR',x));t.on('dialog',lambda d:d.accept());t.goto(Path('index.html').resolve().as_uri());e=t.evaluate
 assert e('!db.m.length&&!db.p.length')
 def save():t.click('dialog .primary')
 for typ in ['WI','EX','TEST']:
  e('editP()');t.select_option('[name=code]',typ);
  if typ!='WI':t.fill('[name=name]',typ)
  save()
  e('openProject(pid);editM()');save();assert e("D.open&&!el('phone').validity.valid&&!el('wx').validity.valid&&!el('address').validity.valid")
  for address,prov,city in [('陕西省西安市雁塔区','陕西省','西安'),('重庆市渝中区','重庆市','重庆'),('浙江省杭州市西湖区文一路1号','浙江省','杭州')]:
   t.fill('#paste','张三 13800000000 '+address+'\n3栋501');e("parseText(false)");assert e("[el('province').value,el('city').value,el('address2').value]")==[prov,city,'3栋501']
  t.click('.memberTabs button:nth-child(2)');t.select_option('[name=province]','江苏省');assert e("!el('city').value")
  e('parseText(false)');t.click('.memberTabs button:first-child');t.fill('[name=wx]','wx-test');t.fill('[name=name]',typ);save();e('editC();D.querySelector(".stop").selectedIndex=1;shipping()');save();assert e('cams()[0].num').endswith(('EXXX' if typ=='EX' else typ)+'001')
 e('go(1);changeScope(pid);selectVisible();deleteSelected()');assert e('people().length===0&&db.c.length===3')
 e('go(3)');t.hover('.pan');t.mouse.wheel(0,-500);t.wait_for_timeout(150);assert e('zoom>1');t.mouse.down();t.mouse.move(300,300,steps=5);t.mouse.up();assert e('$(".pan > svg").viewBox.baseVal.x>0')
 e('go(0);deleteProject()');assert e('db.p.length===2&&db.c.length===2')
 e('backup()')
 for pw in ['aaaaaaaa','Aaaaaa!1']:
  t.fill('[name=pw]',pw);t.fill('[name=again]',pw)
  if pw=='aaaaaaaa':save();assert e('D.open')
  else:
   with t.expect_download() as d:save()
   assert __import__("re").fullmatch("漂流相机_[0-9]{8}_[0-9]{6}[.]drift",d.value.suggested_filename)
 t.set_input_files('#file',d.value.path());t.fill('[name=pw]',pw);save();t.wait_for_timeout(600);assert e('!D.open&&db.c.length===2')
 e('go(1);editM(0)');t.click('dialog .danger');assert e('db.m.every(m=>m.name!=="WI")')
 print('PASS')
 if Path('Drift-V0.1.html').exists():
  old=b.new_page();old.goto(Path('Drift-V0.1.html').resolve().as_uri())
  a=old.evaluate('db');assert t.evaluate('a=>{migrateSpecial(a);return a.p.length===3&&a.c.every(c=>a.p.some(p=>p.id===c.pid))}',a)
  print('migration PASS')
 t.reload();e("db=fresh();db.p=['WI','SP','EX','TEST','SU','AU'].map((code,i)=>({id:code,code,name:code+' 项目',start:i===1?'2027-03-01':'2026-12-01',theme:'测试'}));pid='WI';go(0)")
 assert e("document.querySelector('.projectCard').innerText.includes('SP')")
 t.click('.projectCard');assert e("pid==='SP'")
 e("db.m=['活跃','待确认','暂停参与','已退出'].map((override,i)=>({id:String(i),name:'成员'+i,override,projects:['WI'],city:'杭州'}));pool()")
 for x in t.locator('dialog input[type=checkbox]').all():x.check()
 save();e('go(1)');assert t.locator('article .memberFlag').count()==4
 e('editM(0)');t.select_option('[name=role]','负责老师');t.fill('[name=phone]','13800000000');t.fill('[name=wx]','test');t.click('.memberTabs button:nth-child(2)');t.fill('[name=address]','模拟地址');save();assert e("db.m[0].role==='负责老师'")
 e('go(2);editC();autoPlan()');assert e("!choices().includes('0')");save()
 e('go(4)');t.click('.compact article');assert e("!$('#film').hidden");e("D.close()")
 for width in [390,900,1360]:
  t.set_viewport_size(dict(width=width,height=800));e("go(3)");assert e("new Set([...document.querySelectorAll('.zoomset button')].map(x=>x.offsetTop)).size===1")
 print("V0.0.2 PASS")
 e("db=fresh();db.p=['A','B'].map(id=>({id,name:id,start:'2027-02-01',code:'SP'}));pid='A';go(1);editM()")
 t.fill('#paste','张三 13800000000 浙江省杭州市西湖区');e("parseText(false)");t.fill('[name=wx]','wx-test');save()
 assert e("db.m.length===1&&!db.m[0].projects.length")
 e("db.m[0].projects=['A','B'];changeScope('A')")
 assert t.locator('.pick').count()==0
 e("changeScope('-')");assert t.locator('.pick').count()==1
 for pid in ['A','B']:
  e("go(2);startCamera("+str(['A','B'].index(pid))+");D.querySelector('.stop').selectedIndex=1;shipping()");save()
 assert t.locator('.group article').count()==2
 e("go(1);changeScope('A')");assert t.locator('.pick').count()==1
 e("go(3)");assert e("selected().length===2")
 e("changeScope('B')");assert e("selected().length===1")
 e("go(6)");assert t.locator('.group article').count()==2
 t.locator('.group article').first.click();assert e("!$('#publish').hidden");e("D.close();db.c[0].ids=[];go(1);changeScope('A')");assert t.locator('.pick').count()==0
 e("changeScope('-')");assert t.locator('.pick').count()==0
 e("db.c[1].ids=[];render()");assert t.locator('.pick').count()==1
 print('V0.0.3 PASS')
 e("openProject('A')");t.click('.rosterItem .danger');assert e("db.m[0].projects.join()==='B'&&db.m.length===1")
 e('go(1);editM(0)');t.click('.memberTabs button:nth-child(3)');t.check('[name=membership][value=A]');save();e("openProject('A')");assert t.locator('.rosterItem').count()==1
 e("db.c[0].ids=[db.m[0].id];leaveProject(0)");assert e("db.m[0].projects.includes('A')")
 e("db.c[0].ids=[];pool()");t.uncheck('[name=ids]');save();e('editM(0)');assert not t.is_checked('[name=membership][value=A]');assert t.is_checked('[name=membership][value=B]')
 print('two-way PASS')
 e("db.c[0].price=100;db.c[1].price=200;db.c.forEach(c=>{c.legs=[];c.printFee=10;c.scanFee=5})")
 for j in range(1,7):
  e(f"go({j})");assert t.locator('#scopePick').input_value()=='*'
  if j==4:assert t.locator('.group article').count()==2
  if j==5:assert t.locator('strong').all_text_contents()==['¥330.00','¥300.00','¥150.00','¥30.00']
  t.select_option('#scopePick','A')
  if j==4:assert t.locator('.group article').count()==1
  if j==5:assert t.locator('strong').all_text_contents()==['¥115.00','¥100.00','¥100.00','¥15.00']
 e("editM(0)");t.click('.memberTabs button:nth-child(2)');t.fill('[name=address]','');t.click('.memberTabs button:first-child');save();assert t.is_visible('[name=address]')
 print("V0.0.4 PASS")
 assert e("exportName(new Date(2026,11,17,9,2,3))")== "漂流相机_20261217_090203.drift"
 e("D.close();db.p[0].start='2026-01-01';go(0)")
 for k in range(7):
  e(f"go({k})")
  for mode in e(f'sortSets[{k}].map(m=>m[0])'):
   t.select_option('#sort'+str(k),mode)
   if k==0 and mode=='start':assert 'A' in t.locator('.projectCard .pname').first.inner_text()
   if k==5 and mode=='-cost':assert t.locator('td').first.inner_text()=='B'
 assert e("db.p[0].id==='A'&&db.c[0].pid==='A'")
 print('sorting and export PASS')
 e("db=fresh();go(0);editP()")
 t.select_option('[name=year]','2027')
 assert t.input_value('[name=name]')=='2027春季'
 t.set_input_files('#posterFile','assets/images/logo-000.jpg');t.wait_for_selector('dialog .poster');save()
 t.wait_for_selector('.projectCard .poster')
 e("editP()");t.select_option('[name=code]','EX');t.fill('[name=name]','海外');save()
 t.select_option('#kindFilter','season');assert t.locator('.projectCard').count()==1
 e("go(2);editC()");row=t.locator('.geoPicker').nth(1).locator('select');row.nth(0).select_option('日本');row.nth(1).select_option('日本 · 东京都');t.press('[name=manualCity]','Tab');save()
 assert e("route(db.c[0]).slice(0,2).join()==='重庆,东京'&&db.c[0].num.includes('EXDJ')")
 e("db.m=statuses.map((override,i)=>({id:String(i),name:'成员'+i,override,projects:[pid],city:'杭州'}));db.c[0].ids=['0','2'];go(1)")
 assert t.locator('.statusGroup').count()==4
 t.select_option('#statusPick','暂停参与');t.select_option('#scopePick',e('pid'))
 assert t.locator('.pick').count()==1 and '成员2' in t.inner_text('#list')
 t.select_option('#statusPick','已退出');assert not t.locator('.pick').count()
 e("Object.assign(db.c[0],{valid:18,frames:27});go(7)")
 assert '66.7%' in t.inner_text('main')
 e("go(8);clearAll()");assert t.is_disabled('#erase') and t.locator('details.release').count()==7
 print('V0.0.5 PASS')
 e('D.close();go(0);editP()')
 for kind in ['TEST','EX']:
  t.select_option('[name=code]',kind)
  assert t.is_enabled('[name=year]') and t.is_visible('[name=year]')
  t.fill('[name=name]','飞驒高山');t.select_option('[name=year]','2029')
  assert t.input_value('[name=name]')=='飞驒高山'
 save();assert e("project().year==='2029'&&code('外派').startsWith('29EX')")
 e("go(1);editM()");t.click('.memberTabs button:nth-child(2)')
 t.select_option('[name=country]','日本');assert t.locator('[name=province] option').count()==48
 t.select_option('[name=province]','日本 · 岐阜县');t.select_option('[name=city]','高山')
 t.select_option('[name=country]','新加坡');assert e("el('province').value==='新加坡共和国'&&!el('city').value")
 e("D.close();go(1)")
 t.set_viewport_size(dict(width=1366,height=720))
 assert e("$('.statusGroup article').offsetWidth<$('.statusGroup .grid').offsetWidth*.34")
 assert e("$('aside').scrollHeight<=$('aside').clientHeight")
 e("db.c[0].ids=[];db.c[0].legs=[{state:'已签收',no:'test'},{state:'待寄出'},{}];go(2);editC(0);camTab(0)")
 row=t.locator('.geoPicker').nth(1).locator('select')
 row.nth(0).select_option('中国');row.nth(0).select_option('日本');row.nth(1).select_option('日本 · 东京都')
 assert e("readLegs()[0].no==='test'")
 e("D.close();go(3);area='日本';render()")
 fill="Array.from(document.querySelectorAll('.map path')).find(x=>x.textContent==='日本 · 东京都').getAttribute('fill')"
 assert e(fill)=='#ffe098'
 e("db.c[0].legs[1].state='运输中';render()");assert e(fill)=='#9ddfc0'
 e("area='中国';render()")
 t.locator('.pan').scroll_into_view_if_needed()
 rect=t.locator('.pan').bounding_box()
 x,y=rect['x']+rect['width']*.85,rect['y']+rect['height']*.5
 t.mouse.move(x,y);t.mouse.down();t.mouse.move(x-rect['width']*.6,y,steps=6);t.mouse.up()
 assert e("$('.pan > svg').viewBox.baseVal.x>350")
 assert e("Array.from(document.querySelectorAll('.map path')).find(x=>x.textContent==='日本 · 东京都').getBoundingClientRect().left<$('.pan').getBoundingClientRect().right")
 print("V0.0.6 PASS")
 e("go(1)")
 t.select_option('#yearPick','-');assert t.locator('.pick').count()==4
 t.locator('.pick').first.check();e("editSelectedYears()")
 t.select_option('[name=tagYear]','2026');save()
 assert t.locator('.pick').count()==3
 t.select_option('#yearPick','2027');assert t.locator('.pick').count()==0
 t.select_option('#yearPick','2026');assert t.locator('.pick').count()==1
 e("Object.assign(db.m[0],{phone:'1234',wx:'wx',address:'示例',province:'浙江省'});editM(0)")
 t.check('[name=years][value="2027"]');save()
 assert e("memberYears(db.m[0]).join()==='2027,2026'")
 t.select_option('#yearPick','2027');t.select_option('#statusPick','活跃');t.locator('.pick').check();e("editSelectedYears()")
 t.select_option('[name=op]','remove');save()
 assert t.locator('.pick').count()==0 and e("memberYears(db.m[0]).join()==='2026'")
 print('Year tags PASS')
 e("""db=fresh();db.p=['A','B','C'].map((id,i)=>({id,name:'202'+(7-i)+'春季',theme:'鲜花',start:'202'+(7-i)+'-03-01',end:'202'+(7-i)+'-05-30',code:'SP'}));pid='A';db.m=[{name:'测试',id:'test',phone:'13800000000',wx:'test',province:'浙江省',city:'杭州',address:'西湖区示例路1号',address2:'2单元',projects:[],years:['2027']}];db.c=[{id:'1',pid:'A',num:'27SP001',model:'旧机型',type:'常规',price:12345,legs:[],ids:[],post:'分享 https://example.org/post?id=2&test=1 复制打开'}];go(0);editP(true)""")
 t.set_input_files('#posterFile','assets/images/logo-000.jpg');t.wait_for_selector('dialog .poster');save();t.wait_for_selector("dialog",state="hidden")
 e("go(0)")
 for w in (1440,1100,940,390):
  t.set_viewport_size(dict(width=w,height=850))
  assert e("[0,1,2].every(i=>new Set([...document.querySelectorAll('.counts')].map(row=>row.children[i].getBoundingClientRect().left)).size===1)")
  assert e('document.documentElement.scrollWidth<=innerWidth')
 t.set_viewport_size(dict(width=1300,height=850))
 e("openProject('A')");assert t.locator('.glassHero .stats section').count()==4
 e("openProject('B')");assert t.locator(".glassHero.tinted").count()==1
 assert '导入' in t.locator('.workspaceBar button').first.inner_text()
 assert '发布' in t.locator('nav button').nth(5).inner_text()
 t.locator('nav button').nth(5).click()
 assert t.locator('.postLink').get_attribute('href')=='https://example.org/post?id=2&test=1'
 assert not e("postButton('javascript:alert(1)')")
 e("$('.postLink').addEventListener('click',e=>e.preventDefault());$('.postLink').click()");assert not e('D.open')
 e("go(2);editC(0);camTab(0)");assert t.input_value('select[name=model]')=='旧机型'
 t.select_option('[name=model]','乐凯 Lucky M1')
 e("D.close();go(1)");assert t.inner_text('.yearTags')=='2027'
 e("editM(0)");t.click('.memberTabs button:nth-child(2)')
 assert e('shippingText()')=='测试 13800000000 浙江省杭州市西湖区示例路1号 2单元'
 e("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>window.copied=t}})")
 t.click('.copyTools button');assert e('window.copied===shippingText()')
 e("el('province').value='重庆市';setCities('重庆');el('address').value='渝中区示例街'")
 assert e('shippingText()')=='测试 13800000000 重庆市渝中区示例街 2单元'
 e("D.close();go(8)");assert t.locator('details.release[open]').count()==1 and e("[...document.querySelectorAll('.release')].every(d=>d.querySelectorAll('li').length>=4)")
 print('V0.0.7 PASS')
 for k in [1,2,4,6]:
  e(f"go({k})")
  t.fill('#queryInput','missing_item');assert not t.locator('#list article').count()
  t.fill('#queryInput','测试' if k==1 else '27sp');t.press('#queryInput','Enter');assert t.locator('#list article').count()==1
  t.click('.queryBar button');assert t.locator('#list article').count()==1
 e("db.c[0].manualCity='东京';area='亚洲';go(3)")
 size=lambda:e("$('.pan text[paint-order]').getBoundingClientRect().height")
 before=size();e("mapScale(6)");assert abs(size()-before)<2
 print('Hotfix PASS')
