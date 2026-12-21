import React from 'react';
import { CUTS, HANDOFFS } from '../../data/caseStudy';
import Rise from '../ui/Rise';

const CampaignPieces: React.FC = () => (
  <section className="band bg-night text-surface-cream">
    <div className="shell">
      <Rise lines={['One film,', 'eighteen pieces']} className="text-[clamp(2.25rem,6vw,5.25rem)] text-white" />
      <p className="lead mt-6">
        A film like this deserves more than one day of attention. So we cut it for the places people already spend time.
      </p>

      <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {CUTS.map((cut) => (
          <li key={cut.name} className="border-t border-white/35 pt-6">
            <p className="font-display text-white">
              <span className="block text-7xl md:text-8xl">{cut.count}</span>
              <span className="mt-2 block text-2xl">{cut.name}</span>
            </p>
            <p className="mt-3 text-lg leading-relaxed">{cut.detail}</p>
          </li>
        ))}
      </ul>

      <img
        src="/media/rise-shorts.jpg"
        alt="Fourteen frames from the film and trailer, cropped tall for a phone screen"
        loading="lazy"
        width={1608}
        height={784}
        className="mt-14 h-auto w-full md:mt-20"
      />

      <h3 className="font-display mt-16 text-3xl text-white md:mt-24 md:text-5xl">Each one leads somewhere</h3>
      <div className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2">
        {HANDOFFS.map((handoff) => (
          <div key={handoff.title} className="bg-brand-maroon p-7 md:p-10">
            <h4 className="font-display text-3xl text-white md:text-4xl">{handoff.title}</h4>
            <p className="mt-4 text-lg leading-relaxed">{handoff.detail}</p>
          </div>
        ))}
      </div>
      <p className="lead mt-10">
        Some moments stay out of advertising. Sharp’s daughter is part of his story, and nothing with her in it will run
        as a paid ad.
      </p>
    </div>
  </section>
);

export default CampaignPieces;
