import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import { ScrollToTopButton } from '@/components/ui/ScrollToTopButton';

function ReadingProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none"
      style={{
        scaleX,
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
      <div className="min-h-screen flex flex-col bg-obsidian text-ink overflow-x-clip">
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
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 outline-none"
        >
          <Outlet />
        </motion.main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
