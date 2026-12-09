import { useEffect, useId, useRef } from 'react';

export type BackgroundVariant =
  | 'hero-filigree'
  | 'collections-tessellation'
  | 'atelier-arcs'
  | 'modern-flow'
  | 'catalog-blueprint'
  | 'showroom-constellation'
  | 'brands-chevron'
  | 'contact-contours'
  | 'header-prism'
  | 'header-arcs'
  | 'header-mesh'
  | 'header-contours';

interface SectionBackgroundProps {
  variant: BackgroundVariant;
  interactive?: boolean;
}

export function SectionBackground({ variant, interactive = false }: SectionBackgroundProps) {
  const uid = useId().replace(/:/g, '');
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!interactive) return;
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    const host = layerRef.current?.parentElement;
    if (!host) return;

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      nextX = ((e.clientX - rect.left) / rect.width - 0.5) * 22;
      nextY = ((e.clientY - rect.top) / rect.height - 0.5) * 16;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          if (layerRef.current) {
            layerRef.current.style.setProperty('--bg-px', `${nextX.toFixed(1)}px`);
            layerRef.current.style.setProperty('--bg-py', `${nextY.toFixed(1)}px`);
          }
          rafId = 0;
        });
      }
    };

    const onPointerLeave = () => {
      if (layerRef.current) {
        layerRef.current.style.setProperty('--bg-px', '0px');
        layerRef.current.style.setProperty('--bg-py', '0px');
      }
    };

    host.addEventListener('mousemove', onPointerMove, { passive: true });
    host.addEventListener('mouseleave', onPointerLeave, { passive: true });

    return () => {
      host.removeEventListener('mousemove', onPointerMove);
      host.removeEventListener('mouseleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [interactive]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={
        {
          '--bg-px': '0px',
          '--bg-py': '0px',
        } as React.CSSProperties
      }
    >
      {variant === 'hero-filigree' && <HeroFiligree uid={uid} />}
      {variant === 'collections-tessellation' && <CollectionsTessellation uid={uid} />}
      {variant === 'atelier-arcs' && <AtelierArcs uid={uid} />}
      {variant === 'modern-flow' && <ModernFlow uid={uid} />}
      {variant === 'catalog-blueprint' && <CatalogBlueprint uid={uid} />}
      {variant === 'showroom-constellation' && <ShowroomConstellation uid={uid} />}
      {variant === 'brands-chevron' && <BrandsChevron uid={uid} />}
      {variant === 'contact-contours' && <ContactContours uid={uid} />}
      {variant === 'header-prism' && <HeaderPrism uid={uid} />}
      {variant === 'header-arcs' && <HeaderArcs uid={uid} />}
      {variant === 'header-mesh' && <HeaderMesh uid={uid} />}
      {variant === 'header-contours' && <HeaderContours uid={uid} />}
    </div>
  );
}

