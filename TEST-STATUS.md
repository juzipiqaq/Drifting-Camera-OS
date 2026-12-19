# V0.5.1 测试状态
- Node.js 语法检查：client.js、已构建 Firebase bundle、已构建工作区脚本通过。
- Node.js 模拟 Firebase 回调：未授权阻止进入、缓存结果不授予访问、授权进入、诊断页切换、权限拒绝清空 iframe，通过。
- 工作区持久存储隔离静态检查：无 localStorage 调用，通过。
- Playwright 浏览器端到端测试脚本已随工程提供，但本执行环境缺少 Chromium 二进制，未运行成功。需在真实浏览器测试项目管理、成员、地图、剪贴板和下载。
- V0.5.1 尚未实际部署，Firebase 真实连接和大陆网络尚待验证。
