import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 获取全部已发布文章（排除 draft 与首页 index.md），按日期倒序 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data, id }) => !data.draft && id !== 'index');
  return posts.sort((a, b) => {
    const da = (a.data.date ?? new Date(0)).getTime();
    const db = (b.data.date ?? new Date(0)).getTime();
    return db - da;
  });
}

/** 按分类分组 */
export async function getPostsByCategory() {
  const posts = await getPublishedPosts();
  const map = new Map<string, Post[]>();
  for (const post of posts) {
    const cat = post.data.category || '未分类';
    if (!map.has(cat)) map.set(cat, []);
    map.get(cat)!.push(post);
  }
  return [...map.entries()]
    .map(([category, posts]) => ({ category, posts, count: posts.length }))
    .sort((a, b) => b.count - a.count);
}

/** 全部标签 → 文章数 */
export async function getAllTags() {
  const posts = await getPublishedPosts();
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

/** 格式化日期为 YYYY-MM-DD */
export function formatDate(date?: Date): string {
  if (!date) return '';
  return date.toISOString().slice(0, 10);
}

/** 标签名 → URL 安全 slug */
export function tagSlug(tag: string): string {
  return tag.replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, '-');
}
