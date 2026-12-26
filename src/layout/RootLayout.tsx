import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import { ScrollToTopButton } from '@/components/ui/ScrollToTopButton';
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from '@/lib/motion';

function ReadingProgressLine() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, MOTION_SPRING.progress);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none"
      style={{
        scaleX: prefersReduced ? scrollYProgress : smoothScaleX,
        background: 'linear-gradient(90deg, #F5A623 0%, #FF5722 60%, #E53017 100%)',
      }}
    />
  );
}

export function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-obsidian text-ink overflow-x-clip">
        {/* Zero-listener IntersectionObserver sentinels for Navbar & ScrollToTopButton */}
        <div
          id="nav-scroll-sentinel"
          aria-hidden="true"
          className="absolute top-0 left-0 w-px h-6 pointer-events-none"
        />
        <div
          id="top-btn-scroll-sentinel"
          aria-hidden="true"
          className="absolute top-0 left-0 w-px h-[520px] pointer-events-none"
        />
        <ReadingProgressLine />
        <ScrollToTop />
        <ScrollToTopButton />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ember focus:text-obsidian focus:px-4 focus:py-2 focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <motion.main
          id="main-content"
          tabIndex={-1}
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE.editorial }}
          className="flex-1 outline-none"
        >
          <Outlet />
        </motion.main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
