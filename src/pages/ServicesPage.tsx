import React from 'react';
import { Check } from 'lucide-react';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import Process from '../components/Process';
import { DOORS, PARTNERSHIP } from '../data/offer';
import { usePageMeta } from '../lib/usePageMeta';

const ServicesPage: React.FC = () => {
  usePageMeta(
    'What We Do | R Flow Productions',
    'A brand message film, a social campaign and ads, all built from one story, with a monthly partnership to keep it moving.'
  );

  return (
    <>
      <PageIntro lines={['One story,', 'put to work.']}>
        A brand message film comes first. Social and ads grow out of it, so every piece says the same true thing.
      </PageIntro>

      <section className="bg-surface-warm text-night">
        <div className="shell band">
          {DOORS.map((door) => (
            <article
              key={door.answer}
              className="grid gap-6 border-b-2 border-night py-12 first:pt-0 last:border-0 last:pb-0 md:grid-cols-12 md:gap-10 md:py-20"
            >
              <div className="md:col-span-6">
                <h2 className="font-display text-4xl md:text-6xl">{door.answer}</h2>
                <p className="mt-4 text-xl font-bold text-brand-red">“{door.need}”</p>
              </div>
              <div className="md:col-span-6">
                <p className="text-lg leading-relaxed md:text-xl">{door.detail}</p>
                <ul className="mt-6 space-y-3">
                  {door.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-lg">
                      <Check aria-hidden="true" className="mt-1 shrink-0 text-brand-red" size={20} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band bg-night">
        <div className="shell grid gap-6 md:grid-cols-12 md:items-end">
          <h2 className="font-display text-4xl text-white md:col-span-6 md:text-6xl">{PARTNERSHIP.title}</h2>
          <p className="text-lg leading-relaxed text-surface-cream md:col-span-6 md:text-xl">{PARTNERSHIP.detail}</p>
        </div>
      </section>

      <Process />
      <FinalCta />
    </>
  );
};

export default ServicesPage;