/* 1. Hero Filigree: multi-strand champagne waves, counter-rotating astrolabe filigree & octagonal architectural medallion */
function HeroFiligree({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-28 -end-20 h-[520px] w-[520px] rounded-full blur-3xl animate-bg-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(229,211,179,0.24) 0%, rgba(191,168,130,0.12) 45%, transparent 74%)',
        }}
      />
      <div
        className="absolute bottom-[-18%] start-[-8%] h-[420px] w-[420px] rounded-full blur-3xl animate-bg-float"
        style={{
          background:
            'radial-gradient(circle, rgba(140,115,75,0.16) 0%, rgba(191,168,130,0.06) 55%, transparent 76%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: 'translate3d(calc(var(--bg-px) * 0.4), calc(var(--bg-py) * 0.4), 0)' }}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={`hf-gold-${uid}`} x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5E6C8" stopOpacity="0.42" />
            <stop offset="50%" stopColor="#BFA882" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#8C734B" stopOpacity="0.03" />
          </linearGradient>
          <pattern id={`hf-dots-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="1.1" fill="#E5D3B3" fillOpacity="0.22" />
          </pattern>
        </defs>

        <rect x="36" y="48" width="224" height="168" fill={`url(#hf-dots-${uid})`} opacity="0.65" />

        {/* Multi-strand sweeping architectural silk splines */}
        <g className="animate-bg-sway">
          <path
            d="M-80 240 C 260 90, 620 420, 1080 180 C 1240 95, 1380 145, 1520 95"
            stroke={`url(#hf-gold-${uid})`}
            strokeWidth="1.5"
          />
          <path
            d="M-80 280 C 280 130, 640 460, 1100 220 C 1260 135, 1390 185, 1520 135"
            stroke="#E5D3B3"
            strokeOpacity="0.2"
            strokeWidth="0.9"
          />
          <path
            d="M-80 320 C 300 170, 660 500, 1120 260 C 1280 175, 1400 225, 1520 175"
            stroke="#BFA882"
            strokeOpacity="0.16"
            strokeWidth="0.8"
            strokeDasharray="4 10"
          />
        </g>

        {/* Precision astrolabe & octagonal star ornament */}
        <g className="animate-bg-spin" style={{ transformOrigin: '1240px 210px' }}>
          <circle cx="1240" cy="210" r="245" stroke="#E5D3B3" strokeOpacity="0.16" strokeWidth="1" />
          <circle cx="1240" cy="210" r="190" stroke="#BFA882" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="10 8" />
          <rect
            x="1115"
            y="85"
            width="250"
            height="250"
            stroke="#E5D3B3"
            strokeOpacity="0.14"
            strokeWidth="0.9"
          />
          <rect
            x="1115"
            y="85"
            width="250"
            height="250"
            transform="rotate(45 1240 210)"
            stroke="#BFA882"
            strokeOpacity="0.16"
            strokeWidth="0.9"
          />
        </g>
        <g className="animate-bg-spin-reverse" style={{ transformOrigin: '1240px 210px' }}>
          <circle cx="1240" cy="210" r="132" stroke="#F5E6C8" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 8" />
          <polygon
            points="1240,118 1318,210 1240,302 1162,210"
            stroke="#E5D3B3"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
        </g>

        {/* Fine architectural crosshairs & corner brackets */}
        <path d="M52 132 h44 M74 110 v44" stroke="#E5D3B3" strokeOpacity="0.32" strokeWidth="1" />
        <path d="M1344 760 h44 M1366 738 v44" stroke="#E5D3B3" strokeOpacity="0.26" strokeWidth="1" />
        <polygon points="1040,760 1068,788 1040,816 1012,788" stroke="#BFA882" strokeOpacity="0.22" strokeWidth="1" />
      </svg>
    </>
  );
}

/* 2. Collections Tessellation: faceted isometric cube lattice, octagonal filigree rosettes & warm satin silk curves */
function CollectionsTessellation({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-36 start-[-6%] h-[480px] w-[480px] rounded-full blur-3xl animate-bg-float"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.34) 0%, rgba(234,229,220,0.28) 54%, transparent 76%)',
        }}
      />
      <div
        className="absolute top-[36%] end-[-8%] h-[460px] w-[460px] rounded-full blur-3xl animate-bg-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(140,115,75,0.2) 0%, rgba(191,168,130,0.14) 50%, transparent 76%)',
        }}
      />
      <div
        className="absolute -bottom-32 start-[24%] h-[360px] w-[360px] rounded-full blur-3xl animate-bg-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(229,211,179,0.26) 0%, transparent 74%)',
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: 'translate3d(calc(var(--bg-px) * 0.45), calc(var(--bg-py) * 0.45), 0)' }}
        viewBox="0 0 1440 960"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          {/* Isometric Dual-Depth Cube & Diamond Lattice */}
          <pattern id={`tess-cube-${uid}`} width="84" height="96" patternUnits="userSpaceOnUse">
            <path
              d="M42 0 L84 24 V72 L42 96 L0 72 V24 Z M42 0 V48 M42 48 L84 72 M42 48 L0 72"
              stroke="#8C734B"
              strokeOpacity="0.115"
              strokeWidth="0.9"
            />
            <polygon points="42,16 66,30 42,44 18,30" fill="#BFA882" fillOpacity="0.055" />
            <circle cx="42" cy="48" r="1.6" fill="#8C734B" fillOpacity="0.24" />
          </pattern>

          <pattern id={`dots-grad-${uid}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1.35" fill="#8C734B" fillOpacity="0.24" />
            <circle cx="0" cy="0" r="0.8" fill="#BFA882" fillOpacity="0.18" />
          </pattern>

          <linearGradient id={`col-silk-${uid}`} x1="0" y1="0" x2="1440" y2="960" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8C734B" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#BFA882" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#8C734B" stopOpacity="0.14" />
          </linearGradient>

          <radialGradient id={`fade-tess-${uid}`} cx="50%" cy="52%" r="58%">
            <stop offset="0%" stopColor="white" stopOpacity="0.28" />
            <stop offset="68%" stopColor="white" stopOpacity="0.72" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </radialGradient>

          <mask id={`mask-tess-${uid}`}>
            <rect width="1440" height="960" fill={`url(#fade-tess-${uid})`} />
          </mask>
        </defs>

        <rect width="1440" height="960" fill={`url(#tess-cube-${uid})`} mask={`url(#mask-tess-${uid})`} />

        {/* Architectural dot fields anchoring corners */}
        <rect x="44" y="38" width="264" height="176" fill={`url(#dots-grad-${uid})`} />
        <rect x="1144" y="726" width="264" height="176" fill={`url(#dots-grad-${uid})`} />

        {/* Multi-strand fluid luxury ribbons */}
        <g className="animate-bg-sway">
          <path
            d="M-90 135 C 240 20, 560 280, 960 155 C 1220 75, 1360 175, 1520 110"
            stroke={`url(#col-silk-${uid})`}
            strokeWidth="1.8"
          />
          <path
            d="M-90 170 C 250 55, 570 315, 970 190 C 1230 110, 1370 210, 1520 145"
            stroke="#BFA882"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <path
            d="M-70 865 C 320 735, 760 950, 1140 810 C 1300 750, 1410 790, 1520 740"
            stroke={`url(#col-silk-${uid})`}
            strokeWidth="1.5"
          />
        </g>

        {/* Upper-end Floating Dual Hexagonal Rosette */}
        <g className="animate-bg-float" style={{ transformOrigin: '1220px 150px' }}>
          <polygon
            points="1220,62 1296,106 1296,194 1220,238 1144,194 1144,106"
            stroke="#8C734B"
            strokeOpacity="0.28"
            strokeWidth="1.3"
            fill="#BFA882"
            fillOpacity="0.08"
          />
          <polygon
            points="1220,92 1270,121 1270,179 1220,208 1170,179 1170,121"
            stroke="#8C734B"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <circle cx="1220" cy="150" r="24" stroke="#8C734B" strokeOpacity="0.24" strokeWidth="1" />
          <circle cx="1220" cy="150" r="6" fill="#8C734B" fillOpacity="0.26" />
        </g>

        {/* Bottom-start 8-point octagonal geometric star */}
        <g className="animate-bg-drift" style={{ transformOrigin: '125px 810px' }}>
          <rect
            x="84"
            y="769"
            width="82"
            height="82"
            stroke="#8C734B"
            strokeOpacity="0.24"
            strokeWidth="1.2"
            fill="#BFA882"
            fillOpacity="0.07"
          />
          <rect
            x="84"
            y="769"
            width="82"
            height="82"
            transform="rotate(45 125 810)"
            stroke="#8C734B"
            strokeOpacity="0.26"
            strokeWidth="1.2"
          />
          <circle cx="125" cy="810" r="14" stroke="#8C734B" strokeOpacity="0.24" strokeWidth="1" />
        </g>

        {/* Floating accent rings along lateral flanks */}
        <circle cx="1335" cy="480" r="96" stroke="#8C734B" strokeOpacity="0.16" strokeWidth="1.1" />
        <circle cx="1335" cy="480" r="64" stroke="#BFA882" strokeOpacity="0.26" strokeWidth="1" strokeDasharray="5 7" />
        <circle cx="95" cy="470" r="58" stroke="#8C734B" strokeOpacity="0.18" strokeWidth="1.1" />
        <circle cx="95" cy="470" r="28" fill="#BFA882" fillOpacity="0.08" />
      </svg>
    </>
  );
}

