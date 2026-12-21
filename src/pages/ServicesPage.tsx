import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import Process from '../components/Process';
import { DOORS, PARTNERSHIP } from '../data/offer';

const ServicesPage: React.FC = () => {
  return (
    <>
      <PageIntro lines={['One story,', 'put to work.']}>
        A brand message film comes first. You may know it as a brand story video. Social and ads grow out of it, so every piece says the same true thing.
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
                {door.path && (
                  <Link
                    to={door.path}
                    className="mt-6 inline-flex min-h-[44px] items-center text-lg font-bold underline underline-offset-4"
                  >
                    More about the {door.answer.toLowerCase()}
                  </Link>
                )}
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
