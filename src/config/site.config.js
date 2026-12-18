/* =============================================================================
 *  SNEHA HOSPITAL & MATERNITY HOME — WEBSITE CONTENT FILE
 * =============================================================================
 *
 *  ALL the words, phone numbers, doctors, services and chatbot replies on the
 *  website come from THIS ONE FILE. You do not need to touch any other file
 *  to change the text.
 *
 *  HOW TO EDIT (for non-programmers)
 *  ---------------------------------
 *  1. Most text comes in pairs, one for English and one for Marathi:
 *
 *         title: { en: 'Vaccination', mr: 'लसीकरण' },
 *
 *     Change ONLY the words between the quote marks ' '. Always change both
 *     the English (en) and the Marathi (mr) version.
 *
 *  2. Keep every quote mark ' , comma , and bracket { } [ ] exactly where it
 *     is. A missing comma or quote will stop the website from loading.
 *
 *  3. If your text contains an apostrophe (like  child's ), write it with a
 *     backslash in front:  'child\'s'   — or use the curly ’ instead.
 *
 *  4. Words in curly brackets like {phone}, {name} or {year} are filled in
 *     automatically. Leave them as they are.
 *
 *  5. Lines starting with // are notes for people. The website ignores them.
 *       // PLACEHOLDER  → must be replaced with real information before going live
 *       // MR-REVIEW    → Marathi wording someone should double-check
 *       // CONFIRM      → please confirm this fact with the hospital/doctors
 *
 *  6. After saving, refresh the browser. If the page goes blank, undo your
 *     last change (Ctrl+Z) — usually a quote or comma is missing.
 *
 *  ADDING A SERVICE: copy one whole block in "services" from { to }, paste it
 *  below the last one, give it a new unique id, and change the text.
 * ========================================================================== */

