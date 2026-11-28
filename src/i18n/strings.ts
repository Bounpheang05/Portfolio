/**
 * All UI copy, in Lao (default) and English.
 * `lo` is typed against `en`, so a missing key fails the build.
 * Per-item data copy (projects, skills) lives in src/data as `Localized`.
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
    about: "About",
    services: "Services",
    work: "Work",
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
    intro:
      "I'm Bounpheang Khampanyakhoun, a fourth-year computer science student at the National University of Laos and a frontend developer from Oudomxay Province.",
    mission:
      "I build fast, accessible interfaces with React and TypeScript. Now I'm learning the backend and DevOps side as well, on my way to becoming a full-stack developer who can build, ship and run the whole product.",
    cta: "Get in touch",
    seeWork: "See my work",
    available: "Available for work",
  },
  about: {
    title: "About",
    lead: "Software should be as considered as it is functional.",
    bio: [
      "I'm a fourth-year student at the National University of Laos, in the Faculty of Natural Sciences, majoring in Computer Science. I'm from Oudomxay Province in northern Laos.",
      "Alongside my studies I build for the web as a frontend developer with a background in UI/UX. I care about the details most people never notice: focus states, motion that means something, layouts that hold up at every screen size.",
      "Most of my time goes into the React ecosystem, performance work and architecture. The aim stays the same: products that are fast, accessible and pleasant to use.",
      "Next, I'm working toward full-stack development and DevOps: APIs, databases, CI/CD and deployment. The long-term goal is to use technology to make everyday life easier, for my community and beyond it.",
    ],
    facts: [
      { term: "University", detail: "National University of Laos" },
      { term: "Studying", detail: "Computer Science, Faculty of Natural Sciences" },
      { term: "Year", detail: "Fourth year" },
      { term: "From", detail: "Oudomxay Province, Laos" },
    ],
    stack: "Stack",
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
  work: {
    title: "Work",
    lead: "Selected projects. Some are still in progress.",
    demo: "Live demo",
    code: "Code",
    builtWith: "Built with",
    demoLabel: (title: string) => `${title}: live demo (opens in a new tab)`,
    codeLabel: (title: string) =>
      `${title}: source code on GitHub (opens in a new tab)`,
  },
  contact: {
    title: "Contact",
    lead: "Open to new projects, collaborations and roles.",
    emailNote: "Email is the quickest way to reach me.",
    formLabel: "Send a message",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Opening your email…",
    success: "Your email app should now be open with the message ready.",
    fixFields: "Please fix the highlighted fields and try again.",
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
    about: "ກ່ຽວກັບຂ້ອຍ",
    services: "ບໍລິການ",
    work: "ຜົນງານ",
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
    intro:
      "ຂ້ອຍຊື່ Bounpheang Khampanyakhoun, ນັກສຶກສາປີທີ 4 ສາຂາວິທະຍາສາດຄອມພິວເຕີ ມະຫາວິທະຍາໄລແຫ່ງຊາດ ແລະ ນັກພັດທະນາ Frontend ຈາກແຂວງອຸດົມໄຊ.",
    mission:
      "ຂ້ອຍສ້າງໜ້າເວັບທີ່ໄວ ແລະ ທຸກຄົນເຂົ້າເຖິງໄດ້ ດ້ວຍ React ແລະ TypeScript. ຕອນນີ້ຂ້ອຍກຳລັງຮຽນຮູ້ດ້ານ backend ແລະ DevOps ເພີ່ມເຕີມ ເພື່ອກ້າວໄປເປັນນັກພັດທະນາ Full Stack ທີ່ສາມາດສ້າງ, deploy ແລະ ດູແລລະບົບໄດ້ຕັ້ງແຕ່ຕົ້ນຈົນຈົບ.",
    cta: "ຕິດຕໍ່ຂ້ອຍ",
    seeWork: "ເບິ່ງຜົນງານ",
    available: "ພ້ອມຮັບວຽກ",
  },
  about: {
    title: "ກ່ຽວກັບຂ້ອຍ",
    lead: "ຊອບແວທີ່ດີ ຕ້ອງທັງໃຊ້ງານໄດ້ດີ ແລະ ຖືກອອກແບບຢ່າງໃສ່ໃຈ.",
    bio: [
      "ຂ້ອຍເປັນນັກສຶກສາປີທີ 4 ມະຫາວິທະຍາໄລແຫ່ງຊາດ, ຄະນະວິທະຍາສາດທຳມະຊາດ, ສາຂາວິທະຍາສາດຄອມພິວເຕີ. ຂ້ອຍມາຈາກແຂວງອຸດົມໄຊ ທາງພາກເໜືອຂອງລາວ.",
      "ຄຽງຄູ່ກັບການຮຽນ, ຂ້ອຍພັດທະນາເວັບໃນຖານະນັກພັດທະນາ Frontend ທີ່ມີພື້ນຖານດ້ານ UI/UX. ຂ້ອຍໃສ່ໃຈລາຍລະອຽດທີ່ຄົນສ່ວນຫຼາຍບໍ່ໄດ້ສັງເກດ ເຊັ່ນ: focus state, ການເຄື່ອນໄຫວທີ່ມີຄວາມໝາຍ ແລະ layout ທີ່ສະແດງຜົນໄດ້ດີໃນທຸກຂະໜາດໜ້າຈໍ.",
      "ເວລາສ່ວນໃຫຍ່ຂອງຂ້ອຍໝົດໄປກັບ React, ການປັບປຸງປະສິດທິພາບ ແລະ ການວາງໂຄງສ້າງລະບົບ. ເປົ້າໝາຍຍັງຄືເກົ່າ: ຜະລິດຕະພັນທີ່ໄວ, ທຸກຄົນເຂົ້າເຖິງໄດ້ ແລະ ໃຊ້ງານແລ້ວສະບາຍໃຈ.",
      "ກ້າວຕໍ່ໄປ, ຂ້ອຍກຳລັງມຸ່ງໄປສູ່ການເປັນນັກພັດທະນາ Full Stack ແລະ DevOps: API, ຖານຂໍ້ມູນ, CI/CD ແລະ ການ deploy ລະບົບ. ເປົ້າໝາຍໄລຍະຍາວຄືການນຳໃຊ້ເຕັກໂນໂລຊີ ເພື່ອເຮັດໃຫ້ຊີວິດປະຈຳວັນງ່າຍຂຶ້ນ ສຳລັບຊຸມຊົນຂອງຂ້ອຍ ແລະ ກວ້າງໄກກວ່ານັ້ນ.",
    ],
    facts: [
      { term: "ມະຫາວິທະຍາໄລ", detail: "ມະຫາວິທະຍາໄລແຫ່ງຊາດ" },
      { term: "ການສຶກສາ", detail: "ວິທະຍາສາດຄອມພິວເຕີ, ຄະນະວິທະຍາສາດທຳມະຊາດ" },
      { term: "ຊັ້ນປີ", detail: "ປີທີ 4" },
      { term: "ມາຈາກ", detail: "ແຂວງອຸດົມໄຊ, ລາວ" },
    ],
    stack: "ເຄື່ອງມືທີ່ໃຊ້",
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
  work: {
    title: "ຜົນງານ",
    lead: "ໂປຣເຈັກທີ່ຄັດເລືອກມາ. ບາງອັນຍັງຢູ່ໃນລະຫວ່າງພັດທະນາ.",
    demo: "ເບິ່ງຕົວຢ່າງ",
    code: "ໂຄດ",
    builtWith: "ສ້າງດ້ວຍ",
    demoLabel: (title: string) => `${title}: ເບິ່ງຕົວຢ່າງ (ເປີດໃນແຖບໃໝ່)`,
    codeLabel: (title: string) => `${title}: ໂຄດໃນ GitHub (ເປີດໃນແຖບໃໝ່)`,
  },
  contact: {
    title: "ຕິດຕໍ່",
    lead: "ພ້ອມຮັບໂປຣເຈັກໃໝ່, ການຮ່ວມມື ແລະ ຕຳແໜ່ງງານ.",
    emailNote: "ອີເມວແມ່ນຊ່ອງທາງທີ່ໄວທີ່ສຸດໃນການຕິດຕໍ່ຂ້ອຍ.",
    formLabel: "ສົ່ງຂໍ້ຄວາມ",
    name: "ຊື່",
    email: "ອີເມວ",
    message: "ຂໍ້ຄວາມ",
    send: "ສົ່ງຂໍ້ຄວາມ",
    sending: "ກຳລັງເປີດອີເມວ…",
    success: "ແອັບອີເມວຂອງທ່ານຄວນເປີດຂຶ້ນ ພ້ອມຂໍ້ຄວາມທີ່ຂຽນໄວ້ແລ້ວ.",
    fixFields: "ກະລຸນາແກ້ໄຂຊ່ອງທີ່ໝາຍໄວ້ ແລ້ວລອງໃໝ່ອີກຄັ້ງ.",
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
