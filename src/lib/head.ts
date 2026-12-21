import { canonicalUrl, DEFAULT_SHARE_IMAGE, getPageSeo, NOT_FOUND } from '../data/seo';
import { SITE_NAME } from '../data/site';
import { buildStructuredData } from './structuredData';

export interface HeadTag {
  tag: 'meta' | 'link';
  /** The attribute that identifies this tag, such as name="description". */
  key: readonly [attribute: string, value: string];
  valueAttribute: 'content' | 'href';
  value: string;
}

export const getHeadTags = (path: string): readonly HeadTag[] => {
  const page = getPageSeo(path);
  const url = canonicalUrl(page.path);
  const isMissing = page === NOT_FOUND;
  const meta = (attribute: 'name' | 'property', name: string, value: string): HeadTag => ({
    tag: 'meta',
    key: [attribute, name],
    valueAttribute: 'content',
    value,
  });

  return [
    meta('name', 'description', page.description),
    meta('name', 'robots', isMissing ? 'noindex' : 'index, follow, max-image-preview:large, max-video-preview:-1'),
    ...(isMissing ? [] : [{ tag: 'link', key: ['rel', 'canonical'], valueAttribute: 'href', value: url } as const]),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', DEFAULT_SHARE_IMAGE),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', 'A fighter wrapping his guard, from the film Rise From the Ashes'),
    meta('name', 'twitter:card', 'summary_large_image'),
  ];
};

const escapeHtml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Head markup for the build step, so search engines get it without running scripts. */
export const renderHead = (path: string): string => {
  const structuredData = buildStructuredData(path);
  return [
    `<title>${escapeHtml(getPageSeo(path).title)}</title>`,
    ...getHeadTags(path).map(
      ({ tag, key, valueAttribute, value }) => `<${tag} ${key[0]}="${key[1]}" ${valueAttribute}="${escapeHtml(value)}" />`
    ),
    ...(structuredData
      ? [`<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`]
      : []),
  ].join('\n    ');
};
