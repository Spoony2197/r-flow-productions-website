import React from 'react';
import { SOCIAL } from '../../data/socialCampaign';
import Rise from '../ui/Rise';

const CAPTION = ['You', 'think', 'you’re', 'a', 'bad', 'person', 'now,'];

/** A drawn phone showing the parts of one short, with the parts listed beside it. */
const ShortAnatomy: React.FC = () => (
  <section className="band bg-surface-warm text-night">
    <div className="shell grid gap-12 md:grid-cols-12 md:items-center md:gap-16">
      <div aria-hidden="true" className="mx-auto w-[230px] rounded-[2.4rem] bg-black p-2 md:col-span-5 md:w-[300px]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[1.9rem]">
          <img src="/media/rise-short.jpg" alt="" loading="lazy" className="h-full w-full object-cover" />
          <p className="absolute inset-x-4 top-[58%] text-center text-lg font-extrabold leading-tight text-white [text-shadow:0_2px_8px_rgb(0_0_0/0.8)]">
            {CAPTION.map((word, index) => (
              <span key={word} className={index === CAPTION.length - 1 ? 'text-brand-bright' : ''}>
                {word}{' '}
              </span>
            ))}
          </p>
          <span className="absolute inset-x-0 bottom-0 bg-brand-signal py-3 text-center text-sm font-bold text-white">
            Watch the full film
          </span>
        </div>
      </div>
      <div className="md:col-span-7">
        <Rise lines={['Every short', 'has one job']} className="text-[clamp(2.1rem,5vw,4.25rem)]" />
        <ol className="mt-10">
          {SOCIAL.anatomy.map((part) => (
            <li key={part.title} className="border-t-2 border-night py-6">
              <h3 className="font-display text-2xl md:text-3xl">{part.title}</h3>
              <p className="mt-2 text-lg leading-relaxed">{part.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default ShortAnatomy;
