import {accounts} from './accounts.js'
import {clock} from './schema.js'
import {board,preview} from './viewer.js'
import {merge,removed,recover,validate} from './collab.js'
import {adapter} from './adapter.js'
import {plan} from './records.js'
import {initializeApp} from 'firebase/app'
import {createUserWithEmailAndPassword,initializeAuth,browserLocalPersistence,setPersistence,browserSessionPersistence,browserPopupRedirectResolver,signInWithPopup,signInWithEmailAndPassword,GoogleAuthProvider,onAuthStateChanged,signOut} from 'firebase/auth'
import {writeBatch,deleteDoc,getDocsFromServer,collection,query,orderBy,limit,getFirestore,getDocFromServer,doc,onSnapshot,runTransaction,setDoc,serverTimestamp} from 'firebase/firestore'
const el=id=>document.getElementById(id)
function mark(id,text){if(id==='host'&&text==='读取失败')el('msg').textContent='连接失败，请刷新重试'}
el('updates').onclick=()=>el('news').showModal()
for(const entry of ["V0.6.1 工作区与账号体验\n### 协作与恢复\n- 修复只读看板权限、菜单对齐与深色更新记录。新增跨模块搜索、版本对比和团队移出。\n- 优化登录提示、密码校验、活跃头像和账号菜单。","V0.6.0 统一工作区\n### 体验修复\n- 全部项目统一脱敏展示，账号永久删除改由本地维护工具执行。只读卡片与完整地图、移动菜单、头像与深色模式。","V0.5.9 协作与移动端\n### 工作区\n- 手机抽屉菜单、全局观察员范围、操作记录与回收站。","V0.5.8 账号审批与跨时区协作\n### 团队\n- 支持昵称、头像、邮箱验证、密码找回与待审批提醒。按账号开放观察员项目。\n- 同步栏使用查看者当地时间及 UTC 偏移。优化保存延迟和活动提示。\n- Excel 与成员导入模板支持两套收件地址；旧 23 列格式继续可用。\n- Firestore 业务集合改为稳定名称，旧库只作迁移来源。","V0.5.7 观察员项目与账号注册\n### 团队协作\n- 观察员可浏览项目卡片、项目详情和获准展示的路线。勾选项目后默认使用当前项目名，也可设置别名。\n- 支持邮箱注册与等待授权，优化深色导航、站点图标和登录入口。","V0.5.6 自动接收与只读看板\n### 云端工作区\n- 各页面空闲时自动接收云端版本，编辑中暂缓刷新。恢复菜单分层展示。\n- 超管可按项目设置观察员展示名称，城市路线需另行开启。\n- 外观切换移至左下角，登录页新增更新记录，移除测试信号。", "V0.5.5 团队协作与数据保护\n### 工作区\n- 空闲时接收更新，冲突时可尝试按记录合并；支持当前标签页临时草稿。\n- 从近期历史找回已删记录，支持加密备份预览。仅限虚构数据。\n- 角色图标、团队权限与保存记录分栏，点击外观图标切换主题。", "V0.5.4 账号与分区存储\n### 共享测试\n- 新增 UID 授权、观察员统计与工程保存记录。\n- 拆分项目、成员、联系方式、相机、物流及图片；支持浅色、深色和跟随系统。", "V0.5.3 共享协作\n### 工作区\n- 进入后自动载入，提交后延迟保存，保留手动保存与冲突提示。\n- 整合工具栏，显示账号与修改时间；最近五份历史可恢复为草稿。", "V0.5.2 云端工作区\n### 共享测试\n- 支持手动保存、载入、版本通知及并发覆盖保护。", "V0.5.1 在线管理界面测试\n### 在线系统\n- 接入原 V0.1.0 管理界面及现有功能，登录并通过测试白名单后可进入临时工作区。\n- 保留云端联机诊断页；业务数据不上传、不保存到浏览器持久存储，刷新或退出后清空。\n- 暂停真实工程导入。保留测试工程导出；历史本地版不受影响。\n- 准备 cloud-beta 分支专用 Hosting 自动部署工作流，尚未连接 GitHub。\n- 中国大陆网络兼容性、生产权限、业务云同步仍待验证。", "V0.5.0 云端连接测试\n### 在线系统\n- 新增 Firebase Hosting、Authentication 与 Firestore 测试信号读写。\n- 通过测试人员 UID 白名单保护测试信号，支持跨设备实时监听。", "V0.1.0 双地址、项目备注与路线图导出 · 本地版\n \n### 项目管理\n\n- 新建和编辑项目时可填写多行备注，列表显示摘要，详情显示全文。\n\n### 成员档案\n\n- 手机号移至收件地址，每套地址可单独保存区号及号码。\n- 增加国际区号选择、号码格式预览及单人和批量导入识别，模板保留 23 列。\n- 美国地址按门牌街道、公寓单元、城市、州和邮编排列。\n\n- 修复成员档案「其他年份」文字被裁切的问题。\n \n### 双地址管理\n\n- 每位成员可保存两套独立收件地址，并指定现用地址。旧地址保留为地址一。\n- 新分配的相机默认使用当时的现用地址。切换现用地址不改变已分配相机的地址选择，仍可在拍摄与物流中手动修改。\n\n### 成员管理\n\n- 在名单右下角新增悬浮按钮，可一键回到顶部或直接新建成员，无需滚回工具栏。\n\n### 导航与工程保护\n\n- 所有页面增加回到顶部按钮。项目页和成员页分别提供快捷新建项目、快捷新建成员。\n- 选择导入文件前提示覆盖风险，可取消或先备份当前工程。\n\n### 漂流地图\n\n- 相机编号和状态保留在首行，所属项目独占第二行。\n\n- 优先按首位拍摄成员的地址定位，其次使用起始城市，最后使用指定首站城市。三项都无法定位时隐藏该路线。\n- 路线默认按相机编号降序排列，仍可手动切换并保存偏好。\n\n### 路线导出\n\n- 两种 SVG 路线图统一采用地图、图例和分相机路线卡片布局，按当前筛选范围自动调整地图视野。\n- 含姓名版保留隐私确认，并在图上标明仅限内部使用。\n", "V0.0.9 成员管理与全球路线 · 本地版\n\n### 项目管理\n\n- 项目列表和详情页统一按「项目总人数」「已分配人数」「本项目相机数」排列统计数据。\n\n### 成员管理\n\n- 根据姓名、昵称和窗口宽度自动调整每行卡片数量，最多四列。\n- 在页面顶部显示「筛选人数 / 总人数」，随搜索和筛选条件同步更新。\n- 按项目筛选时，列出所有带该项目标签的成员，包括尚未分配相机的成员。\n- 新增「只看已分配相机」选项，Excel 导出范围与筛选结果一致。\n- 分别用两个标签显示是否参加过项目、是否已分配相机。\n- 成员卡片直接显示备注。星标成员置顶显示，也可单独筛选。\n- 国内地址优先显示城市，海外地址保留国家名，如「美国-加利福尼亚州」「日本-东京」。\n\n### 成员档案与导入\n\n- 将手机号与邮箱、微信昵称与微信号分别放在同一行，统一日期、下拉框和年份选项的高度。\n- 移除「仅名必填」提示，将「识别」按钮移至输入框右侧，自动区分收件信息和单人模板。\n- 支持在成员管理页下载「漂流相机_成员导入Skill.txt」。\n- 单人和批量导入统一使用 23 列竖线分隔模板，更新输入框示例，移除旧版 JSON 导入。\n\n### 相机与物流\n\n- 相机档案标题优先显示所属项目，拍摄主题改为辅助信息。\n- 在基本信息中新增备注和加急选项。相机卡片直接显示备注，加急相机以红色突出显示。\n\n### 漂流地图\n\n- 新增世界地图，支持横向循环拖动。\n- 新增韩国、澳大利亚、新西兰及东南亚等国家级站点，无需选择省市。\n- 将地图移至页面顶部，按相机在下方分卡显示路线和进度。\n- 已规划的路线无需等到发货即可查看。未到达路段使用虚线，已签收路段使用实线。\n- 修复放大地图时路线过粗的问题，缩放时线宽保持为 2 px。\n\n### 路线导出\n\n- 提供脱敏和含姓名两种 SVG 路线图。两种文件均不含电话和详细地址。\n- 导出含姓名路线图前，须阅读隐私提示并确认使用权限。\n", "V0.0.8 成员录入与年度管理 · 本地版\n\n### 成员管理\n\n- 将姓名拆为「姓」和「名」，只填名即可建档，支持仅提供英文名的成员。\n- 在姓名下方显示微信昵称，未填写时显示「未填昵称」。\n- 收件地区默认为空，卡片标出尚未确认的电话、地址和微信号等信息。\n- 收件资料不完整时禁用复制按钮，补齐后可复制到快递小程序。\n- 新增微信主动报名选项，分配相机时优先安排主动报名的成员。\n- 根据相机分配记录标记「未参加过」成员。\n\n### 学业与参与年份\n\n- 申请年份、毕业年份和年级支持自动换算，也可手动修正。\n- 根据加入时间和所选项目自动勾选参与年份，保留手动取消的选择。\n\n### 名单导入与导出\n\n- 新增单人和批量文本导入，当时使用 JSON Lines 格式，后续由 V0.0.9 的顺序模板取代。\n- 支持按筛选结果导出 Excel 名单。文件不加密，导出前须确认隐私提示。\n\n### 美国线路\n\n- 新增美国 50 州及华盛顿特区的地址选项、州级地图和跨洋路线。\n- 批量导入支持州名和两字母缩写。城市与邮编可稍后补填，复制寄件资料前须补齐。\n", "V0.0.7 项目展示与寄件快捷操作\n\n### 项目管理\n\n- 固定已分配人数、相机和支出三列的位置，避免海报和金额长度影响对齐。\n- 项目详情采用毛玻璃背景，保留清晰海报缩略图，并降低背景模糊度。\n- 无海报项目使用相同外框，按季节或项目类型显示柔和底色。\n\n### 成员管理\n\n- 在收件地址页一键复制姓名、电话、省市及两行地址。浏览器限制剪贴板时提供手动复制框。\n- 成员卡片只保留年份标签，不再重复显示「参与年份」字样。\n\n### 相机与发布\n\n- 相机型号改用下拉菜单，支持内置型号和已导入工程中的历史型号。\n- 添加发布链接后，点击「查看发布内容」可在新标签页打开原文，点击卡片其他位置仍可编辑。\n\n### 导航与操作\n\n- 将发布管理移至费用分析上方，顶栏依次显示导入工程、导出工程和新建空白工作区。\n- 导入和导出按钮统一使用黑色文字，导入箭头朝下，导出箭头朝上。\n- 更新记录默认展开最新版本，历史版本可独立展开。\n\n### 问题修复\n\n- 修复搜索框输入冲突，支持输入搜索、回车和点击搜索按钮。\n- 限制页面横向回弹，保持地图缩放时地名和节点的显示大小稳定。\n", "V0.0.6 年度名单与跨国地址\n\n### 成员管理\n\n- 支持为单个成员选择多个参与年份，也可批量增减年份标签。\n- 支持组合筛选年份、状态和项目。旧档案不自动续入下一年度。\n- 修复分组中只有一人时卡片占满整行的问题。\n\n### 项目管理\n\n- 将海报移至项目名称右侧，统一列表左侧的标题位置。\n- 修复外派和测试项目无法选择年份的问题。修改年份只影响后续相机编号，不改写旧编号或自定义名称。\n\n### 地址与地图\n\n- 成员地址、相机起点、指定首站、冲扫店和物流途经地统一按国家、地区、城市逐级选择。\n- 增加日本岐阜县高山市，扩大地图拖动范围，解决日本东部无法查看的问题。\n- 按都道府县标记日本线路：灰色表示未到达，黄色表示拍摄中，绿色表示已转寄或完成。\n\n### 工作区\n\n- 将导入、导出和新建空白工作区移至全局顶栏，切换页面后仍可使用。\n", "V0.0.5 亚洲路线、项目海报与冲扫分析\n\n### 项目管理\n\n- 将「数据总览」更名为「项目管理」，新增季节、外派和测试项目筛选。\n- 根据年份和季节自动生成「2027春季」等项目名称。\n- 支持上传、展示及移除项目海报。\n\n### 成员管理\n\n- 按活跃、待确认、暂停参与和已退出分组统计人数，支持叠加项目筛选。\n\n### 相机与地图\n\n- 指定首站城市时，优先使用该城市而非首位成员的地址。\n- 外派相机默认从重庆出发。EX 后的两位城市缩写可手动修改，部分城市支持自动建议。\n- 新增亚洲、日本和新加坡视角，显示日本都道府县边界。\n- 补充日本部分城市、新加坡地区及台湾省县市选项。\n\n### 冲扫分析\n\n- 按项目显示出片率环形图，支持展开查看单台相机明细。\n- 出片率按有效照片合计除以已记录总张数计算。空白记录不计，明确填入的零张计入统计。\n\n### 工作区\n\n- 清空前显示记录数量，支持取消、先导出或勾选确认后清空。\n- 将 R 编号改为「保存计数」，新增可折叠的版本更新记录。\n", "V0.0.4 跨项目统计与工程交接\n\n### 冲扫与费用分析\n\n- Film Lab 和费用分析新增「所有项目」选项，支持查看全局汇总或单个项目。\n- 按筛选范围统计总支出、各项费用和采购均价。未填写采购价的相机不计入均价。\n\n### 档案与列表\n\n- 成员档案分为基本资料、收件地址和活动项目三个选项卡。\n- 用不同颜色区分相机、物流、冲扫和发布状态。\n- 项目支持按开始日期、名称、相机数和人数排序。各业务页分别记住当前浏览器的排序偏好。\n\n### 工程导出\n\n- 工程文件统一命名为「漂流相机_YYYYMMDD_HHmmss.drift」，时间取自导出设备的本地时钟。\n", "V0.0.3 项目名单与相机分组\n\n### 成员管理\n\n- 默认显示完整名册，「未分配」仅列出未绑定任何相机的成员。\n- 该版本按相机分配记录筛选项目成员，V0.0.9 起改为按项目标签筛选。\n- 支持在项目和成员档案两处调整项目归属。移出项目前须先解除对应的相机绑定。\n\n### 相机与发布\n\n- 相机按项目分组，紧凑卡片突出显示编号、状态、当前城市和物流进度。\n- 发布管理改用按项目分组的小卡片。\n\n### 漂流地图\n\n- 支持同时查看多个项目的漂流路线。\n", "V0.0.2 项目卡片与成员分类\n\n### 项目管理\n\n- 项目卡片按开始日期从新到旧排列，点击即可进入详情。\n- 为春、夏、秋、冬、外派和测试项目分别设置颜色与标识。\n- 在项目中可选择已有成员或新建档案，同一成员可加入多个项目。\n\n### 成员管理\n\n- 新增负责老师、负责人和参与人员三种类别。\n- 根据分配情况判断活跃或待确认状态，支持手动改为暂停参与或已退出。\n\n### 相机与地图\n\n- 相机详情按用途分栏，缩小 Film Lab 卡片，方便比较多台相机。\n- 将缩小、放大和复位按钮合并为一组。\n", "V0.0.1 空白工作区与基础管理\n\n### 项目与成员\n\n- 提供不含默认学生档案的空白工作区，支持四季项目、独立外派项目和测试项目。\n- 初版建档要求填写姓名、微信号、电话、省市和第一行地址，邮箱及第二行地址选填。\n- 支持粘贴收件信息，自动识别后可手动校正。\n- 支持单独或批量删除成员，已绑定的运单保留匿名站位。\n- 删除项目时保留全局成员档案。\n\n### 漂流流程\n\n- 关联相机采购、参与成员、分段运单、冲扫返图、费用及发布记录。\n- 漂流地图支持滚轮缩放和鼠标拖动。\n\n### 工程备份\n\n- 支持加密导入和导出工程，密码至少 8 位，须包含英文大写字母、小写字母和半角特殊符号。\n"]){
 const [title,...lines]=entry.split('\n'),row=document.createElement('details')
 const head=document.createElement('summary');head.textContent=title;row.append(head)
 for(const l of lines.filter(l=>l.startsWith('- '))){const p=document.createElement('p');p.textContent=l.slice(2);row.append(p)}
 row.open=!el('notes').childElementCount;el('notes').append(row)
}
function report(e){el('msg').textContent=e.code==='permission-denied'?'尚未授权，请联系项目所有者核对 UID 与数据库规则。':'操作未完成：'+(e.code||'请检查网络和项目配置')}
let port
 const media=matchMedia('(prefers-color-scheme:dark)')
 const paths={
 auto:'M3 4h18v13H3z M12 17v4m-4 0h8',
 light:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5L20 20M4 20l1.5-1.5M18.5 5.5L20 4',
 dark:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
 owner:'M3 6l5 5 4-8 4 8 5-5-2 11H5z M6 21h12',
 admin:'M12 2l9 4v6q-1 6-9 10-8-4-9-10V6z M8 12l3 3 5-6',
 viewer:'M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0'}
 function glyph(k){
 const t=document.createElement('template')
 t.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
 return t.content.firstChild
 }
 const modes={auto:'跟随系统',light:'浅色',dark:'深色'},nextMode=v=>({auto:'light',light:'dark',dark:'auto'})[v]||'auto'
 function theme(){
  const t=el('theme'),value=Object.hasOwn(modes,t.value)?t.value:'auto'
  t.replaceChildren(glyph(value));t.title=modes[value]+' · 点击切换到'+modes[nextMode(value)];t.setAttribute('aria-label',t.title)
  const dark=value==='dark'||(value==='auto'&&media.matches)
  document.documentElement.classList.toggle('night',dark)
  port?.postMessage({theme:dark})
  el('viewBody').querySelector('iframe')?.contentWindow?.postMessage({type:'theme60',dark},'*')
  try{localStorage.setItem('appearance054',value)}catch{}
 }
 try{el('theme').value=localStorage.getItem('appearance054')||'auto'}catch{}
 el('theme').onclick=()=>{el('theme').value=nextMode(el('theme').value);theme()};media.onchange=theme;theme()
