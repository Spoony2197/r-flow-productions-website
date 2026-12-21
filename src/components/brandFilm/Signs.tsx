import React from 'react';
import { SIGNS } from '../../data/brandFilm';
import Rise from '../ui/Rise';

const Signs: React.FC = () => (
  <section className="band bg-surface-warm text-night">
    <div className="shell">
      <Rise lines={['Signs you’ve outgrown', 'the story you tell']} className="text-[clamp(1.75rem,5vw,4.25rem)]" />
      <ul className="mt-12 grid gap-x-10 md:mt-16 md:grid-cols-2">
        {SIGNS.map((sign) => (
          <li key={sign.title} className="border-t-2 border-night py-8 md:py-11">
            <h3 className="font-display max-w-[20ch] text-3xl md:text-4xl">{sign.title}</h3>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed md:text-xl">{sign.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Signs;
