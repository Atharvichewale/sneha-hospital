/**
 * Entry point — wires up the page.
 */
import { initI18n, onLangChange, t, resolve } from './i18n.js';
import { renderShell } from './render.js';
import { initServices } from './services.js';
import { initDoctors } from './doctors.js';
import { initBooking } from './booking.js';
import { initSections } from './sections.js';
import { initCarousel } from './carousel.js';
import { initFaq } from './faq.js';
import { initContact } from './contact.js';
import { initReveal } from './animations.js';
import { initChat } from './chat-widget.js';

document.documentElement.classList.add('js');

// 1. The top of the page: header, menu and hero — straight away
renderShell();
// Keep the page <title> and description in the current language (registered before initI18n so it runs on load too)
onLangChange(() => {
  document.title = t(resolve('seo.title'));
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(resolve('seo.description')));
});
initI18n(); // language first, so every section below is built once, in the right language
initEmergencyStrip();
initHeader();
initDrawer();

// 2. The sections further down
initServices();
initDoctors();
initBooking();
initSections();
initCarousel();
initFaq();
initContact();

// 3. Things that need the whole page
initChat(); // after initI18n, so a restored chat keeps its own language
initReveal();
initActiveNav();
initBackToTop();
initFloatingButtons();


/* ---------------------------------------------------------------------------
 * Emergency strip — dismissible, comes back on the next page load
 * ------------------------------------------------------------------------- */
function initEmergencyStrip() {
  const strip = document.getElementById('emergency-strip');
  strip?.querySelector('[data-dismiss]')?.addEventListener('click', () => strip.remove());
}

/* ---------------------------------------------------------------------------
 * Sticky header — adds a shadow once the page is scrolled
 * ------------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  requestAnimationFrame(update); // reading scrollY now would force an early layout and slow start-up
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------------------------------------------------------------------------
 * Mobile drawer — focus trap, Esc to close, closes when a link is tapped
 * ------------------------------------------------------------------------- */
function initDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('menu-open');
  if (!drawer || !openBtn) return;
  const panel = drawer.querySelector('[data-drawer-panel]');
  let lastFocus = null;

  const focusables = () =>
    [...panel.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);

  const open = () => {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('overflow-hidden');
    requestAnimationFrame(() => focusables()[0]?.focus());
  };

  const close = ({ restoreFocus = true } = {}) => {
    drawer.dataset.open = 'false';
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('overflow-hidden');
    if (restoreFocus) lastFocus?.focus();
  };

  openBtn.addEventListener('click', open);
  drawer.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', () => close()));
  panel.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#"]')) close({ restoreFocus: false });
  });

  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      close();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // If the screen is resized to desktop while open, close it
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (mq) => {
    if (mq.matches && drawer.dataset.open === 'true') close({ restoreFocus: false });
  });
}

/* ---------------------------------------------------------------------------
 * Highlight the nav link of the section currently on screen
 * ------------------------------------------------------------------------- */
function initActiveNav() {
  if (!('IntersectionObserver' in window)) return;
  // Watch every section: sections without a nav link (e.g. FAQ) clear the highlight
  const sections = [...document.querySelectorAll('main section[id]')];
  const setActive = (id) => {
    document.querySelectorAll('[data-nav]').forEach((a) => {
      if (a.dataset.nav === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    // A section is "active" when it crosses a line ~35% down the screen
    { rootMargin: '-35% 0px -60% 0px' },
  );
  sections.forEach((s) => observer.observe(s));
}

/* ---------------------------------------------------------------------------
 * Back-to-top button
 * ------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  const update = () => btn.classList.toggle('is-visible', window.scrollY > 600);
  requestAnimationFrame(update); // not during start-up (reading scrollY forces a layout)
  window.addEventListener('scroll', update, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
    document.getElementById('main')?.focus({ preventScroll: true });
  });
}

/* ---------------------------------------------------------------------------
 * Floating buttons (Call/WhatsApp on the right, chat launcher on the left) —
 * never cover other buttons or form fields:
 *  - on phones, hidden while the hero's own Call/WhatsApp buttons are visible
 *  - below desktop width, hidden while a [data-hide-fabs] area (the form) is visible
 *    ([data-hide-fabs="phone"] — e.g. the carousel controls — only on phones)
 *  - on all screens, hidden while a form field is focused (keyboard open)
 * ------------------------------------------------------------------------- */
function initFloatingButtons() {
  const stack = document.getElementById('fab-stack');
  const heroCta = document.getElementById('hero-cta');
  if (!stack) return;
  const floating = [stack, document.getElementById('chat-launcher')].filter(Boolean);

  const phone = window.matchMedia('(max-width: 639px)');
  const belowDesktop = window.matchMedia('(max-width: 1023px)');
  let ctaVisible = false;
  let pulsed = false;
  // Areas the buttons must never cover (e.g. the booking form): <… data-hide-fabs>
  const hideZones = new Set();

  const restartPulse = () => {
    stack.querySelectorAll('.fab-pulse').forEach((el) => {
      el.classList.remove('fab-pulse');
      void el.offsetWidth; // restart the CSS animation
      el.classList.add('fab-pulse');
    });
  };

  const update = () => {
    // data-hide-fabs="phone" → only on phones; data-hide-fabs (no value) → below desktop width
    const zoneHides = [...hideZones].some((el) =>
      el.dataset.hideFabs === 'phone' ? phone.matches : belowDesktop.matches,
    );
    const hide = (phone.matches && ctaVisible) || zoneHides;
    floating.forEach((el) => el.classList.toggle('is-hidden-hero', hide));
    if (!hide && !pulsed) {
      pulsed = true;
      if (phone.matches) restartPulse(); // play the "hello" pulse when they first appear
    }
  };

  if (heroCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      ctaVisible = entry.isIntersecting;
      update();
    }).observe(heroCta);
  }
  if ('IntersectionObserver' in window) {
    const zoneObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) hideZones.add(entry.target);
        else hideZones.delete(entry.target);
      });
      update();
    });
    document.querySelectorAll('[data-hide-fabs]').forEach((el) => zoneObserver.observe(el));
  }
  phone.addEventListener('change', update);
  belowDesktop.addEventListener('change', update);
  update();

  const isField = (el) => el?.matches?.('input, textarea, select, [contenteditable="true"]');
  document.addEventListener('focusin', (e) => {
    if (isField(e.target)) floating.forEach((el) => el.classList.add('is-hidden-input'));
  });
  document.addEventListener('focusout', (e) => {
    if (isField(e.target)) floating.forEach((el) => el.classList.remove('is-hidden-input'));
  });
}
