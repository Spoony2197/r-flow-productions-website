import { ADS_PATH } from './ads';
import { BRAND_FILM_PATH } from './brandFilm';
import { SOCIAL_PATH } from './socialCampaign';

export interface Door {
  need: string;
  answer: string;
  detail: string;
  includes: readonly string[];
  /** The page that covers this in full, once there is one. */
  page?: { path: string; label: string };
}

export const DOORS: readonly Door[] = [
  {
    need: 'People don’t see what makes us different',
    answer: 'Brand message film',
    detail:
      'One film that says who you are, why you built this and why it matters. It lives on your website, and gives your team something true to send first.',
    includes: [
      'Story finding with you and your team',
      'Your message, defined before filming',
      'Interviews that feel like conversations',
      'Filming, editing, sound and color',
    ],
    page: { path: BRAND_FILM_PATH, label: 'More about the brand message film' },
  },
  {
    need: 'We go quiet between big moments',
    answer: 'Social campaign',
    detail:
      'Short pieces cut from the same story, made for the places your customers already spend time.',
    includes: [
      'Short videos drawn from your film',
      'Vertical edits with captions',
      'A plan for what to post and when',
    ],
    page: { path: SOCIAL_PATH, label: 'More about the social campaign' },
  },
  {
    need: 'The right people haven’t found us yet',
    answer: 'Ads',
    detail:
      'We put your story in front of the people you built it for, then learn from how they respond.',
    includes: [
      'Ad versions of your strongest moments',
      'Campaign setup and audience choices',
      'Clear reporting on what is working',
    ],
    page: { path: ADS_PATH, label: 'More about our ads' },
  },
];

export const PARTNERSHIP = {
  title: 'Then we stay',
  detail:
    'Companies keep moving, and the story should move with them. A monthly partnership keeps your videos current and your campaign learning.',
} as const;

export interface PhoneStep {
  title: string;
  detail: string;
}

export const PHONE_STEPS: readonly PhoneStep[] = [
  { title: 'They see you', detail: 'A short piece of your story appears while they scroll.' },
  { title: 'They feel something', detail: 'They tap through, and your film is waiting on your website.' },
  { title: 'They reach out', detail: 'They write already knowing what you stand for.' },
  { title: 'You talk', detail: 'The first call can open with a better question, because they already know your why.' },
];

export interface ProcessItem {
  title: string;
  detail: string;
}

export interface StoryStep extends ProcessItem {
  more: string;
  outcome: string;
  questions?: readonly string[];
}

export const STORY_STEPS: readonly StoryStep[] = [
  {
    title: 'Story Finding',
    detail: 'We talk, listen and research until we reach the part of your story others miss.',
    more: 'We ask why you started, what nearly ended it and who was there. We talk with the people around you too, because the best part is often something you stopped noticing years ago.',
    outcome: 'a clear picture of what makes you worth choosing.',
  },
  {
    title: 'Brand Keywords',
    detail: 'We choose five words that hold what is most essential about you. Every decision answers to them.',
    more: 'Each word comes from one honest question. When an idea looks good but doesn’t fit the words, we let it go. That is how the film stays yours.',
    questions: [
      'What moves you?',
      'What sets you apart?',
      'Who is this for?',
      'How should they feel?',
      'What should they do next?',
    ],
    outcome: 'five words your whole team can use, long after the film is done.',
  },
  {
    title: 'Character Selection',
    detail: 'We find the people who carry the story best. Often it is someone besides the founder.',
    more: 'We look for someone who wants something and has had to work for it. Someone with more than one side. When people care about the person on screen, they care about the company behind them.',
    outcome: 'the right voices, and a founder who feels ready.',
  },
  {
    title: 'Storyboards',
    detail: 'We shape the plot before filming, so every scene has a reason to be there.',
    more: 'We decide where the story opens, what stands in the way and what changes by the end. We choose places that mean something, so the pictures speak as clearly as the people.',
    outcome: 'a plan you have seen and agreed to before filming day.',
  },
];

export const LAUNCH_STEPS: readonly ProcessItem[] = [
  { title: 'Film', detail: 'Real conversations, small crew, no script to recite.' },
  { title: 'Publish', detail: 'On your website first, then cut for social.' },
  { title: 'Promote', detail: 'Ads carry it to the people it was made for.' },
];
