# PROJECT BRIEF — Hospital Website + AI Chatbot

> Keep this file in the project root as `PROMPT.md`.
> Keep the prescription pad photo at `assets/reference/letterhead.jpg`.
> Claude: treat this file as the single source of truth. When something here conflicts with the letterhead photo, ask me before choosing.

---

## 1. Goal

Build a modern, mobile-first, highly interactive single-page website with an AI chatbot for a small-town hospital and maternity home in Manwat, Maharashtra, India.
Most visitors are local families using low-to-mid range Android phones on 4G, many of whom prefer Marathi. They want to: call quickly, find the hospital, see the services, and book an appointment on WhatsApp.

Success means:
- A visitor can call or WhatsApp the hospital within one tap from anywhere on the page.
- The whole site works in English and Marathi.
- It loads quickly on a mid-range phone (Lighthouse mobile score of 90 or more for Performance, Accessibility, Best Practices and SEO).
- The chatbot answers only from the hospital's own information and never gives medical advice.

---

## 2. Visual reference — the prescription pad (`assets/reference/letterhead.jpg`)

Study the photo and carry its identity into the website:

| Letterhead element | Use on the website |
|---|---|
| Magenta/pink header band with large white Marathi title | Hero and header use the magenta brand colour, with a bold white title ("Sneha Hospital & Maternity Home" — not the name printed on the pad) |
| Round logo: mother holding baby, stethoscope with red cross, text "सर्वे सन्तु निरामया:" | Logo in header, chatbot avatar, favicon, faint watermark behind the hero |
| Green "२४ तास सेवा" badge | "24-Hour Service / २४ तास सेवा" badge in green, in the hero and the header |
| Lavender/pink gradient side panel listing "उपलब्ध सुविधा" | Services section background (soft lavender gradient) |
| Two doctor blocks (name, degree, speciality, Reg. No.) | Doctor profile cards with the same information |
| Deep purple bottom band | Footer colour |
| "॥ श्री गणेशाय नमः ॥" at the top | Optional small, tasteful line above the header (config switch, off by default) |

The logo on the photo is blurry. Create a clean placeholder SVG in the same spirit (mother and child inside a circle, with a stethoscope) at `assets/img/logo-placeholder.svg`, and mark it clearly for replacement with the original logo file.

### Colour palette
- Primary magenta/plum: `#A3185A`
- Deep purple (footer, dark text): `#3B1F4A`
- Soft lavender (backgrounds): `#F3E5F5`
- Pink tint (cards, hover): `#FCE4EC`
- Accent green (24-hour badge, success): `#7CB342`
- Emergency red: `#D32F2F`
- White `#FFFFFF`, body text `#2D2D2D`
- Every text/background pair must pass WCAG AA contrast.

### Style
Clean, caring and trustworthy. Rounded cards (16–24px radius), soft shadows, plenty of white space, gentle motion. Avoid a corporate or clinical-cold look. Fonts: **Poppins** for English and **Noto Sans Devanagari** for Marathi (Google Fonts, `display=swap`).

---

## 3. Hospital information (all of it lives in ONE config file)

> ✅ CONFIRMED: The hospital name is **Sneha Hospital & Maternity Home**. Use it everywhere on the website. The letterhead photo shows a different name; ignore that name and use the photo only for design, services and doctor details.

- Display name (EN): Sneha Hospital & Maternity Home
- Display name (MR): स्नेहा हॉस्पिटल व प्रसुति गृह
- Tagline: "Sarve Santu Niramaya" — सर्वे सन्तु निरामया: — (May all be free from illness)
- Phone / WhatsApp: +91 94237 38150 (`tel:+919423738150`, `https://wa.me/919423738150`)
- Address (EN): Near New Bus Stand, Palodi Road, Manwat, Dist. Parbhani, Maharashtra 431509
- Address (MR): नविन बस स्टॅंड जवळ, पालोदी रोड, मानवत, ता. मानवत, जि. परभणी - ४३१५०९
- Google Maps: https://maps.app.goo.gl/5ptvjwSECs4MJBZc7
- Service hours: 24 hours, 7 days (emergency and delivery). OPD timings: PLACEHOLDER — CONFIRM

