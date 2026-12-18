/**
 * Services section: the 14 cards and the details popup.
 * All text comes from site.config.js → services.
 */
import { SITE } from '../config/site.config.js';
import { icon } from './icons.js';
import { translateDom } from './i18n.js';
import { createModal } from './modal.js';
import { goToBooking } from './booking.js';

let modal = null;

function cardHtml(service, i) {
  return `
    <li data-reveal style="transition-delay:${(i % 3) * 70}ms">
      <button type="button" class="service-card group" data-service="${service.id}" aria-haspopup="dialog">
        <span class="service-icon">${icon(service.icon, 'h-6 w-6')}</span>
        <span class="flex min-w-0 flex-1 flex-col">
          <span class="text-base font-semibold leading-snug text-plum" data-i18n="services.${i}.title"></span>
          <span class="mt-1 text-sm leading-relaxed text-ink/75" data-i18n="services.${i}.summary"></span>
          <span class="mt-3 hidden items-center gap-1 text-sm font-semibold text-brand sm:inline-flex">
            <span data-i18n="ui.buttons.learnMore"></span>
            ${icon('arrowRight', 'h-4 w-4 transition-transform duration-200 group-hover:translate-x-1')}
          </span>
        </span>
        ${icon('arrowRight', 'mt-1 h-5 w-5 shrink-0 text-brand sm:hidden')}
      </button>
    </li>`;
}

function legalNoticeHtml() {
  // Shown in BOTH languages, whatever language is selected (legal requirement)
  return `
    <div class="legal-note" role="note">
      ${icon('shield', 'mt-0.5 h-5 w-5 shrink-0')}
      <div class="space-y-1">
        <p lang="en">${escapeHtml(SITE.legal.pcpndt.en)}</p>
        <p lang="mr" class="font-marathi">${escapeHtml(SITE.legal.pcpndt.mr)}</p>
      </div>
    </div>`;
}

function modalHtml(service, i) {
  return `
    <div class="flex items-start gap-4 pr-10">
      <span class="service-icon h-14 w-14">${icon(service.icon, 'h-7 w-7')}</span>
      <div class="min-w-0">
        <h2 id="service-modal-title" class="text-xl font-bold leading-snug text-plum sm:text-2xl" data-i18n="services.${i}.title"></h2>
        <p class="mt-1 font-medium text-brand" data-i18n="services.${i}.summary"></p>
      </div>
    </div>
    <p class="mt-5 leading-relaxed text-ink" data-i18n="services.${i}.details"></p>
    ${service.showLegalNotice ? legalNoticeHtml() : ''}
    <div class="mt-6 grid gap-3 sm:grid-cols-2">
      <button type="button" class="btn-primary" data-book-service="${service.id}">
        ${icon('calendar', 'h-5 w-5')}<span data-i18n="ui.buttons.bookService"></span>
      </button>
      <a href="${SITE.hospital.phone.tel}" class="btn border-2 border-brand text-brand hover:bg-blush">
        ${icon('phone', 'h-5 w-5')}<span data-i18n="ui.buttons.callNow"></span>
      </a>
    </div>`;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function openService(id, trigger) {
  const i = SITE.services.findIndex((s) => s.id === id);
  if (i < 0 || !modal) return;
  modal.body.innerHTML = modalHtml(SITE.services[i], i);
  translateDom(modal.body);
  modal.open(trigger);
}

/** Close the popup, scroll to the booking form and pre-select the service. */
function bookService(id) {
  modal.close({ restoreFocus: false });
  // wait for the close animation (and the page scroll lock) to finish
  setTimeout(() => goToBooking({ service: id }), 220);
}

export function initServices() {
  const grid = document.getElementById('services-grid');
  const dialog = document.getElementById('service-modal');
  if (!grid || !dialog) return;

  grid.innerHTML = SITE.services.map(cardHtml).join('');
  translateDom(grid);

  modal = createModal(dialog);

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-service]');
    if (card) openService(card.dataset.service, card);
  });
  dialog.addEventListener('click', (e) => {
    const book = e.target.closest('[data-book-service]');
    if (book) bookService(book.dataset.bookService);
  });
}
