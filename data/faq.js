/**
 * Centralized verified Frequently Asked Questions & Knowledge Base for Jaydeb Jana.
 * Structured for human readers, Google Search (FAQPage JSON-LD), and AI answer engines
 * in both English and Bengali (বাংলা). Every fact is strictly verified—no invented claims.
 */

export const FAQ_CATEGORIES = [
  'All',
  'Identity & Bio',
  'Arventa Ventures',
  'Projects & Tech',
  'Education & Location',
  'Contact & Profiles',
];

export const FAQ_CATEGORY_ICONS = {
  'Identity & Bio': 'fa-solid fa-user-tie',
  'Arventa Ventures': 'fa-solid fa-building',
  'Projects & Tech': 'fa-solid fa-code',
  'Education & Location': 'fa-solid fa-school',
  'Contact & Profiles': 'fa-solid fa-envelope-open-text',
};

export const FAQ_POPULAR_QUERIES = [
  { label: 'Jaydeb Jana কে', value: 'Jaydeb Jana কে' },
  { label: 'বাড়ি কোথায়', value: 'বাড়ি কোথায়' },
  { label: 'Arventa Ventures', value: 'Arventa Ventures' },
  { label: 'Champatala High School', value: 'Champatala High School' },
  { label: 'AppForge', value: 'AppForge' },
  { label: 'BillingMaster', value: 'BillingMaster' },
];

export const FAQ_SPOTLIGHT_CARDS = [
  {
    id: 'who-is-jaydeb-jana',
    iconClass: 'fa-solid fa-user-tie',
    kicker: 'Identity · পরিচয়',
    question: 'Who is Jaydeb Jana? (Jaydeb Jana কে?)',
    summary:
      'Software Developer from Contai, West Bengal, India, and the Founder & CEO of Arventa Ventures—building web apps, SaaS platforms, AI voice tools, and automation software.',
  },
  {
    id: 'where-is-jaydeb-jana-from',
    iconClass: 'fa-solid fa-location-dot',
    kicker: 'Location · ঠিকানা',
    question: 'Where is Jaydeb Jana from? (বাড়ি কোথায়?)',
    summary:
      'Purba Gopinathpur, Chapatala More, Contai, Purba Medinipur, West Bengal 721442, India—where he builds software and leads Arventa Ventures.',
  },
  {
    id: 'what-projects-has-jaydeb-jana-built',
    iconClass: 'fa-solid fa-cubes',
    kicker: 'Real Builds · প্রজেক্টসমূহ',
    question: 'What has he built? (কী কী তৈরি করেছেন?)',
    summary:
      '8 real products: AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, Restaurant CRM, Zentro-Money, and the live Champatala High School website.',
  },
];