/* 3. Atelier Arcs: Precision horological dual-ring dial, fine blueprint matrix & sculpted golden splines */
function AtelierArcs({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute top-1/2 -translate-y-1/2 start-[4%] h-[520px] w-[520px] rounded-full blur-3xl animate-bg-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.2) 0%, rgba(140,115,75,0.08) 52%, transparent 74%)',
        }}
      />
      <div
        className="absolute -bottom-24 end-[10%] h-[380px] w-[380px] rounded-full blur-3xl animate-bg-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(229,211,179,0.14) 0%, transparent 72%)',
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`dark-grid-${uid}`} width="52" height="52" patternUnits="userSpaceOnUse">
            <path d="M52 0 H0 V52" stroke="#BFA882" strokeOpacity="0.08" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="1" fill="#E5D3B3" fillOpacity="0.18" />
          </pattern>
          <linearGradient id={`arc-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E6C8" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#BFA882" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#8C734B" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        <rect width="1440" height="760" fill={`url(#dark-grid-${uid})`} />

        {/* Dual counter-rotating precision dial */}
        <g className="animate-bg-spin" style={{ transformOrigin: '1240px 380px' }}>
          <circle cx="1240" cy="380" r="325" stroke={`url(#arc-grad-${uid})`} strokeWidth="1.3" />
          <circle
            cx="1240"
            cy="380"
            r="260"
            stroke="#BFA882"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="16 10"
          />
          <rect
            x="1056"
            y="196"
            width="368"
            height="368"
            stroke="#BFA882"
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
        </g>
        <g className="animate-bg-spin-reverse" style={{ transformOrigin: '1240px 380px' }}>
          <circle cx="1240" cy="380" r="196" stroke="#E5D3B3" strokeOpacity="0.24" strokeWidth="1.1" strokeDasharray="2 9" />
          <circle cx="1240" cy="380" r="120" stroke="#BFA882" strokeOpacity="0.16" strokeWidth="0.9" />
          <polygon
            points="1240,220 1400,380 1240,540 1080,380"
            stroke="#E5D3B3"
            strokeOpacity="0.15"
            strokeWidth="0.9"
          />
        </g>

        {/* Sweeping architectural dual wave behind editorial block */}
        <g className="animate-bg-sway">
          <path
            d="M-60 650 C 250 520, 560 725, 960 430 C 1140 300, 1300 315, 1500 220"
            stroke={`url(#arc-grad-${uid})`}
            strokeWidth="1.6"
          />
          <path
            d="M-40 690 C 280 565, 590 760, 990 470 C 1170 340, 1320 350, 1500 265"
            stroke="#BFA882"
            strokeOpacity="0.16"
            strokeWidth="0.9"
          />
        </g>

        {/* Corner faceted diamond cluster */}
        <polygon points="145,112 172,139 145,166 118,139" stroke="#E5D3B3" strokeOpacity="0.28" strokeWidth="1.1" />
        <polygon points="145,125 159,139 145,153 131,139" fill="#BFA882" fillOpacity="0.16" />
        <polygon points="620,645 636,661 620,677 604,661" fill="#BFA882" fillOpacity="0.2" />
        <circle cx="255" cy="595" r="46" stroke="#BFA882" strokeOpacity="0.18" strokeWidth="1" />
      </svg>
    </>
  );
}

