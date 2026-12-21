import React from 'react';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import { usePageMeta } from '../lib/usePageMeta';

const AboutPage: React.FC = () => {
  usePageMeta(
    'About | R Flow Productions',
    'Sir-Tay Jackson brings a documentary filmmaker’s ear to the stories founders carry.'
  );

  return (
    <>
      <PageIntro lines={['Stories worth', 'being told.']}>
        R Flow Productions was built on one belief: what makes you worth choosing is already there.
      </PageIntro>

      <section className="bg-surface-warm text-night">
        <div className="shell band grid gap-12 md:grid-cols-12">
          <img
            src="/media/founder-7.jpg"
            alt="Sir-Tay Jackson in an R Flow Productions varsity jacket, holding a camera"
            className="w-full object-cover md:col-span-5"
          />
          <div className="space-y-6 text-lg leading-relaxed md:col-span-7 md:pl-8 md:text-xl">
            <h2 className="font-display text-4xl md:text-5xl">From documentary to your story</h2>
            <p>
              My journey started in Africa and Ecuador, with organizations that were changing lives. I saw what the
              right story could do for a business, and for a whole community.
            </p>
            <p>
              I kept seeing the same thing. Incredible people doing incredible work, working hard to explain it, and
              watching others miss it.
            </p>
            <p>
              I didn’t come from film, sales or marketing. I picked up each skill in my late twenties and after, one
              honest attempt at a time. So when a founder tells me they feel unseen, I know that road.
            </p>
            <p>
              Today I bring the same documentary approach to founders whose companies have outgrown the story they tell.
              We sit down. We talk. We find it together.
            </p>
            <p className="font-display text-2xl md:text-3xl">You already have the story. Let’s help people feel it.</p>
            <p>
              <span className="font-bold">Sir-Tay Jackson</span>, founder
            </p>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
};

export default AboutPage;
