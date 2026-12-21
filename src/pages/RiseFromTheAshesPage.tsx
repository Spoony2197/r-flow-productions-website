import React from 'react';
import CampaignPieces from '../components/caseStudy/CampaignPieces';
import FilmKeywords from '../components/caseStudy/FilmKeywords';
import GymAudience from '../components/caseStudy/GymAudience';
import HowWeMadeIt from '../components/caseStudy/HowWeMadeIt';
import StoryShape from '../components/caseStudy/StoryShape';
import WhereItStands from '../components/caseStudy/WhereItStands';
import FinalCta from '../components/FinalCta';
import PageIntro from '../components/PageIntro';
import FilmReveal from '../components/ui/FilmReveal';
import { FEATURED_FILM } from '../data/work';

const RiseFromTheAshesPage: React.FC = () => (
  <>
    <PageIntro lines={['Rise From', 'the Ashes']}>
      How we found the story inside a gym called Legends, shaped it into a documentary, and built a campaign from it.
    </PageIntro>
    <FilmReveal film={FEATURED_FILM} />
    <GymAudience />
    <HowWeMadeIt />
    <FilmKeywords />
    <StoryShape />
    <CampaignPieces />
    <WhereItStands />
    <FinalCta />
  </>
);

export default RiseFromTheAshesPage;
