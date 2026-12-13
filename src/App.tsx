import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { initUniversalSmoothScroll } from './lib/smoothScroll';
import { Header } from './components/layout/Header';
import { ContactOverlay } from './components/layout/ContactOverlay';
import { MobileMenu } from './components/layout/MobileMenu';
import { ShowreelModal } from './components/layout/ShowreelModal';
import { PageTransitionOverlay, TransitionState } from './components/layout/PageTransitionOverlay';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

function getActiveNavIndex(pathname: string): number {
  if (pathname.startsWith('/about')) return 1;
  if (pathname.startsWith('/playground')) return 2;
  return 0; // "/" and "/project/:slug" highlight WORK
}

const AppShell: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [transition, setTransition] = useState<TransitionState>({ phase: 'idle', label: '' });
  const navTimerRef = useRef<number | null>(null);
  const hasVisitedSubpageRef = useRef(location.pathname !== '/');

  if (location.pathname !== '/') {
    hasVisitedSubpageRef.current = true;
  }

  useEffect(() => {
    return initUniversalSmoothScroll();
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavigate = useCallback(
    (href: string, transitionLabel: string) => {
      setContactOpen(false);
      setMobileMenuOpen(false);
      if (href === location.pathname) return;

      if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
      setTransition({ phase: 'entering', label: transitionLabel });

      navTimerRef.current = window.setTimeout(() => {
        navigate(href);
        setTransition({ phase: 'exiting', label: transitionLabel });
        navTimerRef.current = null;
      }, 960);
    },
    [location.pathname, navigate]
  );

  const handleExitComplete = useCallback(() => {
    setTransition({ phase: 'idle', label: '' });
  }, []);

  const activeNavIndex = getActiveNavIndex(location.pathname);

  return (
    <>
      <Header
        activeNavIndex={activeNavIndex}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        onNavigate={handleNavigate}
        onOpenContact={() => setContactOpen(true)}
      />

      <MobileMenu
        open={mobileMenuOpen}
        activeNavIndex={activeNavIndex}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
        onOpenContact={() => setContactOpen(true)}
        onOpenShowreel={() => setShowreelOpen(true)}
      />

      <ContactOverlay open={contactOpen} onClose={() => setContactOpen(false)} />
      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
      <PageTransitionOverlay state={transition} onExitComplete={handleExitComplete} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              introStartScene={hasVisitedSubpageRef.current ? 3 : 1}
              onNavigate={handleNavigate}
              onOpenShowreel={() => setShowreelOpen(true)}
            />
          }
        />
        <Route path="/about" element={<AboutPage contactOpen={contactOpen} />} />
        <Route path="/playground" element={<PlaygroundPage onNavigate={handleNavigate} />} />
        <Route
          path="/playground/blog/:slug"
          element={<BlogDetailPage onNavigate={handleNavigate} />}
        />
        <Route
          path="/project/:slug"
          element={<ProjectDetailPage onNavigate={handleNavigate} />}
        />
        <Route path="*" element={<NotFoundPage onNavigate={handleNavigate} />} />
      </Routes>
    </>
  );
};

export const App: React.FC = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
);

export default App;
