<div align="center">

# Paperlog

**一套中文优先的「纸质研报风」静态博客平台，基于 Astro 构建，支持 Cloudflare Pages / GitHub Pages 零配置部署。**

![Astro](https://img.shields.io/badge/Astro-5.x-FF5D01?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=node.js&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Deploy-Cloudflare_Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222222?style=flat-square&logo=github&logoColor=white)
![Last commit](https://img.shields.io/github/last-commit/xluyang/paperlog)
![License](https://img.shields.io/github/license/xluyang/paperlog)
![Top language](https://img.shields.io/github/languages/top/xluyang/paperlog)
![Repo size](https://img.shields.io/github/repo-size/xluyang/paperlog)
![Stars](https://img.shields.io/github/stars/xluyang/paperlog?style=social)

暖羊皮纸底、单一墨蓝、衬线排版、发丝线分层 —— 拒绝冷灰、硬阴影与花哨动效，把屏幕当作一张 A4 纸。

适合喜欢「研报 / 档案 / 纸质刊物」质感的个人博客、技术笔记与专题手册。

</div>

## 目录

- [简介](#简介)
- [效果预览](#效果预览)
- [特性](#特性)
- [快速开始](#快速开始)
- [安装](#安装)
- [使用方法](#使用方法)
- [配置](#配置)
- [结构化地图](#结构化地图)
- [架构与工作原理](#架构与工作原理)
- [目录结构](#目录结构)
- [部署](#部署)
- [检查](#检查)
- [常见问题](#常见问题)
- [致谢](#致谢)
- [许可证](#许可证)
- [Star History](#star-history)

## 简介

Paperlog 是一套从零实现的中文优先静态博客平台，基于 [Astro](https://astro.build/) 构建。它把「纸质研报」的印刷语言搬上网页：暖羊皮纸底、唯一的墨蓝点缀、衬线字体与发丝线分层，用留白与字号而不是卡片和阴影来建立层级。

与常见的「卡片式」博客模板不同，Paperlog 强调**写作的网状结构**：`[[双链]]` 在构建期自动解析为链接，被引用的文章自动生成反链；配合结构化地图，能把零散笔记组织成「专题 → 章节 → 笔记」的手册式目录。全站静态输出，无后端、无数据库、无运行时框架。

> 视觉设计受 [tw93/kami](https://github.com/tw93/kami) 启发，但 Paperlog 是完全独立的实现，不包含 kami 的任何代码、字体或品牌资产（详见 [致谢](#致谢)）。

## 效果预览

<div align="center">

![Paperlog 首页、文章页与关于页](docs/readme-banner.png)

</div>

## 特性

- 🖋 **纸质研报风** — A4 纸感（210 mm 宽）、暖羊皮纸底 `#f5f4ed`、单一墨蓝 `#1B365D`、发丝线分层
- 🔗 **双链 / 反链** — `[[标题]]` 构建期自动解析，反链零维护，支持别名与自定义显示文字
- 🗺 **结构化地图** — 专题 → 章节 → 笔记的手册式目录，按分类 / 关键词 / 编号章自动归组
- 🔍 **静态搜索** — 零后端全文检索，构建期生成索引，`Ctrl/Cmd + K` 呼出
- 🌙 **深浅主题** — 暖黑夜读模式，`localStorage` 持久化，`<head>` 内联应用防闪白
- 👤 **关于页** — 作者名片式（头像 / 签名 / 技能 / 时间线），`config.ts` 集中配置
- 📐 **Design System** — 语义化 CSS 变量（`tokens.css`），附完整设计规范，可 1:1 复刻定制
- 📝 **Markdown 全能力** — GFM 表格、Shiki 双主题代码高亮、KaTeX 数学公式
- 📡 **RSS / 标签 / 归档** — 开箱即用，无需额外配置
- ⚡ **纯静态输出** — 构建产物为纯 HTML/CSS 与少量原生 JS，无前端框架运行时，秒开

## 快速开始

```bash
git clone https://github.com/xluyang/paperlog.git my-blog
cd my-blog
npm install
npm run dev        # 开发服务器 http://localhost:4321
```

打开浏览器访问 <http://localhost:4321>，即可看到默认站点。在 `src/content/blog/` 下新建一篇 `.md` 文章，保存后页面会自动热更新。

```bash
npm run build      # 构建到 dist/
npm run preview    # 本地预览构建产物
```

## 安装

### 环境要求

| 依赖 | 版本 | 说明 |
|---|---|---|
| Node.js | ≥ 18.17.1（推荐 22 LTS） | 内置 CI 使用 Node 22 |
| npm / pnpm / yarn | 任一 | 建议与仓库锁文件保持一致 |
| 操作系统 | 任意 | macOS / Linux / Windows 均可 |

无需数据库、无需后端服务，构建产物为纯静态文件。

### 安装依赖

```bash
npm install
```

依赖已在 `package.json` 中锁定为 Astro 5 + TypeScript 5 及 remark/rehype 插件系列，`npm install` 一步到位。

## 使用方法

### 写一篇文章

在 `src/content/blog/` 下新建 `.md` 文件，文件名即 URL slug（`01-入门.md` → `/blog/01-入门/`）：

```markdown
---
title: "我的第一篇笔记"
description: "一句话简介，显示在列表与搜索结果里"
date: "2026-01-15"
tags: ["随笔", "技术"]
category: "随笔"
---

正文支持 **Markdown**、`行内代码`、[[双链]]、表格与数学公式。
```

### 图片附件

附件统一放在 `src/content/blog/assets/` 下（可按系列建子目录），文章里用 `/assets/...` 绝对路径引用：

```markdown
![封面](/assets/系列A/封面.png)
```

> 构建时 `predev` / `prebuild` 钩子会把 `src/content/blog/assets/` 自动同步到 `public/assets/`，因此开发、构建、部署后的 URL 一致，无需手动处理。

### frontmatter 字段

| 字段 | 必填 | 类型 | 说明 |
|---|---|---|---|
| `title` | ✅ | `string` | 标题，同时是 `[[双链]]` 的目标 |
| `description` | 否 | `string` | 简介，展示在列表与搜索结果 |
| `date` | 否 | `YYYY-MM-DD` | 发布日期，列表按此倒序排列 |
| `tags` | 否 | `string[]` | 标签数组，自动生成标签页 |
| `category` | 否 | `string` | 分类，默认「未分类」，用于归档与地图 |
| `draft` | 否 | `boolean` | `true` 时构建期排除，不在站点展示 |
| `aliases` | 否 | `string[]` | 别名，同样可作为 `[[双链]]` 目标 |

### 双链

- `[[文章标题]]` → 链接到对应文章
- `[[文章标题|显示文字]]` → 自定义显示文字
- 找不到目标标题时渲染为普通文字

被引用的文章底部会自动显示「提到此页」反链列表，全部在构建期生成，无需维护任何映射文件。

### Markdown 能力

| 能力 | 实现 | 说明 |
|---|---|---|
| 表格 | `remark-gfm` | GFM 语法，深浅主题自适应 |
| 代码高亮 | Shiki 双主题 | `github-light` / `github-dark` 自动切换 |
| 数学公式 | `remark-math` + `rehype-katex` | 行内 `$...$` 与块级 `$$...$$` |
| 双链 | `rehype-wiki-link` | 构建期解析 `[[...]]` |

### 搜索

- 快捷键：`Ctrl + K`（macOS `Cmd + K`），或点击导航栏搜索按钮
- 索引在构建期由 `src/pages/search-index.json.ts` 生成，前端本地匹配，无后端请求

## 配置

### 站点信息（`src/config.ts`）

站点名、作者、描述、社交链接等集中在这一个文件：

```ts
export const siteConfig = {
  title: 'Paperlog',                     // 站点标题
  description: '一个中文优先的纸质研报风静态博客',
  author: 'Your Name',                   // 作者
  brandSuffix: '@作者',                  // 导航栏品牌后缀
  footerSlogan: '',                      // 页脚标语（留空则不显示）
  social: { github: 'https://github.com/xluyang' },
};
```

### 站点域名（`astro.config.mjs`）

```js
export default defineConfig({
  site: 'https://your-site.pages.dev',
});
```

- **Cloudflare Pages**：部署在根路径，`base` 留空即可
- **GitHub Pages**：部署在子路径 `/paperlog/`，需额外设置 `base: '/paperlog/'`（详见 [部署](#部署)）

## 结构化地图

编辑 `src/data/site-map.json` 配置「地图」页的层级结构：

```json
{
  "topics": [
    {
      "id": "tech",
      "title": "技术",
      "match": "category",
      "value": "技术",
      "sections": [
        { "title": "前端", "keywords": ["前端", "javascript", "typescript", "css"] },
        { "title": "后端", "keywords": ["后端", "server", "api", "数据库"] }
      ],
      "chapters": { "01": "入门", "02": "进阶" }
    }
  ]
}
```

- `topics` — 专题列表，按 `category` 匹配文章分类
- `sections` — 专题内的二级归组，支持 `keywords`（关键词）/ `prefix`（前缀）/ `titleMatch`（标题精确）
- `chapters` — 编号章映射，文件名 `01-xxx.md` 自动归入对应章节

不配置 `sections` / `chapters` 时，地图页退化为纯分类归档。详细说明见 [`docs/USER-MANUAL.md`](docs/USER-MANUAL.md)。

## 架构与工作原理

```mermaid
flowchart LR
    MD["src/content/blog/*.md"] -->|"glob 加载"| ASTRO["Astro Content Layer"]
    MD -->|"buildTitleIndex"| WIKI["双链解析 rehype-wiki-link"]
    WIKI --> PAGES["静态页面 dist/"]
    MD -->|"buildBacklinks"| BACK["反链索引"]
    BACK --> PAGES
    ASTRO --> PAGES
    MD -->|"构建期生成"| IDX["search-index.json"]
    IDX --> SEARCH["前端静态搜索"]
    SITE["site-map.json"] --> MAP["结构化地图页"]
    ASTRO --> FEED["RSS / 标签 / 归档"]
```

关键设计决策：

- **双链与反链零维护** — `src/utils/wikilinks.ts` 在构建期扫描全部 `.md`，解析 frontmatter 的 `title` / `aliases` 生成「标题 → slug」映射，供 `rehype-wiki-link` 解析；反链索引同样由构建期静态生成。
- **搜索零后端** — 构建时把标题、描述、标签与正文（截取前 3000 字符、剥离 Markdown 语法）写入 `search-index.json`，浏览器加载后在本地打分匹配。
- **内容层** — 通过 Astro 5 的 Content Layer（`glob` loader）+ zod schema 定义 frontmatter 结构，`draft` 与首页 `index.md` 在查询层被过滤。

## 目录结构

```text
paperlog/
├── astro.config.mjs                # Astro 配置：Markdown 插件、Shiki、双链解析
├── package.json                    # 依赖与 npm scripts
├── tsconfig.json                   # Astro 严格模式 TS 配置
├── wrangler.jsonc                  # Cloudflare Pages 部署配置
├── LICENSE                         # MIT 许可证
├── .github/workflows/deploy.yml    # GitHub Pages 自动部署
├── public/
│   ├── favicon.svg                 # 站点图标
│   ├── logo.svg                    # 圆形品牌 logo（Header / 关于页共用）
│   └── fonts/                      # 自托管字体（思源宋体 / JetBrains Mono 子集）
├── scripts/
│   ├── subset-fonts.sh             # 思源宋体 woff2 子集化脚本
│   └── sync-assets.mjs             # 附件同步（src/content/blog/assets → public/assets）
├── docs/
│   ├── DEPLOY.md                   # 部署指南
│   ├── DESIGN.md                   # 设计规范（Design System）
│   ├── USER-MANUAL.md              # 用户手册
│   └── readme-banner.png           # README 展示图
└── src/
    ├── config.ts                   # 站点信息（唯一需要修改的站点配置）
    ├── content.config.ts           # 内容集合 schema（frontmatter）
    ├── content/blog/               # 博客文章（.md）
    │   └── assets/                 # 文章附件（图片等，可按系列建子目录）
    ├── data/site-map.json          # 结构化地图配置
    ├── styles/
    │   ├── tokens.css              # 设计令牌（色板 / 字体 / 字号 / 间距）
    │   └── global.css              # 全局样式
    ├── layouts/                    # BaseLayout / PostLayout
    ├── components/                 # Header / Footer / Search / TOC / Backlinks 等
    ├── pages/                      # 路由页面（index / map / about / archive / tags / rss…）
    └── utils/                      # posts / wikilinks / rehype-wiki-link / sitemap 构建工具
```

## 部署

支持两种零配置部署方式，完整步骤见 [`docs/DEPLOY.md`](docs/DEPLOY.md)。

### Cloudflare Pages

1. 将项目推送到 GitHub 仓库
2. Cloudflare 控制台 → **Workers & Pages** → **创建** → **Pages** → 连接仓库
3. 构建命令 `npm run build`，输出目录 `dist`

仓库内置 `wrangler.jsonc`，也可用 CLI 部署：

```bash
npm install -g wrangler
wrangler pages deploy dist
```

### GitHub Pages

仓库已内置 `.github/workflows/deploy.yml`，在 **Settings → Pages → Source** 选择 **GitHub Actions** 即可，每次 push 自动部署。

> ⚠️ **注意**：GitHub Pages 部署在子路径 `/paperlog/` 下，需在 `astro.config.mjs` 里设置：
>
> ```js
> export default defineConfig({
>   site: 'https://xluyang.github.io',
>   base: '/paperlog/',
> });
> ```
>
> Cloudflare Pages 部署在根路径，`base` 留空即可。

## 检查

```bash
npm run check    # 运行 astro check，对 .astro 与 TS 做类型检查
```

项目当前未包含单元测试套件；`npm run build` 会做完整的构建期校验（含内容集合 schema、双链解析与页面生成）。

## 常见问题

<details>
<summary>本地 `npm run dev` 下，含中文/特殊字符的笔记链接点进去 404？</summary>

这是 Astro **开发服务器（dev）**的已知行为：dev 模式会把 href 里的非 ASCII 字符（中文、emoji 等）做百分号编码，路径中的 `/` 也会被编码成 `%2F`，而 `getStaticPaths` 用未编码的 `post.id` 匹配路由，导致点进去 404。

**这并非 Paperlog 的 bug，也不影响线上效果**：

- `npm run build` 的静态产物 href 是未编码的，**部署后一切正常**；
- 本地想看最终效果，请用 `npm run preview`（生产预览）而非 `npm run dev`；
- `npm run dev` 只适合日常改代码，点中文路径链接时会有这个小毛病。

> 前提：请确认已使用最新版 Paperlog（双链 slug 已用 github-slugger 与 Astro 对齐，且链接已去掉 `encodeURIComponent` 对 `/` 的错误编码）。
</details>


<details>
<summary>为什么仓耳今楷（TsangerJinKai02）没有随仓库分发？</summary>

仓耳今楷不是开源字体，无法免费分发。Paperlog 仅在字体栈中把它排在第一位：已安装的用户会自动调用本地字体，未安装的用户自动回落到自托管的思源宋体（SIL OFL 1.1）。如需启用，请自行持有授权并安装，详见 [`docs/USER-MANUAL.md`](docs/USER-MANUAL.md)。
</details>

<details>
<summary>部署到 GitHub Pages 后样式 / 链接 404？</summary>

多半是没设置 `base` 路径。GitHub Pages 部署在子路径下，需在 `astro.config.mjs` 中设置 `base: '/paperlog/'`，详见 [部署](#部署)。
</details>

<details>
<summary>双链显示为普通文字而不是链接？</summary>

说明目标标题没有匹配到任何文章。检查被引用文章的 `title`（或 `aliases`）是否与 `[[...]]` 内的文字完全一致，且目标文章不是 `draft`。
</details>

<details>
<summary>文章没有出现在站点里？</summary>

确认 frontmatter 中 `draft` 不是 `true`，且文件名不是 `index.md`（`index.md` 保留给首页封面笔记）。
</details>

<details>
<summary>搜索没有结果？</summary>

搜索索引在构建期生成。本地开发请确认已运行 `npm run dev`（会生成 `/search-index.json`）；生产环境确认使用了 `npm run build` 的产物而非旧缓存。
</details>

## 致谢

本项目视觉设计受 [tw93/kami](https://github.com/tw93/kami) 启发，其「暖羊皮纸 + 单一墨蓝 + 衬线印刷感」的设计语言令人印象深刻，感谢作者的优秀作品。

- Paperlog 是独立的、从零实现的 Astro 静态博客平台，不包含 kami 的任何代码、字体或品牌资产。
- 默认字体为开源思源宋体（SIL OFL 1.1）；仓耳今楷为可选（需用户自行持有授权）。
- 设计规范详见 [`docs/DESIGN.md`](docs/DESIGN.md)。

## 许可证

[MIT](./LICENSE) © 2026 Paperlog contributors

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=xluyang/paperlog&type=Date)](https://star-history.com/#xluyang/paperlog&Date)