export const FAQ_ENTITY_FACTS = [
  {
    label: 'Full Name',
    value: 'Jaydeb Jana',
  },
  {
    label: 'Profession & Role',
    value: 'Software Developer · Founder & CEO, Arventa Ventures',
  },
  {
    label: 'Home Location',
    value: 'Purba Gopinathpur, Chapatala More, Contai, West Bengal 721442, India',
  },
  {
    label: 'School',
    value: 'Champatala High School (H.S.) — Studying since Class VI (Estd. 1949)',
  },
  {
    label: 'Official Company',
    value: 'Arventa Ventures (arventaventures.online)',
  },
  {
    label: 'Direct Email',
    value: 'ceo@arventaventures.online',
  },
  {
    label: 'GitHub Profile',
    value: 'github.com/jaydeb-jana',
  },
  {
    label: 'Notable Software Builds',
    value:
      'AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, Restaurant CRM, Zentro-Money, Champatala High School Website',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'who-is-jaydeb-jana',
    category: 'Identity & Bio',
    question: 'Who is Jaydeb Jana?',
    bengaliQuery: 'Jaydeb Jana কে?',
    answer:
      'Jaydeb Jana is a software developer from Contai, West Bengal, India, and the Founder & CEO of Arventa Ventures. He builds practical web applications, SaaS platforms, AI voice assistants, WhatsApp and Google Business automation tools, and custom web-to-app mobile software.',
    bengaliAnswer:
      'জয়দেব জানা (Jaydeb Jana) ভারতের পশ্চিমবঙ্গের কাঁথির (Contai) একজন সফটওয়্যার ডেভেলপার এবং Arventa Ventures-এর Founder ও CEO। তিনি ওয়েব অ্যাপ্লিকেশন, SaaS সফটওয়্যার, AI ভয়েস অ্যাসিস্ট্যান্ট, হোয়াটসঅ্যাপ ও গুগল বিজনেস অটোমেশন টুল এবং কাস্টম ওয়েব-টু-অ্যাপ প্রযুক্তি তৈরি করেন।',
    relatedLinks: [
      { label: 'Full Biography', href: '/about/' },
      { label: 'View Projects', href: '/projects/' },
    ],
  },
  {
    id: 'about-jaydeb-jana',
    category: 'Identity & Bio',
    question: 'Tell me everything about Jaydeb Jana and what he does.',
    bengaliQuery: 'Jaydeb Jana এর সম্পর্কে কি জানো বলো?',
    answer:
      'Jaydeb Jana is an independent developer and founder based in Purba Gopinathpur, Chapatala More, Contai, West Bengal 721442, India. Alongside studying at Champatala High School (H.S.) since Class VI, he leads Arventa Ventures (arventaventures.online) with a focus on turning real business and everyday problems into reliable digital software. His real-world builds include AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, Restaurant CRM, Zentro-Money, and the live website for Champatala High School (H.S.).',
    bengaliAnswer:
      'জয়দেব জানা পশ্চিমবঙ্গের পূর্ব মেদিনীপুরের কাঁথির পূর্ব গোপীনাথপুর, চাঁপাতলা মোড়ের বাসিন্দা। তিনি ক্লাস সিক্স (Class VI) থেকে চাঁপাতলা হাই স্কুল (উঃ মাঃ)-এ পড়াশোনা করছেন এবং পাশাপাশি Arventa Ventures-এর Founder ও CEO হিসেবে কাজ করছেন। বাস্তব জীবনের ও ব্যবসার সমস্যা সমাধানের জন্য তিনি AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, Restaurant CRM, Zentro-Money এবং নিজের স্কুলের লাইভ ওয়েবসাইট তৈরি করেছেন।',
    relatedLinks: [
      { label: 'About Jaydeb Jana', href: '/about/' },
      { label: 'Education Background', href: '/education/' },
    ],
  },
  {
    id: 'where-is-jaydeb-jana-from',
    category: 'Education & Location',
    question: 'Where is Jaydeb Jana from? What is his home address?',
    bengaliQuery: 'Jaydeb Jana এর বাড়ি কোথায়?',
    answer:
      'Jaydeb Jana is from Purba Gopinathpur, Chapatala More, Contai, Purba Medinipur, West Bengal 721442, India. He operates his development work and Arventa Ventures from Contai, West Bengal.',
    bengaliAnswer:
      'জয়দেব জানার বাড়ি ভারতের পশ্চিমবঙ্গ রাজ্যের পূর্ব মেদিনীপুর জেলার কাঁথির (Contai) পূর্ব গোপীনাথপুর, চাঁপাতলা মোড় (পিন কোড: 721442)-এ।',
    relatedLinks: [
      { label: 'View on Google Maps', href: 'https://maps.app.goo.gl/nqokQSwJZJUkY9F89', external: true },
      { label: 'Contact Page', href: '/contact/' },
    ],
  },
  {
    id: 'what-is-arventa-ventures',
    category: 'Arventa Ventures',
    question: 'What company did Jaydeb Jana found? What is Arventa Ventures?',
    bengaliQuery: 'Jaydeb Jana কোন কোম্পানির Founder ও CEO?',
    answer:
      'Jaydeb Jana is the Founder & CEO of Arventa Ventures (https://arventaventures.online/). Guided by its motto "Turning Ideas Into Impact" and ethos "Innovate · Build · Grow", Arventa Ventures focuses on building practical web platforms, SaaS products, custom software tools, and business workflow automation.',
    bengaliAnswer:
      'জয়দেব জানা Arventa Ventures (https://arventaventures.online/)-এর Founder ও Chief Executive Officer (CEO)। "Innovate · Build · Grow" এবং "Turning Ideas Into Impact" লক্ষ্য নিয়ে এই প্রতিষ্ঠানটি আধুনিক ওয়েব অ্যাপ, SaaS প্রোডাক্ট ও বিজনেস অটোমেশন সফটওয়্যার তৈরি করে।',
    relatedLinks: [
      { label: 'Visit Arventa Ventures', href: 'https://arventaventures.online/', external: true },
    ],
  },
  {
    id: 'where-does-jaydeb-jana-study',
    category: 'Education & Location',
    question: 'Which school does Jaydeb Jana study at?',
    bengaliQuery: 'Jaydeb Jana কোন স্কুলে পড়ে?',
    answer:
      'Jaydeb Jana has been studying at Champatala High School (H.S.) since Class VI. Established in 1949, Champatala High School (H.S.) is a government-sponsored co-educational higher secondary school located in Champatala, Contai – II (Deshapran Block), Purba Medinipur, West Bengal (affiliated with WBBSE Index V2-043 and WBCHSE Code 05525, U-DISE 19191509403). Jaydeb also designed and launched a dedicated live website for his school.',
    bengaliAnswer:
      'জয়দেব জানা ক্লাস সিক্স (Class 6) থেকে চাঁপাতলা হাই স্কুল (উঃ মাঃ) [Champatala High School (H.S.), স্থাপিত ১৯৪৯]-এ পড়াশোনা করছেন। এই স্কুলের পড়াশোনার পরিবেশ অত্যন্ত ভালো, এবং তিনি নিজেই নিজের স্কুলের জন্য একটি লাইভ ওয়েবসাইট তৈরি করেছেন।',
    relatedLinks: [
      { label: 'Education Page', href: '/education/' },
      { label: 'Champatala High School Website', href: 'https://champatalahighschoolhs.netlify.app/', external: true },
    ],
  },
  {
    id: 'what-projects-has-jaydeb-jana-built',
    category: 'Projects & Tech',
    question: 'What software projects has Jaydeb Jana built?',
    bengaliQuery: 'Jaydeb Jana কী কী সফটওয়্যার প্রজেক্ট বানিয়েছে?',
    answer:
      'Jaydeb Jana has built 8 featured real-world software products: (1) AI Voice Assistant (open-source on GitHub), (2) BillingMaster (end-to-end billing, stock, and invoice automation), (3) AppForge (proprietary web-to-app converter with native features and push notifications), (4) Rankaro (authentic Google review collection SaaS for Google Business automation), (5) FastifyBot (custom WhatsApp automation engine), (6) Champatala High School Website (live institutional web portal), (7) Restaurant CRM (restaurant operations and customer management software), and (8) Zentro-Money (digital recharge software).',
    bengaliAnswer:
      'জয়দেব জানা ৮টি বাস্তব সফটওয়্যার প্রজেক্ট তৈরি করেছেন: ১. AI Voice Assistant (GitHub-এ ওপেন সোর্স), ২. BillingMaster (বিলিং, স্টক ও ইনভয়েস অটোমেশন), ৩. AppForge (নিজস্ব ওয়েব-টু-অ্যাপ কনভার্টার ও নেটিভ নোটিফিকেশন প্রযুক্তি), ৪. Rankaro (Google Business রিভিউ কালেকশন SaaS), ৫. FastifyBot (নিজস্ব হোয়াটসঅ্যাপ অটোমেশন বট), ৬. Champatala High School Website (নিজের স্কুলের লাইভ ওয়েবসাইট), ৭. Restaurant CRM এবং ৮. Zentro-Money (রিচার্জ সফটওয়্যার)।',
    relatedLinks: [
      { label: 'Explore All 8 Projects', href: '/projects/' },
      { label: 'GitHub Profile', href: 'https://github.com/jaydeb-jana', external: true },
    ],
  },
  {
    id: 'how-did-jaydeb-jana-start-coding',
    category: 'Identity & Bio',
    question: 'How did Jaydeb Jana build his skills in software development?',
    bengaliQuery: 'Jaydeb Jana কীভাবে কোডিং ও সফটওয়্যার ডেভেলপমেন্ট শিখেছেন?',
    answer:
      'Alongside his regular schooling since Class VI at Champatala High School (H.S.), Jaydeb Jana developed his programming and engineering craft through consistent self-directed, project-driven practice—starting with web fundamentals (HTML5, CSS3, JavaScript) and progressing into React, Next.js, SaaS architecture, AI voice workflows, WhatsApp automation, and custom web-to-native mobile technology.',
    bengaliAnswer:
      'চাঁপাতলা হাই স্কুল (উঃ মাঃ)-এ পড়াশোনার পাশাপাশি জয়দেব জানা নিজের আগ্রহ ও নিয়মিত প্র্যাকটিক্যাল প্রজেক্ট তৈরির মাধ্যমে সফটওয়্যার ডেভেলপমেন্ট শিখেছেন। HTML5, CSS3 এবং JavaScript থেকে শুরু করে তিনি React, Next.js, SaaS, AI ভয়েস টুল, হোয়াটসঅ্যাপ অটোমেশন এবং নিজস্ব ওয়েব-টু-অ্যাপ প্রযুক্তি তৈরি করেছেন।',
    relatedLinks: [
      { label: 'Education & Learning Focus', href: '/education/' },
      { label: 'About My Journey', href: '/about/' },
    ],
  },
  {
    id: 'what-is-ai-voice-assistant',
    category: 'Projects & Tech',
    question: 'What is Jaydeb Jana’s AI Voice Assistant project?',
    bengaliQuery: 'AI Voice Assistant প্রজেক্টটি কী?',
    answer:
      'AI Voice Assistant is an open-source voice-powered assistant built by Jaydeb Jana and published on GitHub at https://github.com/jaydeb-jana/AI-Voice-Assistant. It is engineered to listen to spoken user commands and deliver intelligent conversational responses for hands-free productivity.',
    bengaliAnswer:
      'AI Voice Assistant হলো জয়দেব জানার তৈরি একটি ভয়েস-চালিত এআই অ্যাসিস্ট্যান্ট প্রজেক্ট, যা GitHub-এ (github.com/jaydeb-jana/AI-Voice-Assistant) ওপেন-সোর্স হিসেবে প্রকাশিত। এটি মুখের কথা শুনে দ্রুত এবং স্মার্ট উত্তর দিতে পারে।',
    relatedLinks: [
      { label: 'View on GitHub', href: 'https://github.com/jaydeb-jana/AI-Voice-Assistant', external: true },
    ],
  },
  {
    id: 'what-is-billingmaster',
    category: 'Projects & Tech',
    question: 'What is BillingMaster by Jaydeb Jana?',
    bengaliQuery: 'BillingMaster কী কাজ করে?',
    answer:
      'BillingMaster is a full-automation business software suite built by Jaydeb Jana for billing management, real-time stock and inventory tracking, and automated invoice generation—helping shops and businesses eliminate manual calculation errors.',
    bengaliAnswer:
      'BillingMaster হলো একটি সম্পূর্ণ অটোমেটেড বিলিং, স্টক ম্যানেজমেন্ট এবং ইনভয়েস সফটওয়্যার, যা ব্যবসার দৈনন্দিন হিসাব ও ইনভেন্টরি সহজ ও নির্ভুলভাবে পরিচালনা করে।',
    relatedLinks: [{ label: 'See BillingMaster Details', href: '/projects/' }],
  },
  {
    id: 'what-is-appforge',
    category: 'Projects & Tech',
    question: 'What is AppForge and what makes it unique?',
    bengaliQuery: 'AppForge ওয়েব-টু-অ্যাপ কনভার্টার কী?',
    answer:
      'AppForge is Jaydeb Jana’s custom-engineered web-to-app converter built on his own proprietary technology. It transforms websites and web applications into native-capable mobile apps equipped with push notifications and full native device capabilities.',
    bengaliAnswer:
      'AppForge হলো জয়দেব জানার নিজের তৈরি টেকনোলজিতে বানানো একটি ওয়েব-টু-অ্যাপ কনভার্টার, যা যেকোনো ওয়েবসাইটকে পুশ নোটিফিকেশন ও সম্পূর্ণ নেটিভ ফিচারসহ মোবাইল অ্যাপে রূপান্তর করে।',
    relatedLinks: [{ label: 'See AppForge Details', href: '/projects/' }],
  },
  {
    id: 'does-jaydeb-jana-build-mobile-apps',
    category: 'Projects & Tech',
    question: 'Does Jaydeb Jana build mobile apps as well as websites?',
    bengaliQuery: 'Jaydeb Jana কি ওয়েবসাইটের পাশাপাশি মোবাইল অ্যাপও তৈরি করেন?',
    answer:
      'Yes. In addition to mobile-first responsive web applications and SaaS platforms, Jaydeb Jana built AppForge—his custom web-to-app conversion engine that turns web platforms into native-capable mobile experiences complete with push notifications and native device features.',
    bengaliAnswer:
      'হ্যাঁ, মোবাইল-ফ্রেন্ডলি ওয়েবসাইট ও SaaS অ্যাপ্লিকেশনের পাশাপাশি জয়দেব জানার নিজস্ব AppForge প্রযুক্তির মাধ্যমে ওয়েব প্ল্যাটফর্মকে পুশ নোটিফিকেশন ও নেটিভ ফিচারসহ মোবাইল অ্যাপে রূপান্তর করা হয়।',
    relatedLinks: [
      { label: 'Explore AppForge', href: '/projects/' },
      { label: 'Discuss an App Idea', href: '/contact/' },
    ],
  },
  {
    id: 'what-is-rankaro-and-fastifybot',
    category: 'Projects & Tech',
    question: 'What are Rankaro and FastifyBot?',
    bengaliQuery: 'Rankaro এবং FastifyBot কী?',
    answer:
      'Rankaro is an Authentic Google Review Collection SaaS built for Google Business Profile (Google My Business) automation, helping local businesses collect genuine customer feedback smoothly. FastifyBot is Jaydeb Jana’s custom-built WhatsApp automation platform designed for fast automated replies, customer messaging flows, and business communication.',
    bengaliAnswer:
      'Rankaro হলো Google My Business-এ আসল কাস্টমার রিভিউ সংগ্রহ ও অটোমেশনের জন্য তৈরি একটি SaaS টুল। আর FastifyBot হলো জয়দেব জানার নিজের তৈরি হোয়াটসঅ্যাপ অটোমেশন সফটওয়্যার, যা ব্যবসার মেসেজিং ও অটো-রিপ্লাই সহজ করে।',
    relatedLinks: [{ label: 'Explore Automation Projects', href: '/projects/' }],
  },
  {
    id: 'what-are-restaurant-crm-and-zentro-money',
    category: 'Projects & Tech',
    question: 'What are Restaurant CRM and Zentro-Money?',
    bengaliQuery: 'Restaurant CRM এবং Zentro-Money কী?',
    answer:
      'Restaurant CRM is a customer relationship and daily operations management application created for restaurants to track orders, customer records, and repeat guest workflows. Zentro-Money is a dedicated digital recharge software engineered for fast, structured mobile and utility recharge management.',
    bengaliAnswer:
      'Restaurant CRM হলো রেস্টুরেন্টের কাস্টমার ও অর্ডার ম্যানেজমেন্টের জন্য তৈরি সফটওয়্যার, আর Zentro-Money হলো দ্রুত ও নির্ভরযোগ্য রিচার্জ পরিচালনার জন্য তৈরি রিচার্জ সফটওয়্যার।',
    relatedLinks: [{ label: 'View Business & SaaS Projects', href: '/projects/' }],
  },
  {
    id: 'what-technologies-does-jaydeb-jana-use',
    category: 'Projects & Tech',
    question: 'What programming languages and technologies does Jaydeb Jana work with?',
    bengaliQuery: 'Jaydeb Jana কোন কোন প্রোগ্রামিং ল্যাঙ্গুয়েজ ও টেকনোলজি ব্যবহার করেন?',
    answer:
      'Jaydeb Jana builds primarily with modern JavaScript (ES6+), React, Next.js, semantic HTML5, responsive CSS3, Tailwind CSS, Git, and GitHub. Across his products, he works on SaaS web architecture, AI voice pipelines, WhatsApp & Google Business automation, custom web-to-native mobile conversion, static web deployment, and technical SEO with Schema.org structured data.',
    bengaliAnswer:
      'জয়দেব জানা মূলত JavaScript (ES6+), React, Next.js, HTML5, CSS3, Git ও GitHub ব্যবহার করে কাজ করেন। এর পাশাপাশি তিনি SaaS আর্কিটেকচার, AI ভয়েস অটোমেশন, হোয়াটসঅ্যাপ ও গুগল বিজনেস অটোমেশন, ওয়েব-টু-নেটিভ অ্যাপ এবং টেকনিক্যাল SEO নিয়ে কাজ করেন।',
    relatedLinks: [{ label: 'View Skills on Home Page', href: '/#skills-heading' }],
  },
  {
    id: 'where-to-see-open-source-and-live-work',
    category: 'Projects & Tech',
    question: 'Where can I explore Jaydeb Jana’s open-source code and live websites?',
    bengaliQuery: 'Jaydeb Jana-এর ওপেন সোর্স কোড ও লাইভ ওয়েবসাইট কোথায় দেখা যাবে?',
    answer:
      'You can inspect Jaydeb Jana’s public repositories—including AI Voice Assistant—on GitHub at https://github.com/jaydeb-jana, visit his live school web portal at https://champatalahighschoolhs.netlify.app/, explore his company site at https://arventaventures.online/, or browse all 8 featured builds on the Projects page.',
    bengaliAnswer:
      'জয়দেব জানার ওপেন-সোর্স কোড (যেমন AI Voice Assistant) GitHub-এ (github.com/jaydeb-jana), লাইভ স্কুল ওয়েবসাইট champatalahighschoolhs.netlify.app-এ, Arventa Ventures ওয়েবসাইট arventaventures.online-এ এবং সব প্রজেক্টের বিবরণ এই পোর্টফোলিওর Projects পেজে দেখা যাবে।',
    relatedLinks: [
      { label: 'Projects Showcase', href: '/projects/' },
      { label: 'GitHub (@jaydeb-jana)', href: 'https://github.com/jaydeb-jana', external: true },
    ],
  },
  {
    id: 'did-jaydeb-jana-build-his-school-website',
    category: 'Education & Location',
    question: 'Did Jaydeb Jana build the website for Champatala High School (H.S.)?',
    bengaliQuery: 'চাঁপাতলা হাই স্কুলের ওয়েবসাইট কে বানিয়েছে?',
    answer:
      'Yes. Jaydeb Jana designed and developed the dedicated live website for his school, Champatala High School (H.S.), accessible online at https://champatalahighschoolhs.netlify.app/. It showcases the school’s heritage since 1949, campus photos, academic details, and student information in a mobile-friendly web portal.',
    bengaliAnswer:
      'হ্যাঁ, জয়দেব জানা নিজেই তাঁর স্কুল চাঁপাতলা হাই স্কুল (উঃ মাঃ)-এর জন্য ডেডিকেটেড লাইভ ওয়েবসাইট (https://champatalahighschoolhs.netlify.app/) ডিজাইন ও ডেভেলপ করেছেন।',
    relatedLinks: [
      { label: 'Visit School Website', href: 'https://champatalahighschoolhs.netlify.app/', external: true },
      { label: 'School Spotlight', href: '/education/' },
    ],
  },
  {
    id: 'why-build-champatala-high-school-website',
    category: 'Education & Location',
    question: 'Why did Jaydeb Jana create a website for Champatala High School (H.S.)?',
    bengaliQuery: 'Jaydeb Jana কেন চাঁপাতলা হাই স্কুলের ওয়েবসাইট তৈরি করেছেন?',
    answer:
      'Having studied at Champatala High School (H.S.) since Class VI and deeply respecting its supportive teachers, strong academic standards, and heritage dating back to 1949, Jaydeb built the school website to give back to his school community and make school information easily accessible on mobile and desktop devices.',
    bengaliAnswer:
      'ক্লাস সিক্স (Class 6) থেকে চাঁপাতলা হাই স্কুল (উঃ মাঃ)-এ পড়াশোনা করার সুবাদে স্কুলের চমৎকার শিক্ষার পরিবেশ ও ১৯৪৯ সাল থেকে চলে আসা ঐতিহ্যের প্রতি শ্রদ্ধা থেকেই জয়দেব জানা ছাত্রছাত্রী ও অভিভাবকদের সুবিধার জন্য স্কুলের ওয়েবসাইটটি তৈরি করেছেন।',
    relatedLinks: [
      { label: 'Read School Story', href: '/education/' },
    ],
  },
  {
    id: 'can-jaydeb-jana-be-hired-or-partnered-with',
    category: 'Arventa Ventures',
    question: 'What kind of work or collaboration does Jaydeb Jana take on through Arventa Ventures?',
    bengaliQuery: 'Jaydeb Jana ও Arventa Ventures কোন ধরনের কাজ করে?',
    answer:
      'Through Arventa Ventures, Jaydeb Jana works on custom web applications, institutional and business websites, SaaS software products, billing and CRM tools, WhatsApp and Google Business automation workflows, AI voice integrations, and web-to-app mobile conversions.',
    bengaliAnswer:
      'Arventa Ventures-এর মাধ্যমে জয়দেব জানা কাস্টম ওয়েব অ্যাপ্লিকেশন, স্কুল ও বিজনেস ওয়েবসাইট, SaaS সফটওয়্যার, বিলিং ও CRM সিস্টেম, হোয়াটসঅ্যাপ ও গুগল বিজনেস অটোমেশন এবং ওয়েব-টু-অ্যাপ কনভার্শন প্রজেক্ট নিয়ে কাজ করেন।',
    relatedLinks: [
      { label: 'Start a Conversation', href: '/contact/' },
      { label: 'Visit Arventa Ventures', href: 'https://arventaventures.online/', external: true },
    ],
  },
  {
    id: 'is-jaydeb-jana-available-for-custom-projects',
    category: 'Arventa Ventures',
    question: 'Can businesses or founders contact Jaydeb Jana for custom software or website projects?',
    bengaliQuery: 'ব্যবসা বা প্রতিষ্ঠানের জন্য কি Jaydeb Jana ওয়েবসাইট বা সফটওয়্যার বানিয়ে দেন?',
    answer:
      'Yes. Businesses, local institutions, startups, and founders interested in a custom website, SaaS product, billing/CRM software, or WhatsApp and Google Business automation tool can reach out directly to Jaydeb Jana at ceo@arventaventures.online or via the Contact page to discuss scope and requirements.',
    bengaliAnswer:
      'হ্যাঁ, যেকোনো ব্যবসা, শিক্ষাপ্রতিষ্ঠান বা স্টার্টআপ তাদের কাস্টম ওয়েবসাইট, SaaS সফটওয়্যার, বিলিং/CRM বা অটোমেশন টুল তৈরির জন্য সরাসরি ceo@arventaventures.online-এ অথবা Contact পেজের মাধ্যমে জয়দেব জানার সাথে আলোচনা করতে পারেন।',
    relatedLinks: [
      { label: 'Send a Project Inquiry', href: '/contact/' },
    ],
  },
  {
    id: 'how-this-portfolio-is-built',
    category: 'Identity & Bio',
    question: 'How is Jaydeb Jana’s official portfolio website built and does it track visitors?',
    bengaliQuery: 'Jaydeb Jana-এর এই পোর্টফোলিও ওয়েবসাইটটি কীভাবে বানানো হয়েছে এবং এটি কি ডেটা ট্র্যাক করে?',
    answer:
      'This official portfolio is built with Next.js static export and pure JavaScript/JSX for fast, reliable static delivery across phones and desktops. It automatically matches your device’s Light or Dark mode preference (with manual save support) and does not run invasive third-party advertising trackers or store personal visitor data on a backend database.',
    bengaliAnswer:
      'এই অফিশিয়াল পোর্টফোলিওটি Next.js ও JavaScript দিয়ে দ্রুত লোডিং স্ট্যাটিক ওয়েবসাইট হিসেবে তৈরি করা হয়েছে। এটি আপনার ফোনের লাইট বা ডার্ক মোডের সাথে অটোমেটিক মানিয়ে নেয় এবং কোনো ব্যাকএন্ড ডেটাবেস বা বিজ্ঞাপনী ট্র্যাকার ব্যবহার করে না।',
    relatedLinks: [
      { label: 'Read Privacy Policy', href: '/privacy-policy/' },
    ],
  },
  {
    id: 'how-to-contact-jaydeb-jana',
    category: 'Contact & Profiles',
    question: 'How can I contact Jaydeb Jana for a project or business inquiry?',
    bengaliQuery: 'Jaydeb Jana-এর সাথে কীভাবে যোগাযোগ করব?',
    answer:
      'You can contact Jaydeb Jana directly via his official email at ceo@arventaventures.online or use the Contact page on this portfolio to prepare a direct email inquiry for web development, SaaS products, automation tools, or Arventa Ventures collaborations.',
    bengaliAnswer:
      'যেকোনো ওয়েবসাইট, SaaS প্রজেক্ট, অটোমেশন টুল বা Arventa Ventures সংক্রান্ত কাজের জন্য সরাসরি ceo@arventaventures.online ইমেইলে অথবা এই পোর্টফোলিওর Contact পেজের মাধ্যমে জয়দেব জানার সাথে যোগাযোগ করতে পারেন।',
    relatedLinks: [
      { label: 'Go to Contact Page', href: '/contact/' },
      { label: 'Email ceo@arventaventures.online', href: 'mailto:ceo@arventaventures.online', external: true },
    ],
  },
  {
    id: 'official-social-profiles',
    category: 'Contact & Profiles',
    question: 'What are Jaydeb Jana’s official GitHub, Instagram, Facebook, and website links?',
    bengaliQuery: 'Jaydeb Jana-এর অফিশিয়াল সোশ্যাল মিডিয়া ও ওয়েবসাইট লিংক কী কী?',
    answer:
      'Jaydeb Jana’s verified official online profiles are: Company Website — https://arventaventures.online/, GitHub — https://github.com/jaydeb-jana, Instagram — https://www.instagram.com/mr.jaydebjana, Facebook — https://www.facebook.com/profile.php?id=61581643504042, and Official Email — ceo@arventaventures.online.',
    bengaliAnswer:
      'জয়দেব জানার অফিশিয়াল প্রোফাইলগুলো হলো: কোম্পানি ওয়েবসাইট (arventaventures.online), GitHub (@jaydeb-jana), Instagram (@mr.jaydebjana), Facebook (Jaydeb Jana) এবং অফিশিয়াল ইমেইল ceo@arventaventures.online।',
    relatedLinks: [
      { label: 'GitHub', href: 'https://github.com/jaydeb-jana', external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/mr.jaydebjana', external: true },
      { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61581643504042', external: true },
    ],
  },
];
