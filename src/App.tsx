import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import { ADS_PATH } from './data/ads';
import { BRAND_FILM_PATH } from './data/brandFilm';
import { CASE_STUDY_PATH } from './data/caseStudy';
import { SOCIAL_PATH } from './data/socialCampaign';
import { usePageHead } from './lib/usePageHead';
import { useRouteEffects } from './lib/useRouteEffects';
import AdsPage from './pages/AdsPage';
import AboutPage from './pages/AboutPage';
import BrandFilmPage from './pages/BrandFilmPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ProcessPage from './pages/ProcessPage';
import RiseFromTheAshesPage from './pages/RiseFromTheAshesPage';
import ServicesPage from './pages/ServicesPage';
import SocialCampaignPage from './pages/SocialCampaignPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import WorkPage from './pages/WorkPage';

function App() {
  usePageHead();
  useRouteEffects();

  return (
    <div className="min-h-screen bg-night text-surface-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-3 focus:text-night"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path={BRAND_FILM_PATH} element={<BrandFilmPage />} />
          <Route path={SOCIAL_PATH} element={<SocialCampaignPage />} />
          <Route path={ADS_PATH} element={<AdsPage />} />
          <Route path={CASE_STUDY_PATH} element={<RiseFromTheAshesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsOfServicePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