### Doctors (from letterhead — confirm before going live)
1. **Dr. D. R. Chevale** — डॉ. डी. आर. चेवले
   - BAMS (Nagpur) — बी.ए.एम.एस. (नागपुर)
   - Child care & general physician — बालरोग व जनरल फिजिशियन
   - Reg. No. I-31397-A-1
2. **Dr. (Mrs.) S. D. Chevale** — डॉ. सौ. एस. डी. चेवले
   - BAMS (Amravati) — बी.ए.एम.एस. (अमरावती)
   - Obstetrics & gynaecology — प्रसुतिशास्त्र व स्त्रीरोग चिकित्सक
   - Reg. No. I-42428-A-1

Use the letterhead's own wording for specialities. Photos: placeholder avatars, clearly marked.

### Services (from the letterhead "उपलब्ध सुविधा" list)
Each service has: icon, EN title, MR title, a 1-line EN/MR summary, and a short EN/MR modal description (general information only, no medical claims).

| # | English | Marathi (as on letterhead) |
|---|---|---|
| 1 | Doppler / Sonography | डॉप्लर |
| 2 | Pre & post-natal check-up and care | प्रसुति पूर्व व पश्चात तपासणी व उपचार |
| 3 | Maternity home / delivery | प्रसुतिगृह |
| 4 | Contraception counselling | गर्भनिरोधक सल्ला |
| 5 | White discharge & abnormal bleeding treatment | पांढरा पदर व रक्त पदर |
| 6 | Copper-T insertion & removal | तांबी बसविणे व काढणे |
| 7 | Infertility treatment | वंध्यत्व निवारण |
| 8 | Breast disorder treatment | स्तनाचे विकार यावर उपचार |
| 9 | Nebulizer (asthma) | नेब्युलायजर (दमा) |
| 10 | Cautery for corns, warts & moles | क्वाटरी — खुरूप, मोड, मस व उपचार |
| 11 | Vaccination | लसीकरण |
| 12 | Piles diagnosis & treatment | मुळव्याध निदान व उपचार |
| 13 | Paediatric care | बालरोग उपचार |
| 14 | General medicine | जनरल फिजिशियन |

### Legal notice (required, because sonography is offered)
Show this in the Doppler/Sonography modal, in the FAQ and in the footer, in both languages:
- EN: "Sex determination of the foetus is not done here. It is a punishable offence under the PCPNDT Act."
- MR: "येथे गर्भलिंग निदान केले जात नाही. गर्भलिंग निदान हा PCPNDT कायद्यानुसार दंडनीय गुन्हा आहे."

---

## 4. Page sections (in this order)

