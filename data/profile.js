/**
 * Centralized profile, brand, navigation, skills, and AI/SEO context data for Jaydeb Jana.
 * Update SITE_CONFIG.siteUrl when your final custom domain is confirmed.
 */

export const SITE_CONFIG = {
  siteUrl: 'https://jaydebjana.vercel.app',
  siteName: 'Jaydeb Jana',
  defaultTitle: 'Jaydeb Jana — Software Developer & Founder, CEO of Arventa Ventures',
  defaultDescription:
    'Official personal developer portfolio of Jaydeb Jana, Software Developer and Founder & CEO of Arventa Ventures from Contai, West Bengal, India. Creator of AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, Zentro-Money, Restaurant CRM, and Champatala High School website.',
  keywords: [
    'Jaydeb Jana',
    'Jaydeb Jana Developer',
    'Jaydeb Jana Portfolio',
    'Jaydeb Jana Web Developer',
    'Arventa Ventures',
    'Founder and CEO of Arventa Ventures',
    'Contai Software Developer',
    'Champatala High School Website',
    'AI Voice Assistant Jaydeb Jana',
    'BillingMaster',
    'AppForge',
    'Rankaro',
    'FastifyBot',
    'Restaurant CRM',
    'Zentro-Money',
  ],
  locale: 'en_IN',
};

export const PROFILE = {
  name: 'Jaydeb Jana',
  shortName: 'Jaydeb',
  role: 'Software Developer',
  position: 'Founder & CEO, Arventa Ventures',
  positionShort: 'Founder & CEO',
  company: 'Arventa Ventures',
  companyTagline: 'Innovate · Build · Grow',
  companyMotto: 'Turning Ideas Into Impact.',
  companyUrl: 'https://arventaventures.online/',
  email: 'ceo@arventaventures.online',
  location: 'Purba Gopinathpur, Chapatala More, Contai, West Bengal 721442, India',
  locationShort: 'Contai, West Bengal, India',
  locality: 'Contai',
  region: 'West Bengal',
  postalCode: '721442',
  country: 'India',
  googleMapsUrl: 'https://maps.app.goo.gl/nqokQSwJZJUkY9F89',
  school: 'Champatala High School (H.S.)',
  schoolWebsiteUrl: 'https://champatalahighschoolhs.netlify.app/',
  heroHeadline: 'Building Digital Experiences Through Technology & Creativity.',
  heroDescription:
    "I'm Jaydeb Jana, a developer and the Founder & CEO of Arventa Ventures. I build practical software products, automation tools, web applications, and digital experiences that turn ideas into real-world solutions.",
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@jaydeb-jana',
    url: 'https://github.com/jaydeb-jana',
    iconClass: 'fa-brands fa-github',
    description: 'Open-source code repositories, software builds, and development experiments.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@mr.jaydebjana',
    url: 'https://www.instagram.com/mr.jaydebjana',
    iconClass: 'fa-brands fa-instagram',
    description: 'Personal updates, snapshots, and creative moments.',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Jaydeb Jana',
    url: 'https://www.facebook.com/profile.php?id=61581643504042',
    iconClass: 'fa-brands fa-facebook-f',
    description: 'Community updates, personal posts, and direct connections.',
  },
  {
    id: 'company',
    label: 'Arventa Ventures',
    handle: 'arventaventures.online',
    url: 'https://arventaventures.online/',
    iconClass: 'fa-solid fa-building',
    description: 'Official website of Arventa Ventures, founded and led by Jaydeb Jana.',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Education', href: '/education/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Contact', href: '/contact/' },
];

export const DEVELOPER_FOCUS_AREAS = [
  {
    index: '01',
    title: 'Web, SaaS & Business Software',
    iconClass: 'fa-solid fa-layer-group',
    summary:
      'Building real-world business platforms including BillingMaster, Restaurant CRM, Zentro-Money, and Rankaro with modern JavaScript, React, and Next.js.',
    note: 'Product engineering',
  },
  {
    index: '02',
    title: 'AI, Messaging & Workflow Automation',
    iconClass: 'fa-solid fa-robot',
    summary:
      'Engineering intelligent automation systems such as AI Voice Assistant, FastifyBot for WhatsApp automation, and Google Business review workflows.',
    note: 'Automation focus',
  },
  {
    index: '03',
    title: 'Custom Web-to-App & Native Capabilities',
    iconClass: 'fa-solid fa-mobile-screen-button',
    summary:
      'Developing custom conversion technology through AppForge to turn web platforms into native-capable mobile experiences with push notifications.',
    note: 'Custom technology',
  },
];

