/**
 * POST /api/chat — Sneha Assistant's AI replies (Vercel serverless function, Node 18+).
 *
 * The browser sends the last few chat messages; this function adds the
 * system prompt (chatbot/knowledge.js), asks Claude, and sends back:
 *     { reply: "text", actions: ["call", "directions", ...] }
 *
 * Security:
 *   - The Anthropic API key is read from the ANTHROPIC_API_KEY environment
 *     variable on the server. It is never sent to the browser.
 *   - Only the website itself may call this (CORS): the origins listed in the
 *     ALLOWED_ORIGIN environment variable, settings.siteUrl in site.config.js,
 *     and requests from the same address the function is served from.
 *   - At most `historyLimit` messages are used, each message is length-checked,
 *     and each visitor (IP address) gets a limited number of requests.
 *   - Nothing is stored and message text is never written to the logs.
 *
 * On any problem this returns an error status, and the chat window quietly
 * switches to the rule-based bot (chatbot/fallback-rules.js).
 *
 * The same file also runs under "npm run dev" (scripts/dev.js), so it uses
 * only plain Node request/response methods.
 */
import Anthropic from '@anthropic-ai/sdk';
import { SITE } from '../src/config/site.config.js';
import { SYSTEM_PROMPT, ACTION_TAGS } from '../chatbot/knowledge.js';

const C = SITE.chatbot;
const MAX_BODY_BYTES = 32 * 1024;
const MAX_EARLIER_CHARS = 2000; // earlier messages are cut to this length
// Leave the browser (which waits timeoutMs) time to receive the answer
const API_TIMEOUT_MS = Math.max(3000, (C.timeoutMs || 8000) - 1000);

/* ---------------------------------------------------------------------------
 * Claude client (created on first use, reused while the function stays warm)
 * ------------------------------------------------------------------------- */
let client = null;
function getClient() {
  if (!client) {
    client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
      timeout: API_TIMEOUT_MS,
      maxRetries: 0, // no time for retries: the fallback bot answers instead
    });
  }
  return client;
}

/** Model-specific settings: short, fast replies without extended thinking. */
function modelOptions(model) {
  if (model.startsWith('claude-haiku-5-5')) return { thinking: { type: 'disabled' }, output_config: { effort: 'low' } };
  if (model.startsWith('claude-sonnet-5-5')) return { thinking: { type: 'between_tools' }, output_config: { effort: 'low' } };
  return {};
}

/* ---------------------------------------------------------------------------
 * CORS — only our own website may call this function
 * ------------------------------------------------------------------------- */
function allowedOrigins() {
  const list = (process.env.ALLOWED_ORIGIN || '')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  try {
    list.push(new URL(SITE.settings.siteUrl).origin);
  } catch {
    /* siteUrl not set */
  }
  return list;
}

function isAllowedOrigin(origin, host) {
  if (!origin) return false;
  let url;
  try {
    url = new URL(origin);
  } catch {
    return false;
  }
  if (allowedOrigins().includes(url.origin)) return true;
  // Same address as this function (the live site, Vercel preview links, local testing)
  return Boolean(host) && url.host === host;
}

/* ---------------------------------------------------------------------------
 * Rate limit — simple, per IP address, kept in memory.
 * Each running copy of the function counts on its own, so this stops abuse
 * from one visitor rather than giving an exact global limit.
 * ------------------------------------------------------------------------- */
const hits = new Map();

function clientIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return forwarded || String(req.headers['x-real-ip'] || '') || req.socket?.remoteAddress || 'unknown';
}

/** Returns 0 if allowed, otherwise the number of seconds to wait. */
function rateLimit(ip) {
  const { max = 20, windowMinutes = 10 } = C.rateLimit || {};
  const windowMs = windowMinutes * 60_000;
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(ip, recent);
    return Math.ceil((recent[0] + windowMs - now) / 1000);
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    // forget visitors with no recent requests
    for (const [key, list] of hits) if (!list.some((t) => now - t < windowMs)) hits.delete(key);
  }
  return 0;
}

/* ---------------------------------------------------------------------------
 * Request and reply helpers
 * ------------------------------------------------------------------------- */
function send(res, status, data, headers = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  res.end(JSON.stringify(data));
}

class BodyError extends Error {
  constructor(status) {
    super('bad body');
    this.status = status;
  }
}

/** The JSON body (Vercel has usually parsed it already; under npm run dev we read it here). */
async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
    const text = String(req.body);
    if (text.length > MAX_BODY_BYTES) throw new BodyError(413);
    return JSON.parse(text);
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new BodyError(413);
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

/**
 * Keep only valid { role, content } text messages: the last `historyLimit`,
 * starting with the visitor and ending with the visitor's new message.
 * Returns an array, or a string error code.
 */
