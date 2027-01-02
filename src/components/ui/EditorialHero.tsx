import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { site } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from '@/lib/motion';
import { scrollToHash } from '@/lib/scroll';
import { SITE_CONFIG } from '@/site.config';
import { getHeroProject } from '@/data/projects';

const BADGE_MESSAGES = [
  'Taking new projects from January 2027',
  'Available for select projects',
  'Replies within 24 hours',
  'Open to SaaS, automation & e-commerce builds',
];

const SERVICE_CHIPS = [
  { label: 'SaaS & MVPs', to: '#saas' },
  { label: 'AI Automation', to: '#ai' },
  { label: 'Backend & APIs', to: '#api' },
  { label: 'Websites', to: '#web' },
];

const HERO_STATS = [
  { value: '4+ yrs', label: 'Experience', highlight: false },
  { value: '25+', label: 'Projects shipped', highlight: false },
  { value: '10+', label: 'Freelance builds', highlight: true },
  { value: '100%', label: 'Clients via referral', highlight: true },
];

const iconCls = 'w-5 h-5 shrink-0 fill-current';

const TOOLS = [
  {
    name: 'Laravel',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M22.6 6.4c-.1-.2-.2-.3-.4-.4L18.4 3.8a.8.8 0 00-.8 0L13.8 6c-.2.1-.3.2-.4.4l-.1.4v4.4l-3.1 1.8V4.6a.8.8 0 00-.4-.7L6 1.7a.8.8 0 00-.8 0L1.4 3.9a.8.8 0 00-.4.7v11.2c0 .3.2.5.4.7l7.6 4.4c.1.1.3.1.4.1s.3 0 .4-.1l3.8-2.2 3.8-2.2c.2-.1.4-.4.4-.7v-4.4l3.8-2.2c.2-.1.4-.4.4-.7V6.8c0-.1 0-.3-.1-.4zM5.6 3.3l2.2 1.3-2.2 1.3-2.2-1.3 2.2-1.3zM2.6 6l2.2 1.3v8.4l3.8 2.2V19l-6-3.5V6zm7.6 13v-3.5l2.2-1.3v3.5L10.2 19zm0-5.2L6.4 11.6v-4.4l3.8 2.2v4.4zm7.6-8.4L20 6.7l-2.2 1.3-2.2-1.3 2.2-1.3zm-3 2.6l2.2 1.3v2.6l-2.2-1.3V8zm6.4 1.3v2.6l-2.6 1.5v-2.6l2.6-1.5zm-4.2 6.8l-3 1.7v-2.6l3-1.7v2.6z" />
      </svg>
    ),
  },
  {
    name: 'React',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 16V8l7.5 9.5M15.2 8v5.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.8 3.8L12 12 5.2 8.1 12 4.3zM5 9.8l6 3.4v6.6l-6-3.4V9.8zm8 10v-6.6l6-3.4v6.6l-6 3.4z" />
      </svg>
    ),
  },
  {
    name: 'AWS',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M6.5 15.5a4 4 0 01-.8-7.9A5.5 5.5 0 0116.4 6a4.5 4.5 0 014.1 4.5c0 2.5-2 4.5-4.5 4.5H6.5z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M5 18.8c3.6 2 10.4 2 14 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Stripe',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M14.8 9.6c-.8-.5-1.7-.7-2.6-.7-1.4 0-2.4.7-2.4 1.8 0 2.1 4.9 1.6 4.9 4.2 0 1.4-1.2 2.2-3 2.2-1 0-2-.2-2.9-.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Shopify',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M6.5 7l-1.5 13h14L17.5 7h-11zm2.5 0a3 3 0 016 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M13.2 12.2c-.4-.3-1-.4-1.5-.2-.5.2-.7.6-.5 1 .2.5 1.1.7 1.7 1 .8.4 1.1 1.1.7 1.9-.4.7-1.2 1.1-2.2 1-.6-.1-1.2-.3-1.5-.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'WordPress',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M5.4 9.5l3.2 8.7 2.4-6.4 2.4 6.4 3.2-8.7M8.5 9.5h2.2M13.3 9.5h2.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Claude',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M12 2.5v19M3.7 7.2l16.6 9.6M20.3 7.2L3.7 16.8M7.2 3.7l9.6 16.6M16.8 3.7L7.2 20.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Razorpay',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M14.5 3L5.5 14h5l-2 7L19 9h-5l.5-6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'n8n',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <circle cx="4.5" cy="12" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="7.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19.5" cy="12" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="16.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6.6 10.9L9.9 8.7M14.1 8.7l3.3 2.2M6.6 13.1l3.3 2.2M14.1 15.3l3.3-2.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    name: 'MySQL',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M4 17V7l4.2 6L12.5 7v10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 14.5a3.5 3.5 0 113.5-3.5c0 2.5-1.8 4.8-4.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M12 2.5C9.5 6.2 7 9.5 7 13.5c0 3.2 2 5.7 5 7 3-1.3 5-3.8 5-7 0-4-2.5-7.3-5-11z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M12 8v13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M12.03 2a9.97 9.97 0 00-8.6 15l-1.2 4.5 4.6-1.2A10 10 0 1012.03 2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M9 8.7c.2-.3.5-.3.8-.3l.8 1.9c.1.2 0 .5-.2.7l-.5.6c.5 1.1 1.4 2 2.5 2.5l.6-.5c.2-.2.5-.3.7-.2l1.9.8c0 .3 0 .6-.3.8-.8.6-2.1.7-3.4.1a8.5 8.5 0 01-3.9-3.9c-.6-1.3-.5-2.6.1-3.5z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.2" cy="6.8" r="1" />
      </svg>
    ),
  },
  {
    name: 'Strapi',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M5 9h6v6H5zM11 3h8v8h-8zM11 11h8v4h-4v4h-4v-8z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Livewire',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M4 13c2.5 0 2.5-5 5-5s2.5 8 5 8 2.5-6 5-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="19.5" cy="10" r="1.4" />
      </svg>
    ),
  },
  {
    name: 'Heroku',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <rect x="4" y="2.5" width="16" height="19" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 7v7.5c2-.9 4-1.5 6-1.5V18M15 7l-1.8 2.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" className={iconCls} aria-hidden="true">
        <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.3 11.3 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
      </svg>
    ),
  },
];

