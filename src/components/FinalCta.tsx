import React from 'react';
import BookLink from './ui/BookLink';
import Rise from './ui/Rise';

const FinalCta: React.FC = () => (
  <section className="relative overflow-hidden bg-brand-maroon">
    <img
      src="/media/hero.jpg"
      alt=""
      loading="lazy"
      className="absolute inset-y-0 right-0 hidden h-full w-[58%] object-cover md:block"
      style={{ clipPath: 'polygon(32% 0, 100% 0, 100% 100%, 0 100%)' }}
    />
    <div className="shell relative py-24 md:py-40">
      <Rise
        lines={['What you built', 'deserves to', 'be seen.']}
        className="text-[clamp(2.6rem,7vw,6.25rem)] text-white"
      />
      <p className="lead mt-7 max-w-[34ch] text-surface-cream">
        Start with a free 15-minute call. Tell us why you built it, and we’ll tell you honestly whether we can help.
      </p>
      <BookLink tone="light" className="mt-8" />
    </div>
  </section>
);

export default FinalCta;
