# 钻探管理系统 — 在线共享版

免费部署到 Railway / Render / Glitch，所有人通过同一个网址访问，数据自动同步。

## 部署到 Railway（推荐，最简单）

1. 注册 [Railway.app](https://railway.app)（用 GitHub 登录）
2. 点击 **New Project → Deploy from GitHub repo**
3. 上传此文件夹到 GitHub，关联仓库
4. Railway 自动部署，部署完成会生成 `https://xxx.up.railway.app`
5. 所有人打开这个网址即可使用

## 部署到 Render

1. 注册 [Render.com](https://render.com)（用 GitHub 登录）
2. 点击 **New + → Web Service**
3. 连接 GitHub 仓库，选 Node 环境
4. Start Command: `node server.js`
5. 部署完成生成 `https://xxx.onrender.com`

## 部署到 Glitch

1. 打开 [Glitch.com](https://glitch.com)，登录
2. 点击 **New Project → Import from GitHub**
3. 或直接上传此文件夹

## 本地测试

```bash
cd drilling-online
npm install
npm start
# 打开 http://localhost:3000
```

## 功能

- 钻孔管理（增删改）
- 每日进尺录入（自动累计）
- 进度汇报（日期区间 + 复制摘要）
- 导出 Excel（每个钻孔独立 Sheet）
- **多人在线同步**（5 秒自动刷新）