1. **Top emergency strip** (dismissible but returns on reload): "🚨 Emergency? Call now — open 24 hours" with a one-tap call link.
2. **Sticky header**: logo, hospital name, nav (Home, Services, Doctors, Maternity, Book, Contact), EN/मराठी toggle, "Call Now" button. On mobile: hamburger menu with a slide-in drawer.
3. **Hero**: magenta gradient with a faint logo watermark, hospital name, tagline, "24x7 Emergency Care" badge (green), three buttons: Call Now, WhatsApp, Book Appointment. A placeholder image of a mother and child (marked).
4. **Services grid**: 14 icon cards with hover/tap lift animation; each opens an accessible modal (focus trap, Esc to close, close button, swipe-down on mobile).
5. **Doctors**: two profile cards (photo placeholder, name, degree, speciality, Reg. No., "Book with this doctor" button that preselects the doctor in the form).
6. **Appointment form**: name, phone (10-digit Indian validation), age, doctor, service, date (no past dates), time slot, message. On submit, open a pre-filled WhatsApp message to 919423738150 in the current language. Show a success toast. No data is stored anywhere.
7. **Maternity & child care**: highlight section (pregnancy care, delivery, newborn care) plus a **vaccination timeline** (birth → 6 weeks → 10 weeks → 14 weeks → 9 months → 16–24 months → 5–6 years → 10 & 16 years) based on India's Universal Immunization Programme. Label it "General guide — please confirm your child's schedule with the doctor". Mark the whole timeline "DOCTOR TO REVIEW".
8. **Why choose us**: animated counters (years of service, patients treated, deliveries) using placeholder numbers, plus 4 feature points (24-hour service, experienced doctors, maternity home, affordable care).
9. **Testimonials carousel**: 4 placeholder testimonials marked "SAMPLE — replace with real patient feedback (with permission)". Swipeable, auto-plays, pauses on hover/focus, has dots and arrows.
10. **FAQ accordion**: 8–10 questions (timings, emergency, delivery, appointment, vaccination, sonography notice, payment, parking/location).
11. **Contact**: embedded Google Map (lazy-loaded), address, phone, WhatsApp, hours, "Get Directions" button.
12. **Footer**: deep purple, logo, quick links, contact, social icon placeholders, PCPNDT line, "© {year} …", small credit line.

### Always-visible floating elements
- Bottom-right: green WhatsApp button and magenta call button (stacked, with a gentle pulse on first load).
- Bottom-left: chatbot launcher.
- Back-to-top button that appears after scrolling.
- Floating items must never cover form fields or each other on small screens (test at 360px width).

---

## 5. Interactions & quality

- Smooth scrolling with header offset, active nav link highlighting while scrolling.
- Scroll-reveal animations (IntersectionObserver), counters animate once when visible.
- Respect `prefers-reduced-motion` (turn off animations).
- Language toggle switches ALL text instantly without a reload, remembers the choice (localStorage in try/catch), updates `<html lang>`, and swaps the font.
- Accessibility: semantic HTML, alt text on every image, visible focus rings, keyboard-usable menu/modals/accordion/carousel, ARIA labels on icon buttons, tap targets of at least 44px.
- Performance: no heavy frameworks, lazy-load images and the map, WebP placeholders, defer scripts, preconnect to Google Fonts.
- SEO: title "Sneha Hospital & Maternity Home, Manwat | 24-Hour Maternity & Child Care", meta description, Open Graph and Twitter tags, `MedicalClinic` / `Hospital` JSON-LD schema with address, phone and geo, `sitemap.xml`, `robots.txt`, favicon set.

---

## 6. AI chatbot — "Sneha Assistant"

### UI
- Launcher bottom-left (logo avatar + small "Chat" label). Smooth open/close animation.
- Window in brand colours, header with logo, name, "Online" dot, Clear chat button and close button.
- First message: "Namaste! I'm Sneha Assistant. How can I help you today?" / "नमस्कार! मी स्नेहा असिस्टंट आहे. मी तुम्हाला कशी मदत करू शकते?"
- Quick replies: Book Appointment, Our Services, Doctors & Timings, Location, Emergency, Vaccination Info (in the current language).
- Typing indicator, message timestamps, auto-scroll, Enter to send.
- Small disclaimer under the input: "I'm an AI assistant, not a doctor." / "मी AI सहाय्यक आहे, डॉक्टर नाही."
- Action buttons inside messages: 📞 Call Hospital, 💬 WhatsApp, 📍 Get Directions.
- Chat history kept only for the current tab session (sessionStorage in try/catch).

### Behaviour
1. Answers questions about services, doctors, address, timings and vaccination using ONLY the knowledge base.
2. Replies in the language the visitor writes in (English, Marathi, or Marathi typed in English letters).
3. **Guided booking**: asks one at a time for name → phone → doctor or service → preferred date → preferred time. Confirms the summary, then shows a button that opens the pre-filled WhatsApp message.
4. Shows a "Get Directions" button for location questions.
5. Offers "Call Hospital" whenever the visitor needs a human, is unsure, or is upset.

