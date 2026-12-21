import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_FILM } from '../../data/brandFilm';
import { ADS_PATH } from '../../data/ads';
import { CASE_STUDY_PATH } from '../../data/caseStudy';
import { SOCIAL_PATH } from '../../data/socialCampaign';
import Rise from '../ui/Rise';

const FilmExample: React.FC = () => (
  <section className="band bg-surface-warm text-night">
    <div className="shell">
      <Rise lines={['Where it works', 'for you']} className="text-[clamp(2.1rem,5vw,4.25rem)]" />
      <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {BRAND_FILM.uses.map((use) => (
          <li key={use.title} className="border-t-2 border-night pt-6">
            <h3 className="font-display text-2xl">{use.title}</h3>
            <p className="mt-3 text-lg leading-relaxed">{use.detail}</p>
          </li>
        ))}
      </ul>
      <p className="lead mt-12">
        It is also where the rest begins. The{' '}
        <Link to={SOCIAL_PATH} className="font-bold underline underline-offset-4">
          social campaign
        </Link>{' '}
        and{' '}
        <Link to={ADS_PATH} className="font-bold underline underline-offset-4">
          ads
        </Link>{' '}
        are cut from the same story.
      </p>

      <Link to={CASE_STUDY_PATH} className="group mt-16 grid bg-night text-surface-cream md:mt-24 md:grid-cols-12">
        <img
          src="/media/rise-pads.jpg"
          alt=""
          loading="lazy"
          width={1400}
          height={788}
          className="aspect-video h-full w-full object-cover md:col-span-7"
        />
        <span className="flex flex-col justify-center gap-4 p-7 md:col-span-5 md:p-10">
          <span className="font-display text-3xl text-white md:text-5xl">See one from the inside</span>
          <span className="text-lg leading-relaxed">
            Rise From the Ashes tells the story of a gym through one of its members. See how we found it and what grew
            from it.
          </span>
          <span className="text-lg font-bold underline underline-offset-4 group-hover:no-underline">
            Read the film’s story
          </span>
        </span>
      </Link>
    </div>
  </section>
);

export default FilmExample;
