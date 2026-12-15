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
      nextX = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      nextY = ((e.clientY - rect.top) / rect.height - 0.5) * 10;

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
      {variant === 'hero-filigree' && <HeroLines uid={uid} />}
      {variant === 'collections-tessellation' && <CollectionsLines uid={uid} />}
      {variant === 'atelier-arcs' && <AtelierLines uid={uid} />}
      {variant === 'modern-flow' && <ModernLines uid={uid} />}
      {variant === 'catalog-blueprint' && <CatalogLines uid={uid} />}
      {variant === 'showroom-constellation' && <ShowroomLines uid={uid} />}
      {variant === 'brands-chevron' && <BrandsLines uid={uid} />}
      {variant === 'contact-contours' && <ContactLines uid={uid} />}
      {variant === 'header-prism' && <HeaderPrismLines uid={uid} />}
      {variant === 'header-arcs' && <HeaderArcLines uid={uid} />}
      {variant === 'header-mesh' && <HeaderMeshLines uid={uid} />}
      {variant === 'header-contours' && <HeaderContourLines uid={uid} />}
    </div>
  );
}

/* 1. Hero: serene sweeping champagne horizon curve & single minimal arc */
function HeroLines({ uid }: { uid: string }) {
  return (
    <svg
      className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out"
      style={{ transform: 'translate3d(calc(var(--bg-px) * 0.4), calc(var(--bg-py) * 0.4), 0)' }}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <linearGradient id={`hf-${uid}`} x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E5D3B3" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#BFA882" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#8C734B" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <g className="animate-bg-sway">
        <path
          d="M-60 270 C 320 120, 740 390, 1500 130"
          stroke={`url(#hf-${uid})`}
          strokeWidth="1.1"
        />
        <path
          d="M-60 315 C 340 165, 760 435, 1500 175"
          stroke="#BFA882"
          strokeOpacity="0.11"
          strokeWidth="0.8"
        />
      </g>
      <circle cx="1270" cy="220" r="220" stroke="#E5D3B3" strokeOpacity="0.1" strokeWidth="0.9" />
    </svg>
  );
}

/* 2. Collections (Ivory): two fluid architectural splines & soft corner arc */
function CollectionsLines({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-32 start-[-8%] h-[420px] w-[420px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.16) 0%, rgba(234,229,220,0.12) 55%, transparent 76%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: 'translate3d(calc(var(--bg-px) * 0.4), calc(var(--bg-py) * 0.4), 0)' }}
        viewBox="0 0 1440 960"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={`col-${uid}`} x1="0" y1="0" x2="1440" y2="960" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8C734B" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#BFA882" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#8C734B" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <g className="animate-bg-sway">
          <path
            d="M-80 145 C 280 35, 680 255, 1520 110"
            stroke={`url(#col-${uid})`}
            strokeWidth="1.2"
          />
          <path
            d="M-80 835 C 360 725, 860 915, 1520 760"
            stroke="#BFA882"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        </g>
        <circle cx="1260" cy="180" r="148" stroke="#8C734B" strokeOpacity="0.11" strokeWidth="0.9" />
      </svg>
    </>
  );
}

/* 3. Atelier (Dark Obsidian): single sculpted dual arc & crisp diagonal hairline */
function AtelierLines({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute top-1/2 -translate-y-1/2 start-[4%] h-[440px] w-[440px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.12) 0%, transparent 72%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={`at-${uid}`} x1="0" y1="0" x2="1440" y2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E5D3B3" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#BFA882" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#8C734B" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <g className="animate-bg-sway">
          <path
            d="M-60 630 C 310 495, 720 695, 1500 265"
            stroke={`url(#at-${uid})`}
            strokeWidth="1.2"
          />
        </g>
        <circle cx="1250" cy="380" r="275" stroke="#BFA882" strokeOpacity="0.11" strokeWidth="0.9" />
        <line x1="90" y1="760" x2="540" y2="0" stroke="#BFA882" strokeOpacity="0.07" strokeWidth="0.8" />
      </svg>
    </>
  );
}

/* 4. Modern Flow (Warm Sand #EAE5DC): paired ribbon curves & quiet architectural frame line */
function ModernLines({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-24 end-[8%] h-[380px] w-[380px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(247,245,240,0.65) 0%, rgba(191,168,130,0.14) 58%, transparent 78%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: 'translate3d(calc(var(--bg-px) * 0.45), calc(var(--bg-py) * 0.45), 0)' }}
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={`mf-${uid}`} x1="0" y1="0" x2="1440" y2="720" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7F5F0" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#BFA882" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8C734B" stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <g className="animate-bg-sway">
          <path d="M-80 120 Q 360 250, 740 128 T 1520 148" stroke={`url(#mf-${uid})`} strokeWidth="1.4" />
          <path d="M-60 590 C 360 480, 860 660, 1500 535" stroke="#8C734B" strokeOpacity="0.16" strokeWidth="1" />
        </g>
        <path
          d="M1180 720 V 500 A 100 100 0 0 1 1380 500 V 720"
          stroke="#8C734B"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      </svg>
    </>
  );
}

