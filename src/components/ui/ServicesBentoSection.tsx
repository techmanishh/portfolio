import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Existing WhatsApp booking link (matches EditorialHero and HomePage CTAs)
const BOOK_CALL_URL =
  'https://wa.me/919768809635?text=Hi%20Manish%2C%20I%27d%20like%20to%20book%20a%20free%20call.';

type ServiceId = 'saas' | 'ai' | 'api' | 'web' | 'integ' | 'cms' | 'cta';
type GridSlot = 'a1' | 'a2' | 'b1' | 'b2' | 'b3' | 'c1' | 'c2';

type ServiceTile = {
  id: ServiceId;
  slot: GridSlot;
  size: 'tall' | 'short';
  title: string;
  text: string;
  isCta?: boolean;
};

export const SERVICES: ServiceTile[] = [
  {
    id: 'saas',
    slot: 'a1',
    size: 'tall',
    title: 'SaaS & MVPs',
    text: 'Turn your idea into a working product with auth, roles, billing and dashboards.',
  },
  {
    id: 'integ',
    slot: 'a2',
    size: 'tall',
    title: 'Integrations & Payments',
    text: 'Stripe, Razorpay, WhatsApp, e-signatures and email, connected cleanly and reliably.',
  },
  {
    id: 'api',
    slot: 'b1',
    size: 'short',
    title: 'Backend & APIs',
    text: 'Fast, secure REST APIs on Laravel and Node.js, deployed on AWS with CI/CD.',
  },
  {
    id: 'web',
    slot: 'b2',
    size: 'short',
    title: 'Websites & E-commerce',
    text: 'Shopify stores and custom WordPress sites that look sharp and sell.',
  },
  {
    id: 'cms',
    slot: 'b3',
    size: 'short',
    title: 'Admin CMS & Dashboards',
    text: 'Admin panels and reporting dashboards that replace paper trails and manual follow-ups.',
  },
  {
    id: 'cta',
    slot: 'c1',
    size: 'tall',
    title: 'Not sure what you need?',
    text: "Tell me the problem. We'll scope it together in a free 30-minute call.",
    isCta: true,
  },
  {
    id: 'ai',
    slot: 'c2',
    size: 'tall',
    title: 'AI Automation',
    text: 'Automate repetitive work with n8n workflows and Claude AI inside your product.',
  },
];

