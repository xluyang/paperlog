import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { slug as githubSlug } from 'github-slugger';

/** 解析 frontmatter 的 title 与 aliases（不引入额外依赖） */
function parseFrontmatter(raw: string): { title: string; aliases: string[] } {
  let title = '';
  const aliases: string[] = [];
  const m = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return { title, aliases };
  const fm = m[1];
  const titleMatch = fm.match(/^title:\s*["']?(.+?)["']?\s*$/m);
  if (titleMatch) title = titleMatch[1].trim();
  const aliasesMatch = fm.match(/^aliases:\s*\[(.*?)\]\s*$/m);
  if (aliasesMatch) {
    for (const a of aliasesMatch[1].matchAll(/["']([^"']+)["']/g)) {
      aliases.push(a[1]);
    }
  }
  return { title, aliases };
}

/** 递归扫描目录下所有 markdown 文件 */
async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

/** 内容根目录（绝对路径） */
const contentRoot = fileURLToPath(new URL('../content/blog/', import.meta.url));

/**
 * 与 Astro Content Layer 的 slug 规则保持一致。
 *
 * Astro 5 的 glob loader 对每篇笔记生成的 `id`（即路由 slug）是：
 *   把「相对路径去掉 .md 后」按 `/` 分段，每段用 github-slugger 的
 *   `slug()` 处理（emoji→移除、`++`→去掉、大写→小写、空格→`-`），
 *   再 join('/')，并去掉末尾的 `/index`。
 *
 * 本函数复刻该规则，保证 titleIndex 里的 slug 与 `post.id` 完全一致，
 * 否则双链生成的 href 会与真实文章 URL 不一致导致 404。
 */
function toAstroSlug(relPath: string): string {
  const withoutExt = relPath.replace(/\.md$/, '');
  const segments = withoutExt.split('/');
  const slugged = segments.map((s) => githubSlug(s)).join('/');
  return slugged.replace(/\/index$/, '');
}

/**
 * 双链 target 归一化：去掉 `../` 前缀后，同样用 github-slugger 处理，
 * 与 titleIndex 的 key 规则对齐。
 */
function toLinkKey(target: string): string {
  const normalized = target.replace(/^(\.\.\/)+/, '');
  const segments = normalized.split('/');
  return segments.map((s) => githubSlug(s)).join('/');
}

/** 构建标题（含别名 + slug 本身 + 文件名/路径后缀）→ slug 映射，供 rehype-wiki-link 解析 [[双链]]。
 *
 * 为兼容 Obsidian/Quartz 的双链语义，除标题与别名外，还登记：
 * - 完整 slug（含目录）
 * - 所有「路径后缀」（使 `[[文件名]]`、`[[目录/文件名]]` 都能命中）
 *
 * 冲突处理：basename 相同（如多个 index.md）时，登记「更长后缀」的 key
 * 会覆盖更短的，最终 basename key 指向最后遍历到的那一个——这满足
 * 「目录索引页」场景（`[[06-专题深度/index]]` 通过长后缀 key 精确命中）。
 */
export async function buildTitleIndex(): Promise<Map<string, string>> {
  const files = await walk(contentRoot);
  const map = new Map<string, string>();
  for (const f of files) {
    const raw = await readFile(f, 'utf-8');
    const rel = f.slice(contentRoot.length).replace(/\\/g, '/').replace(/^\/+/, '');
    const slug = toAstroSlug(rel);
    const { title, aliases } = parseFrontmatter(raw);
    // 标题与别名也做 slugify，与双链 target 的归一化对齐
    if (title) map.set(githubSlug(title), slug);
    for (const a of aliases) map.set(githubSlug(a), slug);
    // 完整 slug + 所有路径后缀（含 basename）
    const parts = slug.split('/');
    for (let i = 0; i < parts.length; i++) {
      const suffix = parts.slice(i).join('/');
      map.set(suffix, slug);
    }
  }
  return map;
}

/** 构建反链索引：slug → 引用它的文章列表 */
export async function buildBacklinks(): Promise<Record<string, { slug: string; title: string }[]>> {
  const files = await walk(contentRoot);
  const titleToSlug = new Map<string, string>();
  const metas: { slug: string; title: string; rel: string }[] = [];

  for (const f of files) {
    const raw = await readFile(f, 'utf-8');
    const rel = f.slice(contentRoot.length).replace(/\\/g, '/').replace(/^\/+/, '');
    const slug = toAstroSlug(rel);
    const { title, aliases } = parseFrontmatter(raw);
    metas.push({ slug, title, rel });
    if (title) titleToSlug.set(githubSlug(title), slug);
    for (const a of aliases) titleToSlug.set(githubSlug(a), slug);
    const parts = slug.split('/');
    for (let i = 0; i < parts.length; i++) {
      titleToSlug.set(parts.slice(i).join('/'), slug);
    }
  }

  const backlinks: Record<string, { slug: string; title: string }[]> = {};
  for (const { slug: srcSlug, title: srcTitle, rel } of metas) {
    const raw = await readFile(join(contentRoot, rel), 'utf-8');
    const linkRe = /\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g;
    let m;
    while ((m = linkRe.exec(raw)) !== null) {
      const rawTarget = m[1].trim();
      const fullKey = toLinkKey(rawTarget);
      const baseKey = fullKey.split('/').pop()!;
      const targetSlug = titleToSlug.get(fullKey) ?? titleToSlug.get(baseKey);
      if (targetSlug && targetSlug !== srcSlug) {
        if (!backlinks[targetSlug]) backlinks[targetSlug] = [];
        if (!backlinks[targetSlug].some((b) => b.slug === srcSlug)) {
          backlinks[targetSlug].push({ slug: srcSlug, title: srcTitle });
        }
      }
    }
  }
  return backlinks;
}
