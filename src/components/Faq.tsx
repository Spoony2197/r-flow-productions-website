import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS, type FaqEntry } from '../data/faqs';

const Faq: React.FC<{ faqs?: readonly FaqEntry[] }> = ({ faqs = FAQS }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="band bg-night">
      <div className="shell grid gap-10 md:grid-cols-12">
        <h2 className="font-display text-[clamp(2.1rem,4.4vw,4rem)] text-white md:col-span-4">Fair questions</h2>
        <div className="md:col-span-8">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={question} className="border-b border-white/25">
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-bold text-white md:text-2xl"
                  >
                    {question}
                    <Plus
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </button>
                </h3>
                <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`} hidden={!isOpen}>
                  <p className="max-w-[62ch] pb-8 text-lg leading-relaxed text-surface-cream">{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
