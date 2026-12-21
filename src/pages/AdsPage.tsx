import React from 'react';
import Faq from '../components/Faq';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import AdLoop from '../components/service/AdLoop';
import AdsRestraint from '../components/service/AdsRestraint';
import ServiceIncluded from '../components/service/ServiceIncluded';
import ServiceSigns from '../components/service/ServiceSigns';
import { ADS } from '../data/ads';

const AdsPage: React.FC = () => (
  <>
    <PageIntro lines={['Ads that', 'tell the story']}>
      We put your story in front of the people you built it for, then learn from how they respond.
    </PageIntro>
    <ServiceSigns lines={['When ads bring', 'the wrong crowd']} signs={ADS.signs} />
    <ServiceIncluded
      items={ADS.included}
      image={{
        src: '/media/rise-dawn.jpg',
        alt: 'Sharp at dawn in a gray Legends shirt, looking past the camera',
        position: 'object-[50%_30%]',
      }}
    />
    <AdLoop />
    <AdsRestraint />
    <Faq faqs={ADS.faqs} />
    <FinalCta />
  </>
);

export default AdsPage;
