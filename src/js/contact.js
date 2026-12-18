/**
 * Contact section (lazy Google Map) and footer (quick links, social icons).
 */
import { SITE } from '../config/site.config.js';
import { icon } from './icons.js';
import { t, getLang, onLangChange, translateDom } from './i18n.js';

/* ---------------------------------------------------------------------------
 * Google Map — the iframe is added only when the map area comes near the
 * screen (or when "Show map" is tapped), so Google is not contacted on page
 * load. This keeps the page fast on mobile data.
 * ------------------------------------------------------------------------- */
function initMap() {
  const box = document.getElementById('map-box');
  if (!box) return;
  let loaded = false;

  const load = () => {
    if (loaded) return;
    loaded = true;
    const src = new URL(SITE.hospital.maps.embedUrl);
    src.searchParams.set('hl', getLang()); // map labels in the visitor's language
    const iframe = document.createElement('iframe');
    iframe.src = src.href;
    iframe.title = t(SITE.ui.sections.contact.mapTitle);
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    iframe.className = 'absolute inset-0 h-full w-full border-0';
    box.appendChild(iframe);
    iframe.addEventListener('load', () => box.querySelector('[data-map-facade]')?.remove(), { once: true });
    onLangChange(() => (iframe.title = t(SITE.ui.sections.contact.mapTitle)));
  };

  box.querySelector('[data-map-load]')?.addEventListener('click', load);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(box);
  }
}

/* ---------------------------------------------------------------------------
 * Footer
 * ------------------------------------------------------------------------- */
const SOCIAL = [
  { key: 'facebook', name: 'Facebook' },
  { key: 'instagram', name: 'Instagram' },
  { key: 'youtube', name: 'YouTube' },
];

function renderFooter() {
  const links = document.getElementById('footer-links');
  if (links) {
    links.innerHTML = SITE.ui.nav
      .map(
        (item, i) => `
        <li><a href="#${item.id}" class="footer-link">
          ${icon('chevronRight', 'h-4 w-4 shrink-0 text-blush')}<span data-i18n="ui.nav.${i}.label"></span>
        </a></li>`,
      )
      .join('');
    translateDom(links);
  }

  const social = document.getElementById('footer-social');
  if (social) {
    social.innerHTML = SOCIAL.map(({ key, name }) => {
      const url = SITE.hospital.social?.[key];
      return url
        ? `<li><a href="${encodeURI(url)}" target="_blank" rel="noopener" class="social-btn" aria-label="${name}">${icon(key, 'h-5 w-5')}</a></li>`
        : // PLACEHOLDER: no link yet → shown faded, not clickable
          `<li><span class="social-btn cursor-default opacity-50" role="img" data-social-soon="${name}">${icon(key, 'h-5 w-5')}</span></li>`;
    }).join('');
    const labelSoon = () =>
      social.querySelectorAll('[data-social-soon]').forEach((el) => {
        const label = `${el.dataset.socialSoon} — ${t(SITE.ui.footer.socialSoon)}`;
        el.setAttribute('aria-label', label);
        el.title = label;
      });
    labelSoon();
    onLangChange(labelSoon);
  }
}

export function initContact() {
  initMap();
  renderFooter();
}
