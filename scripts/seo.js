/**
 * SEO files generated from src/config/site.config.js — so hospital details
 * are written in ONE place only.
 *
 * Used by scripts/build.js (writes them into dist/) and scripts/dev.js
 * (serves them on the fly):
 *   - <head> tags: title, description, canonical, hreflang, Open Graph, Twitter,
 *     favicons, Hospital + FAQPage JSON-LD → replaces the SEO block in index.html
 *   - robots.txt, sitemap.xml, site.webmanifest
 *
 * Link-preview bots (WhatsApp, Facebook) don't run JavaScript, which is why
 * these tags are written into the HTML instead of being added by the browser.
 */

const SEO_BLOCK = /<!-- SEO:START[\s\S]*?SEO:END -->/;

const escapeAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON that is safe inside <script>: no "</script>" can appear. */
const safeJson = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');

const fillVars = (text, SITE, lang = 'en') =>
  String(text)
    .replace(/\{phone\}/g, SITE.hospital.phone.display)
    .replace(/\{opd\}/g, SITE.hospital.hours.opd[lang])
    .replace(/\{pcpndt\}/g, SITE.legal.pcpndt[lang])
    .replace(/\{year\}/g, String(new Date().getFullYear()));

function baseUrl(SITE) {
  return String(SITE.settings.siteUrl || '').replace(/\/+$/, '');
}

function hospitalJsonLd(SITE) {
  const h = SITE.hospital;
  const url = baseUrl(SITE) + '/';
  const data = {
    '@context': 'https://schema.org',
    '@type': ['Hospital', 'MedicalClinic'],
    '@id': url + '#hospital',
    name: h.name.en,
    alternateName: [h.name.mr, h.shortName.en],
    slogan: h.tagline.sanskrit,
    description: SITE.seo.description.en,
    url,
    logo: url + 'assets/img/logo-placeholder.svg',
    image: url + SITE.seo.ogImage,
    telephone: '+91-94237-38150',
    address: { '@type': 'PostalAddress', ...h.postalAddress },
    hasMap: h.maps.link,
    isAcceptingNewPatients: true,
    availableLanguage: ['English', 'Marathi'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    medicalSpecialty: ['Obstetric', 'Gynecologic', 'Pediatric'],
    availableService: SITE.services.map((s) => ({ '@type': 'MedicalProcedure', name: s.title.en })),
  };
  if (h.maps.geo && h.maps.geo.lat != null && h.maps.geo.lng != null) {
    data.geo = { '@type': 'GeoCoordinates', latitude: h.maps.geo.lat, longitude: h.maps.geo.lng };
  }
  const social = Object.values(h.social || {}).filter(Boolean);
  if (social.length) data.sameAs = social;
  return data;
}

function faqJsonLd(SITE) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SITE.faq.map((item) => ({
      '@type': 'Question',
      name: item.q.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: fillVars(item.a.en, SITE) + (item.showLegalNotice ? ' ' + SITE.legal.pcpndt.en : ''),
      },
    })),
  };
}

/** The tags that go between <!-- SEO:START --> and <!-- SEO:END --> in index.html. */
export function renderSeoHead(SITE) {
  const url = baseUrl(SITE) + '/';
  const title = SITE.seo.title.en;
  const desc = SITE.seo.description.en;
  const image = url + SITE.seo.ogImage;
  const a = escapeAttr;
  return `<!-- SEO:START — generated from site.config.js by scripts/seo.js. Do not edit here. -->
  <title>${a(title)}</title>
  <meta name="description" content="${a(desc)}">
  <link rel="canonical" href="${a(url)}">
  <link rel="alternate" hreflang="en" href="${a(url)}">
  <link rel="alternate" hreflang="mr" href="${a(url)}?lang=mr">
  <link rel="alternate" hreflang="x-default" href="${a(url)}">
  <meta name="theme-color" content="#A3185A">

  <!-- Favicons (PLACEHOLDER: regenerate with scripts/make-icons.ps1 when the real logo arrives) -->
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <!-- Open Graph (WhatsApp, Facebook link previews) -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${a(SITE.hospital.name.en)}">
  <meta property="og:title" content="${a(title)}">
  <meta property="og:description" content="${a(desc)}">
  <meta property="og:url" content="${a(url)}">
  <meta property="og:image" content="${a(image)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${a(SITE.seo.ogImageAlt)}">
  <meta property="og:locale" content="en_IN">
  <meta property="og:locale:alternate" content="mr_IN">

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${a(title)}">
  <meta name="twitter:description" content="${a(desc)}">
  <meta name="twitter:image" content="${a(image)}">

  <!-- Structured data for Google -->
  <script type="application/ld+json">
${safeJson(hospitalJsonLd(SITE))}
  </script>
  <script type="application/ld+json">
${safeJson(faqJsonLd(SITE))}
  </script>
  <!-- SEO:END -->`;
}

export function injectSeo(html, SITE) {
  if (!SEO_BLOCK.test(html)) throw new Error('index.html is missing the <!-- SEO:START --> … <!-- SEO:END --> block');
  return html.replace(SEO_BLOCK, renderSeoHead(SITE));
}

export function robotsTxt(SITE) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl(SITE)}/sitemap.xml\n`;
}

export function sitemapXml(SITE) {
  const url = baseUrl(SITE) + '/';
  const today = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${url}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${url}"/>
    <xhtml:link rel="alternate" hreflang="mr" href="${url}?lang=mr"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url}"/>
  </url>
</urlset>
`;
}

export function webManifest(SITE) {
  return JSON.stringify(
    {
      name: SITE.hospital.name.en,
      short_name: SITE.hospital.shortName.en,
      description: SITE.seo.description.en,
      start_url: '/',
      display: 'browser',
      background_color: '#FFFFFF',
      theme_color: '#A3185A',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  );
}
