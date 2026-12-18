/**
 * Local preview server — no extra libraries, only Node built-ins.
 *
 *   npm run dev       → rebuilds CSS on every change + server on http://localhost:5173
 *   npm run preview   → serves the production build in dist/ (run "npm run build" first)
 *
 * In dev mode, files are served from:
 *   /chatbot/...  → chatbot/
 *   everything else → public/ first, then src/
 *
 * /api/chat runs api/chat.js, the same code Vercel runs. It reads the API key
 * from the ".env" file in the project folder (ANTHROPIC_API_KEY=...). With no
 * key, it answers 503 and the chat uses its rule-based fallback bot.
 * "vercel dev" also works (it runs this server for the pages, and the
 * function itself).
 */
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { watch } from 'node:fs';
import { readFileSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { injectSeo, robotsTxt, sitemapXml, webManifest } from './seo.js';
import { prerender } from './prerender.js';

const ROOT = resolve(fileURLToPath(import.meta.url), '..', '..');
const PORT = Number(process.env.PORT) || 5173;
const DIST_MODE = process.argv.includes('--dist');

/** Read KEY=value lines from .env into process.env (values already set win). No extra library. */
function loadEnvFile() {
  let text;
  try {
    text = readFileSync(join(ROOT, '.env'), 'utf8');
  } catch {
    return false;
  }
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || line.trimStart().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
  return true;
}
const HAS_ENV_FILE = loadEnvFile();

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
};

/** Load site.config.js fresh each time (the ?t= stops Node from reusing an old copy). */
async function loadSite() {
  const url = pathToFileURL(join(ROOT, 'src', 'config', 'site.config.js')).href + '?t=' + Date.now();
  return (await import(url)).SITE;
}

/** Resolve a URL path inside a base folder; returns null if it tries to escape. */
function safeJoin(base, urlPath) {
  const full = normalize(join(base, urlPath));
  return full === base || full.startsWith(base + sep) ? full : null;
}

async function findFile(urlPath) {
  // /__tools/… → scripts/tools/ (pages used by scripts/make-icons.ps1; dev only)
  let path = urlPath;
  let bases;
  if (DIST_MODE) bases = [join(ROOT, 'dist')];
  else if (urlPath.startsWith('/chatbot/')) bases = [ROOT];
  else if (urlPath.startsWith('/__tools/')) {
    bases = [join(ROOT, 'scripts', 'tools')];
    path = urlPath.slice('/__tools'.length);
  } else bases = [join(ROOT, 'public'), join(ROOT, 'src')];

  for (const base of bases) {
    let file = safeJoin(base, path);
    if (!file) continue;
    try {
      let info = await stat(file);
      if (info.isDirectory()) {
        file = join(file, 'index.html');
        info = await stat(file);
      }
      if (info.isFile()) return file;
    } catch {
      /* try next base */
    }
  }
  return null;
}

const server = createServer(async (req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);

  if (urlPath === '/api/chat') {
    try {
      const { default: chat } = await import(pathToFileURL(join(ROOT, 'api', 'chat.js')).href);
      await chat(req, res);
    } catch (err) {
      console.error('  /api/chat failed to load:', err.message);
      if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'server_error' }));
    }
    return;
  }
  if (urlPath.startsWith('/api/')) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'not_found' }));
    return;
  }

  // SEO files are generated from site.config.js (fresh copy on every request)
  if (!DIST_MODE && ['/robots.txt', '/sitemap.xml', '/site.webmanifest'].includes(urlPath)) {
    const SITE = await loadSite();
    const body =
      urlPath === '/robots.txt' ? robotsTxt(SITE) : urlPath === '/sitemap.xml' ? sitemapXml(SITE) : webManifest(SITE);
    res.writeHead(200, { 'Content-Type': TYPES[extname(urlPath)], 'Cache-Control': 'no-store' });
    res.end(body);
    return;
  }

  const file = await findFile(urlPath);
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 — not found: ' + urlPath);
    return;
  }

  try {
    let body = await readFile(file);
    if (!DIST_MODE && file === join(ROOT, 'src', 'index.html')) {
      const SITE = await loadSite();
      body = prerender(injectSeo(body.toString('utf8'), SITE), SITE);
    }
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(body);
  } catch {
    res.writeHead(500);
    res.end('Server error');
  }
});

server.listen(PORT, () => {
  console.log(`\n  Sneha Hospital preview ${DIST_MODE ? '(production build)' : '(dev)'}:`);
  console.log(`  → http://localhost:${PORT}\n`);
  console.log(
    process.env.ANTHROPIC_API_KEY
      ? '  Chat: AI on (API key found).'
      : `  Chat: rule-based bot only — ${HAS_ENV_FILE ? 'no ANTHROPIC_API_KEY in .env' : 'no .env file'}.`,
  );
  console.log('  Press Ctrl+C to stop.\n');
});

if (!DIST_MODE) {
  /*
   * CSS rebuilds. Tailwind v3's own "--watch" mode stalls on newer Node versions,
   * so we watch the files ourselves (Node's built-in fs.watch) and run a quick
   * one-off Tailwind build (~0.3 s) whenever something changes.
   */
  let running = false;
  let queued = false;
  let timer = null;

  const buildCss = () => {
    if (running) {
      queued = true;
      return;
    }
    running = true;
    const started = Date.now();
    const tw = spawn(
      process.execPath,
      [
        join(ROOT, 'node_modules', 'tailwindcss', 'lib', 'cli.js'),
        '-i', 'src/css/input.css',
        '-o', 'src/css/styles.css',
      ],
      { cwd: ROOT, stdio: ['ignore', 'ignore', 'pipe'] },
    );
    let errors = '';
    tw.stderr.on('data', (chunk) => (errors += chunk));
    tw.on('close', (code) => {
      running = false;
      if (code === 0) console.log(`  ✓ CSS rebuilt in ${Date.now() - started} ms`);
      else console.error('  ✗ CSS build failed:\n' + errors.replace(/.*browserslist.*\n?/gi, ''));
      if (queued) {
        queued = false;
        buildCss();
      }
    });
  };

  const onChange = (_event, filename) => {
    const name = String(filename || '');
    if (name.endsWith('styles.css')) return; // our own output
    clearTimeout(timer);
    timer = setTimeout(buildCss, 120);
  };

  buildCss();
  for (const dir of ['src', 'chatbot']) {
    try {
      watch(join(ROOT, dir), { recursive: true }, onChange);
    } catch {
      /* folder does not exist yet */
    }
  }
  watch(join(ROOT, 'tailwind.config.js'), onChange);
}