function SaasVisual() {
  return (
    <svg
      viewBox="0 0 440 250"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="svc-svg"
    >
      <defs>
        <linearGradient id="saas-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F16001" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#E85002" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="saas-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C10801" />
          <stop offset="65%" stopColor="#E85002" />
          <stop offset="100%" stopColor="#F16001" />
        </linearGradient>
        <radialGradient id="saas-dot-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F16001" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#E85002" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Glow is rendered on .services-tile-saas in CSS so it never hits an SVG box edge */}

      {/* Back panel (hover fan outer wrapper + float inner wrapper) */}
      <g className="saas-fan-back">
        <g className="saas-float saas-float-1">
          <rect
            x="42"
            y="26"
            width="284"
            height="160"
            rx="16"
            fill="#141414"
            stroke="#333333"
            strokeWidth="1.5"
          />
          <rect x="60" y="46" width="64" height="6" rx="3" fill="#333333" />
          <rect x="60" y="60" width="42" height="5" rx="2.5" fill="#646464" opacity="0.5" />
        </g>
      </g>

      {/* Middle panel */}
      <g className="saas-fan-mid">
        <g className="saas-float saas-float-2">
          <rect
            x="74"
            y="46"
            width="292"
            height="162"
            rx="16"
            fill="#111111"
            fillOpacity="0.96"
            stroke="#646464"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect x="92" y="66" width="46" height="5" rx="2.5" fill="#646464" opacity="0.6" />
        </g>
      </g>

      {/* Front panel: LIVE pill + rising chart + 5 bars */}
      <g className="saas-float saas-float-3">
        <rect
          x="104"
          y="64"
          width="296"
          height="162"
          rx="16"
          fill="#0D0D0D"
          stroke="#646464"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />

        {/* Top hairline + LIVE pill */}
        <circle cx="126" cy="86" r="3" fill="#646464" />
        <circle cx="137" cy="86" r="3" fill="#333333" />
        <rect x="330" y="76" width="52" height="20" rx="10" fill="#171717" stroke="#333333" strokeWidth="1.2" />
        <circle cx="342" cy="86" r="3" fill="#E85002" className="saas-live-dot" />
        <text
          x="350"
          y="89.5"
          fill="#F9F9F9"
          fontSize="8.5"
          fontFamily="'JetBrains Mono', monospace"
          fontWeight="500"
          letterSpacing="0.06em"
        >
          LIVE
        </text>

        {/* Faint horizontal grid lines */}
        <line x1="122" y1="120" x2="380" y2="120" stroke="#333333" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="122" y1="148" x2="380" y2="148" stroke="#333333" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="122" y1="176" x2="380" y2="176" stroke="#333333" strokeOpacity="0.55" strokeWidth="1" />

        {/* Rising area & chart line */}
        <path
          d="M126 172 C156 164, 174 142, 206 148 C236 154, 258 124, 290 130 C320 136, 344 106, 376 108 L376 176 L126 176 Z"
          fill="url(#saas-area)"
          className="saas-area-fade"
        />
        <path
          d="M126 172 C156 164, 174 142, 206 148 C236 154, 258 124, 290 130 C320 136, 344 106, 376 108"
          stroke="#F16001"
          strokeWidth="5"
          strokeLinecap="round"
          className="saas-line-glow"
        />
        <path
          d="M126 172 C156 164, 174 142, 206 148 C236 154, 258 124, 290 130 C320 136, 344 106, 376 108"
          stroke="url(#saas-line)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={100}
          className="saas-line-draw"
        />

        {/* End pulsing dot */}
        <circle cx="376" cy="108" r="14" fill="url(#saas-dot-glow)" className="saas-end-pulse" />
        <circle cx="376" cy="108" r="4" fill="#F9F9F9" stroke="#E85002" strokeWidth="2" />

        {/* 5 small bars at bottom of front panel */}
        <rect x="126" y="196" width="14" height="18" rx="3" fill="#333333" className="saas-bar saas-bar-1" />
        <rect x="148" y="190" width="14" height="24" rx="3" fill="#646464" className="saas-bar saas-bar-2" />
        <rect x="170" y="186" width="14" height="28" rx="3" fill="#E85002" opacity="0.72" className="saas-bar saas-bar-3" />
        <rect x="192" y="182" width="14" height="32" rx="3" fill="#F16001" className="saas-bar saas-bar-4" />
        <rect x="214" y="188" width="14" height="26" rx="3" fill="#D9C3AB" opacity="0.55" className="saas-bar saas-bar-5" />
      </g>
    </svg>
  );
}

