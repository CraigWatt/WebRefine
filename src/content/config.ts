import { defineCollection, z } from 'astro:content';

const writing = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishDate: z.date(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false)
  })
});

const caseStudies = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishDate: z.date(),
    client: z.string(),
    role: z.string(),
    stack: z.array(z.string()).default([]),
    outcome: z.array(z.string()).default([]),
    featured: z.boolean().default(false)
  })
});

export const collections = {
  writing,
  caseStudies
};