### Safety rules (must be in the system prompt)
- Never diagnose, never name or suggest medicines, never give doses. Give only general information and advise seeing the doctor.
- **Emergency detection runs in the browser BEFORE any API call.** It is keyword-based in English and Marathi, covering severe pain, heavy bleeding (रक्तस्त्राव), labour pains (कळा), water breaking, breathing trouble (श्वास), unconscious (बेशुद्ध), seizure/fits (झटके), high fever in a child (ताप), accident (अपघात), poisoning (विष), burns. On a match, immediately show a red alert card: "Please call +91 94237 38150 now or come to the hospital. We are open 24 hours." with a big Call button. The model also repeats this.
- If the question is outside the hospital's information, say so honestly and offer the phone number.
- Never claim to be human. Never collect information beyond what booking needs.
- Never discuss or hint at foetal sex determination.
- Keep replies short (2–4 sentences), warm and simple.

### Technical
- Frontend calls `/api/chat` only; the Anthropic API key exists only on the server (`ANTHROPIC_API_KEY` environment variable). Never put the key in browser code or in Git.
- Serverless function for **Vercel** (`/api/chat.js`, Node 18+), using the official `@anthropic-ai/sdk`. Model name lives in config (default `claude-haiku-5-5` for speed and low cost; can be switched to `claude-sonnet-5-5`). `max_tokens` around 400.
- Send only the last 10 messages. Validate input length (max 1000 characters). Simple per-IP rate limit. Restrict CORS to the site's own domain.
- System prompt and knowledge base live in `chatbot/knowledge.js`, generated from the main config so hospital details are written in one place only.
- **Fallback**: if `/api/chat` fails or times out (8 seconds), switch silently to a rule-based FAQ bot (keyword matching in English and Marathi) with the same quick replies, booking flow and emergency alert.

---

## 7. Tech stack & folder structure

- HTML + Tailwind CSS (built with the Tailwind CLI, not the CDN, for speed) + vanilla JavaScript (ES modules).
- One config file holds ALL editable content: `src/config/site.config.js`.
- No database. No tracking scripts.

```
sneha-hospital/
├─ PROMPT.md
├─ README.md                  ← setup, run, deploy, how to edit content
├─ package.json
├─ tailwind.config.js
├─ vercel.json
├─ .env.example               ← ANTHROPIC_API_KEY=
├─ .gitignore                 ← includes .env, node_modules
├─ api/
│  └─ chat.js                 ← serverless function (Claude API)
├─ chatbot/
│  ├─ knowledge.js            ← system prompt + knowledge base
│  └─ fallback-rules.js       ← rule-based FAQ bot
├─ src/
│  ├─ index.html
│  ├─ config/site.config.js   ← ALL text, EN + MR, contact, doctors, services, FAQ…
│  ├─ css/input.css
│  ├─ js/ (main.js, i18n.js, render.js, booking.js, chat-widget.js, emergency.js, animations.js)
│  └─ assets/
│     ├─ reference/letterhead.jpg
│     └─ img/ (logo-placeholder.svg, hero-placeholder.webp, doctor-placeholder.webp, og-image.png)
└─ public/ (favicon, robots.txt, sitemap.xml)
```

Mark every placeholder in code with `<!-- PLACEHOLDER: ... -->` or `// PLACEHOLDER:` and list them all in README.md.

---

## 8. Working rules for Claude

- Build in the stages I give you, one at a time. After each stage, start the local preview, check it at 360px, 768px and 1280px widths, fix problems, then summarise what changed.
- Don't invent facts about the hospital (prices, equipment, extra doctors, awards). Use a clearly marked placeholder instead.
- All Marathi text must be natural, simple Marathi (not word-by-word translation). Mark anything you are unsure of with `// MR-REVIEW`.
- Ask me before adding any new library.
