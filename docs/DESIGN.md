# Paperlog 设计规范（Design System）

> 本文档是 Paperlog 视觉样式的**唯一权威来源**，与 `src/styles/tokens.css` + `src/styles/global.css` + 各组件 `<style>` 逐项对齐。**照着本文档可 1:1 复刻当前站点**：所有色值、字号、间距、发丝线、组件参数均为真实值，非示意。

---

## 1. 一句话定性

**暖羊皮纸底 + 单一墨蓝点缀 + 一页一衬线 + 紧凑打印感** —— 层级靠字号/留白/发丝线，不靠卡片、阴影和彩色块。屏幕被当作一张 A4 纸。

## 2. 十条不变量

1. 默认底色 parchment `#f5f4ed`；另有夜读深色主题（暖黑 `#1c1b19`），右上角按钮切换
2. 单一彩色：墨蓝 `#1B365D`（深色下 `#9dbce6`），≤5% 表面积
3. 所有灰阶暖色，禁冷灰
4. 一页一衬线，默认思源宋体（仓耳今楷为可选，见 §4）
5. 字重仅 400（正文）/ 500（标题强调），`strong` 也设 500
6. 行高：标题 1.15–1.3，正文 1.42，列表 1.45
7. 中文正文 `letter-spacing: 0.3pt`
8. 标签底实色 `#E4ECF5`，禁 rgba
9. 层级靠发丝线（0.3pt dotted / 0.5pt solid），不用 1px 粗边框做卡片
10. 屏幕模拟 A4：`210mm` 宽，`12mm 16mm` 内边距

---

## 2.5 Logo 规范

**图形**：圆形 logo —— 羊皮纸底 `#f5f4ed` + 墨蓝圆环 `#1B365D`（描边 2px）+ 三条墨蓝横线（`stroke-width: 3`，代表「文字/文档/纸张」）。源文件 `public/logo.svg`（viewBox 0 0 64 64）。

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="32" fill="#f5f4ed"/>
  <circle cx="32" cy="32" r="29" fill="none" stroke="#1B365D" stroke-width="2"/>
  <line x1="22" y1="27" x2="42" y2="27" stroke="#1B365D" stroke-width="3" stroke-linecap="round"/>
  <line x1="22" y1="33" x2="42" y2="33" stroke="#1B365D" stroke-width="3" stroke-linecap="round"/>
  <line x1="22" y1="39" x2="33" y2="39" stroke="#1B365D" stroke-width="3" stroke-linecap="round"/>
</svg>
```

**使用位置与尺寸**：

| 位置 | 尺寸 | 说明 |
|---|---|---|
| Header 品牌名左侧 | 22px | `.brand .logo`，与 `fs-h3`(16px) 品牌名垂直居中，间距 `--sp-sm` |
| About 页头部 | 64px | `.site-logo`，居中在 `about-head` 顶部，姓名/签名居中在下（垂直对称） |
| favicon | 32px | `public/favicon.svg`，与 logo 同图形（圆形版） |

- **配色固定不随主题变**：羊皮纸底 + 墨蓝为品牌恒一色，深浅主题下保持一致（纸张隐喻：纸不随背景反转）
- 图标用 `<img>` 引入，非内联 SVG，便于复用与缓存

---

## 3. 色板（完整 17 变量，浅 + 深双列）

`tokens.css` 定义两套同名变量：`:root`（浅色）与 `[data-theme="dark"]`（深色）。**以下 17 个变量全部覆盖，缺一不可。**

| 变量 | 浅色 | 深色 | 用途 |
|---|---|---|---|
| `--parchment` | `#f5f4ed` | `#1c1b19` | 页面底色 |
| `--ivory` | `#faf9f5` | `#262421` | 代码块底 / 斑马纹 |
| `--inline-code-bg` | `#f0eee6` | `#2b2824` | 行内代码底 |
| `--border` | `#e8e6dc` | `#3a3732` | 主发丝线 |
| `--border-soft` | `#e5e3d8` | `#35322d` | 次级分隔线（文章卡片） |
| `--line` | `#d8d5c8` | `#4a463f` | 结构发丝线 / 引用左边线 |
| `--brand` | `#1B365D` | `#9dbce6` | 唯一彩色 |
| `--brand-light` | `#2D5A8A` | `#b8d0ec` | 数字次级 |
| `--brand-tint` | `#EEF2F7` | `#1e2c3e` | 标签 hover / 搜索项 hover |
| `--tag-bg` | `#E4ECF5` | `#28384c` | 标签底 |
| `--near-black` | `#141413` | `#ece9df` | 主文字 |
| `--dark-warm` | `#3d3d3a` | `#d6d2c7` | 次文字 / 表头 |
| `--charcoal` | `#4d4c48` | `#bfbab0` | 正文强调（about 页 intro） |
| `--olive` | `#504e49` | `#a8a399` | 辅助文字 |
| `--stone` | `#6b6a64` | `#8a857b` | 三级文字 / 图注 |
| `--breaking-bg` | `#f0e0d8` | `#3a2b23` | 特殊标记底（未用，保留） |
| `--breaking-fg` | `#8b4513` | `#d99a6c` | 特殊标记字（未用，保留） |

