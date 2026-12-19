import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// 构建时生成全站搜索索引，供前端静态搜索使用（无后端、无第三方服务）。
export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data, id }) => !data.draft && id !== 'index');

  const index = posts.map((post) => ({
    title: post.data.title,
    slug: post.id,
    description: post.data.description ?? '',
    tags: post.data.tags ?? [],
    body: stripMarkdown(post.body ?? '').slice(0, 3000),
  }));

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[\[([^\]|]*)(\|[^\]]*)?\]\]/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s*/gm, '')
    .replace(/[>#*_~\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
