import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDY_PATH } from '../data/caseStudy';
import { FEATURED_FILM } from '../data/work';
import FilmReveal from './ui/FilmReveal';

const FeaturedFilm: React.FC = () => (
  <section id="film" className="bg-night">
    <FilmReveal film={FEATURED_FILM} />
    <div className="shell grid gap-6 py-12 md:grid-cols-12 md:py-16">
      <h2 className="font-display text-4xl text-white md:col-span-7 md:text-6xl">{FEATURED_FILM.title}</h2>
      <div className="md:col-span-5">
        <p className="text-lg leading-relaxed text-surface-cream md:text-xl">{FEATURED_FILM.summary}</p>
        <p className="mt-3 text-dark-200">{FEATURED_FILM.kind}</p>
        <Link
          to={CASE_STUDY_PATH}
          className="mt-3 inline-flex min-h-[44px] items-center text-lg font-bold text-white underline underline-offset-4"
        >
          See how the story came together
        </Link>
      </div>
    </div>
  </section>
);

export default FeaturedFilm;
