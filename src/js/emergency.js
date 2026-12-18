/**
 * Emergency check — runs in the browser on EVERY chat message, BEFORE anything
 * else (before the booking flow, the rule-based bot or, later, the AI).
 *
 * The words live in site.config.js → chatbot.emergencyKeywords (English,
 * Marathi, and Marathi typed in English letters) and chatbot.feverKeywords.
 * It errs on the side of caution: "no bleeding" still shows the alert, because
 * a needless alert is far less harmful than a missed one.
 */
import { SITE } from '../config/site.config.js';
import { matchAny } from './text-match.js';

export function isEmergency(text, chatbot = SITE.chatbot) {
  const kw = chatbot.emergencyKeywords;
  if (matchAny(text, [...kw.en, ...kw.mr, ...kw.latin], kw.ignore)) return true;
  // Fever alone is common; it counts only with "high", "very", "child", "baby" …
  const fever = chatbot.feverKeywords;
  return Boolean(matchAny(text, fever.words) && matchAny(text, fever.qualifiers));
}
