/**
 * Small notification ("toast") shown at the top of the screen, below the header,
 * so it never sits on top of the floating buttons or the chat launcher.
 * Announced politely to screen readers.
 */
import { icon } from './icons.js';
import { t } from './i18n.js';
import { SITE } from '../config/site.config.js';

let region = null;

function getRegion() {
  if (region) return region;
  region = document.createElement('div');
  region.className = 'toast-region';
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  document.body.appendChild(region);
  return region;
}

export function showToast(message, { type = 'success', duration = 7000 } = {}) {
  const box = getRegion();
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    ${icon(type === 'success' ? 'checkCircle' : 'shield', 'h-6 w-6 shrink-0')}
    <p class="flex-1 text-sm font-medium leading-snug sm:text-base"></p>
    <button type="button" class="icon-btn -my-2 -mr-2 h-10 w-10 hover:bg-black/5">${icon('close', 'h-5 w-5')}</button>`;
  toast.querySelector('p').textContent = message;
  const closeBtn = toast.querySelector('button');
  closeBtn.setAttribute('aria-label', t(SITE.ui.toastClose));

  const remove = () => {
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 250);
  };
  closeBtn.addEventListener('click', remove);
  box.replaceChildren(toast); // one toast at a time
  if (duration) setTimeout(remove, duration);
  return remove;
}
