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

const HomePage: React.FC = () => {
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
