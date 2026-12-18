/**
 * Sneha Assistant — the chat window.
 *
 * Every message goes through these steps, in this order:
 *   1. Emergency check (js/emergency.js) — on a match the red alert card with
 *      a big Call button appears at once, before anything else. No AI call.
 *   2. Answered here in the browser by the rule-based bot
 *      (chatbot/fallback-rules.js), instantly and always the same way:
 *      quick-reply buttons, the booking steps, "I want to book", and
 *      questions about medicines or the baby's sex.
 *   3. Everything else typed goes to the AI (/api/chat). If it fails, is
 *      busy or takes longer than 8 seconds, the rule-based bot answers instead
 *      and the visitor sees a normal reply.
 *
 * The conversation is kept only for this browser tab (sessionStorage) and is
 * gone when the tab is closed. Only the last few messages are sent to
 * /api/chat; booking details (name, mobile number) are never sent to the AI.
 */
import { SITE } from '../config/site.config.js';
import { icon } from './icons.js';
import { t, getLang, onLangChange } from './i18n.js';
import { isEmergency } from './emergency.js';
import { matchAny, findAll, normalize } from './text-match.js';
import { todayIso, normalizeIndianMobile, formatDate, buildWhatsAppMessage, whatsAppUrl } from './booking.js';
import { createFallbackBot, LOCAL_INTENTS as LOCAL_INTENT_LIST } from '../chatbot/fallback-rules.js';

const C = SITE.chatbot;
const PHONE_TEXT = SITE.hospital.phone.display;
const PHONE_NOWRAP = PHONE_TEXT.replace(/ /g, '\u00a0');
const STORE_KEY = 'sneha-chat';
const MAX_STORED = 60;

const bot = createFallbackBot({
  site: SITE,
  match: { matchAny, findAll, normalize },
  booking: { todayIso, normalizeIndianMobile, formatDate, buildWhatsAppMessage, whatsAppUrl },
});

const phone = window.matchMedia('(max-width: 639px)');
const finePointer = window.matchMedia('(pointer: fine)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let panel, launcher, log, chipsBox, form, input, sendBtn;
let busy = false;
let generation = 0; // goes up on "Clear chat", so a late reply is dropped

/* Conversation:
 *   messages: { role: 'bot'|'user'|'system', text, actions?, card?, lang, time,
 *               private? (booking details — never sent to the AI) }
 *   state:    the booking flow position (from fallback-rules.js)
 *   lang:     the language the visitor is writing in
 *   chips:    quick replies to show (undefined = the main ones)
 *   touched:  false until the visitor sends something */
let chat = null;

const pick = (value, lang) => (typeof value === 'string' ? value : (value?.[lang] ?? value?.en ?? ''));
const tl = (value, lang, vars) => {
  // translate in a given language (t() always uses the site language)
  const text = pick(value, lang);
  return t({ en: text, mr: text }, vars);
};

/* ---------------------------------------------------------------------------
 * Storage (this tab only)
 * ------------------------------------------------------------------------- */
function save() {
  try {
    chat.messages = chat.messages.slice(-MAX_STORED);
    sessionStorage.setItem(STORE_KEY, JSON.stringify(chat));
  } catch {
    /* storage blocked — the chat simply isn't kept */
  }
}

function load() {
  try {
    const data = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null');
    if (data && Array.isArray(data.messages) && data.messages.length) return data;
  } catch {
    /* ignore */
  }
  return null;
}

function freshChat(lang = getLang()) {
  return {
    messages: [{ role: 'bot', text: tl(C.greeting, lang), lang, time: Date.now() }],
    state: {},
    lang,
    chips: undefined,
    touched: false,
  };
}

/* ---------------------------------------------------------------------------
 * Rendering
 * ------------------------------------------------------------------------- */
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};

