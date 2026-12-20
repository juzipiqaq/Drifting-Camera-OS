# 漂流相机 Cloud · V0.5.8

> 本版需要先完成 [数据库预检和迁移](docs/releases/V058.md)，不可直接推送替换旧版。
漂流相机的项目、相机物流、冲扫与发布协作工具。当前分支为 cloud-beta，仍处于验证阶段。

## 协作方式

管理员可以读写业务数据，超级管理员另可管理授权、恢复历史和设置观察员范围。
观察员只能查看已开放项目的独立看板。城市路线默认关闭。看板由可信客户端生成，不应将管理员权限授予不可信账号。

## 开发

使用 Node.js、npm 和 Python 3，在仓库根目录执行：

```sh
npm ci
npm test
npm run build
```

- [src](src/)：登录、同步、记录拆分、冲突处理与只读看板。
- [workspace](workspace/)：业务页面源码、样式、地图资源及构建脚本。
- [public](public/)：Hosting 发布目录。保留生成文件，改动源码后重新构建并提交产物。
- [tests](tests/)：单元与模拟测试；npm test 不包含真实账号、规则模拟器或浏览器验收。
- [scripts](scripts/)：本地兼容性预检。旧版说明中的 preflight054.mjs 已移入此处。
- [版本说明](docs/releases/) · [更新记录](workspace/CHANGELOG.md) · [早期文档](docs/archive/)（仅供历史参考，不作为当前部署指令）。

## 发布与隐私

推送 cloud-beta 可能触发线上 Hosting 自动部署。Firestore 规则需单独验证和发布。
禁止提交真实工程、成员资料、密码、服务账号密钥、临时凭据或调试日志。不要将备份放入 public。
