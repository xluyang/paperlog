# Paperlog 部署指南

支持两种零配置部署方式：Cloudflare Pages 与 GitHub Pages。

## Cloudflare Pages

### 方式一：控制台连接（推荐）

1. 将项目推送到 GitHub 仓库
2. 打开 [Cloudflare 控制台](https://dash.cloudflare.com/) → **Workers & Pages** → **创建** → **Pages**
3. 连接你的 GitHub 仓库
4. 构建设置：
   - **构建命令**：`npm run build`
   - **输出目录**：`dist`
5. 点击「保存并部署」

部署完成后自动分配 `https://<project>.pages.dev` 域名。

### 方式二：Wrangler CLI（可选）

```bash
npm install -g wrangler
wrangler pages deploy dist
```

## GitHub Pages

### 自动部署（推荐）

仓库已内置 `.github/workflows/deploy.yml`：

1. 推送代码到 `main` 分支
2. 仓库 **Settings** → **Pages** → **Source** 选择 **GitHub Actions**
3. 每次 push 自动构建部署

部署地址：`https://<user>.github.io/<repo>/`

> ⚠️ GitHub Pages 部署在子路径下（`/<repo>/`），需要在 `astro.config.mjs` 里设置正确的 `base`：
> ```js
> export default defineConfig({
>   site: 'https://<user>.github.io',
>   base: '/<repo>/',
> });
> ```
> Cloudflare Pages 部署在根路径，`base` 留空即可。

## 自定义域名

### Cloudflare Pages

控制台 → 你的 Pages 项目 → **自定义域** → 添加域名，并按提示配置 DNS。

### GitHub Pages

仓库 Settings → Pages → **Custom domain** 填写域名，并在 DNS 添加 CNAME 记录。

## 站点配置

部署前记得改这几处：

1. `src/config.ts` —— 站点名、作者、描述、社交链接、关于页（`about`）
2. `astro.config.mjs` —— `site` 字段（你的最终域名）
3. `public/logo.svg` —— 换成你自己的品牌 logo（可选）

> 📎 **附件无需额外处理**：文章图片放在 `src/content/blog/assets/` 下，
> `npm run build` 会通过 `prebuild` 钩子自动同步到 `public/assets/` 并打进产物，
> 部署后即可正常访问，无需手动上传或改配置。
