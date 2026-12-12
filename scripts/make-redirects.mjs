// Builds a redirect-only copy of the site for the old GitHub Pages address
// (https://evora2120-tech.github.io/Evora/). Every old page becomes a small page
// that sends visitors and Google to the same page on the new address.
// Run after `npm run build`. Output: redirect-dist/
import { readdirSync, statSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';

const NEW = 'https://evora-picks.pages.dev';
const SRC = 'dist';
const OUT = 'redirect-dist';

const head = (target) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Evora has moved</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${target}">`;

const foot = (target) => `</head>
<body><p>Evora has moved to <a href="${target}">${target}</a>.</p></body>
</html>
`;

const redirectPage = (target) =>
  `${head(target)}
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
${foot(target)}`;

// Any other address under the old path: keep the part after /Evora and send it to the new site.
const catchAllPage = () =>
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Evora has moved</title>
<link rel="canonical" href="${NEW}/">
<script>
var p = location.pathname.replace(/^\\/Evora(?=\\/|$)/, '') || '/';
location.replace(${JSON.stringify(NEW)} + p + location.search + location.hash);
</script>
<noscript><meta http-equiv="refresh" content="0; url=${NEW}/"></noscript>
</head>
<body><p>Evora has moved to <a href="${NEW}/">${NEW}/</a>.</p></body>
</html>
`;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

rmSync(OUT, { recursive: true, force: true });
let pages = 0;
for (const file of walk(SRC)) {
  const rel = file.slice(SRC.length + 1).split('\\').join('/');
  const name = basename(rel);
  let out;
  if (name === 'index.html') {
    const urlPath = '/' + rel.replace(/index\.html$/, '');
    out = redirectPage(NEW + urlPath);
    pages++;
  } else if (rel === '404.html') {
    out = catchAllPage();
  } else if (/^google[0-9a-f]+\.html$/.test(name) || /^[0-9a-f]{32}\.txt$/.test(name)) {
    // Verification files stay as they are so the old Search Console property stays verified.
    mkdirSync(dirname(join(OUT, rel)), { recursive: true });
    copyFileSync(file, join(OUT, rel));
    continue;
  } else {
    continue; // styles, images, the old sitemap and so on are not needed
  }
  mkdirSync(dirname(join(OUT, rel)), { recursive: true });
  writeFileSync(join(OUT, rel), out);
}
console.log(`Redirect copy ready: ${pages} pages in ${OUT}/`);
