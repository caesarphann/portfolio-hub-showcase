import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Every dashboard / project card on the site comes from src/content/projects.yml.
 * The schema is checked at build time, so a typo fails the build instead of
 * breaking the live site.
 */
const projects = defineCollection({
  loader: file('src/content/projects.yml'),
  schema: z
    .object({
      title: z.string().min(1),
      type: z.enum(['tableau', 'ai-built']),
      status: z.enum(['live', 'in-progress', 'archived']),
      summary: z.string().min(1).max(200),
      role: z.string().min(1),
      skills: z.array(z.string()).min(1),
      tools: z.array(z.string()).default([]),
      links: z.object({
        // A full URL, or a path on this site such as /dashboards/<id>/live/ (served by the project's Worker, #20).
        live: z.union([z.url(), z.string().regex(/^\/[a-z0-9\/-]+\/$/)]).nullable().default(null),
        repo: z.url().nullable().default(null),
        tableau: z.url().nullable().default(null),
      }),
      thumbnail: z.string().min(1),
      thumbnailAlt: z.string().min(1),
      featured: z.boolean().default(false),
      order: z.number().int().default(100),
      updated: z.coerce.date(),
    })
    .refine((p) => p.type !== 'tableau' || p.links.tableau !== null, {
      message: 'Tableau projects need links.tableau',
    })
    .refine((p) => p.status !== 'live' || p.links.live !== null || p.links.tableau !== null, {
      message: 'Live projects need links.live or links.tableau',
    }),
});

/** One Markdown file per case study in src/content/case-studies/. */
const caseStudies = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/case-studies' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1).max(220),
    role: z.string().min(1),
    theme: z.enum(['leadership', 'analytics', 'data-engineering', 'ai']),
    skills: z.array(z.string()).min(1),
    result: z.string().min(1),
    order: z.number().int().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, caseStudies };