## 4. 字体栈 + @font-face

### 4.1 @font-face（思源宋体自托管，必须）

```css
@font-face {
  font-family: "Source Han Serif SC";
  src: url("/fonts/SourceHanSerifSC-Regular.woff2") format("woff2");
  font-weight: 400; font-style: normal; font-display: swap;
}
@font-face {
  font-family: "Source Han Serif SC";
  src: url("/fonts/SourceHanSerifSC-Medium.woff2") format("woff2");
  font-weight: 500; font-style: normal; font-display: swap;
}
@font-face {
  font-family: "JetBrains Mono";
  src: url("/fonts/JetBrainsMono.woff2") format("woff2");
  font-weight: 400; font-style: normal; font-display: swap;
}
```

思源宋体为子集化版本（Regular ≈ 2.4MB，Medium ≈ 2.4MB），覆盖常用汉字 + 中文标点 + ASCII，重生成脚本 `scripts/subset-fonts.sh`。

### 4.2 字体栈变量（与 tokens.css 精确一致）

```css
--serif: "TsangerJinKai02 W04", "TsangerJinKai02 W05", "TsangerJinKai02",
         "Source Han Serif SC", "Source Han Serif CN",
         "Noto Serif CJK SC", "Noto Serif SC", "Songti SC", "STSong",
         "SimSun", Georgia, serif;
--sans: var(--serif);
--mono: "JetBrains Mono", "SF Mono", "Fira Code", Consolas,
        "TsangerJinKai02 W04", "TsangerJinKai02 W05", "TsangerJinKai02", monospace;
```

- 默认自托管思源宋体（Regular 400 / Medium 500）
- 仓耳今楷排第一但**不自托管**：系统装了就用本地，没装自动回落思源宋体
- **关键**：仓耳今楷的字重是 `W04`/`W05` 两个**独立字体家族**（真实家族名带空格），
  故字体栈必须写真实名 `"TsangerJinKai02 W04"`/`"TsangerJinKai02 W05"`，仅凭别名 `"TsangerJinKai02"` 无法命中系统字体。

## 5. 字号阶梯 + 间距变量

### 5.1 字号（`--fs-*`）

| 变量 | px | 行高 | 用途 |
|---|---|---|---|
| `--fs-display` | 32 | 1.15 | 首页大标题 |
| `--fs-h1` | 24 | 1.15 | 文章标题 |
| `--fs-h2` | 20 | 1.25 | 章节 |
| `--fs-h3` | 16 | 1.30 | 子节 / 文章卡片标题 |
| `--fs-lead` | 14 | 1.40 | 导语 / 摘要 |
| `--fs-body` | 13 | 1.42 | 正文 |
| `--fs-meta` | 12 | 1.45 | 元信息 / 眉题 / 目录 |
| `--fs-caption` | 12 | 1.45 | 图注 / 标签 |

