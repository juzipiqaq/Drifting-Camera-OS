# 漂流相机 · Drifting Camera OS

**V0.5.8 · 云端稳定版** ｜ [打开管理系统](https://driftingcamera.web.app)

从第一台相机寄出到最后一卷胶片冲扫，团队可以在同一个工作区跟进每个项目。

## 功能

- 项目与成员：项目分组、成员档案、人员和相机分配、双地址 Excel 导出。
- 相机与物流：跟进相机流转，在漂流地图查看路线。
- Film Lab 与发布：记录冲扫结果、作品链接，分析费用与出片率。
- 团队协作：云端同步、历史版本、冲突处理与加密工程备份。

## 权限

新账号需获授权。超级管理员负责账号授权、历史恢复及观察员范围设置；
管理员维护业务数据；观察员只读访问获授权的脱敏看板。
仅向可信人员授予管理权限。

## 开发与发布

安装 Node.js、npm 和 Python 3，在根目录依次执行：

    npm ci
    npm test
    npm run build

自动化测试不替代规则模拟器与浏览器验收。提交源码时请同步构建产物。
main 保存稳定版；cloud-beta 用于开发，目前推送该分支可能触发线上 Hosting 部署。
Firestore 安全规则单独验证和发布。

| 目录 | 用途 |
| --- | --- |
| src | 账号、数据模型、同步和观察员看板 |
| workspace | 业务界面、地图资源与构建脚本 |
| public | Firebase Hosting 发布产物 |
| tests | 自动化测试 |
| tools/database | Firestore 规则测试 |
| .github/workflows | 自动部署 |

[版本说明](docs/releases/) · [工作区更新记录](workspace/CHANGELOG.md)

历史说明仅供查阅，旧迁移命令已退役。不要将真实工程、成员资料、密码、凭据或备份提交到仓库或放入 public。
