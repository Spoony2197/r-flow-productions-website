import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FEATURED_FILM } from '../data/work';
import FilmPlayer from './ui/FilmPlayer';

const STRIP = 'polygon(38% 0%, 72% 0%, 62% 100%, 28% 100%)';
const FULL = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

/** Open: scrolling widens the film from an angled strip to the full frame. */
const FeaturedFilm: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.12'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], [STRIP, FULL]);

  return (
    <section id="film" className="bg-night">
      <div ref={ref} className="bg-gradient-to-r from-brand-maroon from-50% to-surface-warm to-50%">
        <motion.div style={reduceMotion ? undefined : { clipPath }}>
          <FilmPlayer film={FEATURED_FILM} className="aspect-video max-h-[92svh]" />
        </motion.div>
      </div>
      <div className="shell grid gap-6 py-12 md:grid-cols-12 md:py-16">
        <h2 className="font-display text-4xl text-white md:col-span-7 md:text-6xl">{FEATURED_FILM.title}</h2>
        <div className="md:col-span-5">
          <p className="text-lg leading-relaxed text-surface-cream md:text-xl">{FEATURED_FILM.summary}</p>
          <p className="mt-3 text-dark-200">{FEATURED_FILM.kind}</p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedFilm;
