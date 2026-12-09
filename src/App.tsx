import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MotionEngine } from './components/MotionEngine';
import { ConsentManager } from './components/ConsentManager';
import { RewardedDownloadProvider } from './components/RewardedDownloadProvider';
import { AdSlot } from './components/AdSlot';
import { BlogArticlePage, BlogIndex } from './components/BlogPages';
import {
  AboutPage,
  ChangelogPage,
  ContactPage,
  DownloadPage,
  FAQPage,
  FeaturesPage,
  Home,
  NotFoundPage,
  PrivacyPage,
  DownloadStartPage,
  TermsPage,
} from './pages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function BlogArticleRoute() {
  const { slug = '' } = useParams();
  return <BlogArticlePage slug={slug} />;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <RewardedDownloadProvider>
      <ScrollToTop />
      <MotionEngine />
      <ConsentManager />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <div className="route-transition" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/download/start" element={<DownloadStartPage />} />
          <Route path="/changelog" element={<ChangelogPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogArticleRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <AdSlot placement="footerTop" />
      <Footer />
    </RewardedDownloadProvider>
  );
}
