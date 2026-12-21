import React from 'react';
import FilmExample from '../components/brandFilm/FilmExample';
import GoodFit from '../components/brandFilm/GoodFit';
import Faq from '../components/Faq';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import ServiceIncluded from '../components/service/ServiceIncluded';
import ServiceSigns from '../components/service/ServiceSigns';
import { BRAND_FILM } from '../data/brandFilm';

const BrandFilmPage: React.FC = () => (
  <>
    <PageIntro lines={['The brand', 'message film']}>
      One short film that says who you are, why you built this and why it matters. It does part of the explaining you now
      do yourself, one meeting at a time.
    </PageIntro>
    <ServiceSigns lines={['Signs you’ve outgrown', 'the story you tell']} signs={BRAND_FILM.signs} />
    <ServiceIncluded
      items={BRAND_FILM.included}
      image={{
        src: '/media/rise-adam.jpg',
        alt: 'Adam Collarile leaning on a red heavy bag during his interview at Legends Martial Arts',
        position: 'object-[50%_25%]',
      }}
    />
    <FilmExample />
    <GoodFit />
    <Faq faqs={BRAND_FILM.faqs} />
    <FinalCta />
  </>
);

export default BrandFilmPage;
