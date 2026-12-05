import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARCHITECTURE_SPECS,
  EXPERIENCE_MILESTONES,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  STACK_CATEGORIES,
} from '../data/portfolio';
import {
  buildCommandItems,
  buildResumeHtml,
  filterProjects,
  getAdjacentProject,
  getCategoryCounts,
  searchCommandItems,
} from './portfolioLogic';

test('filterProjects returns all 10 curated projects including K-Means Customer Segmentation', () => {
  const result = filterProjects(PROJECTS, 'All');
  assert.equal(result.length, 10);
  assert.equal(result[0].id, 'siamese-bilstm-quora');
  assert.equal(ARCHITECTURE_SPECS[0].projectId, 'siamese-bilstm-quora');
  assert.ok(!result.some((p) => p.id === 'covid-bat-algorithm'));
  assert.ok(result.some((p) => p.id === 'kmeans-customer-segmentation'));
  assert.ok(result.some((p) => p.id === 'vitamin-deficiency-ensemble'));
  assert.ok(result.some((p) => p.id === 'delivery-duration-prediction'));
  assert.ok(result.some((p) => p.id === 'naive-bayes-nlp'));
  assert.ok(result.some((p) => p.id === 'sequence2sequence-models'));
});

test('filterProjects filters strictly by category', () => {
  const dlProjects = filterProjects(PROJECTS, 'Deep Learning & NLP');
  assert.equal(dlProjects.length, 6);
  assert.ok(dlProjects.every((p) => p.category === 'Deep Learning & NLP'));

  const cvMlProjects = filterProjects(PROJECTS, 'Computer Vision & ML');
  assert.equal(cvMlProjects.length, 4);
  assert.ok(cvMlProjects.every((p) => p.category === 'Computer Vision & ML'));
});

test('getCategoryCounts totals match project count', () => {
  const counts = getCategoryCounts(PROJECTS, PROJECT_CATEGORIES);
  assert.equal(counts.All, 10);
  const nonAllSum =
    counts['Deep Learning & NLP'] + counts['Computer Vision & ML'];
  assert.equal(nonAllSum, counts.All);
});

test('getAdjacentProject wraps cleanly in both directions', () => {
  const first = PROJECTS[0];
  const last = PROJECTS[PROJECTS.length - 1];

  assert.equal(getAdjacentProject(PROJECTS, first.id, 'prev')?.id, last.id);
  assert.equal(getAdjacentProject(PROJECTS, last.id, 'next')?.id, first.id);
  assert.equal(getAdjacentProject(PROJECTS, first.id, 'next')?.id, PROJECTS[1].id);
});

test('searchCommandItems matches Siamese Quora, Vitamin Deficiency, and K-Means projects', () => {
  const commands = buildCommandItems(PROJECTS, PROFILE.socials);

  const quoraResults = searchCommandItems(commands, 'Quora');
  assert.ok(quoraResults.length >= 1);
  assert.equal(quoraResults[0].target, 'siamese-bilstm-quora');

  const vitaminResults = searchCommandItems(commands, 'Vitamin');
  assert.ok(vitaminResults.length >= 1);
  assert.equal(vitaminResults[0].target, 'vitamin-deficiency-ensemble');

  const kmeansResults = searchCommandItems(commands, 'Mall Customer');
  assert.ok(kmeansResults.length >= 1);
  assert.equal(kmeansResults[0].target, 'kmeans-customer-segmentation');
});

test('buildResumeHtml outputs valid HTML with Siamese BiLSTM Quora and Django (Learning)', () => {
  const html = buildResumeHtml(PROFILE, PROJECTS, EXPERIENCE_MILESTONES, STACK_CATEGORIES);
  assert.ok(html.includes('Vydhyam Vishnusai'));
  assert.ok(html.includes('Duplicate Question Detection — Siamese BiLSTM'));
  assert.ok(html.includes('Django (Learning)'));
});
