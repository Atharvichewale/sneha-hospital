/**
 * Appointment form → pre-filled WhatsApp message.
 * NOTHING is stored or sent anywhere: the details only go into the WhatsApp
 * message, which the visitor sends (or not) from their own phone.
 */
import { SITE } from '../config/site.config.js';
import { icon } from './icons.js';
import { t, getLang, translateDom } from './i18n.js';
import { showToast } from './toast.js';

const B = SITE.booking;
let form = null;

/* ---------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------- */
const pad = (n) => String(n).padStart(2, '0');

/** Today's date as YYYY-MM-DD in the visitor's own time zone. */
export function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Accepts 98765 43210, 098765-43210, +91 9876543210 … returns 10 digits or null. */
export function normalizeIndianMobile(value) {
  let digits = String(value).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** "2026-12-25" → "Friday, 25 December 2026" / "शुक्रवार, २५ डिसेंबर, २०२६" */
export function formatDate(iso, lang = getLang()) {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  try {
    return date.toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return `${pad(d)}/${pad(m)}/${y}`;
  }
}

/** Build the WhatsApp text from the template lines in site.config.js. */
export function buildWhatsAppMessage(values, lang = getLang()) {
  const lines = B.whatsappMessage[lang] || B.whatsappMessage.en;
  return lines
    .filter((line) => {
      const keys = [...line.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
      return keys.every((k) => String(values[k] ?? '').trim() !== '');
    })
    .map((line) => line.replace(/\{(\w+)\}/g, (_, k) => String(values[k]).trim()))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function whatsAppUrl(text) {
  return `${SITE.hospital.whatsapp.link}?text=${encodeURIComponent(text)}`;
}

/** Open WhatsApp with a message (used by the form and the chatbot). */
export function openWhatsApp(text) {
  const url = whatsAppUrl(text);
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url; // pop-up blocked → open in the same tab
}

/* ---------------------------------------------------------------------------
 * Form markup (labels and options come from site.config.js)
 * ------------------------------------------------------------------------- */
function field(id, labelPath, control, { required = false, wide = false } = {}) {
  return `
    <div class="${wide ? 'sm:col-span-2' : ''}" data-field="${id}">
      <label for="bk-${id}" class="field-label">
        <span data-i18n="${labelPath}"></span>${required ? '<span class="text-brand" aria-hidden="true"> *</span>' : ''}
      </label>
      ${control}
      <p id="bk-${id}-error" class="field-error" hidden></p>
    </div>`;
}

function formHtml() {
  const doctorOptions = SITE.doctors
    .map((d, i) => `<option value="${d.id}" data-i18n="doctors.${i}.name"></option>`)
    .join('');
  const serviceOptions = SITE.services
    .map((s, i) => `<option value="${s.id}" data-i18n="services.${i}.title"></option>`)
    .join('');
  const timeOptions = B.timeSlots
    .map((s, i) => `<option value="${s.id}" data-i18n="booking.timeSlots.${i}.label"></option>`)
    .join('');
  const aria = (id) => `aria-describedby="bk-${id}-error"`;

  return `
    <div class="grid gap-x-5 gap-y-4 sm:grid-cols-2">
      ${field(
        'name',
        'booking.labels.name',
        `<input id="bk-name" name="name" type="text" class="field-input" autocomplete="name" maxlength="60" required ${aria('name')}
                data-i18n-attr="placeholder:booking.placeholders.name">`,
        { required: true, wide: true },
      )}
      ${field(
        'phone',
        'booking.labels.phone',
        `<div class="relative">
           <span class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 font-semibold text-plum/70" aria-hidden="true">+91</span>
           <input id="bk-phone" name="phone" type="tel" class="field-input pl-14" inputmode="numeric" autocomplete="tel-national" maxlength="16" required ${aria('phone')}
                  data-i18n-attr="placeholder:booking.placeholders.phone">
         </div>`,
        { required: true },
      )}
      ${field(
        'age',
        'booking.labels.age',
        `<input id="bk-age" name="age" type="number" class="field-input" inputmode="numeric" min="0" max="120" step="1" required ${aria('age')}
                data-i18n-attr="placeholder:booking.placeholders.age">`,
        { required: true },
      )}
      ${field(
        'doctor',
        'booking.labels.doctor',
        `<select id="bk-doctor" name="doctor" class="field-input field-select" ${aria('doctor')}>
           <option value="" data-i18n="booking.options.anyDoctor"></option>${doctorOptions}
         </select>`,
      )}
      ${field(
        'service',
        'booking.labels.service',
        `<select id="bk-service" name="service" class="field-input field-select" ${aria('service')}>
           <option value="" data-i18n="booking.options.chooseService"></option>${serviceOptions}
         </select>`,
      )}
      ${field(
        'date',
        'booking.labels.date',
        `<input id="bk-date" name="date" type="date" class="field-input" required ${aria('date')}>`,
        { required: true },
      )}
      ${field(
        'time',
        'booking.labels.time',
        `<select id="bk-time" name="time" class="field-input field-select" required ${aria('time')}>
           <option value="" data-i18n="booking.options.chooseTime"></option>${timeOptions}
         </select>`,
        { required: true },
      )}
      ${field(
        'message',
        'booking.labels.message',
        `<textarea id="bk-message" name="message" rows="3" class="field-input min-h-[96px] resize-y" maxlength="500" ${aria('message')}
                   data-i18n-attr="placeholder:booking.placeholders.message"></textarea>`,
        { wide: true },
      )}
    </div>

    <p class="mt-4 text-xs text-ink/70" data-i18n="booking.requiredNote"></p>
    <p class="mt-4 flex items-start gap-2 rounded-2xl bg-lavender p-3 text-sm text-plum">
      ${icon('lock', 'mt-0.5 h-4 w-4 shrink-0')}<span data-i18n="booking.privacyNote"></span>
    </p>
    <button type="submit" class="btn-whatsapp mt-5 w-full text-base sm:w-auto sm:px-8">
      ${icon('whatsapp', 'h-5 w-5')}<span data-i18n="booking.labels.submit"></span>
    </button>`;
}

/* ---------------------------------------------------------------------------
 * Validation — returns the error key from booking.errors, or null if OK
 * ------------------------------------------------------------------------- */
const validators = {
  name: (v) => (v.trim().length >= 2 ? null : 'name'),
  phone: (v) => (normalizeIndianMobile(v) ? null : 'phone'),
  age: (v) => {
    if (v.trim() === '') return 'age';
    const n = Number(v);
    return Number.isInteger(n) && n >= 0 && n <= 120 ? null : 'age';
  },
  date: (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) && v >= todayIso() ? null : 'date'),
  time: (v) => (v ? null : 'time'),
};

function setError(name, key) {
  const input = form.elements[name];
  const box = form.querySelector(`#bk-${name}-error`);
  if (!input || !box) return;
  if (key) {
    box.dataset.i18n = `booking.errors.${key}`; // re-translated if the language changes
    box.textContent = t(B.errors[key]);
    box.hidden = false;
    input.setAttribute('aria-invalid', 'true');
  } else {
    delete box.dataset.i18n;
    box.textContent = '';
    box.hidden = true;
    input.removeAttribute('aria-invalid');
  }
}

function validateField(name) {
  const check = validators[name];
  if (!check) return true;
  const key = check(form.elements[name].value);
  setError(name, key);
  return !key;
}

function validateAll() {
  const invalid = Object.keys(validators).filter((name) => !validateField(name));
  return invalid;
}

/* ---------------------------------------------------------------------------
 * Submit → WhatsApp
 * ------------------------------------------------------------------------- */
function collectValues() {
  const f = form.elements;
  const doctor = SITE.doctors.find((d) => d.id === f.doctor.value);
  const service = SITE.services.find((s) => s.id === f.service.value);
  const slot = B.timeSlots.find((s) => s.id === f.time.value);
  const phone = normalizeIndianMobile(f.phone.value);
  return {
    name: f.name.value.replace(/\s+/g, ' ').trim(),
    phone: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
    age: `${Number(f.age.value)} ${t(B.yearsSuffix)}`,
    doctor: doctor ? t(doctor.name) : t(B.options.anyDoctor),
    service: service ? t(service.title) : '',
    date: formatDate(f.date.value),
    time: slot ? t(slot.label) : '',
    message: f.message.value.trim(),
  };
}

function onSubmit(event) {
  event.preventDefault();
  const invalid = validateAll();
  if (invalid.length) {
    form.elements[invalid[0]].focus();
    return;
  }
  openWhatsApp(buildWhatsAppMessage(collectValues()));
  showToast(t(B.successToast));
}

/* ---------------------------------------------------------------------------
 * Pre-selecting a doctor or service ("Book with this doctor", "Book this service")
 * ------------------------------------------------------------------------- */
function flash(name) {
  const wrap = form.querySelector(`[data-field="${name}"]`);
  if (!wrap) return;
  wrap.classList.remove('field-flash');
  void wrap.offsetWidth;
  wrap.classList.add('field-flash');
}

function prefill({ doctor, service } = {}) {
  if (!form) return;
  if (doctor && SITE.doctors.some((d) => d.id === doctor)) {
    form.elements.doctor.value = doctor;
    flash('doctor');
  }
  if (service && SITE.services.some((s) => s.id === service)) {
    form.elements.service.value = service;
    flash('service');
  }
}

/** Scroll to the form, pre-selecting a doctor and/or service. */
export function goToBooking(detail = {}) {
  prefill(detail);
  const section = document.getElementById('book');
  if (!section) return;
  section.scrollIntoView();
  // Move focus to the heading (not a field, so the phone keyboard doesn't pop up)
  document.getElementById('book-title')?.focus({ preventScroll: true });
}

/* ---------------------------------------------------------------------------
 * Init
 * ------------------------------------------------------------------------- */
export function initBooking() {
  form = document.getElementById('booking-form');
  if (!form) return;
  form.innerHTML = formHtml();
  translateDom(form);

  const steps = document.getElementById('booking-steps');
  if (steps) {
    steps.innerHTML = B.steps
      .map(
        (_, i) => `
        <li class="flex items-center gap-3">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white" aria-hidden="true">${i + 1}</span>
          <span class="font-medium text-plum" data-i18n="booking.steps.${i}"></span>
        </li>`,
      )
      .join('');
    translateDom(steps);
  }

  const date = form.elements.date;
  const setMin = () => (date.min = todayIso());
  setMin();
  date.addEventListener('focus', setMin); // in case the page was left open past midnight

  // Validate a field when the visitor leaves it, and live once it has an error
  form.addEventListener('focusout', (e) => {
    const name = e.target.name;
    if (name && validators[name] && e.target.value !== '') validateField(name);
  });
  form.addEventListener('input', (e) => {
    const name = e.target.name;
    if (name && e.target.getAttribute('aria-invalid') === 'true') validateField(name);
  });
  form.addEventListener('change', (e) => {
    const name = e.target.name;
    if (name && e.target.getAttribute('aria-invalid') === 'true') validateField(name);
  });
  form.addEventListener('submit', onSubmit);

  // Other parts of the page can also ask for a pre-fill with this event
  document.addEventListener('sneha:book', (e) => prefill(e.detail));
}
