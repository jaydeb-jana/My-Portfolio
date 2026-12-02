/**
 * Pure filtering and category-counting helpers for the FAQ Knowledge Base.
 * Supports case-insensitive matching across English questions, Bengali queries,
 * English answers, Bengali answers, and category labels.
 */

export function filterFaqItems(items, { category = 'All', query = '' } = {}) {
  const safeItems = Array.isArray(items) ? items : [];
  const normalizedCategory = typeof category === 'string' && category.trim() ? category.trim() : 'All';
  const normalizedQuery = typeof query === 'string' ? query.trim().toLowerCase() : '';

  return safeItems.filter((item) => {
    const matchesCategory =
      normalizedCategory === 'All' || item.category === normalizedCategory;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      item.question,
      item.bengaliQuery,
      item.answer,
      item.bengaliAnswer,
      item.category,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getFaqCategoryCounts(items, categories) {
  const safeItems = Array.isArray(items) ? items : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  return safeCategories.reduce((acc, category) => {
    if (category === 'All') {
      acc[category] = safeItems.length;
    } else {
      acc[category] = safeItems.filter((item) => item.category === category).length;
    }
    return acc;
  }, {});
}
