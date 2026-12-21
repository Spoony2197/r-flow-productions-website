import React from 'react';
import { BRAND_FILM } from '../../data/brandFilm';

const FitList: React.FC<{ title: string; items: readonly string[] }> = ({ title, items }) => (
  <div>
    <h3 className="font-display text-3xl text-white md:text-4xl">{title}</h3>
    <ul className="mt-6">
      {items.map((item) => (
        <li key={item} className="border-t border-white/35 py-5 text-lg leading-relaxed md:text-xl">
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const GoodFit: React.FC = () => (
  <section className="band bg-brand-maroon text-surface-cream">
    <div className="shell">
      <h2 className="font-display text-4xl text-white md:text-6xl">Is this the right time?</h2>
      <div className="mt-10 grid gap-14 md:mt-16 md:grid-cols-2 md:gap-16">
        <FitList title="It probably is, if" items={BRAND_FILM.fit.yes} />
        <FitList title="Maybe later, if" items={BRAND_FILM.fit.notYet} />
      </div>
    </div>
  </section>
);

export default GoodFit;
