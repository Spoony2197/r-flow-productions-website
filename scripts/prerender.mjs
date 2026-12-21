// Writes each page as real HTML, plus sitemap.xml and 404.html. Runs after both Vite builds.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const DIST = new URL('../dist/', import.meta.url);
const SERVER_BUILD = new URL('../dist-ssr/', import.meta.url);
const HEAD_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const EMPTY_ROOT = '<div id="root"></div>';

const { notFoundPath, pagePaths, renderBody, renderHead, sitemapUrls } = await import(
  new URL('entry-server.js', SERVER_BUILD).href
);

const template = await readFile(new URL('index.html', DIST), 'utf8');
if (!HEAD_BLOCK.test(template) || !template.includes(EMPTY_ROOT)) {
  throw new Error('index.html is missing the SEO block or the empty root element.');
}

const renderPage = (path) =>
  template
    .replace(HEAD_BLOCK, () => renderHead(path))
    .replace(EMPTY_ROOT, () => `<div id="root">${renderBody(path)}</div>`);

const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

await Promise.all(
  [...pagePaths, notFoundPath].map((path) => writeFile(new URL(fileFor(path), DIST), renderPage(path)))
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
await writeFile(new URL('sitemap.xml', DIST), sitemap);
await rm(fileURLToPath(SERVER_BUILD), { recursive: true });

console.log(`Prerendered ${pagePaths.length} pages, 404.html and sitemap.xml`);
