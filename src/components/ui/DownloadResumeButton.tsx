import { site } from '@/data/portfolio';

type Props = {
  className?: string;
  label?: string;
};

export function DownloadResumeButton({ className = '', label = 'Download Resume' }: Props) {
  const url = site.resumeUrl;
  if (!url) return null;

  return (
    <a
      href={url}
      download={site.resumeDownloadFilename ?? 'resume.pdf'}
      className={`group inline-flex items-center gap-3 px-5 py-3 border border-white/20 text-ink font-mono text-[11px] font-medium uppercase tracking-[0.12em] rounded-[2px] hover:border-ember hover:text-ember transition-colors duration-200 ${className}`}
    >
      <span>{label}</span>
      <svg
        width="13"
        height="13"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
      >
        <path
          d="M7 2.5V10.5M7 10.5L3.5 7M7 10.5L10.5 7M2.5 12H11.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
    </a>
  );
}