/* 4. Modern Flow: 5-strand sculpted ribbon currents, glowing architectural portal arch, dot grid & burner geometry */
function ModernFlow({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-24 end-[6%] h-[420px] w-[420px] rounded-full blur-3xl animate-bg-float"
        style={{
          background:
            'radial-gradient(circle, rgba(247,245,240,0.85) 0%, rgba(191,168,130,0.28) 58%, transparent 78%)',
        }}
      />
      <div
        className="absolute -bottom-24 start-[12%] h-[360px] w-[360px] rounded-full blur-3xl animate-bg-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(140,115,75,0.18) 0%, transparent 72%)',
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: 'translate3d(calc(var(--bg-px) * 0.5), calc(var(--bg-py) * 0.5), 0)' }}
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`mf-dots-${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="1.25" fill="#8C734B" fillOpacity="0.24" />
          </pattern>
          <linearGradient id={`mf-rib-${uid}`} x1="0" y1="0" x2="1440" y2="720" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7F5F0" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#BFA882" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8C734B" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        <rect x="44" y="38" width="200" height="140" fill={`url(#mf-dots-${uid})`} />
        <rect x="1180" y="530" width="220" height="140" fill={`url(#mf-dots-${uid})`} />

        {/* 5-strand flowing wave choreography */}
        <g className="animate-bg-sway">
          <path d="M-90 100 Q 320 245, 720 112 T 1530 132" stroke={`url(#mf-rib-${uid})`} strokeWidth="2.4" />
          <path d="M-90 128 Q 320 273, 720 140 T 1530 160" stroke="#8C734B" strokeOpacity="0.24" strokeWidth="1.3" />
          <path d="M-90 156 Q 320 301, 720 168 T 1530 188" stroke="#F7F5F0" strokeOpacity="0.68" strokeWidth="1.1" />
          <path d="M-90 184 Q 320 329, 720 196 T 1530 216" stroke="#8C734B" strokeOpacity="0.16" strokeWidth="0.9" strokeDasharray="5 8" />
          <path d="M-60 585 C 340 465, 820 695, 1500 530" stroke="#8C734B" strokeOpacity="0.24" strokeWidth="1.5" />
        </g>

        {/* Concentric architectural portal arch */}
        <path
          d="M1130 720 V 490 A 118 118 0 0 1 1366 490 V 720"
          stroke="#8C734B"
          strokeOpacity="0.24"
          strokeWidth="1.3"
          fill="#F7F5F0"
          fillOpacity="0.32"
        />
        <path
          d="M1162 720 V 494 A 86 86 0 0 1 1334 494 V 720"
          stroke="#BFA882"
          strokeOpacity="0.32"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Induction / Burner Concentric Motif */}
        <g className="animate-bg-float" style={{ transformOrigin: '910px 145px' }}>
          <circle cx="910" cy="145" r="72" stroke="#8C734B" strokeOpacity="0.26" strokeWidth="1.3" />
          <circle cx="910" cy="145" r="46" stroke="#F7F5F0" strokeOpacity="0.78" strokeWidth="1.6" />
          <circle cx="910" cy="145" r="24" stroke="#8C734B" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="910" cy="145" r="11" fill="#8C734B" fillOpacity="0.22" />
        </g>

        <rect
          x="640"
          y="588"
          width="42"
          height="42"
          transform="rotate(24 661 609)"
          stroke="#8C734B"
          strokeOpacity="0.26"
          strokeWidth="1.2"
          fill="#F7F5F0"
          fillOpacity="0.25"
        />
      </svg>
    </>
  );
}

