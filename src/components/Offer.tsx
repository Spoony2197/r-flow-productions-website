import React from 'react';
import { Link } from 'react-router-dom';
import { DOORS, PARTNERSHIP } from '../data/offer';
import PhoneStory from './PhoneStory';
import Rise from './ui/Rise';

const Offer: React.FC = () => (
  <section className="bg-night">
    <div className="shell band">
      <Rise lines={['One story.', 'Working everywhere.']} className="text-[clamp(2.25rem,6vw,5.25rem)] text-white" />
      <p className="lead mt-6 text-surface-cream">Start with the one you feel most. It all grows from the same story.</p>

      <div className="mt-12 grid gap-3 md:mt-16 md:grid-cols-3">
        {DOORS.map((door) => (
          <Link
            key={door.answer}
            to={door.page?.path ?? '/services'}
            className="group flex flex-col justify-between gap-6 bg-brand-maroon p-7 text-surface-cream transition-colors duration-200 hover:bg-surface-warm hover:text-night md:min-h-[400px] md:p-9"
          >
            <span>
              <span className="font-display block text-[2rem] leading-[1.05] md:text-[2.35rem]">{door.answer}</span>
              <span className="mt-4 block text-xl font-bold leading-snug">“{door.need}”</span>
            </span>
            <span className="text-[17px] leading-relaxed md:min-h-[116px]">{door.detail}</span>
          </Link>
        ))}
      </div>
    </div>

    <PhoneStory />

    <div className="shell band">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <h2 className="font-display text-4xl text-white md:col-span-6 md:text-6xl">{PARTNERSHIP.title}</h2>
        <p className="text-lg leading-relaxed text-surface-cream md:col-span-6 md:text-xl">{PARTNERSHIP.detail}</p>
      </div>
    </div>
  </section>
);

export default Offer;
