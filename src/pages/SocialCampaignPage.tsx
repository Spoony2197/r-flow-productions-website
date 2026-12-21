import React from 'react';
import Faq from '../components/Faq';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import ServiceIncluded from '../components/service/ServiceIncluded';
import ServiceSigns from '../components/service/ServiceSigns';
import ShortAnatomy from '../components/service/ShortAnatomy';
import ShortsExample from '../components/service/ShortsExample';
import { SOCIAL } from '../data/socialCampaign';

const SocialCampaignPage: React.FC = () => (
  <>
    <PageIntro lines={['The social', 'campaign']}>
      Short pieces cut from your film, made for the places your customers already spend time. Your story keeps showing up
      between the big moments.
    </PageIntro>
    <ServiceSigns lines={['When the story', 'goes quiet']} signs={SOCIAL.signs} />
    <ServiceIncluded
      items={SOCIAL.included}
      image={{
        src: '/media/rise-daughter.jpg',
        alt: 'Sharp and his daughter side by side at golden hour, his hand resting on her basketball',
        position: 'object-[50%_70%]',
      }}
    />
    <ShortAnatomy />
    <ShortsExample />
    <Faq faqs={SOCIAL.faqs} />
    <FinalCta />
  </>
);

export default SocialCampaignPage;
