// Single place for site-wide settings.
export const site = {
  name: 'Evora',
  tagline: 'Product picks you can compare before you buy',
  description:
    'Evora sorts Amazon products into short buying guides, with features and customer ratings gathered in one place.',
  // Add a real address to show a Contact link in the footer.
  contactEmail: '',
  disclosure: 'As an Amazon Associate I earn from qualifying purchases.',
};

// Starting categories. A product with any other category still gets a page.
export const categories = [
  { slug: 'furniture', title: 'Furniture', intro: 'Sofas, beds, tables, chairs, wardrobes and desks, with sizes so you can check they fit your room.' },
  { slug: 'home-decor', title: 'Home decor', intro: '' },
  { slug: 'kitchen', title: 'Kitchen', intro: '' },
  { slug: 'gifts', title: 'Gifts', intro: '' },
  { slug: 'office-desk', title: 'Office and desk', intro: '' },
  { slug: 'seasonal', title: 'Seasonal', intro: '' },
];

// Pages written as markdown in src/pages (listed in the sitemap).
export const staticPages = ['/room-studio/', '/style-quiz/', '/about/', '/how-we-pick/', '/disclosure/', '/privacy/'];

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (p: string) => `${base}${p.startsWith('/') ? p : `/${p}`}`;
export const abs = (p: string) => new URL(href(p), import.meta.env.SITE).toString();

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