export const JOURNEY_MILESTONES = [
  {
    index: '01',
    phase: 'Academic Foundation',
    title: 'Champatala High School (H.S.)',
    timeframe: 'School Foundation',
    isPlaceholderTimeframe: false,
    description:
      'Built an early foundation in structured problem-solving and technology at Champatala High School (H.S.), and later created a dedicated live website for the school.',
  },
  {
    index: '02',
    phase: 'Software Engineering',
    title: 'Building Practical Applications & Tools',
    timeframe: 'Ongoing',
    isPlaceholderTimeframe: false,
    description:
      'Developed multiple real-world projects spanning AI Voice Assistant, Restaurant CRM, Zentro-Money recharge software, and BillingMaster automation.',
  },
  {
    index: '03',
    phase: 'Custom Platforms & SaaS',
    title: 'AppForge, Rankaro & FastifyBot',
    timeframe: 'Active Builds',
    isPlaceholderTimeframe: false,
    description:
      'Created proprietary web-to-app technology (AppForge), authentic Google review SaaS (Rankaro), and custom WhatsApp automation (FastifyBot).',
  },
  {
    index: '04',
    phase: 'Entrepreneurship',
    title: 'Founder & CEO — Arventa Ventures',
    timeframe: 'Present',
    isPlaceholderTimeframe: false,
    description:
      'Leading Arventa Ventures from Contai, West Bengal, India with a focus on turning digital ideas into reliable software and practical impact.',
  },
];

export const SKILLS_GROUPS = [
  {
    category: 'Programming & Web Stack',
    status: 'Core Languages',
    items: [
      {
        name: 'JavaScript (ES6+)',
        note: 'Core language for web apps & automation',
        iconClass: 'fa-brands fa-js',
      },
      {
        name: 'React & Next.js',
        note: 'Interactive interfaces & static web architecture',
        iconClass: 'fa-brands fa-react',
      },
      {
        name: 'HTML5 & Semantic Markup',
        note: 'Accessible, SEO-structured web documents',
        iconClass: 'fa-brands fa-html5',
      },
      {
        name: 'CSS3 & Responsive UI',
        note: 'Mobile-first layouts, dark/light systems & 3D motion',
        iconClass: 'fa-brands fa-css3-alt',
      },
    ],
  },
  {
    category: 'Product & Automation Domains',
    status: 'Real Builds',
    items: [
      {
        name: 'AI Voice & Conversational Tools',
        note: 'Voice-driven assistant workflows (AI Voice Assistant)',
        iconClass: 'fa-solid fa-microphone-lines',
      },
      {
        name: 'CRM, Billing & Recharge Systems',
        note: 'BillingMaster, Restaurant CRM & Zentro-Money',
        iconClass: 'fa-solid fa-file-invoice-dollar',
      },
      {
        name: 'WhatsApp & Google Business Automation',
        note: 'FastifyBot messaging & Rankaro review SaaS',
        iconClass: 'fa-brands fa-whatsapp',
      },
      {
        name: 'Web-to-App Native Technology',
        note: 'Custom native wrapper & push notifications (AppForge)',
        iconClass: 'fa-brands fa-android',
      },
    ],
  },
  {
    category: 'Workflow, SEO & Leadership',
    status: 'Execution',
    items: [
      {
        name: 'Git & GitHub',
        note: 'Source control & public builds at github.com/jaydeb-jana',
        iconClass: 'fa-brands fa-git-alt',
      },
      {
        name: 'Technical SEO & Structured Data',
        note: 'Schema.org JSON-LD, semantic HTML & search clarity',
        iconClass: 'fa-solid fa-magnifying-glass-chart',
      },
      {
        name: 'Static & Web Deployment',
        note: 'Fast, portable production web hosting',
        iconClass: 'fa-solid fa-server',
      },
      {
        name: 'Founder & Product Strategy',
        note: 'Founder & CEO at Arventa Ventures',
        iconClass: 'fa-solid fa-building',
      },
    ],
  },
];

