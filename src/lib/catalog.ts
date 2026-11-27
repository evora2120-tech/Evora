import type { CollectionEntry } from 'astro:content';
import { categories, slugify, abs } from '../config';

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
