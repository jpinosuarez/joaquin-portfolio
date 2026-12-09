import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Projects collection — bilingual case studies.
 *
 * Entries live under `src/content/projects/<locale>/`. The `locale` and `slug`
 * fields are authoritative for routing, while `translationSlug` supplies the
 * 1-to-1 counterpart used by the language switcher on the project detail pages.
 */
const projects = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/projects',
    // The brand slugs are shared across locales, so the frontmatter `slug`
    // cannot be the unique entry id. Derive the id from the file path instead
    // (`en/solana-del-mar`, `de/solana-del-mar`, ...).
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    locale: z.enum(['en', 'de']),
    slug: z.string().min(1),
    translationSlug: z.string().min(1),
    order: z.number().int().positive(),
    featured: z.boolean().default(false),
    category: z.enum(['web-cro', 'tracking-dsgvo', 'data-analytics']),
    categoryLabel: z.string().min(1),
    audienceTag: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    role: z.string().min(1),
    clientContext: z.string().min(1),
    timeline: z.string().min(1),
    summary: z.string().min(1),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          detail: z.string().optional(),
        }),
      )
      .min(2)
      .max(4),
    stack: z.array(z.string()).min(2),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
  }),
});

export const collections = { projects };
