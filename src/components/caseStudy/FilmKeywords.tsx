import React from 'react';
import { KEYWORDS } from '../../data/caseStudy';
import Rise from '../ui/Rise';

const FilmKeywords: React.FC = () => (
  <section className="band bg-brand-maroon text-surface-cream">
    <div className="shell">
      <Rise lines={['Five words', 'that hold it']} className="text-[clamp(2.25rem,6vw,5.25rem)] text-white" />
      <p className="lead mt-6">Each word answers one question, and you can hear every one of them in the film.</p>
      <ol className="mt-12 md:mt-16">
        {KEYWORDS.map((keyword) => (
          <li
            key={keyword.word}
            className="grid gap-4 border-t border-white/35 py-9 md:grid-cols-12 md:items-center md:gap-10 md:py-11"
          >
            <div className="flex flex-col gap-2 md:col-span-7">
              <h3 className="font-display order-last text-[clamp(2.4rem,6.4vw,5.5rem)] text-white">{keyword.word}</h3>
              <p className="text-lg font-bold">{keyword.question}</p>
            </div>
            <div className="text-lg leading-relaxed md:col-span-5">
              <p>{keyword.why}</p>
              <figure className="mt-3">
                <blockquote className="font-bold text-white">“{keyword.quote}”</blockquote>
                <figcaption className="mt-1">{keyword.speaker}</figcaption>
              </figure>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default FilmKeywords;
