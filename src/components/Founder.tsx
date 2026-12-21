import React from 'react';
import { Link } from 'react-router-dom';
import Rise from './ui/Rise';

const Founder: React.FC = () => (
  <section className="bg-surface-warm text-night">
    <div className="grid md:grid-cols-2">
      <img
        src="/media/founder-3.jpg"
        alt="Sir-Tay Jackson filming in front of a deep red wall"
        loading="lazy"
        className="h-[110vw] w-full object-cover object-[50%_35%] md:h-full md:max-h-[920px]"
      />
      <div className="flex flex-col justify-center px-5 py-16 md:px-16 md:py-24">
        <Rise lines={['The person who', 'asks the questions']} className="text-[clamp(2.1rem,4.4vw,4rem)]" />
        <div className="mt-7 max-w-[54ch] space-y-5 text-lg leading-relaxed">
          <p>
            I started in documentary, working with organizations in Africa and Ecuador. I kept meeting people doing
            remarkable work who had a hard time saying why it mattered.
          </p>
          <p>
            It taught me where to listen. Often the clearest reason a company matters comes from someone it helped.
          </p>
          <p className="font-bold">What you’re looking for is already in there. My job is to draw it out.</p>
        </div>
        <p className="mt-7 text-lg">
          <span className="font-bold">Sir-Tay Jackson</span>, founder
        </p>
        <Link to="/about" className="mt-3 inline-flex min-h-[44px] items-center text-lg font-bold underline underline-offset-4">
          Read the full story
        </Link>
      </div>
    </div>
  </section>
);

export default Founder;
