import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['trading', 'dau-tu', 'tho-nguyen-life', 'ke-sach-hay', 'dao-phat']),
    cover: z.enum(['bac-thang', 'la-bo-de', 'sach-mo', 'ca-phe', 'danh-muc', 'nen-gia', 'vong-tron']).default('vong-tron'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