### 5.2 间距（`--sp-*`，4px 基准）

| 变量 | px | 变量 | px |
|---|---|---|---|
| `--sp-xs` | 4 | `--sp-lg` | 24 |
| `--sp-sm` | 8 | `--sp-xl` | 40 |
| `--sp-md` | 16 | `--sp-2xl` | 64 |

### 5.3 布局变量

```css
--paper-width: 210mm;   /* A4 纸宽 */
--paper-pad-v: 12mm;    /* 上下内边距 */
--paper-pad-h: 16mm;    /* 左右内边距 */
--measure: 780px;       /* 正文最大测量宽（.measure） */
```

## 6. 纸张布局 + 排版阶梯

### 6.1 纸张（body）

```css
@media screen {
  body { max-width: var(--paper-width); margin: 0 auto; padding: var(--paper-pad-v) var(--paper-pad-h); }
}
body {
  color: var(--near-black);
  font-family: var(--serif);
  font-size: var(--fs-body);      /* 13px */
  line-height: 1.42;
  letter-spacing: 0.3pt;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
```

### 6.2 标题 / 段落（邻近律：上间距 > 下间距）

```css
h1 { font-size: var(--fs-h1); line-height: 1.15; margin: 24px 0 6px; }
h2 { font-size: var(--fs-h2); line-height: 1.25; margin: 12px 0 4px; }
h3 { font-size: var(--fs-h3); line-height: 1.3;  margin: 8px 0 3px; }
p  { margin: 0 0 5px; line-height: 1.42; }
ul, ol { padding-left: 18px; line-height: 1.45; margin: 5px 0 11px; }
li { margin-bottom: 1px; }
ul li::marker { color: var(--brand); }
strong, b { font-weight: 500; }
h1,h2,h3,h4,h5,h6 { font-family: var(--serif); font-weight: 500; }
```

数字锚点（等宽数字）：`.metric-value, .price-current, .katex, time, .page-num, td.num { font-variant-numeric: tabular-nums; }`

---

## 7. 组件

### 7.1 顶部导航（Header）

```css
.site-header { border-bottom: 0.5pt solid var(--border); margin-bottom: var(--sp-lg); }
.inner { padding: var(--sp-sm) 0; display: flex; align-items: center; justify-content: space-between; gap: var(--sp-md); }
.inner-right { display: flex; align-items: center; gap: var(--sp-lg); }
.brand { font-size: var(--fs-h3); font-weight: 500; color: var(--near-black); border-bottom: none; }
.brand .sub { font-size: var(--fs-caption); color: var(--stone); font-weight: 400; }
nav { display: flex; gap: var(--sp-lg); }
nav a { font-size: var(--fs-meta); color: var(--olive); border-bottom: 0.5pt solid transparent; }
nav a:hover, nav a.active { color: var(--brand); border-bottom-color: var(--brand); }
```

**图标按钮（搜索 / 主题切换）——裸图标，无边框：**

```css
.icon-group { display: flex; align-items: center; gap: var(--sp-md); }  /* 图标组内 16px */
.icon-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 26px; height: 26px; padding: 0;
  background: transparent; border: none;
  color: var(--olive); cursor: pointer; transition: color 0.15s ease;
}
.icon-btn:hover { color: var(--brand); }
.icon-btn:focus-visible { outline: 1pt solid var(--brand); outline-offset: 3px; }
.ico { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
```

- 主题图标：浅色显示月亮（`.ico-moon`），深色显示太阳（`.ico-sun`），通过 `:global([data-theme="dark"])` 切换 display
- 搜索图标：放大镜，点击触发 `window.__openSearch()`

### 7.2 文档头（文章页 `.report-header`）

