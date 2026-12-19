import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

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

/** 构建标题（含别名 + slug 本身）→ slug 映射，供 rehype-wiki-link 在 rehype 阶段解析 [[双链]] */
export async function buildTitleIndex(): Promise<Map<string, string>> {
  const files = await walk(contentRoot);
  const map = new Map<string, string>();
  for (const f of files) {
    const raw = await readFile(f, 'utf-8');
    const rel = f.slice(contentRoot.length).replace(/\\/g, '/').replace(/^\/+/, '');
    const slug = rel.replace(/\.md$/, '');
    const { title, aliases } = parseFrontmatter(raw);
    if (title) map.set(title.toLowerCase(), slug);
    for (const a of aliases) map.set(a.toLowerCase(), slug);
    map.set(slug.toLowerCase(), slug);
  }
  return map;
}

/** 构建反链索引：slug → 引用它的文章列表 */
export async function buildBacklinks(): Promise<Record<string, { slug: string; title: string }[]>> {
  const files = await walk(contentRoot);
  const titleToSlug = new Map<string, string>();
  const metas: { slug: string; title: string }[] = [];

  for (const f of files) {
    const raw = await readFile(f, 'utf-8');
    const rel = f.slice(contentRoot.length).replace(/\\/g, '/').replace(/^\/+/, '');
    const slug = rel.replace(/\.md$/, '');
    const { title, aliases } = parseFrontmatter(raw);
    metas.push({ slug, title });
    if (title) titleToSlug.set(title.toLowerCase(), slug);
    for (const a of aliases) titleToSlug.set(a.toLowerCase(), slug);
    titleToSlug.set(slug.toLowerCase(), slug);
  }

  const backlinks: Record<string, { slug: string; title: string }[]> = {};
  for (const { slug: srcSlug, title: srcTitle } of metas) {
    const raw = await readFile(join(contentRoot, srcSlug + '.md'), 'utf-8');
    const linkRe = /\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g;
    let m;
    while ((m = linkRe.exec(raw)) !== null) {
      const target = m[1].split('/').pop()!.trim().toLowerCase();
      const targetSlug = titleToSlug.get(target);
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
