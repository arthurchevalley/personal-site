import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    year: z.number(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

const publications = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.number(),
    type: z.enum(['paper', 'preprint', 'workshop', 'talk', 'poster']).default('paper'),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    featured: z.boolean().default(false),
  }),
});

const updates = defineCollection({
  type: 'content',
  schema: z.object({
    date: z.coerce.date(),
    category: z.string().default('Update'),
  }),
});

export const collections = { projects, publications, updates };