/* 5. Catalog (Ivory #F7F5F0): ultra-quiet framing splines leaving center completely clear for products */
function CatalogLines({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-28 end-[10%] h-[360px] w-[360px] rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.14) 0%, transparent 74%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={`cat-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8C734B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#BFA882" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <path d="M-40 92 C 360 18, 780 156, 1480 54" stroke={`url(#cat-${uid})`} strokeWidth="1.1" />
        <path d="M-40 832 C 420 755, 880 875, 1480 785" stroke={`url(#cat-${uid})`} strokeWidth="1.1" />
        <circle cx="96" cy="148" r="56" stroke="#BFA882" strokeOpacity="0.15" strokeWidth="0.9" />
      </svg>
    </>
  );
}

/* 6. Showroom (Dark Obsidian): serene curved ribbon & clean geometric line accent */
function ShowroomLines({ uid }: { uid: string }) {
  return (
    <>
      <div
        className="absolute -top-24 start-[16%] h-[400px] w-[400px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.12) 0%, transparent 75%)',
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
          <linearGradient id={`sh-${uid}`} x1="0" y1="0" x2="1440" y2="720" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E5D3B3" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#8C734B" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <g className="animate-bg-sway">
          <path
            d="M-60 540 C 310 390, 690 610, 1500 320"
            stroke={`url(#sh-${uid})`}
            strokeWidth="1.15"
          />
        </g>
        <rect
          x="1256"
          y="98"
          width="112"
          height="112"
          transform="rotate(45 1312 154)"
          stroke="#BFA882"
          strokeOpacity="0.14"
          strokeWidth="0.9"
        />
      </svg>
    </>
  );
}

/* 7. Brands (Ivory #F7F5F0): single graceful curve & minimal orbital accent */
function BrandsLines({ uid }: { uid: string }) {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 680"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <linearGradient id={`br-${uid}`} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8C734B" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#BFA882" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#8C734B" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path d="M-60 98 C 440 190, 960 30, 1500 138" stroke={`url(#br-${uid})`} strokeWidth="1.15" />
      <circle cx="1335" cy="548" r="96" stroke="#8C734B" strokeOpacity="0.12" strokeWidth="0.9" />
    </svg>
  );
}

/* 8. Contact (Warm Sand / Ivory): serene contour arcs & sweeping ivory line */
function ContactLines({ uid }: { uid: string }) {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 680"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <linearGradient id={`cc-${uid}`} x1="0" y1="0" x2="1440" y2="680" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7F5F0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#8C734B" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <circle cx="220" cy="555" r="145" stroke="#8C734B" strokeOpacity="0.14" strokeWidth="1" />
      <circle cx="220" cy="555" r="245" stroke="#8C734B" strokeOpacity="0.09" strokeWidth="0.9" />
      <g className="animate-bg-sway">
        <path d="M380 -20 C 700 215, 1040 145, 1500 410" stroke={`url(#cc-${uid})`} strokeWidth="1.35" />
      </g>
    </svg>
  );
}

/* Subpage Dark Header Variants — refined to minimal geometric + curved architectural lines */
function HeaderPrismLines({ uid }: { uid: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id={`hp-${uid}`} x1="0" y1="0" x2="1440" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E5D3B3" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#8C734B" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <path d="M-40 285 C 340 195, 760 330, 1480 155" stroke={`url(#hp-${uid})`} strokeWidth="1.15" />
      <line x1="1140" y1="0" x2="1360" y2="360" stroke="#BFA882" strokeOpacity="0.14" strokeWidth="0.9" />
    </svg>
  );
}

function HeaderArcLines({ uid }: { uid: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id={`ha-${uid}`} x1="0" y1="0" x2="1440" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BFA882" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#E5D3B3" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <path d="M-40 96 C 380 215, 780 65, 1480 235" stroke={`url(#ha-${uid})`} strokeWidth="1.15" />
      <circle cx="1230" cy="180" r="185" stroke="#BFA882" strokeOpacity="0.13" strokeWidth="0.95" />
    </svg>
  );
}

function HeaderMeshLines({ uid }: { uid: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id={`hm-${uid}`} x1="0" y1="0" x2="1440" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BFA882" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#8C734B" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <path d="M-60 255 Q 420 125, 960 250 T 1500 175" stroke={`url(#hm-${uid})`} strokeWidth="1.15" />
      <rect
        x="1190"
        y="106"
        width="76"
        height="76"
        transform="rotate(45 1228 144)"
        stroke="#E5D3B3"
        strokeOpacity="0.14"
        strokeWidth="0.9"
      />
    </svg>
  );
}

function HeaderContourLines({ uid }: { uid: string }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id={`hc-${uid}`} x1="0" y1="0" x2="1440" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BFA882" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#E5D3B3" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <path d="M-40 120 C 340 245, 760 85, 1480 205" stroke={`url(#hc-${uid})`} strokeWidth="1.15" />
      <circle cx="1280" cy="255" r="145" stroke="#BFA882" strokeOpacity="0.13" strokeWidth="0.95" />
    </svg>
  );
}
