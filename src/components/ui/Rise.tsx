import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RiseProps {
  lines: readonly string[];
  as?: 'h1' | 'h2';
  className?: string;
}

/** A headline whose lines come up from behind a mask, once. */
const Rise: React.FC<RiseProps> = ({ lines, as: Tag = 'h2', className = '' }) => {
  const reduceMotion = useReducedMotion();

  return (
    <Tag className={`font-display ${className}`}>
      {lines.map((line, index) => (
        <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span
            className="block"
            initial={reduceMotion ? false : { y: '105%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.65, delay: index * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {line}{' '}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export default Rise;
