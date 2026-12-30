/**
 * All UI copy, in Lao (default) and English.
 * `lo` is typed against `en`, so a missing key fails the build.
 * Per-item data copy (projects, skill groups) lives in src/data as `Localized`.
 */

export type Lang = "lo" | "en";
export type Localized = Record<Lang, string>;

const en = {
  meta: {
    title: "Bounpheang Khampanyakhoun — Frontend Developer",
  },
  skip: "Skip to content",
  nav: {
    label: "Main",
    home: "Bounpheang, back to top",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    services: "Services",
    about: "About",
    contact: "Contact",
    language: "Language",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    portraitAlt: "Portrait of Bounpheang Khampanyakhoun",
    greetingTitle: "Sabaidee: hello, in Lao",
    name: "Bounpheang Khampanyakhoun",
    role: "Frontend developer with full-stack experience",
    summary:
      "I build features for a restaurant POS platform at LaiLao AppZap, across web, mobile and desktop.",
    cta: "Get in touch",
    seeWork: "See my projects",
    downloadCv: "Download CV (PDF)",
    available: "Available for work",
  },
  experience: {
    title: "Experience",
    lead: "Building a restaurant POS platform at LaiLao AppZap.",
    company: "LaiLao AppZap",
    product: "Restaurant POS platform",
    rolesLabel: "Roles",
    roles: [
      {
        title: "Frontend Developer (part-time)",
        dates: "Oct 2026 – Present",
        start: "2026-10",
        end: "",
      },
      {
        title: "Frontend Developer (internship)",
        dates: "Jul 2026 – Sep 2026",
        start: "2026-07",
        end: "2026-09",
      },
    ],
    pointsTitle: "What I worked on",
    points: [
      "Helped build warehouse, buffet, split bill and shift report features with React, Node.js and MongoDB.",
      "Worked on multi-currency payments and delivery platform pricing.",
      "Added reports and customer tools to the Flutter mobile app.",
      "Improved receipt, kitchen and sticker printing in the Electron desktop app.",
    ],
    testimonialTitle: "What people say",
  },
  projects: {
    title: "Projects",
    lead: "Features I helped build for a restaurant POS platform.",
    problem: "Problem",
    did: "What I did",
    tech: "Technologies",
    private: "Private company project",
    screenshotAlt: (title: string) => `Screenshot of ${title}, with demo data`,
  },
  skills: {
    title: "Skills",
    lead: "The tools I use at work and in my own projects.",
  },
  about: {
    title: "About",
    lead: "Software should be as considered as it is functional.",
    bio: [
      "I'm a fourth-year student at the National University of Laos, in the Faculty of Natural Sciences, majoring in Computer Science. I'm from Oudomxay Province in northern Laos.",
      "Alongside my studies, I work part-time as a frontend developer at LaiLao AppZap. I have a background in UI/UX, and I care about the details most people never notice: focus states, motion that means something, layouts that hold up at every screen size.",
      "I already build backend features with Node.js and MongoDB, and I'm still learning DevOps: CI/CD, servers and deployment. The long-term goal is to use technology to make everyday life easier, for my community and beyond it.",
    ],
    facts: [
      { term: "University", detail: "National University of Laos" },
      { term: "Studying", detail: "Computer Science, Faculty of Natural Sciences" },
      { term: "Year", detail: "Fourth year" },
      { term: "From", detail: "Oudomxay Province, Laos" },
    ],
    languages: "Languages",
    languageList: [
      { name: "Lao", level: "Native" },
      { name: "Thai", level: "Fluent" },
      { name: "English", level: "Upper intermediate" },
    ],
  },
  services: {
    title: "Services",
    lead: "Bring your business online, from the first sketch to a live site.",
    intro:
      "Customers already know your shop, restaurant or café in person. I build the online home that helps new customers find you, see what you offer and get in touch, so your business keeps working after the doors close.",
    items: [
      {
        id: "website",
        title: "Websites, end to end",
        desc: "Planning, design, development and launch, including your domain. You get a fast site that works well on every phone, without having to manage the technical side.",
      },
      {
        id: "landing",
        title: "Landing pages for shops, restaurants and cafés",
        desc: "One clear page with your menu or products, opening hours, a map to your location and a direct line to WhatsApp or Facebook, so customers can reach you in one tap.",
      },
      {
        id: "personal",
        title: "Personal branding sites",
        desc: "A portfolio or profile site for freelancers, creators and professionals that shows who you are, what you've done and how to hire you.",
      },
      {
        id: "app",
        title: "Web apps",
        desc: "Booking, ordering or simple management tools, built around how your business actually runs.",
      },
    ],
    processTitle: "How it works",
    process: [
      { title: "Talk", desc: "We talk about your business, your customers and what the site needs to do." },
      { title: "Design", desc: "I sketch the layout and look, and you give feedback before any code is written." },
      { title: "Build", desc: "I build the site, fast and mobile-first, and share progress along the way." },
      { title: "Launch", desc: "Your site goes live on your own domain, and I show you how to keep it up to date." },
    ],
    ctaText: "Have a shop, restaurant or café that should be online?",
    cta: "Start a project",
  },
  contact: {
    title: "Contact",
    lead: "Open to new projects, collaborations and roles.",
    emailNote: "Email is the quickest way to reach me.",
    formLabel: "Send a message",
    formNote:
      "Write your message, then send it by email or WhatsApp. Your text stays here until you leave the page.",
    name: "Name",
    email: "Email",
    message: "Message",
    sendEmail: "Send by email",
    sendWhatsApp: "Send on WhatsApp",
    copy: "Copy message",
    emailOpened:
      "Your email app should open with the message. If it doesn't, copy the message or send it on WhatsApp.",
    whatsappOpened: "WhatsApp should open in a new tab with your message.",
    copied: "Message copied. You can paste it anywhere.",
    copyFailed: "Couldn't copy. Please select the text and copy it yourself.",
    fixFields: "Please fix the highlighted fields and try again.",
    subject: (name: string) => `Portfolio message from ${name}`,
    errors: {
      nameRequired: "Please enter your name.",
      emailRequired: "Please enter your email.",
      emailInvalid: "Enter a valid email address.",
      messageRequired: "Please write a short message.",
      messageShort: "A little more detail, please (10+ characters).",
    },
  },
  footer: {
    email: "Email",
  },
};

