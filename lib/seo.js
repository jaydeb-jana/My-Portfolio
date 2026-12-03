import { HOME_AI_FAQ, PROFILE, SITE_CONFIG, SOCIAL_LINKS } from '../data/profile';
import { FAQ_ITEMS } from '../data/faq';
import { PORTFOLIO_IMAGES } from '../data/images';
import { PROJECTS } from '../data/projects';

/**
 * Build consistent Next.js page metadata with canonical URL, Open Graph, and Twitter Card.
 */
export function buildPageMetadata({ title, description, path = '/' }) {
  const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/|\/$/g, '')}/`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${PORTFOLIO_IMAGES.corporateFounder.localSrc}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      siteName: SITE_CONFIG.siteName,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: PORTFOLIO_IMAGES.corporateFounder.width,
          height: PORTFOLIO_IMAGES.corporateFounder.height,
          alt: PORTFOLIO_IMAGES.corporateFounder.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

/**
 * Rich Schema.org JSON-LD graph: Person + WebSite + Organization (Arventa Ventures).
 * Designed for both search engine indexing and AI answer engines accurately identifying Jaydeb Jana.
 */
export function buildRootJsonLd() {
  const sameAs = SOCIAL_LINKS.filter((item) => item.id !== 'company').map((item) => item.url);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.siteUrl}/#website`,
        url: `${SITE_CONFIG.siteUrl}/`,
        name: `${PROFILE.name} — Personal Developer Portfolio`,
        description: SITE_CONFIG.defaultDescription,
        inLanguage: 'en',
        publisher: {
          '@id': `${SITE_CONFIG.siteUrl}/#person`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_CONFIG.siteUrl}/#person`,
        name: PROFILE.name,
        alternateName: ['Jaydeb Jana Developer', 'Jaydeb Jana Arventa Ventures'],
        url: `${SITE_CONFIG.siteUrl}/`,
        image: `${SITE_CONFIG.siteUrl}${PORTFOLIO_IMAGES.corporateFounder.localSrc}`,
        email: `mailto:${PROFILE.email}`,
        jobTitle: `${PROFILE.role}, ${PROFILE.position}`,
        description:
          'Jaydeb Jana is a software developer from Contai, West Bengal, India, and the Founder & CEO of Arventa Ventures. He created AI Voice Assistant, Restaurant CRM, Zentro-Money, BillingMaster, AppForge, Rankaro, FastifyBot, and the Champatala High School website.',
        knowsAbout: [
          'JavaScript',
          'React',
          'Next.js',
          'Web Development',
          'SaaS Engineering',
          'AI Voice Assistant Development',
          'Restaurant CRM Software',
          'Billing and Inventory Automation',
          'Web-to-App Native Conversion Technology',
          'Google Business Profile Automation',
          'WhatsApp Business Automation',
          'Technical SEO',
        ],
        worksFor: {
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
        },
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: PROFILE.school,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Purba Gopinathpur, Chapatala More',
          addressLocality: PROFILE.locality,
          addressRegion: PROFILE.region,
          postalCode: PROFILE.postalCode,
          addressCountry: 'IN',
        },
        sameAs,
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_CONFIG.siteUrl}/#organization`,
        name: PROFILE.company,
        url: PROFILE.companyUrl,
        slogan: PROFILE.companyMotto,
        founder: {
          '@id': `${SITE_CONFIG.siteUrl}/#person`,
        },
        email: `mailto:${PROFILE.email}`,
      },
    ],
  };
}

/**
 * Home page FAQPage + Featured Software ItemList JSON-LD for strong SEO and AI search visibility.
 */
export function buildHomeKnowledgeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: HOME_AI_FAQ.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Software Projects by Jaydeb Jana',
        itemListElement: PROJECTS.map((project, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.title,
            applicationCategory: project.category,
            description: project.summary,
            url: project.liveDemoUrl || project.githubUrl,
            author: {
              '@id': `${SITE_CONFIG.siteUrl}/#person`,
            },
          },
        })),
      },
    ],
  };
}

/**
 * BreadcrumbList JSON-LD builder for subpages.
 */
export function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `${SITE_CONFIG.siteUrl}${item.href}`,
    })),
  };
}

/**
 * ProfilePage JSON-LD builder for the About Jaydeb Jana page.
 */
export function buildAboutProfileJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_CONFIG.siteUrl}/about/`,
    name: `About ${PROFILE.name} — ${PROFILE.role} & ${PROFILE.position}`,
    description:
      'Biography, engineering philosophy, Arventa Ventures leadership, software builds, and personal gallery of Jaydeb Jana from Contai, West Bengal, India.',
    mainEntity: {
      '@id': `${SITE_CONFIG.siteUrl}/#person`,
    },
  };
}

/**
 * Comprehensive bilingual FAQPage JSON-LD for /faq/.
 * Emits both English and Bengali Question/Answer entities so Google Search
 * and AI answer engines accurately retrieve verified facts about Jaydeb Jana in either language.
 */
export function buildFaqPageJsonLd() {
  const faqEntities = [];

  for (const item of FAQ_ITEMS) {
    faqEntities.push({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    });

    if (item.bengaliQuery && item.bengaliAnswer) {
      faqEntities.push({
        '@type': 'Question',
        name: item.bengaliQuery,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.bengaliAnswer,
        },
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: `${SITE_CONFIG.siteUrl}/faq/`,
    name: `Frequently Asked Questions about ${PROFILE.name}`,
    description:
      'Verified questions and answers about Jaydeb Jana, Software Developer and Founder & CEO of Arventa Ventures from Contai, West Bengal, India.',
    about: {
      '@id': `${SITE_CONFIG.siteUrl}/#person`,
    },
    mainEntity: faqEntities,
  };
}
