import React from 'react';
import { AUDIENCES, WORRIES } from '../../data/caseStudy';
import Rise from '../ui/Rise';

const GymAudience: React.FC = () => (
  <section className="band bg-surface-warm text-night">
    <div className="shell">
      <Rise lines={['What keeps people', 'outside the door']} className="text-[clamp(1.85rem,5vw,4.25rem)]" />
      <p className="lead mt-7">
        Legends Martial Arts teaches jiu-jitsu, kickboxing and MMA in Briarcliff Manor, New York. We wrote down who the
        gym is for, and what worries them before a first class.
      </p>
      <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <h3 className="text-xl font-bold">Who Legends is for</h3>
          <ul className="mt-4 space-y-3 text-lg leading-relaxed">
            {AUDIENCES.map((audience) => (
              <li key={audience}>{audience}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-7">
          <h3 className="text-xl font-bold">What they ask themselves</h3>
          <ul className="mt-4 grid gap-px bg-night/25">
            {WORRIES.map((worry) => (
              <li key={worry} className="bg-surface-warm py-3 font-display text-3xl text-brand-red md:text-5xl">
                {worry}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="lead mt-12 font-bold md:mt-16">
        More footage of punches would leave those questions open. One person’s true story could answer them.
      </p>
    </div>
  </section>
);

export default GymAudience;
