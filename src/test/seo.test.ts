import { describe, expect, test } from 'vitest';
import { FAQS } from '../data/faqs';
import { getPageSeo, NOT_FOUND, PAGES } from '../data/seo';
import { SITE_URL } from '../data/site';
import { renderHead } from '../lib/head';
import { buildStructuredData } from '../lib/structuredData';

const graphFor = (path: string) => buildStructuredData(path)?.['@graph'] as Record<string, unknown>[];
const typesFor = (path: string) => graphFor(path).map((node) => node['@type']);

describe('page metadata', () => {
  test.each(PAGES.map((page) => [page.path, page] as const))('%s fits in a search result', (_path, page) => {
    expect(page.title.length).toBeLessThanOrEqual(60);
    expect(page.description.length).toBeGreaterThanOrEqual(80);
    expect(page.description.length).toBeLessThanOrEqual(160);
  });

  test('no two pages share a title or description', () => {
    expect(new Set(PAGES.map((page) => page.title)).size).toBe(PAGES.length);
    expect(new Set(PAGES.map((page) => page.description)).size).toBe(PAGES.length);
  });

  test('a trailing slash resolves to the same page', () => {
    expect(getPageSeo('/work/')).toBe(getPageSeo('/work'));
  });

  test('unknown addresses are kept out of search', () => {
    expect(getPageSeo('/nope')).toBe(NOT_FOUND);
    expect(renderHead('/nope')).toContain('content="noindex"');
    expect(renderHead('/nope')).not.toContain('canonical');
  });

  test('canonical links use the live domain', () => {
    expect(renderHead('/services')).toContain(`<link rel="canonical" href="${SITE_URL}/services" />`);
  });
});

describe('structured data', () => {
  test('describes the films, services and questions on the pages that show them', () => {
    expect(typesFor('/')).toEqual(expect.arrayContaining(['ProfessionalService', 'WebSite', 'VideoObject', 'FAQPage']));
    expect(typesFor('/work').filter((type) => type === 'VideoObject')).toHaveLength(5);
    expect(typesFor('/services').filter((type) => type === 'Service')).toHaveLength(3);
    expect(typesFor('/process')).toContain('BreadcrumbList');
    ['/social-campaign', '/ads'].forEach((path) => expect(typesFor(path)).toContain('Service'));
    expect(typesFor('/brand-message-film')).toEqual(expect.arrayContaining(['Service', 'BreadcrumbList']));
    expect(typesFor('/rise-from-the-ashes')).toEqual(expect.arrayContaining(['VideoObject', 'BreadcrumbList']));
  });

  test('every film has the fields Google requires', () => {
    graphFor('/work')
      .filter((node) => node['@type'] === 'VideoObject')
      .forEach((film) => {
        expect(film).toMatchObject({ name: expect.any(String), thumbnailUrl: expect.any(Array) });
        expect(Number.isNaN(Date.parse(film.uploadDate as string))).toBe(false);
      });
  });

  test('the FAQ matches what visitors read', () => {
    const faq = graphFor('/').find((node) => node['@type'] === 'FAQPage') as { mainEntity: { name: string }[] };
    expect(faq.mainEntity.map((entry) => entry.name)).toEqual(FAQS.map((entry) => entry.question));
  });
});
