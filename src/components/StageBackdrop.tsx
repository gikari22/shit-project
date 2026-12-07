import React from 'react';

export type BackdropVariant =
  | 'tcg'
  | 'matchday'
  | 'ensemble'
  | 'kabinet'
  | 'dossier'
  | 'blueprint'
  | 'mission-control'
  | 'business-press';

interface StageBackdropProps {
  variant: BackdropVariant;
  watermark: string;
  archiveCode?: string;
}

const VARIANT_CONFIG: Record<
  BackdropVariant,
  {
    patternStyle: React.CSSProperties;
    patternOpacity: string;
    spotlightStyle: React.CSSProperties;
    watermarkColor: string;
    tickColor: string;
  }
> = {
  tcg: {
    patternStyle: {
      backgroundImage:
        'radial-gradient(rgba(251,191,36,0.22) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px)',
      backgroundSize: '20px 20px, 40px 40px',
    },
    patternOpacity: 'opacity-60',
    spotlightStyle: {
      background:
        'radial-gradient(circle at 50% 28%, rgba(251,191,36,0.12) 0%, transparent 55%), radial-gradient(circle at 50% 50%, transparent 50%, rgba(0,0,0,0.55) 100%)',
    },
    watermarkColor: 'text-amber-300/[0.04]',
    tickColor: 'text-amber-200/25 border-amber-300/20',
  },
  matchday: {
    patternStyle: {
      backgroundImage:
        'repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 48px), radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
      backgroundSize: '48px 48px, 16px 16px',
    },
    patternOpacity: 'opacity-70',
    spotlightStyle: {
      background:
        'radial-gradient(circle at 50% 20%, rgba(16,185,129,0.14) 0%, transparent 58%), radial-gradient(circle at 50% 50%, transparent 48%, rgba(0,0,0,0.6) 100%)',
    },
    watermarkColor: 'text-emerald-300/[0.045]',
    tickColor: 'text-emerald-200/25 border-emerald-300/20',
  },
  ensemble: {
    patternStyle: {
      backgroundImage:
        'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
      backgroundSize: '14px 14px',
    },
    patternOpacity: 'opacity-35',
    spotlightStyle: {
      background:
        'radial-gradient(circle at 50% 15%, rgba(245,158,11,0.14) 0%, transparent 55%), radial-gradient(circle at 50% 50%, transparent 45%, rgba(0,0,0,0.68) 100%)',
    },
    watermarkColor: 'text-amber-200/[0.04]',
    tickColor: 'text-amber-200/25 border-amber-200/20',
  },
  kabinet: {
    patternStyle: {
      backgroundImage:
        'radial-gradient(rgba(17,17,17,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.03) 1px, transparent 1px)',
      backgroundSize: '18px 18px, 100% 32px',
    },
    patternOpacity: 'opacity-50',
    spotlightStyle: {
      background:
        'radial-gradient(circle at 50% 25%, rgba(255,255,255,0.35) 0%, transparent 60%), radial-gradient(circle at 50% 50%, transparent 55%, rgba(17,17,17,0.08) 100%)',
    },
    watermarkColor: 'text-[#111111]/[0.04]',
    tickColor: 'text-[#111111]/30 border-[#111111]/15',
  },
  dossier: {
    patternStyle: {
      backgroundImage:
        'radial-gradient(rgba(17,17,17,0.18) 1px, transparent 1px)',
      backgroundSize: '12px 12px',
    },
    patternOpacity: 'opacity-35',
    spotlightStyle: {
      background:
        'radial-gradient(circle at 35% 25%, rgba(255,255,255,0.28) 0%, transparent 55%), radial-gradient(circle at 50% 50%, transparent 52%, rgba(17,17,17,0.12) 100%)',
    },
    watermarkColor: 'text-[#111111]/[0.045]',
    tickColor: 'text-[#111111]/30 border-[#111111]/15',
  },
  blueprint: {
    patternStyle: {
      backgroundImage:
        'linear-gradient(to right, rgba(56,189,248,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.09) 1px, transparent 1px)',
      backgroundSize: '28px 28px',
    },
    patternOpacity: 'opacity-80',
    spotlightStyle: {
      background:
        'radial-gradient(circle at 50% 30%, rgba(56,189,248,0.12) 0%, transparent 60%), radial-gradient(circle at 50% 50%, transparent 50%, rgba(2,6,23,0.55) 100%)',
    },
    watermarkColor: 'text-sky-300/[0.045]',
    tickColor: 'text-sky-300/30 border-sky-300/20',
  },
  'mission-control': {
    patternStyle: {
      backgroundImage:
        'repeating-linear-gradient(0deg, rgba(16,185,129,0.04) 0px, rgba(16,185,129,0.04) 1px, transparent 1px, transparent 3px), radial-gradient(rgba(16,185,129,0.15) 1px, transparent 1px)',
      backgroundSize: '100% 3px, 24px 24px',
    },
    patternOpacity: 'opacity-70',
    spotlightStyle: {
      background:
        'radial-gradient(circle at 50% 25%, rgba(16,185,129,0.1) 0%, transparent 58%), radial-gradient(circle at 50% 50%, transparent 48%, rgba(0,0,0,0.65) 100%)',
    },
    watermarkColor: 'text-emerald-400/[0.04]',
    tickColor: 'text-emerald-400/25 border-emerald-400/20',
  },
  'business-press': {
    patternStyle: {
      backgroundImage:
        'radial-gradient(rgba(17,17,17,0.12) 1px, transparent 1px)',
      backgroundSize: '16px 16px',
    },
    patternOpacity: 'opacity-40',
    spotlightStyle: {
      background:
        'radial-gradient(circle at 50% 20%, rgba(255,255,255,0.45) 0%, transparent 60%), radial-gradient(circle at 50% 50%, transparent 58%, rgba(17,17,17,0.07) 100%)',
    },
    watermarkColor: 'text-[#111111]/[0.04]',
    tickColor: 'text-[#111111]/30 border-[#111111]/15',
  },
};

export function StageBackdrop({ variant, watermark, archiveCode }: StageBackdropProps) {
  const cfg = VARIANT_CONFIG[variant];

  return (
    <>
      {/* Layer A: Surface Pattern Texture */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${cfg.patternOpacity}`}
        style={cfg.patternStyle}
      />
      {/* Layer B: Radial Spotlight & Soft Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={cfg.spotlightStyle}
      />
      {/* Layer C: Faint Typography Watermark & Edge Ruler */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span
          className={`font-mono text-[5.5rem] sm:text-[9.5rem] font-black uppercase tracking-tighter whitespace-nowrap -rotate-6 ${cfg.watermarkColor}`}
        >
          {watermark}
        </span>
      </div>
      {archiveCode && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-2 left-3 z-[1] font-mono text-[9px] tracking-[0.2em] uppercase border-l-2 pl-2 ${cfg.tickColor}`}
        >
          {archiveCode}
        </div>
      )}
    </>
  );
}