/**
 * Structured Knowledge & FAQ context designed for both human visitors,
 * search engine rich snippets, and AI search/answer engines asking about Jaydeb Jana.
 */
export const HOME_CONTEXT_SUMMARY = {
  lead:
    'Jaydeb Jana is a software developer from Purba Gopinathpur, Chapatala More, Contai, West Bengal 721442, India, and the Founder & CEO of Arventa Ventures (arventaventures.online). Studying at Champatala High School (H.S.) since Class VI, he builds practical web applications, SaaS tools, and business automation software.',
  highlights: [
    {
      label: 'Full Name & Role',
      value: 'Jaydeb Jana — Software Developer, Founder & CEO of Arventa Ventures',
    },
    {
      label: 'Notable Software Projects',
      value:
        'AI Voice Assistant, Restaurant CRM, Zentro-Money, BillingMaster, AppForge, Rankaro, FastifyBot, and Champatala High School Website',
    },
    {
      label: 'Base Location',
      value: 'Purba Gopinathpur, Chapatala More, Contai, West Bengal 721442, India',
    },
    {
      label: 'Official Contact & Profiles',
      value: 'ceo@arventaventures.online · github.com/jaydeb-jana · arventaventures.online',
    },
  ],
};

export const HOME_AI_FAQ = [
  {
    question: 'Who is Jaydeb Jana?',
    answer:
      'Jaydeb Jana is a software developer from Contai, West Bengal, India, and the Founder & CEO of Arventa Ventures. He focuses on building web applications, SaaS products, custom web-to-app technology, and business automation tools.',
  },
  {
    question: 'What company did Jaydeb Jana found?',
    answer:
      'Jaydeb Jana is the Founder & CEO of Arventa Ventures (https://arventaventures.online/), a digital venture focused on innovation, software building, and turning practical ideas into measurable digital impact.',
  },
  {
    question: 'What software projects has Jaydeb Jana built?',
    answer:
      'Jaydeb Jana has built a diverse suite of real-world software products including AI Voice Assistant, Restaurant CRM, Zentro-Money (recharge software), BillingMaster (billing, stock, and invoice automation), AppForge (custom web-to-app converter with native features and notifications), Rankaro (authentic Google review collection SaaS for Google Business automation), FastifyBot (custom WhatsApp automation), and a dedicated website for Champatala High School (H.S.), along with additional projects.',
  },
  {
    question: 'Where is Jaydeb Jana from and where did he study?',
    answer:
      'Jaydeb Jana is based in Purba Gopinathpur, Chapatala More, Contai, West Bengal 721442, India, and has been studying at Champatala High School (H.S.) since Class VI.',
  },
  {
    question: 'How can someone contact Jaydeb Jana or view his work?',
    answer:
      'You can reach Jaydeb Jana directly by email at ceo@arventaventures.online, explore his repositories on GitHub at github.com/jaydeb-jana, visit Arventa Ventures at arventaventures.online, or connect via his official Instagram (@mr.jaydebjana) and Facebook profiles.',
  },
];

export const SCHOOL_PROFILE = {
  name: 'Champatala High School (H.S.)',
  established: '1949',
  type: 'Government-Sponsored Co-Educational Higher Secondary Institution',
  location: 'Champatala, Contai – II (Deshapran Block), Purba Medinipur, West Bengal 721442',
  boards: 'WBBSE (Secondary) & WBCHSE (Higher Secondary)',
  medium: 'Bengali Medium · Classes V to XII',
  udiseCode: '19191509403',
  wbbseIndex: 'V2-043',
  wbchseCode: '05525',
  websiteUrl: 'https://champatalahighschoolhs.netlify.app/',
  studentJourneyNote:
    'I have been studying at Champatala High School (H.S.) since Class VI. Its supportive teachers, disciplined academic environment, and strong emphasis on character shaped my curiosity—and inspired me to design and build a dedicated live website for my school.',
};

