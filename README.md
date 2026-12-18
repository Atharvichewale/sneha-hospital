# Sneha Hospital & Maternity Home — website and chatbot

A one-page, mobile-first website in **English and Marathi** for Sneha Hospital & Maternity Home, Manwat, with a chat assistant ("Sneha Assistant").

- Plain HTML + Tailwind CSS + small JavaScript files. There is no framework and no database.
- Appointment requests open WhatsApp with the details filled in. **Nothing is stored anywhere.**
- The chat assistant uses Claude (Anthropic) through one server function, `api/chat.js`. If the AI is not set up or is slow, a built-in rule-based bot answers instead, so the chat always works.
- No tracking or analytics scripts.

---

## Contents

1. [Editing the content (site.config.js)](#1-editing-the-content-siteconfigjs)
2. [Placeholders to replace before going live](#2-placeholders-to-replace-before-going-live)
3. [Facts to confirm and Marathi to review](#3-facts-to-confirm-and-marathi-to-review)
4. [Running the site on your computer](#4-running-the-site-on-your-computer)
5. [Deploying on Vercel and adding the API key](#5-deploying-on-vercel-and-adding-the-api-key)
6. [Connecting a custom domain](#6-connecting-a-custom-domain)
7. [Project files](#7-project-files)

---

## 1. Editing the content (site.config.js)

**Almost all text, phone numbers, services, doctors, FAQ answers and chatbot replies are in one file:**

```
src/config/site.config.js
```

You normally never need to touch the HTML or JavaScript.

### How the file is organised

| Section | What it controls |
|---|---|
| 1. General settings | Default language, website address (`siteUrl`), the optional "॥ श्री गणेशाय नमः ॥" line |
| Search engines | Page title and description shown on Google and in WhatsApp link previews |
| 2. Hospital details | Name, phone, WhatsApp, address, Google Maps link, timings, social links |
| 3. Legal notice | PCPNDT notice (the law against foetal sex determination). **Do not remove.** |
| 4. Doctors | Names, degrees, specialities, photos |
| 5. Services | Each service card and its "Learn more" pop-up |
| 6–7. Maternity & vaccination | Maternity section and vaccination timeline |
| 8. Why choose us | Counters (years, patients, deliveries) and feature points |
| 9. Testimonials | Patient feedback cards |
| 10. FAQ | Questions and answers |
| 11. Appointment form | Time slots and form messages |
| 12. Website text | Menu, buttons, headings, footer |
| 13. Chatbot | AI model, limits, greeting, quick-reply buttons, fallback replies, keywords |

### Rules when editing

- Every piece of visible text has an English and a Marathi version, for example
  `title: { en: 'Vaccination', mr: 'लसीकरण' }`. **Always change both.**
- Keep the quotes and commas exactly as they are. If the page goes blank after an edit, a quote or comma is usually missing. Undo the last change and try again.
- `{phone}`, `{opd}`, `{year}` and `{pcpndt}` inside text are filled in automatically. Leave them as they are.
- The chatbot reads the same file. When you change a service, a timing or an FAQ, the assistant's knowledge updates too.
- After saving, refresh the browser if `npm run dev` is running (see section 4). On the live site, changes appear after the next deploy (see section 5).

### Comment markers in the code

| Marker | Meaning |
|---|---|
| `PLACEHOLDER` | Temporary content. Replace it with real information before going live. |
| `CONFIRM` | A fact the hospital or doctors should confirm. |
| `MR-REVIEW` | Marathi wording that a native speaker should double-check. |

### Photos

Put images in `src/assets/img/` (WebP or JPG, ideally under 200 KB each), then point to them in `site.config.js`, for example `photo: 'assets/img/dr-s-chevale.webp'`. Use patient or staff photos only with their written permission.

---

## 2. Placeholders to replace before going live

| # | What | Where |
|---|---|---|
| 1 | **Website address** (`https://snehahospital.example`) | `site.config.js` → `settings.siteUrl` |
| 2 | **Allowed chat origin** (same domain) | `ALLOWED_ORIGIN` in `.env` and in Vercel's Environment Variables |
| 3 | **OPD timings** (currently "please call to confirm") | `site.config.js` → `hospital.hours.opd` |
| 4 | **Appointment time slots** (match them to the OPD timings) | `site.config.js` → `booking.timeSlots` |
| 5 | **Google Maps embed URL** (currently an address search) | `site.config.js` → `hospital.maps.embedUrl`. In Google Maps: Share → Embed a map → copy the `src="…"` link. |
| 6 | **Latitude / longitude** (for Google search results) | `site.config.js` → `hospital.maps.geo` |
| 7 | **Social media links** (empty = shown as "coming soon") | `site.config.js` → `hospital.social` |
| 8 | **Doctor photos** (2 doctors) | `site.config.js` → `doctors[].photo`. The placeholder image is `src/assets/img/doctor-placeholder.svg`. |
| 9 | **Hero photo** (top of the page) | Replace `src/assets/img/hero-placeholder.svg` (see `src/index.html`); alt text is in `site.config.js` → `ui.hero.imageAlt` |
| 10 | **Logo** | `src/assets/img/logo-placeholder.svg` and `public/favicon.svg`, then run `scripts/make-icons.ps1` (see below) |
| 11 | **Favicons / app icons** | `public/` (generated by `scripts/make-icons.ps1`) |
| 12 | **Link-preview image** (1200×630, shown when the link is shared on WhatsApp/Facebook) | `site.config.js` → `seo.ogImage`, file `src/assets/img/og-image.jpg`, template `scripts/tools/og.html` |
| 13 | **"Why choose us" numbers** (15+ years, 10,000+ patients, 2,000+ deliveries are examples) | `site.config.js` → `whyUs.counters` |
| 14 | **Testimonials** (4 samples, each shows a "Sample" label) | `site.config.js` → `testimonials`. Replace with real feedback (with permission) and set `sample: false`. |
| 15 | **FAQ: payment methods** (cash/UPI/card, insurance, government schemes) | `site.config.js` → FAQ "How can I pay?" |
| 16 | **FAQ: parking** | `site.config.js` → FAQ "Where is the hospital?" |
| 17 | **Footer credit line** | `site.config.js` → `ui.footer.credit` |

### Regenerating icons and the link-preview image

No extra software is needed; the script uses Microsoft Edge and Windows' built-in tools.

1. Replace `public/favicon.svg` and `src/assets/img/logo-placeholder.svg` with the real logo.
2. In one terminal, run `npm run dev`.
3. In a second terminal, run:
   ```
   powershell -ExecutionPolicy Bypass -File scripts/make-icons.ps1
   ```
   This rewrites `public/icon-512.png`, `icon-192.png`, `apple-touch-icon.png`, `favicon.ico` and `src/assets/img/og-image.jpg`.

---

## 3. Facts to confirm and Marathi to review

### To confirm with the hospital (`CONFIRM`)

- Doctors' names, degrees and specialities (`doctors`): the doctors must approve them.
- That the hospital is happy to describe its fees as "affordable" (`whyUs.features`).
- OPD timings, time slots, payment methods and parking (also listed above).
- The Marathi name "स्नेहा हॉस्पिटल व प्रसुति गृह". The standard spelling is "प्रसूतिगृह"; the letterhead spelling was kept.

### Marathi to review (`MR-REVIEW`)

A native Marathi speaker should check these in `site.config.js`:

| Item | Current wording / note |
|---|---|
| Hospital name | स्नेहा हॉस्पिटल व प्रसुति गृह (standard: प्रसूतिगृह) |
| Tagline | सर्वजण निरोगी राहोत |
| Cautery service title | क्वाटरी — खुरूप, मोड व मस काढणे (letterhead "क्वाटरी"; standard "कॉटरी") |
| Chatbot "service not offered" reply | `chatbot.replies.notListed` |
| Chatbot "thank you" reply | आनंद झाला! आणखी काही मदत हवी असल्यास नक्की विचारा. |
| Chatbot keyword lists | Add common local phrases to `chatbot.intents` (including `notListed` and `offerQuestion`) and to the emergency keywords |

---

## 4. Running the site on your computer

You need **Node.js 18 or newer** (from nodejs.org).

```bash
npm install          # once, downloads Tailwind and the Anthropic SDK
npm run dev          # http://localhost:5173 — rebuilds on refresh
```

`npm run dev` serves the site and the chat function (`/api/chat`) together. Without an API key, the chat uses the rule-based bot, and the terminal prints `Chat: rule-based bot only`.

### Turning on the AI chat locally

1. Copy `.env.example` to a new file named `.env` in the same folder.
2. Paste your key after `ANTHROPIC_API_KEY=`. The key comes from platform.claude.com → API Keys and starts with `sk-ant-`.
3. Restart `npm run dev`. The terminal should print `Chat: AI on`.

`.env` is listed in `.gitignore`, so it is never committed. The key is only read by `api/chat.js` on the server and never reaches the browser.

### Other commands

| Command | What it does |
|---|---|
| `npm run build` | Builds the final website into `dist/` |
| `npm run preview` | Serves the built `dist/` folder (to check the final version) |
| `npm run test:chat` | Runs the chatbot safety tests. Without a key it tests the rule-based bot; with a key it also asks the AI 8 safety questions (medicine, sex determination, emergencies…). The exit code is 1 if any test fails. |
| `vercel dev` | Optional: runs the site exactly as Vercel will (needs `npm i -g vercel`). Uses the same `.env`. |

To use another port: `PORT=3000 npm run dev` (PowerShell: `$env:PORT=3000; npm run dev`).

---

## 5. Deploying on Vercel and adding the API key

### First deploy

1. Put the project in a GitHub repository. `.gitignore` already keeps out `.env`, `node_modules/` and `dist/`.
2. Go to vercel.com → **Add New… → Project** and import the repository.
3. Leave the settings as detected. `vercel.json` already sets:
   - Build command: `npm run build`
   - Output directory: `dist`
   - The chat function `api/chat.js` (10-second limit)
   - Security headers
4. Before clicking **Deploy**, open **Environment Variables** and add:

   | Name | Value | Environments |
   |---|---|---|
   | `ANTHROPIC_API_KEY` | your `sk-ant-…` key | Production (and Preview if you want AI on preview links) |
   | `ALLOWED_ORIGIN` | your domain, e.g. `https://www.snehahospital.in` (comma-separate several) | Production, Preview |

5. Click **Deploy**. Vercel gives you an address like `https://sneha-hospital.vercel.app`.

### Adding or changing the key later

Vercel → your project → **Settings → Environment Variables**: add or edit `ANTHROPIC_API_KEY`, then go to **Deployments**, open the latest deployment, click **⋯ → Redeploy**. New values only apply after a redeploy.

### Checking it works

- Open the site, open the chat and ask "What are your timings?". An answer within a few seconds means the AI is working.
- If the key is missing or wrong, the rule-based bot still answers. Look in Vercel → **Logs** for `api/chat` errors; message text is never logged.
- Set a monthly spending limit in the Anthropic Console (platform.claude.com → Billing → Limits). The site also allows at most 20 AI replies per visitor every 10 minutes (`chatbot.rateLimit`).

### Updating the site

Every push to the main branch of the GitHub repository deploys automatically. Edit `site.config.js`, commit, push, and the live site updates in about a minute.

---

## 6. Connecting a custom domain

1. Buy the domain from any registrar (for example GoDaddy, Hostinger or BigRock).
2. Vercel → your project → **Settings → Domains** → enter the domain (e.g. `snehahospital.in`) → **Add**. Add the `www.` version too; Vercel will offer to redirect one to the other.
3. Vercel shows the DNS records to create. At your registrar's DNS settings, add them exactly as shown. Usually that is:
   - for `snehahospital.in`: an **A** record pointing to the IP address Vercel shows
   - for `www`: a **CNAME** record pointing to the address Vercel shows (ending in `vercel-dns.com`)
4. Wait until Vercel shows **Valid Configuration** (minutes to a few hours). HTTPS is set up automatically.
5. Update the address in the project:
   - `src/config/site.config.js` → `settings.siteUrl` = `https://www.snehahospital.in` (used for Google, link previews and the sitemap)
   - Vercel → Environment Variables → `ALLOWED_ORIGIN` = the same address
   - Commit and push (or redeploy) so both take effect.
6. Optional: add the site to Google Search Console and Google Business Profile, using the new address.

---

## 7. Project files

```
src/
  index.html             page structure (text is filled in from site.config.js)
  config/site.config.js  ALL content — edit this
  css/input.css          styles (Tailwind)
  js/                    page behaviour, chat window, emergency detection, language switch
  assets/img/            images
api/chat.js              server function that talks to Claude (holds no key; reads it from the environment)
chatbot/
  knowledge.js           builds the assistant's knowledge and safety rules from site.config.js
  fallback-rules.js      rule-based bot used when the AI is off or slow
public/                  favicons and app icons (copied as-is)
scripts/
  dev.js                 local server (npm run dev / preview)
  build.js               builds dist/
  seo.js, prerender.js   add SEO tags and pre-filled text to the built page
  test-chat.js           chatbot safety tests
  make-icons.ps1         regenerates icons and the link-preview image
vercel.json              Vercel settings
.env.example             template for .env (API key)
```

### Built-in chat safety (do not weaken)

- Emergency words (labour pain, heavy bleeding, fits, breathing trouble…) are detected **in the browser before any AI call** and show a red "Call now" card.
- The assistant never diagnoses, never names medicines or doses, never discusses foetal sex (PCPNDT Act), and never claims to be human.
- Appointment details are never sent to the AI; mobile numbers are masked in the chat history.
- Chat history lives only in the current browser tab and is gone when the tab is closed.
