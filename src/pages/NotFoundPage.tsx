import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Manish Gupta</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="min-h-[76vh] flex items-center justify-center px-6 py-28 bg-void">
        <div className="text-center max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.slow, ease: MOTION_EASE.editorial }}
            className="font-headline font-semibold text-[clamp(5.5rem,18vw,11rem)] leading-[0.88] tracking-[-0.06em] text-ink select-none mb-6"
          >
            4<span className="font-editorial-italic text-ember-gradient">0</span>4
          </motion.div>
          <p className="font-body text-base text-stone max-w-sm mx-auto mb-10 leading-relaxed">
            This page doesn&apos;t exist or may have moved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-body">
            <Link
              to="/"
              className="px-6 py-3 bg-ember text-void font-semibold rounded-[2px] hover:bg-ink transition-colors duration-200"
            >
              Return home
            </Link>
            <Link
              to="/projects"
              className="text-stone hover:text-ink border-b border-white/20 pb-1 transition-colors"
            >
              View work archive
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
