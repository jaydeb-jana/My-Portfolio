import { HOME_AI_FAQ, PROFILE, SITE_CONFIG, SOCIAL_LINKS } from '../data/profile.js';
import { FAQ_ITEMS } from '../data/faq.js';
import { PORTFOLIO_IMAGES } from '../data/images.js';
import { PROJECTS } from '../data/projects.js';

/**
 * Build consistent Next.js page metadata with canonical URL, keywords,
 * Open Graph social share card, Twitter/X card, and indexability flags.
 */
export function buildPageMetadata({ title, description, path = '/', keywords = [] }) {
  const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/|\/$/g, '')}/`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${PORTFOLIO_IMAGES.corporateFounder.localSrc}`;
  const mergedKeywords = Array.from(
    new Set([...(SITE_CONFIG.keywords || []), ...(Array.isArray(keywords) ? keywords : [])])
  );

  return {
    title,
    description,
    keywords: mergedKeywords,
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
 * Comprehensive Schema.org JSON-LD graph: WebSite + Person + Organization (Arventa Ventures).
 * Optimized for Google Knowledge Graph, Search, and AI Answer Engines (AEO).
 */
export function buildRootJsonLd() {
  const sameAs = SOCIAL_LINKS.filter((item) => item.id !== 'company').map((item) => item.url);
  const portraitUrl = `${SITE_CONFIG.siteUrl}${PORTFOLIO_IMAGES.corporateFounder.localSrc}`;
  const logoUrl = `${SITE_CONFIG.siteUrl}${PORTFOLIO_IMAGES.brandLogo.localSrc}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.siteUrl}/#website`,
        url: `${SITE_CONFIG.siteUrl}/`,
        name: `${PROFILE.name} — Personal Developer Portfolio`,
        alternateName: ['Jaydeb Jana Portfolio', 'Jaydeb Jana Developer'],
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
        givenName: 'Jaydeb',
        familyName: 'Jana',
        alternateName: [
          'Jaydeb Jana Developer',
          'Jaydeb Jana Web Developer',
          'Jaydeb Jana Arventa Ventures',
        ],
        url: `${SITE_CONFIG.siteUrl}/`,
        mainEntityOfPage: `${SITE_CONFIG.siteUrl}/`,
        image: {
          '@type': 'ImageObject',
          url: portraitUrl,
          width: PORTFOLIO_IMAGES.corporateFounder.width,
          height: PORTFOLIO_IMAGES.corporateFounder.height,
          caption: PORTFOLIO_IMAGES.corporateFounder.alt,
        },
        email: `mailto:${PROFILE.email}`,
        jobTitle: `${PROFILE.role} & ${PROFILE.position}`,
        knowsLanguage: ['en', 'bn'],
        description:
          'Jaydeb Jana is a software developer from Purba Gopinathpur, Chapatala More, Contai, West Bengal 721442, India, and the Founder & CEO of Arventa Ventures. He created AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, Restaurant CRM, Zentro-Money, and the Champatala High School (H.S.) website.',
        knowsAbout: [
          'JavaScript',
          'React',
          'Next.js',
          'Web Development',
          'SaaS Engineering',
          'AI Voice Assistant Development',
          'Billing and Inventory Automation',
          'Web-to-App Native Conversion Technology',
          'Google Business Profile Automation',
          'WhatsApp Business Automation',
          'Restaurant CRM Software',
          'Technical SEO',
          'AI Engine Optimization',
        ],
        worksFor: {
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
        },
        affiliation: {
          '@id': `${SITE_CONFIG.siteUrl}/#organization`,
        },
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: PROFILE.school,
          url: PROFILE.schoolWebsiteUrl,
        },
        homeLocation: {
          '@type': 'Place',
          name: PROFILE.location,
          hasMap: PROFILE.googleMapsUrl,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Purba Gopinathpur, Chapatala More',
            addressLocality: PROFILE.locality,
            addressRegion: PROFILE.region,
            postalCode: PROFILE.postalCode,
            addressCountry: 'IN',
          },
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
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: PORTFOLIO_IMAGES.brandLogo.width,
          height: PORTFOLIO_IMAGES.brandLogo.height,
        },
        slogan: PROFILE.companyMotto,
        description:
          'Arventa Ventures is a digital venture founded and led by Jaydeb Jana in Contai, West Bengal, India, focused on practical web software, SaaS platforms, and business automation.',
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
        url: `${SITE_CONFIG.siteUrl}/`,
        about: {
          '@id': `${SITE_CONFIG.siteUrl}/#person`,
        },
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
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.title,
            applicationCategory: project.category,
            operatingSystem: 'Web, Android',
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
 * ProfilePage JSON-LD builder for /about/.
 */
export function buildAboutProfileJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_CONFIG.siteUrl}/about/`,
    name: `About ${PROFILE.name} — ${PROFILE.role} & ${PROFILE.position}`,
    description:
      'Biography, engineering philosophy, Arventa Ventures leadership, software builds, and personal photography of Jaydeb Jana from Contai, West Bengal, India.',
    mainEntity: {
      '@id': `${SITE_CONFIG.siteUrl}/#person`,
    },
  };
}

/**
 * CollectionPage + SoftwareApplication catalog JSON-LD for /projects/.
 */
export function buildProjectsPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: `${SITE_CONFIG.siteUrl}/projects/`,
    name: `Projects by ${PROFILE.name} — Software, SaaS & Automation Builds`,
    description:
      'Verified showcase of 8 real software projects created by Jaydeb Jana including AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, Restaurant CRM, Zentro-Money, and the Champatala High School website.',
    about: {
      '@id': `${SITE_CONFIG.siteUrl}/#person`,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: project.title,
          applicationCategory: project.category,
          operatingSystem: 'Web, Android',
          description: `${project.summary} ${project.problemSolved}`,
          url: project.liveDemoUrl || project.githubUrl || `${SITE_CONFIG.siteUrl}/projects/`,
          creator: {
            '@id': `${SITE_CONFIG.siteUrl}/#person`,
          },
        },
      })),
    },
  };
}

/**
 * Education page JSON-LD highlighting Champatala High School (H.S.) and ongoing software engineering.
 */
export function buildEducationPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: `${SITE_CONFIG.siteUrl}/education/`,
    name: `Education — ${PROFILE.name} | ${PROFILE.school}`,
    description:
      'Academic background of Jaydeb Jana at Champatala High School (H.S.) (Estd. 1949) alongside self-directed web, SaaS, and automation engineering.',
    about: {
      '@id': `${SITE_CONFIG.siteUrl}/#person`,
    },
    mentions: {
      '@type': 'EducationalOrganization',
      name: PROFILE.school,
      foundingDate: '1949',
      url: PROFILE.schoolWebsiteUrl,
    },
  };
}

/**
 * ContactPage JSON-LD for /contact/.
 */
export function buildContactPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE_CONFIG.siteUrl}/contact/`,
    name: `Contact ${PROFILE.name} — ${PROFILE.position}`,
    description:
      'Official contact channels for Jaydeb Jana including email ceo@arventaventures.online, Contai West Bengal location details, and verified social profiles.',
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
