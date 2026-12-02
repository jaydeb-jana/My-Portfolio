/**
 * Verified Real Projects built by Jaydeb Jana.
 * Includes Font Awesome category/technology icons, verified links, problem statements,
 * and core capability breakdowns. Personal photographs are never used as project screenshots.
 */

export const PROJECT_CATEGORIES = [
  'All',
  'AI & Automation',
  'Business & SaaS',
  'Web & Native Tools',
];

export const PROJECT_WORKFLOW_STEPS = [
  {
    index: '01',
    iconClass: 'fa-solid fa-magnifying-glass',
    title: 'Real Problem Framing',
    summary:
      'Identify repetitive manual bottlenecks—like stock & invoice tracking, WhatsApp replies, or school information access—before writing code.',
  },
  {
    index: '02',
    iconClass: 'fa-solid fa-cubes',
    title: 'Clean Core Architecture',
    summary:
      'Structure modular JavaScript logic and custom engines that stay understandable, maintainable, and dependable as features evolve.',
  },
  {
    index: '03',
    iconClass: 'fa-solid fa-mobile-screen-button',
    title: 'Responsive & Fast UI',
    summary:
      'Optimize layouts for everyday Android phones and desktop monitors alike with clean typography, accessible controls, and fast loading.',
  },
  {
    index: '04',
    iconClass: 'fa-solid fa-rocket',
    title: 'Real-World Shipping',
    summary:
      'Deploy practical platforms on live hosting and publish code transparently on GitHub while iterating directly from real usage.',
  },
];

