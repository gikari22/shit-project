import React, { useState, useEffect, useRef } from 'react';
import { StageBackdrop } from '../components/StageBackdrop';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Flame,
  Zap,
  Sparkles,
  Mountain,
  RotateCcw,
  Scissors,
  Layers,
  Award,
  Coins,
  BookOpen,
  ChevronRight,
} from 'lucide-react';
import { EntityCategory, EntityProfile, MemberDossier } from '../types/shyt';
import { MemberPortrait } from '../components/MemberPortrait';

interface TcgThemeProps {
  entity: EntityProfile;
}

const ELEMENT_CONFIG = {
  EMBER: {
    icon: Flame,
    color: 'text-orange-300',
    bg: 'bg-orange-500/20 border-orange-400/50',
    glow: 'from-orange-600/35 via-red-600/20 to-amber-500/30',
  },
  VOLT: {
    icon: Zap,
    color: 'text-amber-300',
    bg: 'bg-amber-400/20 border-amber-300/50',
    glow: 'from-amber-500/35 via-yellow-400/20 to-cyan-400/25',
  },
  AETHER: {
    icon: Sparkles,
    color: 'text-cyan-300',
    bg: 'bg-cyan-400/20 border-cyan-300/50',
    glow: 'from-cyan-500/35 via-indigo-500/20 to-fuchsia-400/30',
  },
  TERRA: {
    icon: Mountain,
    color: 'text-emerald-300',
    bg: 'bg-emerald-400/20 border-emerald-300/50',
    glow: 'from-emerald-500/35 via-teal-400/20 to-lime-400/20',
  },
} as const;

const RARITY_STYLES = {
  'ULTRA HOLO': {
    border: 'border-amber-300',
    ring: 'ring-1 ring-amber-200/60',
    badge: 'bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400 text-[#111111]',
    foilIntensity: 0.55,
  },
  'SUPER RARE': {
    border: 'border-cyan-300',
    ring: 'ring-1 ring-cyan-200/45',
    badge: 'bg-gradient-to-r from-cyan-300 to-sky-200 text-[#111111]',
    foilIntensity: 0.4,
  },
  RARE: {
    border: 'border-slate-300/75',
    ring: '',
    badge: 'bg-slate-200 text-[#111111]',
    foilIntensity: 0.25,
  },
  COMMON: {
    border: 'border-slate-500',
    ring: '',
    badge: 'bg-slate-700 text-slate-200',
    foilIntensity: 0.12,
  },
} as const;

const ORGANIC_TILTS = [-0.85, 0.7, -0.55, 0.9];

interface TcgCardProps {
  member: MemberDossier;
  category: EntityCategory;
  index: number;
  total: number;
  entityName: string;
  foundedYear: string;
}

