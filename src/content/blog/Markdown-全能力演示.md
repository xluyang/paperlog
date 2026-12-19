---
title: "Markdown 全能力演示"
description: "一篇演示 Paperlog 支持的全部 Markdown 能力：代码块、表格、数学公式、双链"
date: "2026-01-05"
tags: ["指南", "演示"]
category: "技术"
---

## 代码块

支持语法高亮，深浅主题自动切换。

```python
def fib(n: int) -> int:
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

```javascript
const greet = (name) => `Hello, ${name}!`;
```

## 表格

| 特性 | 支持 | 说明 |
|---|---|---|
| 双链 | ✅ | [[双链语法]] |
| 代码高亮 | ✅ | Shiki 双主题 |
| 数学公式 | ✅ | KaTeX |
| 结构化地图 | ✅ | 见「地图」页 |

## 数学公式

行内公式 $E = mc^2$，块级公式：

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

## 引用与列表

> 这是一段引用。纸质研报风格的核心是**衬线排版 + 发丝线 + 紧凑行高**。

1. 有序列表第一项
2. 有序列表第二项

- 无序列表
- 支持 `行内代码`

## 图片

附件统一放在 `src/content/blog/assets/` 下（可按系列建子目录），文章里用 `/assets/...` 绝对路径引用：

![Paperlog 首页](/assets/示例系列/封面.png)

> 引用规则：图片放 `src/content/blog/assets/`，文章里写 `/assets/路径/文件名.png`，构建时会自动同步到 `public/assets/`。

## 双链

这篇文章演示了完整能力，具体双链用法见 [[双链语法]]。
