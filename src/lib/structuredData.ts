import { ADS_PATH } from '../data/ads';
import { BRAND_FILM_PATH } from '../data/brandFilm';
import { CASE_STUDY_PATH } from '../data/caseStudy';
import { SOCIAL_PATH } from '../data/socialCampaign';
import { FAQS } from '../data/faqs';
import { DOORS, type Door } from '../data/offer';
import { canonicalUrl, DEFAULT_SHARE_IMAGE, getPageSeo, NOT_FOUND } from '../data/seo';
import { EMAIL, FOUNDER_NAME, PHONE_E164, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from '../data/site';
import { FEATURED_FILM, FILMS, type Film } from '../data/work';

type JsonLd = Record<string, unknown>;

const BUSINESS_ID = `${SITE_URL}/#business`;
const FOUNDER_ID = `${SITE_URL}/#founder`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const business: JsonLd = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  description: 'Video production company making brand story videos, social campaigns and ads for founder-led companies.',
  url: canonicalUrl('/'),
  logo: `${SITE_URL}/logo.png`,
  image: DEFAULT_SHARE_IMAGE,
  email: EMAIL,
  telephone: PHONE_E164,
  address: { '@type': 'PostalAddress', addressLocality: 'New York', addressRegion: 'NY', addressCountry: 'US' },
  founder: { '@id': FOUNDER_ID },
  sameAs: SOCIAL_PROFILES,
};

const founder: JsonLd = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: FOUNDER_NAME,
  jobTitle: 'Founder',
  worksFor: { '@id': BUSINESS_ID },
  image: `${SITE_URL}/media/founder-7.jpg`,
};

const website: JsonLd = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: canonicalUrl('/'),
  name: SITE_NAME,
  publisher: { '@id': BUSINESS_ID },
};

const video = (film: Film): JsonLd => ({
  '@type': 'VideoObject',
  name: film.title,
  description: film.summary,
  thumbnailUrl: [`https://i.ytimg.com/vi/${film.videoId}/hqdefault.jpg`],
  uploadDate: film.uploadDate,
  duration: film.isoDuration,
  embedUrl: `https://www.youtube.com/embed/${film.videoId}`,
  publisher: { '@id': BUSINESS_ID },
});

const service = (name: string, description: string): JsonLd => ({
  '@type': 'Service',
  name,
  description,
  provider: { '@id': BUSINESS_ID },
});

const serviceFor = (door: Door): JsonLd => service(door.answer, door.detail);

const faqPage: JsonLd = {
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: FAQS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

const EXTRAS: Record<string, readonly JsonLd[]> = {
  '/': [video(FEATURED_FILM), faqPage],
  '/work': [FEATURED_FILM, ...FILMS].map(video),
  [CASE_STUDY_PATH]: [video(FEATURED_FILM)],
  ...Object.fromEntries(
    [BRAND_FILM_PATH, SOCIAL_PATH, ADS_PATH].map((path) => [path, DOORS.filter((door) => door.page?.path === path).map(serviceFor)])
  ),
  '/services': DOORS.map((door) => service(door.answer, door.detail)),
};

/** Describes only what the page visibly shows. */
export const buildStructuredData = (path: string): JsonLd | null => {
  const page = getPageSeo(path);
  if (page === NOT_FOUND) return null;

  const url = canonicalUrl(page.path);
  const webPage: JsonLd = {
    '@type': page.path === '/about' ? 'AboutPage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': page.path === '/about' ? FOUNDER_ID : BUSINESS_ID },
  };
  const breadcrumb: JsonLd = {
    '@type': 'BreadcrumbList',
    itemListElement: [getPageSeo('/'), page].map(({ name, path: itemPath }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: canonicalUrl(itemPath),
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      founder,
      website,
      webPage,
      ...(page.path === '/' ? [] : [breadcrumb]),
      ...(EXTRAS[page.path] ?? []),
    ],
  };
};
