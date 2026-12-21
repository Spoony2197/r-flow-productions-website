export interface Film {
  videoId: string;
  title: string;
  kind: string;
  length: string;
  summary: string;
  still: string;
  /** Tailwind classes that crop baked-in borders out of a YouTube still. */
  crop?: string;
}

const youTubeStill = (videoId: string, size: 'maxresdefault' | 'hqdefault') =>
  `https://i.ytimg.com/vi/${videoId}/${size}.jpg`;

export const FEATURED_FILM: Film = {
  videoId: 'fnAEWeaVHuw',
  title: 'Rise From the Ashes',
  kind: 'Documentary brand film, with Legends Martial Arts',
  length: '5:44',
  summary:
    'The story of a gym, told through one member and the coach who walked beside him.',
  still: '/media/featured.jpg',
};

export const FILMS: readonly Film[] = [
  {
    videoId: 'sry9_wQOOxo',
    title: 'Kathryn Hennessey',
    kind: 'Advisor profile',
    length: '3:05',
    summary: 'A business coach on what she believes, in her own words.',
    still: youTubeStill('sry9_wQOOxo', 'maxresdefault'),
    crop: 'origin-[76%_27%] scale-[1.7]',
  },
  {
    videoId: 'YRIUckNfTRk',
    title: 'Sapphirak Beauty',
    kind: 'Product brand commercial',
    length: '0:54',
    summary: 'A beauty brand led by faces and feeling, with the product close behind.',
    still: youTubeStill('YRIUckNfTRk', 'hqdefault'),
  },
  {
    videoId: '8zGW5UiXamU',
    title: 'South Bay',
    kind: 'Food film',
    length: '0:58',
    summary: 'Fire, craft and appetite in under a minute.',
    still: youTubeStill('8zGW5UiXamU', 'maxresdefault'),
    crop: 'scale-[1.08]',
  },
  {
    videoId: 'CvVMMIfvGYs',
    title: 'Denise Haney',
    kind: 'Advisor profile',
    length: '2:13',
    summary: 'An EOS Implementer on the work she does with leadership teams.',
    still: youTubeStill('CvVMMIfvGYs', 'maxresdefault'),
    crop: 'origin-[76%_27%] scale-[1.7]',
  },
];

export const HOME_FILM_COUNT = 3;
