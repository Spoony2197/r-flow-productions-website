import React from 'react';
import { Link } from 'react-router-dom';
import { FILMS, HOME_FILM_COUNT } from '../data/work';
import FilmCredit from './FilmCredit';
import Rise from './ui/Rise';

const SelectedWork: React.FC = () => {
  const [lead, ...others] = FILMS.slice(0, HOME_FILM_COUNT);

  return (
    <section className="band bg-surface-warm text-night">
      <div className="shell">
        <Rise lines={['People first.', 'Product close behind.']} className="text-[clamp(2.1rem,5vw,4.25rem)]" />
        <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-12 md:gap-x-10">
          <div className="flex flex-col justify-between gap-14 md:col-span-7">
            <FilmCredit film={lead} isLarge />
            <div className="border-t-2 border-night pt-8">
              <p className="font-display text-[clamp(4rem,8vw,6.75rem)] text-brand-red">30%</p>
              <p className="mt-4 text-2xl font-bold leading-snug md:text-3xl">
                more clients in 90 days, for one recent client.
              </p>
              <p className="mt-3 max-w-[52ch] text-lg leading-relaxed">
                Every company is different, so we agree on what to watch before we film.
              </p>
            </div>
          </div>
          <div className="grid content-start gap-12 md:col-span-5">
            {others.map((film) => (
              <FilmCredit key={film.videoId} film={film} />
            ))}
            <Link
              to="/work"
              className="inline-flex min-h-[44px] items-center text-xl font-bold underline underline-offset-4"
            >
              See all the work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
