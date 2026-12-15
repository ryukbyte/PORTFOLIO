
import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import FloatingBotanicals from './components/FloatingBotanicals';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { scrollToElementById } from './hooks/useScrollToSection';

const StyleGuidePage = import.meta.env.DEV
  ? lazy(() => import('./pages/StyleGuidePage'))
  : null;

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const target = location.state?.scrollTo;

    if (target) {
      const scrolled = scrollToElementById(target);

      if (!scrolled && target === 'showcase') {
        scrollToElementById('selected-works');
      }
      return;
    }

    if (typeof location.state?.restoreScroll === 'number') {
      window.scrollTo({
        top: location.state.restoreScroll,
        behavior: 'auto'
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.state]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />

        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <div className="app-container">
          <FloatingBotanicals />
          <Navbar />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/projects/:slug"
              element={<ProjectDetailPage />}
            />

            {import.meta.env.DEV && StyleGuidePage && (
              <Route
                path="/__styleguide"
                element={
                  <Suspense fallback={null}>
                    <StyleGuidePage />
                  </Suspense>
                }
              />
            )}
          </Routes>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
