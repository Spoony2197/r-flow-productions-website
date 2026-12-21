import React from 'react';
import { useInView } from 'react-intersection-observer';

interface RiseProps {
  lines: readonly string[];
  as?: 'h1' | 'h2';
  className?: string;
  /** Plays on load without waiting for scripts. Use for the first headline on a page. */
  immediate?: boolean;
}

/** A headline whose lines come up from behind a mask, once. Styles live in index.css. */
const Rise: React.FC<RiseProps> = ({ lines, as: Tag = 'h2', className = '', immediate = false }) => {
  const { ref, inView } = useInView({ triggerOnce: true, skip: immediate });

  return (
    <Tag ref={ref} className={`font-display ${className}`} data-rise={immediate ? 'load' : inView ? 'in' : 'wait'}>
      {lines.map((line, index) => (
        <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <span className="rise-line block" style={{ '--rise-delay': `${index * 90}ms` } as React.CSSProperties}>
            {line}{' '}
          </span>
        </span>
      ))}
    </Tag>
  );
};

export default Rise;
