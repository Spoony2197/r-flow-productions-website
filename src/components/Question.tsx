import React from 'react';
import { useInView } from 'react-intersection-observer';
import Rise from './ui/Rise';

const Question: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.35, triggerOnce: true });

  return (
    <section
      ref={ref}
      className={`band transition-colors duration-500 motion-reduce:transition-none ${
        inView ? 'bg-brand-maroon' : 'bg-night'
      }`}
    >
      <div className="shell grid gap-10 md:grid-cols-12 md:items-end">
        <Rise
          lines={['Who tells it when', 'you’re not in', 'the room?']}
          className="text-[clamp(2.25rem,6vw,5.25rem)] text-white md:col-span-7"
        />
        <div className="space-y-5 text-lg leading-relaxed text-surface-cream md:col-span-5 md:text-xl">
          <p>
            You know the moment. The meeting turns when you start talking about why you built this. People lean in.
          </p>
          <p>That belief is real. And your best conversations still depend on you being there.</p>
          <p className="font-bold text-white">We help your team carry it into the rooms you miss.</p>
        </div>
      </div>
    </section>
  );
};

export default Question;