function ApiVisual() {
  return (
    <svg
      viewBox="0 0 440 110"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="svc-svg"
    >
      <defs>
        <radialGradient id="api-node-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F16001" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle hover glows behind nodes */}
      <circle cx="52" cy="56" r="34" fill="url(#api-node-glow)" className="api-hover-glow" />
      <circle cx="220" cy="56" r="46" fill="url(#api-node-glow)" className="api-hover-glow" />
      <circle cx="384" cy="56" r="36" fill="url(#api-node-glow)" className="api-hover-glow" />

      {/* Connecting lines */}
      <line x1="80" y1="56" x2="168" y2="56" stroke="#333333" strokeWidth="1.75" />
      <line x1="272" y1="56" x2="352" y2="56" stroke="#333333" strokeWidth="1.75" />

      {/* Travelling orange packets (translateX only, linear, 3.2s) */}
      <rect x="80" y="53" width="12" height="6" rx="3" fill="#F16001" className="api-pkt api-pkt-1" />
      <rect x="80" y="53" width="10" height="6" rx="3" fill="#E85002" className="api-pkt api-pkt-2" />
      <rect x="272" y="53" width="12" height="6" rx="3" fill="#F16001" className="api-pkt api-pkt-3" />

      {/* Client node (left) */}
      <rect x="24" y="34" width="56" height="44" rx="10" fill="#141414" stroke="#646464" strokeWidth="1.5" />
      <rect x="36" y="47" width="32" height="18" rx="3" stroke="#A7A7A7" strokeWidth="1.3" />
      <line x1="44" y1="69" x2="60" y2="69" stroke="#646464" strokeWidth="1.5" strokeLinecap="round" />

      {/* Server node (middle: 3 stacked blinking bars) */}
      <rect x="168" y="24" width="104" height="64" rx="12" fill="#121212" stroke="#646464" strokeOpacity="0.65" strokeWidth="1.5" />
      <rect x="180" y="34" width="80" height="12" rx="4" fill="#1C1C1C" stroke="#333333" strokeWidth="1.2" />
      <circle cx="190" cy="40" r="2.5" fill="#E85002" className="api-led api-led-1" />
      <rect x="199" y="38.5" width="44" height="3" rx="1.5" fill="#646464" />

      <rect x="180" y="50" width="80" height="12" rx="4" fill="#1C1C1C" stroke="#333333" strokeWidth="1.2" />
      <circle cx="190" cy="56" r="2.5" fill="#F16001" className="api-led api-led-2" />
      <rect x="199" y="54.5" width="50" height="3" rx="1.5" fill="#A7A7A7" />

      <rect x="180" y="66" width="80" height="12" rx="4" fill="#1C1C1C" stroke="#333333" strokeWidth="1.2" />
      <circle cx="190" cy="72" r="2.5" fill="#D9C3AB" className="api-led api-led-3" />
      <rect x="199" y="70.5" width="36" height="3" rx="1.5" fill="#646464" />

      {/* Database cylinder (right) */}
      <path d="M356 42 V72 C356 78 368.5 82 384 82 C399.5 82 412 78 412 72 V42" fill="#141414" stroke="#646464" strokeWidth="1.5" />
      <ellipse cx="384" cy="42" rx="28" ry="9" fill="#1C1C1C" stroke="#646464" strokeWidth="1.5" />
      <path d="M356 56 C356 62 368.5 66 384 66 C399.5 66 412 62 412 56" stroke="#333333" strokeWidth="1.5" />

      {/* "200 OK" status pill */}
      <g className="api-status-pill">
        <rect x="330" y="8" width="60" height="20" rx="10" fill="#121212" stroke="#E85002" strokeWidth="1.4" />
        <rect x="330" y="8" width="60" height="20" rx="10" fill="#E85002" className="api-pill-solid" />
        <circle cx="341" cy="18" r="2.5" fill="#E85002" className="api-pill-dot" />
        <text
          x="348"
          y="21.5"
          fill="#F9F9F9"
          fontSize="8.5"
          fontFamily="'JetBrains Mono', monospace"
          fontWeight="600"
        >
          200 OK
        </text>
      </g>
    </svg>
  );
}

