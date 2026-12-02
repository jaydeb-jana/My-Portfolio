/**
 * Pure filtering and counting utilities for the Projects showcase.
 */

export function filterProjectsByCategory(projects, activeCategory) {
  if (!Array.isArray(projects)) {
    return [];
  }
  if (!activeCategory || activeCategory === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === activeCategory);
}

export function getCategoryCounts(projects, categories) {
  const counts = {};
  const list = Array.isArray(projects) ? projects : [];
  const cats = Array.isArray(categories) ? categories : [];

  for (const cat of cats) {
    counts[cat] =
      cat === 'All'
        ? list.length
        : list.filter((project) => project.category === cat).length;
  }

  return counts;
}