```css
.report-header {
  display: flex; justify-content: space-between; align-items: flex-start;
  margin-bottom: 12pt; padding-bottom: 10pt;
  border-bottom: 0.5pt solid var(--border);
}
.eyebrow { font-size: var(--fs-meta); color: var(--brand); letter-spacing: 1.5pt; text-transform: uppercase; font-weight: 500; margin-bottom: 4px; }
.ticker-name { font-size: var(--fs-h1); font-weight: 500; line-height: 1.15; margin-bottom: 4px; }
.ticker-sub { font-size: var(--fs-lead); color: var(--olive); line-height: 1.4; }
.price-block { text-align: right; padding-top: 4px; }
.price-date { font-size: var(--fs-meta); color: var(--stone); margin-top: 2px; }
```

> 文章页右侧日期锚点用 `.price-block` 承载，内部是 `ARCHIVED`（`.price-date`）+ 日期（`.date-anchor`，见 PostLayout 局部样式：`font-size:16px; font-weight:500; color:var(--brand); line-height:1; white-space:nowrap; padding-top:6px`）。

### 7.3 代码块（Shiki 双主题）

- `astro.config.mjs`：`themes: { light: 'github-light', dark: 'github-dark' }`
- 深色覆盖必须 `!important`（Shiki 内联样式优先级高）：

```css
pre {
  background: var(--ivory); border-radius: 4px; padding: 10pt 12pt;
  overflow-x: auto; font-family: var(--mono);
  font-size: var(--fs-meta); line-height: 1.5; margin: 8pt 0;
}
pre.astro-code, pre.shiki { background: var(--ivory) !important; }
[data-theme="dark"] pre.astro-code,
[data-theme="dark"] pre.shiki,
[data-theme="dark"] pre.astro-code span,
[data-theme="dark"] pre.shiki span { color: var(--shiki-dark) !important; }
:not(pre) > code { background: var(--inline-code-bg); border-radius: 2px; padding: 1px 4px; font-family: var(--mono); font-size: 0.92em; font-style: normal; }
```

### 7.4 表格 / 图注 / 引用 / 分隔线

```css
table { width: 100%; border-collapse: collapse; font-size: var(--fs-body); margin: 8pt 0; break-inside: avoid; }
th { text-align: left; font-weight: 500; color: var(--dark-warm); padding: 6pt 8pt; border-bottom: 0.6pt solid var(--border); background: transparent; }
td { padding: 5pt 8pt; border-bottom: 0.25pt solid var(--border); vertical-align: top; }
table.financial td:not(:first-child) { text-align: right; font-variant-numeric: tabular-nums; }
table.financial th:not(:first-child) { text-align: right; }
table.striped tbody tr:nth-child(even) td { background: var(--ivory); }
table.compact th { padding: 3pt 6pt; font-size: 8.5pt; }
table.compact td { padding: 2.5pt 6pt; font-size: 8.5pt; line-height: 1.4; }

figure { margin: 8pt 0 16pt; break-inside: avoid; }
img { max-width: 100%; height: auto; display: block; margin: 0 auto; }
figcaption { font-size: var(--fs-meta); color: var(--stone); margin-top: 4pt; text-align: center; }

blockquote { margin: 8pt 0; padding: 4pt 10pt; border-left: 2pt solid var(--line); color: var(--olive); }
blockquote p:last-child { margin-bottom: 0; }
.epigraph { text-align: center; font-size: var(--fs-lead); color: var(--olive); letter-spacing: 0.15em; margin: var(--sp-xl) 0; }

hr { border: none; border-top: 0.5pt solid var(--border); margin: var(--sp-lg) 0; }
```

### 7.5 标签 / 链接 / 双链