function WebVisual() {
  return (
    <svg
      viewBox="0 0 440 110"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="svc-svg"
    >
      {/* Browser frame */}
      <rect x="44" y="4" width="352" height="102" rx="12" fill="#121212" stroke="#333333" strokeWidth="1.5" />
      <line x1="44" y1="24" x2="396" y2="24" stroke="#333333" strokeWidth="1.4" />
      <circle cx="60" cy="14" r="2.8" fill="#C10801" />
      <circle cx="71" cy="14" r="2.8" fill="#E85002" />
      <circle cx="82" cy="14" r="2.8" fill="#646464" />
      <rect x="108" y="10" width="184" height="8" rx="4" fill="#1B1B1B" stroke="#333333" strokeWidth="1" />

      {/* Small cart icon with ticking badge in top-right */}
      <path d="M362 10 H365 L367 17 H375 L377 12 H367" stroke="#A7A7A7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="368.5" cy="19" r="1.2" fill="#A7A7A7" />
      <circle cx="374.5" cy="19" r="1.2" fill="#A7A7A7" />
      <circle cx="378" cy="9" r="4.2" fill="#E85002" className="web-cart-badge" />

      {/* 3 Product tiles (lift 2px in sequence on hover) */}
      <g className="web-tile web-tile-1">
        <rect x="64" y="31" width="94" height="39" rx="7" fill="#181818" stroke="#333333" strokeWidth="1.2" />
        <rect x="72" y="37" width="42" height="27" rx="4" fill="#232323" />
        <rect x="121" y="41" width="28" height="4" rx="2" fill="#A7A7A7" />
        <rect x="121" y="50" width="20" height="3.5" rx="1.75" fill="#646464" />
      </g>

      <g className="web-tile web-tile-2">
        <rect x="173" y="31" width="94" height="39" rx="7" fill="#181818" stroke="#E85002" strokeOpacity="0.6" strokeWidth="1.2" />
        <rect x="181" y="37" width="42" height="27" rx="4" fill="#26130C" />
        <circle cx="202" cy="50.5" r="6.5" stroke="#F16001" strokeWidth="1.4" />
        <rect x="230" y="41" width="28" height="4" rx="2" fill="#F9F9F9" />
        <rect x="230" y="50" width="20" height="3.5" rx="1.75" fill="#D9C3AB" />
      </g>

      <g className="web-tile web-tile-3">
        <rect x="282" y="31" width="94" height="39" rx="7" fill="#181818" stroke="#333333" strokeWidth="1.2" />
        <rect x="290" y="37" width="42" height="27" rx="4" fill="#232323" />
        <rect x="339" y="41" width="28" height="4" rx="2" fill="#A7A7A7" />
        <rect x="339" y="50" width="18" height="3.5" rx="1.75" fill="#646464" />
      </g>

      {/* Orange "Add to cart" button fully inside browser frame */}
      <g className="web-atc-btn">
        <rect x="164" y="77" width="112" height="18" rx="9" fill="#E85002" />
        <text
          x="220"
          y="88.8"
          textAnchor="middle"
          fill="#F9F9F9"
          fontSize="7.8"
          fontFamily="'Inter', sans-serif"
          fontWeight="600"
          className="web-atc-label"
        >
          Add to cart
        </text>
        <path
          d="M214 86.2 L218.2 90.2 L226.5 82.2"
          stroke="#F9F9F9"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="web-atc-check"
        />
      </g>

      {/* Animated cursor arrow */}
      <g className="web-cursor">
        <path
          d="M0 0 L0 15 L4.2 11.2 L7.2 17 L9.8 15.6 L6.8 10 L12 9.4 Z"
          fill="#F9F9F9"
          stroke="#000000"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

const INTEG_NODES = [
  { id: 'stripe', angle: -90, label: 'Stripe', glyph: 'dollar' },
  { id: 'razorpay', angle: -30, label: 'Razorpay', glyph: 'rupee' },
  { id: 'whatsapp', angle: 30, label: 'WhatsApp', glyph: 'chat' },
  { id: 'email', angle: 90, label: 'Email', glyph: 'mail' },
  { id: 'esign', angle: 150, label: 'E-sign', glyph: 'doc' },
  { id: 'card', angle: 210, label: 'Cards', glyph: 'card' },
] as const;

function IntegGlyph({ kind }: { kind: (typeof INTEG_NODES)[number]['glyph'] }) {
  switch (kind) {
    case 'dollar':
      return (
        <text x="0" y="5" textAnchor="middle" fill="#F9F9F9" fontSize="14" fontFamily="'Space Grotesk', sans-serif" fontWeight="600">
          $
        </text>
      );
    case 'rupee':
      return (
        <text x="0" y="5" textAnchor="middle" fill="#D9C3AB" fontSize="14" fontFamily="'Space Grotesk', sans-serif" fontWeight="600">
          ₹
        </text>
      );
    case 'chat':
      return (
        <path d="M-7 -4.5 H7 V3.5 H-2 L-5.5 6.5 V3.5 H-7 Z" stroke="#F9F9F9" strokeWidth="1.4" strokeLinejoin="round" />
      );
    case 'mail':
      return (
        <>
          <rect x="-7.5" y="-5" width="15" height="10" rx="1.6" stroke="#F9F9F9" strokeWidth="1.4" />
          <path d="M-6.5 -4 L0 1 L6.5 -4" stroke="#E85002" strokeWidth="1.4" strokeLinejoin="round" />
        </>
      );
    case 'doc':
      return (
        <>
          <rect x="-5.5" y="-6.5" width="11" height="13" rx="1.6" stroke="#A7A7A7" strokeWidth="1.4" />
          <path d="M1 3.5 L6.5 -2" stroke="#F16001" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'card':
      return (
        <>
          <rect x="-8" y="-5" width="16" height="10" rx="2" stroke="#A7A7A7" strokeWidth="1.4" />
          <line x1="-8" y1="-1.5" x2="8" y2="-1.5" stroke="#E85002" strokeWidth="1.5" />
        </>
      );
  }
}

function IntegVisual() {
  const cx = 220;
  const cy = 125;
  const r = 84;

  return (
    <svg
      viewBox="0 0 440 250"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="svc-svg"
    >
      <defs>
        <radialGradient id="integ-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F16001" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#C10801" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="integ-orb" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#242424" />
          <stop offset="100%" stopColor="#0E0E0E" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r="62" fill="url(#integ-halo)" />

      {/* Rotating orbit ring + spokes + 6 counter-rotating nodes */}
      <g className="integ-orbit-ring">
        <circle cx={cx} cy={cy} r={r} fill="#E85002" fillOpacity="0.03" stroke="#646464" strokeOpacity="0.55" strokeWidth="1" />

        {INTEG_NODES.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const nx = cx + Math.cos(rad) * r;
          const ny = cy + Math.sin(rad) * r;
          return (
            <g key={node.id}>
              <line x1={nx} y1={ny} x2={cx} y2={cy} stroke="#333333" strokeWidth="1.4" />
              <line
                x1={nx}
                y1={ny}
                x2={cx}
                y2={cy}
                stroke="#F16001"
                strokeWidth="1.5"
                className={`integ-pulse-line integ-pulse-line-${i}`}
              />
              <g transform={`translate(${nx.toFixed(1)} ${ny.toFixed(1)})`}>
                <g className="integ-counter-rotate">
                  <circle r="19" fill="url(#integ-orb)" stroke="#646464" strokeWidth="1.4" />
                  <IntegGlyph kind={node.glyph} />
                  {node.label && (
                    <text
                      y="32"
                      textAnchor="middle"
                      fill="#A7A7A7"
                      stroke="#0D0D0D"
                      strokeWidth="4"
                      paintOrder="stroke"
                      fontSize="9"
                      fontFamily="'JetBrains Mono', monospace"
                      className="integ-label"
                    >
                      {node.label}
                    </text>
                  )}
                </g>
              </g>
            </g>
          );
        })}
      </g>

      {/* Breathing center node with centered diagonal chain-link glyph */}
      <g className="integ-center">
        <circle cx={cx} cy={cy} r="28" fill="url(#integ-orb)" stroke="#E85002" strokeWidth="1.8" />
        <g transform={`translate(${cx} ${cy}) rotate(-45)`}>
          <path
            d="M-3 -5 H-7 A5 5 0 0 0 -7 5 H-3 M3 -5 H7 A5 5 0 0 1 7 5 H3 M-4.5 0 H4.5"
            stroke="#F9F9F9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}

function CmsVisual() {
  return (
    <svg
      viewBox="0 0 440 110"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="svc-svg"
    >
      {/* Left: mini bar chart panel */}
      <rect x="20" y="12" width="122" height="86" rx="10" fill="#121212" stroke="#333333" strokeWidth="1.4" />
      <rect x="34" y="54" width="13" height="32" rx="4" fill="#333333" className="cms-bar cms-bar-1" />
      <rect x="54" y="42" width="13" height="44" rx="4" fill="#646464" className="cms-bar cms-bar-2" />
      <rect x="74" y="48" width="13" height="38" rx="4" fill="#A7A7A7" className="cms-bar cms-bar-3" />
      <rect x="94" y="30" width="13" height="56" rx="4" fill="#E85002" className="cms-bar cms-bar-4" />
      <rect x="114" y="38" width="13" height="48" rx="4" fill="#F16001" className="cms-bar cms-bar-5" />

      {/* Middle: donut panel */}
      <rect x="156" y="12" width="96" height="86" rx="10" fill="#121212" stroke="#333333" strokeWidth="1.4" />
      <circle cx="204" cy="55" r="27" stroke="#242424" strokeWidth="7" />
      <circle
        cx="204"
        cy="55"
        r="27"
        stroke="#E85002"
        strokeWidth="7"
        strokeLinecap="round"
        pathLength={100}
        transform="rotate(-90 204 55)"
        className="cms-donut-arc"
      />
      <circle
        cx="204"
        cy="55"
        r="27"
        stroke="#F16001"
        strokeWidth="7"
        strokeLinecap="round"
        pathLength={100}
        transform="rotate(-90 204 55)"
        className="cms-donut-arc cms-donut-bright"
      />

      {/* Right: 2 table rows with orange progress bars */}
      <rect x="266" y="12" width="154" height="39" rx="9" fill="#121212" stroke="#333333" strokeWidth="1.4" />
      <rect x="278" y="23" width="54" height="4" rx="2" fill="#A7A7A7" />
      <rect x="278" y="35" width="128" height="6" rx="3" fill="#222222" />
      <rect x="278" y="35" width="128" height="6" rx="3" fill="#E85002" className="cms-prog cms-prog-1" />

      <rect x="266" y="59" width="154" height="39" rx="9" fill="#121212" stroke="#333333" strokeWidth="1.4" />
      <rect x="278" y="70" width="44" height="4" rx="2" fill="#646464" />
      <rect x="278" y="82" width="128" height="6" rx="3" fill="#222222" />
      <rect x="278" y="82" width="128" height="6" rx="3" fill="#F16001" className="cms-prog cms-prog-2" />
    </svg>
  );
}

function AiVisual() {
  return (
    <svg
      viewBox="0 0 440 250"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="svc-svg"
    >
      <defs>
        <radialGradient id="ai-spark-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F16001" stopOpacity="0.48" />
          <stop offset="58%" stopColor="#C10801" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ai-spark-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D9C3AB" />
          <stop offset="52%" stopColor="#F16001" />
          <stop offset="100%" stopColor="#C10801" />
        </linearGradient>
      </defs>

      {/* Radiating concentric rings behind spark node */}
      <g className="ai-rings-hover">
        <circle cx="220" cy="125" r="38" stroke="#E85002" strokeOpacity="0.55" strokeWidth="1.4" className="ai-ring ai-ring-1" />
        <circle cx="220" cy="125" r="38" stroke="#F16001" strokeOpacity="0.45" strokeWidth="1.3" className="ai-ring ai-ring-2" />
        <circle cx="220" cy="125" r="38" stroke="#D9C3AB" strokeOpacity="0.35" strokeWidth="1.2" className="ai-ring ai-ring-3" />
      </g>

      {/* Base paths (left -> spark -> 3 outputs) — uniform 1.5px stroke */}
      <line x1="96" y1="125" x2="184" y2="125" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M256 125 C304 125, 304 54, 344 54" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="256" y1="125" x2="344" y2="125" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M256 125 C304 125, 304 196, 344 196" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" />

      {/* Animated dashed overlay paths — uniform 1.5px stroke */}
      <g className="ai-paths-glow">
        <line x1="96" y1="125" x2="184" y2="125" stroke="#F16001" strokeWidth="1.5" strokeLinecap="round" className="ai-flow ai-flow-1" />
        <path d="M256 125 C304 125, 304 54, 344 54" stroke="#E85002" strokeWidth="1.5" strokeLinecap="round" className="ai-flow ai-flow-2" />
        <line x1="256" y1="125" x2="344" y2="125" stroke="#F16001" strokeWidth="1.5" strokeLinecap="round" className="ai-flow ai-flow-3" />
        <path d="M256 125 C304 125, 304 196, 344 196" stroke="#E85002" strokeWidth="1.5" strokeLinecap="round" className="ai-flow ai-flow-4" />
      </g>

      {/* Trigger node (left) with bolt glyph */}
      <rect x="40" y="97" width="56" height="56" rx="14" fill="#141414" stroke="#646464" strokeWidth="1.5" />
      <path
        d="M71 112 L59 127 H67 L64 138 L77 123 H69 Z"
        fill="#F9F9F9"
        stroke="#E85002"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Central glowing spark node */}
      <circle cx="220" cy="125" r="54" fill="url(#ai-spark-halo)" />
      <g className="ai-spark-node">
        <circle cx="220" cy="125" r="34" fill="#111111" stroke="#E85002" strokeWidth="1.8" />
        <path
          d="M220 105 L224.8 120.2 L240 125 L224.8 129.8 L220 145 L215.2 129.8 L200 125 L215.2 120.2 Z"
          fill="url(#ai-spark-fill)"
          stroke="#F9F9F9"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Output 1: message */}
      <rect x="344" y="28" width="52" height="52" rx="13" fill="#141414" stroke="#333333" strokeWidth="1.5" />
      <rect x="344" y="28" width="52" height="52" rx="13" fill="#E85002" fillOpacity="0.16" stroke="#E85002" strokeWidth="1.5" className="ai-out ai-out-1" />
      <path d="M362 48 H378 V59 H368 L364 63 V59 H362 Z" stroke="#F9F9F9" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Output 2: document */}
      <rect x="344" y="99" width="52" height="52" rx="13" fill="#141414" stroke="#333333" strokeWidth="1.5" />
      <rect x="344" y="99" width="52" height="52" rx="13" fill="#F16001" fillOpacity="0.16" stroke="#F16001" strokeWidth="1.5" className="ai-out ai-out-2" />
      <rect x="362" y="114" width="16" height="22" rx="2.5" stroke="#F9F9F9" strokeWidth="1.5" />
      <line x1="366" y1="121" x2="374" y2="121" stroke="#A7A7A7" strokeWidth="1.4" />
      <line x1="366" y1="127" x2="373" y2="127" stroke="#A7A7A7" strokeWidth="1.4" />

      {/* Output 3: check */}
      <rect x="344" y="170" width="52" height="52" rx="13" fill="#141414" stroke="#333333" strokeWidth="1.5" />
      <rect x="344" y="170" width="52" height="52" rx="13" fill="#E85002" fillOpacity="0.18" stroke="#E85002" strokeWidth="1.5" className="ai-out ai-out-3" />
      <path d="M361 196.5 L367.5 203 L380 189" stroke="#F9F9F9" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function renderVisual(id: ServiceId) {
  switch (id) {
    case 'saas':
      return <SaasVisual />;
    case 'api':
      return <ApiVisual />;
    case 'web':
      return <WebVisual />;
    case 'integ':
      return <IntegVisual />;
    case 'cms':
      return <CmsVisual />;
    case 'ai':
      return <AiVisual />;
    default:
      return null;
  }
}

export function ServicesBentoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        section.classList.toggle('services-playing', entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-section bg-[var(--black)] py-20 md:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Existing section header kept unchanged */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
              Services
            </p>
            <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[var(--white)]">
              From first idea to live product.
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--white)] border-b border-white/25 pb-1 hover:border-[var(--orange)] hover:text-[var(--orange)] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span>View all services</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Outer frame + 3x6 desktop / 2-col tablet / 1-col mobile bento grid */}
        <div className="services-bento-frame">
          <div className="services-bento-grid">
            {SERVICES.map((tile) => {
              const slotClass = `services-slot-${tile.slot}`;

              if (tile.isCta) {
                return (
                  <a
                    key={tile.id}
                    id={tile.id}
                    data-slot={tile.slot}
                    href={BOOK_CALL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`services-tile services-tile-cta services-tile-tall ${slotClass} scroll-mt-28 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--white)]`}
                  >
                    {/* Slow drifting soft radial glow layers */}
                    <span aria-hidden="true" className="services-cta-glow services-cta-glow-1" />
                    <span aria-hidden="true" className="services-cta-glow services-cta-glow-2" />

                    <span
                      aria-hidden="true"
                      className="services-cta-circle relative z-10"
                    >
                      <span className="services-cta-arrow text-lg leading-none">
                        ↗
                      </span>
                    </span>

                    <div className="services-tile-copy space-y-2.5">
                      <h3 className="font-headline font-bold text-2xl sm:text-[1.7rem] leading-[1.12] tracking-[-0.025em] text-[var(--white)] max-w-[16ch]">
                        {tile.title}
                      </h3>
                      <span className="inline-flex items-center font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--white)] border-b border-[var(--white)]/60 pb-0.5">
                        Book a free call →
                      </span>
                      <p className="font-body text-[13px] leading-[1.45] text-[var(--white)]/90 max-w-[30ch]">
                        {tile.text}
                      </p>
                    </div>
                  </a>
                );
              }

              const isTall = tile.size === 'tall';

              return (
                <Link
                  key={tile.id}
                  id={tile.id}
                  data-slot={tile.slot}
                  to={`/services#${tile.id}`}
                  className={`services-tile services-tile-${tile.id} ${
                    isTall ? 'services-tile-tall' : 'services-tile-short'
                  } ${slotClass} scroll-mt-28 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]`}
                >
                  <div className="services-tile-visual">
                    {renderVisual(tile.id)}
                  </div>

                  <div className="services-tile-copy space-y-1.5">
                    <h3
                      className={`font-headline font-medium leading-[1.2] tracking-[-0.02em] text-[var(--white)] ${
                        isTall ? 'text-[20px]' : 'text-[18px]'
                      }`}
                    >
                      {tile.title}
                    </h3>
                    <p className="services-tile-desc font-body text-[13px] leading-[1.45] text-[var(--gray-light)] line-clamp-2">
                      {tile.text}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
