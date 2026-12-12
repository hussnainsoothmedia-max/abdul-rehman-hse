import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Field notes: one Markdown file per post in src/content/blog/.
// The file name becomes the URL: heat-stress.md -> /blog/heat-stress/
// Photo credit: name of the photographer; id = Unsplash photo id (leave empty for your own photos)
// The admin panel saves an emptied field as "" — treat that as "not set".
const blank = (v: unknown) => (v === '' || v === null ? undefined : v);

const credit = z.object({ name: z.string(), id: z.string().optional().default('') });

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.preprocess(blank, z.coerce.date().optional()),
    category: z.enum(['Standards', 'Site safety', 'Health', 'Certification']),
    field: z.enum(['OHS', 'EHS']),
    readTime: z.string().optional(), // worked out from the text when empty
    order: z.preprocess(blank, z.coerce.number().default(99)),
    cover: z.string(),
    coverAlt: z.string(),
    coverCredit: credit.optional(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).optional().default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
