/**
 * Rule-based Sneha Assistant.
 *
 * Answers from site.config.js only (chatbot.replies, chatbot.bookingFlow,
 * doctors, services, hospital …) by looking for keywords (chatbot.intents).
 * It is the only bot until the AI is connected, and afterwards it takes over
 * whenever the AI is slow or unavailable.
 *
 * The emergency check is NOT here: the chat window runs it (js/emergency.js)
 * before calling this file.
 *
 * This file imports nothing — the page passes in the config and helpers — so
 * it works the same in the browser and in Node tests.
 *
 *   const bot = createFallbackBot({ site: SITE, match: { matchAny, findAll, normalize }, booking: {...} });
 *   const { lang, state, message } = bot.respond({ text, lang, state });
 *   // message = { text, actions?, chips?, card? }
 *   //   chips undefined → show the main quick replies; [] → show none
 */
/** Typed questions the browser always answers with these rules, never the AI (instant and always the same). */
export const LOCAL_INTENTS = ['book', 'sexDetermination', 'medicine'];

export function createFallbackBot({ site, match, booking }) {
  const C = site.chatbot;
  const I = C.intents;
  const F = C.bookingFlow;
  const R = C.replies;
  const { matchAny, findAll, normalize } = match;
  const has = (text, list) => Boolean(matchAny(text, list || []));
  const MAIN = undefined; // "show the main quick replies"

  /* ---------- text helpers ---------- */
  const pick = (value, lang) => (typeof value === 'string' ? value : (value[lang] ?? value.en ?? ''));
  function tr(value, lang, vars = {}) {
    if (value == null) return '';
    const text = pick(value, lang);
    const all = {
      phone: site.hospital.phone.display,
      opd: pick(site.hospital.hours.opd, lang),
      pcpndt: pick(site.legal.pcpndt, lang),
      ...vars,
    };
    return text.replace(/\{(\w+)\}/g, (m, k) => (k in all ? all[k] : m));
  }

  // Common English words: a message with one of these (and no Marathi) is English
  const ENGLISH = new Set(
    ('i im i\'m me my the is are was what where when which who how do does can could you your want need please ' +
      'book appointment doctor doctors hospital hi hello hey thanks thank yes no ok okay for of to a an and ' +
      'time timing open service services address location child baby pregnant delivery vaccine vaccination ' +
      'fees cost today tomorrow morning evening afternoon there have has with about').split(' '),
  );

  /** 'en' or 'mr' — the language the visitor wrote in (or `fallback` if unclear). */
  function detectLang(text, fallback = 'en') {
    if (/[\u0900-\u097F]/.test(text)) return 'mr';
    if (has(text, C.marathiLatinWords) || has(text, C.emergencyKeywords.latin)) return 'mr';
    const words = normalize(text).match(/[a-z']+/g) || [];
    if (words.some((w) => ENGLISH.has(w))) return 'en';
    return fallback;
  }

  /* ---------- actions (buttons inside a message) ---------- */
  const A = {
    call: (lang) => ({ type: 'call', label: tr(C.actions.call, lang) }),
    whatsapp: (lang) => ({ type: 'whatsapp', label: tr(C.actions.whatsapp, lang) }),
    directions: (lang) => ({ type: 'directions', label: tr(C.actions.directions, lang) }),
    vaccineGuide: (lang) => ({ type: 'section', target: 'vaccine-timeline', label: tr(C.actions.vaccineGuide, lang) }),
  };

  /* ---------- quick-reply labels ---------- */
  function chipLabel(id, lang) {
    const main = C.quickReplies.find((q) => q.id === id);
    if (main) return tr(main.label, lang);
    if (id.startsWith('book:')) return tr(F.bookThis, lang);
    if (id === 'flow:any') return tr(F.any, lang);
    if (id === 'flow:today') return tr(F.today, lang);
    if (id === 'flow:tomorrow') return tr(F.tomorrow, lang);
    if (id === 'flow:cancel') return tr(F.cancel, lang);
    if (id === 'flow:restart') return tr(F.restart, lang);
    if (id.startsWith('flow:doctor:')) {
      const d = site.doctors.find((x) => x.id === id.slice(12));
      return d ? tr(d.name, lang) : id;
    }
    if (id.startsWith('flow:slot:')) {
      const s = site.booking.timeSlots.find((x) => x.id === id.slice(10));
      return s ? tr(s.label, lang) : id;
    }
    return id;
  }

  /* ---------- answers ---------- */
  const servicesList = (lang) => site.services.map((s) => tr(s.title, lang)).join(', ');
  const doctorsList = (lang) =>
    site.doctors.map((d) => `${tr(d.name, lang)} (${tr(d.speciality, lang)})`).join(lang === 'mr' ? ' आणि ' : ' and ');
  const hoursVars = (lang) => ({
    hours: tr(site.hospital.hours.emergency, lang),
    opd: tr(site.hospital.hours.opd, lang),
  });

  /** Which service the text is about (longest matching word wins), or null. */
  function findService(text) {
    let best = null;
    for (const s of site.services) {
      const words = [...(C.serviceWords[s.id] || []), s.title.en.toLowerCase(), s.title.mr];
      for (const w of findAll(text, words)) {
        if (!best || w.length > best.len) best = { service: s, len: w.length };
      }
    }
    return best?.service ?? null;
  }

  function answer(intent, lang, extra = {}) {
    switch (intent) {
      case 'emergency':
        return { card: 'emergency', chips: MAIN };
      case 'sexDetermination':
        return { text: tr(R.noSexDetermination, lang) };
      case 'medicine':
        return { text: tr(R.noMedicalAdvice, lang), actions: [A.call(lang)] };
      case 'human':
        return { text: tr(R.humanHelp, lang), actions: [A.call(lang), A.whatsapp(lang)] };
      case 'fees':
        return { text: tr(R.fees, lang), actions: [A.call(lang)] };
      case 'location':
        return {
          text: tr(R.location, lang, { address: tr(site.hospital.address, lang) }),
          actions: [A.directions(lang), A.call(lang)],
        };
      case 'vaccination':
        return {
          text: tr(R.vaccination, lang),
          actions: [A.vaccineGuide(lang)],
          chips: ['book:vaccination', 'doctors', 'location'],
        };
      case 'doctors': {
        const { hours, opd } = hoursVars(lang);
        return {
          text: tr(R.doctors, lang, { list: doctorsList(lang), hours: `${hours}.`, opd: `${opd}.` }),
          actions: [A.call(lang)],
          chips: ['book', 'services', 'location'],
        };
      }
      case 'timings':
        return { text: tr(R.timings, lang, hoursVars(lang)), actions: [A.call(lang)] };
      case 'service': {
        const s = extra.service;
        return {
          text: tr(R.serviceInfo, lang, { title: tr(s.title, lang), summary: tr(s.summary, lang) }),
          chips: [`book:${s.id}`, 'services', 'doctors'],
        };
      }
      case 'services':
        return { text: tr(R.services, lang, { list: servicesList(lang) }), chips: ['book', 'doctors', 'location'] };
      case 'notListed':
        return { text: tr(R.notListed, lang, { list: servicesList(lang) }), actions: [A.call(lang)] };
      case 'emergencyInfo':
        return { text: tr(R.emergencyInfo, lang), actions: [A.call(lang)] };
      case 'greeting':
        return { text: tr(C.greeting, lang) };
      case 'thanks':
        return { text: tr(R.thanks, lang) };
      default:
        return { text: tr(R.notUnderstood, lang), actions: [A.call(lang)] };
    }
  }

  /** Find what a typed message is about. Order matters: safety first. */
  function detectIntent(text) {
    const order = ['sexDetermination', 'medicine', 'human', 'book', 'fees', 'location', 'vaccination', 'doctors', 'timings'];
    for (const key of order) if (has(text, I[key])) return { intent: key };
    const service = findService(text);
    if (service) return { intent: service.id === 'vaccination' ? 'vaccination' : 'service', service };
    if (has(text, I.notListed)) return { intent: 'notListed' };
    for (const key of ['services', 'emergencyInfo', 'greeting', 'thanks']) if (has(text, I[key])) return { intent: key };
    if (has(text, I.offerQuestion)) return { intent: 'notListed' };
    return { intent: 'unknown' };
  }

  /* ---------------------------------------------------------------------------
   * Booking flow: name → phone → doctor/service → date → time → summary
   * ------------------------------------------------------------------------- */
  const STEPS = ['name', 'phone', 'for', 'date', 'time'];

  function nextStep(data, after) {
    for (const step of STEPS.slice(STEPS.indexOf(after) + 1)) {
      if (data[step] == null) return step;
    }
    return 'confirm';
  }

  function ask(step, data, lang) {
    switch (step) {
      case 'name':
        return { text: tr(F.askName, lang), chips: ['flow:cancel'] };
      case 'phone':
        return { text: tr(F.askPhone, lang, { name: data.name }), chips: ['flow:cancel'] };
      case 'for':
        return {
          text: tr(F.askFor, lang),
          chips: [...site.doctors.map((d) => `flow:doctor:${d.id}`), 'flow:any', 'flow:cancel'],
        };
      case 'date':
        return { text: tr(F.askDate, lang), chips: ['flow:today', 'flow:tomorrow', 'flow:cancel'] };
      case 'time':
        return {
          text: tr(F.askTime, lang),
          chips: [...site.booking.timeSlots.map((s) => `flow:slot:${s.id}`), 'flow:cancel'],
        };
      default:
        return summary(data, lang);
    }
  }

  function forLabel(f, lang) {
    if (f.type === 'doctor') return tr(site.doctors.find((d) => d.id === f.id)?.name, lang);
    if (f.type === 'service') return tr(site.services.find((s) => s.id === f.id)?.title, lang);
    if (f.type === 'any') return tr(F.any, lang);
    return f.text;
  }

  function timeLabel(t, lang) {
    if (t.id) return tr(site.booking.timeSlots.find((s) => s.id === t.id)?.label, lang);
    return t.text;
  }

  function summary(data, lang) {
    const date = booking.formatDate(data.date, lang);
    const values = {
      name: data.name,
      phone: data.phone,
      doctor:
        data.for.type === 'doctor'
          ? forLabel(data.for, lang)
          : data.for.type === 'any' || data.for.type === 'service'
            ? tr(site.booking.options.anyDoctor, lang)
            : '',
      service: data.for.type === 'service' || data.for.type === 'text' ? forLabel(data.for, lang) : '',
      date,
      time: timeLabel(data.time, lang),
    };
    const text = `${tr(F.summary, lang, {
      name: data.name,
      phone: data.phone,
      for: forLabel(data.for, lang),
      date,
      time: values.time,
    })}\n\n${tr(F.done, lang)}`;
    return {
      text,
      actions: [
        { type: 'booking', href: booking.whatsAppUrl(booking.buildWhatsAppMessage(values, lang)), label: tr(F.confirm, lang) },
        { type: 'chip', chip: 'flow:restart', label: tr(F.restart, lang) },
        { type: 'chip', chip: 'flow:cancel', label: tr(F.cancel, lang) },
      ],
      chips: [],
    };
  }

  const pad = (n) => String(n).padStart(2, '0');
  const isoOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  function addDays(iso, days) {
    const [y, m, d] = iso.split('-').map(Number);
    return isoOf(new Date(y, m - 1, d + days));
  }

  /** "today", "udya", "परवा", "25/12/2026", "25-12", "२५/१२/२०२६" → YYYY-MM-DD (or null). */
  function parseDate(text) {
    const today = booking.todayIso();
    if (has(text, I.dayAfter)) return addDays(today, 2);
    if (has(text, I.tomorrow)) return addDays(today, 1);
    if (has(text, I.today)) return today;
    const m = normalize(text).match(/(\d{1,2})\s*[/.-]\s*(\d{1,2})(?:\s*[/.-]\s*(\d{2,4}))?/);
    if (!m) return null;
    const day = Number(m[1]);
    const month = Number(m[2]);
    let year = m[3] ? Number(m[3]) : Number(today.slice(0, 4));
    if (year < 100) year += 2000;
    const d = new Date(year, month - 1, day);
    if (d.getDate() !== day || d.getMonth() !== month - 1) return null; // e.g. 31/02
    let iso = isoOf(d);
    if (!m[3] && iso < today) iso = isoOf(new Date(year + 1, month - 1, day)); // "5/1" in December → next year
    return iso;
  }

  function validDate(iso) {
    const today = booking.todayIso();
    return iso && iso >= today && iso <= addDays(today, 365);
  }

  const validName = (s) => /^[\p{L}\p{M} .'-]{2,60}$/u.test(s) && s.split(' ').length <= 6 && /\p{L}.*\p{L}/u.test(s);

  /** Apply one answer to the current step. Returns { data } or { error } or { leave }. */
  function takeAnswer(step, input, chip, lang) {
    const text = input.replace(/\s+/g, ' ').trim();
    switch (step) {
      case 'name':
        return validName(text) ? { value: text } : { error: tr(site.booking.errors.name, lang) };
      case 'phone': {
        const digits = booking.normalizeIndianMobile(normalize(text));
        return digits ? { value: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` } : { error: tr(F.invalidPhone, lang) };
      }
      case 'for': {
        if (chip?.startsWith('flow:doctor:')) return { value: { type: 'doctor', id: chip.slice(12) } };
        if (chip === 'flow:any' || has(text, I.any)) return { value: { type: 'any' } };
        const service = findService(text);
        if (service) return { value: { type: 'service', id: service.id } };
        const doctor = site.doctors.find((d) => normalize(text) === normalize(d.name.en) || text === d.name.mr);
        if (doctor) return { value: { type: 'doctor', id: doctor.id } };
        return text.length >= 2 && text.length <= 60 ? { value: { type: 'text', text } } : { error: tr(F.askFor, lang) };
      }
      case 'date': {
        const iso = chip === 'flow:today' ? booking.todayIso() : chip === 'flow:tomorrow' ? addDays(booking.todayIso(), 1) : parseDate(text);
        return validDate(iso) ? { value: iso } : { error: tr(F.invalidDate, lang) };
      }
      case 'time': {
        if (chip?.startsWith('flow:slot:')) return { value: { id: chip.slice(10) } };
        const slot = site.booking.timeSlots.find((s) => has(text, C.timeSlotWords[s.id]));
        if (slot) return { value: { id: slot.id } };
        return text.length >= 2 && text.length <= 40 ? { value: { text } } : { error: tr(F.askTime, lang) };
      }
      default:
        return { error: '' };
    }
  }

  function startBooking(lang, serviceId) {
    const data = {};
    if (serviceId && site.services.some((s) => s.id === serviceId)) data.for = { type: 'service', id: serviceId };
    return { lang, state: { flow: { step: 'name', data } }, message: ask('name', data, lang) };
  }

  function continueBooking(flow, text, chip, lang) {
    const { step, data } = flow;
    if (step === 'confirm') {
      // Anything typed after the summary leaves the booking and is answered normally
      return null;
    }
    const result = takeAnswer(step, text, chip, lang);
    if (result.error != null) {
      // Not a valid answer — if it is clearly a question, leave the booking and answer it
      if (!chip) {
        const { intent, service } = detectIntent(text);
        if (!['unknown', 'greeting', 'thanks', 'book'].includes(intent)) {
          return { lang, state: {}, message: answer(intent, lang, { service }) };
        }
      }
      const again = ask(step, data, lang);
      return { lang, state: { flow }, message: { ...again, text: `${result.error}` } };
    }
    const nextData = { ...data, [step]: result.value };
    const next = nextStep(nextData, step);
    return { lang, state: { flow: { step: next, data: nextData } }, message: ask(next, nextData, lang) };
  }

  /* ---------------------------------------------------------------------------
   * Main entry
   * ------------------------------------------------------------------------- */
  function respond({ text = '', chip = null, lang: prevLang = 'en', state = {} } = {}) {
    const lang = chip ? prevLang : detectLang(text, prevLang);
    const flow = state.flow;

    if (chip) {
      if (chip === 'flow:cancel') return { lang, state: {}, message: { text: tr(F.cancelled, lang) } };
      if (chip === 'flow:restart') return startBooking(lang);
      if (chip === 'flow:sent') return { lang, state: {}, message: { text: tr(F.sent, lang) } };
      if (chip.startsWith('flow:')) {
        if (!flow) return { lang, state: {}, message: answer('unknown', lang) };
        return continueBooking(flow, '', chip, lang);
      }
      if (chip === 'book') return startBooking(lang);
      if (chip.startsWith('book:')) return startBooking(lang, chip.slice(5));
      return { lang, state: {}, message: answer(chip, lang) };
    }

    if (flow) {
      if (has(text, I.cancel)) return { lang, state: {}, message: { text: tr(F.cancelled, lang) } };
      const result = continueBooking(flow, text, null, lang);
      if (result) return result;
    }

    const { intent, service } = detectIntent(text);
    if (intent === 'book') return startBooking(lang, findService(text)?.id);
    return { lang, state: {}, message: answer(intent, lang, { service }) };
  }

  /** A button for a message (used for the AI's replies): call, whatsapp, directions, vaccineGuide. */
  const action = (type, lang) => A[type]?.(lang) ?? null;

  return {
    respond,
    chipLabel,
    detectLang,
    action,
    intentOf: (text) => detectIntent(text).intent,
    greeting: (lang) => ({ text: tr(C.greeting, lang) }),
  };
}
