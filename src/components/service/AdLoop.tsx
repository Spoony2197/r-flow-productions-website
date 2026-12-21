import React from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { ADS } from '../../data/ads';

/** Show, watch, adjust: drawn as a row of steps that returns to the start. */
const AdLoop: React.FC = () => (
  <section className="band bg-brand-maroon text-surface-cream">
    <div className="shell">
      <h2 className="font-display max-w-[16ch] text-4xl text-white md:text-6xl">We learn as we go</h2>
      <p className="lead mt-6">
        Before we film, we agree on what to watch. After launch, the campaign shows us what to keep and what to change.
      </p>
      <ol className="mt-12 grid gap-3 md:mt-16 md:grid-cols-3">
        {ADS.loop.map((step, index) => (
          <li key={step.title} className="relative bg-night p-7 md:p-9">
            <h3 className="font-display text-4xl text-white md:text-5xl">{step.title}</h3>
            <p className="mt-4 text-lg leading-relaxed">{step.detail}</p>
            {index < ADS.loop.length - 1 && (
              <ArrowRight aria-hidden="true" className="absolute right-6 top-8 hidden text-brand-bright md:block" size={28} />
            )}
          </li>
        ))}
      </ol>
      <p className="mt-6 flex items-center gap-3 text-lg font-bold text-white">
        <RotateCcw aria-hidden="true" size={22} className="text-brand-bright" />
        Then again, with what we learned.
      </p>
    </div>
  </section>
);

export default AdLoop;