function cleanMessages(raw) {
  if (!Array.isArray(raw)) return 'invalid';
  const list = [];
  for (const m of raw.slice(-C.historyLimit)) {
    const role = m?.role === 'user' || m?.role === 'assistant' ? m.role : null;
    const content = typeof m?.content === 'string' ? m.content.trim() : '';
    if (!role || !content) continue;
    const last = list[list.length - 1];
    if (last && last.role === role) last.content += `\n\n${content}`; // join same-speaker messages
    else list.push({ role, content });
  }
  while (list.length && list[0].role !== 'user') list.shift();
  const latest = list[list.length - 1];
  if (!latest || latest.role !== 'user') return 'invalid';
  if (latest.content.length > C.maxInputChars) return 'too_long';
  list.forEach((m, i) => {
    if (i < list.length - 1 && m.content.length > MAX_EARLIER_CHARS) m.content = m.content.slice(0, MAX_EARLIER_CHARS);
  });
  return list;
}

/** Split the AI's text into the visible reply and the button tags. */
export function parseReply(raw, cutOff = false) {
  const actions = [];
  let text = String(raw).replace(/\[\[\s*([A-Za-z_]+)\s*\]\]/g, (_, tag) => {
    const action = ACTION_TAGS[tag.toUpperCase()];
    if (action && !actions.includes(action)) actions.push(action);
    return '';
  });
  text = text
    .replace(/\[\[[^\]\n]*\]?\]?/g, '') // half-written or unknown tags
    .replace(/(?:\b(?:see|visit|at)\s*:?\s*)?(?:https?:\/\/|www\.)\S+/gi, '') // no links — buttons are used instead
    .replace(/\*\*|__|`/g, '') // markdown emphasis
    .replace(/^#{1,6}\s+/gm, '') // markdown headings
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (cutOff) {
    // The reply hit the length limit: end it at the last full sentence
    const end = Math.max(...['.', '?', '!', '।'].map((p) => text.lastIndexOf(p)));
    if (end > 40) text = text.slice(0, end + 1);
  }
  return { text, actions: actions.slice(0, 3) };
}

/* ---------------------------------------------------------------------------
 * The function
 * ------------------------------------------------------------------------- */
export default async function handler(req, res) {
  const origin = req.headers.origin;
  const allowed = isAllowedOrigin(origin, req.headers.host);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Vary', 'Origin');
  if (allowed) res.setHeader('Access-Control-Allow-Origin', origin);

  if (req.method === 'OPTIONS') {
    if (!allowed) return send(res, 403, { error: 'forbidden' });
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '86400');
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== 'POST') return send(res, 405, { error: 'method_not_allowed' }, { Allow: 'POST, OPTIONS' });
  if (!allowed) return send(res, 403, { error: 'forbidden' });

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('[chat] ANTHROPIC_API_KEY is not set — the fallback bot is answering.');
    return send(res, 503, { error: 'not_configured' });
  }

  const wait = rateLimit(clientIp(req));
  if (wait) return send(res, 429, { error: 'rate_limited' }, { 'Retry-After': String(wait) });

  let body;
  try {
    body = await readBody(req);
  } catch (err) {
    return send(res, err instanceof BodyError ? err.status : 400, { error: 'invalid_body' });
  }
  const messages = cleanMessages(body?.messages);
  if (messages === 'too_long') return send(res, 413, { error: 'too_long' });
  if (typeof messages === 'string') return send(res, 400, { error: 'invalid_messages' });

  try {
    const response = await getClient().messages.create({
      model: C.model,
      max_tokens: C.maxTokens,
      system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages,
      ...modelOptions(C.model),
    });

    if (response.stop_reason === 'refusal') {
      console.warn('[chat] The model declined to answer — the fallback bot is answering.');
      return send(res, 502, { error: 'refused' });
    }
    const raw = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('');
    const { text, actions } = parseReply(raw, response.stop_reason === 'max_tokens');
    if (!text && !actions.length) return send(res, 502, { error: 'empty_reply' });
    return send(res, 200, { reply: text, actions });
  } catch (err) {
    // Log the kind of problem only — never the visitor's messages
    if (err instanceof Anthropic.AuthenticationError) {
      console.error('[chat] The API key was rejected (401). Check ANTHROPIC_API_KEY.');
    } else if (err instanceof Anthropic.PermissionDeniedError) {
      console.error('[chat] The API key may not use this model (403). Check the model in site.config.js.');
    } else if (err instanceof Anthropic.NotFoundError) {
      console.error(`[chat] Model "${C.model}" was not found (404). Check the model in site.config.js.`);
    } else if (err instanceof Anthropic.RateLimitError) {
      console.error('[chat] Anthropic rate limit or spending limit reached (429).');
    } else if (err instanceof Anthropic.APIConnectionTimeoutError) {
      console.error(`[chat] Claude did not answer within ${API_TIMEOUT_MS} ms.`);
    } else if (err instanceof Anthropic.APIError) {
      console.error(`[chat] Claude API error ${err.status ?? ''}: ${err.name}`);
    } else {
      console.error('[chat] Unexpected error:', err?.name || err);
    }
    return send(res, 502, { error: 'upstream' });
  }
}
