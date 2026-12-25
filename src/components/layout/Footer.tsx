import { Link } from 'react-router-dom';
import { site } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="bg-void border-t border-white/[0.08] text-ink">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="font-headline font-bold text-lg tracking-[-0.03em] text-ink uppercase"
          >
            Manish<span className="text-ember">.</span>
          </Link>
          <span className="hidden sm:inline text-white/15">|</span>
          <p className="text-xs font-body text-ash">
            © {site.footer.copyrightYear} {site.heroName} · Mumbai, India
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-mono uppercase tracking-[0.1em] text-stone">
          <Link to="/projects" className="hover:text-ember transition-colors">Work</Link>
          <Link to="/services" className="hover:text-ember transition-colors">Services</Link>
          <Link to="/blogs" className="hover:text-ember transition-colors">Blog</Link>
          <Link to="/about" className="hover:text-ember transition-colors">About</Link>
          <Link to="/contact" className="hover:text-ember transition-colors">Contact</Link>
          {site.social?.github && (
            <a href={site.social.github} target="_blank" rel="noreferrer" className="hover:text-ember transition-colors">
              GitHub ↗
            </a>
          )}
          {site.social?.linkedin && (
            <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-ember transition-colors">
              LinkedIn ↗
            </a>
          )}
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-6 flex gap-6 text-[11px] font-body text-ash/80">
        <Link to="/terms" className="hover:text-ink transition-colors">Terms</Link>
        <Link to="/privacy" className="hover:text-ink transition-colors">Privacy</Link>
      </div>
    </footer>
  );
}
