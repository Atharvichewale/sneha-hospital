/**
 * FAQ accordion — one answer open at a time.
 * Keyboard: Enter/Space opens/closes; ↑ ↓ move between questions; Home/End jump.
 */
import { SITE } from '../config/site.config.js';
import { icon } from './icons.js';
import { translateDom } from './i18n.js';

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function itemHtml(item, i) {
  const legal = item.showLegalNotice
    ? `<div class="legal-note" role="note">
         ${icon('shield', 'mt-0.5 h-5 w-5 shrink-0')}
         <div class="space-y-1">
           <p lang="en">${escapeHtml(SITE.legal.pcpndt.en)}</p>
           <p lang="mr" class="font-marathi">${escapeHtml(SITE.legal.pcpndt.mr)}</p>
         </div>
       </div>`
    : '';
  return `
    <div class="faq-item" data-reveal>
      <h3>
        <button type="button" class="faq-question" id="faq-q-${i}" aria-expanded="false" aria-controls="faq-a-${i}">
          <span class="flex-1" data-i18n="faq.${i}.q"></span>
          <span class="faq-icon" aria-hidden="true">${icon('plus', 'h-5 w-5')}</span>
        </button>
      </h3>
      <div class="faq-panel" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}" data-open="false">
        <div class="overflow-hidden">
          <div class="px-5 pb-5 text-ink/85 sm:px-6">
            <p class="leading-relaxed" data-i18n="faq.${i}.a"></p>
            ${legal}
          </div>
        </div>
      </div>
    </div>`;
}

export function initFaq() {
  const list = document.getElementById('faq-list');
  if (!list) return;
  list.innerHTML = SITE.faq.map(itemHtml).join('');
  translateDom(list);

  const buttons = [...list.querySelectorAll('.faq-question')];

  const setOpen = (btn, open) => {
    btn.setAttribute('aria-expanded', String(open));
    document.getElementById(btn.getAttribute('aria-controls')).dataset.open = String(open);
  };

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-question');
    if (!btn) return;
    const willOpen = btn.getAttribute('aria-expanded') !== 'true';
    buttons.forEach((b) => setOpen(b, false)); // one open at a time
    if (willOpen) setOpen(btn, true);
  });

  list.addEventListener('keydown', (e) => {
    const i = buttons.indexOf(document.activeElement);
    if (i < 0) return;
    const go = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: buttons.length - 1 }[e.key];
    if (go === undefined) return;
    e.preventDefault();
    buttons[(go + buttons.length) % buttons.length].focus();
  });
}