const TYPE_SPEED_MS = 30;
const DELETE_SPEED_MS = 18;
const TYPE_HOLD_MS = 3000;
const TYPE_EMPTY_PAUSE_MS = 180;

type BadgePhase = 'holding' | 'deleting' | 'typing';

function RotatingBadge() {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const pausedStateRef = useRef({ hovered: false, focused: false, offscreen: false });
  const [paused, setPaused] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [charCount, setCharCount] = useState(BADGE_MESSAGES[0].length);
  const [phase, setPhase] = useState<BadgePhase>('holding');

  const syncPaused = () => {
    const { hovered, focused, offscreen } = pausedStateRef.current;
    setPaused(hovered || focused || offscreen || document.hidden);
  };

  // Pause typing when offscreen or tab is hidden
  useEffect(() => {
    if (prefersReduced) return;
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        pausedStateRef.current.offscreen = !entry.isIntersecting;
        syncPaused();
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    document.addEventListener('visibilitychange', syncPaused);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPaused);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced || paused) return;

    const fullText = BADGE_MESSAGES[msgIndex];
    let delay = TYPE_SPEED_MS;
    let action: () => void;

    if (phase === 'holding') {
      delay = TYPE_HOLD_MS;
      action = () => setPhase('deleting');
    } else if (phase === 'deleting') {
      if (charCount > 0) {
        delay = DELETE_SPEED_MS;
        action = () => setCharCount((prev) => prev - 1);
      } else {
        delay = TYPE_EMPTY_PAUSE_MS;
        action = () => {
          setMsgIndex((prev) => (prev + 1) % BADGE_MESSAGES.length);
          setPhase('typing');
        };
      }
    } else {
      if (charCount < fullText.length) {
        delay = TYPE_SPEED_MS;
        action = () => setCharCount((prev) => prev + 1);
      } else {
        setPhase('holding');
        return;
      }
    }

    const timer = window.setTimeout(action, delay);
    return () => window.clearTimeout(timer);
  }, [prefersReduced, paused, msgIndex, charCount, phase]);

  const currentMessage = prefersReduced ? BADGE_MESSAGES[0] : BADGE_MESSAGES[msgIndex];
  const visibleText = prefersReduced ? BADGE_MESSAGES[0] : currentMessage.slice(0, charCount);

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => {
        pausedStateRef.current.hovered = true;
        syncPaused();
      }}
      onMouseLeave={() => {
        pausedStateRef.current.hovered = false;
        syncPaused();
      }}
      onFocus={() => {
        pausedStateRef.current.focused = true;
        syncPaused();
      }}
      onBlur={() => {
        pausedStateRef.current.focused = false;
        syncPaused();
      }}
      className="inline-flex items-center gap-2.5 font-mono text-[9px] sm:text-[10px] lg:text-[9px] xl:text-[10px] uppercase tracking-[0.06em] sm:tracking-[0.1em] lg:tracking-[0.04em] xl:tracking-[0.11em] text-ink/80 mb-4 h-6 w-[310px] sm:w-[390px] max-w-full"
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        {!prefersReduced && !paused && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ember opacity-75" />
        )}
        <span className="relative inline-flex rounded-full h-2 w-2 bg-ember" />
      </span>

      <span className="sr-only">{currentMessage}</span>

      <span className="flex-1 min-w-0 text-left h-6 leading-6 whitespace-nowrap overflow-hidden" aria-hidden="true">
        <span>{visibleText}</span>
        {!prefersReduced && (
          <span
            className={`hero-badge-caret${phase === 'holding' ? ' hero-badge-caret-blink' : ''}`}
          />
        )}
      </span>
    </div>
  );
}

