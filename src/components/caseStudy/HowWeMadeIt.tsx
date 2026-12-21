import React from 'react';
import { Link } from 'react-router-dom';
import { MAKING_STEPS } from '../../data/caseStudy';
import { METHOD_NAME } from '../../data/site';

const HowWeMadeIt: React.FC = () => (
  <section className="bg-night">
    <img
      src="/media/rise-wall.jpg"
      alt="Sharp wrapping his hands beside the Legends name on the gym wall"
      loading="lazy"
      width={1400}
      height={788}
      className="h-[60vw] max-h-[78svh] w-full object-cover object-[50%_35%]"
    />
    <div className="shell band">
      <h2 className="font-display text-4xl text-white md:text-6xl">How we put it together</h2>
      <ol className="mt-10 md:mt-16">
        {MAKING_STEPS.map((step) => (
          <li key={step.title} className="grid gap-4 border-t border-white/35 py-10 md:grid-cols-12 md:gap-10 md:py-14">
            <h3 className="font-display text-3xl text-white md:col-span-5 md:text-4xl">{step.title}</h3>
            <p className="text-lg leading-relaxed text-surface-cream md:col-span-7 md:text-xl">{step.detail}</p>
          </li>
        ))}
      </ol>
      <p className="text-lg text-surface-cream">
        See each step of{' '}
        <Link to="/process" className="font-bold underline underline-offset-4">
          {METHOD_NAME}
        </Link>
        .
      </p>
    </div>
  </section>
);

export default HowWeMadeIt;