/* 5. Catalog Blueprint: Clean central reading canvas framed by architectural crosshairs, perimeter dot matrix & orbital rings */
function CatalogBlueprint({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-28 end-[8%] h-[420px] w-[420px] rounded-full blur-3xl animate-bg-float"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.28) 0%, rgba(234,229,220,0.22) 56%, transparent 76%)',
        }}
      />
      <div
        className="absolute -bottom-24 start-[6%] h-[360px] w-[360px] rounded-full blur-3xl animate-bg-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(140,115,75,0.16) 0%, transparent 74%)',
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`cat-dots-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="1.15" fill="#8C734B" fillOpacity="0.2" />
          </pattern>
          <pattern id={`cat-cross-${uid}`} width="112" height="112" patternUnits="userSpaceOnUse">
            <path d="M52 56 h8 M56 52 v8" stroke="#8C734B" strokeOpacity="0.18" strokeWidth="1" />
          </pattern>
          <linearGradient id={`cat-curve-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8C734B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#BFA882" stopOpacity="0.08" />
          </linearGradient>
          <radialGradient id={`cat-mask-grad-${uid}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="white" stopOpacity="0.22" />
            <stop offset="72%" stopColor="white" stopOpacity="0.72" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </radialGradient>
          <mask id={`cat-mask-${uid}`}>
            <rect width="1440" height="900" fill={`url(#cat-mask-grad-${uid})`} />
          </mask>
        </defs>

        <rect width="1440" height="900" fill={`url(#cat-dots-${uid})`} mask={`url(#cat-mask-${uid})`} />
        <rect width="1440" height="900" fill={`url(#cat-cross-${uid})`} mask={`url(#cat-mask-${uid})`} />

        {/* Framing luxury spline ribbons top & bottom */}
        <path d="M-40 105 C 340 15, 720 175, 1480 60" stroke={`url(#cat-curve-${uid})`} strokeWidth="1.4" />
        <path d="M-40 135 C 350 45, 730 205, 1480 90" stroke="#BFA882" strokeOpacity="0.2" strokeWidth="0.9" />
        <path d="M-40 825 C 380 730, 820 885, 1480 780" stroke={`url(#cat-curve-${uid})`} strokeWidth="1.4" />

        {/* Orbital rosette & faceted diamond */}
        <g className="animate-bg-spin" style={{ transformOrigin: '92px 164px' }}>
          <circle cx="92" cy="164" r="72" stroke="#8C734B" strokeOpacity="0.2" strokeWidth="1.1" />
          <circle cx="92" cy="164" r="48" stroke="#BFA882" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="4 6" />
        </g>
        <g className="animate-bg-float" style={{ transformOrigin: '1346px 786px' }}>
          <polygon
            points="1346,728 1404,786 1346,844 1288,786"
            stroke="#8C734B"
            strokeOpacity="0.24"
            strokeWidth="1.2"
            fill="#EAE5DC"
            fillOpacity="0.45"
          />
          <polygon points="1346,748 1384,786 1346,824 1308,786" stroke="#BFA882" strokeOpacity="0.26" strokeWidth="0.9" />
        </g>
      </svg>
    </>
  );
}

