import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const topics = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    reviewed: z.boolean(),
  }),
});

export const collections = { topics };
