import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDY_PATH } from '../../data/caseStudy';

const ShortsExample: React.FC = () => (
  <section className="band bg-night text-surface-cream">
    <div className="shell">
      <h2 className="font-display max-w-[18ch] text-4xl text-white md:text-6xl">One film, fourteen shorts</h2>
      <p className="lead mt-6">
        From Rise From the Ashes we cut fourteen short videos, each under a minute and each about one idea. Some lead to
        the full film. Others invite people to try a class.
      </p>
      <img
        src="/media/rise-shorts.jpg"
        alt="Fourteen frames from the film and trailer, cropped tall for a phone screen"
        loading="lazy"
        width={1608}
        height={784}
        className="mt-12 h-auto w-full md:mt-16"
      />
      <Link
        to={CASE_STUDY_PATH}
        className="mt-10 inline-flex min-h-[44px] items-center text-lg font-bold text-white underline underline-offset-4"
      >
        See how the whole campaign came together
      </Link>
    </div>
  </section>
);

export default ShortsExample;
