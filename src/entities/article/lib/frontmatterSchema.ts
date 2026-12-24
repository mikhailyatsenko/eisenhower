import { z } from 'zod';

const text = z.string().trim().min(1);

/** What stands between the --- lines of content/articles/<slug>.mdx */
export const frontmatterSchema = z
  .strictObject({
    title: text,
    description: text,
    /** The title on the page itself */
    h1: text,
    /** The search query the Article answers; not shown */
    query: text,
    published: z.iso.date(),
    /** The author moves it, and only for a meaningful edit */
    updated: z.iso.date(),
    status: z.enum(['draft', 'published']),
    /** Slugs for "Related"; 'all' makes it the hub, with "Go deeper" */
    related: z.union([z.literal('all'), z.array(text).max(3)], {
      error: 'must be "all" or a list of up to 3 slugs',
    }),
    /** The picture for search and link previews */
    image: z.strictObject({ src: text.startsWith('/'), alt: text }),
    /** How other pages present the Article */
    card: z.strictObject({ title: text, text }),
  })
  .refine(({ published, updated }) => updated >= published, {
    path: ['updated'],
    error: 'must not be before "published"',
  });