async function start(){
 if(location.protocol==='file:')return
 const response=await fetch('/__/firebase/init.json',{cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!response.ok)throw Error()
 const config=await response.json()
 if(config.projectId!=='drifting-camera-os'||!config.apiKey)throw Error('项目配置不匹配')
 const app=initializeApp(config)
 const auth=initializeAuth(app,{persistence:[browserSessionPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver})
 const db=getFirestore(app)
 mark('host',config.projectId,true)
 let stop=()=>{},epoch=0,ready=false
 const frame=el('workspaceFrame')
 const shared=doc(db,'workspaces','shared')
 let off,latest,base,draft,busy=false,online=false
 let manual=false,delay,linked=false,loading=null
 const hist=v=>doc(db,'snapshots','abcde'[v%5])
 const label=r=>r?.uid?(r.uid===auth.currentUser?.uid?'我':(account.lookup(r.uid)||r.uid.slice(0,8)))+' · '+clock(r.at):''
 let me=null,storage=adapter(db)
 const roles={owner:'超级管理员',admin:'管理员',viewer:'观察员'}
 const owner=()=>me?.active&&me.role==='owner'
 let viewOff=()=>{}
 const feed=doc(db,'observerFeed','shared')
 function displayData(payload,version){
  const a=JSON.parse(payload)
  const rows=preview(a,a.p.map(p=>({id:p.id,auto:true,enabled:true,route:true,details:true,poster:true,links:true})))
  let data=JSON.stringify(rows)
  if(new Blob([data]).size>=800000){
   for(const p of [...rows].sort((x,y)=>y.poster.length-x.poster.length)){
    p.poster=''
    data=JSON.stringify(rows)
    if(new Blob([data]).size<800000)break
   }
  }
  if(new Blob([data]).size>=800000)throw Error('只读数据超出单文档容量')
  return {data,version}
 }
 async function initializeFeed(head){
  if(!owner()||!head?.payload)return
  const session=epoch;el('feed61').hidden=true
  try{
   await runTransaction(db,async tx=>{
    const h=await tx.get(shared),old=await tx.get(feed)
    if(session!==epoch||!owner()||h.data()?.version!==head.version||old.data()?.version===head.version)return
    tx.set(feed,displayData(head.payload,head.version))
   })
  }catch(e){
   if(session!==epoch||!owner())return
   const warn=el('feed61');warn.hidden=false
   warn.textContent='只读看板未更新 · '+(e.code==='permission-denied'?'请检查规则':e.message?.includes('容量')?'数据过大':e.code||'连接异常')+' · 重试'
   warn.onclick=()=>initializeFeed({payload:original,version:base})
  }
 }
 const profile=uid=>doc(db,'roles',uid)
 function listRow(node,txt){const p=document.createElement('p');p.textContent=txt;node.append(p);return p}
 let known=new Set(),editing=null
 function tab(id){
  for(const k of ['accounts','events','staffForm'])el(k).hidden=k!==id
  el('members').setAttribute('aria-pressed',String(id!=='events'))
  el('activity').setAttribute('aria-pressed',String(id==='events'))
 }
 el('members').onclick=el('back').onclick=()=>tab('accounts')
 el('activity').onclick=()=>tab('events')
 el('dismiss').onclick=()=>el('panel').close()
 function edit(uid='',p={role:'viewer',name:'',active:true}){
  editing=uid;el('fid').readOnly=!!uid;el('fid').value=uid
  for(const k of ['name','role','active'])el('f'+k).value=String(p[k])
  el('editTitle').textContent=uid?'编辑账号':'添加账号'
  tab('staffForm');el(uid?'fname':'fid').focus()
 }
 el('addUser').onclick=()=>edit()
 el('teamBar').onclick=()=>el('manage').click()
 el('manage').onclick=async()=>{
  const session=epoch,out=el('team'),logs=el('logRows')
  tab('accounts');el('addUser').disabled=true
  if(!el('panel').open)el('panel').showModal()
  out.textContent=logs.textContent='读取中…'
  try{
   const people=await getDocsFromServer(collection(db,'roles'))
   const nicknames=new Map((await getDocsFromServer(collection(db,'profiles'))).docs.map(d=>[d.id,d.data().nickname]))
   if(session!==epoch||!owner())return
   out.replaceChildren();known=new Set();const names=new Map()
   account.exclude(people.docs.map(d=>d.id))
   people.forEach(d=>{
    const p=d.data();known.add(d.id);if(p.removed)return;names.set(d.id,nicknames.get(d.id)||p.name)
    const line=document.createElement('div');line.className='person'
    line.innerHTML='<i></i><div><b></b><small></small></div>'
    line.firstChild.className='badge '+p.role;line.firstChild.append(glyph(p.role))
    line.querySelector('b').textContent=names.get(d.id)+(d.id===auth.currentUser.uid?'（我）':'')
    line.querySelector('small').textContent=roles[p.role]+' · '+(!p.active?'已停用':p.role==='owner'?'管理权限与全部资料':p.role==='admin'?'读写资料及联系方式':'只读查看全部脱敏项目')
    out.append(line)
    if(p.role==='owner')return
    const b=document.createElement('button');b.textContent='编辑';b.onclick=()=>edit(d.id,p);b.disabled=!!p.deleting;line.append(b)
    const remove=document.createElement('button')
    remove.textContent='移出团队';remove.disabled=b.disabled
    remove.onclick=async()=>{
     if(!owner()||session!==epoch||d.id===auth.currentUser.uid)return
     if(!confirm('移出「'+names.get(d.id)+'」并撤销工作区权限？不删除 Firebase 登录账号、个人资料或项目。'))return
     if(!confirm('请核对 UID：'+d.id+'。移出后不再显示，也不能自行重新申请。确定继续？'))return
     remove.disabled=b.disabled=true
     try{
      await runTransaction(db,async tx=>{
       const x=(await tx.get(d.ref)).data()
       if(session!==epoch||!owner()||!x||x.role!==p.role||x.name!==p.name||x.deleting||x.removed||x.active!==p.active)throw Error()
       tx.update(d.ref,{active:false,removed:true})
       tx.delete(doc(db,'presence',d.id))
      })
      if(session===epoch)line.remove()
     }catch{remove.disabled=b.disabled=false;alert('未移出，请重新打开团队权限核对状态。')}
    }
    line.append(remove)
   })
   el('addUser').disabled=false
   const rows=await getDocsFromServer(query(collection(db,'auditLogs'),orderBy('at','desc'),limit(12)))
   if(session!==epoch||!owner())return
   logs.textContent=rows.empty?'暂无保存记录':''
   rows.forEach(d=>{const r=d.data();listRow(logs,'版本 '+r.version+' · '+(names.get(r.uid)||'原账号')+' · 更新 '+r.changes+' 条 · '+(r.details?r.details.split(',').map(k=>({projects:'项目',members:'成员',contacts:'档案',logistics:'物流',settings:'工程',pictures:'图片',cameras:'相机'}[k]||k)).join('、')+' · ':'')+clock(r.at))})
  }catch{logs.textContent='保存记录读取失败';if(el('addUser').disabled)out.textContent='账号读取失败，请检查权限'}
 }
 el('staffForm').onsubmit=async e=>{
  e.preventDefault()
  const uid=el('fid').value.trim()
  if(!editing)return alert('新账号请通过待审申请添加')
  if(editing!==uid)return alert('请重新选择账号')
  if(!owner()||!confirm('观察员可查看全部脱敏项目。确认保存 '+el('fname').value+' 的权限？请核对 UID：'+uid))return
  try{
   const value={name:el('fname').value.trim(),role:el('frole').value,icon:el('frole').value,active:el('factive').value==='true'}
   await runTransaction(db,async tx=>{
    const role=(await tx.get(profile(uid))).data()
    if(!role||role.removed||role.role==='owner')throw Error()
    tx.set(profile(uid),value)
   })
   el('staffForm').reset();el('manage').onclick()
  }catch{alert('保存失败，请核对 UID、昵称及权限')}
 }
 function schedule(){
  clearTimeout(delay)
  if(draft&&!manual&&!busy&&online&&base===latest.version)delay=setTimeout(()=>saveCloud(true),750)
 }
 let original=null,held=false,checked=false,historyList=[]
 const draftKey=()=> 'drift055:'+auth.currentUser.uid
 function stash(){
  if(!auth.currentUser)return
  try{
   if(draft)sessionStorage.setItem(draftKey(),JSON.stringify({base,draft}))
   else sessionStorage.removeItem(draftKey())
   held=false
  }catch{held=true}
 }
 function resume(){
  if(checked)return
  checked=true
  try{
   const item=JSON.parse(sessionStorage.getItem(draftKey()))
   if(!item?.draft)return
   validate(JSON.parse(item.draft))
   if(item.base!==base){
    if(confirm('临时草稿基于旧版本。打开它以导出备份？不能直接覆盖云端。取消将丢弃此草稿。')){
     base=item.base;original=null;return loadRow({payload:item.draft},true,true)
    }
    stash();return
   }
   if(confirm('检测到本标签页未保存的草稿，恢复为待确认草稿？'))loadRow({payload:item.draft},true,true)
   else stash()
  }catch{}
 }
 async function loadRow(row,initial=false,restore=false,live=false,remote=null){
  if(!online||busy||!linked)return
  clearTimeout(delay);busy=true;loading={row,restore,remote,live};show()
  const session=epoch
  if(!live)frame.inert=true
  try{
   const full=await storage.read(row,false)
   if(session!==epoch||!port||loading?.row!==row)return
   if(live&&draft){busy=false;frame.inert=false;show();schedule();return}
   loading.row=full;port.postMessage({initial,restore,live,payload:full.payload})
  }catch{if(session===epoch){busy=false;frame.inert=base==null;show('读取失败，请重新读取')}}
 }
 function show(message){
  if(linked&&online&&base==null&&!busy&&!message&&frame.inert)return loadRow(latest,true)
  el('legacy').hidden=true;el('blank').hidden=el('historyBtn').hidden=!owner();el('historyBtn').disabled=busy||!online||!linked||base!==latest?.version
  el('blank').disabled=busy||base==null
  el('exportBtn').disabled=busy||base==null
  el('syncState').parentElement.querySelector('strong').textContent='V0.6.1'
  el('syncState').onclick=()=>{if(latest?.uid)alert('最近编辑：'+label(latest)+' · 云端版本 '+latest.version)}
  el('syncState').title=latest?.uid?'最近编辑：'+label(latest)+' · 云端版本 '+latest.version:''
  const stale=latest&&base!==latest.version
  el('syncState').textContent=message||(!online?(latest?'离线 · 等待重新连接':'正在连接云端…'):busy?'正在同步…':stale?(draft?'云端有新版本，请先合并或导出':'云端有更新 · 编辑结束后自动接收'):draft?(manual?'草稿 · 需手动保存':'等待同步…'):base===0?'尚未建库 · 首次保存后创建数据':'最近同步 '+clock(latest?.at))
  el('merge').hidden=!stale||!draft||!original||manual||busy||!online
  if(held&&draft)el('syncState').textContent+=' · 临时备份失败，请导出'
  el('pull').hidden=!(stale&&draft||message?.includes('读取失败'))
  el('pull').textContent=base==null?'重试读取':'加载新版本'
  el('push').hidden=!draft||!!stale
  el('pull').disabled=!online||busy||!port
  el('push').disabled=!online||busy||!draft||!!stale
 }
 function disconnect(){
  checked=held=false;original=null;historyList=[];clearTimeout(delay);linked=manual=false;loading=null;el('versions').close();el('rows').replaceChildren();off?.();port?.close();port=latest=base=draft=null;busy=online=false;show()
 }
 window.addEventListener('beforeunload',e=>{if(draft||busy&&original){e.preventDefault();e.returnValue=true}})
 function catchUp(idle=false){
  if(ready&&linked&&online&&base!=null&&latest?.version>base&&!busy&&!draft&&!document.hidden&&!el('workspaceShell').hidden&&!document.querySelector('dialog[open]')){if(idle===true)loadRow(latest,false,false,true);else port?.postMessage('idle?')}
 }
 document.addEventListener('visibilitychange',catchUp)
 window.addEventListener('pageshow',catchUp)
 setInterval(catchUp,1200)
 function connect(){
  frame.inert=true;const session=epoch
  off=onSnapshot(shared,{includeMetadataChanges:true},s=>{
   if(session!==epoch||s.metadata.hasPendingWrites)return
   online=!s.metadata.fromCache
   if(online){
    latest=s.exists()?s.data():{version:0,payload:null}
    if(base!=null)schedule()
    catchUp()
   }
   show()
  },e=>{if(session===epoch){online=false;show('共享读取失败：'+e.code)}})
 }
 window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||e.origin!=='null'||e.data!=='ready054'||!frame.dataset.loaded||port)return
  const ch=new MessageChannel()
  port=ch.port1
  port.onmessage=({data})=>{
   if(port!==ch.port1)return
   if(Number.isInteger(data?.section))account.section(data.section)
   if(data==='ready'){linked=true;theme()}
   if(data==='idle')return catchUp(true)
   if(data?.draft){draft=data.draft;manual=data.manualOnly;stash();schedule()}
   if(data==='loaded'){
    const head=loading.remote||(!loading.restore&&loading.row)
    if(head){base=head.version;original=head.payload;storage.accept(head);initializeFeed(head)}
    manual=loading.restore;draft=manual?loading.row.payload:null;busy=false;frame.inert=false
    if(checked)stash();else queueMicrotask(resume)
   }
   if(data==='cancel'||data==='failed'){busy=false;frame.inert=base==null;schedule()}
   show(data==='failed'?'载入失败':null)
  }
  el('pull').onclick=()=>{
   if(!online||busy||!latest)return

   loadRow(latest)
  }
  e.source.postMessage('connect054','*',[ch.port2]);show()
 })
 el('exportBtn').onclick=()=>port.postMessage('export')
 el('blank').onclick=()=>{el('versions').close();port.postMessage('blank')}
 el('importFile').onclick=()=>{const input=document.createElement('input');input.type='file';input.accept='.drift'
  input.onchange=()=>{if(input.files[0]&&owner()&&port&&!busy){el('versions').close();port.postMessage({backupFile:input.files[0]})}};input.click()}
 el('merge').onclick=async()=>{
  const before=draft,target=latest,session=epoch
  if(!before||!original||busy||manual)return
  busy=true;frame.inert=true;show()
  try{
   const remote=await storage.read(target,false)
   if(epoch!==session)return
   if(before!==draft||latest.version!==target.version)throw Error('版本已变化，请重试')
   const result=merge(JSON.parse(original),JSON.parse(before),JSON.parse(remote.payload))
   busy=false;frame.inert=false
   if(confirm('修改没有重叠。合并为草稿，检查后再保存到云端？'))return loadRow({payload:JSON.stringify(result)},true,true,false,remote)
  }catch(e){if(epoch===session)alert(e.message+'。未覆盖草稿，请先导出备份。')}
  if(epoch===session){busy=false;frame.inert=false;show()}
 }
 el('trash').onclick=async()=>{
  const rows=el('rows'),session=epoch,source=original,seq=seq56
  if(draft||!source||busy)return alert('请先保存当前工程')
  const a=JSON.parse(source)
  el('explain').textContent='仅保留新版删除操作的恢复入口 30 天。移除入口不会抹除独立历史快照或备份。'
  rows.textContent='读取中…'
  try{
   const list=await getDocsFromServer(query(collection(db,'recycleBin'),orderBy('at','desc')))
   if(session!==epoch||seq!==seq56)return
   rows.replaceChildren()
   const chosen=new Set(),bulk=document.createElement('button')
   function count(){bulk.disabled=!chosen.size;bulk.textContent='移除选中恢复入口（'+chosen.size+' 组）'}
   bulk.onclick=async()=>{
    if(!chosen.size||chosen.size>400)return alert('一次请选择 1 至 400 组')
    if(!owner()||session!==epoch||seq!==seq56||!confirm('永久移除 '+chosen.size+' 组恢复入口？不删除项目和独立历史版本。'))return
    bulk.disabled=true
    try{const batch=writeBatch(db);for(const ref of chosen)batch.delete(ref);await batch.commit();if(session===epoch&&seq===seq56)el('trash').click()}
    catch{count();alert('移除失败，请检查权限和网络')}
   }
   for(const d of list.docs){
    const data=d.data(),days=30-Math.floor((Date.now()-data.at.toMillis())/86400000)
    if(days<=0){await deleteDoc(d.ref);continue}
    const line=document.createElement('div')
    const check=document.createElement('input');check.type='checkbox';check.setAttribute('aria-label','选择本组')
    check.onchange=()=>{if(check.checked)chosen.add(d.ref);else chosen.delete(d.ref);count()}
    line.append(check)
    listRow(line,clock(data.at)+' · 剩余约 '+days+' 天')
    for(const [k,id] of JSON.parse(data.entries)){
     const b=document.createElement('button')
     b.textContent='查看并恢复'+({p:'项目及相机',m:'成员',c:'相机'})[k]+' · '+String(id).slice(-5)
     b.onclick=async()=>{
      try{
       const old=JSON.parse((await storage.read(data,false)).payload)
       const x=old[k].find(y=>y.id===id)
       if(!x||session!==epoch||seq!==seq56||draft||busy||original!==source||latest.version!==base||!(await getDocFromServer(d.ref)).exists())throw Error()
       if(session!==epoch||seq!==seq56||Date.now()-data.at.toMillis()>=2592000000||draft||busy||original!==source||latest.version!==base)throw Error()
       const payload=JSON.stringify(recover(a,old,k,x))
       if(!confirm('恢复「'+(x.name||x.num||id)+'」到草稿？核对后手动保存。'))return
       el('versions').close();loadRow({payload},false,true)
      }catch{alert('记录已恢复、过期、关联不完整或版本已变化，请重新检查')}
     }
     line.append(b)
    }
    const del=document.createElement('button');del.textContent='移除此组恢复入口'
    del.onclick=async()=>{if(confirm('永久移除这组回收站入口？独立历史版本仍保留。'))try{await deleteDoc(d.ref);chosen.delete(d.ref);count();line.remove()}catch{alert('未能移除')}}
    line.append(del);rows.append(line)
   }
   if(!rows.children.length)rows.textContent='回收站为空';else{count();rows.prepend(bulk)}
  }catch{rows.textContent='读取失败，请确认规则并重试'}
 }
 el('activity59').onclick=async()=>{
  const seq=++seq56,rows=el('rows')
  el('vmenu').hidden=true;el('sub56').hidden=false;el('vh').textContent='操作记录';el('explain').textContent='最近 30 次云端保存 · 当地时间'
  rows.textContent='读取中…'
  try{
   const [people,logs]=await Promise.all([getDocsFromServer(collection(db,'roles')),getDocsFromServer(query(collection(db,'auditLogs'),orderBy('at','desc'),limit(30)))])
   if(seq!==seq56||!owner())return
   const names=new Map(people.docs.map(d=>[d.id,d.data().name]))
   rows.textContent=logs.empty?'暂无记录':''
   let day=''
   logs.forEach(d=>{const r=d.data(),date=r.at.toDate().toLocaleDateString()
    if(day!==date){day=date;const h=document.createElement('h3');h.textContent=day;rows.append(h)}
    listRow(rows,'v'+r.version+' · '+clock(r.at)+' · '+(names.get(r.uid)||'原账号')+' · '+(r.details||'').split(',').map(k=>({projects:'项目',members:'成员',contacts:'档案',logistics:'物流',settings:'设置',pictures:'图片',cameras:'相机'}[k]||'工作区')).join('、')+' · '+r.changes+' 条')})
  }catch{rows.textContent='读取失败，请重试'}
 }
 let seq56=0
 function menu(){
  seq56++;el('vmenu').hidden=false;el('sub56').hidden=true;el('vh').textContent='历史与恢复 · 当前 v'+base
 }
 el('historyBtn').onclick=()=>{menu();el('versions').showModal()}
 el('return56').onclick=menu
 const trash=el('trash').onclick
 el('trash').onclick=()=>{++seq56;el('vmenu').hidden=true;el('sub56').hidden=false;el('vh').textContent='回收站';trash()}
 el('cloud56').onclick=()=>history56(false)
 async function history56(bin){
  const session=epoch,rows=el('rows'),seq=++seq56
  el('vmenu').hidden=true;el('sub56').hidden=false;el('vh').textContent=bin?'回收站':'云端历史版本'
  el('explain').textContent='最近 5 个版本 · 恢复后先预览，保存后才会共享。'
  historyList=[];rows.textContent='读取中…'
  try{
   const snapshots=await Promise.all([0,1,2,3,4].map(i=>getDocFromServer(hist(i))))
   if(session!==epoch)return
   rows.textContent='暂无历史版本'
   const list=snapshots.filter(s=>s.exists()).map(s=>s.data()).sort((a,b)=>b.version-a.version)
   if(seq!==seq56)return
   historyList=list
   if(bin){if(draft||!original||busy){rows.textContent='请先保存当前工程';return}return trash()}
   el('vh').textContent='云端历史版本（'+list.length+'）'
   if(list.length)rows.replaceChildren()
   for(const r of list){
    const b=document.createElement('button')
    const card=document.createElement('div'),preview=document.createElement('section')
    b.textContent='对比 v'+r.version+' · '+label(r)
    const start=base
    const valid=()=>session===epoch&&seq===seq56&&owner()&&el('versions').open&&!busy&&!draft&&online&&start===base&&base===latest?.version
    b.onclick=async()=>{
     if(!valid())return alert('请先保存草稿并核对云端版本')
     b.disabled=true
     try{
      const full=await storage.read(r,false)
      if(!valid())return
      const now=JSON.parse(original),then=JSON.parse(full.payload)
      preview.innerHTML='<table><thead><tr><th>类型</th><th>当前</th><th>历史</th><th>变化</th></tr></thead><tbody></tbody></table>'
      for(const [key,title] of [['p','项目'],['m','成员'],['c','相机']]){
       const size=data=>data[key].filter(x=>!x.deleted).length
       const a=size(now),z=size(then),tr=preview.querySelector('tbody').insertRow()
       for(const v of [title,a,z,(z>a?'+':'')+(z-a)])tr.insertCell().textContent=v
      }
      const take=document.createElement('button');take.textContent='恢复 v'+r.version+' 到草稿'
      take.onclick=()=>{
       if(!valid())return alert('当前版本已变化，请重新对比')
       if(!confirm('数量相同的记录也可能有修改。载入历史版本作为草稿？手动保存后才会共享。'))return
       el('versions').close();loadRow(full,false,true)
      }
      preview.append(take);card.append(preview)
     }catch{alert('历史读取失败，请重试')}finally{b.disabled=false}
    }
    card.append(b);rows.append(card)
   }
  }catch{rows.textContent='读取失败，请检查网络和新版规则'}
 }
 window.addEventListener('online',()=>{if(ready&&online&&!busy){schedule();catchUp()}})
 el('push').onclick=()=>saveCloud(false)
 async function saveCloud(auto){
  clearTimeout(delay)
  if(auto&&manual)return
  if(auto&&base===0){manual=true;return show('首次建库，请点“保存到云端”确认')}
  if(!ready||!online||busy||!draft||latest.version!==base)return
  if(base===0&&!owner()){manual=true;return show('请超级管理员先初始化')}
  try{validate(JSON.parse(draft))}catch(e){manual=true;show('未保存：'+e.message);return}
  if(new Blob([draft]).size>32000000){manual=true;show('超出容量，请先导出');return alert('超过 32 MB，请先导出草稿，减少图片后再保存。')}
  if(!auto&&!confirm('将整个草稿保存到共享工作区并替换上一版，启用的管理员可见。确认保存？'))return
  const payload=draft,expected=base,session=epoch,uid=auth.currentUser.uid
  busy=true;show()
  try{
   const apply=await runTransaction(db,async tx=>{
    const s=await tx.get(shared)
    if(session!==epoch||!ready)throw Error()
    if((s.exists()?s.data().version:0)!==expected)throw Error('conflict')
    tx.set(feed,displayData(payload,expected+1))
    if(s.exists()){
     const prior=original&&JSON.parse(original),next=JSON.parse(payload)
     if(prior&&prior.id===next.id){
      const gone=removed(next,prior).filter(([k,x])=>k!=='c'||next.p.some(p=>p.id===x.pid))
      if(gone.length)tx.set(doc(collection(db,'recycleBin')),{manifest:s.data().manifest,entries:JSON.stringify(gone.map(([k,x])=>[k,x.id])),at:serverTimestamp(),version:expected})
     }
     tx.set(hist(expected),s.data())
    }
    return storage.commit(tx,shared,payload,expected+1,uid)
   })
   if(session!==epoch)return
   apply();original=payload;base=expected+1
   if(latest.version<base)latest={version:base,payload,uid}
   if(draft===payload){draft=null;manual=false;stash();port.postMessage('saved')}
   if(draft)stash();busy=false;show();schedule()
  }catch(e){if(session===epoch){busy=false;manual=manual||e.message!=='conflict';show(e.message==='conflict'?'版本冲突，请先导出再载入':'未保存：'+(e.code||'请重试'))}}
 }
 function diagnose(){el('viewer').hidden=true;el('workspaceShell').hidden=true;el('topbar').hidden=el('diagnostic').hidden=false}
 function resetWorkspace(){viewOff();el('logRows').replaceChildren();el('viewBody').replaceChildren();el('panel').close();el('team').replaceChildren();el('staffForm').reset();disconnect();diagnose();frame.src='about:blank';frame.dataset.loaded=''}
 function access(ok){ready=ok;el('enter').disabled=!ok;if(!ok)diagnose();else show()}

 el('enter').onclick=()=>{if(me?.active&&me.role==='viewer'){el('diagnostic').hidden=el('topbar').hidden=true;el('viewer').hidden=false;return}if(!ready||!auth.currentUser)return;if(!frame.dataset.loaded){connect();frame.src='/workspace.html?v=061';frame.dataset.loaded='yes'}el('topbar').hidden=el('diagnostic').hidden=true;el('workspaceShell').hidden=false}
 for(const id of ['historyBtn','exportBtn','teamBar']){
  const action=el(id),proxy=document.createElement('button')
  proxy.textContent=action.textContent;proxy.type='button'
  const syncAction=()=>{proxy.textContent=action.textContent;proxy.hidden=el('workspaceShell').hidden||action.hidden;proxy.disabled=action.disabled}
  const monitor=new MutationObserver(syncAction)
  for(const node of [action,el('workspaceShell')])monitor.observe(node,{childList:node===action,attributes:true,attributeFilter:['hidden','disabled']})
  proxy.onclick=()=>{el('account').close();action.click()}
  el('quick60').append(proxy);syncAction()
 }
 function logout(){if((draft||busy&&original)&&!confirm('退出会丢失未上传的草稿。确认退出？'))return;try{sessionStorage.removeItem(draftKey())}catch{};signOut(auth).catch(report)}
 const account=accounts(auth,db,logout)
 let registeringName=''
 el('submit').disabled=el('google').disabled=false
 let registering=false,waiting61=false
 function valid61(){
  const pw=el('pw').value,ok=!registering||(pw.length>=8&&/[A-Z]/.test(pw)&&/[a-z]/.test(pw))
  el('submit').disabled=waiting61||!ok
  el('hint61').hidden=!registering
  el('hint61').textContent=(ok?'✓ ':'')+'至少 8 位，包含英文大写和小写字母'
  return ok
 }
 el('pw').addEventListener('input',valid61)
 el('probe61').onclick=async()=>{
  const b=el('probe61');b.disabled=true;b.textContent='正在检查连接…'
  const result=await Promise.all([['网页','/__/firebase/init.json'],['认证','https://identitytoolkit.googleapis.com/'],['数据库','https://firestore.googleapis.com/']].map(async ([k,url])=>{
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000)
   try{await fetch(url,{signal:controller.signal,cache:'no-store',credentials:'omit',mode:'no-cors',referrerPolicy:'no-referrer'});return k+'有响应'}
   catch{return k+'未连接'}finally{clearTimeout(timer)}
  }))
  b.textContent=result.join(' · ')+'（仅测网络，点击重试）';b.disabled=false
 }
 function mode(value){
  registering=value
  el('nickBox').hidden=el('newName').disabled=!value
  el('forgot').hidden=value
  el('loginTitle').textContent=value?'注册账号':'账号登录'
  el('submit').textContent=value?'注册并登录':'登录'
  el('switchAuth').textContent=value?'已有账号？返回登录':'注册账号'
  el('repeatBox').hidden=el('repeat').disabled=!value
  el('pw').autocomplete=value?'new-password':'current-password'
  el('pw').value=el('repeat').value=el('msg').textContent='';valid61()
 }
 el('switchAuth').onclick=()=>mode(!registering)
 async function login(fn){
  if(waiting61)return;waiting61=true;el('probe61').hidden=true
  const buttons=['submit','google','switchAuth','remember61'].map(el)
  buttons.forEach(b=>b.disabled=true)
  el('msg').textContent=''
  try{await fn()}catch(e){
   registeringName=''
   if(e.code==='auth/network-request-failed'){el('msg').textContent='无法连接账号服务。请检查网络后重试。';el('probe61').hidden=false}
   else if(e.code==='auth/email-already-in-use'){
    mode(false);el('msg').textContent='该邮箱已注册，请直接登录，或使用原来的 Google 账号。';el('pw').focus()
   }else el('msg').textContent=({'auth/weak-password':'密码强度不足，请设置更长、更复杂的密码。','auth/invalid-credential':'邮箱或密码不正确，请重试。','auth/operation-not-allowed':'此登录方式未启用，请联系超级管理员。'})[e.code]||'操作未完成：'+(e.code||'请检查网络')
  }finally{buttons.forEach(b=>b.disabled=false);el('pw').value=el('repeat').value='';waiting61=false;valid61()}
 }
 el('login').onsubmit=e=>{
  e.preventDefault()
  if(waiting61||!valid61())return
  if(registering&&el('pw').value!==el('repeat').value){el('msg').textContent='两次输入的密码不一致';return}
  registeringName=registering?el('newName').value.trim():''
  if(registering&&!registeringName){el('msg').textContent='请填写昵称';return}
  login(()=>(registering?createUserWithEmailAndPassword:signInWithEmailAndPassword)(auth,el('email').value.trim(),el('pw').value))
 }
 el('copyUid').onclick=async()=>{try{await navigator.clipboard.writeText(auth.currentUser.uid);el('copyUid').textContent='已复制 UID'}catch{el('copyUid').textContent='请手动复制上方 UID'}}
 el('remember61').onchange=async()=>{
  if(waiting61)return
  waiting61=true
  const items=['google','submit','switchAuth','remember61'].map(el)
  items.forEach(item=>item.disabled=true)
  try{await setPersistence(auth,el('remember61').checked?browserLocalPersistence:browserSessionPersistence)}
  catch{el('remember61').checked=!el('remember61').checked;el('msg').textContent='无法更改登录保存方式，请检查浏览器存储权限。'}
  finally{items.forEach(item=>item.disabled=false);waiting61=false;valid61()}
 }
 el('google').onclick=()=>login(()=>signInWithPopup(auth,new GoogleAuthProvider()))

 onAuthStateChanged(auth,user=>{
  el('feed61').hidden=true;stop();account.begin(user);const registration=registeringName;registeringName='';me=null;storage=adapter(db);el('teamBar').hidden=el('manage').hidden=true;const session=++epoch
  resetWorkspace();access(false);el('msg').textContent=''
  el('login').hidden=!!user;el('work').hidden=!user
  mark('read','等待授权');mark('write','未测试');mark('live','未连接')
  mark('auth',user?'已登录':'未登录',!!user)
  el('who').textContent=user?'当前 UID：'+user.uid:''
  el('result').textContent='等待服务器响应'
  el('loginTitle').textContent=user?'我的账号':'账号登录'
  el('copyUid').hidden=el('enter').hidden=true
  if(!user){mode(false);el('remember61').checked=false;el('remember61').onchange();return}
  let pending=false
  const watch=onSnapshot(profile(user.uid),{includeMetadataChanges:true},s=>{
   if(session!==epoch||s.metadata.fromCache||s.metadata.hasPendingWrites)return
   const next=s.data()
   if(me&&(!next?.active||next.role!==me.role)){el('feed61').hidden=true;try{sessionStorage.removeItem(draftKey())}catch{};resetWorkspace();storage=adapter(db)}
   me=next;account.role(next,registration)
   el('teamBar').hidden=el('manage').hidden=!owner()||!me?.active

   el('result').textContent=''
   el('enter').hidden=!me?.active
   el('copyUid').hidden=true
   el('copyUid').textContent='复制 UID'
   el('loginTitle').textContent='我的账号'
   if(!me?.active){
    pending=!me;access(false);el('loginTitle').textContent=me?'账号已停用':'等待超级管理员授权'
    el('who').textContent=(user.email||'')
    el('result').textContent=me?'如需重新启用，请联系超级管理员。':'正在提交账号申请…'
    return
   }
   el('msg').textContent=''
   mark('read',roles[me.role],true);mark('live','已连接',true)
   el('who').textContent=me.name+' · '+roles[me.role];el('who').prepend(glyph(me.role))
   access(me.role!=='viewer')
   viewOff()
   el('enter').textContent=me.role==='viewer'?'进入只读工作区':'进入管理系统'
   if(me.role==='viewer'){
    el('enter').disabled=false
    el('viewStatus').textContent='正在同步…'
    viewOff=onSnapshot(feed,{includeMetadataChanges:true},d=>{
     if(session!==epoch||me!==next||d.metadata.fromCache)return
     const rec=d.data(),items=JSON.parse(rec?.data||'[]')
     board(el,items);el('viewStatus').textContent='已开放 '+items.length+' 个项目'
     el('result').textContent=el('viewStatus').textContent+(items.length?' · '+items.slice(0,3).map(x=>x.title).join('、'):'')
    },()=>{if(session===epoch&&me===next){board(el,[]);el('result').textContent=el('viewStatus').textContent='看板不可用，请联系负责人'}})

   }
   if(pending){pending=false;el('enter').click()}
  },e=>{if(session===epoch){account.clear();resetWorkspace();access(false);report(e)}})
  stop=()=>{watch();viewOff()}
 })
}
start().catch(e=>{mark('host','读取失败');report(e)})
