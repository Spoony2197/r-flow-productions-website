import React, { useState } from 'react';
import { InView } from 'react-intersection-observer';
import { PHONE_STEPS } from '../data/offer';
import PhoneScreen from './PhoneScreen';

/** Step: on desktop a pinned phone follows the text. On mobile each step stacks. */
const PhoneStory: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="bg-surface-warm text-night">
      <div className="shell band">
        <h2 className="font-display max-w-[16ch] text-[clamp(2.1rem,5vw,4.25rem)]">What happens after we film</h2>

        <div className="mt-12 md:mt-4 md:grid md:grid-cols-2 md:gap-16">
          <div className="hidden md:block">
            <div className="sticky top-[14vh] py-6">
              <PhoneScreen step={activeStep} />
            </div>
          </div>

          <ol className="space-y-16 md:space-y-0">
            {PHONE_STEPS.map((step, index) => (
              <InView
                key={step.title}
                as="li"
                rootMargin="-45% 0px -45% 0px"
                onChange={(inView) => inView && setActiveStep(index)}
                className="md:flex md:min-h-[62vh] md:flex-col md:justify-center"
              >
                <h3 className="font-display text-3xl md:text-5xl">{step.title}</h3>
                <p className="mt-3 max-w-[40ch] text-lg leading-relaxed md:text-xl">{step.detail}</p>
                <div className="mt-7 md:hidden">
                  <PhoneScreen step={index} />
                </div>
              </InView>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default PhoneStory;
