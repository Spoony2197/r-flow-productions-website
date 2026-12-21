import React from 'react';
import FilmExample from '../components/brandFilm/FilmExample';
import GoodFit from '../components/brandFilm/GoodFit';
import Included from '../components/brandFilm/Included';
import Signs from '../components/brandFilm/Signs';
import Faq from '../components/Faq';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import { FILM_FAQS } from '../data/brandFilm';

const BrandFilmPage: React.FC = () => (
  <>
    <PageIntro lines={['The brand', 'message film']}>
      One short film that says who you are, why you built this and why it matters. It does part of the explaining you now
      do yourself, one meeting at a time.
    </PageIntro>
    <Signs />
    <Included />
    <FilmExample />
    <GoodFit />
    <Faq faqs={FILM_FAQS} />
    <FinalCta />
  </>
);

export default BrandFilmPage;
