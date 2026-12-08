// Runs before `astro build` (see the build script in package.json).
// On the deploy machine (CI), removes product pages that are broken, for
// example a file from Make that was cut off half-way, so one bad file can't
// stop the whole site from publishing. The file stays in the repo to be fixed.
// On your own computer it only warns and never deletes anything.
import { readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dir = 'src/content/products';

let yaml = null;
try {
  yaml = (await import('js-yaml')).default;
} catch {
  // js-yaml comes with Astro; if it is ever missing, the basic checks below still run.
}

function problem(text) {
  const src = text.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  if (!src.startsWith('---\n')) return 'no opening --- line';
  const end = src.indexOf('\n---', 3);
  if (end === -1) return 'no closing --- line (file was cut off)';
  const front = src.slice(4, end);

  let data;
  if (yaml) {
    try {
      data = yaml.load(front);
    } catch (e) {
      return `front matter is not valid (${e.reason || e.message})`;
    }
  } else {
    for (const line of front.split('\n')) {
      if (((line.match(/"/g) || []).length) % 2 !== 0) return `unclosed quote in: ${line.slice(0, 60)}`;
    }
    data = {};
    for (const line of front.split('\n')) {
      const m = line.match(/^(\w+):\s*"?(.*?)"?\s*$/);
      if (m) data[m[1]] = m[2];
    }
  }

  if (!data || typeof data !== 'object') return 'front matter is empty';
  if (typeof data.title !== 'string' || !data.title.trim()) return 'missing title';
  if (typeof data.amazonUrl !== 'string' || !/^https?:\/\//.test(data.amazonUrl.trim())) return 'missing amazonUrl';
  if (data.image !== undefined && data.image !== null && typeof data.image !== 'string') return 'image is not text';
  return null;
}

// Make sometimes leaves the quotes off a text value. A colon inside it would
// then break the page, so add the quotes before checking.
const addQuotes = (text) =>
  text.replace(
    /^(title|seoTitle|imageAlt|summary|bestFor): +([^"'\s|>].*?)[ \t]*(?=\r?$)/gm,
    (_, key, value) => `${key}: ${JSON.stringify(value)}`,
  );

let skipped = 0;
for (const name of (await readdir(dir)).filter((f) => f.endsWith('.md'))) {
  const file = join(dir, name);
  const original = await readFile(file, 'utf8');
  const text = addQuotes(original);
  if (text !== original && process.env.CI) await writeFile(file, text);
  const reason = problem(text);
  if (reason) {
    if (!process.env.CI) {
      console.log(`Warning: broken product page ${file}: ${reason}`);
      skipped++;
      continue;
    }
    await unlink(file);
    skipped++;
    // Shows up as a yellow warning on the GitHub Actions run.
    console.log(`::warning file=${file}::Skipped broken product page: ${reason}`);
  }
}
console.log(skipped ? `Found ${skipped} broken product page(s).` : 'All product pages look complete.');
