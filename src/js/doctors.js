/**
 * Doctor cards — styled like the doctor blocks on the letterhead
 * (name, degree, speciality, registration number).
 */
import { SITE } from '../config/site.config.js';
import { icon } from './icons.js';
import { t, onLangChange, translateDom } from './i18n.js';
import { goToBooking } from './booking.js';

function cardHtml(doc, i) {
  return `
    <li data-reveal style="transition-delay:${i * 90}ms">
      <article class="doctor-card">
        <div class="doctor-card-band" aria-hidden="true"></div>
        <div class="flex flex-col items-center gap-5 px-6 pb-6 text-center lg:flex-row lg:items-start lg:text-left">
          <!-- PLACEHOLDER: doctor photo (see site.config.js → doctors[].photo) -->
          <img src="${doc.photo}" width="112" height="112" loading="lazy" decoding="async"
               class="doctor-photo" data-doctor-photo="${i}" alt="">
          <div class="min-w-0 flex-1 lg:pt-12">
            <h3 class="text-xl font-bold leading-snug text-brand sm:text-2xl" data-i18n="doctors.${i}.name"></h3>
            <p class="mt-1 flex items-center justify-center gap-1.5 font-semibold text-plum lg:justify-start">
              ${icon('graduation', 'h-5 w-5 shrink-0 text-brand/70')}<span data-i18n="doctors.${i}.degree"></span>
            </p>
            <p class="mt-3 inline-block rounded-full bg-blush px-3 py-1 text-sm font-semibold text-brand-dark" data-i18n="doctors.${i}.speciality"></p>
            <p class="mt-3 flex items-center justify-center gap-1.5 text-sm text-ink/75 lg:justify-start">
              ${icon('badge', 'h-4 w-4 shrink-0')}
              <span data-i18n="ui.sections.doctors.regNoLabel"></span>
              <span class="font-semibold text-plum">${doc.regNo}</span>
            </p>
          </div>
        </div>
        <div class="mt-auto border-t border-lavender px-6 py-4">
          <button type="button" class="btn-primary w-full" data-book-doctor="${doc.id}">
            ${icon('calendar', 'h-5 w-5')}<span data-i18n="ui.buttons.bookDoctor"></span>
          </button>
        </div>
      </article>
    </li>`;
}

function updatePhotoAlts() {
  document.querySelectorAll('[data-doctor-photo]').forEach((img) => {
    const doc = SITE.doctors[Number(img.dataset.doctorPhoto)];
    img.alt = t(SITE.ui.sections.doctors.photoAlt, { name: t(doc.name) });
  });
}

export function initDoctors() {
  const list = document.getElementById('doctors-list');
  if (!list) return;
  list.innerHTML = SITE.doctors.map(cardHtml).join('');
  translateDom(list);
  updatePhotoAlts();
  onLangChange(updatePhotoAlts);

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book-doctor]');
    if (btn) goToBooking({ doctor: btn.dataset.bookDoctor });
  });
}
