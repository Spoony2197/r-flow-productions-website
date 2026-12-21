import { ADS_PATH } from './ads';
import { BRAND_FILM_PATH } from './brandFilm';
import { CASE_STUDY_PATH } from './caseStudy';
import { SOCIAL_PATH } from './socialCampaign';
import { SITE_URL } from './site';

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** Short name used in breadcrumbs. */
  name: string;
}

/** One entry per indexable page. Titles stay under 60 characters, descriptions under 160. */
export const PAGES: readonly PageSeo[] = [
  {
    path: '/',
    name: 'Home',
    title: 'Brand Story Videos for Founders | R Flow Productions',
    description:
      'Your company grew. Did your story? We make brand story videos for founder-led companies, then put them to work on your website, social and ads.',
  },
  {
    path: '/work',
    name: 'Work',
    title: 'Brand Films and Video Work | R Flow Productions',
    description:
      'Watch documentary brand films, advisor profiles, and restaurant and beauty commercials by R Flow Productions, based in New York.',
  },
  {
    path: CASE_STUDY_PATH,
    name: 'Rise From the Ashes',
    title: 'Rise From the Ashes: How We Made It | R Flow',
    description:
      'How R Flow Productions found the story inside Legends Martial Arts, made a documentary brand film, and cut it into a trailer and social campaign.',
  },
  {
    path: '/services',
    name: 'What We Do',
    title: 'Brand Story Video Production | R Flow Productions',
    description:
      'A brand message film, a social campaign and ads, all built from one story. See what is included and how a monthly partnership keeps it moving.',
  },
  {
    path: BRAND_FILM_PATH,
    name: 'Brand Message Film',
    title: 'Brand Message Film for Founders | R Flow Productions',
    description:
      'A short film that says who you are and why your company matters. See the signs you need one, what is included and where it works for you.',
  },
  {
    path: SOCIAL_PATH,
    name: 'Social Campaign',
    title: 'Social Video Campaigns from Your Story | R Flow',
    description:
      'Short vertical videos cut from your brand film, captioned and planned, so your story keeps showing up between big moments.',
  },
  {
    path: ADS_PATH,
    name: 'Ads',
    title: 'Video Ads That Tell Your Story | R Flow Productions',
    description:
      'Ad versions of your strongest story moments, shown to the people you built your company for, with clear reporting on what is working.',
  },
  {
    path: '/process',
    name: 'Process',
    title: 'The R Flow Method: Our Video Process | R Flow',
    description:
      'Story Finding, Brand Keywords, Character Selection and Storyboards. See how we find your message before filming, then film, publish and promote it.',
  },
  {
    path: '/about',
    name: 'About',
    title: 'Sir-Tay Jackson, Founder | R Flow Productions',
    description:
      'Meet Sir-Tay Jackson, the New York documentary filmmaker who helps founders put what they built into words and pictures people can feel.',
  },
  {
    path: '/privacy',
    name: 'Privacy Policy',
    title: 'Privacy Policy | R Flow Productions',
    description:
      'How R Flow Productions collects, uses and protects your information on this website and in SMS conversations.',
  },
  {
    path: '/terms',
    name: 'Terms of Service',
    title: 'Terms of Service | R Flow Productions',
    description:
      'The terms that apply when you use the R Flow Productions website or receive text messages from us.',
  },
];

export const NOT_FOUND: PageSeo = {
  path: '/404',
  name: 'Page not found',
  title: 'Page not found | R Flow Productions',
  description: 'This page has moved or never existed.',
};

export const DEFAULT_SHARE_IMAGE = `${SITE_URL}/og.jpg`;

export const canonicalUrl = (path: string): string => `${SITE_URL}${path}`;

const withoutTrailingSlash = (path: string): string => (path.length > 1 ? path.replace(/\/+$/, '') : path);

export const getPageSeo = (path: string): PageSeo =>
  PAGES.find((page) => page.path === withoutTrailingSlash(path)) ?? NOT_FOUND;