function TechMarqueeStrip() {
  const prefersReduced = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);
  const toolListText = TOOLS.map((t) => t.name).join(', ');

  useEffect(() => {
    if (prefersReduced) return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;
    if (!viewport || !track || !firstGroup) return;

    let rafId = 0;
    let isRunning = false;
    let inView = true;
    let offset = 0;
    let lastTime = 0;
    let groupWidth = firstGroup.getBoundingClientRect().width;
    let hasSpeed = groupWidth > 0;
    // Calm, silky continuous glide (~52s per full 20-tool loop)
    const baseDurationSec = 52;
    let currentSpeed = hasSpeed ? groupWidth / baseDurationSec : 0;

    const stopLoop = () => {
      if (isRunning) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        isRunning = false;
        lastTime = 0;
      }
    };

    const tick = (now: number) => {
      if (!lastTime) {
        lastTime = now;
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (groupWidth > 0) {
        const targetSpeed = hoveredRef.current ? 0 : groupWidth / baseDurationSec;
        // Exponential smoothing for buttery deceleration and resume on hover
        const smooth = 1 - Math.exp(-dt * 5.5);
        currentSpeed += (targetSpeed - currentSpeed) * smooth;

        if (currentSpeed > 0.05) {
          offset = (offset + currentSpeed * dt) % groupWidth;
          track.style.transform = `translate3d(${-offset.toFixed(3)}px, 0, 0)`;
        }
      }

      if (isRunning) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!isRunning && inView && !document.hidden) {
        isRunning = true;
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(() => {
      const nextWidth = firstGroup.getBoundingClientRect().width;
      if (nextWidth > 0) {
        groupWidth = nextWidth;
        offset = offset % groupWidth;
        if (!hasSpeed) {
          currentSpeed = groupWidth / baseDurationSec;
          hasSpeed = true;
        }
      }
    });
    ro.observe(firstGroup);

    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
              if (inView && !document.hidden) startLoop();
              else stopLoop();
            },
            { threshold: 0 },
          )
        : null;
    io?.observe(viewport);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (inView) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      stopLoop();
      ro.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [prefersReduced]);

  const renderGroup = (isDuplicate: boolean) => (
    <div
      ref={isDuplicate ? undefined : firstGroupRef}
      className="hero-marquee-group"
    >
      {TOOLS.map((tool) => (
        <div
          key={`${isDuplicate ? 'b' : 'a'}-${tool.name}`}
          title={tool.name}
          className="hero-marquee-item flex items-center justify-center gap-1.5 px-3 py-1.5 text-ink/45 hover:text-ink transition-colors duration-200 select-none"
        >
          {tool.icon}
          <span className="font-headline font-medium text-xs tracking-[-0.015em] whitespace-nowrap">
            {tool.name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-[1320px] mx-auto">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash text-center mb-3">
        Platforms &amp; tools I work with
      </p>

      {/* Accessible screen-reader summary of every tool */}
      <span className="sr-only">Platforms and tools I work with: {toolListText}.</span>

      <div
        ref={viewportRef}
        className={`relative hero-marquee-viewport${prefersReduced ? ' is-reduced' : ''}`}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
      >
        <div ref={trackRef} className="hero-marquee-track" aria-hidden="true">
          {renderGroup(false)}
          {!prefersReduced && renderGroup(true)}
        </div>
      </div>
    </div>
  );
}

export function EditorialHero() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle GPU-only mouse-tracked depth (zero React re-renders, disabled for reduced motion)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, MOTION_SPRING.parallax);
  const springY = useSpring(rawY, MOTION_SPRING.parallax);

  const glowX = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const glowY = useTransform(springY, [-0.5, 0.5], [-14, 14]);
  const avatarX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const avatarY = useTransform(springY, [-0.5, 0.5], [-4, 4]);
  const titleX = useTransform(springX, [-0.5, 0.5], [10, -10]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    if (prefersReduced) return;
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-void min-h-[100svh] lg:h-[100svh] lg:min-h-[700px] lg:max-h-[960px] flex flex-col justify-between pt-[72px] md:pt-[80px] overflow-hidden border-b border-white/[0.08]"
    >
      {/* Steady fiery atmospheric glow connecting center + both wings */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        style={prefersReduced ? undefined : { x: glowX, y: glowY }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.72 }}
          transition={{ duration: MOTION_DURATION.hero, ease: MOTION_EASE.editorial }}
          className="w-[100vw] max-w-[1320px] h-[88%] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse 62% 66% at 50% 46%, rgba(255, 87, 34, 0.48) 0%, rgba(196, 34, 14, 0.24) 38%, rgba(26, 7, 3, 0.08) 64%, rgba(6, 4, 3, 0) 82%)',
          }}
        />
      </motion.div>

      {/* Main 3-column centered-portrait composition */}
      <div className="relative z-10 flex-1 min-h-0 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative h-full grid grid-cols-1 lg:grid-cols-12 items-center lg:items-end gap-8 sm:gap-10 lg:gap-4 pt-4 lg:pt-0">
          {/* ── CENTERPIECE: 3D character cutout + overlapping GUPTA / MANISH wordmark ── */}
          <div className="lg:col-span-4 xl:col-span-4 lg:order-2 relative flex flex-col items-center justify-end h-full min-h-[360px] sm:min-h-[420px] lg:min-h-0">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: MOTION_DURATION.hero, ease: MOTION_EASE.editorial }}
              style={prefersReduced ? undefined : { x: avatarX, y: avatarY }}
              className="relative flex justify-center items-end h-[360px] sm:h-[430px] lg:h-[94%] max-h-[680px] w-full pointer-events-none select-none"
            >
              <img
                src="/images/theme/manish-3d-cutout.webp"
                alt={`${site.heroName} 3D character portrait`}
                width={640}
                height={1033}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-full w-auto object-contain object-bottom"
              />
            </motion.div>

            {/* Monumental overlapping ALL-CAPS wordmark: GUPTA (ember mono) / MANISH (condensed poster gradient) */}
            <motion.div
              style={prefersReduced ? undefined : { x: titleX }}
              className="absolute inset-x-0 bottom-[16%] sm:bottom-[15%] lg:bottom-[17%] z-20 flex flex-col items-center text-center pointer-events-none select-none"
            >
              <motion.span
                initial={{ opacity: 0, y: 8, scale: 1.04 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: MOTION_DURATION.reveal, delay: 0.16, ease: MOTION_EASE.editorial }}
                className="font-mono font-medium text-[11px] sm:text-xs uppercase tracking-[0.48em] text-ember mb-1.5 pl-[0.48em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.88)]"
              >
                GUPTA
              </motion.span>
              <div className="overflow-hidden px-2">
                <motion.h1
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: MOTION_DURATION.hero, delay: 0.1, ease: MOTION_EASE.editorial }}
                  className="font-condensed font-extrabold uppercase text-[clamp(4rem,8.4vw,7.4rem)] leading-[0.82] tracking-[0.02em] bg-clip-text text-transparent drop-shadow-[0_10px_24px_rgba(0,0,0,0.78)]"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, #FFFFFF 0%, #ECEAE4 48%, #9E9990 88%, #77736C 100%)',
                  }}
                >
                  MANISH
                </motion.h1>
              </div>
            </motion.div>
          </div>

          {/* ── LEFT WING: Headline + Client-Focused Value Prop + Service Chips + Strong CTAs ── */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: MOTION_DURATION.reveal, delay: 0.2, ease: MOTION_EASE.editorial }}
            className="lg:col-span-4 xl:col-span-4 lg:order-1 lg:self-center lg:pb-24 text-center lg:text-left relative z-30 flex flex-col items-center lg:items-start"
          >
            {/* Rotating availability status badge */}
            <RotatingBadge />

            <p className="font-headline font-semibold text-2xl sm:text-[1.95rem] xl:text-[2.25rem] leading-[1.08] tracking-[-0.03em] text-ink">
              AI-Accelerated
              <br />
              <span className="text-ember-gradient">Full-Stack Engineer</span>
            </p>

            {/* Client-focused line directly under headline */}
            <p className="font-body text-[15px] sm:text-base xl:text-[17px] text-ink/90 leading-[1.55] max-w-[38ch] mt-4">
              I help startups and businesses launch SaaS products, automations, and web
              platforms, faster with AI.
            </p>

            {/* Clickable service chips — compact single horizontal row */}
            <div className="flex flex-wrap sm:flex-nowrap lg:flex-wrap xl:flex-nowrap items-center justify-center lg:justify-start gap-1.5 mt-4 max-w-full">
              {SERVICE_CHIPS.map((chip) => (
                <a
                  key={chip.label}
                  href={chip.to}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash(chip.to);
                  }}
                  className="shrink-0 whitespace-nowrap px-2 py-1 text-[9.5px] tracking-[0.01em] font-mono text-ink/85 bg-white/[0.06] border border-white/[0.14] rounded-full hover:border-ember hover:text-ember transition-colors"
                >
                  {chip.label}
                </a>
              ))}
            </div>

            {/* Two clear CTAs: Book a free call + All work */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-6">
              <a
                href={SITE_CONFIG.CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-5 py-3 bg-ember text-void font-body text-xs sm:text-sm font-semibold rounded-[2px] hover:bg-ink transition-colors whitespace-nowrap"
              >
                <span>Book a free call</span>
                <span
                  aria-hidden="true"
                  className="group-hover:translate-x-0.5 transition-transform duration-200 ease-[var(--ease-editorial)] motion-reduce:transition-none motion-reduce:transform-none"
                >
                  →
                </span>
              </a>

              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 bg-void/50 text-ink font-body text-xs sm:text-sm font-medium rounded-[2px] hover:border-ember hover:text-ember transition-colors whitespace-nowrap"
              >
                <span>All work</span>
              </Link>
            </div>
          </motion.div>

          {/* ── RIGHT WING: Clear Stats + Sector Proof + Latest Project Preview Card ── */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: MOTION_DURATION.reveal, delay: 0.24, ease: MOTION_EASE.editorial }}
            className="lg:col-span-4 xl:col-span-4 lg:order-3 lg:self-center lg:pb-24 text-center lg:text-left pb-4 relative z-30 flex flex-col items-center lg:items-end"
          >
            <div className="w-full max-w-[330px] space-y-5">
              {/* Clear 2x2 metrics ledger */}
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pb-5 border-b border-white/[0.1] text-left">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <dd
                      className={`font-headline font-semibold text-2xl xl:text-[1.7rem] tracking-[-0.03em] tabular-nums ${
                        stat.highlight ? 'text-ember' : 'text-ink'
                      }`}
                    >
                      {stat.value}
                    </dd>
                    <dt className="font-body text-[11px] text-stone mt-0.5 leading-snug">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>

              {/* Proof line across safe sectors (no unauthorized client names) */}
              <div className="text-left">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash mb-1.5">
                  Delivered across
                </p>
                <p className="font-body text-xs text-ink/85 leading-relaxed">
                  US Real Estate · Government · Pharma · Logistics
                </p>
              </div>

              {/* Clickable Featured Case Study preview card driven by projects.json */}
              {(() => {
                const heroProject = getHeroProject();
                if (!heroProject) return null;
                const heroLabel = heroProject.hero?.label || heroProject.title;
                const heroStackList =
                  heroProject.hero?.stack && heroProject.hero.stack.length > 0
                    ? heroProject.hero.stack
                    : (heroProject.stack ?? []).slice(0, 3);
                const heroImage = heroProject.hero?.image || heroProject.card.image;
                const heroAlt = heroProject.card.imageAlt || heroProject.title;

                return (
                  <Link
                    to={`/work/${heroProject.slug}`}
                    className="group flex items-center gap-3.5 p-2.5 bg-void/70 border border-white/[0.12] rounded-lg hover:border-ember/60 transition-colors text-left"
                  >
                    <div className="w-20 h-14 rounded overflow-hidden bg-surface shrink-0">
                      <img
                        src={heroImage}
                        alt={heroAlt}
                        width={1344}
                        height={756}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[400ms] ease-[var(--ease-editorial)] motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ember mb-0.5">
                        Featured Case Study
                      </p>
                      <p className="font-headline text-sm font-medium text-ink truncate group-hover:text-ember transition-colors">
                        {heroLabel}
                      </p>
                      {heroStackList.length > 0 && (
                        <p className="font-body text-[11px] text-ash">
                          {heroStackList.join(' · ')} →
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })()}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── FEATHERED BLACK GRADIENT OVERLAY + AUTO-SCROLLING TECH MARQUEE ── */}
      <div
        className="relative lg:absolute inset-x-0 bottom-0 z-30 pt-8 lg:pt-12 pb-5 px-5 sm:px-8 pointer-events-auto"
        style={{
          background:
            'linear-gradient(to top, rgba(4,4,4,0.96) 0%, rgba(4,4,4,0.78) 44%, rgba(4,4,4,0.28) 78%, rgba(4,4,4,0) 100%)',
        }}
        aria-label="Platforms and tools I work with"
      >
        {/* Fade only opacity (no parent y-transform fighting Safari's masked RAF track) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: MOTION_DURATION.reveal, delay: 0.24, ease: MOTION_EASE.editorial }}
        >
          <TechMarqueeStrip />
        </motion.div>
      </div>
    </section>
  );
}
