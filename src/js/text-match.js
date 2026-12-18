/**
 * Keyword matching used by the emergency check and the rule-based chatbot.
 *
 * Rules (also explained next to the word lists in site.config.js):
 *  - English and Marathi typed in English letters: whole words only.
 *    A word ending in * matches any word that starts with it ('vaccin*').
 *  - Marathi (Devanagari): matches the START of a word, because Marathi adds
 *    endings ('लसीकरण' also matches 'लसीकरणाबद्दल').
 *  - Devanagari digits (०-९) are read as 0-9; curly apostrophes as straight ones.
 */
const DEV = '\\u0900-\\u097F'; // Devanagari block (letters, vowel signs, digits)
const DEV_DIGITS = '०१२३४५६७८९';

export function normalize(text) {
  return String(text ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u2018\u2019\u02BC`]/g, "'")
    .replace(/[०-९]/g, (d) => String(DEV_DIGITS.indexOf(d)))
    .replace(/[\u200B-\u200D\uFEFF]/g, '') // invisible joiners
    .replace(/\s+/g, ' ')
    .trim();
}

export const hasDevanagari = (s) => /[\u0900-\u097F]/.test(s);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const cache = new Map();
function toRegex(keyword) {
  let re = cache.get(keyword);
  if (re) return re;
  const k = normalize(keyword);
  const wildcard = k.endsWith('*');
  const body = escapeRe(wildcard ? k.slice(0, -1) : k).replace(/ /g, '\\s+');
  if (hasDevanagari(k)) {
    // start of a word; any ending allowed
    re = new RegExp(`(?:^|[^${DEV}])${body}`, 'u');
  } else {
    // whole word (or word start, with *)
    re = new RegExp(`(?:^|[^a-z0-9${DEV}])${body}${wildcard ? '' : '(?![a-z0-9])'}`, 'u');
  }
  cache.set(keyword, re);
  return re;
}

/** Remove words that must not count (e.g. 'विषय' "subject" starts like 'विष' "poison"). */
function stripIgnored(text, ignore = []) {
  let out = text;
  for (const word of ignore) {
    const w = escapeRe(normalize(word));
    const re = hasDevanagari(word)
      ? new RegExp(`(^|[^${DEV}])${w}[${DEV}]*`, 'gu')
      : new RegExp(`(^|[^a-z0-9])${w}[a-z0-9]*`, 'gu');
    out = out.replace(re, '$1 ');
  }
  return out;
}

/** Every keyword from the list found in the text. */
export function findAll(text, list = [], ignore = []) {
  const t = stripIgnored(normalize(text), ignore);
  return list.filter((k) => toRegex(k).test(t));
}

/** The first keyword from the list found in the text, or null. */
export function matchAny(text, list = [], ignore = []) {
  const t = stripIgnored(normalize(text), ignore);
  return list.find((k) => toRegex(k).test(t)) ?? null;
}