export const EDUCATION_TIMELINE = [
  {
    id: 'champatala-high-school',
    index: '01',
    stage: 'School Education · Class VI Onward',
    institution: 'Champatala High School (H.S.)',
    location: 'Champatala, Contai – II (Deshapran Block), Purba Medinipur, West Bengal 721442',
    period: 'Class VI Onward',
    iconClass: 'fa-solid fa-school',
    details:
      'Studying at Champatala High School (H.S.) since Class 6—a respected government-sponsored higher secondary institution established in 1949. Beyond regular academics, I designed and built a dedicated live web portal for my school so students, parents, and visitors can access school information cleanly from any device.',
    highlights: [
      { label: 'Recognized Boards', value: 'WBBSE (Index: V2-043) & WBCHSE (Code: 05525)' },
      { label: 'Institution Type', value: 'Govt.-Sponsored Co-Ed H.S. School (Estd. 1949)' },
      { label: 'Special Contribution', value: 'Built & Launched Champatala High School Website' },
    ],
  },
  {
    id: 'technical-learning',
    index: '02',
    stage: 'Self-Directed Technical Study',
    institution: 'Full-Stack Web, SaaS & Automation Engineering',
    location: 'Contai, West Bengal, India',
    period: 'Ongoing',
    iconClass: 'fa-solid fa-laptop-code',
    details:
      'Practical, project-driven computer science and software development study focused on JavaScript, React, Next.js, static web architecture, AI voice pipelines, business automation, and custom web-to-native mobile tools.',
    highlights: [
      { label: 'Core Languages & UI', value: 'JavaScript (ES6+), React, Next.js, HTML5, CSS3' },
      { label: 'Applied Builds', value: 'AI Voice Assistant, BillingMaster, AppForge, FastifyBot' },
      { label: 'Public Practice', value: 'Open repositories on github.com/jaydeb-jana' },
    ],
  },
  {
    id: 'venture-leadership-learning',
    index: '03',
    stage: 'Applied Entrepreneurship',
    institution: 'Arventa Ventures — Product & Technical Leadership',
    location: 'Purba Gopinathpur, Contai, West Bengal',
    period: 'Present',
    iconClass: 'fa-solid fa-building',
    details:
      'Hands-on learning in product architecture, business problem-solving, Google Business automation (Rankaro), CRM & billing systems, and delivering reliable digital products as Founder & CEO of Arventa Ventures.',
    highlights: [
      { label: 'Role', value: 'Founder & Chief Executive Officer' },
      { label: 'Core Focus', value: 'Business Automation, SaaS & Digital Solutions' },
      { label: 'Official Platform', value: 'arventaventures.online' },
    ],
  },
];

export const EDUCATION_STUDY_DOMAINS = [
  {
    index: '01',
    iconClass: 'fa-brands fa-js',
    title: 'Modern Web Architecture',
    summary:
      'Mastering clean semantic HTML5, responsive CSS systems, modular JavaScript, React, and static Next.js deployments that load smoothly on everyday mobile networks.',
  },
  {
    index: '02',
    iconClass: 'fa-solid fa-robot',
    title: 'AI & Workflow Automation',
    summary:
      'Exploring speech interaction through AI Voice Assistant, custom WhatsApp chat automation in FastifyBot, and Google Business Profile workflows in Rankaro.',
  },
  {
    index: '03',
    iconClass: 'fa-solid fa-file-invoice-dollar',
    title: 'Business Operations Systems',
    summary:
      'Designing structured data workflows for real local businesses—covering BillingMaster invoicing & stock control, Restaurant CRM, and Zentro-Money recharge operations.',
  },
  {
    index: '04',
    iconClass: 'fa-brands fa-android',
    title: 'Web-to-Native Mobile Craft',
    summary:
      'Researching custom mobile wrappers, native device capabilities, and push notifications to power AppForge’s web-to-app conversion engine.',
  },
];

export const LEARNING_PILLARS = [
  {
    title: 'Current Learning Focus',
    items: [
      'Modern JavaScript, React, Next.js, and scalable component architectures',
      'AI voice interfaces, WhatsApp workflows, and business process automation',
      'Custom web-to-native mobile bridges, push notifications, and SaaS systems',
      'Core Web Vitals performance, accessibility, and technical SEO',
    ],
  },
  {
    title: 'Future Academic & Engineering Goals',
    items: [
      'Continuing strong academic discipline while expanding computer science depth',
      'Advancing proprietary capabilities across AppForge, Rankaro, BillingMaster, and FastifyBot',
      'Publishing clean open-source utilities and developer documentation on GitHub',
      'Growing Arventa Ventures into a trusted technology studio delivering measurable impact',
    ],
  },
];