/* 6. Showroom Constellation: Polygonal starlight lattice, connected sacred-geometry nodes & bronze contour silk */
function ShowroomConstellation({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-24 start-[14%] h-[460px] w-[460px] rounded-full blur-3xl animate-bg-float"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.2) 0%, rgba(140,115,75,0.08) 54%, transparent 76%)',
        }}
      />
      <div
        className="absolute -bottom-24 end-[14%] h-[360px] w-[360px] rounded-full blur-3xl animate-bg-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(229,211,179,0.12) 0%, transparent 74%)',
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: 'translate3d(calc(var(--bg-px) * 0.35), calc(var(--bg-py) * 0.35), 0)' }}
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`tri-mesh-${uid}`} width="120" height="104" patternUnits="userSpaceOnUse">
            <path d="M0 0 L60 104 L120 0 M0 52 L120 52" stroke="#BFA882" strokeOpacity="0.08" strokeWidth="0.85" />
            <circle cx="60" cy="52" r="1.1" fill="#E5D3B3" fillOpacity="0.16" />
          </pattern>
        </defs>

        <rect width="1440" height="720" fill={`url(#tri-mesh-${uid})`} />

        {/* Sweeping horizon silk waves */}
        <g className="animate-bg-sway">
          <path
            d="M-60 535 C 280 370, 620 625, 1020 435 C 1220 340, 1350 420, 1500 315"
            stroke="#BFA882"
            strokeOpacity="0.26"
            strokeWidth="1.4"
          />
          <path
            d="M-60 568 C 280 403, 620 658, 1020 468 C 1220 373, 1350 453, 1500 348"
            stroke="#E5D3B3"
            strokeOpacity="0.14"
            strokeWidth="0.9"
            strokeDasharray="6 8"
          />
        </g>

        {/* Constellation node graph */}
        <g stroke="#BFA882" strokeOpacity="0.26" strokeWidth="1">
          <line x1="115" y1="145" x2="265" y2="92" />
          <line x1="265" y1="92" x2="345" y2="215" />
          <line x1="115" y1="145" x2="345" y2="215" />
          <line x1="265" y1="92" x2="420" y2="128" />
          <circle cx="115" cy="145" r="3.5" fill="#E5D3B3" fillOpacity="0.55" />
          <circle cx="265" cy="92" r="4.5" fill="#BFA882" fillOpacity="0.6" />
          <circle cx="345" cy="215" r="3.5" fill="#BFA882" fillOpacity="0.5" />
          <circle cx="420" cy="128" r="2.8" fill="#E5D3B3" fillOpacity="0.45" />
        </g>

        {/* Nested rotated architectural diamonds */}
        <g className="animate-bg-drift" style={{ transformOrigin: '1310px 148px' }}>
          <rect
            x="1245"
            y="83"
            width="130"
            height="130"
            transform="rotate(45 1310 148)"
            stroke="#BFA882"
            strokeOpacity="0.24"
            strokeWidth="1.1"
          />
          <rect
            x="1268"
            y="106"
            width="84"
            height="84"
            transform="rotate(45 1310 148)"
            stroke="#E5D3B3"
            strokeOpacity="0.18"
            strokeWidth="0.9"
          />
          <rect
            x="1288"
            y="126"
            width="44"
            height="44"
            stroke="#BFA882"
            strokeOpacity="0.26"
            strokeWidth="0.9"
          />
        </g>
      </svg>
    </>
  );
}

