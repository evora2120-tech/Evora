import type { CollectionEntry } from 'astro:content';
import { categories, slugify, abs, site } from '../config';

type Product = CollectionEntry<'products'>;

export const byDate = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

const titleCase = (slug: string) =>
  slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

export function buildCategories(products: Product[]) {
  const map = new Map<string, { slug: string; title: string; intro: string; products: Product[] }>();
  for (const c of categories) map.set(c.slug, { ...c, products: [] });
  for (const p of products) {
    const slug = slugify(p.data.category);
    if (!map.has(slug)) map.set(slug, { slug, title: titleCase(slug), intro: '', products: [] });
    map.get(slug)!.products.push(p);
  }
  for (const c of map.values()) c.products.sort(byDate);
  return [...map.values()];
}

// A category page only goes into Google once it has enough products.
export const MIN_CATEGORY_PRODUCTS = 3;
export const categoryIndexable = (c: { products: unknown[] }) =>
  c.products.length >= MIN_CATEGORY_PRODUCTS;

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

// A schema.org page node (WebPage, AboutPage, CollectionPage, ItemPage...) linked to the site.
export const pageLd = (
  type: string,
  p: { name: string; description: string; path: string },
  extra: Record<string, unknown> = {},
) => ({
  '@context': 'https://schema.org',
  '@type': type,
  name: p.name,
  description: p.description,
  url: abs(p.path),
  inLanguage: 'en-US',
  isPartOf: { '@type': 'WebSite', name: site.name, url: abs('/') },
  publisher: { '@type': 'Organization', name: site.name, url: abs('/'), logo: abs('/logo-512.png') },
  ...extra,
});

// The products listed on a page, in order.
export const itemListLd = (products: Product[]) => ({
  '@type': 'ItemList',
  numberOfItems: products.length,
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: abs(`/product/${p.id}/`),
    name: p.data.title,
  })),
});
