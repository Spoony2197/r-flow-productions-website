import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BOOKING_URL } from '../../data/site';

interface BookLinkProps {
  size?: 'small' | 'large';
  tone?: 'red' | 'light';
  className?: string;
}

const TONES = {
  red: 'bg-brand-signal text-white hover:bg-brand-red',
  light: 'bg-surface-warm text-night hover:bg-white',
} as const;

const SIZES = {
  small: 'min-h-[44px] px-4 text-[15px]',
  large: 'min-h-[56px] px-7 text-lg',
} as const;

const BookLink: React.FC<BookLinkProps> = ({ size = 'large', tone = 'red', className = '' }) => (
  <a
    href={BOOKING_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-colors duration-200 ${TONES[tone]} ${SIZES[size]} ${className}`}
  >
    Book a call
    <ArrowUpRight
      aria-hidden="true"
      size={size === 'large' ? 21 : 17}
      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
    />
  </a>
);

export default BookLink;