/* 7. Brands Chevron: Precision guilloche chevron filigree, stepped golden bands & orbital emblems */
function BrandsChevron({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-24 start-[18%] h-[360px] w-[360px] rounded-full blur-3xl animate-bg-float"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.28) 0%, rgba(234,229,220,0.18) 54%, transparent 74%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`chev-${uid}`} width="80" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 32 L40 8 L80 32" stroke="#8C734B" strokeOpacity="0.12" strokeWidth="1" fill="none" />
            <path d="M0 38 L40 14 L80 38" stroke="#BFA882" strokeOpacity="0.09" strokeWidth="0.8" fill="none" />
          </pattern>
        </defs>

        <rect width="1440" height="680" fill={`url(#chev-${uid})`} />

        <path d="M-60 92 C 420 198, 980 22, 1500 132" stroke="#8C734B" strokeOpacity="0.24" strokeWidth="1.4" />
        <path d="M-60 120 C 420 226, 980 50, 1500 160" stroke="#BFA882" strokeOpacity="0.28" strokeWidth="0.9" />
        <g className="animate-bg-spin" style={{ transformOrigin: '1340px 560px' }}>
          <circle cx="1340" cy="560" r="118" stroke="#8C734B" strokeOpacity="0.18" strokeWidth="1.1" />
          <circle cx="1340" cy="560" r="80" stroke="#BFA882" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 8" />
        </g>
        <polygon points="84,556 116,588 84,620 52,588" stroke="#8C734B" strokeOpacity="0.26" strokeWidth="1.2" />
        <polygon points="84,570 102,588 84,606 66,588" fill="#BFA882" fillOpacity="0.14" />
      </svg>
    </>
  );
}

