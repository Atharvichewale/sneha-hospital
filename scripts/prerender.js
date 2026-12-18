/**
 * Writes the default-language text into index.html, so the page shows its
 * words as soon as the HTML and CSS arrive, before any JavaScript runs.
 * (Faster first paint on slow phones; the scripts then switch language if needed.)
 *
 * Fills in, from site.config.js:
 *   data-i18n="path"          → the element's text (only if it is empty)
 *   data-i18n-attr="a:path"   → attributes such as aria-label
 *   data-phone-display        → the phone number
 *   data-link="call|whatsapp|maps" → the link address
 *   data-icon="name"          → the SVG icon
 *   data-nav-list             → the menu items
 *
 * Used by scripts/build.js and scripts/dev.js. Mirrors js/i18n.js and js/render.js.
 */
import { icon } from '../src/js/icons.js';
import { navItemsHtml } from '../src/js/render.js';

const escapeHtml = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function prerender(html, SITE) {
  const lang = SITE.settings.defaultLanguage || 'en';
  const vars = {
    phone: SITE.hospital.phone.display,
    year: String(new Date().getFullYear()),
    opd: SITE.hospital.hours.opd[lang] ?? SITE.hospital.hours.opd.en,
    pcpndt: SITE.legal.pcpndt[lang] ?? SITE.legal.pcpndt.en,
  };
  const resolve = (path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), SITE);
  const t = (value) => {
    if (value == null) return '';
    const text = typeof value === 'string' ? value : (value[lang] ?? value.en ?? '');
    return String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  };
  const links = { call: SITE.hospital.phone.tel, whatsapp: SITE.hospital.whatsapp.link, maps: SITE.hospital.maps.link };

  /** Set (or add) an attribute in an opening-tag string. */
  const setAttr = (tag, name, value) => {
    const re = new RegExp(`(\\s${name}=")[^"]*(")`);
    const safe = escapeHtml(value);
    return re.test(tag) ? tag.replace(re, `$1${safe}$2`) : tag.replace(/\s*(\/?)>$/, ` ${name}="${safe}"$1>`);
  };

  let out = html.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`);

  // A visitor who chose the other language before: keep the words hidden until
  // js/i18n.js has switched them (no flash of the wrong language). See input.css.
  const waitScript =
    `<script>try{var l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('sneha-lang');` +
    `if((l==='en'||l==='mr')&&l!=='${lang}')document.documentElement.classList.add('i18n-wait')}catch(e){}</script>`;
  out = out.replace(/(<meta charset="[^"]*">)/i, `$1\n  ${waitScript}`);

  // Menu
  out = out.replace(/(<ul\s[^>]*data-nav-list="(desktop|drawer)"[^>]*>)\s*(<\/ul>)/g, (m, open, kind, close) =>
    open + navItemsHtml(SITE, kind === 'drawer') + '\n        ' + close,
  );

  // Icons
  out = out.replace(/<span\s([^>]*?)data-icon="([\w-]+)"([^>]*)><\/span>/g, (m, before, name, after) => {
    const cls = (before + after).match(/class="([^"]*)"/)?.[1] || 'h-5 w-5';
    return icon(name, cls) || m;
  });

  // Opening tags: attributes, links
  out = out.replace(/<[a-zA-Z][^>]*>/g, (tag) => {
    let next = tag;
    const attrSpec = tag.match(/\sdata-i18n-attr="([^"]+)"/)?.[1];
    if (attrSpec) {
      for (const pair of attrSpec.split(';')) {
        const [attr, path] = pair.split(':').map((s) => s.trim());
        if (attr && path) next = setAttr(next, attr, t(resolve(path)));
      }
    }
    const link = tag.match(/\sdata-link="(\w+)"/)?.[1];
    if (link && links[link]) {
      next = setAttr(next, 'href', links[link]);
      if (link !== 'call') next = setAttr(setAttr(next, 'target', '_blank'), 'rel', 'noopener');
    }
    return next;
  });

  // Text: empty elements only
  out = out.replace(/(<([a-zA-Z][\w-]*)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)(<\/\2>)/g, (m, open, tagName, path, close) =>
    open + escapeHtml(t(resolve(path))) + close,
  );
  out = out.replace(/(<([a-zA-Z][\w-]*)\b[^>]*\sdata-phone-display[^>]*>)(<\/\2>)/g, (m, open, tagName, close) =>
    open + escapeHtml(SITE.hospital.phone.display) + close,
  );

  return out;
}
