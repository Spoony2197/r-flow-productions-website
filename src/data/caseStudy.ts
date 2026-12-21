export const CASE_STUDY_PATH = '/rise-from-the-ashes';

interface TitledText {
  title: string;
  detail: string;
}

export const AUDIENCES: readonly string[] = [
  'Parents looking for a place their child can grow',
  'Adults getting back into shape',
  'Women who want real self-defense',
  'Competitors who want a serious coach',
  'Police and military',
];

export const WORRIES: readonly string[] = ['Will I have the time?', 'Am I able to do this?', 'Will I fit in?'];

export const MAKING_STEPS: readonly TitledText[] = [
  {
    title: 'We listened in more than one place',
    detail:
      'We talked with Sharp in his kitchen, on a walk and out in the woods. We talked with Adam on the mats where he teaches. People say different things in different places, and we wanted all of it.',
  },
  {
    title: 'We let a member carry it',
    detail:
      'Adam Collarile owns Legends with Michael Davila, and he could have told this story himself. We gave it to Michael “Sharp” Sanders, because he lived what the gym makes possible. Adam speaks as the friend who was there.',
  },
  {
    title: 'We saved the invitation for last',
    detail:
      'The film spends its time on the story. The address and the free trial wait until the final seconds, when you already know what kind of place it is.',
  },
];

export interface StoryBeat extends TitledText {
  quote: string;
  speaker: string;
  still: string;
  alt: string;
}

const SHARP = 'Michael “Sharp” Sanders';

/** Quotes are word for word from the film. */
export const STORY_BEATS: readonly StoryBeat[] = [
  {
    title: 'He loses himself',
    detail:
      'A boy is made to feel he doesn’t belong. He spends years looking for approval, and it leads him to a gang and then to prison.',
    quote: 'Joining a gang is really just hiding behind smoke and mirrors.',
    speaker: SHARP,
    still: '/media/rise-woods.jpg',
    alt: 'Sharp in profile, standing in sunlit woods',
  },
  {
    title: 'He comes home',
    detail:
      'He is out, but he is angry and numb. Then his daughter needs him, and he starts to become someone she can count on.',
    quote: 'I started to learn how to love again.',
    speaker: SHARP,
    still: '/media/rise-dawn.jpg',
    alt: 'Sharp at dawn in a gray Legends shirt, looking past the camera',
  },
  {
    title: 'Someone walks in with him',
    detail:
      'He visits a gym and meets Adam. They spar hard on a Monday night. The friendship that follows reaches well past training.',
    quote: 'Brothers don’t let each other wander in the dark alone.',
    speaker: 'Adam “Bomb” Collarile',
    still: '/media/rise-pads.jpg',
    alt: 'Sharp throwing punches at the mitts Adam holds, in front of the Legends wall',
  },
  {
    title: 'He passes it on',
    detail:
      'The film ends with what he does now. He stays with other people the way Adam stayed with him. That is what Legends really offers.',
    quote: 'I’ve become other people’s Adam.',
    speaker: SHARP,
    still: '/media/rise-kitchen.jpg',
    alt: 'Sharp talking to the camera in his kitchen, a child’s handprints on the fridge behind him',
  },
];

export interface Cut {
  count: number;
  name: string;
  detail: string;
}

export const CUTS: readonly Cut[] = [
  { count: 1, name: 'film', detail: 'The full story, 5 minutes and 44 seconds.' },
  { count: 1, name: 'trailer', detail: 'Widescreen, for YouTube and the gym’s website.' },
  { count: 2, name: 'vertical trailers', detail: 'One full length, and one of 30 seconds that can run as an ad.' },
  { count: 14, name: 'short videos', detail: 'Made for phones, each under a minute, each about one idea.' },
];

export const HANDOFFS: readonly TitledText[] = [
  {
    title: 'Watch the full film',
    detail: 'The trailers and the first shorts lead here. Someone who feels something wants the rest of the story.',
  },
  {
    title: 'Come try a class',
    detail: 'The other shorts end on a 3-day free trial with no contract. It is a small first step for someone who is nearly ready.',
  },
];

export interface Keyword {
  question: string;
  word: string;
  why: string;
  quote: string;
  speaker: string;
}

/** Quotes are word for word from the film. */
export const KEYWORDS: readonly Keyword[] = [
  {
    question: 'What is most inspiring about it?',
    word: 'Change',
    why: 'Sharp’s past is real, and so is the man he became.',
    quote: 'You think you’re a bad person now, you can change.',
    speaker: 'Sharp',
  },
  {
    question: 'What is different about it?',
    word: 'Brotherhood',
    why: 'It is set in a fight gym, and it is about friendship.',
    quote: 'It’s not just training. It’s not just in the gym. It’s life in general.',
    speaker: 'Adam',
  },
  {
    question: 'Who is it for?',
    word: 'Searching',
    why: 'It speaks to anyone who feels something is missing and hasn’t found where to look.',
    quote: 'He was looking for something that he lost a long time before I met him.',
    speaker: 'Adam',
  },
  {
    question: 'What should people feel?',
    word: 'Hope',
    why: 'The story goes to a dark place so the way out means something.',
    quote: 'You think that you have issues now, you can grow.',
    speaker: 'Sharp',
  },
  {
    question: 'What should they do next?',
    word: 'Begin',
    why: 'The last thing Sharp asks is simple enough to do today.',
    quote: 'And work hard, go to the gym.',
    speaker: 'Sharp',
  },
];
