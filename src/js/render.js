/**
 * Builds the parts of the page that come from lists in site.config.js
 * (navigation, links). Text itself is filled in by i18n.js.
 */
import { SITE } from '../config/site.config.js';
import { hydrateIcons } from './icons.js';

/** Contact links: <a data-link="call|whatsapp|maps"> */
function renderLinks() {
  const links = {
    call: SITE.hospital.phone.tel,
    whatsapp: SITE.hospital.whatsapp.link,
    maps: SITE.hospital.maps.link,
  };
  document.querySelectorAll('[data-link]').forEach((a) => {
    const href = links[a.dataset.link];
    if (!href) return;
    a.href = href;
    if (a.dataset.link !== 'call') {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
  document.querySelectorAll('[data-phone-display]').forEach((el) => {
    el.textContent = SITE.hospital.phone.display;
  });
}

/** The menu items (also used by scripts/prerender.js to write them into index.html). */
export function navItemsHtml(site, isDrawer) {
  return site.ui.nav
    .map(
      (item, i) => `
        <li>
          <a href="#${item.id}" data-nav="${item.id}" data-i18n="ui.nav.${i}.label"
             class="${isDrawer ? 'nav-link-drawer' : 'nav-link'}"></a>
        </li>`,
    )
    .join('');
}

/** Navigation lists: <ul data-nav-list="desktop|drawer"> (already filled in by the build) */
function renderNav() {
  document.querySelectorAll('[data-nav-list]').forEach((ul) => {
    if (!ul.children.length) ul.innerHTML = navItemsHtml(SITE, ul.dataset.navList === 'drawer');
  });
}

function renderGaneshLine() {
  const el = document.getElementById('ganesh-line');
  if (!el) return;
  if (SITE.settings.showGaneshLine) {
    el.textContent = SITE.hospital.ganeshLine;
    el.hidden = false;
  }
}

export function renderShell() {
  renderGaneshLine();
  renderNav();
  renderLinks();
  hydrateIcons();
}