```css
.tag {
  display: inline-block; background: var(--tag-bg); color: var(--brand);
  font-size: var(--fs-caption); font-weight: 500; padding: 2px 8px;
  border-radius: 4px; letter-spacing: 0.3px; margin: 0 var(--sp-xs) var(--sp-xs) 0;
}
.tag:hover { background: var(--brand-tint); border-bottom: none; }

a { color: var(--brand); text-decoration: none; border-bottom: 0.5pt solid transparent; transition: border-color 0.15s ease; }
a:hover { border-bottom-color: var(--brand); }
.wiki-link { color: var(--brand); }
a.broken-link { color: var(--stone); border-bottom: 0.5pt dashed var(--line); }
```

### 7.6 指标行 / 风险矩阵 / 结论（研报模板类）

```css
.metrics { display: flex; gap: 14pt; margin-bottom: 14pt; padding: 4pt 0; border-top: 0.3pt dotted var(--border); border-bottom: 0.3pt dotted var(--border); }
.metric { flex: 1; display: flex; align-items: baseline; gap: 4pt; }
.metric-value { font-size: 16pt; font-weight: 500; color: var(--brand); line-height: 1; font-variant-numeric: tabular-nums; }
.metric-label { font-size: var(--fs-meta); color: var(--olive); line-height: 1.3; }

.risk-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10pt 24pt; margin: 8pt 0 14pt; }
.risk-item { break-inside: avoid; }
.risk-label { font-size: var(--fs-meta); font-weight: 500; color: var(--brand); margin-bottom: 2px; }
.risk-desc { font-size: var(--fs-meta); color: var(--olive); line-height: 1.42; }

.verdict { border-top: 0.6pt solid var(--border); padding-top: 8pt; break-inside: avoid; }
.verdict-lead { font-size: var(--fs-lead); color: var(--near-black); line-height: 1.5; margin-bottom: 6px; }
.verdict-list { display: grid; grid-template-columns: 50pt 1fr; column-gap: 10pt; row-gap: 4pt; line-height: 1.45; }
.verdict-list dt { color: var(--brand); font-weight: 500; }
.verdict-list dd { margin: 0; }
```

### 7.7 文章卡片 / 目录 / 反链（列表页）

```css
/* PostCard */
.post-card { padding: var(--sp-sm) 0; border-bottom: 0.3pt dotted var(--border-soft); }
.post-title { font-size: var(--fs-h3); font-weight: 500; color: var(--near-black); border-bottom: none; }
.post-title:hover { color: var(--brand); }
.post-card .meta { margin: var(--sp-xs) 0 0; font-size: var(--fs-caption); color: var(--stone); }
.tag-mini { margin-left: var(--sp-sm); color: var(--olive); }

/* TOC 目录 */
.toc { border-top: 0.3pt dotted var(--border); border-bottom: 0.3pt dotted var(--border); padding: var(--sp-sm) 0; margin-bottom: var(--sp-lg); }
.toc-title { font-size: var(--fs-meta); color: var(--brand); font-weight: 500; letter-spacing: 1pt; text-transform: uppercase; margin: 0 0 var(--sp-sm); }
.toc ul { list-style: none; padding: 0; margin: 0; font-size: var(--fs-meta); }
.toc li { margin-bottom: var(--sp-xs); }
.toc .depth-3 { padding-left: 1em; }
.toc .depth-4 { padding-left: 2em; }
.toc a { color: var(--olive); border-bottom: none; }
.toc a:hover { color: var(--brand); }

/* Backlinks 反链 */
.backlinks { margin-top: var(--sp-xl); border-top: 0.3pt dotted var(--border); padding-top: var(--sp-md); }
.backlinks-title { font-size: var(--fs-meta); color: var(--brand); font-weight: 500; letter-spacing: 1pt; text-transform: uppercase; margin: 0 0 var(--sp-sm); }
.backlinks ul { list-style: none; padding: 0; font-size: var(--fs-meta); }
.backlinks li { margin-bottom: var(--sp-xs); }
```

### 7.8 搜索框（Search 模态）

