# Drifting Camera OS 漂流相机在线管理系统

**[在线使用 →](https://juzipiqaq.github.io/Drifting-Camera-OS/)** 

**[下载离线版](https://github.com/juzipiqaq/Drifting-Camera-OS/releases/latest)**

**[更新记录](CHANGELOG.md)**

**V0.0.7** · 中文界面 · 本地优先 · 无需后端

Drift 为一次性胶片相机的多人接力拍摄活动设计。从建立季度项目、分配相机，到记录寄送、冲扫、费用与发布，团队可以在浏览器里管理同一份工程。

> 在线版和离线版不自动同步。切换前请先导出加密的 `.drift` 工程，再在目标浏览器中导入。

## 本地使用

1. 下载根目录的 `index.html`，使用近期桌面版 Chrome 或 Edge 打开。无需安装或联网。
2. 新建季节、外派或测试项目。先建成员档案，再分配相机；项目名单和实际持机名单可以不同。
3. 在「相机与物流」选择机型，按站录入运单和签收状态。指定首站城市优先于成员地址，外派默认从重庆出发。地图不提供实时定位。
4. 在「Film Lab 冲扫」填写有效张数、总张数与费用，在「发布管理」保存 HTTP 或 HTTPS 链接。发布按钮只打开原文，不代发内容。
5. 交接前使用右上角「导出工程」，将加密的 `.drift` 文件交给下一位负责人，密码另发。导入会替换当前工作区，不会合并。

**从 V0.0.6 升级：** 先用旧版导出备份。打开新版，导入工程并核对项目、成员、相机和费用。更换文件路径、浏览器或网站地址可能看不到原缓存。请保留原备份。

## 数据与隐私

- 不提供账户权限或实时同步。工作区在浏览器 localStorage 明文保存，受存储空间和清缓存影响。保存计数不是备份；使用共享设备前请确认安全。
- 工程包含成员姓名、电话、地址及图片。只向授权人员交接；不要将工程、业务数据、截图、密码或真实名单提交到仓库。成员地址复制后会进入系统剪贴板。
- 项目导出使用 Web Crypto、PBKDF2-SHA256 和 AES-GCM。建议使用独立长密码；密码丢失无法恢复。只导入可信文件。
- 地址识别和路线推荐需要人工核对；海外城市库不完整。地图为离线简化示意图，并非审定标准地图。公开展示前核验地图、商标、素材和数据使用权限。

## 开发

- `src/index.html`、`src/css/style.css`、`src/js/`：页面模板、样式与业务逻辑。
- `assets/data/geo.js`、`assets/data/asia.js`：离线地理数据。来源包括 DataV 中国省市边界、Natural Earth、dataofjapan/land 和 g0v/twgeojson。
- `CHANGELOG.md`：应用内更新记录的数据源。沿用当前标记格式后重新构建。
- `backend/snapshot.py`：可选的 SQLite 快照归档工具，未与页面连接。请把数据库保存在仓库之外。

在仓库根目录执行：

```sh
python3 scripts/build.py
python3 -m pip install playwright
CHROME=/path/to/chromium python3 tests/check.py
```

构建使用 Python 3 标准库，生成可独立运行的 `index.html`。测试需配置实际的 Chromium 可执行文件路径。请同时提交源码和生成的页面。

## 上传顺序

只部署网页：将根目录 index.html 放在站点根目录即可，不需要其他依赖。不要用 src/index.html 替换，它是带占位符的模板。

维护完整仓库：先上传根目录 index.html、README.md、CHANGELOG.md 和 .gitignore，再按原目录名上传 assets、src、scripts、tests、docs、backend。不要将子目录中的文件全部平铺。assets 存放地图及 Logo；src/js 中的脚本按数字顺序拼接，不是可各自运行的独立页面。修改源码后运行构建脚本，重新提交根目录的 index.html。涉及个人资料的文件请保留在仓库之外。
