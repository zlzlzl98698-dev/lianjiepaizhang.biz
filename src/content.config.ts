import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  h1: z.string(),
  quickAnswer: z.string(),
  categoryLabel: z.string(),
  subTopic: z.string().optional(),
  pubDate: z.string().default('2026-11-27'),
  updatedDate: z.string().default('2026-11-27'),
  author: z.string().default('链接排障技术编辑组'),
  reviewer: z.string().default('网络协议与客户端审校组'),
  sources: z.array(z.string()).default(['客户端官方文档', '公开协议规范']),
  tags: z.array(z.string()).default([]),
  audienceLevel: z.enum(['novice', 'intermediate', 'technical', 'all']).default('all'),
  schemaType: z.enum(['Article', 'HowTo', 'TechArticle']).default('Article'),
  featured: z.boolean().default(false),
  order: z.number().default(100),
  primaryKeyword: z.string().optional(),
  searchIntent: z.string().optional(),
  parentTopicLabel: z.string().optional(),
  parentTopicHref: z.string().optional(),
  relatedBrands: z.array(z.string()).default([]),
  brandSlug: z.string().optional(),
  dataStatus: z.string().optional(),
  draft: z.boolean().default(false),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .default([]),
  relatedLinks: z
    .array(
      z.object({
        label: z.string(),
        href: z.string(),
      })
    )
    .default([]),
});

export const collections = {
  troubleshooting: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/troubleshooting' }),
    schema: articleSchema,
  }),
  clients: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/clients' }),
    schema: articleSchema,
  }),
  guides: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
    schema: articleSchema,
  }),
  network: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/network' }),
    schema: articleSchema,
  }),
  services: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
    schema: articleSchema,
  }),
  vpn: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/vpn' }),
    schema: articleSchema,
  }),
  recommend: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/recommend' }),
    schema: articleSchema,
  }),
  pricing: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/pricing' }),
    schema: articleSchema,
  }),
  risk: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/risk' }),
    schema: articleSchema,
  }),
  compare: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/compare' }),
    schema: articleSchema,
  }),
  reviews: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
    schema: articleSchema,
  }),
};
