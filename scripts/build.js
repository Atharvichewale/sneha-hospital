/**
 * Production build — no extra libraries, only Node built-ins.
 *
 *   npm run build  → creates dist/ (this is what Vercel serves)
 *
 * Steps:
 *   1. Empty dist/
 *   2. Copy src/ (without the Tailwind source, the dev CSS and the reference photo)
 *   3. Copy public/ into the root of dist/
 *   4. Copy the browser-side chatbot files (not knowledge.js, which is server-only)
 *   5. Write the SEO tags into index.html + robots.txt, sitemap.xml, site.webmanifest
 *   6. Build minified CSS with the Tailwind CLI
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { injectSeo, robotsTxt, sitemapXml, webManifest } from './seo.js';
import { prerender } from './prerender.js';

const ROOT = resolve(fileURLToPath(import.meta.url), '..', '..');
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');

const SKIP_FROM_SRC = [
  join('css', 'input.css'),
  join('css', 'styles.css'),
  join('assets', 'reference'),
];

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

cpSync(SRC, DIST, {
  recursive: true,
  filter: (from) => {
    const rel = relative(SRC, from);
    if (basename(from).startsWith('__')) return false; // local test pages, never published
    return !SKIP_FROM_SRC.some((skip) => rel === skip || rel.startsWith(skip + sep));
  },
});

if (existsSync(join(ROOT, 'public'))) {
  cpSync(join(ROOT, 'public'), DIST, { recursive: true });
}

const chatbotDir = join(ROOT, 'chatbot');
if (existsSync(chatbotDir)) {
  cpSync(chatbotDir, join(DIST, 'chatbot'), {
    recursive: true,
    filter: (from) => !from.endsWith('knowledge.js'),
  });
}

// SEO: head tags in index.html, robots.txt, sitemap.xml, site.webmanifest — all from site.config.js
const { SITE } = await import(pathToFileURL(join(SRC, 'config', 'site.config.js')).href);
const indexPath = join(DIST, 'index.html');
writeFileSync(indexPath, prerender(injectSeo(readFileSync(indexPath, 'utf8'), SITE), SITE));
writeFileSync(join(DIST, 'robots.txt'), robotsTxt(SITE));
writeFileSync(join(DIST, 'sitemap.xml'), sitemapXml(SITE));
writeFileSync(join(DIST, 'site.webmanifest'), webManifest(SITE));
if (/\.example\b/.test(SITE.settings.siteUrl)) {
  console.warn('\n  ⚠ settings.siteUrl is still the placeholder — set the real domain in site.config.js before going live.');
}

execFileSync(
  process.execPath,
  [
    join(ROOT, 'node_modules', 'tailwindcss', 'lib', 'cli.js'),
    '-i', 'src/css/input.css',
    '-o', 'dist/css/styles.css',
    '--minify',
  ],
  { cwd: ROOT, stdio: 'inherit' },
);

console.log('\n  ✓ Build complete → dist/\n');
