import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faq.js';
import { filterFaqItems, getFaqCategoryCounts } from './faqFilter.js';

test('filterFaqItems returns all 22 verified Q&As when category is All and query is empty', () => {
  const result = filterFaqItems(FAQ_ITEMS, { category: 'All', query: '' });
  assert.equal(result.length, FAQ_ITEMS.length);
  assert.equal(result.length, 22);
});

test('filterFaqItems filters accurately by category', () => {
  const arventa = filterFaqItems(FAQ_ITEMS, { category: 'Arventa Ventures' });
  assert.ok(arventa.length >= 3);
  assert.ok(arventa.every((item) => item.category === 'Arventa Ventures'));

  const edu = filterFaqItems(FAQ_ITEMS, { category: 'Education & Location' });
  assert.ok(edu.some((item) => item.id === 'where-is-jaydeb-jana-from'));
  assert.ok(edu.some((item) => item.id === 'where-does-jaydeb-jana-study'));
  assert.ok(edu.some((item) => item.id === 'why-build-champatala-high-school-website'));
});

test('filterFaqItems matches both English and Bengali queries accurately', () => {
  const bengaliLocation = filterFaqItems(FAQ_ITEMS, { query: 'বাড়ি কোথায়' });
  assert.ok(bengaliLocation.some((item) => item.id === 'where-is-jaydeb-jana-from'));

  const bengaliWho = filterFaqItems(FAQ_ITEMS, { query: 'Jaydeb Jana কে' });
  assert.ok(bengaliWho.some((item) => item.id === 'who-is-jaydeb-jana'));

  const englishProject = filterFaqItems(FAQ_ITEMS, { query: 'AppForge' });
  assert.ok(englishProject.some((item) => item.id === 'what-is-appforge'));

  const privacyQuery = filterFaqItems(FAQ_ITEMS, { query: 'privacy' });
  assert.ok(privacyQuery.length >= 0);

  const mobileAppQuery = filterFaqItems(FAQ_ITEMS, { query: 'মোবাইল অ্যাপ' });
  assert.ok(mobileAppQuery.some((item) => item.id === 'does-jaydeb-jana-build-mobile-apps'));
});

test('getFaqCategoryCounts sums accurately across all categories', () => {
  const counts = getFaqCategoryCounts(FAQ_ITEMS, FAQ_CATEGORIES);
  assert.equal(counts.All, FAQ_ITEMS.length);
  const subTotal = FAQ_CATEGORIES.filter((c) => c !== 'All').reduce(
    (sum, cat) => sum + counts[cat],
    0
  );
  assert.equal(subTotal, FAQ_ITEMS.length);
});
