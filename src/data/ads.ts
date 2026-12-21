import { faqsFor, type ServicePageWithExtras, type TitledText } from './service';

export const ADS_PATH = '/ads';

const SIGNS: readonly TitledText[] = [
  {
    title: 'The right people haven’t found you yet',
    detail: 'The customers you serve best are out there. Nothing has put you in front of them.',
  },
  {
    title: 'Ads bring clicks, not customers',
    detail: 'Discounts and offers fill the form with people who wanted the deal, not the company.',
  },
  {
    title: 'Every ad describes someone else',
    detail: 'Stock footage and slogans could belong to any company in your field.',
  },
];

const INCLUDED: readonly TitledText[] = [
  {
    title: 'Ad versions of your strongest moments',
    detail: 'We choose the moments that move a stranger, and cut them to the lengths each platform needs.',
  },
  {
    title: 'Campaign setup and audience choices',
    detail: 'We set up the campaign and decide who should see each piece, so your story reaches the people it was made for.',
  },
  {
    title: 'Clear reporting on what is working',
    detail: 'Plain numbers, tied to what we agreed to watch before we filmed.',
  },
];

const LOOP: readonly TitledText[] = [
  { title: 'Show', detail: 'A few versions of the story go out to the people it was made for.' },
  { title: 'Watch', detail: 'We follow what we agreed on: inquiries, booked calls, how people say they found you.' },
  { title: 'Adjust', detail: 'We keep what works and change what doesn’t, then show again.' },
];

const FAQ_QUESTIONS: readonly string[] = [
  'How do we know it is working?',
  'We tried video before and nothing happened. What is different here?',
  'What does it cost?',
];

export const ADS = {
  path: ADS_PATH,
  signs: SIGNS,
  included: INCLUDED,
  loop: LOOP,
  faqQuestions: FAQ_QUESTIONS,
  faqs: faqsFor(FAQ_QUESTIONS),
} as const satisfies ServicePageWithExtras;
