/**
 * rehype 插件：在 HTML 树阶段解析 [[双链]]，生成 <a> 链接。
 *
 * 为什么在 rehype 阶段而非 remark 阶段处理？
 * - remark-wiki-link（旧 tokenizer 机制）与 remark-gfm（micromark 扩展）
 *   在「同一篇文档既有双链又有表格」时会确定性冲突，导致整篇正文渲染为空。
 * - rehype 阶段表格已是 <table> HTML，不存在 micromark 表格解析竞争，
 *   因此在任意位置（正文/表格/列表/引用）都能安全处理双链。
 *
 * 语法支持：
 *   [[标题]]          → 链接到标题对应的文章
 *   [[标题|别名]]     → 自定义显示文字
 *
 * 代码保护：
 *   <pre>/<code> 内的 [[...]]（如 shell 的 [[ "$x" ]]）不处理，避免误判。
 *
 * 存在性：
 *   标题命中 titleIndex → wiki-link（墨蓝）；否则 → broken-link（虚线灰）。
 */
import type { Root, Element, Text } from 'hast';
import type { Transformer } from 'unified';
import { slug as githubSlug } from 'github-slugger';

/**
 * 双链 target 归一化：去掉 `../` 前缀后，用 github-slugger 对每段做 slugify，
 * 与 wikilinks.ts 里 titleIndex 的 key 规则对齐（否则双链会 404）。
 */
function toLinkKey(target: string): string {
  const normalized = target.replace(/^(\.\.\/)+/, '');
  const segments = normalized.split('/');
  return segments.map((s) => githubSlug(s)).join('/');
}

interface Options {
  /** 标题（小写）→ slug 映射，构建期由 buildTitleIndex 生成 */
  titleIndex: Map<string, string>;
  /** 已存在双链的 class */
  wikiLinkClassName?: string;
  /** 断链的 class */
  brokenClassName?: string;
  /** 由 slug 生成 href */
  hrefTemplate?: (slug: string) => string;
}

const WIKI_LINK_RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

export default function rehypeWikiLink(opts: Options): Transformer<Root> {
  const titleIndex = opts.titleIndex;
  const wikiLinkClassName = opts.wikiLinkClassName ?? 'wiki-link';
  const brokenClassName = opts.brokenClassName ?? 'broken-link';
  const hrefTemplate = opts.hrefTemplate ?? ((slug: string) => `/blog/${slug}/`);

  /** 解析一段纯文本里的双链，返回 hast 子节点数组 */
  function parseInline(text: string): (Text | Element)[] {
    const nodes: (Text | Element)[] = [];
    let lastIndex = 0;
    WIKI_LINK_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = WIKI_LINK_RE.exec(text)) !== null) {
      // 双链之前的普通文本
      if (m.index > lastIndex) {
        nodes.push({ type: 'text', value: text.slice(lastIndex, m.index) });
      }
      const target = m[1].trim();
      const alias = m[2] ? m[2].trim() : target;
      // 兼容 Obsidian/Quartz 语义：
      // 1. 去掉 `../` 相对前缀（Quartz 里 `[[../dir/file]]` 表示相对当前目录向上）
      // 2. 用 github-slugger 对每段做 slugify（与 titleIndex 的 key 规则对齐）
      // 3. 优先用「完整路径」匹配，匹配不到再回退到「最后一段文件名」
      const fullKey = toLinkKey(target);
      const baseKey = fullKey.split('/').pop()!;
      const slug = titleIndex.get(fullKey) ?? titleIndex.get(baseKey);
      const exists = slug != null;
      // 命中时用 slugify 后的 slug；未命中（断链）用原始 target 兜底展示
      const href = hrefTemplate(slug ?? fullKey);

      const anchor: Element = {
        type: 'element',
        tagName: 'a',
        properties: {
          href,
          className: exists ? [wikiLinkClassName] : [brokenClassName],
        },
        children: [{ type: 'text', value: alias }],
      };
      nodes.push(anchor);
      lastIndex = m.index + m[0].length;
    }
    if (lastIndex < text.length) {
      nodes.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return nodes;
  }

  /** 深度优先遍历，处理文本节点；跳过 code/pre 子树。
   *  注意：hast 树里除 text/element 外还有 raw（markdown 内联原生 HTML）、
   *  comment、doctype 等节点，这些没有 children，必须原样保留，否则会导致
   *  含原生 HTML 的正文整段渲染为空。 */
  function walk(nodes: any[], inCode: boolean): any[] {
    const out: any[] = [];
    for (const node of nodes) {
      if (node.type === 'text') {
        if (inCode) {
          out.push(node);
        } else {
          out.push(...parseInline(node.value));
        }
        continue;
      }
      if (node.type === 'element') {
        const isCode = inCode || node.tagName === 'code' || node.tagName === 'pre';
        out.push({
          ...node,
          children: walk(node.children ?? [], isCode),
        });
        continue;
      }
      // raw / comment / doctype 等：原样保留
      out.push(node);
    }
    return out;
  }

  return (tree) => {
    tree.children = walk(tree.children as any[], false);
  };
}