function TcgCard({ member, category, index, total, entityName, foundedYear }: TcgCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [12, -12]);
  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const tcg = member.tcg ?? {
    rarity: 'RARE',
    element: 'VOLT',
    skillName: member.specialty,
    skillDesc: member.bio,
    power: 880,
  };

  const elem = ELEMENT_CONFIG[tcg.element];
  const ElemIcon = elem.icon;
  const rarityStyle = RARITY_STYLES[tcg.rarity];
  const serial = `${String(index + 1).padStart(3, '0')}/${String(total).padStart(3, '0')}`;
  const baseTilt = ORGANIC_TILTS[index % ORGANIC_TILTS.length];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.9, rotateZ: baseTilt * 4 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateZ: baseTilt }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 20,
        delay: index * 0.09,
      }}
      className="perspective-1000"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -6, scale: 1.03, rotateZ: 0 }}
        className={`relative rounded-[5px] border-2 ${rarityStyle.border} ${rarityStyle.ring} bg-gradient-to-b from-[#1E2433] via-[#151A25] to-[#0B0E15] p-2.5 text-white shadow-[0_14px_28px_rgba(0,0,0,0.65)] overflow-hidden select-none cursor-pointer transition-shadow`}
      >
        {/* Mouse-tracking holographic rainbow sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
          style={{
            opacity: isHovered
              ? rarityStyle.foilIntensity
              : tcg.rarity === 'ULTRA HOLO'
                ? 0.2
                : 0.06,
            background:
              'linear-gradient(125deg, rgba(255,0,128,0.38) 0%, rgba(255,204,0,0.38) 25%, rgba(0,255,213,0.38) 50%, rgba(98,0,255,0.38) 75%, rgba(255,0,128,0.38) 100%)',
            backgroundSize: '200% 200%',
            backgroundPositionX: glareX,
            backgroundPositionY: glareY,
            mixBlendMode: 'color-dodge',
          }}
        />

        {/* Dynamic specular spotlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
          style={{
            opacity: isHovered ? 0.45 : 0,
            background:
              'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 60%)',
            backgroundPositionX: glareX,
            backgroundPositionY: glareY,
            mixBlendMode: 'overlay',
          }}
        />

        {/* Inner Foil Frame */}
        <div className="relative z-10 border border-white/15 p-2 bg-black/20">
          {/* Card Top Metadata */}
          <div className="flex items-center justify-between gap-1.5 mb-2">
            <span
              className={`px-1.5 py-0.5 rounded-[2px] text-[9px] font-mono font-bold tracking-wider ${rarityStyle.badge}`}
            >
              {tcg.rarity}
            </span>
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] border text-[9px] font-mono font-bold ${elem.bg} ${elem.color}`}
              >
                <ElemIcon className="w-2.5 h-2.5" />
                {tcg.element}
              </span>
              <span className="font-oswald text-xs font-bold tracking-wide text-amber-300">
                PWR {tcg.power}
              </span>
            </div>
          </div>

          {/* Foil Portrait Window */}
          <div
            className={`relative rounded-[3px] border border-amber-200/30 bg-gradient-to-br ${elem.glow} p-2 mb-2.5 overflow-hidden`}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 1px, transparent 1px, transparent 8px)',
              }}
            />
            <div className="relative flex items-center gap-2.5">
              <MemberPortrait
                member={member}
                category={category}
                theme="tcg"
                className="w-16 h-16 shrink-0 rounded-[3px] border-2 border-amber-300/70 bg-[#0D111A] shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
              />
              <div className="min-w-0 flex-1 text-right">
                <div className="font-mono text-[10px] text-white/80 uppercase tracking-widest">
                  {member.numberOrCode}
                </div>
                <div className="font-mono text-[10px] font-bold text-amber-200 mt-0.5 leading-tight">
                  {member.specialty}
                </div>
              </div>
            </div>
          </div>

          {/* Name & Role */}
          <div className="mb-2">
            <h4 className="font-oswald text-lg font-bold tracking-wide uppercase leading-tight text-white">
              {member.name}
            </h4>
            <p className="text-[11px] font-medium text-slate-300">{member.role}</p>
          </div>

          {/* Skill Box */}
          <div className="rounded-[2px] bg-black/50 border border-white/15 p-2 mb-2">
            <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-amber-300 uppercase tracking-wider mb-0.5">
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>{tcg.skillName}</span>
            </div>
            <p className="text-[11px] leading-snug text-slate-300">{tcg.skillDesc}</p>
          </div>

          {/* Stat Chips */}
          <div className="grid grid-cols-3 gap-1 mb-2">
            {member.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[2px] bg-white/5 border border-white/15 px-1.5 py-1 text-center"
              >
                <div className="text-[8px] font-mono text-slate-400">{stat.label}</div>
                <div className="font-oswald text-xs font-bold text-white">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Flavor Quote + Serial Footer */}
          <div className="border-t border-white/15 pt-1.5">
            <p className="text-[10px] italic text-slate-300/90 mb-1.5">“{member.quote}”</p>
            <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
              <span>{serial} • 1ST ED</span>
              <span className="uppercase">
                {entityName} ’{foundedYear.slice(-2)}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface LoreCardEntry {
  tag: string;
  year: string;
  title: string;
  body: string;
  footnote: string;
}

export function TcgTheme({ entity }: TcgThemeProps) {
  const [isPackOpened, setIsPackOpened] = useState(false);
  const [isRipping, setIsRipping] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [loreIndex, setLoreIndex] = useState(0);
  const [coinSide, setCoinSide] = useState<'HEADS' | 'TAILS'>('HEADS');
  const [coinFlips, setCoinFlips] = useState(0);

  // Build interactive Lore Deck from originStory, manifesto, and milestones
  const loreCards: LoreCardEntry[] = [
    {
      tag: 'ORIGIN LORE',
      year: `EST. ${entity.foundedYear}`,
      title: `${entity.name} Genesis`,
      body: entity.originStory,
      footnote: `${entity.city.toUpperCase()} • CHAPTER 00`,
    },
    {
      tag: 'TEAM MANIFESTO',
      year: 'CREED',
      title: 'Core Oath',
      body: entity.manifesto,
      footnote: entity.tagline,
    },
    ...entity.milestones.map((ms, idx) => ({
      tag: `CHRONICLE 0${idx + 1}`,
      year: ms.year,
      title: ms.title,
      body: ms.description,
      footnote: ms.footnote,
    })),
  ];

  // Reset pack state when switching entities
  useEffect(() => {
    setIsPackOpened(false);
    setIsRipping(false);
    setShowFlash(false);
    setLoreIndex(0);
  }, [entity.id]);

  const fireUltraHoloConfetti = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#FBBF24', '#38BDF8', '#F472B6', '#34D399', '#FFFFFF'],
      });
    } catch {
      // Ignore in non-DOM environments
    }
  };

  const handleRipPack = () => {
    if (isRipping || isPackOpened) return;
    setIsRipping(true);
    setShowFlash(true);

    setTimeout(() => {
      fireUltraHoloConfetti();
    }, 220);

    setTimeout(() => {
      setShowFlash(false);
      setIsRipping(false);
      setIsPackOpened(true);
    }, 520);
  };

  const handleOpenAllInstant = () => {
    setIsRipping(false);
    setShowFlash(false);
    setIsPackOpened(true);
    fireUltraHoloConfetti();
  };

  const handleResealPack = () => {
    setIsPackOpened(false);
    setIsRipping(false);
    setShowFlash(false);
  };

  const handleNextLore = () => {
    setLoreIndex((prev) => (prev + 1) % loreCards.length);
  };

  const handleFlipCoin = () => {
    setCoinFlips((prev) => prev + 1);
    setCoinSide((prev) => (prev === 'HEADS' ? 'TAILS' : 'HEADS'));
  };

  const currentLore = loreCards[loreIndex] ?? loreCards[0];

  return (
    <div className="relative w-full min-h-[600px] bg-[#10151E] text-white p-3 sm:p-5 md:p-6 overflow-hidden">
      <StageBackdrop variant="tcg" watermark="SHYT // ARENA" archiveCode={`DECK // ${entity.members.length} CARDS`} />
      {/* Neoprene Playmat Weave Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 35%, rgba(251,191,36,0.14) 0%, transparent 60%), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 6px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 6px)',
        }}
      />

      {/* Stitched Playmat Outer Border */}
      <div className="relative z-10 border-2 border-dashed border-amber-300/35 bg-[#121824]/70 p-4 sm:p-6">
        {/* Flash Overlay on Pack Rip */}
        <AnimatePresence>
          {showFlash && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.85, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.48 }}
              className="pointer-events-none absolute inset-0 z-40 bg-gradient-to-tr from-amber-200 via-white to-cyan-200"
            />
          )}
        </AnimatePresence>

        {/* Playmat Header Bar + 3D Coin Flip Corner */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-white/15 pb-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded-[2px] bg-amber-400 text-[#111111] font-mono text-[10px] font-bold tracking-widest uppercase">
                TOURNAMENT PLAYMAT // BOOSTER SERIES
              </span>
              <span className="font-mono text-[11px] text-slate-300">
                {entity.city.toUpperCase()} • EST. {entity.foundedYear}
              </span>
            </div>
            <h3 className="font-oswald text-2xl sm:text-3xl font-bold tracking-wide uppercase text-white mt-1">
              {entity.name} — 1ST EDITION DECK
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {/* 3D Coin Flip Prop */}
            <button
              type="button"
              onClick={handleFlipCoin}
              title="Flip Tournament Coin"
              className="group flex items-center gap-2 px-2.5 py-1.5 rounded-sm border border-amber-300/40 bg-[#0A0E15] hover:border-amber-300 transition-colors cursor-pointer"
            >
              <motion.div
                animate={{ rotateY: coinFlips * 540 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="w-8 h-8 rounded-full border-2 border-amber-300 bg-gradient-to-br from-amber-200 via-amber-400 to-yellow-600 text-[#111111] flex items-center justify-center font-oswald text-[10px] font-bold shadow-[0_0_12px_rgba(251,191,36,0.35)]"
              >
                <Coins className="w-4 h-4" />
              </motion.div>
              <div className="text-left font-mono">
                <div className="text-[8px] text-slate-400 uppercase">COIN TOSS</div>
                <div className="text-[10px] font-bold text-amber-300">{coinSide}</div>
              </div>
            </button>

            {!isPackOpened ? (
              <button
                type="button"
                onClick={handleOpenAllInstant}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-white/25 bg-white/5 hover:bg-white/15 font-mono text-[11px] font-bold text-slate-100 transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-amber-300" />
                OPEN ALL
              </button>
            ) : (
              <button
                type="button"
                onClick={handleResealPack}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-amber-300/50 bg-amber-400/15 hover:bg-amber-400/25 font-mono text-[11px] font-bold text-amber-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                RESEAL PACK
              </button>
            )}
          </div>
        </div>

        {/* Main Asymmetric Playmat Stage */}
        <AnimatePresence mode="wait">
          {!isPackOpened ? (
            <motion.div
              key="sealed-pack"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center justify-center py-8 sm:py-12"
            >
              {/* Sealed Foil Booster Pack */}
              <motion.div
                animate={
                  isRipping
                    ? { y: [0, -8, 12], scale: [1, 1.05, 0.96] }
                    : { y: [0, -5, 0], rotate: [-0.6, 0.4, -0.6] }
                }
                transition={
                  isRipping
                    ? { duration: 0.4 }
                    : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative w-full max-w-[300px] rounded-[4px] border-2 border-amber-300 bg-gradient-to-b from-[#262F45] via-[#171E2E] to-[#0E131E] shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden"
              >
                {/* Top Crimped Foil Edge & Tear Strip */}
                <motion.div
                  onClick={handleRipPack}
                  drag="x"
                  dragConstraints={{ left: 0, right: 160 }}
                  dragElastic={0.15}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 65 || info.velocity.x > 250) {
                      handleRipPack();
                    }
                  }}
                  animate={
                    isRipping
                      ? { x: 220, y: -24, rotate: 16, opacity: 0 }
                      : { x: 0, y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.38, ease: 'easeOut' }}
                  className="relative z-20 cursor-pointer select-none border-b-2 border-dashed border-amber-300 bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-400 text-[#111111] px-4 py-3"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 2px, transparent 2px, transparent 6px)',
                  }}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold tracking-wider uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <Scissors className="w-3.5 h-3.5 animate-pulse" />
                      CLICK OR SLIDE TO RIP PACK
                    </span>
                    <span>→→→</span>
                  </div>
                </motion.div>

                {/* Booster Pack Front Artwork */}
                <div
                  onClick={handleRipPack}
                  className="relative px-6 py-8 text-center cursor-pointer group"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30 group-hover:opacity-55 transition-opacity"
                    style={{
                      background:
                        'linear-gradient(125deg, transparent 20%, rgba(255,255,255,0.22) 45%, rgba(251,191,36,0.28) 55%, transparent 80%)',
                    }}
                  />

                  <div className="relative z-10">
                    <div className="mx-auto w-16 h-16 rounded-full border-2 border-amber-300/80 bg-amber-400/15 flex items-center justify-center mb-4 shadow-[0_0_24px_rgba(251,191,36,0.3)]">
                      <Award className="w-8 h-8 text-amber-300" />
                    </div>

                    <p className="font-mono text-[10px] tracking-[0.22em] text-amber-300 uppercase mb-1">
                      {entity.categoryLabel}
                    </p>
                    <h4 className="font-oswald text-3xl font-bold uppercase tracking-wider text-white leading-none mb-2">
                      {entity.name}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed mb-5">
                      “{entity.tagline}”
                    </p>

                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-white/10 border border-white/20 font-mono text-[10px] text-amber-200">
                      <span>{entity.members.length} FOIL CARDS</span>
                      <span>•</span>
                      <span>1 ULTRA HOLO</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Crimped Foil Seal */}
                <div
                  className="h-4 border-t border-white/15 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 2px, transparent 2px, transparent 6px)',
                  }}
                />
              </motion.div>

              <p className="mt-5 font-mono text-xs text-slate-400 text-center max-w-md">
                Klik atau geser strip kuning di atas kemasan untuk menyobek booster pack dan membuka kartu kolektor di atas playmat.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="opened-cards"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start"
            >
              {/* LEFT / MAIN ZONE: ACTIVE ARENA (4 Collector Cards) */}
              <div className="xl:col-span-8 space-y-5">
                <div className="border-2 border-dashed border-white/20 bg-[#0B0F17]/75 p-4">
                  <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                      ZONE 01 // ACTIVE ARENA ({entity.members.length} UNITS DEPLOYED)
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      HOVER CARD FOR HOLO SHEEN
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {entity.members.map((member, idx) => (
                      <TcgCard
                        key={member.id}
                        member={member}
                        category={entity.category}
                        index={idx}
                        total={entity.members.length}
                        entityName={entity.name}
                        foundedYear={entity.foundedYear}
                      />
                    ))}
                  </div>
                </div>

                {/* TROPHY RACK: Metallic Foil Tournament Medals (NO truncate!) */}
                <div className="border-2 border-amber-300/35 bg-[#0B0F17]/80 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                      ZONE 02 // TROPHY RACK &amp; FOIL MEDALS
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {entity.achievements.length} VERIFIED HONORS
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {entity.achievements.map((ach, idx) => (
                      <div
                        key={ach.title}
                        style={{ transform: `rotate(${idx % 2 === 0 ? -0.7 : 0.7}deg)` }}
                        className="relative flex-1 min-w-[210px] border-2 border-amber-300/70 bg-gradient-to-br from-amber-400/20 via-[#1B2230] to-yellow-600/15 p-3 shadow-[4px_4px_0px_rgba(0,0,0,0.6)]"
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="w-9 h-9 shrink-0 rounded-full border-2 border-amber-300 bg-gradient-to-br from-amber-200 via-amber-400 to-yellow-600 text-[#111111] flex items-center justify-center shadow-[0_0_12px_rgba(251,191,36,0.35)]">
                            <Award className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-mono text-[9px] font-bold text-amber-300 uppercase tracking-wider">
                              {ach.badge} • {ach.year}
                            </div>
                            <div className="font-oswald text-sm font-bold uppercase text-white leading-snug mt-0.5">
                              {ach.title}
                            </div>
                            <div className="font-mono text-[10px] text-slate-300 mt-0.5">
                              {ach.issuer}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT ZONE: DECK ZONE (Interactive Lore Deck Stack) */}
              <div className="xl:col-span-4 border-2 border-dashed border-cyan-300/35 bg-[#0B0F17]/80 p-4">
                <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    ZONE 03 // LORE DECK
                  </span>
                  <span className="font-mono text-[10px] font-bold text-slate-300">
                    {String(loreIndex + 1).padStart(2, '0')} /{' '}
                    {String(loreCards.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Stacked Card Visual */}
                <div className="relative pt-2 pb-4 pr-2">
                  {/* Underlying deck cards */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-2 top-4 bottom-2 border border-white/20 bg-[#171E2E] translate-x-2 translate-y-2 rotate-[1deg]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-1 top-3 bottom-3 border border-white/25 bg-[#1C2436] translate-x-1 translate-y-1 rotate-[-0.6deg]"
                  />

                  {/* Top Clickable Lore Card */}
                  <AnimatePresence mode="wait">
                    <motion.button
                      key={`${entity.id}-lore-${loreIndex}`}
                      type="button"
                      onClick={handleNextLore}
                      initial={{ opacity: 0, rotateY: -25, x: -12 }}
                      animate={{ opacity: 1, rotateY: 0, x: 0 }}
                      exit={{ opacity: 0, rotateY: 25, x: 12 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-10 w-full text-left border-2 border-cyan-300/80 bg-gradient-to-b from-[#1D2638] to-[#111722] p-4 shadow-[0_12px_24px_rgba(0,0,0,0.65)] cursor-pointer group"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="px-2 py-0.5 rounded-[2px] bg-cyan-400/20 border border-cyan-300/50 font-mono text-[9px] font-bold text-cyan-200 uppercase">
                          {currentLore.tag}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-amber-300">
                          {currentLore.year}
                        </span>
                      </div>

                      <h4 className="font-oswald text-xl font-bold uppercase text-white leading-tight mb-2">
                        {currentLore.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">
                        {currentLore.body}
                      </p>

                      <div className="border-t border-white/15 pt-2.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-slate-400">
                          {currentLore.footnote}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-cyan-300 group-hover:translate-x-0.5 transition-transform shrink-0">
                          DRAW NEXT
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </motion.button>
                  </AnimatePresence>
                </div>

                {/* Quick Chapter Dots */}
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  {loreCards.map((card, idx) => (
                    <button
                      key={card.title + idx}
                      type="button"
                      onClick={() => setLoreIndex(idx)}
                      aria-label={`Select lore card ${idx + 1}`}
                      className={`h-1.5 transition-all cursor-pointer ${
                        idx === loreIndex
                          ? 'w-6 bg-cyan-300'
                          : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
