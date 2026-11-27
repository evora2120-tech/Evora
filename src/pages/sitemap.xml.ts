import { getCollection } from 'astro:content';
import { abs, staticPages } from '../config';
import { buildCategories, categoryIndexable } from '../lib/catalog';

// Lists only pages meant for Google: thin product and category pages are left out.
export async function GET() {
  const products = await getCollection('products');
  const guides = await getCollection('guides');
  const urls: { loc: string; lastmod?: Date }[] = [
    { loc: abs('/') },
    { loc: abs('/guides/') },
    ...staticPages.map((p) => ({ loc: abs(p) })),
  ];
  for (const g of guides) urls.push({ loc: abs(`/guides/${g.id}/`), lastmod: g.data.date });
  for (const c of buildCategories(products)) {
    if (categoryIndexable(c)) urls.push({ loc: abs(`/category/${c.slug}/`) });
  }
  for (const p of products) {
    if (p.data.indexed) urls.push({ loc: abs(`/product/${p.id}/`), lastmod: p.data.date });
  }
  const body = urls
    .map((u) => {
      const last = u.lastmod && u.lastmod.getTime() > 0 ? `<lastmod>${u.lastmod.toISOString().slice(0, 10)}</lastmod>` : '';
      return `<url><loc>${u.loc}</loc>${last}</url>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
