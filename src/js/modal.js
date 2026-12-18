/**
 * Accessible modal built on the native <dialog> element.
 *  - showModal() makes the rest of the page inert (screen readers + clicks)
 *  - focus is trapped inside, Esc closes, focus returns to the opener
 *  - tap on the dark backdrop closes
 *  - on phones it is a bottom sheet that can be swiped down to close
 *
 * Markup expected:
 *   <dialog class="modal">
 *     <div class="modal-sheet" data-modal-sheet>
 *       <div class="modal-handle" data-swipe-handle></div>
 *       <button data-modal-close>…</button>
 *       <div data-modal-body>…</div>
 *     </div>
 *   </dialog>
 */
import { prefersReducedMotion } from './animations.js';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function createModal(dialog) {
  const sheet = dialog.querySelector('[data-modal-sheet]');
  const body = dialog.querySelector('[data-modal-body]');
  let opener = null;
  let closing = false;
  const closeListeners = new Set();

  function open(trigger) {
    if (dialog.open) return;
    opener = trigger || document.activeElement;
    closing = false;
    dialog.classList.remove('is-closing');
    sheet.style.transform = '';
    body.scrollTop = 0;
    dialog.showModal();
    document.documentElement.classList.add('modal-open');
    // Focus the dialog itself so screen readers announce the title first
    sheet.focus({ preventScroll: true });
  }

  function finishClose() {
    dialog.classList.remove('is-closing');
    sheet.style.transform = '';
    if (dialog.open) dialog.close();
    document.documentElement.classList.remove('modal-open');
    closeListeners.forEach((fn) => fn());
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  }

  function close({ restoreFocus = true } = {}) {
    if (!dialog.open || closing) return;
    closing = true;
    if (!restoreFocus) opener = null;
    if (prefersReducedMotion()) {
      finishClose();
      return;
    }
    if (sheet.style.transform) {
      // Already being dragged down → continue the slide from where the finger left it
      sheet.style.transform = 'translateY(110%)';
    } else {
      dialog.classList.add('is-closing');
    }
    setTimeout(finishClose, 200);
  }

  // Esc → our animated close instead of the instant native one
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });

  // Backdrop click (the dialog element itself fills the screen behind the sheet)
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
    if (e.target.closest('[data-modal-close]')) close();
  });

  // Focus trap (native modal dialogs still let Tab reach the browser's own toolbar)
  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const items = [...sheet.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  initSwipeToClose(dialog, sheet, body, close);

  return {
    open,
    close,
    body,
    get isOpen() {
      return dialog.open;
    },
    onClose: (fn) => closeListeners.add(fn),
  };
}

/** Phones only: drag the sheet down (from the handle, or when scrolled to the top) to close. */
function initSwipeToClose(dialog, sheet, body, close) {
  const phone = window.matchMedia('(max-width: 639px)');
  let startY = 0;
  let startTime = 0;
  let dy = 0;
  let dragging = false;

  sheet.addEventListener(
    'touchstart',
    (e) => {
      if (!phone.matches || e.touches.length !== 1) return;
      const onHandle = e.target.closest('[data-swipe-handle]');
      if (!onHandle && body.scrollTop > 0) return; // let the content scroll first
      dragging = true;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      dy = 0;
      sheet.style.transition = 'none';
    },
    { passive: true },
  );

  sheet.addEventListener(
    'touchmove',
    (e) => {
      if (!dragging) return;
      dy = Math.max(0, e.touches[0].clientY - startY);
      if (dy > 0) {
        sheet.style.transform = `translateY(${dy}px)`;
        if (e.cancelable) e.preventDefault(); // stop the page from bouncing
      }
    },
    { passive: false },
  );

  const end = () => {
    if (!dragging) return;
    dragging = false;
    sheet.style.transition = '';
    const speed = dy / Math.max(1, Date.now() - startTime); // px per ms
    if (dy > 110 || (dy > 40 && speed > 0.6)) {
      close();
    } else {
      sheet.style.transform = '';
    }
  };
  sheet.addEventListener('touchend', end);
  sheet.addEventListener('touchcancel', end);
}
