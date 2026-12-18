/**
 * Maternity & child care (highlights + vaccination timeline) and Why choose us
 * (features + counters). All text comes from site.config.js.
 */
import { SITE } from '../config/site.config.js';
import { icon } from './icons.js';
import { translateDom, getLang, onLangChange, t } from './i18n.js';
import { prefersReducedMotion } from './animations.js';
import { goToBooking } from './booking.js';

/* ---------------------------------------------------------------------------
 * Maternity highlights
 * ------------------------------------------------------------------------- */
function renderMaternity() {
  const list = document.getElementById('maternity-highlights');
  if (list) {
    list.innerHTML = SITE.maternity.highlights
      .map(
        (h, i) => `
        <li class="feature-card" data-reveal style="transition-delay:${i * 90}ms">
          <span class="service-icon h-14 w-14">${icon(h.icon, 'h-7 w-7')}</span>
          <h3 class="mt-4 text-lg font-semibold text-plum" data-i18n="maternity.highlights.${i}.title"></h3>
          <p class="mt-2 text-ink/80" data-i18n="maternity.highlights.${i}.text"></p>
        </li>`,
      )
      .join('');
    translateDom(list);
  }

  document.getElementById('book-vaccination')?.addEventListener('click', () => goToBooking({ service: 'vaccination' }));
}

/* ---------------------------------------------------------------------------
 * Vaccination timeline — DOCTOR TO REVIEW (see site.config.js → vaccination)
 * The line "fills up" as you scroll down through it.
 * ------------------------------------------------------------------------- */
function renderTimeline() {
  const list = document.getElementById('vaccine-timeline');
  if (!list) return;
  list.innerHTML = SITE.vaccination.schedule
    .map(
      (_, i) => `
      <li class="timeline-item" data-reveal>
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-card">
          <p class="inline-block rounded-full bg-brand px-3 py-0.5 text-sm font-bold text-white" data-i18n="vaccination.schedule.${i}.age"></p>
          <p class="mt-2 leading-relaxed text-ink" data-i18n="vaccination.schedule.${i}.vaccines"></p>
        </div>
      </li>`,
    )
    .join('');
  translateDom(list);

  const wrap = list.closest('.timeline');
  if (prefersReducedMotion()) {
    wrap.style.setProperty('--progress', '1');
    return;
  }
  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = wrap.getBoundingClientRect();
    const middle = window.innerHeight * 0.6;
    const progress = Math.min(1, Math.max(0, (middle - rect.top) / rect.height));
    wrap.style.setProperty('--progress', progress.toFixed(3));
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll(); // first update on the next frame, not during page start-up
}

/* ---------------------------------------------------------------------------
 * Why choose us — features
 * ------------------------------------------------------------------------- */
function renderFeatures() {
  const list = document.getElementById('why-features');
  if (!list) return;
  list.innerHTML = SITE.whyUs.features
    .map(
      (f, i) => `
      <li class="feature-card" data-reveal style="transition-delay:${(i % 4) * 80}ms">
        <span class="service-icon">${icon(f.icon, 'h-6 w-6')}</span>
        <h3 class="mt-4 text-lg font-semibold text-plum" data-i18n="whyUs.features.${i}.title"></h3>
        <p class="mt-1.5 text-ink/80" data-i18n="whyUs.features.${i}.text"></p>
      </li>`,
    )
    .join('');
  translateDom(list);
}

/* ---------------------------------------------------------------------------
 * Counters — PLACEHOLDER numbers in site.config.js → whyUs.counters.
 * Count up once when they scroll into view; instant for "reduce motion".
 * Marathi shows Devanagari digits (१०,०००).
 * ------------------------------------------------------------------------- */
const formatNumber = (n) => {
  try {
    return Math.round(n).toLocaleString(getLang() === 'mr' ? 'mr-IN' : 'en-IN');
  } catch {
    return String(Math.round(n));
  }
};

function renderCounters() {
  const list = document.getElementById('why-counters');
  if (!list) return;
  const counters = SITE.whyUs.counters;
  list.innerHTML = counters
    .map(
      (c, i) => `
      <li class="text-center">
        <p class="text-4xl font-bold tracking-tight sm:text-5xl">
          <span aria-hidden="true"><span data-counter="${i}">0</span>${c.suffix || ''}</span>
          <span class="sr-only" data-counter-sr="${i}"></span>
        </p>
        <p class="mt-1 font-medium text-white/90" data-i18n="whyUs.counters.${i}.label"></p>
      </li>`,
    )
    .join('');
  translateDom(list);

  let done = false;
  const nodes = [...list.querySelectorAll('[data-counter]')];
  const setFinal = () => {
    nodes.forEach((el) => (el.textContent = formatNumber(counters[el.dataset.counter].value)));
  };
  const setScreenReaderText = () => {
    list.querySelectorAll('[data-counter-sr]').forEach((el) => {
      const c = counters[el.dataset.counterSr];
      el.textContent = `${formatNumber(c.value)}${c.suffix || ''} ${t(c.label)}`;
    });
  };
  setScreenReaderText();

  // Language change: show the final numbers in the new digits
  onLangChange(() => {
    setScreenReaderText();
    if (done) setFinal();
  });

  const run = () => {
    if (done) return;
    done = true;
    if (prefersReducedMotion()) {
      setFinal();
      return;
    }
    const duration = 1600;
    let start = null;
    let finished = false;
    const step = (now) => {
      if (finished) return;
      if (start === null) start = now; // time from the first frame, not from the call
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - p, 3); // ease-out
      nodes.forEach((el) => (el.textContent = formatNumber(counters[el.dataset.counter].value * eased)));
      if (p < 1) requestAnimationFrame(step);
      else finished = true;
    };
    requestAnimationFrame(step);
    // Safety net: if animation frames are paused (background tab, slow device), show the final numbers anyway
    setTimeout(() => {
      if (!finished) {
        finished = true;
        setFinal();
      }
    }, duration + 400);
  };

  if (!('IntersectionObserver' in window)) {
    setFinal();
    done = true;
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        run();
      }
    },
    { threshold: 0.4 },
  );
  io.observe(list);
}

export function initSections() {
  renderMaternity();
  renderTimeline();
  renderFeatures();
  renderCounters();
}
