import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDY_PATH } from '../../data/caseStudy';

const AdsRestraint: React.FC = () => (
  <section className="bg-surface-warm text-night">
    <div className="grid md:grid-cols-2">
      <img
        src="/media/rise-arms.jpg"
        alt="Sharp at first light with his arms spread wide, seen from behind"
        loading="lazy"
        width={1400}
        height={788}
        className="h-[70vw] w-full object-cover md:h-full"
      />
      <div className="flex flex-col justify-center px-5 py-16 md:px-16 md:py-24">
        <h2 className="font-display text-4xl md:text-5xl">Not every moment belongs in an ad</h2>
        <div className="mt-6 max-w-[52ch] space-y-5 text-lg leading-relaxed md:text-xl">
          <p>
            Some parts of a story are for people who already know you: a child, a hard past, a personal opinion. We decide
            together what can be paid to reach strangers, and what stays in your own feed.
          </p>
          <p>
            In Rise From the Ashes, nothing with Sharp’s daughter will run as an ad. We cut a separate 30-second trailer
            that can.
          </p>
        </div>
        <Link
          to={CASE_STUDY_PATH}
          className="mt-6 inline-flex min-h-[44px] items-center text-lg font-bold underline underline-offset-4"
        >
          Read the film’s story
        </Link>
      </div>
    </div>
  </section>
);

export default AdsRestraint;
