import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Only title and amazonUrl are required, so one incomplete file from an
// automation can never break the whole build.
const products = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    // Longer title for Google results (about 50-60 characters). Falls back to title.
    seoTitle: z.string().optional(),
    amazonUrl: z.string(),
    category: z.string().default('more-picks'),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    // Made by the furniture workflow: a size diagram (SVG), a 3D model (GLB) at real size, the ASIN and the page keyword.
    sizeDiagram: z.string().optional(),
    model: z.string().optional(),
    amazonAsin: z.string().optional(),
    keyword: z.string().optional(),
    summary: z.string().default(''),
    bestFor: z.string().optional(),
    // Optional style tags for the style quiz: farmhouse, boho, minimal, classic, festive.
    styles: z.array(z.string()).default([]),
    // Room Studio (see README). Sizes are the assembled product's, in inches.
    // A bad value is ignored, so it can't stop the site from building.
    furniture: z
      .object({
        type: z.enum(['sofa', 'bed', 'table', 'chair', 'wardrobe', 'desk']),
        width: z.coerce.number().positive(),
        depth: z.coerce.number().positive(),
        height: z.coerce.number().positive().optional(),
      })
      .optional()
      .catch(undefined),
    decorType: z
      .enum(['rug', 'cushion', 'lamp', 'curtains', 'plant', 'wall-art', 'throw', 'bedding', 'table-decor', 'none'])
      .optional()
      .catch(undefined),
    pros: z.array(z.string()).default([]),
    cons: z.array(z.string()).default([]),
    date: z.coerce.date().default(new Date(0)),
    // Product pages stay out of Google until this is true.
    indexed: z.boolean().default(false),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string().optional(),
    // Product file names (without .md) to list under the guide.
    products: z.array(z.string()).default([]),
  }),
});

export const collections = { products, guides };