export const SITE = {
  /* ---------------------------------------------------------------------------
   *  1. GENERAL SETTINGS
   * ------------------------------------------------------------------------- */
  settings: {
    defaultLanguage: 'en', // 'en' or 'mr'
    showGaneshLine: false, // true = show "॥ श्री गणेशाय नमः ॥" above the header
    // PLACEHOLDER: replace with the real website address once the domain is bought
    siteUrl: 'https://snehahospital.example',
  },

  /* ---------------------------------------------------------------------------
   *  SEARCH ENGINES — page title shown in the browser tab and on Google
   * ------------------------------------------------------------------------- */
  seo: {
    title: {
      en: 'Sneha Hospital & Maternity Home, Manwat | 24-Hour Maternity & Child Care',
      mr: 'स्नेहा हॉस्पिटल व प्रसुति गृह, मानवत | २४ तास प्रसूती व बाल संगोपन',
    },
    // Shown under the title in Google results and in WhatsApp/Facebook link previews (keep under ~160 characters)
    description: {
      en: '24-hour maternity home, women’s health, child care and vaccination in Manwat, Parbhani. Call +91 94237 38150 or book on WhatsApp.',
      mr: 'मानवत, परभणी येथे २४ तास प्रसुतिगृह, स्त्रीरोग, बालरोग उपचार व लसीकरण. +91 94237 38150 वर फोन करा किंवा व्हॉट्सॲपवर अपॉइंटमेंट घ्या.',
    },
    // PLACEHOLDER: replace with a real photo-based image (1200×630) when available
    ogImage: 'assets/img/og-image.jpg',
    ogImageAlt: 'Sneha Hospital & Maternity Home, Manwat — 24-hour maternity and child care',
  },

  /* ---------------------------------------------------------------------------
   *  2. HOSPITAL DETAILS
   * ------------------------------------------------------------------------- */
  hospital: {
    name: {
      en: 'Sneha Hospital & Maternity Home',
      mr: 'स्नेहा हॉस्पिटल व प्रसुति गृह', // MR-REVIEW: standard spelling is "प्रसूतिगृह"; kept as confirmed
    },
    shortName: { en: 'Sneha Hospital', mr: 'स्नेहा हॉस्पिटल' },
    tagline: {
      sanskrit: 'सर्वे सन्तु निरामया:',
      en: 'Sarve Santu Niramaya — May all be free from illness',
      mr: 'सर्वजण निरोगी राहोत', // MR-REVIEW
    },
    ganeshLine: '॥ श्री गणेशाय नमः ॥',

    phone: {
      display: '+91 94237 38150',
      tel: 'tel:+919423738150',
    },
    whatsapp: {
      number: '919423738150', // country code + number, no + or spaces
      link: 'https://wa.me/919423738150',
    },

    address: {
      en: 'Near New Bus Stand, Palodi Road, Manwat, Dist. Parbhani, Maharashtra 431509',
      mr: 'नवीन बस स्टॅंड जवळ, पालोदी रोड, मानवत, ता. मानवत, जि. परभणी - ४३१५०९',
    },
    city: { en: 'Manwat', mr: 'मानवत' },
    // The same address split into parts, for Google (search results and Maps)
    postalAddress: {
      streetAddress: 'Near New Bus Stand, Palodi Road',
      addressLocality: 'Manwat',
      addressRegion: 'Maharashtra',
      postalCode: '431509',
      addressCountry: 'IN',
    },

    maps: {
      link: 'https://maps.app.goo.gl/5ptvjwSECs4MJBZc7',
      // PLACEHOLDER: paste the "Embed a map" src URL from Google Maps (Share → Embed a map).
      // Until then, the map is shown using a search for the address.
      embedUrl:
        'https://www.google.com/maps?q=Near+New+Bus+Stand,+Palodi+Road,+Manwat,+Parbhani,+Maharashtra+431509&output=embed',
      // PLACEHOLDER: exact latitude/longitude of the hospital (used for Google search results).
      geo: { lat: null, lng: null },
    },

    hours: {
      emergency: {
        en: 'Emergency & delivery: open 24 hours, all 7 days',
        mr: 'आपत्कालीन सेवा व प्रसूती: २४ तास, आठवड्याचे सातही दिवस',
      },
      // PLACEHOLDER — CONFIRM: real OPD timings, e.g. "Mon–Sat: 10 am – 2 pm and 5 pm – 9 pm"
      opd: {
        en: 'OPD timings: please call to confirm',
        mr: 'ओपीडीची वेळ: कृपया फोन करून खात्री करा',
      },
    },

    // PLACEHOLDER: add real social-media links, or leave '' to hide an icon
    social: {
      facebook: '',
      instagram: '',
      youtube: '',
    },
  },

  /* ---------------------------------------------------------------------------
   *  3. LEGAL NOTICE (required because sonography is offered — do not remove)
   * ------------------------------------------------------------------------- */
  legal: {
    pcpndt: {
      en: 'Sex determination of the foetus is not done here. It is a punishable offence under the PCPNDT Act.',
      mr: 'येथे गर्भलिंग निदान केले जात नाही. गर्भलिंग निदान हा PCPNDT कायद्यानुसार दंडनीय गुन्हा आहे.',
    },
  },

  /* ---------------------------------------------------------------------------
   *  4. DOCTORS  — CONFIRM: doctors must approve names, degrees, specialities
   *               and registration numbers before going live.
   * ------------------------------------------------------------------------- */
  doctors: [
    {
      id: 'dr-s-chevale',
      name: { en: 'Dr. (Mrs.) S. D. Chevale', mr: 'डॉ. सौ. एस. डी. चेवले' },
      degree: { en: 'BAMS (Amravati)', mr: 'बी.ए.एम.एस. (अमरावती)' },
      speciality: {
        en: 'Obstetrics & gynaecology',
        mr: 'प्रसुतिशास्त्र व स्त्रीरोग चिकित्सक',
      },
      regNo: 'I-42428-A-1',
      // PLACEHOLDER: replace with a real photo (with permission), e.g. assets/img/dr-s-chevale.webp
      photo: 'assets/img/doctor-placeholder.svg',
    },
    {
      id: 'dr-d-chevale',
      name: { en: 'Dr. D. R. Chevale', mr: 'डॉ. डी. आर. चेवले' },
      degree: { en: 'BAMS (Nagpur)', mr: 'बी.ए.एम.एस. (नागपुर)' },
      speciality: {
        en: 'Child care & general physician',
        mr: 'बालरोग व जनरल फिजिशियन',
      },
      regNo: 'I-31397-A-1',
      // PLACEHOLDER: replace with a real photo (with permission), e.g. assets/img/dr-d-chevale.webp
      photo: 'assets/img/doctor-placeholder.svg',
    },
  ],

  /* ---------------------------------------------------------------------------
   *  5. SERVICES — from the letterhead "उपलब्ध सुविधा" list.
   *     icon: name of the line icon (see js/render.js for the list of icons).
   *     showLegalNotice: true = show the PCPNDT notice in this service's popup.
   *     General information only — no medical claims.
   * ------------------------------------------------------------------------- */
  services: [
    {
      id: 'doppler',
      icon: 'doppler',
      showLegalNotice: true,
      title: { en: 'Doppler / Sonography', mr: 'डॉप्लर / सोनोग्राफी' },
      summary: {
        en: 'Doppler and sonography check-ups during pregnancy, as advised by the doctor.',
        mr: 'डॉक्टरांच्या सल्ल्याने गरोदरपणात डॉप्लर व सोनोग्राफी तपासणी.',
      },
      details: {
        en: 'Doppler and sonography are painless scans that use sound waves. During pregnancy, the doctor may advise them to check the baby’s heartbeat, growth and well-being. Please bring your earlier reports and the doctor’s advice slip.',
        mr: 'डॉप्लर व सोनोग्राफी या ध्वनिलहरींच्या साहाय्याने केल्या जाणाऱ्या वेदनारहित तपासण्या आहेत. गरोदरपणात बाळाचे ठोके, वाढ आणि तब्येत पाहण्यासाठी डॉक्टर या तपासण्या सांगू शकतात. येताना आधीचे रिपोर्ट आणि डॉक्टरांची चिठ्ठी सोबत आणा.',
      },
    },
    {
      id: 'pregnancy-care',
      icon: 'pregnancy',
      title: {
        en: 'Pre & post-natal check-up and care',
        mr: 'प्रसुति पूर्व व पश्चात तपासणी व उपचार',
      },
      summary: {
        en: 'Regular check-ups and care for the mother before and after delivery.',
        mr: 'प्रसूतीपूर्वी व प्रसूतीनंतर आईची नियमित तपासणी व काळजी.',
      },
      details: {
        en: 'Regular check-ups during pregnancy help the doctor keep an eye on the health of mother and baby. After delivery, follow-up visits look at the mother’s recovery, feeding and general health. Bring your pregnancy card and old reports to every visit.',
        mr: 'गरोदरपणात नियमित तपासणी केल्याने आई व बाळाच्या तब्येतीवर डॉक्टरांचे लक्ष राहते. प्रसूतीनंतरच्या तपासणीत आईची तब्येत, बाळाला दूध पाजणे आणि एकूण आरोग्य पाहिले जाते. प्रत्येक भेटीला गरोदरपणाचे कार्ड व जुने रिपोर्ट सोबत आणा.',
      },
    },
    {
      id: 'maternity-home',
      icon: 'maternity',
      title: { en: 'Maternity home / delivery', mr: 'प्रसुतिगृह' },
      summary: {
        en: 'A caring place for childbirth, with service 24 hours a day.',
        mr: 'बाळंतपणासाठी आपुलकीने काळजी घेणारे ठिकाण — २४ तास सेवा.',
      },
      details: {
        en: 'Our maternity home is open 24 hours for delivery. The doctor will talk to you about your delivery plan during your pregnancy check-ups. If labour pains start or your water breaks, call us right away and come to the hospital.',
        mr: 'आमचे प्रसुतिगृह बाळंतपणासाठी २४ तास सुरू असते. गरोदरपणातील तपासणीच्या वेळी डॉक्टर तुमच्याशी प्रसूतीच्या नियोजनाबद्दल बोलतील. कळा सुरू झाल्या किंवा पाणी गेले, तर लगेच फोन करा आणि दवाखान्यात या.',
      },
    },
    {
      id: 'contraception',
      icon: 'counselling',
      title: { en: 'Contraception counselling', mr: 'गर्भनिरोधक सल्ला' },
      summary: {
        en: 'Private advice on family-planning methods that suit you.',
        mr: 'तुमच्यासाठी योग्य कुटुंब नियोजन पद्धतीबद्दल खासगी सल्ला.',
      },
      details: {
        en: 'The doctor explains the different family-planning methods in simple words and helps you and your partner choose what suits you. Your conversation is kept private.',
        mr: 'डॉक्टर कुटुंब नियोजनाच्या विविध पद्धती सोप्या भाषेत समजावून सांगतात आणि तुम्हा दोघांना योग्य पद्धत निवडण्यास मदत करतात. तुमची माहिती गोपनीय ठेवली जाते.',
      },
    },
    {
      id: 'discharge-bleeding',
      icon: 'womens-health',
      title: {
        en: 'White discharge & abnormal bleeding treatment',
        mr: 'पांढरा पदर व रक्त पदर',
      },
      summary: {
        en: 'Check-up and treatment for white discharge and irregular or heavy bleeding.',
        mr: 'पांढरा पदर तसेच अनियमित किंवा जास्त रक्तस्रावासाठी तपासणी व उपचार.',
      },
      details: {
        en: 'Changes in discharge or bleeding between periods are common concerns, and there is no need to feel shy about them. The doctor will examine you privately and advise treatment. If bleeding is very heavy, call the hospital at once.',
        mr: 'पांढरा पदर किंवा पाळीच्या मध्येच रक्तस्राव होणे या सामान्य तक्रारी आहेत, त्याबद्दल संकोच करू नका. डॉक्टर खासगीत तपासणी करून उपचार सांगतील. रक्तस्राव खूप जास्त होत असेल तर लगेच दवाखान्यात फोन करा.',
      },
    },
    {
      id: 'copper-t',
      icon: 'copper-t',
      title: { en: 'Copper-T insertion & removal', mr: 'तांबी बसविणे व काढणे' },
      summary: {
        en: 'Copper-T fitting and removal by the doctor, with guidance.',
        mr: 'डॉक्टरांकडून तांबी बसवणे व काढणे, योग्य मार्गदर्शनासह.',
      },
      details: {
        en: 'Copper-T is a long-acting family-planning method. The doctor will first check whether it suits you, then fit or remove it at the hospital and tell you when to come back for a follow-up check.',
        mr: 'तांबी ही दीर्घकाळ उपयोगी पडणारी कुटुंब नियोजनाची पद्धत आहे. ती तुम्हाला योग्य आहे का हे डॉक्टर आधी तपासतात, मग दवाखान्यातच बसवतात किंवा काढतात आणि पुढील तपासणीला कधी यायचे ते सांगतात.',
      },
    },
    {
      id: 'infertility',
      icon: 'couple',
      title: { en: 'Infertility treatment', mr: 'वंध्यत्व निवारण' },
      summary: {
        en: 'Guidance and treatment for couples trying to have a baby.',
        mr: 'मूल होण्यासाठी प्रयत्न करणाऱ्या जोडप्यांना मार्गदर्शन व उपचार.',
      },
      details: {
        en: 'If you have been trying for a baby without success, the doctor will talk with both partners, suggest the right tests and explain the treatment options. Every couple is different, so please book a consultation.',
        mr: 'बराच काळ प्रयत्न करूनही गर्भधारणा होत नसेल, तर डॉक्टर पती-पत्नी दोघांशी बोलून आवश्यक तपासण्या सुचवतात आणि उपचारांचे पर्याय समजावून सांगतात. प्रत्येक जोडप्याची परिस्थिती वेगळी असते, म्हणून कृपया भेटीची वेळ घ्या.',
      },
    },
    {
      id: 'breast-care',
      icon: 'breast-care',
      title: { en: 'Breast disorder treatment', mr: 'स्तनांच्या विकारांवर उपचार' },
      summary: {
        en: 'Check-up for breast pain, lumps or feeding problems.',
        mr: 'स्तनात दुखणे, गाठ किंवा दूध पाजताना येणाऱ्या अडचणींसाठी तपासणी.',
      },
      details: {
        en: 'Pain, swelling, a lump or problems while breastfeeding should be checked by a doctor. The doctor will examine you privately and advise treatment or further tests if needed.',
        mr: 'स्तनात दुखणे, सूज, गाठ किंवा बाळाला दूध पाजताना त्रास होत असेल तर डॉक्टरांकडून तपासणी करून घ्या. डॉक्टर खासगीत तपासणी करून उपचार किंवा गरज असल्यास पुढील तपासण्या सांगतील.',
      },
    },
    {
      id: 'nebulizer',
      icon: 'nebulizer',
      title: { en: 'Nebulizer (asthma)', mr: 'नेब्युलायजर (दमा)' },
      summary: {
        en: 'Nebulizer treatment for breathing difficulty and asthma.',
        mr: 'दम लागणे व दम्यासाठी नेब्युलायजर उपचार.',
      },
      details: {
        en: 'A nebulizer turns the medicine prescribed by the doctor into a fine mist that is breathed in through a mask. It is available for children and adults. If someone is struggling to breathe, call us and come immediately.',
        mr: 'नेब्युलायजरमुळे डॉक्टरांनी दिलेले औषध बारीक वाफेसारखे होऊन मास्कद्वारे श्वासावाटे घेतले जाते. ही सुविधा लहान मुले व मोठ्यांसाठी उपलब्ध आहे. कोणाला श्वास घ्यायला खूप त्रास होत असेल तर लगेच फोन करा आणि दवाखान्यात या.',
      },
    },
    {
      id: 'cautery',
      icon: 'cautery',
      title: {
        en: 'Cautery for corns, warts & moles',
        mr: 'क्वाटरी — खुरूप, मोड व मस काढणे', // MR-REVIEW: letterhead spells "क्वाटरी"; standard is "कॉटरी"
      },
      summary: {
        en: 'Removal of corns, warts and moles using cautery.',
        mr: 'क्वाटरीने खुरूप, मोड व मस काढणे.',
      },
      details: {
        en: 'Cautery is a small procedure that uses controlled heat to remove corns, warts and some moles. The doctor will first examine the spot and tell you whether cautery is suitable and how to care for it afterwards.',
        mr: 'क्वाटरी ही नियंत्रित उष्णतेने खुरूप, मोड आणि काही मस काढण्याची छोटी प्रक्रिया आहे. डॉक्टर आधी ती जागा तपासून क्वाटरी योग्य आहे का आणि नंतर काय काळजी घ्यायची ते सांगतात.',
      },
    },
    {
      id: 'vaccination',
      icon: 'vaccine',
      title: { en: 'Vaccination', mr: 'लसीकरण' },
      summary: {
        en: 'Vaccines for babies and children as per the national schedule.',
        mr: 'राष्ट्रीय वेळापत्रकानुसार बाळांचे व मुलांचे लसीकरण.',
      },
      details: {
        en: 'Vaccines protect children from serious diseases. Bring your child’s vaccination card to every visit so the doctor can check which vaccine is due. See the vaccination guide on this page for the general schedule.',
        mr: 'लसी मुलांचे गंभीर आजारांपासून संरक्षण करतात. कोणती लस बाकी आहे हे डॉक्टरांना पाहता यावे म्हणून प्रत्येक वेळी बाळाचे लसीकरण कार्ड सोबत आणा. सर्वसाधारण वेळापत्रक या पानावरील लसीकरण मार्गदर्शकात पाहा.',
      },
    },
    {
      id: 'piles',
      icon: 'piles',
      title: { en: 'Piles diagnosis & treatment', mr: 'मुळव्याध निदान व उपचार' },
      summary: {
        en: 'Check-up and treatment for piles.',
        mr: 'मुळव्याधीची तपासणी व उपचार.',
      },
      details: {
        en: 'Pain, itching or bleeding while passing stool can be signs of piles, and there is nothing to be embarrassed about. The doctor will examine you privately, find the cause and explain the treatment.',
        mr: 'शौचाच्या वेळी दुखणे, खाज किंवा रक्त पडणे ही मुळव्याधीची लक्षणे असू शकतात, त्याबद्दल लाज बाळगू नका. डॉक्टर खासगीत तपासणी करून कारण शोधतात आणि उपचार समजावून सांगतात.',
      },
    },
    {
      id: 'paediatrics',
      icon: 'child',
      title: { en: 'Paediatric care', mr: 'बालरोग उपचार' },
      summary: {
        en: 'Care for babies and children — fever, cough, growth and more.',
        mr: 'बाळे व लहान मुलांसाठी उपचार — ताप, खोकला, वाढ आणि इतर तक्रारी.',
      },
      details: {
        en: 'From newborns to teenagers, the doctor checks common illnesses like fever, cough, cold and stomach upsets, and keeps an eye on your child’s growth. If a child has a high fever, a fit or trouble breathing, call us immediately.',
        mr: 'नवजात बाळापासून मोठ्या मुलांपर्यंत ताप, सर्दी-खोकला, पोटाचे त्रास अशा नेहमीच्या आजारांची तपासणी डॉक्टर करतात आणि बाळाच्या वाढीवरही लक्ष ठेवतात. मुलाला खूप ताप, झटके किंवा श्वास घ्यायला त्रास असेल तर लगेच फोन करा.',
      },
    },
    {
      id: 'general-medicine',
      icon: 'stethoscope',
      title: { en: 'General medicine', mr: 'जनरल फिजिशियन' },
      summary: {
        en: 'Check-up and treatment for everyday illnesses in adults.',
        mr: 'मोठ्यांच्या नेहमीच्या आजारांची तपासणी व उपचार.',
      },
      details: {
        en: 'For fever, cough, body ache, weakness and other everyday health problems, you can consult the doctor. The doctor will examine you and suggest tests if needed.',
        mr: 'ताप, खोकला, अंगदुखी, अशक्तपणा आणि इतर नेहमीच्या तक्रारींसाठी डॉक्टरांचा सल्ला घेऊ शकता. डॉक्टर तपासणी करून गरज असल्यास पुढील तपासण्या सुचवतात.',
      },
    },
  ],

  /* ---------------------------------------------------------------------------
   *  6. MATERNITY & CHILD CARE SECTION
   * ------------------------------------------------------------------------- */
  maternity: {
    highlights: [
      {
        icon: 'pregnancy',
        title: { en: 'Pregnancy care', mr: 'गरोदरपणातील काळजी' },
        text: {
          en: 'Regular check-ups, Doppler/sonography as advised, and simple guidance for every month of your pregnancy.',
          mr: 'नियमित तपासणी, गरजेनुसार डॉप्लर/सोनोग्राफी आणि गरोदरपणाच्या प्रत्येक महिन्यासाठी सोपे मार्गदर्शन.',
        },
      },
      {
        icon: 'maternity',
        title: { en: 'Safe delivery', mr: 'सुरक्षित प्रसूती' },
        text: {
          en: 'Our maternity home is open 24 hours, so you can come in whenever labour begins.',
          mr: 'आमचे प्रसुतिगृह २४ तास सुरू असते, त्यामुळे कळा सुरू झाल्यावर केव्हाही येऊ शकता.',
        },
      },
      {
        icon: 'child',
        title: { en: 'Newborn care', mr: 'नवजात बाळाची काळजी' },
        text: {
          en: 'Check-ups for your baby, help with feeding, and vaccination from birth onwards.',
          mr: 'बाळाची तपासणी, दूध पाजण्याबद्दल मदत आणि जन्मापासून लसीकरण.',
        },
      },
    ],
  },

  /* ---------------------------------------------------------------------------
   *  7. VACCINATION TIMELINE
   *     DOCTOR TO REVIEW — based on India's Universal Immunization Programme
   *     (National Immunization Schedule). Some vaccines (e.g. JE) are given only
   *     in certain districts, and the schedule is updated from time to time.
   * ------------------------------------------------------------------------- */
  vaccination: {
    note: {
      en: 'General guide — please confirm your child’s schedule with the doctor.',
      mr: 'सर्वसाधारण माहिती — तुमच्या बाळाचे वेळापत्रक डॉक्टरांकडून नक्की करून घ्या.',
    },
    schedule: [
      {
        age: { en: 'At birth', mr: 'जन्मतः' },
        vaccines: {
          en: 'BCG, OPV-0 (polio drops), Hepatitis B (birth dose)',
          mr: 'बीसीजी, ओपीव्ही-० (पोलिओ डोस), हिपॅटायटिस बी (जन्मावेळचा डोस)',
        },
      },
      {
        age: { en: '6 weeks', mr: '६ आठवडे' },
        vaccines: {
          en: 'OPV-1, Pentavalent-1, Rotavirus-1, fIPV-1, PCV-1',
          mr: 'ओपीव्ही-१, पेंटाव्हॅलंट-१, रोटाव्हायरस-१, एफआयपीव्ही-१, पीसीव्ही-१',
        },
      },
      {
        age: { en: '10 weeks', mr: '१० आठवडे' },
        vaccines: {
          en: 'OPV-2, Pentavalent-2, Rotavirus-2',
          mr: 'ओपीव्ही-२, पेंटाव्हॅलंट-२, रोटाव्हायरस-२',
        },
      },
      {
        age: { en: '14 weeks', mr: '१४ आठवडे' },
        vaccines: {
          en: 'OPV-3, Pentavalent-3, Rotavirus-3, fIPV-2, PCV-2',
          mr: 'ओपीव्ही-३, पेंटाव्हॅलंट-३, रोटाव्हायरस-३, एफआयपीव्ही-२, पीसीव्ही-२',
        },
      },
      {
        age: { en: '9 months', mr: '९ महिने' },
        vaccines: {
          en: 'MR-1 (measles-rubella), PCV booster, Vitamin A (1st dose), JE-1*, fIPV-3*',
          mr: 'एमआर-१ (गोवर-रुबेला), पीसीव्ही बूस्टर, जीवनसत्त्व अ (पहिला डोस), जेई-१*, एफआयपीव्ही-३*',
        },
      },
      {
        age: { en: '16–24 months', mr: '१६–२४ महिने' },
        vaccines: {
          en: 'MR-2, DPT booster-1, OPV booster, JE-2*, Vitamin A (then every 6 months till 5 years)',
          mr: 'एमआर-२, डीपीटी बूस्टर-१, ओपीव्ही बूस्टर, जेई-२*, जीवनसत्त्व अ (नंतर ५ वर्षांपर्यंत दर ६ महिन्यांनी)',
        },
      },
      {
        age: { en: '5–6 years', mr: '५–६ वर्षे' },
        vaccines: { en: 'DPT booster-2', mr: 'डीपीटी बूस्टर-२' },
      },
      {
        age: { en: '10 & 16 years', mr: '१० व १६ वर्षे' },
        vaccines: { en: 'Td (tetanus & diphtheria)', mr: 'टीडी (धनुर्वात व घटसर्प)' },
      },
    ],
    footnote: {
      en: '* Only in districts/states where it is part of the programme.',
      mr: '* फक्त ज्या जिल्ह्यांत/राज्यांत ही लस कार्यक्रमात आहे तिथेच.',
    },
  },

  /* ---------------------------------------------------------------------------
   *  8. WHY CHOOSE US
   * ------------------------------------------------------------------------- */
  whyUs: {
    // PLACEHOLDER: replace these numbers with real figures from the hospital
    counters: [
      { value: 15, suffix: '+', label: { en: 'Years of service', mr: 'वर्षांची सेवा' } },
      { value: 10000, suffix: '+', label: { en: 'Patients treated', mr: 'रुग्णांवर उपचार' } },
      { value: 2000, suffix: '+', label: { en: 'Deliveries', mr: 'प्रसूती' } },
    ],
    features: [
      {
        icon: 'clock',
        title: { en: '24-hour service', mr: '२४ तास सेवा' },
        text: {
          en: 'Emergency and delivery care, day and night, all 7 days.',
          mr: 'आपत्कालीन सेवा व प्रसूती — दिवस-रात्र, आठवड्याचे सातही दिवस.',
        },
      },
      {
        icon: 'stethoscope',
        title: { en: 'Experienced doctors', mr: 'अनुभवी डॉक्टर' },
        text: {
          en: 'Women’s health, maternity, child care and general medicine under one roof.',
          mr: 'स्त्रीरोग, प्रसूती, बालरोग आणि जनरल उपचार एकाच ठिकाणी.',
        },
      },
      {
        icon: 'maternity',
        title: { en: 'Maternity home', mr: 'प्रसुतिगृह' },
        text: {
          en: 'Care for mother and baby from pregnancy to delivery and after.',
          mr: 'गरोदरपणापासून प्रसूतीपर्यंत आणि त्यानंतरही आई व बाळाची काळजी.',
        },
      },
      {
        icon: 'heart',
        // CONFIRM: the hospital is happy to describe its fees as affordable
        title: { en: 'Affordable care', mr: 'परवडणारे उपचार' },
        text: {
          en: 'Honest advice and fair charges for every family.',
          mr: 'प्रत्येक कुटुंबासाठी प्रामाणिक सल्ला आणि योग्य दर.',
        },
      },
    ],
  },

  /* ---------------------------------------------------------------------------
   *  9. TESTIMONIALS
   *     SAMPLE — replace with real patient feedback (with permission).
   *     While "sample: true", the website shows a small "Sample" label on the card.
   *     Set it to false only for REAL feedback.
   * ------------------------------------------------------------------------- */
  testimonials: [
    {
      sample: true,
      name: { en: 'A new mother, Manwat', mr: 'एक नवमाता, मानवत' },
      text: {
        en: 'The doctor and staff took good care of me during my delivery. They explained everything calmly.',
        mr: 'बाळंतपणाच्या वेळी डॉक्टर आणि कर्मचाऱ्यांनी माझी चांगली काळजी घेतली. सगळं शांतपणे समजावून सांगितलं.',
      },
    },
    {
      sample: true,
      name: { en: 'A parent, Manwat', mr: 'एक पालक, मानवत' },
      text: {
        en: 'We bring our children here for vaccination. The doctor is patient and reminds us of the next dose.',
        mr: 'आम्ही मुलांना लसीकरणासाठी इथेच आणतो. डॉक्टर शांतपणे तपासतात आणि पुढच्या डोसची आठवण करून देतात.',
      },
    },
    {
      sample: true,
      name: { en: 'A patient from a nearby village', mr: 'जवळच्या गावातील एक रुग्ण' },
      text: {
        en: 'We came at night in an emergency and were seen immediately. Thank you for the quick help.',
        mr: 'रात्री आपत्कालीन परिस्थितीत आलो तरी लगेच तपासणी झाली. वेळेवर मदत केल्याबद्दल धन्यवाद.',
      },
    },
    {
      sample: true,
      name: { en: 'A family, Parbhani district', mr: 'एक कुटुंब, परभणी जिल्हा' },
      text: {
        en: 'Clean hospital, caring doctors and fair charges. Booking on WhatsApp was very easy.',
        mr: 'स्वच्छ दवाखाना, काळजी घेणारे डॉक्टर आणि योग्य दर. व्हॉट्सॲपवर अपॉइंटमेंट घेणं खूप सोपं होतं.',
      },
    },
  ],

  /* ---------------------------------------------------------------------------
   *  10. FAQ  — {phone}, {opd} and {pcpndt} are filled in automatically
   * ------------------------------------------------------------------------- */
  faq: [
    {
      q: { en: 'What are your timings?', mr: 'दवाखान्याची वेळ काय आहे?' },
      a: {
        en: 'Emergency and delivery services are open 24 hours, all 7 days. {opd}',
        mr: 'आपत्कालीन सेवा व प्रसूती २४ तास, आठवड्याचे सातही दिवस सुरू असते. {opd}',
      },
    },
    {
      q: { en: 'Can I come in an emergency at night?', mr: 'रात्री आपत्कालीन परिस्थितीत येऊ शकतो का?' },
      a: {
        en: 'Yes. We are open 24 hours. In an emergency, call {phone} and come straight to the hospital.',
        mr: 'हो. आम्ही २४ तास सुरू असतो. आपत्कालीन परिस्थितीत {phone} वर फोन करा आणि थेट दवाखान्यात या.',
      },
    },
    {
      q: { en: 'Can I come for delivery at any time?', mr: 'प्रसूतीसाठी केव्हाही येऊ शकतो का?' },
      a: {
        en: 'Yes, our maternity home is open 24 hours. It is best to have your pregnancy check-ups with us so the doctor knows your history. When labour pains start, call us and come in.',
        mr: 'हो, आमचे प्रसुतिगृह २४ तास सुरू असते. गरोदरपणातील तपासण्या इथेच केल्यास डॉक्टरांना तुमची पूर्ण माहिती असते. कळा सुरू झाल्या की फोन करा आणि दवाखान्यात या.',
      },
    },
    {
      q: { en: 'How do I book an appointment?', mr: 'अपॉइंटमेंट कशी घ्यायची?' },
      a: {
        en: 'Fill in the appointment form on this page or chat with Sneha Assistant. Both open WhatsApp with your details ready to send. You can also call {phone}.',
        mr: 'या पानावरील अपॉइंटमेंट फॉर्म भरा किंवा स्नेहा असिस्टंटशी चॅट करा. दोन्हीमध्ये तुमची माहिती भरलेला व्हॉट्सॲप मेसेज तयार होतो. तुम्ही {phone} वर फोनही करू शकता.',
      },
    },
    {
      q: { en: 'Do you vaccinate babies and children?', mr: 'बाळांचे व मुलांचे लसीकरण होते का?' },
      a: {
        en: 'Yes. Please bring your child’s vaccination card. See the vaccination guide on this page, and confirm the schedule with the doctor.',
        mr: 'हो. कृपया बाळाचे लसीकरण कार्ड सोबत आणा. या पानावरील लसीकरण मार्गदर्शक पाहा आणि वेळापत्रक डॉक्टरांकडून नक्की करून घ्या.',
      },
    },
    {
      q: {
        en: 'Can sonography tell whether the baby is a boy or a girl?',
        mr: 'सोनोग्राफीत मुलगा आहे की मुलगी हे सांगता येईल का?',
      },
      // The PCPNDT notice is shown below this answer in BOTH languages (legal requirement)
      showLegalNotice: true,
      a: {
        en: 'No. We never tell or hint at the sex of the baby.',
        mr: 'नाही. आम्ही बाळाचे लिंग कधीही सांगत नाही किंवा त्याबद्दल सूचनाही देत नाही.',
      },
    },
    {
      q: { en: 'What should I bring for my visit?', mr: 'तपासणीला येताना काय आणावे?' },
      a: {
        en: 'Bring old prescriptions and reports, your pregnancy card or your child’s vaccination card if you have one, and a phone number we can reach you on.',
        mr: 'जुन्या चिठ्ठ्या व रिपोर्ट, असल्यास गरोदरपणाचे कार्ड किंवा बाळाचे लसीकरण कार्ड आणि संपर्कासाठी फोन नंबर सोबत आणा.',
      },
    },
    {
      q: { en: 'How can I pay?', mr: 'पैसे कसे भरता येतील?' },
      // PLACEHOLDER — CONFIRM: payment methods (cash / UPI / card) and any insurance or government schemes
      a: {
        en: 'Please call us at {phone} for details about fees and payment options.',
        mr: 'फी व पैसे भरण्याच्या पद्धतींबद्दल माहितीसाठी कृपया {phone} वर फोन करा.',
      },
    },
    {
      q: { en: 'Where is the hospital?', mr: 'दवाखाना कुठे आहे?' },
      // PLACEHOLDER — CONFIRM: add a line about parking if available
      a: {
        en: 'We are near the New Bus Stand on Palodi Road, Manwat. Tap “Get Directions” in the Contact section to open Google Maps.',
        mr: 'आम्ही मानवत येथे पालोदी रोडवर, नवीन बस स्टॅंडजवळ आहोत. Google Maps उघडण्यासाठी संपर्क विभागातील “मार्ग पहा” बटण दाबा.',
      },
    },
    {
      q: { en: 'Who are the doctors?', mr: 'डॉक्टर कोण आहेत?' },
      a: {
        en: 'Dr. (Mrs.) S. D. Chevale — obstetrics & gynaecology, and Dr. D. R. Chevale — child care & general physician.',
        mr: 'डॉ. सौ. एस. डी. चेवले — प्रसुतिशास्त्र व स्त्रीरोग चिकित्सक, आणि डॉ. डी. आर. चेवले — बालरोग व जनरल फिजिशियन.',
      },
    },
  ],

  /* ---------------------------------------------------------------------------
   *  11. APPOINTMENT FORM
   * ------------------------------------------------------------------------- */
  booking: {
    // PLACEHOLDER — CONFIRM: match these slots to the real OPD timings
    timeSlots: [
      { id: 'morning', label: { en: 'Morning', mr: 'सकाळी' } },
      { id: 'afternoon', label: { en: 'Afternoon', mr: 'दुपारी' } },
      { id: 'evening', label: { en: 'Evening', mr: 'संध्याकाळी' } },
      { id: 'any', label: { en: 'Any time', mr: 'केव्हाही' } },
    ],
    labels: {
      name: { en: 'Patient’s name', mr: 'रुग्णाचे नाव' },
      phone: { en: 'Mobile number', mr: 'मोबाईल नंबर' },
      age: { en: 'Age', mr: 'वय' },
      doctor: { en: 'Doctor', mr: 'डॉक्टर' },
      service: { en: 'Service', mr: 'सेवा' },
      date: { en: 'Preferred date', mr: 'पसंतीची तारीख' },
      time: { en: 'Preferred time', mr: 'पसंतीची वेळ' },
      message: { en: 'Message (optional)', mr: 'संदेश (ऐच्छिक)' },
      submit: { en: 'Send on WhatsApp', mr: 'व्हॉट्सॲपवर पाठवा' },
    },
    placeholders: {
      name: { en: 'Full name', mr: 'पूर्ण नाव' },
      phone: { en: '10-digit mobile number', mr: '१० अंकी मोबाईल नंबर' },
      age: { en: 'Age in years', mr: 'वय (वर्षे)' },
      message: { en: 'Anything you would like the doctor to know', mr: 'डॉक्टरांना सांगायचे असल्यास लिहा' },
    },
    options: {
      anyDoctor: { en: 'Any doctor', mr: 'कोणतेही डॉक्टर' },
      chooseService: { en: 'Choose a service', mr: 'सेवा निवडा' },
      chooseTime: { en: 'Choose a time', mr: 'वेळ निवडा' },
    },
    errors: {
      required: { en: 'Please fill in this field.', mr: 'कृपया ही माहिती भरा.' },
      name: { en: 'Please enter the patient’s name.', mr: 'कृपया रुग्णाचे नाव लिहा.' },
      phone: {
        en: 'Please enter a valid 10-digit mobile number (starting with 6, 7, 8 or 9).',
        mr: 'कृपया ६, ७, ८ किंवा ९ ने सुरू होणारा योग्य १० अंकी मोबाईल नंबर लिहा.',
      },
      age: { en: 'Please enter an age between 0 and 120.', mr: 'कृपया ० ते १२० दरम्यान वय लिहा.' },
      date: { en: 'Please choose today or a later date.', mr: 'कृपया आजची किंवा पुढची तारीख निवडा.' },
      time: { en: 'Please choose a time.', mr: 'कृपया वेळ निवडा.' },
    },
    steps: [
      { en: 'Fill in the form', mr: 'फॉर्म भरा' },
      { en: 'WhatsApp opens with your details ready', mr: 'तुमची माहिती भरून व्हॉट्सॲप उघडेल' },
      { en: 'Press Send — we will confirm your time', mr: 'Send दाबा — आम्ही वेळ नक्की करून कळवू' },
    ],
    callInstead: {
      title: { en: 'Prefer to talk?', mr: 'फोनवर बोलायचे आहे?' },
      text: { en: 'Call us any time — we are open 24 hours.', mr: 'केव्हाही फोन करा — आम्ही २४ तास सुरू आहोत.' },
    },
    requiredNote: { en: 'Fields marked * are required.', mr: '* असलेली माहिती भरणे आवश्यक आहे.' },
    privacyNote: {
      en: 'Your details are not saved on this website. They go only to the hospital, through your own WhatsApp.',
      mr: 'तुमची माहिती या वेबसाइटवर साठवली जात नाही. ती फक्त तुमच्या व्हॉट्सॲपमधून थेट दवाखान्याकडे जाते.',
    },
    successToast: {
      en: 'WhatsApp is opening with your details. Please press Send to confirm.',
      mr: 'तुमची माहिती घेऊन व्हॉट्सॲप उघडत आहे. नक्की करण्यासाठी कृपया Send दाबा.',
    },
    // WhatsApp message. Lines with an empty value (e.g. no message) are left out automatically.
    // Text between *stars* shows in bold on WhatsApp.
    whatsappMessage: {
      en: [
        'Hello Sneha Hospital, I would like to book an appointment.',
        '',
        '*Name:* {name}',
        '*Phone:* {phone}',
        '*Age:* {age}',
        '*Doctor:* {doctor}',
        '*Service:* {service}',
        '*Date:* {date}',
        '*Time:* {time}',
        '*Message:* {message}',
        '',
        '(Sent from the website)',
      ],
      mr: [
        'नमस्कार स्नेहा हॉस्पिटल, मला अपॉइंटमेंट घ्यायची आहे.',
        '',
        '*नाव:* {name}',
        '*फोन:* {phone}',
        '*वय:* {age}',
        '*डॉक्टर:* {doctor}',
        '*सेवा:* {service}',
        '*तारीख:* {date}',
        '*वेळ:* {time}',
        '*संदेश:* {message}',
        '',
        '(वेबसाइटवरून पाठवले)',
      ],
    },
    yearsSuffix: { en: 'years', mr: 'वर्षे' },
  },

  /* ---------------------------------------------------------------------------
   *  12. WEBSITE TEXT — navigation, buttons, section headings, etc.
   * ------------------------------------------------------------------------- */
  ui: {
    nav: [
      { id: 'home', label: { en: 'Home', mr: 'मुख्यपृष्ठ' } },
      { id: 'services', label: { en: 'Services', mr: 'सेवा' } },
      { id: 'doctors', label: { en: 'Doctors', mr: 'डॉक्टर' } },
      { id: 'maternity', label: { en: 'Maternity', mr: 'प्रसूती' } },
      { id: 'book', label: { en: 'Book', mr: 'अपॉइंटमेंट' } },
      { id: 'contact', label: { en: 'Contact', mr: 'संपर्क' } },
    ],
    buttons: {
      callNow: { en: 'Call Now', mr: 'आता कॉल करा' },
      whatsapp: { en: 'WhatsApp', mr: 'व्हॉट्सॲप' },
      book: { en: 'Book Appointment', mr: 'अपॉइंटमेंट बुक करा' },
      bookService: { en: 'Book this service', mr: 'ही सेवा बुक करा' },
      bookDoctor: { en: 'Book with this doctor', mr: 'या डॉक्टरांकडे अपॉइंटमेंट' },
      directions: { en: 'Get Directions', mr: 'मार्ग पहा' },
      learnMore: { en: 'Learn more', mr: 'अधिक माहिती' },
      close: { en: 'Close', mr: 'बंद करा' },
      backToTop: { en: 'Back to top', mr: 'वर जा' },
      menuOpen: { en: 'Open menu', mr: 'मेनू उघडा' },
      menuClose: { en: 'Close menu', mr: 'मेनू बंद करा' },
      previous: { en: 'Previous', mr: 'मागील' },
      next: { en: 'Next', mr: 'पुढील' },
      dismiss: { en: 'Dismiss', mr: 'बंद करा' },
    },
    language: {
      toggleLabel: { en: 'Change language', mr: 'भाषा बदला' },
      en: 'EN',
      mr: 'मराठी',
    },
    skipToContent: { en: 'Skip to main content', mr: 'मुख्य मजकुराकडे जा' },
    menuLabel: { en: 'Menu', mr: 'मेनू' },
    mainNavLabel: { en: 'Main navigation', mr: 'मुख्य मेनू' },
    emergencyStrip: {
      text: { en: 'Emergency? Call now — open 24 hours', mr: 'आपत्कालीन स्थिती? आत्ताच कॉल करा — २४ तास सुरू' },
    },
    badge24h: { en: '24-Hour Service', mr: '२४ तास सेवा' },
    hero: {
      badge: { en: '24x7 Emergency Care', mr: '२४x७ आपत्कालीन सेवा' },
      subtitle: {
        en: 'Caring for mothers, children and families in Manwat — day and night.',
        mr: 'मानवतमधील माता, बालके आणि कुटुंबांची दिवस-रात्र काळजी.',
      },
      // PLACEHOLDER: replace with a real photo of the hospital (with permission)
      imageAlt: { en: 'A mother holding her newborn baby', mr: 'नवजात बाळाला कुशीत घेतलेली आई' },
    },
    sections: {
      services: {
        title: { en: 'Our Services', mr: 'आमच्या सेवा' },
        intro: {
          en: 'Care for women, mothers, children and families — all in one place.',
          mr: 'स्त्रिया, माता, बालके आणि संपूर्ण कुटुंबासाठी उपचार — एकाच ठिकाणी.',
        },
      },
      doctors: {
        title: { en: 'Our Doctors', mr: 'आमचे डॉक्टर' },
        intro: {
          en: 'Meet the doctors who will look after you and your family.',
          mr: 'तुमची आणि तुमच्या कुटुंबाची काळजी घेणारे डॉक्टर.',
        },
        regNoLabel: { en: 'Reg. No.', mr: 'नोंदणी क्र.' },
        photoAlt: { en: 'Photo of {name}', mr: '{name} यांचा फोटो' },
      },
      book: {
        title: { en: 'Book an Appointment', mr: 'अपॉइंटमेंट बुक करा' },
        intro: {
          en: 'Fill in the form and send it to us on WhatsApp. We will confirm your time.',
          mr: 'फॉर्म भरा आणि व्हॉट्सॲपवर पाठवा. आम्ही तुमची वेळ नक्की करून कळवू.',
        },
      },
      maternity: {
        title: { en: 'Maternity & Child Care', mr: 'प्रसूती व बाल संगोपन' },
        intro: {
          en: 'From the first check-up to your baby’s vaccinations, we are with you at every step.',
          mr: 'पहिल्या तपासणीपासून बाळाच्या लसीकरणापर्यंत, प्रत्येक टप्प्यावर आम्ही तुमच्यासोबत.',
        },
        timelineTitle: { en: 'Vaccination guide', mr: 'लसीकरण मार्गदर्शक' },
        timelineIntro: {
          en: 'Vaccines given to children under India’s Universal Immunization Programme, by age.',
          mr: 'भारताच्या सार्वत्रिक लसीकरण कार्यक्रमानुसार वयाप्रमाणे मुलांना दिल्या जाणाऱ्या लसी.',
        },
        ageColumn: { en: 'Age', mr: 'वय' },
        bookVaccination: { en: 'Book a vaccination', mr: 'लसीकरणासाठी वेळ घ्या' },
      },
      whyUs: {
        title: { en: 'Why Choose Us', mr: 'आम्हालाच का निवडावे?' },
        intro: {
          en: 'A family hospital that the people of Manwat can trust.',
          mr: 'मानवतकरांच्या विश्वासाचा कौटुंबिक दवाखाना.',
        },
      },
      testimonials: {
        title: { en: 'What Families Say', mr: 'कुटुंबांचे अनुभव' },
        sampleLabel: { en: 'Sample', mr: 'नमुना' },
        slideLabel: { en: 'Slide {n} of {total}', mr: '{total} पैकी {n}' },
        pause: { en: 'Pause automatic sliding', mr: 'आपोआप बदलणे थांबवा' },
        play: { en: 'Start automatic sliding', mr: 'आपोआप बदलणे सुरू करा' },
      },
      faq: {
        title: { en: 'Frequently Asked Questions', mr: 'नेहमी विचारले जाणारे प्रश्न' },
        stillTitle: { en: 'Still have a question?', mr: 'अजून काही प्रश्न आहे?' },
        stillText: {
          en: 'Call us or ask Sneha Assistant — we are happy to help.',
          mr: 'आम्हाला फोन करा किंवा स्नेहा असिस्टंटला विचारा — मदत करायला आम्हाला आनंद होईल.',
        },
      },
      contact: {
        title: { en: 'Contact & Location', mr: 'संपर्क व पत्ता' },
        addressLabel: { en: 'Address', mr: 'पत्ता' },
        phoneLabel: { en: 'Phone', mr: 'फोन' },
        whatsappLabel: { en: 'WhatsApp', mr: 'व्हॉट्सॲप' },
        hoursLabel: { en: 'Hours', mr: 'वेळ' },
        mapTitle: { en: 'Map showing Sneha Hospital, Manwat', mr: 'स्नेहा हॉस्पिटल, मानवत — नकाशा' },
        loadMap: { en: 'Show map', mr: 'नकाशा दाखवा' },
      },
    },
    footer: {
      quickLinks: { en: 'Quick links', mr: 'महत्त्वाच्या लिंक्स' },
      contact: { en: 'Contact us', mr: 'संपर्क' },
      follow: { en: 'Follow us', mr: 'आम्हाला फॉलो करा' },
      socialSoon: { en: 'Coming soon', mr: 'लवकरच' },
      emergency: { en: 'Emergency? Call 24 hours:', mr: 'आपत्कालीन स्थिती? २४ तास फोन करा:' },
      copyright: {
        en: '© {year} Sneha Hospital & Maternity Home. All rights reserved.',
        mr: '© {year} स्नेहा हॉस्पिटल व प्रसुति गृह. सर्व हक्क राखीव.',
      },
      // PLACEHOLDER: change or remove the credit line
      credit: { en: 'Website made with care for the people of Manwat.', mr: 'मानवतकरांसाठी आपुलकीने बनवलेली वेबसाइट.' },
    },
    placeholderLabel: { en: 'Photo coming soon', mr: 'फोटो लवकरच' },
    toastClose: { en: 'Close notification', mr: 'सूचना बंद करा' },
  },

  /* ---------------------------------------------------------------------------
   *  13. CHATBOT — "Sneha Assistant"
   * ------------------------------------------------------------------------- */
  chatbot: {
    // Technical settings (used by the server and the chat window)
    model: 'claude-haiku-5-5', // can be changed to 'claude-sonnet-5-5'
    maxTokens: 400,
    historyLimit: 10, // messages sent to the AI
    maxInputChars: 1000,
    timeoutMs: 8000, // after this, the rule-based fallback bot answers instead
    rateLimit: { max: 20, windowMinutes: 10 }, // AI replies allowed per visitor (IP address) in that many minutes

    name: { en: 'Sneha Assistant', mr: 'स्नेहा असिस्टंट' },
    launcherLabel: { en: 'Chat', mr: 'चॅट' },
    launcherAria: { en: 'Open chat with Sneha Assistant', mr: 'स्नेहा असिस्टंटशी चॅट उघडा' },
    online: { en: 'Online', mr: 'ऑनलाइन' },
    clear: { en: 'Clear chat', mr: 'चॅट पुसा' },
    close: { en: 'Close chat', mr: 'चॅट बंद करा' },
    inputPlaceholder: { en: 'Type your message…', mr: 'तुमचा प्रश्न लिहा…' },
    send: { en: 'Send', mr: 'पाठवा' },
    typing: { en: 'Sneha Assistant is typing…', mr: 'स्नेहा असिस्टंट लिहित आहे…' },
    disclaimer: { en: 'I’m an AI assistant, not a doctor.', mr: 'मी AI सहाय्यक आहे, डॉक्टर नाही.' },
    greeting: {
      en: 'Namaste! I’m Sneha Assistant. How can I help you today?',
      mr: 'नमस्कार! मी स्नेहा असिस्टंट आहे. मी तुम्हाला कशी मदत करू शकते?',
    },
    tooLong: {
      en: 'That message is a bit long. Please keep it under 1000 characters.',
      mr: 'संदेश थोडा मोठा आहे. कृपया १००० अक्षरांपेक्षा कमी लिहा.',
    },
    dialogLabel: { en: 'Chat with Sneha Assistant', mr: 'स्नेहा असिस्टंटशी चॅट' },
    messagesLabel: { en: 'Chat messages', mr: 'चॅट संदेश' },
    quickRepliesLabel: { en: 'Suggested questions', mr: 'सुचवलेले प्रश्न' },
    you: { en: 'You', mr: 'तुम्ही' },

    quickReplies: [
      { id: 'book', label: { en: 'Book Appointment', mr: 'अपॉइंटमेंट बुक करा' } },
      { id: 'services', label: { en: 'Our Services', mr: 'आमच्या सेवा' } },
      { id: 'doctors', label: { en: 'Doctors & Timings', mr: 'डॉक्टर व वेळ' } },
      { id: 'location', label: { en: 'Location', mr: 'पत्ता' } },
      { id: 'emergency', label: { en: 'Emergency', mr: 'आपत्कालीन' } },
      { id: 'vaccination', label: { en: 'Vaccination Info', mr: 'लसीकरण माहिती' } },
    ],

    actions: {
      call: { en: '📞 Call Hospital', mr: '📞 दवाखान्यात फोन करा' },
      whatsapp: { en: '💬 WhatsApp', mr: '💬 व्हॉट्सॲप' },
      directions: { en: '📍 Get Directions', mr: '📍 मार्ग पहा' },
      vaccineGuide: { en: '💉 See the vaccination guide', mr: '💉 लसीकरण मार्गदर्शक पाहा' },
    },

    emergencyAlert: {
      title: { en: 'This may be an emergency', mr: 'ही आपत्कालीन स्थिती असू शकते' },
      text: {
        en: 'Please call +91 94237 38150 now or come to the hospital. We are open 24 hours.',
        mr: 'कृपया आत्ताच +91 94237 38150 वर फोन करा किंवा लगेच दवाखान्यात या. आम्ही २४ तास सुरू आहोत.',
      },
      button: { en: 'Call Now', mr: 'आता कॉल करा' },
    },

    // Replies used by both the AI rules and the fallback bot
    replies: {
      outOfScope: {
        en: 'Sorry, I don’t have that information. Please call the hospital at {phone} and our staff will help you.',
        mr: 'माफ करा, ही माहिती माझ्याकडे नाही. कृपया {phone} वर फोन करा, आमचे कर्मचारी तुम्हाला मदत करतील.',
      },
      notUnderstood: {
        en: 'Sorry, I didn’t quite understand. You can choose an option below or call us at {phone}.',
        mr: 'माफ करा, मला नीट समजले नाही. खालीलपैकी एक पर्याय निवडा किंवा {phone} वर फोन करा.',
      },
      noMedicalAdvice: {
        en: 'I’m sorry, I can’t suggest medicines or doses. Please see the doctor or call {phone} so the doctor can advise you properly.',
        mr: 'माफ करा, मी औषधे किंवा डोस सांगू शकत नाही. योग्य सल्ल्यासाठी कृपया डॉक्टरांना भेटा किंवा {phone} वर फोन करा.',
      },
      noSexDetermination: {
        en: 'I’m sorry, I can’t help with that. {pcpndt}',
        mr: 'माफ करा, याबाबत मी मदत करू शकत नाही. {pcpndt}',
      },
      humanHelp: {
        en: 'I understand. Please call us at {phone} — our staff will be happy to talk to you.',
        mr: 'मी समजू शकते. कृपया {phone} वर फोन करा — आमचे कर्मचारी तुमच्याशी नक्की बोलतील.',
      },
      services: {
        en: 'We offer: {list}. Tap “Our Services” on the website to read more about each one.',
        mr: 'आमच्याकडे या सुविधा आहेत: {list}. प्रत्येक सेवेबद्दल अधिक माहिती वेबसाइटवरील “सेवा” विभागात आहे.',
      },
      doctors: {
        en: 'Our doctors are {list}. {hours} {opd}',
        mr: 'आमचे डॉक्टर: {list}. {hours} {opd}',
      },
      location: {
        en: 'We are at: {address}. Tap the button below for directions.',
        mr: 'आमचा पत्ता: {address}. मार्ग पाहण्यासाठी खालील बटण दाबा.',
      },
      emergencyInfo: {
        en: 'We are open 24 hours for emergencies and delivery. In an emergency, call {phone} right away and come to the hospital.',
        mr: 'आपत्कालीन सेवा व प्रसूतीसाठी आम्ही २४ तास सुरू असतो. आपत्कालीन स्थितीत लगेच {phone} वर फोन करा आणि दवाखान्यात या.',
      },
      vaccination: {
        en: 'We vaccinate babies and children as per the national schedule. See the vaccination guide on this page and bring your child’s vaccination card. Please confirm the exact schedule with the doctor.',
        mr: 'आम्ही राष्ट्रीय वेळापत्रकानुसार बाळांचे व मुलांचे लसीकरण करतो. या पानावरील लसीकरण मार्गदर्शक पाहा आणि बाळाचे लसीकरण कार्ड सोबत आणा. नेमके वेळापत्रक डॉक्टरांकडून नक्की करून घ्या.',
      },
      cleared: { en: 'Chat cleared.', mr: 'चॅट पुसले.' },
      timings: {
        en: '{hours}. {opd}. For anything urgent, call {phone} at any time.',
        mr: '{hours}. {opd}. तातडीच्या कामासाठी केव्हाही {phone} वर फोन करा.',
      },
      serviceInfo: {
        en: '{title}: {summary} Would you like to book an appointment?',
        mr: '{title}: {summary} अपॉइंटमेंट बुक करायची आहे का?',
      },
      fees: {
        en: 'For fees and charges, please call {phone}. Our staff will tell you.',
        mr: 'फी व खर्चाच्या माहितीसाठी कृपया {phone} वर फोन करा. आमचे कर्मचारी तुम्हाला सांगतील.',
      },
      // A treatment or test that is not in the services list (e.g. "Do you do heart surgery?")
      notListed: {
        en: 'Sorry, that is not one of the services listed for our hospital. We offer: {list}. To ask about anything else, please call {phone}.',
        mr: 'माफ करा, ही सेवा आमच्या दवाखान्याच्या सेवांच्या यादीत नाही. आमच्याकडे या सुविधा आहेत: {list}. इतर कशाबद्दल विचारायचे असल्यास कृपया {phone} वर फोन करा.', // MR-REVIEW
      },
      thanks: {
        en: 'You’re welcome! Is there anything else I can help with?',
        mr: 'आनंद झाला! आणखी काही मदत हवी असल्यास नक्की विचारा.', // MR-REVIEW
      },
    },

    // Step-by-step booking inside the chat
    bookingFlow: {
      askName: {
        en: 'Sure, let’s book your appointment. What is the patient’s name?',
        mr: 'नक्की! अपॉइंटमेंट बुक करूया. रुग्णाचे नाव काय आहे?',
      },
      askPhone: {
        en: 'Thank you, {name}. What is your 10-digit mobile number?',
        mr: 'धन्यवाद, {name}. तुमचा १० अंकी मोबाईल नंबर सांगा.',
      },
      invalidPhone: {
        en: 'That doesn’t look like a 10-digit mobile number. Please try again, for example 9876543210.',
        mr: 'हा १० अंकी मोबाईल नंबर वाटत नाही. कृपया पुन्हा लिहा, उदा. 9876543210.',
      },
      askFor: {
        en: 'Which doctor or service would you like? Choose below or type it. You can also say “any”.',
        mr: 'कोणते डॉक्टर किंवा कोणती सेवा हवी आहे? खालून निवडा किंवा लिहा. “कोणतेही” असेही लिहू शकता.',
      },
      askDate: {
        en: 'Which date would you prefer? You can write “today”, “tomorrow” or a date like 25/12/2026.',
        mr: 'कोणती तारीख सोयीची आहे? “आज”, “उद्या” किंवा 25/12/2026 अशी तारीख लिहा.',
      },
      invalidDate: {
        en: 'Please give today’s date or a later one, like 25/12/2026.',
        mr: 'कृपया आजची किंवा पुढची तारीख लिहा, उदा. 25/12/2026.',
      },
      askTime: {
        en: 'What time of day suits you?',
        mr: 'दिवसातली कोणती वेळ सोयीची आहे?',
      },
      summary: {
        en: 'Please check your details:\nName: {name}\nPhone: {phone}\nFor: {for}\nDate: {date}\nTime: {time}',
        mr: 'कृपया माहिती तपासा:\nनाव: {name}\nफोन: {phone}\nकशासाठी: {for}\nतारीख: {date}\nवेळ: {time}',
      },
      confirm: { en: '✅ Send on WhatsApp', mr: '✅ व्हॉट्सॲपवर पाठवा' },
      restart: { en: '✏️ Change details', mr: '✏️ माहिती बदला' },
      cancel: { en: 'Cancel', mr: 'रद्द करा' },
      done: {
        en: 'Tap the button to open WhatsApp and send your request. The hospital will confirm your appointment.',
        mr: 'व्हॉट्सॲप उघडण्यासाठी बटण दाबा आणि विनंती पाठवा. दवाखाना तुमची अपॉइंटमेंट नक्की करून कळवेल.',
      },
      cancelled: {
        en: 'No problem, the booking is cancelled. How else can I help?',
        mr: 'ठीक आहे, बुकिंग रद्द केले. आणखी काही मदत हवी आहे का?',
      },
      any: { en: 'Any doctor / service', mr: 'कोणतेही डॉक्टर / सेवा' },
      today: { en: 'Today', mr: 'आज' },
      tomorrow: { en: 'Tomorrow', mr: 'उद्या' },
      bookThis: { en: 'Book this', mr: 'ही सेवा बुक करा' },
      sent: {
        en: 'WhatsApp is opening with your details. Please press Send there. The hospital will confirm your time.',
        mr: 'तुमची माहिती घेऊन व्हॉट्सॲप उघडत आहे. तिथे Send दाबा. दवाखाना तुमची वेळ नक्की करून कळवेल.',
      },
    },

    /* Words the rule-based bot looks for (it is used when the AI is not available).
     * How matching works:
     *  - English / Marathi-in-English-letters: whole words only. End a word with *
     *    to match any word starting with it (e.g. 'vaccin*' → vaccine, vaccination).
     *  - Marathi (देवनागरी): matches the start of a word, so endings are covered
     *    (e.g. 'लसीकरण' also matches 'लसीकरणाबद्दल').
     * Lowercase only. Add new words freely. MR-REVIEW: add common local phrases. */
    intents: {
      sexDetermination: [
        'gender', 'sex', 'boy or girl', 'girl or boy', 'is it a boy', 'is it a girl',
        'mulga ki mulgi', 'mulgi ki mulga', 'ling nidan', 'garbhling*',
        'लिंग', 'गर्भलिंग', 'मुलगा की मुलगी', 'मुलगी की मुलगा', 'मुलगा आहे की मुलगी',
      ],
      medicine: [
        'medicine*', 'medication', 'tablet*', 'pill', 'pills', 'dose', 'doses', 'dosage', 'syrup', 'capsule*',
        'antibiotic*', 'painkiller*', 'what should i take', 'goli', 'golya', 'aushadh', 'aushadh*', 'dawa', 'dava',
        'औषध', 'गोळी', 'गोळ्या', 'डोस', 'सिरप', 'टॅबलेट',
      ],
      human: [
        'human', 'real person', 'talk to someone', 'talk to a person', 'speak to', 'talk to staff', 'call me',
        'receptionist', 'complaint', 'complain', 'angry', 'upset', 'not happy', 'unhappy', 'worried', 'scared',
        'manus', 'manasashi', 'bolaych*', 'taklif', 'takrar',
        'तक्रार', 'माणसाशी', 'बोलायचे', 'बोलायचं', 'कर्मचाऱ्यांशी', 'भीती', 'काळजी वाटते', 'घाबर',
      ],
      book: [
        'book', 'booking', 'appointment*', 'apointment*', 'appoinment*', 'consult*',
        'bhet*', 'vel ghya*', 'nondani', 'नोंदणी', 'अपॉइंटमेंट', 'अपॉईंटमेंट', 'भेट', 'वेळ घ्या', 'बुक',
      ],
      fees: [
        'fee', 'fees', 'charge', 'charges', 'cost', 'costs', 'price', 'prices', 'rate', 'rates', 'how much',
        'paise', 'kharch*', 'phi', 'फी', 'खर्च', 'किती पैसे',
      ],
      location: [
        'where', 'address', 'location', 'located', 'direction*', 'map', 'route', 'reach',
        'kuthe', 'kute', 'patta', 'pata', 'marg', 'rasta',
        'पत्ता', 'कुठे', 'मार्ग', 'रस्ता', 'नकाशा', 'ठिकाण',
      ],
      doctors: [
        'doctor', 'doctors', 'dr', 'gynaecologist', 'gynecologist', 'gynac', 'gyno', 'paediatrician', 'pediatrician',
        'daktar', 'dactor', 'doktor', 'chevale', 'डॉक्टर', 'चेवले',
      ],
      timings: [
        'time', 'timing', 'timings', 'hours', 'open', 'opening', 'close', 'closed', 'opd', 'when', 'sunday',
        'vel', 'vela', 'kevha', 'chalu', 'band',
        'वेळ', 'केव्हा', 'कधी', 'सुरू', 'बंद', 'ओपीडी', 'रविवार',
      ],
      vaccination: [
        'vaccin*', 'immuni*', 'injection*', 'polio', 'bcg', 'tika', 'teeka', 'lasi', 'lasikaran*',
        'लस', 'लसी', 'लसीकरण', 'टीका', 'इंजेक्शन',
      ],
      // Treatments or tests we don't list. Checked only when no listed service
      // matched, so "Do you do sonography?" still finds Doppler.
      notListed: [
        'surgery*', 'operation*', 'operate', 'transplant', 'dialysis', 'x-ray', 'xray', 'mri',
        'ct scan', 'blood test', 'icu', 'nicu', 'cancer', 'heart', 'kidney', 'dental', 'teeth', 'eye',
        'शस्त्रक्रिया', 'ऑपरेशन', 'सर्जरी', 'हृदय', 'किडनी', 'डोळ्यां', 'दात',
      ], // MR-REVIEW
      // "Do you have …?" questions — answered with the not-listed reply only if nothing else matched
      offerQuestion: [
        'do you do', 'do you have', 'do you treat', 'do you offer', 'do you perform', 'can you do',
        'kartat ka', 'karta ka', 'karto ka', 'hote ka', 'milte ka',
        'करता का', 'करतात का', 'होते का', 'मिळते का',
      ], // MR-REVIEW
      services: [
        'service*', 'facilit*', 'treatment*', 'what do you offer', 'available',
        'seva', 'suvidha', 'upchar', 'सेवा', 'सुविधा', 'उपचार',
      ],
      emergencyInfo: ['emergency', 'urgent', 'ambulance', 'aapatkalin', 'आपत्कालीन', 'तातडी', 'ॲम्ब्युलन्स'],
      greeting: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'good morning', 'good evening', 'नमस्कार', 'नमस्ते', 'हॅलो'],
      thanks: ['thank*', 'thx', 'dhanyavad', 'dhanyawad', 'धन्यवाद', 'थँक्स', 'आभार'],
      cancel: ['cancel', 'stop', 'exit', 'quit', 'radd', 'rad kara', 'रद्द', 'थांबा'],
      any: ['any', 'anyone', 'anybody', 'anything', 'any doctor', 'koni pan', 'konihi', 'konte pan', 'कोणतेही', 'कोणीही', 'कोणतेपण'],
      today: ['today', 'aaj', 'आज'],
      tomorrow: ['tomorrow', 'udya', 'udyaa', 'उद्या'],
      dayAfter: ['day after tomorrow', 'parva', 'parwa', 'परवा'],
    },

    // Extra words for each service (the service title words are matched too)
    serviceWords: {
      doppler: ['doppler', 'sonograph*', 'ultrasound', 'scan', 'scans', 'usg', 'सोनोग्राफी', 'डॉप्लर'],
      'pregnancy-care': ['pregnan*', 'antenatal', 'prenatal', 'postnatal', 'anc', 'garodar*', 'garbhvati', 'गरोदर', 'गर्भवती', 'प्रसूतीपूर्व'],
      'maternity-home': ['delivery', 'deliver*', 'normal delivery', 'caesarean', 'c-section', 'prasuti', 'prasooti', 'balantpan', 'डिलिव्हरी', 'प्रसूती', 'प्रसुती', 'बाळंत'],
      contraception: ['contracept*', 'family planning', 'birth control', 'kutumb niyojan', 'गर्भनिरोध', 'कुटुंब नियोजन'],
      'discharge-bleeding': ['white discharge', 'discharge', 'period', 'periods', 'menstru*', 'irregular', 'pali', 'masik', 'पांढरा पदर', 'पाळी', 'मासिक'],
      'copper-t': ['copper*', 'iud', 'cu-t', 'tambi', 'तांबी', 'कॉपर'],
      infertility: ['infertil*', 'conceive', 'not getting pregnant', 'vandhyatva', 'वंध्यत्व', 'मूल होत नाही'],
      'breast-care': ['breast*', 'stan', 'स्तन'],
      nebulizer: ['nebuli*', 'asthma', 'wheez*', 'dama', 'दमा', 'नेब्युलायजर'],
      cautery: ['cautery', 'corn', 'corns', 'wart', 'warts', 'mole', 'moles', 'khurup', 'mas', 'क्वाटरी', 'कॉटरी', 'खुरूप', 'चामखीळ'],
      piles: ['piles', 'haemorrhoid*', 'hemorrhoid*', 'fissure', 'mulvyadh', 'mulvyaadh', 'मूळव्याध', 'मुळव्याध'],
      paediatrics: ['child', 'children', 'kid', 'kids', 'baby', 'babies', 'newborn', 'paediatric*', 'pediatric*', 'bal', 'baal', 'बाळ', 'लहान मूल', 'मुलांचे', 'बालरोग'],
      'general-medicine': ['general', 'physician', 'cold', 'cough', 'bp', 'sugar', 'diabetes', 'सर्दी', 'खोकला', 'जनरल'],
    },

    // Words for each booking time slot (ids match booking.timeSlots)
    timeSlotWords: {
      morning: ['morning', 'sakali', 'sakal*', 'सकाळ'],
      afternoon: ['afternoon', 'noon', 'dupari', 'dupar*', 'दुपार'],
      evening: ['evening', 'night', 'sandhyakali', 'sandhyakal*', 'sandhyakaal*', 'संध्याकाळ', 'रात्र'],
      any: ['any', 'anytime', 'any time', 'kevhahi', 'kadhihi', 'केव्हाही', 'कधीही'],
    },

    // Common Marathi words typed in English letters — used to reply in Marathi
    marathiLatinWords: [
      'aahe', 'ahe', 'ahet', 'aahet', 'kay', 'kaay', 'kasa', 'kashi', 'kase', 'kuthe', 'kute', 'kevha', 'kiti',
      'mala', 'majha', 'maza', 'majhi', 'mazi', 'amhala', 'tumhi', 'tumcha', 'tumchi', 'tumhala', 'pahije',
      'havi', 'hava', 'hoti', 'hota', 'ani', 'nahi', 'naahi', 'aaj', 'udya', 'parva', 'sakali', 'dupari',
      'sandhyakali', 'davakhana', 'davakhanyat', 'dawakhana', 'sanga', 'saanga', 'karaychi', 'ghyaychi', 'ghyaychi',
      'konte', 'konta', 'kon', 'vel', 'namaskar', 'dhanyavad', 'nako', 'bala', 'balala', 'mulala', 'mulila',
      'taap', 'dukhat', 'dukhte', 'zala', 'jhala', 'zali', 'jhali', 'aali', 'ala', 'pan', 'pn',
    ],

    // Emergency words — checked in the browser BEFORE anything is sent to the AI.
    // Add new words in lowercase. MR-REVIEW: please add common local phrases.
    emergencyKeywords: {
      en: [
        'severe pain', 'unbearable pain', 'heavy bleeding', 'bleeding a lot', 'lot of blood', 'blood loss',
        'labour pain', 'labor pain', 'labour pains', 'labor pains', 'contractions', 'in labour', 'in labor',
        'water broke', 'water broken', 'waters broke', 'water break', 'water breaking',
        "can't breathe", 'cannot breathe', 'cant breathe', 'not breathing', 'breathing problem',
        'difficulty breathing', 'trouble breathing', 'short of breath', 'breathless',
        'unconscious', 'fainted', 'not responding', 'unresponsive',
        'seizure', 'seizures', 'fits', 'convulsion', 'convulsions',
        'accident', 'poison', 'poisoning', 'swallowed', 'burn', 'burns', 'burnt', 'burned',
        'chest pain', 'snake bite', 'snakebite',
        'severe bleeding', 'bleeding heavily', 'poisoned', 'fainting', 'collapsed',
        'baby not moving', 'baby is not moving', 'no baby movement',
      ],
      mr: [
        'रक्तस्त्राव', 'रक्तस्राव', 'खूप रक्त', 'रक्त जात', 'कळा', 'पाणी गेले', 'पाणी गेलं', 'पाणी फुटले', 'पाणी फुटलं',
        'श्वास', 'दम लागला', 'दम लागत', 'बेशुद्ध', 'शुद्ध नाही', 'झटके', 'झटका', 'फिट',
        'अपघात', 'विष', 'भाजले', 'भाजलं', 'भाजला', 'भाजली', 'असह्य', 'खूप दुखत', 'सर्पदंश', 'साप चावला',
      ],
      // Marathi typed in English letters
      latin: [
        'raktasrav', 'raktastrav', 'rakt strav', 'khup rakt', 'kala yet', 'kala suru', 'kalaa',
        'pani gela', 'pani gel', 'pani futla', 'shwas', 'swas', 'dam lagla', 'dam lagat',
        'beshuddh', 'beshudh', 'beshudha', 'zatke', 'jhatke', 'zatka', 'jhatka',
        'apghat', 'apaghat', 'vish', 'bhajla', 'bhajle', 'bhajli', 'sap chavla', 'saap chavla',
        'fit aali', 'fit ali', 'fit yete',
      ],
      // Ordinary words that start like an emergency word (Marathi matches word starts)
      // and must NOT raise the alert, e.g. 'विषय' (subject) starts like 'विष' (poison).
      ignore: ['विषय', 'विषयी', 'विषयक', 'फिटनेस', 'फिटिंग', 'कळाय', 'कळाल', 'कळाव'],
    },
    // Fever triggers the alert only together with a "high" or "child" word.
    feverKeywords: {
      words: ['fever', 'temperature', 'ताप', 'taap', 'tap aala', 'tap ala'],
      qualifiers: [
        'high', 'very', 'child', 'baby', 'kid', 'infant', 'son', 'daughter', '103', '104', '105',
        'खूप', 'जास्त', 'बाळ', 'मुलाला', 'मुलीला', 'लहान',
        'khup', 'jast', 'jasta', 'bal', 'balala', 'mulala', 'mulila', 'lahan',
      ],
    },
  },
};

export default SITE;
