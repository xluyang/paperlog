import { getCollection } from 'astro:content';
import siteMap from '../data/site-map.json';

interface SectionDef {
  title: string;
  titleMatch?: string;
  keywords?: string[];
  prefix?: string;
}

interface TopicDef {
  id: string;
  title: string;
  match: 'category';
  value: string;
  sections?: SectionDef[];
  chapters?: Record<string, string>;
}

export interface SiteSection {
  title: string;
  posts: { slug: string; title: string; sortKey: string }[];
}

export interface SiteTopic {
  id: string;
  title: string;
  count: number;
  sections: SiteSection[];
}

// 从 slug 提取排序键（编号优先，散篇按标题）
function sortKey(slug: string, title: string): string {
  const m = slug.match(/(\d{2})-(\d{2})-/);
  if (m) return `${m[1]}.${m[2]}`;
  const m2 = slug.match(/^[^\w]*(\d{2})-/);
  if (m2) return `${m2[1]}.00`;
  return title;
}

// 识别 slug 的编号章节（如 02-01 或 01-xxx）
function extractChapter(slug: string): string | null {
  const m = slug.match(/^[^\w]*(\d{2})-/);
  return m ? m[1] : null;
}

// 构建结构化地图：专题 → 章节 → 笔记
export async function buildSiteMap(): Promise<{ topics: SiteTopic[]; total: number }> {
  const posts = await getCollection('blog', ({ data, id }) => !data.draft && id !== 'index');
  const defs = siteMap.topics as TopicDef[];

  const topics: SiteTopic[] = [];
  const topicMap = new Map<string, SiteTopic>();

  for (const t of defs) {
    const topic: SiteTopic = { id: t.id, title: t.title, count: 0, sections: [] };
    topics.push(topic);
    topicMap.set(t.id, topic);
  }

  const byCategory = new Map<string, SiteTopic>();
  for (const t of defs) byCategory.set(t.value, topicMap.get(t.id)!);

  for (const post of posts) {
    const slug = post.id;
    const title = post.data.title;
    const category = post.data.category || '未分类';

    const topic = byCategory.get(category) ?? topicMap.get('uncategorized')!;
    topic.count++;

    const def = defs.find((d) => d.id === topic.id);
    let sectionTitle: string | null = null;

    // 1) 编号章节
    if (def?.chapters) {
      const ch = extractChapter(slug);
      if (ch && def.chapters[ch]) sectionTitle = def.chapters[ch];
    }

    // 2) 关键词/前缀
    if (!sectionTitle && def?.sections) {
      const hay = (slug + ' ' + title).toLowerCase();
      for (const s of def.sections) {
        const hit =
          (s.titleMatch && title.includes(s.titleMatch)) ||
          (s.keywords && s.keywords.some((k) => hay.includes(k.toLowerCase()))) ||
          (s.prefix && (slug.startsWith(s.prefix) || title.startsWith(s.prefix)));
        if (hit) { sectionTitle = s.title; break; }
      }
    }

    sectionTitle = sectionTitle ?? '其他';

    let section = topic.sections.find((s) => s.title === sectionTitle);
    if (!section) {
      section = { title: sectionTitle, posts: [] };
      topic.sections.push(section);
    }
    section.posts.push({ slug, title, sortKey: sortKey(slug, title) });
  }

  // 排序：章节按标题（「其他」放最后），章节内按 sortKey 数字序
  for (const topic of topics) {
    topic.sections.sort((a, b) => {
      if (a.title === '其他') return 1;
      if (b.title === '其他') return -1;
      return a.title.localeCompare(b.title, 'zh-CN');
    });
    for (const s of topic.sections) {
      s.posts.sort((a, b) => a.sortKey.localeCompare(b.sortKey, 'zh-CN', { numeric: true }));
    }
  }

  return { topics, total: posts.length };
}
