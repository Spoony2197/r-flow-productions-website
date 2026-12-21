import { FAQS, type FaqEntry } from './faqs';

export interface TitledText {
  title: string;
  detail: string;
}

/** What every service page needs. Included titles match the services page list. */
export interface ServicePage {
  path: string;
  signs: readonly TitledText[];
  included: readonly TitledText[];
  faqQuestions: readonly string[];
  faqs: readonly FaqEntry[];
}

/** A service page plus the sections only that page has. */
export type ServicePageWithExtras = ServicePage & Record<string, unknown>;

export const faqsFor = (questions: readonly string[]): readonly FaqEntry[] =>
  FAQS.filter(({ question }) => questions.includes(question));
