import { faqsFor, type ServicePageWithExtras, type TitledText } from './service';

export const SOCIAL_PATH = '/social-campaign';

const SIGNS: readonly TitledText[] = [
  {
    title: 'You go quiet between big moments',
    detail: 'A launch gets attention for a week. Then the feed goes still until the next one.',
  },
  {
    title: 'Your posts sound like different companies',
    detail: 'Each month brings a new idea, a new voice and a new look, and none of it adds up.',
  },
  {
    title: 'The best of your story never makes it out',
    detail: 'The moments that would win people over stay in your head, or in a long film few people finish.',
  },
];

const INCLUDED: readonly TitledText[] = [
  {
    title: 'Short videos drawn from your film',
    detail: 'Each one carries a single idea from your story, in the words of the people who lived it.',
  },
  {
    title: 'Vertical edits with captions',
    detail: 'Framed for a phone and captioned word by word, so it works for someone scrolling with the sound off.',
  },
  {
    title: 'A plan for what to post and when',
    detail: 'Which piece goes where, in what order, and what each one asks people to do next.',
  },
];

/** The parts of one short, shown beside a phone. */
const ANATOMY: readonly TitledText[] = [
  { title: 'The first line', detail: 'It opens on something someone really said, strong enough to stop a thumb.' },
  { title: 'One idea', detail: 'The person who lived it tells one part of the story, and only one.' },
  { title: 'Every word on screen', detail: 'Captions appear as each word is spoken.' },
  { title: 'One next step', detail: 'It ends by asking for one thing: watch the film, visit, or get in touch.' },
];

const FAQ_QUESTIONS: readonly string[] = [
  'How do we know it is working?',
  'We already have an agency. Does this fit?',
  'What does it cost?',
];

export const SOCIAL = {
  path: SOCIAL_PATH,
  signs: SIGNS,
  included: INCLUDED,
  anatomy: ANATOMY,
  faqQuestions: FAQ_QUESTIONS,
  faqs: faqsFor(FAQ_QUESTIONS),
} as const satisfies ServicePageWithExtras;
