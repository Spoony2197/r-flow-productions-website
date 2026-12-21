import React from 'react';
import { Link } from 'react-router-dom';
import { LAUNCH_STEPS, STORY_STEPS } from '../data/offer';
import { METHOD_NAME } from '../data/site';
import Rise from './ui/Rise';

const Process: React.FC = () => (
  <section id="process" className="band bg-brand-maroon">
    <div className="shell">
      <Rise
        lines={['We find the message', 'before the camera', 'comes out.']}
        className="text-[clamp(2.1rem,5.4vw,4.75rem)] text-white"
      />
      <p className="lead mt-6 text-surface-cream">
        We call it {METHOD_NAME}: four steps before filming, three after.{' '}
        <Link to="/process" className="font-bold text-white underline underline-offset-4">
          See the full process
        </Link>
      </p>

      <ol className="mt-12 grid gap-x-10 md:mt-20 md:grid-cols-2">
        {STORY_STEPS.map((step) => (
          <li key={step.title} className="border-t border-white/35 py-8 md:py-10">
            <h3 className="font-display text-3xl text-white md:text-4xl">{step.title}</h3>
            <p className="mt-3 max-w-[46ch] text-lg leading-relaxed text-surface-cream">{step.detail}</p>
          </li>
        ))}
      </ol>

      <ol className="mt-6 grid gap-8 bg-surface-warm p-7 text-night md:mt-10 md:grid-cols-3 md:p-12">
        {LAUNCH_STEPS.map((step) => (
          <li key={step.title}>
            <h3 className="font-display text-3xl">{step.title}</h3>
            <p className="mt-2 text-lg leading-relaxed">{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
