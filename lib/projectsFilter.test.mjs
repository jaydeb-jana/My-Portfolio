import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProjectsByCategory, getCategoryCounts } from './projectsFilter.js';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects.js';

test('filterProjectsByCategory returns all 8 real projects when All is selected', () => {
  const result = filterProjectsByCategory(PROJECTS, 'All');
  assert.equal(result.length, 8);
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjectsByCategory filters accurately by AI, SaaS, and Web categories', () => {
  const aiProjects = filterProjectsByCategory(PROJECTS, 'AI & Automation');
  assert.ok(aiProjects.length >= 2);
  assert.ok(aiProjects.every((item) => item.category === 'AI & Automation'));

  const saasProjects = filterProjectsByCategory(PROJECTS, 'Business & SaaS');
  assert.ok(saasProjects.length >= 2);
  assert.ok(saasProjects.every((item) => item.category === 'Business & SaaS'));

  const webProjects = filterProjectsByCategory(PROJECTS, 'Web & Native Tools');
  assert.ok(webProjects.length >= 2);
  assert.ok(webProjects.every((item) => item.category === 'Web & Native Tools'));
});

test('filterProjectsByCategory handles unknown category safely', () => {
  const result = filterProjectsByCategory(PROJECTS, 'NonExistent');
  assert.deepEqual(result, []);
});

test('getCategoryCounts computes accurate totals across all real project categories', () => {
  const counts = getCategoryCounts(PROJECTS, PROJECT_CATEGORIES);
  assert.equal(counts.All, PROJECTS.length);
  const sumSpecific =
    counts['AI & Automation'] +
    counts['Business & SaaS'] +
    counts['Web & Native Tools'];
  assert.equal(sumSpecific, PROJECTS.length);
});
