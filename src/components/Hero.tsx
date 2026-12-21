import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import BookLink from './ui/BookLink';
import Rise from './ui/Rise';

const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    // Some browsers block autoplay to save power. The poster frame stays in place.
    video.play()?.catch(() => undefined);
  }, [reduceMotion]);

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-night md:bg-brand-maroon">
      <div className="open-strip absolute inset-x-0 top-0 h-[64svh] md:h-full">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          poster="/media/hero.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/media/hero-reel-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/media/hero-reel-desktop.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/35 to-night/10 md:via-night/50" />
      </div>

      <div className="shell relative pb-10 pt-32 md:pb-12">
        <Rise
          as="h1"
          immediate
          lines={['Your company grew.', 'Did your story?']}
          className="text-[clamp(2rem,9.4vw,2.6rem)] md:text-[clamp(3rem,5.9vw,6.25rem)] text-white"
        />
        <p className="lead mt-5 text-surface-cream">
          We make brand message videos for founders, then put them to work on your website, social and ads.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <BookLink />
          <a
            href="#film"
            className="inline-flex min-h-[56px] items-center border-2 border-surface-cream px-7 text-lg font-bold transition-colors duration-200 hover:bg-surface-cream hover:text-night"
          >
            Watch the film
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
