import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { Film } from '../../data/work';
import FilmPlayer from './FilmPlayer';

const STRIP = 'polygon(38% 0%, 72% 0%, 62% 100%, 28% 100%)';
const FULL = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

/** Open: scrolling widens the film from an angled strip to the full frame. */
const FilmReveal: React.FC<{ film: Film }> = ({ film }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.12'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], [STRIP, FULL]);

  return (
    <div ref={ref} className="bg-gradient-to-r from-brand-maroon from-50% to-surface-warm to-50%">
      <motion.div className="open-film" style={{ clipPath }}>
        <FilmPlayer film={film} className="aspect-video max-h-[92svh]" />
      </motion.div>
    </div>
  );
};

export default FilmReveal;
