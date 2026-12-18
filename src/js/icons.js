/**
 * Simple line icons (24×24, stroke = currentColor), drawn in one matching style.
 * Use:  <span data-icon="phone" class="h-5 w-5"></span>   → replaced by the SVG
 *  or:  icon('phone', 'h-5 w-5')                           → SVG string
 */
const PATHS = {
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  whatsapp:
    '<path d="M3.5 20.5l1.3-4.2A8.6 8.6 0 1 1 8 19.4z"/><path d="M9.1 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c-.1.1-.1.3 0 .5a6 6 0 0 0 2.6 2.4c.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .6-.3 1.3-.9 1.6-.6.3-1.4.4-2.6-.1a9.3 9.3 0 0 1-4.6-4.1c-.6-1-.6-2.1-.1-3.5z" fill="currentColor" stroke="none"/>',
  calendar:
    '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/><path d="M8.5 14.5l2.2 2.2 4.8-4.7"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  send: '<path d="M21 3 10.5 13.5"/><path d="M21 3l-6.5 18-4-7.5L3 9.5z"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3.5V8h4.5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20.5V16h-4.5"/>',
  alert: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  heartPulse:
    '<path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z"/><path d="M3.5 12h4l1.5-2.5 2 5 1.5-2.5h8"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M12 8v5M12 16h.01"/>',
  heart: '<path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z"/>',
  mapPin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  facebook: '<path d="M14.5 8H17V4.5h-2.5A4 4 0 0 0 10.5 8.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a1 1 0 0 1 1-1z"/>',
  instagram:
    '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/>',
  youtube:
    '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor"/>',
  chevronLeft:'<path d="M15 18l-6-6 6-6"/>',
  chevronRight: '<path d="M9 18l6-6-6-6"/>',
  chevronDown: '<path d="M6 9l6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>',
  quote:
    '<path fill="currentColor" stroke="none" d="M9.6 5.5C6.4 6.6 4.5 9.2 4.5 12.6V18.5h5.8v-5.8H7.4c.1-2.1 1.2-3.6 3.1-4.4zM19.1 5.5c-3.2 1.1-5.1 3.7-5.1 7.1V18.5h5.8v-5.8h-2.9c.1-2.1 1.2-3.6 3.1-4.4z"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 10"/>',
  badge:
    '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14.5 10h3M14.5 13.5h3"/>',
  graduation: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2V11M21.5 9v5"/>',

  /* ---- Service icons (names used in site.config.js → services[].icon) ---- */
  // Doppler / sonography: monitor with a heartbeat trace
  doppler:
    '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M6 10.5h2.5l1.5-3 2 6 1.5-3H18"/><path d="M8 20h8M12 16v4"/>',
  // Pregnancy care: expecting mother
  pregnancy:
    '<circle cx="11" cy="4" r="2"/><path d="M10 7.5c-1.2.8-1.8 2.3-1.8 4V21"/><path d="M10.5 7.5c1.6.3 2.4 1.6 2.4 3 2.6.5 4.1 2.4 3.8 4.6-.3 2-2.2 2.9-4.2 2.9H12V21"/>',
  // Maternity home: house with a heart
  maternity:
    '<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M12 17s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8z"/>',
  // Counselling: speech bubble
  counselling:
    '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
  // Women's health: female symbol
  'womens-health': '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>',
  // Copper-T: T-shaped device
  'copper-t':
    '<path d="M5 5.5c2.5 2 11.5 2 14 0"/><path d="M12 7v11.5"/><path d="M10.5 10.5h3M10.5 13.5h3"/><circle cx="12" cy="20" r="1.3"/>',
  // Infertility: couple
  couple:
    '<circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/><path d="M3.5 20v-2.5a4.5 4.5 0 0 1 9 0V20"/><path d="M11.5 20v-2.5a4.5 4.5 0 0 1 9 0V20"/>',
  // Breast care: awareness ribbon
  'breast-care':
    '<path d="M12 13.5 7.5 21M12 13.5l4.5 7.5"/><path d="M12 13.5c-2-2.5-3.5-4.5-3.5-7a3.5 3.5 0 0 1 7 0c0 2.5-1.5 4.5-3.5 7z"/>',
  // Nebulizer / asthma: lungs
  nebulizer:
    '<path d="M12 4v7"/><path d="M12 10c-1.5-1-3-1-4 0-2 2-3 6-3 9 0 1 1 1.5 2 1.2l4-1.5c.6-.2 1-.8 1-1.4z"/><path d="M12 10c1.5-1 3-1 4 0 2 2 3 6 3 9 0 1-1 1.5-2 1.2l-4-1.5c-.6-.2-1-.8-1-1.4z"/>',
  // Cautery: probe with a spark
  cautery:
    '<path d="M4 20l8.5-8.5"/><path d="M12.5 11.5l2-2 2 2-2 2z"/><path d="M18.5 3v2.5M21 6h-2.5M20.5 3.5l-1.5 1.5"/>',
  // Vaccination: syringe
  vaccine:
    '<path d="M18 2l4 4M17 7l3-3"/><path d="M19 9l-9.5 9.5-4-4L15 5z"/><path d="M9.5 14.5 8 13M12 12l-1.5-1.5"/><path d="M5.5 18.5 2 22"/>',
  // Piles diagnosis & treatment: clipboard with check
  piles:
    '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4"/><path d="M9 12.5l2 2 4-4"/>',
  // Paediatric care: baby face
  child:
    '<circle cx="12" cy="12.5" r="8"/><path d="M9.5 11h.01M14.5 11h.01"/><path d="M9.5 15a3.5 3.5 0 0 0 5 0"/><path d="M12 4.5c1 1.2.6 2.5-.6 2.8"/>',
  // General medicine: stethoscope
  stethoscope:
    '<path d="M5 3H4v5a5 5 0 0 0 10 0V3h-1"/><path d="M9 13v1.5a5.5 5.5 0 0 0 11 0V12"/><circle cx="20" cy="10" r="2"/>',
};

export function icon(name, cls = 'h-5 w-5') {
  const body = PATHS[name];
  if (!body) return '';
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

/** Replace every <span data-icon="..."> inside root with its SVG. */
export function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    el.outerHTML = icon(el.dataset.icon, el.getAttribute('class') || 'h-5 w-5');
  });
}

export const ICON_NAMES = Object.keys(PATHS);
