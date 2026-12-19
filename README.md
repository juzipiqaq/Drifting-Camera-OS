# 漂流相机 Drifting Camera OS · V0.5.1

在线测试版。目标：验证 Firebase 登录、白名单和 V0.1.0 管理界面的衔接。
**只允许虚构数据，暂不用于真实业务。** 管理界面的数据仅在 iframe 内存中，刷新/退出/权限失效会清空；联机诊断页仍仅同步随机测试码。暂时隐藏工程导入，保留测试工程导出。沙箱限制剪贴板、弹窗或外部链接等操作；Safari 下载兼容性仍待验证。静态前端源码是公开的，真正的云数据库授权仍由 Firestore Rules 执行。

## 文件结构

- public/：已构建，可直接部署。不需要重新安装依赖。
- client.js：登录、授权、诊断及临时工作区入口。
- workspace/：从 V0.1.0 Rev2 分离的业务界面源码、地理数据、样式、文档和构建脚本。
- firestore.rules：沿用已测试的 V0.5.0 规则，不需要更新。
- firebase.json / .firebaserc：只指定 driftingcamera 站点。
- .github/workflows/：提前准备的自动部署配置（默认不开启）。
- tests/：本地测试脚本。

## Mac 手动部署（推荐先完成此步）

终端 cd 到本文件所在目录（拖拽文件夹），运行：

```sh
npx firebase-tools deploy --only hosting:driftingcamera --project drifting-camera-os
```

不必再次 firebase init 或 login（如果之前已登录），也不需要重新配置 Firestore。
打开 https://driftingcamera.web.app ，使用现存测试账号，确认 V0.5.1，进入管理工作区。
在联机诊断页发送信号可重复 V0.5.0 测试。
回滚：下载/进入原 V0.5.0 driftingcamera 工程，执行原部署命令，或在 Hosting 版本历史回滚。

## GitHub 自动部署（网页验证之后再进行）

保留现有 main 分支和 GitHub Pages V0.0.7；另建 cloud-beta 分支（或独立私有仓库），完整上传本工程，包含隐藏文件 .firebaserc / .github，不上传 node_modules、真实 .drift、私人资料或凭据。
此工作流仅在 cloud-beta 且仓库 Actions 变量 ENABLE_FIREBASE_DEPLOY 值为 true 时执行。需先建立只具 Hosting 部署权限的服务账号，并把凭据作为 GitHub Actions secret FIREBASE_SERVICE_ACCOUNT_DRIFTING_CAMERA_OS 保存（不要放进代码、聊天或公开仓库）。也可以采用 Firebase 官方 CLI 的 GitHub 集成，让其创建所需凭据与 secret；在启用前检查自动生成的 workflow 仅部署 cloud-beta 对应站点，不覆盖现有配置和 Firestore 规则。完成凭据和分支配置后再设变量 true。
官方文档：https://firebase.google.com/docs/hosting/github-integration
正式连接、配置 secret、首次 Actions 部署尚未完成；先不启用。

## 后续开发 / 本地构建

```sh
npm ci
npm run build
```

Python 3 + Node.js。生成 public/workspace.html 与 public/app.js。
保留仓库中生成的 public/ 文件。
业务数据云端化、权限分级、编辑冲突、隐私合规、真实工程迁移尚未完成。大陆无 VPN 可用性仍未验证。
