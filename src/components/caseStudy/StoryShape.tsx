import React from 'react';
import { STORY_BEATS, type StoryBeat } from '../../data/caseStudy';
import Rise from '../ui/Rise';

const Beat: React.FC<{ beat: StoryBeat; isFlipped: boolean }> = ({ beat, isFlipped }) => (
  <li className="grid items-center gap-7 md:grid-cols-12 md:gap-12">
    <img
      src={beat.still}
      alt={beat.alt}
      loading="lazy"
      width={1400}
      height={788}
      className={`aspect-video w-full object-cover md:col-span-7 ${isFlipped ? 'md:order-last' : ''}`}
    />
    <div className="md:col-span-5">
      <h3 className="font-display text-3xl md:text-5xl">{beat.title}</h3>
      <p className="mt-4 text-lg leading-relaxed">{beat.detail}</p>
      <figure className="mt-6">
        <blockquote className="text-xl font-bold leading-snug text-brand-red md:text-2xl">“{beat.quote}”</blockquote>
        <figcaption className="mt-2">{beat.speaker}</figcaption>
      </figure>
    </div>
  </li>
);

const StoryShape: React.FC = () => (
  <section className="band bg-surface-warm text-night">
    <div className="shell">
      <Rise lines={['The shape', 'of the story']} className="text-[clamp(2.1rem,5vw,4.25rem)]" />
      <ol className="mt-12 space-y-16 md:mt-20 md:space-y-28">
        {STORY_BEATS.map((beat, index) => (
          <Beat key={beat.title} beat={beat} isFlipped={index % 2 === 1} />
        ))}
      </ol>
    </div>
  </section>
);

export default StoryShape;
