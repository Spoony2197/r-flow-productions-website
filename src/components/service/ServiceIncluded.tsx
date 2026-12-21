import React from 'react';
import { Link } from 'react-router-dom';
import type { TitledText } from '../../data/service';
import { METHOD_NAME } from '../../data/site';

interface ServiceIncludedProps {
  items: readonly TitledText[];
  image: { src: string; alt: string; position: string };
}

const ServiceIncluded: React.FC<ServiceIncludedProps> = ({ items, image }) => (
  <section className="bg-night">
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      width={1400}
      height={788}
      className={`h-[60vw] max-h-[78svh] w-full object-cover ${image.position}`}
    />
    <div className="shell band">
      <h2 className="font-display text-4xl text-white md:text-6xl">What’s included</h2>
      <ol className="mt-10 md:mt-16">
        {items.map((item) => (
          <li key={item.title} className="grid gap-4 border-t border-white/35 py-10 md:grid-cols-12 md:gap-10 md:py-14">
            <h3 className="font-display text-3xl text-white md:col-span-5 md:text-4xl">{item.title}</h3>
            <p className="text-lg leading-relaxed text-surface-cream md:col-span-7 md:text-xl">{item.detail}</p>
          </li>
        ))}
      </ol>
      <p className="text-lg text-surface-cream">
        It all grows from one story, found with{' '}
        <Link to="/process" className="font-bold underline underline-offset-4">
          {METHOD_NAME}
        </Link>
        .
      </p>
    </div>
  </section>
);

export default ServiceIncluded;
