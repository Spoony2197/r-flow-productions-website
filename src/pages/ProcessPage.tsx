import React from 'react';
import { Link } from 'react-router-dom';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import { CASE_STUDY_PATH } from '../data/caseStudy';
import { LAUNCH_STEPS, STORY_STEPS } from '../data/offer';
import { METHOD_NAME } from '../data/site';

const ProcessPage: React.FC = () => (
  <>
    <PageIntro lines={[METHOD_NAME]}>
      Four steps before the camera comes out, and three after. It is how we make sure your brand story video says
      something true, and says it well.
    </PageIntro>

    <section className="bg-surface-warm text-night">
      <ol className="shell band">
        {STORY_STEPS.map((step) => (
          <li
            key={step.title}
            className="grid gap-6 border-b-2 border-night py-12 first:pt-0 last:border-0 last:pb-0 md:grid-cols-12 md:gap-10 md:py-20"
          >
            <h2 className="font-display text-4xl md:col-span-5 md:text-6xl">{step.title}</h2>
            <div className="space-y-5 text-lg leading-relaxed md:col-span-7 md:text-xl">
              <p className="font-bold">{step.detail}</p>
              <p>{step.more}</p>
              {step.questions && (
                <ul className="grid gap-px bg-night/25 text-night">
                  {step.questions.map((question) => (
                    <li key={question} className="bg-surface-warm py-3 font-display text-2xl md:text-3xl">
                      {question}
                    </li>
                  ))}
                </ul>
              )}
              <p>
                <span className="font-bold text-brand-red">You leave with:</span> {step.outcome}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section className="band bg-night">
      <div className="shell">
        <h2 className="font-display text-4xl text-white md:text-6xl">Then we put it to work</h2>
        <ol className="mt-10 grid gap-10 md:mt-16 md:grid-cols-3">
          {LAUNCH_STEPS.map((step) => (
            <li key={step.title} className="border-t border-white/35 pt-6">
              <h3 className="font-display text-3xl text-white">{step.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-surface-cream">{step.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-lg text-surface-cream">
          See{' '}
          <Link to="/services" className="font-bold underline underline-offset-4">
            what is included in a brand message film
          </Link>
          ,{' '}
          <Link to={CASE_STUDY_PATH} className="font-bold underline underline-offset-4">
            follow one film from start to finish
          </Link>
          , or{' '}
          <Link to="/work" className="font-bold underline underline-offset-4">
            watch the films it led to
          </Link>
          .
        </p>
      </div>
    </section>
    <FinalCta />
  </>
);

export default ProcessPage;