export const PROJECTS = [
  {
    id: 'ai-voice-assistant',
    slotNumber: '01',
    title: 'AI Voice Assistant',
    category: 'AI & Automation',
    status: 'Open Source on GitHub',
    iconClass: 'fa-solid fa-microphone-lines',
    accentLabel: 'Voice AI · Speech Workflow',
    isPlaceholder: false,
    summary:
      'Voice-powered AI assistant built to understand spoken commands and deliver intelligent conversational responses seamlessly.',
    details:
      'Engineered to bridge natural voice input with automated task execution and AI responses. The source repository is publicly available on Jaydeb Jana’s GitHub profile.',
    problemSolved:
      'Turns manual typing and repetitive command steps into hands-free spoken interaction.',
    keyCapabilities: [
      'Spoken voice command capture and conversational processing',
      'Automated response generation for everyday queries and actions',
      'Public open-source codebase hosted directly on GitHub',
    ],
    technologies: ['AI Voice', 'Automation', 'JavaScript', 'Speech Interaction'],
    screenshotPath: null,
    screenshotLabel: 'Voice Command Pipeline & Real-Time Response Architecture',
    liveDemoUrl: null,
    githubUrl: 'https://github.com/jaydeb-jana/AI-Voice-Assistant',
    githubLabel: 'GitHub Repository',
    featured: true,
  },
  {
    id: 'billing-master',
    slotNumber: '02',
    title: 'BillingMaster',
    category: 'Business & SaaS',
    status: 'Full Automation Suite',
    iconClass: 'fa-solid fa-file-invoice-dollar',
    accentLabel: 'Billing · Stock · Invoices',
    isPlaceholder: false,
    summary:
      'End-to-end billing management, stock and inventory control, and automated invoicing platform built for complete operational automation.',
    details:
      'BillingMaster brings together invoice generation, real-time stock tracking, and automated billing workflows into one structured business management system.',
    problemSolved:
      'Replaces error-prone paper registers and disconnected spreadsheets with one unified billing and stock engine.',
    keyCapabilities: [
      'Automated invoice generation and structured billing ledger',
      'Real-time stock and inventory management synced with sales',
      'End-to-end operational automation tailored for everyday retail and business workflows',
    ],
    technologies: ['Billing Automation', 'Stock Management', 'Invoicing', 'Web App'],
    screenshotPath: null,
    screenshotLabel: 'Automated Billing, Stock Ledger & Invoice Generation Engine',
    liveDemoUrl: null,
    githubUrl: 'https://github.com/jaydeb-jana',
    githubLabel: 'GitHub Profile',
    featured: true,
  },
  {
    id: 'appforge',
    slotNumber: '03',
    title: 'AppForge',
    category: 'Web & Native Tools',
    status: 'Proprietary Technology',
    iconClass: 'fa-brands fa-android',
    accentLabel: 'Web-to-App · Native Features',
    isPlaceholder: false,
    summary:
      'Custom-built web-to-app converter technology transforming web apps into native mobile experiences with push notifications and full native capabilities.',
    details:
      'Built on custom-developed conversion technology, AppForge bridges web platforms with native device features including push notifications and native mobile controls.',
    problemSolved:
      'Enables web applications to deliver native mobile functionality without rebuilding an entire product from scratch.',
    keyCapabilities: [
      'Custom-engineered web-to-app conversion architecture',
      'Native push notifications and deep mobile device capabilities',
      'Smooth app-like navigation and native feature integration',
    ],
    technologies: ['Custom Engine', 'Web-to-App', 'Push Notifications', 'Native Features'],
    screenshotPath: null,
    screenshotLabel: 'Custom Web-to-Native Conversion & Push Notification Bridge',
    liveDemoUrl: null,
    githubUrl: 'https://github.com/jaydeb-jana',
    githubLabel: 'GitHub Profile',
    featured: true,
  },
  {
    id: 'rankaro',
    slotNumber: '04',
    title: 'Rankaro — Authentic Google Review Collection SaaS',
    category: 'AI & Automation',
    status: 'Google Business SaaS',
    iconClass: 'fa-brands fa-google',
    accentLabel: 'GMB Automation · Review SaaS',
    isPlaceholder: false,
    summary:
      'Google My Business automation SaaS built to help businesses collect authentic customer reviews and strengthen local search presence.',
    details:
      'Rankaro streamlines Google Business Profile review collection with guided customer workflows designed around genuine, authentic customer feedback.',
    problemSolved:
      'Helps local businesses consistently earn genuine Google reviews without awkward manual follow-ups.',
    keyCapabilities: [
      'Google Business Profile workflow automation',
      'Frictionless authentic customer review collection journeys',
      'SaaS architecture focused on local search visibility and trust',
    ],
    technologies: ['SaaS', 'Google Business Automation', 'Review Workflow', 'Web Platform'],
    screenshotPath: null,
    screenshotLabel: 'Google Business Profile Review Automation Platform',
    liveDemoUrl: null,
    githubUrl: 'https://github.com/jaydeb-jana',
    githubLabel: 'GitHub Profile',
    featured: true,
  },
  {
    id: 'fastify-bot',
    slotNumber: '05',
    title: 'FastifyBot',
    category: 'AI & Automation',
    status: 'Custom Automation Engine',
    iconClass: 'fa-brands fa-whatsapp',
    accentLabel: 'WhatsApp Automation · Messaging',
    isPlaceholder: false,
    summary:
      'Custom-engineered WhatsApp automation system built for fast automated responses, messaging flows, and business communication.',
    details:
      'FastifyBot is a self-built WhatsApp automation tool designed to simplify repetitive customer messaging and trigger automated chat workflows reliably.',
    problemSolved:
      'Eliminates slow manual replies by automating recurring WhatsApp customer messages and support flows.',
    keyCapabilities: [
      'Self-built WhatsApp automation and reply engine',
      'Structured automated messaging flows for fast response times',
      'Designed for dependable everyday business communication',
    ],
    technologies: ['WhatsApp Automation', 'Messaging Flows', 'Bot Engine', 'JavaScript'],
    screenshotPath: null,
    screenshotLabel: 'Custom WhatsApp Automated Messaging & Workflow Engine',
    liveDemoUrl: null,
    githubUrl: 'https://github.com/jaydeb-jana',
    githubLabel: 'GitHub Profile',
    featured: true,
  },
  {
    id: 'champatala-high-school',
    slotNumber: '06',
    title: 'Champatala High School Website',
    category: 'Web & Native Tools',
    status: 'Live Website',
    iconClass: 'fa-solid fa-graduation-cap',
    accentLabel: 'School Portal · Live Deployment',
    isPlaceholder: false,
    summary:
      'Dedicated website designed and built by Jaydeb Jana for his own school, Champatala High School (H.S.), deployed live for students and visitors.',
    details:
      'Created to give Champatala High School (H.S.)—established in 1949 in Contai, Purba Medinipur—a clean, responsive online presence with fast static loading and mobile accessibility.',
    problemSolved:
      'Gives students, parents, and alumni a modern, mobile-friendly digital window into Champatala High School (H.S.).',
    keyCapabilities: [
      'Institution overview, academic streams, and school heritage presentation',
      'Mobile-first responsive layout optimized for everyday student devices',
      'Live public deployment at champatalahighschoolhs.netlify.app',
    ],
    technologies: ['Web Development', 'HTML5', 'CSS3', 'JavaScript'],
    screenshotPath: null,
    screenshotLabel: 'Live Institutional Web Portal — champatalahighschoolhs.netlify.app',
    liveDemoUrl: 'https://champatalahighschoolhs.netlify.app/',
    liveDemoLabel: 'Visit Live Website',
    githubUrl: 'https://github.com/jaydeb-jana',
    githubLabel: 'GitHub Profile',
    featured: true,
  },
  {
    id: 'restaurant-crm',
    slotNumber: '07',
    title: 'Restaurant CRM',
    category: 'Business & SaaS',
    status: 'Hospitality CRM',
    iconClass: 'fa-solid fa-utensils',
    accentLabel: 'Customer & Operations CRM',
    isPlaceholder: false,
    summary:
      'Purpose-built customer relationship management software tailored for restaurants to manage guests, orders, and operational follow-ups.',
    details:
      'Restaurant CRM helps food and hospitality businesses centralize customer profiles, streamline service coordination, and organize repeat customer relationships.',
    problemSolved:
      'Helps hospitality teams keep track of regular guests, preferences, and follow-up workflows in one organized hub.',
    keyCapabilities: [
      'Centralized restaurant guest records and order relationship tracking',
      'Streamlined hospitality workflow coordination for busy teams',
      'Clean web interface accessible across counter and mobile screens',
    ],
    technologies: ['CRM Architecture', 'Business Logic', 'Web Interface', 'Operations'],
    screenshotPath: null,
    screenshotLabel: 'Restaurant Guest Management & Order Workflow CRM',
    liveDemoUrl: null,
    githubUrl: 'https://github.com/jaydeb-jana',
    githubLabel: 'GitHub Profile',
    featured: false,
  },
  {
    id: 'zentro-money',
    slotNumber: '08',
    title: 'Zentro-Money',
    category: 'Business & SaaS',
    status: 'Recharge Software',
    iconClass: 'fa-solid fa-bolt',
    accentLabel: 'Digital Recharge Platform',
    isPlaceholder: false,
    summary:
      'Dedicated digital recharge software platform designed for fast, organized recharge processing and account workflows.',
    details:
      'Zentro-Money delivers a clean software workflow for managing recharge operations, tracking activity, and providing responsive access across devices.',
    problemSolved:
      'Simplifies high-frequency recharge operations into a clear, fast, and organized digital interface.',
    keyCapabilities: [
      'Dedicated digital recharge workflow and service interface',
      'Structured transaction tracking and operator-friendly layout',
      'Responsive web access designed for speed on mobile and desktop',
    ],
    technologies: ['Recharge Software', 'Transaction UI', 'JavaScript', 'Web Platform'],
    screenshotPath: null,
    screenshotLabel: 'Digital Recharge Processing & Service Dashboard',
    liveDemoUrl: null,
    githubUrl: 'https://github.com/jaydeb-jana',
    githubLabel: 'GitHub Profile',
    featured: false,
  },
];
