import { useState } from 'react';
import { EntityCategory, MemberDossier, ThemeId } from '../types/shyt';
import { getMemberAvatar } from '../utils/themeAdapter';

interface MemberPortraitProps {
  member: MemberDossier;
  category: EntityCategory;
  theme: ThemeId;
  className?: string;
  imgClassName?: string;
}

const THEME_FILTER_CLASSES: Record<ThemeId, string> = {
  tcg: 'contrast-110 saturate-125 brightness-105',
  matchday: 'contrast-125 saturate-115 brightness-105',
  kabinet: 'grayscale contrast-125 sepia-[0.18]',
  'business-press': 'grayscale contrast-135 brightness-95',
  dossier: 'grayscale contrast-150 brightness-95 sepia-[0.12]',
  ensemble: 'grayscale contrast-140 brightness-90',
  blueprint: 'grayscale contrast-125 brightness-110 hue-rotate-180',
  'mission-control': 'contrast-120 saturate-90 brightness-105',
};

export function MemberPortrait({
  member,
  category,
  theme,
  className = '',
  imgClassName = '',
}: MemberPortraitProps) {
  const [hasError, setHasError] = useState(false);
  const avatarSrc = getMemberAvatar(member, category);
  const filterClass = THEME_FILTER_CLASSES[theme] ?? '';

  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const needsGrainOverlay = theme === 'dossier' || theme === 'ensemble';
  const needsFoilSheen = theme === 'tcg';
  const needsBlueprintTint = theme === 'blueprint';

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      {!hasError ? (
        <img
          src={avatarSrc}
          alt={member.name}
          loading="lazy"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${filterClass} ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-[#181C24] text-white font-oswald text-lg font-bold tracking-wider">
          {initials}
        </div>
      )}

      {needsFoilSheen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 mix-blend-color-dodge"
          style={{
            background:
              'linear-gradient(135deg, rgba(251,191,36,0.45) 0%, transparent 45%, rgba(56,189,248,0.4) 100%)',
          }}
        />
      )}

      {needsGrainOverlay && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
          style={{
            backgroundImage:
              'radial-gradient(rgba(0,0,0,0.45) 1px, transparent 0), radial-gradient(rgba(255,255,255,0.2) 1px, transparent 0)',
            backgroundSize: '4px 4px',
            backgroundPosition: '0 0, 2px 2px',
          }}
        />
      )}

      {needsBlueprintTint && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0047AB]/25 mix-blend-screen"
        />
      )}
    </div>
  );
}
