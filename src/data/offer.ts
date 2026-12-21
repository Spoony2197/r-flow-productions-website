export interface Door {
  need: string;
  answer: string;
  detail: string;
  includes: readonly string[];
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

export const STORY_STEPS: readonly ProcessItem[] = [
  {
    title: 'Story Finding',
    detail: 'We talk, listen and research until we reach the part of your story others miss.',
  },
  {
    title: 'Outcome Keywords',
    detail: 'We choose five words that hold what is most essential about you. Every decision answers to them.',
  },
  {
    title: 'Character Selection',
    detail: 'We find the people who carry the story best. Often it is someone besides the founder.',
  },
  {
    title: 'Storyboards',
    detail: 'We shape the plot before filming, so every scene has a reason to be there.',
  },
];

export const LAUNCH_STEPS: readonly ProcessItem[] = [
  { title: 'Film', detail: 'Real conversations, small crew, no script to recite.' },
  { title: 'Publish', detail: 'On your website first, then cut for social.' },
  { title: 'Promote', detail: 'Ads carry it to the people it was made for.' },
];
