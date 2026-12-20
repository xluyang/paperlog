# Paperlog 用户手册

## 1. 快速开始

```bash
git clone https://github.com/<your-name>/paperlog.git my-blog
cd my-blog
npm install
npm run dev        # http://localhost:4321
npm run build      # 构建到 dist/
npm run preview    # 预览构建产物
```

## 2. 写一篇文章

在 `src/content/blog/` 下新建 `.md` 文件：

```markdown
---
title: "我的第一篇笔记"
description: "一句话简介，会显示在列表和搜索结果里"
date: "2026-01-15"
tags: ["随笔", "技术"]
category: "随笔"
---

## 正文从这里开始

支持 **Markdown**、`行内代码`、[[双链]]、代码块、表格、数学公式。

### 代码块
\```python
print("hello")
\```

### 数学公式
行内 $E=mc^2$，块级：

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$
```

## 3. 附件（图片）

附件统一放在 `src/content/blog/assets/` 目录下，**可按系列建子目录**：

```
src/content/blog/
├── assets/                      # 附件总目录
│   ├── 系列A/
│   │   └── 封面.png
│   └── 系列B/
│       └── 架构图.jpg
├── 系列A/
│   └── 01-开篇.md               # 文章里引用 /assets/系列A/封面.png
└── 系列B/
    └── 01-背景.md
```

### 引用规则

文章里用**绝对路径** `/assets/...` 引用：

```markdown
![封面](/assets/系列A/封面.png)
```

### 工作原理

`src/` 下的图片不会被 Astro 自动打包，所以项目内置了一个同步脚本，
在 `npm run dev` / `npm run build` 前自动把 `src/content/blog/assets/` 拷贝到 `public/assets/`。
因此：

- ✅ 附件与文章**物理集中**在 `blog/` 目录下，便于按系列管理
- ✅ 文章里用 `/assets/...` 引用，开发、构建、部署后 URL 一致
- ✅ 中文文件名、子目录、空格都支持（URL 会自动编码）

> 新增/替换附件后，重新运行 `npm run dev` 或 `npm run build` 即可生效（脚本会自动重跑）。
> 若只想手动同步，运行 `npm run sync:assets`。

## 4. frontmatter 字段

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | ✅ | 标题，也是双链目标 |
| `description` | 否 | 简介，列表/搜索展示 |
| `date` | 否 | 发布日期 `YYYY-MM-DD` |
| `tags` | 否 | 标签数组 |
| `category` | 否 | 分类，默认「未分类」 |
| `draft` | 否 | `true` 则不在站点显示 |
| `aliases` | 否 | 别名，也可作为双链目标 |

## 5. 双链

- `[[文章标题]]` → 链接到对应文章
- `[[文章标题|显示文字]]` → 自定义显示名
- 标题找不到时渲染为普通文字

反链自动生成：被引用的文章底部显示「提到此页」。

> **注意**：本地开发请优先用 `npm run preview`（生产预览）查看最终效果。`npm run dev` 下，含中文/特殊字符的笔记链接可能因 Astro dev 的 URL 编码行为点进去 404；`npm run build` 的部署产物不受影响。

## 6. 配置站点

### 站点信息（`src/config.ts`）

```ts
export const siteConfig = {
  title: 'Paperlog',              // 站点标题
  description: '...',             // 站点描述
  author: 'Your Name',            // 作者
  brandSuffix: '@作者',            // 导航栏品牌后缀
  footerSlogan: '',               // 页脚标语
  social: { github: 'https://...' },
};
```

### 域名（`astro.config.mjs`）

```js
export default defineConfig({
  site: 'https://your-site.pages.dev',
});
```

### 关于页（`src/config.ts` 的 `about` 配置块）

「关于」页是作者名片式，内容全部集中在 `siteConfig.about`，无需改页面代码：

```ts
about: {
  avatar: '',                          // 头像路径（public/ 下，如 '/avatar.png'；留空则显示站点 logo）
  tagline: '做一个长期主义的写作者',      // 一句话签名
  intro: [                             // 自我介绍（多段）
    '你好，我是 Your Name。这里记录我在技术与生活中的长期思考。',
    '我喜欢把复杂的事情讲清楚。',
  ],
  skills: ['前端工程', 'Rust', '嵌入式', 'AI 应用'],   // 关注领域（墨蓝胶囊）
  timeline: [                          // 时间线（倒序展示）
    { date: '2026', title: '开始维护这个博客', desc: '把散落的笔记收拢成数字花园。' },
    { date: '2025', title: '独立开发者', desc: '专注小而美的工具。' },
  ],
},
```

- `avatar` 留空时，关于页头部显示**站点 logo**（`public/logo.svg`）；填了头像则显示头像
- `timeline` 留空数组 `[]` 则不渲染时间线区块


### 换 Logo（位图圆形化）

框架默认用 SVG 圆形 logo（`public/logo.svg`，代码绘制的品牌图形，`favicon.svg` 同源）。如果你想换成**自己的位图 logo**（JPG/PNG），注意不要直接按原图左上角裁圆——原图往往四周有大片留白、主体只占中间一小块，直接裁圆会截到内容的一角。

项目自带脚本 `scripts/make-logo.py`，做「内容感知居中裁剪」：自动检测内容区域、按内容中心居中裁正方形（留安全边距）、再圆形 mask 导出透明 PNG：

```bash
pip install pillow numpy
python3 scripts/make-logo.py "你的logo图.jpg" public
```

输出到 `public/`：`logo-round.png`（512 圆形，Header 与关于页）、`favicon.png`（32 圆形）、`logo-full.png`（800 方形完整版）、`logo.png`（400 方形兼容）。

> 用法与原理详见脚本文件头注释（对齐 GitHub/Google/Slack 圆形头像的标准流程：先裁方、内容居中、留 10%~15% 安全边距、再圆化）。

## 7. 结构化地图（可选）

编辑 `src/data/site-map.json`：

- `topics`：专题列表，按 `category` 匹配
- `sections`：专题内的二级归组（`keywords` 关键词 / `prefix` 前缀 / `titleMatch` 标题精确）
- `chapters`：编号章映射（`01` → 「入门」）

不配置则地图页退化为纯分类归档。

## 8. 换字体（可选）

默认思源宋体（自托管子集化）。仓耳今楷有两种启用方式：

**A. 系统已安装仓耳今楷 → 自动命中（零配置）**

字体栈已内置仓耳今楷的真实家族名 `"TsangerJinKai02 W04"` / `"TsangerJinKai02 W05"`，
系统里装了就会自动优先调用本地字体，无需任何改动。

**B. 想自托管仓耳今楷（需自行持有授权）**

1. 把字体文件放到 `public/fonts/`
2. 在 `src/styles/tokens.css` 顶部加 `@font-face` 指向你的字体：
   ```css
   @font-face {
     font-family: "TsangerJinKai02";
     src: url("/fonts/你的仓耳今楷.ttf") format("truetype");
     font-weight: 400;
     font-display: swap;
   }
   ```
3. 字体栈里 `TsangerJinKai02`（含别名与真实名）已排在前列，会自动启用

> 说明：仓耳今楷的字重是 `W04`/`W05` 两个独立字体家族（真实名带空格）。自托管时用 `@font-face` 的 `font-family: "TsangerJinKai02"`（别名）即可，无需改字体栈。

自定义字体子集化见 `scripts/subset-fonts.sh`。

## 9. 部署

见 [DEPLOY.md](./DEPLOY.md)。
