# 灵犀 AIGC 平台前端原型

这是灵犀 AIGC 平台的 React/Vite 前端原型，已配置 GitHub Pages 自动发布。

## 本地开发

```bash
npm install
npm run dev
```

## 构建页面

```bash
npm run build
npm run preview
```

构建结果位于 `dist/client/`。

## 发布到 GitHub Pages

将项目文件上传到 GitHub 仓库根目录，在仓库 `Settings → Pages` 中选择 `GitHub Actions`。推送到 `main` 分支后，`.github/workflows/deploy-pages.yml` 会自动构建并发布页面。

完整操作步骤请查看 `README_GITHUB上传说明.md`。
