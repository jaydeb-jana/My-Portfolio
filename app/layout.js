import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import { ThemeProvider } from '../components/ThemeProvider';
import { SITE_CONFIG } from '../data/profile';
import { PORTFOLIO_IMAGES } from '../data/images';
import { THEME_STORAGE_KEY } from '../lib/themePreference';
import { buildPageMetadata, buildRootJsonLd } from '../lib/seo';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const MAIN_FAVICON_PATH = PORTFOLIO_IMAGES.brandLogo.faviconSrc;

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  ...buildPageMetadata({
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    path: '/',
  }),
  authors: [{ name: 'Jaydeb Jana', url: SITE_CONFIG.siteUrl }],
  creator: 'Jaydeb Jana',
  publisher: 'Arventa Ventures',
  category: 'Technology',
  icons: {
    icon: [
      { url: MAIN_FAVICON_PATH, type: 'image/png', sizes: '256x256' },
    ],
    shortcut: [MAIN_FAVICON_PATH],
    apple: [MAIN_FAVICON_PATH],
  },
  verification: {
    google: 'TbPsFplhjlTrNU-XtFbfIH87xVLEYQXlMb2BRYKm2Do',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#070B14' },
    { media: '(prefers-color-scheme: light)', color: '#F6F8FC' },
  ],
  width: 'device-width',
  initialScale: 1,
};

/**
 * Synchronous pre-paint theme boot script.
 * Priority: saved localStorage choice -> device prefers-color-scheme -> Light Mode fallback.
 */
const THEME_INIT_SCRIPT = `(function(){try{var saved=null;try{saved=window.localStorage.getItem('${THEME_STORAGE_KEY}');}catch(err){saved=null;}var theme;if(saved==='light'||saved==='dark'){theme=saved;}else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){theme='dark';}else{theme='light';}var root=document.documentElement;if(theme==='dark'){root.classList.add('dark');}else{root.classList.remove('dark');}root.setAttribute('data-theme',theme);root.style.colorScheme=theme;}catch(e){var r=document.documentElement;r.classList.remove('dark');r.setAttribute('data-theme','light');r.style.colorScheme='light';}})();`;

export default function RootLayout({ children }) {
  const rootJsonLd = buildRootJsonLd();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" title="LLMs Context" href="/llms.txt" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#0B1324] dark:bg-[#070B14] dark:text-[#F4F7FB] ambient-canvas">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-sky-400 dark:focus:text-[#06101F]"
          >
            Skip to main content
          </a>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
          />

          <Header />

          <main id="main-content" className="flex-1">
            {children}
          </main>

          <Footer />
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
