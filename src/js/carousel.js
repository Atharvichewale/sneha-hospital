/**
 * Testimonials carousel.
 *  - swipe: native horizontal scrolling with scroll-snap (smooth on every phone)
 *  - arrows, dots, keyboard (← → when the carousel has focus)
 *  - auto-play every 6 s; pauses on hover, on focus, while touching, when off-screen
 *    or when the tab is hidden; a pause/play button for everyone; off for "reduce motion"
 *
 * SAMPLE — the testimonials in site.config.js are placeholders. Replace them with
 * real patient feedback (with permission). While a testimonial has sample: true,
 * a small "Sample" label is shown on its card.
 */
import { SITE } from '../config/site.config.js';
import { icon } from './icons.js';
import { translateDom, onLangChange, t } from './i18n.js';
import { prefersReducedMotion } from './animations.js';

const INTERVAL = 6000;

function slideHtml(item, i, total) {
  return `
    <!-- ${item.sample ? 'SAMPLE — replace with real patient feedback (with permission)' : 'Real feedback'} -->
    <div class="carousel-slide" role="group" aria-roledescription="slide" data-slide="${i}" data-total="${total}">
      <figure class="testimonial-card">
        ${icon('quote', 'h-10 w-10 text-brand/25')}
        <blockquote class="mt-3 text-lg leading-relaxed text-ink sm:text-xl">
          <p data-i18n="testimonials.${i}.text"></p>
        </blockquote>
        <figcaption class="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span class="font-semibold text-plum" data-i18n="testimonials.${i}.name"></span>
          ${item.sample ? '<span class="rounded-full bg-lavender px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-plum" data-i18n="ui.sections.testimonials.sampleLabel"></span>' : ''}
        </figcaption>
      </figure>
    </div>`;
}

export function initCarousel() {
  const root = document.getElementById('testimonials-carousel');
  if (!root) return;
  const items = SITE.testimonials;
  if (!items.length) {
    root.closest('section')?.remove();
    return;
  }

  const track = root.querySelector('[data-track]');
  const dotsBox = root.querySelector('[data-dots]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const playBtn = root.querySelector('[data-play]');

  track.innerHTML = items.map((item, i) => slideHtml(item, i, items.length)).join('');
  dotsBox.innerHTML = items
    .map((_, i) => `<button type="button" class="carousel-dot" data-dot="${i}"><span></span></button>`)
    .join('');
  translateDom(root);

  const slides = [...track.querySelectorAll('[data-slide]')];
  const dots = [...dotsBox.querySelectorAll('[data-dot]')];
  let current = 0;
  let userPaused = prefersReducedMotion(); // the pause button
  let hoverPaused = false;
  let focusPaused = false;
  let touchPaused = false;
  let visible = false;
  let timer = null;

  /* ---- labels (re-done when the language changes) ---- */
  const label = (n) => t(SITE.ui.sections.testimonials.slideLabel, { n: n + 1, total: items.length });
  function updateLabels() {
    slides.forEach((s, i) => s.setAttribute('aria-label', label(i)));
    dots.forEach((d, i) => d.setAttribute('aria-label', label(i)));
    prevBtn.setAttribute('aria-label', t(SITE.ui.buttons.previous));
    nextBtn.setAttribute('aria-label', t(SITE.ui.buttons.next));
    const playing = !userPaused;
    playBtn.setAttribute('aria-label', t(playing ? SITE.ui.sections.testimonials.pause : SITE.ui.sections.testimonials.play));
    playBtn.innerHTML = icon(playing ? 'pause' : 'play', 'h-5 w-5');
  }

  function markCurrent(i) {
    current = i;
    dots.forEach((d, n) => d.setAttribute('aria-current', n === i ? 'true' : 'false'));
    slides.forEach((s, n) => s.setAttribute('aria-hidden', n === i ? 'false' : 'true'));
  }

  function goTo(i, { user = false } = {}) {
    const n = (i + items.length) % items.length;
    // Announce slide changes only when the visitor asked for them
    track.setAttribute('aria-live', user ? 'polite' : 'off');
    // the track is position:relative, so offsetLeft is measured from its start
    track.scrollTo({ left: slides[n].offsetLeft, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    markCurrent(n);
    if (user) restart();
  }

  /* ---- auto-play ---- */
  const shouldPlay = () => !userPaused && !hoverPaused && !focusPaused && !touchPaused && visible && !document.hidden;
  function restart() {
    clearInterval(timer);
    timer = shouldPlay() ? setInterval(() => goTo(current + 1), INTERVAL) : null;
  }

  /* ---- keep "current" in sync when the visitor swipes ---- */
  let scrollTimer = null;
  track.addEventListener(
    'scroll',
    () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== current && slides[i]) markCurrent(i);
      }, 80);
    },
    { passive: true },
  );

  prevBtn.addEventListener('click', () => goTo(current - 1, { user: true }));
  nextBtn.addEventListener('click', () => goTo(current + 1, { user: true }));
  dotsBox.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dot]');
    if (dot) goTo(Number(dot.dataset.dot), { user: true });
  });
  playBtn.addEventListener('click', () => {
    userPaused = !userPaused;
    updateLabels();
    restart();
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(current - 1, { user: true });
    else if (e.key === 'ArrowRight') goTo(current + 1, { user: true });
    else return;
    e.preventDefault();
  });

  root.addEventListener('mouseenter', () => ((hoverPaused = true), restart()));
  root.addEventListener('mouseleave', () => ((hoverPaused = false), restart()));
  root.addEventListener('focusin', () => ((focusPaused = true), restart()));
  root.addEventListener('focusout', (e) => {
    if (!root.contains(e.relatedTarget)) {
      focusPaused = false;
      restart();
    }
  });
  track.addEventListener('touchstart', () => ((touchPaused = true), restart()), { passive: true });
  track.addEventListener('touchend', () => setTimeout(() => ((touchPaused = false), restart()), 4000), { passive: true });
  document.addEventListener('visibilitychange', restart);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    }, { threshold: 0.4 }).observe(root);
  }

  updateLabels();
  markCurrent(0);
  onLangChange(updateLabels);
}
