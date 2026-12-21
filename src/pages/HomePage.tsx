import React from 'react';
import FeaturedFilm from '../components/FeaturedFilm';
import Faq from '../components/Faq';
import FinalCta from '../components/FinalCta';
import Founder from '../components/Founder';
import Hero from '../components/Hero';
import Offer from '../components/Offer';
import Process from '../components/Process';
import Question from '../components/Question';
import SelectedWork from '../components/SelectedWork';
import { usePageMeta } from '../lib/usePageMeta';

const HomePage: React.FC = () => {
  usePageMeta(
    'R Flow Productions | Brand message films for founders',
    'Your company grew. Did your story? Brand message films for founder-led companies, put to work on your website, social and ads.'
  );

  return (
    <>
      <Hero />
      <Question />
      <FeaturedFilm />
      <SelectedWork />
      <Offer />
      <Process />
      <Founder />
      <Faq />
      <FinalCta />
    </>
  );
};

export default HomePage;
