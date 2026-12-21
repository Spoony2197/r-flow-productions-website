import React from 'react';
import FeaturedFilm from '../components/FeaturedFilm';
import FilmCredit from '../components/FilmCredit';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import { FILMS } from '../data/work';
import { usePageMeta } from '../lib/usePageMeta';

const WorkPage: React.FC = () => {
  usePageMeta(
    'Work | R Flow Productions',
    'Documentary brand films, advisor profiles and product commercials by R Flow Productions.'
  );

  return (
    <>
      <PageIntro lines={['Every film starts', 'with a person.']}>
        Press play and see who carries the story.
      </PageIntro>
      <FeaturedFilm />
      <section className="band bg-surface-warm text-night">
        <div className="shell grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {FILMS.map((film) => (
            <FilmCredit key={film.videoId} film={film} />
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
};

export default WorkPage;
