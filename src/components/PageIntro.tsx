import React from 'react';
import Rise from './ui/Rise';

interface PageIntroProps {
  lines: readonly string[];
  children: React.ReactNode;
}

const PageIntro: React.FC<PageIntroProps> = ({ lines, children }) => (
  <section className="bg-brand-maroon">
    <div className="shell pb-16 pt-40 md:pb-24 md:pt-52">
      <Rise as="h1" immediate lines={lines} className="text-[clamp(2.5rem,7vw,6.25rem)] text-white" />
      <p className="lead mt-7 text-surface-cream">{children}</p>
    </div>
  </section>
);

export default PageIntro;