export const CONTACT_COLLAB_AREAS = [
  {
    iconClass: 'fa-solid fa-code',
    title: 'Web & SaaS Development',
    description:
      'Fast, responsive websites, institutional portals, billing suites, and custom SaaS platforms tailored to real operational needs.',
  },
  {
    iconClass: 'fa-solid fa-robot',
    title: 'Automation & Custom Tools',
    description:
      'WhatsApp workflows (FastifyBot), Google Business review automation (Rankaro), AI voice tools, and web-to-app builds (AppForge).',
  },
  {
    iconClass: 'fa-solid fa-handshake',
    title: 'Arventa Ventures & Collaboration',
    description:
      'Direct founder inquiries, digital product partnerships, technical discussions, or open-source collaboration on GitHub.',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    index: '01',
    iconClass: 'fa-solid fa-compass-drafting',
    title: 'Real Utility Over Hype',
    summary:
      'Every product starts with a genuine everyday problem—whether automating invoices and stock in BillingMaster, organizing restaurant operations, or streamlining customer reviews in Rankaro.',
  },
  {
    index: '02',
    iconClass: 'fa-solid fa-microchip',
    title: 'Own the Core Technology',
    summary:
      'Instead of relying only on surface templates, I invest time in building foundational systems myself—like AppForge’s web-to-app native engine and FastifyBot’s custom WhatsApp automation.',
  },
  {
    index: '03',
    iconClass: 'fa-solid fa-mobile-screen-button',
    title: 'Mobile-First Speed & Clarity',
    summary:
      'Great software should feel effortless on everyday Android phones as well as large desktop displays, with fast static delivery, responsive layouts, and clean Light & Dark readability.',
  },
  {
    index: '04',
    iconClass: 'fa-solid fa-seedling',
    title: 'Honest Craft & Steady Growth',
    summary:
      'I value transparent communication, clean maintainable JavaScript architectures, open repositories on GitHub, and building a lasting reputation through real shipped work.',
  },
];

export const ABOUT_VENTURE_PILLARS = [
  {
    iconClass: 'fa-solid fa-cubes',
    title: 'Practical Software Products',
    description:
      'Designing business-ready web platforms, SaaS applications, and automation software built around everyday operational clarity.',
  },
  {
    iconClass: 'fa-solid fa-gears',
    title: 'Workflow & Messaging Automation',
    description:
      'Reducing manual repetition through intelligent voice assistants, WhatsApp messaging flows, and Google Business Profile tools.',
  },
  {
    iconClass: 'fa-solid fa-globe',
    title: 'Reliable Digital Presence',
    description:
      'Crafting fast, SEO-structured websites and native-capable mobile experiences that help institutions and businesses grow online.',
  },
];

export const ABOUT_PERSPECTIVES = [
  {
    index: '01',
    iconClass: 'fa-solid fa-code',
    title: 'Development Interests',
    body: 'Architecting modular JavaScript, React, and Next.js interfaces, exploring speech and messaging automation, and creating custom web-to-native bridges.',
  },
  {
    index: '02',
    iconClass: 'fa-solid fa-camera-retro',
    title: 'Visual Craft & Framing',
    body: 'Beyond code structure, I pay close attention to typography, spacing rhythm, natural photography framing, and subtle motion that respects the reader.',
  },
  {
    index: '03',
    iconClass: 'fa-solid fa-graduation-cap',
    title: 'Roots & Community',
    body: 'Grounded in Purba Gopinathpur, Contai, West Bengal—where early school days at Chapatalta High School inspired me to build and launch a live website for my own school.',
  },
  {
    index: '04',
    iconClass: 'fa-solid fa-rocket',
    title: 'Long-Term Direction',
    body: 'Deepening software engineering craftsmanship, sharing more open projects on GitHub, and growing Arventa Ventures into a trusted digital product company.',
  },
];