export type Strings = typeof en;
export type ContactErrorKey = keyof Strings["contact"]["errors"];

const lo: Strings = {
  meta: {
    title: "Bounpheang Khampanyakhoun — ນັກພັດທະນາ Frontend",
  },
  skip: "ຂ້າມໄປຫາເນື້ອຫາ",
  nav: {
    label: "ເມນູຫຼັກ",
    home: "Bounpheang, ກັບໄປເທິງສຸດ",
    experience: "ປະສົບການ",
    projects: "ຜົນງານ",
    skills: "ທັກສະ",
    services: "ບໍລິການ",
    about: "ກ່ຽວກັບຂ້ອຍ",
    contact: "ຕິດຕໍ່",
    language: "ພາສາ",
    toDark: "ປ່ຽນເປັນໂໝດມືດ",
    toLight: "ປ່ຽນເປັນໂໝດສະຫວ່າງ",
    openMenu: "ເປີດເມນູ",
    closeMenu: "ປິດເມນູ",
  },
  hero: {
    portraitAlt: "ຮູບຂອງ Bounpheang Khampanyakhoun",
    greetingTitle: "ສະບາຍດີ",
    name: "Bounpheang Khampanyakhoun",
    role: "ນັກພັດທະນາ Frontend ທີ່ມີປະສົບການ Full Stack",
    summary:
      "ຂ້ອຍພັດທະນາຟີເຈີ ໃຫ້ລະບົບ POS ສຳລັບຮ້ານອາຫານ ທີ່ LaiLao AppZap ທັງເວັບ, ແອັບມືຖື ແລະ ແອັບເດັສທັອບ.",
    cta: "ຕິດຕໍ່ຂ້ອຍ",
    seeWork: "ເບິ່ງຜົນງານ",
    downloadCv: "ດາວໂຫຼດ CV (PDF)",
    available: "ພ້ອມຮັບວຽກ",
  },
  experience: {
    title: "ປະສົບການ",
    lead: "ພັດທະນາລະບົບ POS ສຳລັບຮ້ານອາຫານ ທີ່ LaiLao AppZap.",
    company: "LaiLao AppZap",
    product: "ລະບົບ POS ສຳລັບຮ້ານອາຫານ",
    rolesLabel: "ຕຳແໜ່ງ",
    roles: [
      {
        title: "ນັກພັດທະນາ Frontend (ພາກສ່ວນເວລາ)",
        dates: "ຕຸລາ 2026 – ປັດຈຸບັນ",
        start: "2026-10",
        end: "",
      },
      {
        title: "ນັກພັດທະນາ Frontend (ຝຶກງານ)",
        dates: "ກໍລະກົດ 2026 – ກັນຍາ 2026",
        start: "2026-07",
        end: "2026-09",
      },
    ],
    pointsTitle: "ວຽກທີ່ຂ້ອຍໄດ້ເຮັດ",
    points: [
      "ຮ່ວມພັດທະນາຟີເຈີ ສາງສິນຄ້າ, ບຸບເຟ່, ແຍກບິນ ແລະ ລາຍງານປິດກະ ດ້ວຍ React, Node.js ແລະ MongoDB.",
      "ພັດທະນາການຊຳລະເງິນ ຫຼາຍສະກຸນເງິນ ແລະ ການຕັ້ງລາຄາ ສຳລັບແພລດຟອມສົ່ງອາຫານ.",
      "ເພີ່ມລາຍງານ ແລະ ເຄື່ອງມືສຳລັບລູກຄ້າ ໃນແອັບມືຖື Flutter.",
      "ປັບປຸງການພິມໃບບິນ, ໃບສັ່ງເຂົ້າຄົວ ແລະ ສະຕິກເກີ ໃນແອັບເດັສທັອບ Electron.",
    ],
    testimonialTitle: "ຄຳເຫັນຈາກຜູ້ຮ່ວມງານ",
  },
  projects: {
    title: "ຜົນງານ",
    lead: "ຟີເຈີທີ່ຂ້ອຍຮ່ວມພັດທະນາ ໃຫ້ລະບົບ POS ສຳລັບຮ້ານອາຫານ.",
    problem: "ບັນຫາ",
    did: "ສິ່ງທີ່ຂ້ອຍເຮັດ",
    tech: "ເຕັກໂນໂລຊີ",
    private: "ໂປຣເຈັກຂອງບໍລິສັດ (ໂຄດບໍ່ເປີດເຜີຍ)",
    screenshotAlt: (title: string) => `ຮູບໜ້າຈໍ ${title} ທີ່ໃຊ້ຂໍ້ມູນຕົວຢ່າງ`,
  },
  skills: {
    title: "ທັກສະ",
    lead: "ເຄື່ອງມືທີ່ຂ້ອຍໃຊ້ ໃນວຽກ ແລະ ໂປຣເຈັກຂອງຕົນເອງ.",
  },
  about: {
    title: "ກ່ຽວກັບຂ້ອຍ",
    lead: "ຊອບແວທີ່ດີ ຕ້ອງທັງໃຊ້ງານໄດ້ດີ ແລະ ຖືກອອກແບບຢ່າງໃສ່ໃຈ.",
    bio: [
      "ຂ້ອຍເປັນນັກສຶກສາປີທີ 4 ມະຫາວິທະຍາໄລແຫ່ງຊາດ, ຄະນະວິທະຍາສາດທຳມະຊາດ, ສາຂາວິທະຍາສາດຄອມພິວເຕີ. ຂ້ອຍມາຈາກແຂວງອຸດົມໄຊ ທາງພາກເໜືອຂອງລາວ.",
      "ຄຽງຄູ່ກັບການຮຽນ, ຂ້ອຍເຮັດວຽກພາກສ່ວນເວລາ ເປັນນັກພັດທະນາ Frontend ຢູ່ LaiLao AppZap. ຂ້ອຍມີພື້ນຖານດ້ານ UI/UX ແລະ ໃສ່ໃຈລາຍລະອຽດ ທີ່ຄົນສ່ວນຫຼາຍບໍ່ໄດ້ສັງເກດ ເຊັ່ນ: focus state, ການເຄື່ອນໄຫວທີ່ມີຄວາມໝາຍ ແລະ layout ທີ່ສະແດງຜົນໄດ້ດີໃນທຸກຂະໜາດໜ້າຈໍ.",
      "ຂ້ອຍພັດທະນາຟີເຈີດ້ານ backend ດ້ວຍ Node.js ແລະ MongoDB ແລ້ວ ແລະ ຍັງກຳລັງຮຽນຮູ້ DevOps: CI/CD, ເຊີບເວີ ແລະ ການ deploy ລະບົບ. ເປົ້າໝາຍໄລຍະຍາວຄືການນຳໃຊ້ເຕັກໂນໂລຊີ ເພື່ອເຮັດໃຫ້ຊີວິດປະຈຳວັນງ່າຍຂຶ້ນ ສຳລັບຊຸມຊົນຂອງຂ້ອຍ ແລະ ກວ້າງໄກກວ່ານັ້ນ.",
    ],
    facts: [
      { term: "ມະຫາວິທະຍາໄລ", detail: "ມະຫາວິທະຍາໄລແຫ່ງຊາດ" },
      { term: "ການສຶກສາ", detail: "ວິທະຍາສາດຄອມພິວເຕີ, ຄະນະວິທະຍາສາດທຳມະຊາດ" },
      { term: "ຊັ້ນປີ", detail: "ປີທີ 4" },
      { term: "ມາຈາກ", detail: "ແຂວງອຸດົມໄຊ, ລາວ" },
    ],
    languages: "ພາສາ",
    languageList: [
      { name: "ລາວ", level: "ພາສາແມ່" },
      { name: "ໄທ", level: "ຄ່ອງແຄ້ວ" },
      { name: "ອັງກິດ", level: "ລະດັບກາງ-ສູງ" },
    ],
  },
  services: {
    title: "ບໍລິການ",
    lead: "ພາທຸລະກິດຂອງທ່ານ ໄປສູ່ອອນລາຍ ຕັ້ງແຕ່ແນວຄິດທຳອິດ ຈົນເຖິງເວັບທີ່ໃຊ້ງານໄດ້ຈິງ.",
    intro:
      "ລູກຄ້າຮູ້ຈັກຮ້ານຄ້າ, ຮ້ານອາຫານ ຫຼື ຄາເຟ່ ຂອງທ່ານຢູ່ໜ້າຮ້ານແລ້ວ. ຂ້ອຍສ້າງບ້ານອອນລາຍ ທີ່ຊ່ວຍໃຫ້ລູກຄ້າໃໝ່ຊອກຫາທ່ານເຫັນ, ເບິ່ງສິ່ງທີ່ທ່ານມີ ແລະ ຕິດຕໍ່ທ່ານໄດ້ງ່າຍ ເພື່ອໃຫ້ທຸລະກິດຂອງທ່ານສືບຕໍ່ເຮັດວຽກ ເຖິງແມ່ນວ່າຮ້ານຈະປິດແລ້ວ.",
    items: [
      {
        id: "website",
        title: "ເວັບໄຊ້ຄົບວົງຈອນ",
        desc: "ວາງແຜນ, ອອກແບບ, ພັດທະນາ ແລະ ເປີດໃຊ້ງານ ລວມທັງໂດເມນ. ທ່ານໄດ້ເວັບທີ່ໄວ ແລະ ໃຊ້ງານໄດ້ດີໃນທຸກມືຖື ໂດຍບໍ່ຕ້ອງກັງວົນເລື່ອງເຕັກນິກ.",
      },
      {
        id: "landing",
        title: "ໜ້າເວັບສຳລັບຮ້ານຄ້າ, ຮ້ານອາຫານ ແລະ ຄາເຟ່",
        desc: "ໜ້າດຽວທີ່ຊັດເຈນ ມີເມນູ ຫຼື ສິນຄ້າ, ເວລາເປີດ-ປິດ, ແຜນທີ່ໄປຫາຮ້ານ ແລະ ປຸ່ມຕິດຕໍ່ຜ່ານ WhatsApp ຫຼື Facebook ເພື່ອໃຫ້ລູກຄ້າຕິດຕໍ່ທ່ານໄດ້ໃນຄລິກດຽວ.",
      },
      {
        id: "personal",
        title: "ເວັບໄຊ້ສ້າງແບຣນສ່ວນຕົວ",
        desc: "ເວັບ Portfolio ຫຼື ໂປຣໄຟລ໌ ສຳລັບຟຣີແລນ, ຄຣີເອເຕີ ແລະ ມືອາຊີບ ທີ່ບອກວ່າທ່ານແມ່ນໃຜ, ຜົນງານຂອງທ່ານ ແລະ ວິທີຈ້າງທ່ານ.",
      },
      {
        id: "app",
        title: "ເວັບແອັບ",
        desc: "ລະບົບຈອງ, ສັ່ງຊື້ ຫຼື ເຄື່ອງມືຈັດການງ່າຍໆ ທີ່ອອກແບບຕາມວິທີທີ່ທຸລະກິດຂອງທ່ານເຮັດວຽກແທ້.",
      },
    ],
    processTitle: "ຂັ້ນຕອນການເຮັດວຽກ",
    process: [
      { title: "ລົມກັນ", desc: "ເຮົາລົມກັນກ່ຽວກັບທຸລະກິດ, ລູກຄ້າ ແລະ ສິ່ງທີ່ເວັບຕ້ອງເຮັດ." },
      { title: "ອອກແບບ", desc: "ຂ້ອຍອອກແບບໂຄງສ້າງ ແລະ ໜ້າຕາ ແລ້ວທ່ານໃຫ້ຄຳເຫັນ ກ່ອນເລີ່ມຂຽນໂຄດ." },
      { title: "ພັດທະນາ", desc: "ຂ້ອຍພັດທະນາເວັບ ໃຫ້ໄວ ແລະ ເໝາະກັບມືຖືເປັນຫຼັກ ພ້ອມອັບເດດຄວາມຄືບໜ້າໃຫ້ທ່ານເບິ່ງ." },
      { title: "ເປີດໃຊ້ງານ", desc: "ເວັບຂອງທ່ານເປີດໃຊ້ງານຈິງໃນໂດເມນຂອງທ່ານ ແລະ ຂ້ອຍສອນວິທີອັບເດດຂໍ້ມູນເອງ." },
    ],
    ctaText: "ມີຮ້ານຄ້າ, ຮ້ານອາຫານ ຫຼື ຄາເຟ່ ທີ່ຢາກມີໜ້າຢູ່ອອນລາຍບໍ?",
    cta: "ເລີ່ມໂປຣເຈັກ",
  },
  contact: {
    title: "ຕິດຕໍ່",
    lead: "ພ້ອມຮັບໂປຣເຈັກໃໝ່, ການຮ່ວມມື ແລະ ຕຳແໜ່ງງານ.",
    emailNote: "ອີເມວແມ່ນຊ່ອງທາງທີ່ໄວທີ່ສຸດໃນການຕິດຕໍ່ຂ້ອຍ.",
    formLabel: "ສົ່ງຂໍ້ຄວາມ",
    formNote:
      "ຂຽນຂໍ້ຄວາມ ແລ້ວສົ່ງທາງອີເມວ ຫຼື WhatsApp. ຂໍ້ຄວາມຈະຍັງຢູ່ບ່ອນນີ້ ຈົນກວ່າທ່ານຈະອອກຈາກໜ້ານີ້.",
    name: "ຊື່",
    email: "ອີເມວ",
    message: "ຂໍ້ຄວາມ",
    sendEmail: "ສົ່ງທາງອີເມວ",
    sendWhatsApp: "ສົ່ງທາງ WhatsApp",
    copy: "ສຳເນົາຂໍ້ຄວາມ",
    emailOpened:
      "ແອັບອີເມວຂອງທ່ານຄວນເປີດຂຶ້ນ ພ້ອມຂໍ້ຄວາມ. ຖ້າບໍ່ເປີດ, ກະລຸນາສຳເນົາຂໍ້ຄວາມ ຫຼື ສົ່ງທາງ WhatsApp ແທນ.",
    whatsappOpened: "WhatsApp ຄວນເປີດຂຶ້ນໃນແຖບໃໝ່ ພ້ອມຂໍ້ຄວາມຂອງທ່ານ.",
    copied: "ສຳເນົາຂໍ້ຄວາມແລ້ວ. ທ່ານສາມາດວາງໄດ້ທຸກບ່ອນ.",
    copyFailed: "ສຳເນົາບໍ່ໄດ້. ກະລຸນາເລືອກຂໍ້ຄວາມ ແລ້ວສຳເນົາເອງ.",
    fixFields: "ກະລຸນາແກ້ໄຂຊ່ອງທີ່ໝາຍໄວ້ ແລ້ວລອງໃໝ່ອີກຄັ້ງ.",
    subject: (name: string) => `ຂໍ້ຄວາມຈາກເວັບ Portfolio: ${name}`,
    errors: {
      nameRequired: "ກະລຸນາໃສ່ຊື່ຂອງທ່ານ.",
      emailRequired: "ກະລຸນາໃສ່ອີເມວຂອງທ່ານ.",
      emailInvalid: "ກະລຸນາໃສ່ອີເມວໃຫ້ຖືກຕ້ອງ.",
      messageRequired: "ກະລຸນາຂຽນຂໍ້ຄວາມສັ້ນໆ.",
      messageShort: "ກະລຸນາໃສ່ລາຍລະອຽດເພີ່ມອີກໜ້ອຍໜຶ່ງ (10 ຕົວອັກສອນຂຶ້ນໄປ).",
    },
  },
  footer: {
    email: "ອີເມວ",
  },
};

export const strings: Record<Lang, Strings> = { lo, en };
