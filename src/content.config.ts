import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    aliases: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    category: z.string().default('未分类'),
  }),
});

export const collections = { blog };
