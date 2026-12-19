import { defineConfig } from 'astro/config';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { buildTitleIndex } from './src/utils/wikilinks';
import rehypeWikiLink from './src/utils/rehype-wiki-link';

// 站点标题 → slug 映射，构建期自动扫描 src/content/blog 生成（无需手写 JSON）
const titleIndex = await buildTitleIndex();

export default defineConfig({
  site: 'https://example.pages.dev',
  output: 'static',
  markdown: {
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [
      // 双链放在 rehype 阶段处理，规避 remark-wiki-link 与 remark-gfm
      // 「双链 + 表格同篇」时整篇正文渲染为空的确定性冲突。
      [rehypeWikiLink, { titleIndex }],
      rehypeKatex,
    ],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: false,
      langs: ['c', 'cpp', 'java', 'kotlin', 'xml', 'dockerfile', 'json', 'yaml', 'bash', 'python', 'rust', 'go', 'js', 'ts', 'css', 'html', 'markdown', 'shell'],
      transformers: [],
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