function timeText(ms) {
  try {
    return new Date(ms).toLocaleTimeString(getLang() === 'mr' ? 'mr-IN' : 'en-IN', {
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function avatar() {
  const img = el('img', 'chat-avatar');
  img.src = 'assets/img/logo-placeholder.svg';
  img.alt = '';
  img.width = 32;
  img.height = 32;
  return img;
}

function actionEl(action) {
  const H = SITE.hospital;
  let node;
  switch (action.type) {
    case 'call':
      node = el('a', 'chat-action chat-action-call', action.label);
      node.href = H.phone.tel;
      break;
    case 'whatsapp':
      node = el('a', 'chat-action chat-action-wa', action.label);
      node.href = H.whatsapp.link;
      node.target = '_blank';
      node.rel = 'noopener';
      break;
    case 'directions':
      node = el('a', 'chat-action chat-action-light', action.label);
      node.href = H.maps.link;
      node.target = '_blank';
      node.rel = 'noopener';
      break;
    case 'booking':
      node = el('a', 'chat-action chat-action-wa', action.label);
      node.href = action.href;
      node.target = '_blank';
      node.rel = 'noopener';
      node.addEventListener('click', () => setTimeout(() => reply({ chip: 'flow:sent', silent: true }), 400));
      break;
    case 'section':
      node = el('button', 'chat-action chat-action-light', action.label);
      node.type = 'button';
      node.addEventListener('click', () => {
        if (phone.matches) close({ restoreFocus: false });
        document.getElementById(action.target)?.scrollIntoView({ block: 'center' });
      });
      break;
    case 'chip':
      node = el('button', 'chat-action chat-action-light', action.label);
      node.type = 'button';
      node.addEventListener('click', () => reply({ chip: action.chip }));
      break;
    default:
      return null;
  }
  return node;
}

function emergencyCard(lang) {
  const A = C.emergencyAlert;
  const card = el('div', 'chat-emergency');
  card.setAttribute('role', 'alert');
  card.lang = lang;
  const title = el('p', 'flex items-center gap-2 text-lg font-bold');
  title.innerHTML = icon('alert', 'h-6 w-6 shrink-0');
  title.append(el('span', '', tl(A.title, lang)));
  const call = el('a', 'chat-emergency-call');
  call.href = SITE.hospital.phone.tel;
  call.innerHTML = icon('phone', 'h-6 w-6 shrink-0');
  const label = el('span', 'flex flex-col items-start leading-tight');
  label.append(el('span', '', tl(A.button, lang)), el('span', 'text-sm font-semibold', SITE.hospital.phone.display));
  call.append(label);
  card.append(title, el('p', 'mt-2 leading-relaxed', tl(A.text, lang)), call);
  return card;
}

function messageEl(m) {
  if (m.role === 'system') return el('p', 'chat-system', m.text);

  const row = el('div', `chat-row ${m.role === 'user' ? 'chat-row-user' : ''}`);
  const box = el('div', 'chat-msg');
  if (m.lang) box.lang = m.lang;
  // Screen readers hear who said it
  const who = el('span', 'sr-only', `${m.role === 'user' ? t(C.you) : t(C.name)}: `);

  if (m.card === 'emergency') {
    box.classList.add('max-w-full', 'flex-1');
    box.append(who, emergencyCard(m.lang));
  } else {
    const bubble = el('div', `chat-bubble ${m.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}`);
    // keep the phone number on one line
    bubble.append(who, document.createTextNode((m.text || '').split(PHONE_TEXT).join(PHONE_NOWRAP)));
    box.append(bubble);
    if (m.actions?.length) {
      const actions = el('div', 'chat-actions');
      m.actions.map(actionEl).filter(Boolean).forEach((a) => actions.append(a));
      box.append(actions);
    }
  }
  const time = el('time', 'chat-time', timeText(m.time));
  time.dateTime = new Date(m.time).toISOString();
  box.append(time);

  if (m.role === 'bot') row.append(avatar());
  row.append(box);
  return row;
}

function renderChips() {
  chipsBox.textContent = '';
  const ids = chat.chips ?? C.quickReplies.map((q) => q.id);
  ids.forEach((id) => {
    const b = el('button', 'chat-chip', bot.chipLabel(id, chat.lang));
    b.type = 'button';
    b.lang = chat.lang;
    b.addEventListener('click', () => reply({ chip: id }));
    chipsBox.append(b);
  });
  // On the next frame: scrolling or measuring now would force an early layout and slow start-up
  requestAnimationFrame(() => {
    chipsBox.scrollLeft = 0;
    updateChipsFade();
  });
}

/** Remove the right-edge fade once the quick replies are scrolled to the end (or all fit). */
function updateChipsFade() {
  const atEnd = chipsBox.scrollLeft + chipsBox.clientWidth >= chipsBox.scrollWidth - 4;
  chipsBox.classList.toggle('at-end', atEnd);
}

function scrollToEnd() {
  log.scrollTo({ top: log.scrollHeight, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
}

function renderAll() {
  log.textContent = '';
  chat.messages.forEach((m) => log.append(messageEl(m)));
  renderChips();
  requestAnimationFrame(() => (log.scrollTop = log.scrollHeight));
}

function push(message) {
  const m = { ...message, time: Date.now() };
  chat.messages.push(m);
  log.append(messageEl(m));
  save();
  scrollToEnd();
}

/* ---------------------------------------------------------------------------
 * Typing indicator
 * ------------------------------------------------------------------------- */
let typingRow = null;
function showTyping() {
  typingRow = el('div', 'chat-row');
  const bubble = el('div', 'chat-bubble chat-bubble-bot chat-typing');
  bubble.append(el('span', 'sr-only', t(C.typing)));
  for (let i = 0; i < 3; i++) {
    const dot = el('span');
    dot.setAttribute('aria-hidden', 'true');
    bubble.append(dot);
  }
  typingRow.append(avatar(), bubble);
  log.append(typingRow);
  scrollToEnd();
}
function hideTyping() {
  typingRow?.remove();
  typingRow = null;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------------------------------------------------------------------
 * Sending
 * ------------------------------------------------------------------------- */
const API_URL = '/api/chat';
// Typed questions the rule-based bot always answers itself (no AI call)
const LOCAL_INTENTS = new Set(LOCAL_INTENT_LIST);
// After the AI fails once, use the rule-based bot for a while, so nobody waits 8 s every time
const API_PAUSE_MS = 2 * 60 * 1000;
let apiPausedUntil = 0;

// Mobile numbers typed in the chat are hidden from the AI (the hospital's own number is kept)
const HOSPITAL_DIGITS = SITE.hospital.phone.tel.replace(/\D/g, '').slice(-10);
const MOBILE = /(?:\+?91[\s-]?)?[6-9](?:[\s-]?\d){9}/g;
const maskNumbers = (s) => s.replace(MOBILE, (m) => (m.replace(/\D/g, '').slice(-10) === HOSPITAL_DIGITS ? m : '[number]'));

/** The last few messages, as the AI expects them. Booking steps are replaced by one neutral note. */
const BOOKING_NOTE = '(The visitor used the booking form here. The details are hidden for privacy.)';
function historyForAI() {
  const list = [];
  for (const m of chat.messages) {
    if (m.role !== 'user' && m.role !== 'bot') continue;
    if (m.private) {
      if (list[list.length - 1]?.content !== BOOKING_NOTE) list.push({ role: 'assistant', content: BOOKING_NOTE });
      continue;
    }
    const content = maskNumbers(m.card === 'emergency' ? tl(C.emergencyAlert.text, m.lang) : m.text || '');
    if (content) list.push({ role: m.role === 'user' ? 'user' : 'assistant', content });
  }
  return list.slice(-C.historyLimit);
}

/** Ask /api/chat. Returns { reply, actions } or null on any problem (incl. the 8 s time-out). */
async function askAI() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), C.timeoutMs);
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: historyForAI() }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof data?.reply !== 'string' || !Array.isArray(data.actions)) return null;
    const reply = data.reply.trim();
    const actions = data.actions.filter((a) => typeof a === 'string');
    return reply || actions.length ? { reply, actions } : null;
  } catch {
    return null; // offline, time-out, not deployed, …
  } finally {
    clearTimeout(timer);
  }
}

async function getReply({ text, chip }) {
  const local = () => bot.respond({ text, chip, lang: chat.lang, state: chat.state });

  if (chip || !text) return local();
  const flow = chat.state.flow;
  if (flow && flow.step !== 'confirm') return local(); // in the middle of booking
  if (LOCAL_INTENTS.has(bot.intentOf(text))) return local();
  if (Date.now() < apiPausedUntil) return local();

  const ai = await askAI();
  if (!ai) {
    apiPausedUntil = Date.now() + API_PAUSE_MS;
    return local(); // the visitor just gets a normal reply
  }

  const lang = bot.detectLang(text, chat.lang);
  if (ai.actions.includes('emergency')) return { lang, state: {}, message: { card: 'emergency' } };
  if (ai.actions.includes('book')) return bot.respond({ chip: 'book', lang, state: {} });
  const actions = ai.actions.map((type) => bot.action(type, lang)).filter(Boolean);
  return { lang, state: {}, message: { text: ai.reply, actions } };
}

async function reply({ text = '', chip = null, silent = false }) {
  if (busy) return;
  const clean = text.trim();
  if (!chip && !clean) return;

  if (clean.length > C.maxInputChars) {
    push({ role: 'bot', text: tl(C.tooLong, chat.lang), lang: chat.lang });
    return;
  }

  chat.touched = true;
  if (!silent) {
    const label = chip ? bot.chipLabel(chip, chat.lang) : clean;
    const inBooking = Boolean(chat.state.flow && chat.state.flow.step !== 'confirm');
    push({
      role: 'user',
      text: label,
      lang: chip ? chat.lang : bot.detectLang(clean, chat.lang),
      ...(inBooking && { private: true }),
    });
  }

  // 1. Emergency first — no waiting, no typing animation
  if (chip === 'emergency' || (clean && isEmergency(clean))) {
    if (clean) chat.lang = bot.detectLang(clean, chat.lang);
    chat.state = {}; // stop any booking in progress
    chat.chips = undefined;
    push({ role: 'bot', card: 'emergency', lang: chat.lang });
    renderChips();
    return;
  }

  // 2. Normal reply
  busy = true;
  sendBtn.disabled = true;
  chipsBox.textContent = '';
  showTyping();
  const started = Date.now();
  const gen = generation;
  const result = await getReply({ text: clean, chip });
  const minDelay = reduceMotion.matches ? 150 : 450 + Math.min((result.message.text || '').length * 4, 600);
  await wait(Math.max(0, minDelay - (Date.now() - started)));
  if (gen !== generation) return; // the chat was cleared meanwhile
  hideTyping();

  chat.lang = result.lang;
  chat.state = result.state;
  chat.chips = result.message.chips;
  const { chips, ...message } = result.message;
  push({ role: 'bot', ...message, lang: result.lang, ...(result.state.flow && { private: true }) });
  renderChips();
  busy = false;
  sendBtn.disabled = false;
}

/* ---------------------------------------------------------------------------
 * Open / close
 * ------------------------------------------------------------------------- */
const isOpen = () => panel.dataset.open === 'true';

function open() {
  panel.dataset.open = 'true';
  panel.setAttribute('aria-modal', String(phone.matches));
  launcher.setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('chat-open');
  log.scrollTop = log.scrollHeight;
  // On touch phones, don't pop the keyboard up straight away
  setTimeout(() => (finePointer.matches ? input.focus() : panel.focus()), 50);
}

function close({ restoreFocus = true } = {}) {
  const hadFocus = panel.contains(document.activeElement);
  panel.dataset.open = 'false';
  launcher.setAttribute('aria-expanded', 'false');
  document.documentElement.classList.remove('chat-open');
  if (restoreFocus && hadFocus) launcher.focus();
}

function clearChat() {
  generation += 1;
  hideTyping();
  busy = false;
  sendBtn.disabled = false;
  chat = freshChat();
  chat.messages.unshift({ role: 'system', text: t(C.replies.cleared), time: Date.now() });
  save();
  renderAll();
  input.value = '';
  autosize();
  (finePointer.matches ? input : panel).focus();
}

function autosize() {
  input.style.height = 'auto';
  input.style.height = `${Math.min(input.scrollHeight, 128)}px`;
}

function trapFocus(e) {
  if (e.key !== 'Tab' || !phone.matches) return;
  const items = [...panel.querySelectorAll('a[href], button:not([disabled]), textarea')].filter(
    (n) => n.offsetParent !== null,
  );
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ---------------------------------------------------------------------------
 * Init
 * ------------------------------------------------------------------------- */
export function initChat() {
  panel = document.getElementById('chat-panel');
  launcher = document.getElementById('chat-launcher');
  if (!panel || !launcher) return;
  log = document.getElementById('chat-log');
  chipsBox = document.getElementById('chat-chips');
  form = document.getElementById('chat-form');
  input = document.getElementById('chat-input');
  sendBtn = form.querySelector('.chat-send');

  chat = load() || freshChat();
  renderAll();

  launcher.addEventListener('click', () => (isOpen() ? close() : open()));
  panel.querySelector('[data-chat-close]').addEventListener('click', () => close());
  panel.querySelector('[data-chat-clear]').addEventListener('click', clearChat);
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    else trapFocus(e);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value;
    if (busy || !text.trim()) return;
    if (text.trim().length <= C.maxInputChars) {
      input.value = '';
      autosize();
    }
    reply({ text });
  });
  // Enter sends, Shift+Enter starts a new line
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  input.addEventListener('input', autosize);
  chipsBox.addEventListener('scroll', updateChipsFade, { passive: true });

  phone.addEventListener('change', () => {
    if (isOpen()) panel.setAttribute('aria-modal', String(phone.matches));
  });

  onLangChange((lang) => {
    // Untouched chat → greet again in the new language; otherwise keep the
    // messages as they are and use the new language from now on.
    if (!chat.touched) chat = freshChat(lang);
    else chat.lang = lang;
    save();
    renderAll();
  });

  // Other parts of the page can open the chat: document.dispatchEvent(new Event('sneha:chat'))
  document.addEventListener('sneha:chat', open);
}
