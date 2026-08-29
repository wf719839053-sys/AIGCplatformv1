# 灵犀 AIGC 原型：GitHub Pages 上传说明

## 这个文件包可以做什么

本目录同时包含 React/Vite 完整源码和 GitHub Pages 自动发布配置。上传到 GitHub 后，每次向 `main` 分支提交代码，GitHub Actions 会自动构建 `dist/client` 并发布 H5 页面。

## 建议的上传方式

1. 在 GitHub 新建一个空仓库，不要勾选自动生成 README、`.gitignore` 或 License。
2. 解压本文件包，将本目录内的全部文件和文件夹上传到仓库根目录。不要只上传外层文件夹，也不要直接上传 ZIP 后停止。
3. 确认仓库默认分支名为 `main`。
4. 进入仓库 `Settings → Pages`。
5. 在 `Build and deployment → Source` 中选择 `GitHub Actions`。
6. 打开仓库 `Actions` 页面，等待 `Deploy Lingxi AIGC prototype to GitHub Pages` 执行完成。
7. 回到 `Settings → Pages` 查看公开访问地址，通常为：`https://你的用户名.github.io/仓库名/`。

## 必须保留的文件

- `.github/workflows/deploy-pages.yml`：自动构建和发布页面。
- `src/`：React 原型源码。
- `public/`：家具图片等静态资源。
- `index.html`、`vite.config.mjs`：页面入口和 GitHub Pages 兼容配置。
- `package.json`、`package-lock.json`：依赖及构建命令。
- `scripts/`、`worker/`、`.openai/`：现有交付构建脚本所需文件。

## 本地继续开发

```bash
npm install
npm run dev
```

修改完成后可以在本地验证：

```bash
npm run build
npm run preview
```

## 注意事项

- 不要上传 `node_modules`。
- `.github` 是隐藏目录，但必须完整上传，否则不会自动发布。
- `dist/client` 是已经构建好的静态版本，方便检查；日常开发仍应修改 `src/` 后重新构建。
- 当前项目采用相对资源路径，可兼容普通 GitHub Pages 项目地址中的仓库子路径。
- 原型交互为前端本地状态，不包含真实上传、模型调用或后端任务接口。
