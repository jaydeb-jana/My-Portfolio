import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SITE_CONFIG } from '../data/profile.js';
import {
  buildAboutProfileJsonLd,
  buildContactPageJsonLd,
  buildEducationPageJsonLd,
  buildFaqPageJsonLd,
  buildHomeKnowledgeJsonLd,
  buildPageMetadata,
  buildProjectsPageJsonLd,
  buildRootJsonLd,
} from './seo.js';

const ROOT_DIR = process.cwd();

test('SITE_CONFIG.siteUrl points to canonical production URL https://jaydebjana.vercel.app', () => {
  assert.equal(SITE_CONFIG.siteUrl, 'https://jaydebjana.vercel.app');
});

test('buildPageMetadata generates canonical, OpenGraph, and Twitter metadata for jaydebjana.vercel.app', () => {
  const meta = buildPageMetadata({
    title: 'About Jaydeb Jana',
    description: 'Verified biography of Jaydeb Jana.',
    path: '/about',
  });

  assert.equal(meta.alternates.canonical, 'https://jaydebjana.vercel.app/about/');
  assert.equal(meta.openGraph.url, 'https://jaydebjana.vercel.app/about/');
  assert.equal(meta.openGraph.images[0].url, 'https://jaydebjana.vercel.app/images/corporate-founder-portrait.webp');
  assert.equal(meta.twitter.card, 'summary_large_image');
  assert.ok(Array.isArray(meta.keywords) && meta.keywords.includes('Jaydeb Jana'));
});

test('Schema.org JSON-LD builders emit valid entities across Root, Home, About, Education, Projects, FAQ, and Contact', () => {
  const root = buildRootJsonLd();
  assert.equal(root['@graph'].length, 3);
  const person = root['@graph'].find((n) => n['@type'] === 'Person');
  const org = root['@graph'].find((n) => n['@type'] === 'Organization');
  assert.equal(person.url, 'https://jaydebjana.vercel.app/');
  assert.equal(org.logo.url, 'https://jaydebjana.vercel.app/images/jaydeb-main-logo.webp');

  const home = buildHomeKnowledgeJsonLd();
  assert.equal(home['@graph'][0]['@type'], 'FAQPage');
  assert.equal(home['@graph'][1]['@type'], 'ItemList');
  assert.equal(home['@graph'][1].numberOfItems, 8);

  assert.equal(buildAboutProfileJsonLd()['@type'], 'ProfilePage');
  assert.equal(buildEducationPageJsonLd()['@type'], 'WebPage');
  assert.equal(buildProjectsPageJsonLd()['@type'], 'CollectionPage');
  assert.equal(buildContactPageJsonLd()['@type'], 'ContactPage');
  assert.equal(buildFaqPageJsonLd().mainEntity.length, 44);
});

test('public/sitemap.xml, public/robots.txt, public/llms.txt, and public/llms-full.txt use jaydebjana.vercel.app with zero example.com links', () => {
  const sitemap = fs.readFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), 'utf8');
  const robots = fs.readFileSync(path.join(ROOT_DIR, 'public', 'robots.txt'), 'utf8');
  const llms = fs.readFileSync(path.join(ROOT_DIR, 'public', 'llms.txt'), 'utf8');
  const llmsFull = fs.readFileSync(path.join(ROOT_DIR, 'public', 'llms-full.txt'), 'utf8');

  for (const content of [sitemap, robots, llms, llmsFull]) {
    assert.equal(content.includes('example.com'), false);
    assert.ok(content.includes('https://jaydebjana.vercel.app'));
  }

  for (const route of ['/', '/about/', '/education/', '/projects/', '/faq/', '/contact/', '/privacy-policy/']) {
    assert.ok(sitemap.includes(`<loc>https://jaydebjana.vercel.app${route}</loc>`), `Missing route in sitemap: ${route}`);
  }

  assert.ok(robots.includes('Disallow: /api/'));
  assert.ok(robots.includes('Sitemap: https://jaydebjana.vercel.app/sitemap.xml'));
  assert.ok(robots.includes('GPTBot'));
  assert.ok(robots.includes('PerplexityBot'));
  assert.ok(llms.includes('llms-full.txt'));
  assert.ok(llmsFull.includes('BillingMaster'));
});