```css
.search-root { position: fixed; inset: 0; z-index: 1000; }
.search-overlay { position: absolute; inset: 0; background: rgba(20,20,19,0.35); backdrop-filter: blur(1px); }
.search-panel {
  position: absolute; top: 12vh; left: 50%; transform: translateX(-50%);
  width: min(640px, calc(100vw - 32px));
  background: var(--parchment); border: 0.5pt solid var(--line); border-radius: 6px;
  box-shadow: 0 12px 40px rgba(20,20,19,0.18); padding: var(--sp-md);
  max-height: 70vh; display: flex; flex-direction: column;
}
.search-bar { display: flex; align-items: center; gap: var(--sp-sm); padding-bottom: var(--sp-sm); border-bottom: 0.5pt solid var(--border); }
.search-ico { width: 16px; height: 16px; fill: none; stroke: var(--brand); stroke-width: 1.5; }
.search-input { flex: 1; border: none; outline: none; background: transparent; font-family: var(--serif); font-size: var(--fs-lead); color: var(--near-black); }
.search-kbd { font-family: var(--mono); font-size: var(--fs-caption); color: var(--stone); border: 0.5pt solid var(--line); border-radius: 3px; padding: 1px 5px; }
.sr-item { border-top: 0.3pt dotted var(--border); }
.sr-link { display: block; padding: var(--sp-sm) 2px; border-bottom: none; }
.sr-link:hover { background: var(--brand-tint); }
.sr-title { display: block; font-size: var(--fs-body); color: var(--near-black); font-weight: 500; }
.sr-tag { font-size: 11px; color: var(--brand); background: var(--tag-bg); border-radius: 3px; padding: 1px 6px; }
```

> 注：搜索框是唯一带 `box-shadow` 的元素（模态浮层需要），这是对「禁阴影」不变量在浮层上的必要例外。

### 7.9 首页（`.home` 封面）

```css
.home { text-align: center; padding: var(--sp-md) 0 var(--sp-xl); }
.home h1 { font-size: var(--fs-display); margin: 0 0 var(--sp-md); letter-spacing: 0.1em; }
.home-content h2 { display: none; }        /* 隐藏「概览」h2 */
.home-content img { margin: 0 auto var(--sp-lg); }
.home-content .epigraph { font-size: var(--fs-lead); color: var(--olive); letter-spacing: 0.15em; margin: var(--sp-md) 0 var(--sp-lg); }
.home-content ul, .home-content ol { display: inline-block; text-align: left; padding-left: 1.5em; margin: var(--sp-md) 0; }
```

### 7.10 关于页（`.about` 作者名片）

```css
.about { padding: var(--sp-lg) 0 var(--sp-2xl); }
.about-head { display: flex; flex-direction: column; align-items: center; text-align: center; gap: var(--sp-md); padding-bottom: var(--sp-lg); margin-bottom: var(--sp-lg); border-bottom: 0.5pt solid var(--border); }
.site-logo { width: 64px; height: 64px; display: block; flex-shrink: 0; }
.avatar { width: 96px; height: 96px; border-radius: 50%; object-fit: cover; border: 0.5pt solid var(--line); }
.identity { display: flex; flex-direction: column; align-items: center; }
.identity h1 { font-size: var(--fs-h1); margin: var(--sp-xs) 0 var(--sp-sm); }
.identity .tagline { font-size: var(--fs-lead); color: var(--olive); }
.intro p { font-size: var(--fs-lead); line-height: 1.8; color: var(--charcoal); margin: 0 0 var(--sp-md); }
.block { margin-top: var(--sp-xl); }
.block h2 { font-size: var(--fs-meta); font-weight: 500; color: var(--brand); letter-spacing: 1.5pt; text-transform: uppercase; margin: 0 0 var(--sp-md); padding-bottom: var(--sp-sm); border-bottom: 0.3pt dotted var(--border); }
.skills { display: flex; flex-wrap: wrap; gap: var(--sp-sm); }
.skill { font-size: var(--fs-meta); color: var(--brand); background: var(--tag-bg); padding: 3px 12px; border-radius: 999px; }
.social-list { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: var(--sp-sm) var(--sp-lg); }
.social-list a { display: inline-flex; align-items: center; gap: 6px; color: var(--charcoal); border-bottom: 0.5pt solid transparent; }
.social-list a:hover { color: var(--brand); border-bottom-color: var(--brand); }
.sico { width: 15px; height: 15px; fill: currentColor; }
.timeline { list-style: none; padding: 0; margin: 0; }
.timeline li { display: flex; gap: var(--sp-lg); padding: var(--sp-sm) 0; border-bottom: 0.3pt dotted var(--border); }
.timeline li:last-child { border-bottom: none; }
.t-date { flex: 0 0 64px; font-family: var(--mono); font-size: var(--fs-meta); color: var(--brand); font-weight: 500; padding-top: 2px; }
.t-body strong { font-size: var(--fs-body); font-weight: 500; color: var(--near-black); }
.t-body p { font-size: var(--fs-meta); color: var(--stone); margin: 2px 0 0; }
```

