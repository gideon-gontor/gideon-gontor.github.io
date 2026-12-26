import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(), description: z.string(), published: z.coerce.date(),
    updated: z.coerce.date().optional(), topic: z.enum(['Power Platform','AI & Copilot','Azure','Governance & ALM','Dynamics 365']),
    tags: z.array(z.string()).default([]), draft: z.boolean().default(true),
    featured: z.boolean().default(false), minutes: z.number().int().positive().default(5)
  })
});
export const collections = { blog };
