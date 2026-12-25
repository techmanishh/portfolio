import { Link, type To } from 'react-router-dom';

type SharedProps = {
  label: string;
  className?: string;
};

type LinkProps = SharedProps & {
  to: To;
  variant?: 'pill-light' | 'pill-dark' | 'rect-ember';
};

function ArrowUpRight({ className = '' }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Signature editorial pill button inspired by reference 1:
 * Bone-white capsule with inset obsidian circular arrow badge.
 */
export function ActionPillLink({ to, label, variant = 'pill-light', className = '' }: LinkProps) {
  if (variant === 'rect-ember') {
    return (
      <Link
        to={to}
        className={`group inline-flex items-center justify-between gap-5 px-6 py-4 bg-ember text-void font-mono text-[11px] font-medium uppercase tracking-[0.12em] hover:bg-ink transition-colors duration-200 ${className}`}
      >
        <span>{label}</span>
        <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    );
  }

  if (variant === 'pill-dark') {
    return (
      <Link
        to={to}
        className={`group inline-flex items-center justify-center px-5 py-3 rounded-full bg-white/[0.08] border border-white/15 text-ink font-body text-xs font-medium hover:bg-white/[0.14] hover:border-white/30 transition-colors duration-200 whitespace-nowrap ${className}`}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-3.5 pl-5 pr-1.5 py-1.5 rounded-full bg-ink text-void font-body text-xs font-semibold hover:bg-ember hover:text-void transition-colors duration-200 whitespace-nowrap ${className}`}
    >
      <span>{label}</span>
      <span className="w-8 h-8 rounded-full bg-void text-ink flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-95">
        <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