/* 8. Contact Contours: Topographic contour loops anchored around Amman showroom crosshair + satin arcs */
function ContactContours({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -bottom-24 start-[6%] h-[440px] w-[440px] rounded-full blur-3xl animate-bg-float"
        style={{
          background:
            'radial-gradient(circle, rgba(247,245,240,0.85) 0%, rgba(191,168,130,0.26) 60%, transparent 78%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`cc-grid-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="16" cy="16" r="1.1" fill="#8C734B" fillOpacity="0.22" />
          </pattern>
        </defs>

        <rect x="940" y="34" width="440" height="224" fill={`url(#cc-grid-${uid})`} />

        {/* Radiating topographic cartography rings */}
        <g stroke="#8C734B">
          <circle cx="220" cy="555" r="115" strokeOpacity="0.22" strokeWidth="1.2" />
          <circle cx="220" cy="555" r="195" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="5 7" />
          <circle cx="220" cy="555" r="285" strokeOpacity="0.18" strokeWidth="1" />
          <circle cx="220" cy="555" r="385" strokeOpacity="0.12" strokeWidth="0.9" />
        </g>

        {/* Compass crosshair pin */}
        <path d="M220 528 v54 M193 555 h54" stroke="#8C734B" strokeOpacity="0.36" strokeWidth="1.3" />
        <circle cx="220" cy="555" r="6" fill="#8C734B" fillOpacity="0.28" />

        {/* Sculpted ivory & bronze flow ribbons */}
        <g className="animate-bg-sway">
          <path d="M350 -20 C 660 220, 1020 140, 1480 420" stroke="#F7F5F0" strokeOpacity="0.82" strokeWidth="2" />
          <path d="M400 -20 C 710 220, 1070 140, 1500 400" stroke="#8C734B" strokeOpacity="0.22" strokeWidth="1.1" />
          <path d="M450 -20 C 760 220, 1120 140, 1520 380" stroke="#BFA882" strokeOpacity="0.28" strokeWidth="0.9" strokeDasharray="4 8" />
        </g>
      </svg>
    </>
  );
}

/* Subpage Dark Header Variants */
function HeaderPrism({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-24 end-[12%] h-[380px] w-[380px] rounded-full blur-3xl animate-bg-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(229,211,179,0.22) 0%, rgba(140,115,75,0.08) 55%, transparent 75%)',
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <pattern id={`hp-${uid}`} width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0 H0 V48" stroke="#BFA882" strokeOpacity="0.09" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="1440" height="360" fill={`url(#hp-${uid})`} />
        <polygon points="1165,-30 1385,180 1110,315" stroke="#E5D3B3" strokeOpacity="0.26" strokeWidth="1.2" fill="#BFA882" fillOpacity="0.055" />
        <polygon points="1235,50 1425,160 1285,345" stroke="#BFA882" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M-40 290 C 320 200, 740 340, 1480 160" stroke="#BFA882" strokeOpacity="0.26" strokeWidth="1.3" />
        <path d="M-40 315 C 330 225, 750 365, 1480 185" stroke="#E5D3B3" strokeOpacity="0.14" strokeWidth="0.8" />
      </svg>
    </>
  );
}

function HeaderArcs({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -bottom-24 start-[15%] h-[380px] w-[380px] rounded-full blur-3xl animate-bg-float"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.2) 0%, transparent 74%)',
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <pattern id={`ha-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="1.1" fill="#BFA882" fillOpacity="0.2" />
          </pattern>
        </defs>
        <rect x="920" y="0" width="520" height="360" fill={`url(#ha-${uid})`} />
        <g className="animate-bg-spin" style={{ transformOrigin: '1220px 180px' }}>
          <circle cx="1220" cy="180" r="224" stroke="#BFA882" strokeOpacity="0.22" strokeWidth="1.1" />
          <circle cx="1220" cy="180" r="154" stroke="#E5D3B3" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="5 8" />
        </g>
        <path d="M-40 90 C 360 220, 760 60, 1480 240" stroke="#BFA882" strokeOpacity="0.24" strokeWidth="1.3" />
      </svg>
    </>
  );
}

function HeaderMesh({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-20 start-[20%] h-[360px] w-[360px] rounded-full blur-3xl animate-bg-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.2) 0%, transparent 72%)',
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <pattern id={`hm-${uid}`} width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M36 0 L72 36 L36 72 L0 36 Z" stroke="#BFA882" strokeOpacity="0.1" strokeWidth="0.9" />
          </pattern>
        </defs>
        <rect width="1440" height="360" fill={`url(#hm-${uid})`} />
        <path d="M-60 260 Q 420 120, 960 260 T 1500 180" stroke="#BFA882" strokeOpacity="0.26" strokeWidth="1.4" />
        <rect x="1180" y="96" width="84" height="84" transform="rotate(45 1222 138)" stroke="#E5D3B3" strokeOpacity="0.24" strokeWidth="1" />
        <rect x="1180" y="96" width="84" height="84" stroke="#BFA882" strokeOpacity="0.16" strokeWidth="0.9" />
      </svg>
    </>
  );
}

function HeaderContours({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -bottom-24 end-[16%] h-[380px] w-[380px] rounded-full blur-3xl animate-bg-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.2) 0%, transparent 72%)',
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <pattern id={`hc-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="16" cy="16" r="1.1" fill="#BFA882" fillOpacity="0.18" />
          </pattern>
        </defs>
        <rect width="1440" height="360" fill={`url(#hc-${uid})`} opacity="0.65" />
        <circle cx="1280" cy="260" r="112" stroke="#BFA882" strokeOpacity="0.24" strokeWidth="1.1" />
        <circle cx="1280" cy="260" r="188" stroke="#BFA882" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="1280" cy="260" r="268" stroke="#E5D3B3" strokeOpacity="0.12" strokeWidth="0.9" />
        <path d="M-40 120 C 320 260, 740 80, 1480 210" stroke="#BFA882" strokeOpacity="0.24" strokeWidth="1.3" />
      </svg>
    </>
  );
}