### 7.11 页脚

```css
.site-footer { border-top: 0.3pt dotted var(--border); margin-top: var(--sp-xl); padding-top: var(--sp-sm); }
.site-footer p { margin: 0 0 var(--sp-xs); color: var(--olive); letter-spacing: 0.1em; }
.site-footer p.meta { font-size: var(--fs-caption); color: var(--stone); }
.site-footer a { color: var(--brand); border-bottom: none; }
```

---

## 8. 深色主题

- 开关：`<html data-theme="dark">`，`[data-theme="dark"]` 覆盖同名变量，组件零改动
- 持久化：`localStorage['paperlog-theme']`，`<head>` 内联脚本首屏前同步应用（防闪白）
- 代码高亮深色适配用 `--shiki-dark` 覆盖（见 §7.3）
- 深色为**暖黑**（`#1c1b19`），非冷灰；墨蓝提亮为 `#9dbce6`

`<head>` 防闪白内联脚本：

```html
<script>
  (function(){try{var t=localStorage.getItem('paperlog-theme');
    if(t==='dark'||t==='light')document.documentElement.dataset.theme=t;}catch(e){}})();
</script>
```

---

## 9. 响应式（≤640px）

```css
@media (max-width: 640px) {
  :root { --fs-display: 28px; --fs-h1: 22px; --fs-h2: 18px; --fs-body: 13px; --paper-pad-h: 16px; }
  body { letter-spacing: 0.2pt; }
  .risk-grid { grid-template-columns: 1fr; }
  .metrics { flex-wrap: wrap; }
  pre { padding: 10px; font-size: 12px; }
}
```

组件级响应式（Header/About）：

```css
/* Header ≤640px */
.inner { flex-wrap: wrap; gap: var(--sp-sm); }
.sub { display: none; }
.inner-right { gap: var(--sp-md); }
nav { gap: var(--sp-md); }

/* About ≤640px */
.timeline li { flex-direction: column; gap: var(--sp-xs); }
.t-date { flex: none; }
```

---

## 10. 附：完整文件索引

| 文件 | 作用 |
|---|---|
| `src/styles/tokens.css` | 色板 / 字体 / 字号 / 间距 / 纸张变量 + @font-face + 深色主题 |
| `src/styles/global.css` | 排版基座 + 研报语义类（表格/引用/指标/风险/结论/标签） |
| `src/components/Header.astro` | 顶部导航 + 图标 + 主题/搜索开关 |
| `src/components/Footer.astro` | 页脚 |
| `src/components/PostCard.astro` | 列表页文章卡片 |
| `src/components/TOC.astro` | 文章目录 |
| `src/components/Backlinks.astro` | 反链区块 |
| `src/components/Tag.astro` | 标签链接 |
| `src/components/Search.astro` | 全站搜索模态 |
| `src/pages/index.astro` | 首页封面 |
| `src/pages/about.astro` | 关于页（作者名片） |
| `src/layouts/PostLayout.astro` | 文章页报告头 |
