/**
 * Language switching (English / Marathi).
 *
 * In the HTML:
 *   data-i18n="ui.buttons.callNow"                 → sets the element's text
 *   data-i18n-attr="aria-label:ui.buttons.menuOpen" → sets attributes (separate several with ;)
 * Paths point into SITE from site.config.js. Pairs like { en, mr } are picked
 * by the current language. {phone}, {year}, {opd}, {pcpndt} are filled in.
 */
import { SITE } from '../config/site.config.js';

const STORAGE_KEY = 'sneha-lang';
const LANGS = ['en', 'mr'];
const listeners = new Set();
let lang = SITE.settings.defaultLanguage || 'en';

/** Read a value from SITE by a dotted path, e.g. "ui.nav.0.label". */
export function resolve(path) {
  return path.split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), SITE);
}

/** Replace {key} with vars.key (unknown keys are left as they are). */
export function fill(text, vars = {}) {
  return String(text).replace(/\{(\w+)\}/g, (match, key) => (key in vars ? vars[key] : match));
}

/** Values available in every text. */
export function globalVars() {
  return {
    phone: SITE.hospital.phone.display,
    year: String(new Date().getFullYear()),
    opd: SITE.hospital.hours.opd[lang] ?? SITE.hospital.hours.opd.en,
    pcpndt: SITE.legal.pcpndt[lang] ?? SITE.legal.pcpndt.en,
  };
}

/** Translate a value: a { en, mr } pair, or a plain string. */
export function t(value, vars) {
  if (value == null) return '';
  const text = typeof value === 'string' ? value : (value[lang] ?? value.en ?? '');
  return fill(text, { ...globalVars(), ...vars });
}

export const getLang = () => lang;

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Fill every [data-i18n] / [data-i18n-attr] element inside root. */
export function translateDom(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(resolve(el.dataset.i18n));
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, path] = pair.split(':').map((s) => s.trim());
      if (attr && path) el.setAttribute(attr, t(resolve(path)));
    });
  });
}

function updateToggles() {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
  });
  // Compact (mobile) toggle shows the OTHER language
  const other = lang === 'en' ? 'mr' : 'en';
  document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
    btn.textContent = SITE.ui.language[other];
    btn.setAttribute('lang', other);
  });
}

export function setLang(next, { save = true } = {}) {
  if (!LANGS.includes(next)) return;
  lang = next;
  document.documentElement.lang = next; // also swaps the font (see input.css)
  if (save) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode or storage blocked — the choice just isn't remembered */
    }
  }
  translateDom();
  updateToggles();
  document.documentElement.classList.remove('i18n-wait'); // see scripts/prerender.js
  listeners.forEach((fn) => fn(next));
}

/** Pick the saved language (or the default) and wire up all toggle buttons. */
export function initI18n() {
  // A link like ".../?lang=mr" opens the site in Marathi; otherwise use the saved choice
  let saved = new URLSearchParams(location.search).get('lang');
  if (!LANGS.includes(saved)) {
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-lang-btn], [data-lang-switch]');
    if (!btn) return;
    setLang(btn.dataset.langBtn || (lang === 'en' ? 'mr' : 'en'));
  });
  setLang(LANGS.includes(saved) ? saved : lang, { save: false });
}
