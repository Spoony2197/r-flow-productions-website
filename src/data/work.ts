export interface Film {
  videoId: string;
  title: string;
  kind: string;
  length: string;
  /** ISO 8601 length and upload date, from YouTube. */
  isoDuration: string;
  uploadDate: string;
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
  isoDuration: 'PT5M44S',
  uploadDate: '2026-11-09T04:18:23-08:00',
  summary:
    'The story of a gym, told through one member and the coach who walked beside him.',
  still: '/media/featured.jpg',
};

export const FILMS: readonly Film[] = [
  {
    videoId: 'sry9_wQOOxo',
    title: 'Kathryn Hennessey',
    kind: 'Advisor profile, for Outpace',
    length: '3:05',
    isoDuration: 'PT3M5S',
    uploadDate: '2022-07-18T10:22:15-07:00',
    summary: 'A business coach at the consulting firm Outpace, in her own words.',
    still: youTubeStill('sry9_wQOOxo', 'maxresdefault'),
    crop: 'origin-[76%_27%] scale-[1.7]',
  },
  {
    videoId: 'YRIUckNfTRk',
    title: 'Sapphirak Beauty',
    kind: 'Beauty brand commercial',
    length: '0:54',
    isoDuration: 'PT54S',
    uploadDate: '2020-12-18T12:54:34-08:00',
    summary: 'A cosmetics line from Westchester, New York, led by faces and feeling.',
    still: youTubeStill('YRIUckNfTRk', 'hqdefault'),
  },
  {
    videoId: '8zGW5UiXamU',
    title: 'South Bay',
    kind: 'Restaurant film',
    length: '0:58',
    isoDuration: 'PT58S',
    uploadDate: '2020-12-16T09:59:32-08:00',
    summary: 'A Mediterranean restaurant in downtown Greenwich, Connecticut, in under a minute.',
    still: youTubeStill('8zGW5UiXamU', 'maxresdefault'),
    crop: 'scale-[1.08]',
  },
  {
    videoId: 'CvVMMIfvGYs',
    title: 'Denise Haney',
    kind: 'Advisor profile, for Outpace',
    length: '2:13',
    isoDuration: 'PT2M13S',
    uploadDate: '2022-07-13T04:34:00-07:00',
    summary: 'An EOS Implementer introduces herself and her work.',
    still: youTubeStill('CvVMMIfvGYs', 'maxresdefault'),
    crop: 'origin-[76%_27%] scale-[1.7]',
  },
];

export const HOME_FILM_COUNT = 3;
