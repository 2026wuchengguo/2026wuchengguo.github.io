# 网上衣橱（静态版）

学号：2636030223　专业：计算机应用技术

一个纯前端的服装电商演示网站：商品浏览、搜索筛选、商品详情、本地购物车、登录注册、下单与支付全部在浏览器中完成，不需要后端服务和数据库。

## 功能清单

- 首页：8 件商品展示，按名称搜索，按类别（衣服 / 帽子 / 鞋）和风格（时尚 / 休闲 / 正式 / 运动）筛选，价格排序
- 商品详情：尺码选择、数量加减、加入购物车、同类推荐
- 购物车：数量增减、删除商品、小计与合计、空购物车提示
- 登录 / 注册：本地账号校验，支持学号或手机号登录
- 结算下单：未登录会先跳转登录，登录后生成订单并清空购物车
- 我的订单：待支付 / 已支付状态、支付、删除待支付订单
- 响应式布局，适配手机和桌面浏览器

## 技术栈

- HTML5 + CSS3（Flex / Grid、CSS 变量、媒体查询）
- 原生 JavaScript（ES6，无框架、无构建步骤）
- localStorage 持久化购物车、账号、订单数据
- 商品图片为自绘 SVG，本地加载，无外部依赖

## 目录结构

```
2026-front-final-project/
├── index.html          首页
├── detail.html         商品详情
├── cart.html           购物车
├── login.html          登录 / 注册
├── orders.html         我的订单
├── css/
│   └── style.css       全局样式
├── js/
│   ├── data.js         商品静态数据
│   ├── common.js       公共逻辑（存储、导航、页脚、提示）
│   ├── home.js         首页
│   ├── detail.js       详情页
│   ├── cart.js         购物车
│   ├── login.js        登录注册
│   └── orders.js       订单
└── assets/
    └── img/            8 张商品 SVG 图片
```

## 运行方式

方式一：直接双击 `index.html`，用浏览器打开即可（无需安装任何环境）。

方式二：使用本地静态服务器（推荐，行为与线上一致）：

```powershell
# 在项目根目录执行，任选一种
python -m http.server 8080
npx http-server -p 8080
```

然后访问 http://localhost:8080 。VS Code 安装 Live Server 插件后，右键 `index.html` 选择 Open with Live Server 也可以。

## 测试账号

- 学号：`2636030223`，密码：`123456`（首次登录会自动写入本地）
- 也可以在「注册」页自行注册新账号

> 所有账号、购物车、订单都保存在当前浏览器的 localStorage 中，清除浏览器数据后会恢复初始状态。

## 部署到 GitHub Pages（可选加分项）

1. 在 GitHub 新建仓库，仓库名必须是 **`2026-front-final-project`**，不要勾选初始化 README。
2. 在项目根目录执行：

```powershell
git init -b main
git add .
git commit -m "期末静态网站：网上衣橱"
git remote add origin https://github.com/<你的用户名>/2026-front-final-project.git
git push -u origin main
```

3. 打开仓库 `Settings → Pages`，Source 选择 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)`，保存。
4. 等待 1–2 分钟后访问 `https://<你的用户名>.github.io/2026-front-final-project/`。

本站全部使用相对路径，无构建步骤，可直接部署到任何静态托管（GitHub Pages、Netlify、Vercel、Cloudflare Pages）。

## 常见问题

- 打开后购物车是空的：数据存在 localStorage，换浏览器或清除站点数据后会重置。
- 图片不显示：确认 `assets/img` 目录完整，且是通过浏览器打开页面（不是只打开单个 HTML 片段）。
- 端口被占用：换一个端口启动本地服务器即可。
