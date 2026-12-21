import { faqsFor, type ServicePageWithExtras, type TitledText } from './service';

export const BRAND_FILM_PATH = '/brand-message-film';

const SIGNS: readonly TitledText[] = [
  {
    title: 'The big deals close when you join the call',
    detail: 'People trust you. Now the company needs some of that trust to travel without you.',
  },
  {
    title: 'The newest location feels different from the first',
    detail: 'What made the first one special lives in its people, and that is hard to put in a handbook.',
  },
  {
    title: 'Customers know the product and miss the reason',
    detail: 'They like what you make. They haven’t heard why you make it, so the next option looks much the same.',
  },
  {
    title: 'Your website describes a smaller company',
    detail: 'The work grew, the team grew, and the page people check first still tells the old story.',
  },
];

const INCLUDED: readonly TitledText[] = [
  {
    title: 'Story finding with you and your team',
    detail: 'We ask why you started, what nearly ended it and who was there. Then we ask the people around you.',
  },
  {
    title: 'Your message, defined before filming',
    detail: 'Five words that hold what matters most about you, and a plan for the film that you see and agree to.',
  },
  {
    title: 'Interviews that feel like conversations',
    detail: 'There is no script to recite. You answer honest questions about something you know better than anyone.',
  },
  {
    title: 'Filming, editing, sound and color',
    detail: 'We carry the work from the first shot to the finished film, and every choice answers to your five words.',
  },
];

const USES: readonly TitledText[] = [
  { title: 'On your website', detail: 'It meets people where they go to check whether you are who you say you are.' },
  { title: 'Before a sales call', detail: 'Your team sends it ahead, so the first conversation can start further along.' },
  { title: 'When you’re hiring', detail: 'Good people get to see what they would be part of.' },
  { title: 'On someone’s first day', detail: 'New team members hear the story from the people who lived it.' },
];

const FIT = {
  yes: [
    'You have customers who already believe in the work',
    'Someone senior will sit down for an honest interview',
    'You can introduce us to people who know the company well',
  ],
  notYet: ['You need new leads by next week', 'You want one quick clip', 'You are still testing what you sell'],
} as const;

const FAQ_QUESTIONS: readonly string[] = [
  'I’m not good on camera. Is that a problem?',
  'How much of my time will this take?',
  'What if our work isn’t exciting to look at?',
  'What does it cost?',
];

export const BRAND_FILM = {
  path: BRAND_FILM_PATH,
  signs: SIGNS,
  included: INCLUDED,
  uses: USES,
  fit: FIT,
  faqQuestions: FAQ_QUESTIONS,
  faqs: faqsFor(FAQ_QUESTIONS),
} as const satisfies ServicePageWithExtras;
