import { useState, useEffect, useMemo, useRef } from 'react';
import { StageBackdrop } from '../components/StageBackdrop';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Trophy,
  Users,
  Crosshair,
  Radio,
  ShieldCheck,
  MapPin,
  Calendar,
  ClipboardList,
  Clock,
  ChevronDown,
  Armchair,
} from 'lucide-react';
import { EntityProfile, MemberDossier } from '../types/shyt';
import { MemberPortrait } from '../components/MemberPortrait';

interface MatchdayThemeProps {
  entity: EntityProfile;
}

type MatchdayView = 'pitch' | 'roster';

const PERIOD_LABELS = ['KICKOFF', 'HALFTIME', 'FULLTIME', 'EXTRA TIME'];

/**
 * Cek apakah garis lurus dari A ke B terhalang oleh pemain lain C (Line-of-Sight Passing Lane)
 */
function hasClearPassingLane(
  from: { x: number; y: number },
  to: { x: number; y: number },
  others: Array<{ x: number; y: number }>
): boolean {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distSq = dx * dx + dy * dy;
  const dist = Math.sqrt(distSq);

  if (dist > 54 || dist < 1) return false;

  for (const obs of others) {
    const t = ((obs.x - from.x) * dx + (obs.y - from.y) * dy) / distSq;
    if (t > 0.12 && t < 0.88) {
      const projX = from.x + t * dx;
      const projY = from.y + t * dy;
      const perpDist = Math.hypot(obs.x - projX, obs.y - projY);
      if (perpDist < 7.8) {
        return false;
      }
    }
  }
  return true;
}

export function MatchdayTheme({ entity }: MatchdayThemeProps) {
  const [viewMode, setViewMode] = useState<MatchdayView>('pitch');
  const [selectedId, setSelectedId] = useState<string>(entity.members[0]?.id ?? '');
  const [activePeriodIdx, setActivePeriodIdx] = useState<number>(0);
  const [canScrollMoreSubs, setCanScrollMoreSubs] = useState<boolean>(false);
  const benchScrollRef = useRef<HTMLDivElement | null>(null);

  // Acak urutan skuad otomatis setiap kali halaman di-refresh atau ganti tim
  const activeSquad = useMemo(() => {
    const copy = [...entity.members];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [entity.id, entity.members]);

  // Koordinat slot lapangan tetap dikunci dari index 0..10 agar formasi anti-tabrakan
  const pitchSlots = entity.members.slice(0, 11).map((m, i) => ({
    x: m.matchday?.pitchX ?? 50,
    y: m.matchday?.pitchY ?? 50,
    code: m.matchday?.positionCode ?? `P${i + 1}`,
  }));

  const startingXI = activeSquad.slice(0, 11).map((member, idx) => ({
    ...member,
    matchday: {
      positionCode: pitchSlots[idx]?.code ?? member.matchday?.positionCode ?? 'UNIT',
      pitchX: pitchSlots[idx]?.x ?? 50,
      pitchY: pitchSlots[idx]?.y ?? 50,
    },
  }));

  const benchSquad = activeSquad.slice(11);
  const hasBench = benchSquad.length > 0;

  // Combine originStory (KICKOFF) + milestones into match periods
  const matchPeriods = [
    {
      period: 'KICKOFF',
      minute: "00'",
      year: entity.foundedYear,
      title: `${entity.name} Kickoff`,
      description: entity.originStory,
      footnote: `${entity.city.toUpperCase()} // ORIGIN CHAPTER`,
    },
    ...entity.milestones.map((ms, idx) => ({
      period: PERIOD_LABELS[idx + 1] ?? `PHASE 0${idx + 1}`,
      minute: idx === 0 ? "45'" : idx === 1 ? "90'" : "120'",
      year: ms.year,
      title: ms.title,
      description: ms.description,
      footnote: ms.footnote,
    })),
  ];

  useEffect(() => {
    setSelectedId(activeSquad[0]?.id ?? '');
    setActivePeriodIdx(0);
  }, [activeSquad]);

  // Deteksi apakah daftar bench 2 kolom (desktop) melebihi tinggi container sehingga perlu tanda scroll
  useEffect(() => {
    const el = benchScrollRef.current;
    if (!el || !hasBench) {
      setCanScrollMoreSubs(false);
      return;
    }
    const checkScroll = () => {
      const hasOverflow = el.scrollHeight > el.clientHeight + 4;
      const isAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
      setCanScrollMoreSubs(hasOverflow && !isAtBottom);
    };
    checkScroll();
    el.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [hasBench, benchSquad.length, viewMode]);

  const selectedMember: MemberDossier | undefined =
    startingXI.find((m) => m.id === selectedId) ??
    benchSquad.find((m) => m.id === selectedId) ??
    startingXI[0];

  const isSelectedOnPitch = startingXI.some((m) => m.id === selectedMember?.id);
  const currentPeriod = matchPeriods[activePeriodIdx] ?? matchPeriods[0];

  // Hitung jalur umpan bebas hambatan (Line-of-Sight) untuk pemain terpilih di lapangan
  const clearPassingTargets = useMemo(() => {
    if (!selectedMember || !isSelectedOnPitch) return [];
    const origin = {
      x: selectedMember.matchday?.pitchX ?? 50,
      y: selectedMember.matchday?.pitchY ?? 50,
    };
    const teammates = startingXI.filter((m) => m.id !== selectedMember.id);
    return teammates.filter((target) => {
      const targetPos = {
        x: target.matchday?.pitchX ?? 50,
        y: target.matchday?.pitchY ?? 50,
      };
      const obstacles = teammates
        .filter((other) => other.id !== target.id)
        .map((other) => ({
          x: other.matchday?.pitchX ?? 50,
          y: other.matchday?.pitchY ?? 50,
        }));
      return hasClearPassingLane(origin, targetPos, obstacles);
    });
  }, [selectedMember, isSelectedOnPitch, startingXI]);

  const handleTrophyCelebrate = () => {
    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#FBBF24', '#15803D', '#FFFFFF'],
      });
    } catch {
      // Ignore in non-DOM environments
    }
  };

  return (
    <div className="relative w-full min-h-[600px] bg-[#0B1517] text-white p-3 sm:p-5 md:p-6 overflow-hidden">
      <StageBackdrop
        variant="matchday"
        watermark="MATCHDAY"
        archiveCode={`SQUAD // ${entity.members.length} PLAYERS`}
      />
      {/* Stadium Floodlight + Turf Grain Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 15% 0%, rgba(251,191,36,0.16) 0%, transparent 45%), radial-gradient(circle at 85% 0%, rgba(21,128,61,0.22) 0%, transparent 50%)',
        }}
      />

      {/* TOP: HIGH-CONTRAST DIGITAL LED STADIUM SCOREBOARD */}
      <div
        className="relative z-10 border-4 border-[#1F2D30] bg-[#050A0B] p-4 sm:p-5 mb-6 shadow-[0_12px_28px_rgba(0,0,0,0.7)]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(251,191,36,0.08) 1px, transparent 0), radial-gradient(rgba(255,255,255,0.04) 1px, transparent 0)',
          backgroundSize: '6px 6px',
          backgroundPosition: '0 0, 3px 3px',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-red-600 text-white font-mono text-[10px] font-bold tracking-widest uppercase">
                <Radio className="w-3 h-3 animate-pulse" />
                STADIUM LED // LIVE
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-amber-300">
                <MapPin className="w-3 h-3 text-emerald-400" />
                {entity.city.toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-amber-300">
                <Calendar className="w-3 h-3 text-emerald-400" />
                EST. {entity.foundedYear}
              </span>
            </div>

            <h3 className="font-oswald text-3xl sm:text-4xl font-bold uppercase tracking-wider text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
              {entity.name}
            </h3>
            <p className="font-mono text-xs text-emerald-300 mt-0.5 uppercase tracking-wide">
              {entity.tagline}
            </p>
          </div>

          {/* LED Matrix Counters + Focus Tags */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {entity.servicesOrFocus.map((focus) => (
                <span
                  key={focus}
                  className="px-2.5 py-1 border border-emerald-400/50 bg-[#0C261A] font-mono text-[10px] font-bold text-emerald-300 uppercase tracking-wider"
                >
                  {focus}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 px-4 py-2 bg-black border-2 border-amber-400/60 font-mono">
              <div className="text-center">
                <div className="text-[9px] text-slate-400 uppercase tracking-widest">SQUAD</div>
                <div className="font-oswald text-2xl font-bold text-amber-400 leading-none drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">
                  {String(entity.members.length).padStart(2, '0')}
                </div>
              </div>
              <div className="h-7 w-0.5 bg-amber-400/30" />
              <div className="text-center">
                <div className="text-[9px] text-slate-400 uppercase tracking-widest">TROPHIES</div>
                <div className="font-oswald text-2xl font-bold text-emerald-400 leading-none drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                  {String(entity.achievements.length).padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive View Switcher */}
        <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex bg-[#0D1517] p-1 border border-white/20">
            <button
              type="button"
              onClick={() => setViewMode('pitch')}
              className={`relative px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                viewMode === 'pitch' ? 'text-[#050A0B]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {viewMode === 'pitch' && (
                <motion.span
                  layoutId="matchday-view-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-amber-400"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Crosshair className="w-3.5 h-3.5" />
                TACTICAL PITCH VIEW
              </span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('roster')}
              className={`relative px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                viewMode === 'roster' ? 'text-[#050A0B]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {viewMode === 'roster' && (
                <motion.span
                  layoutId="matchday-view-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-amber-400"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                PLAYER ROSTER CARDS
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleTrophyCelebrate}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border-2 border-amber-400 bg-amber-400/15 hover:bg-amber-400 hover:text-[#050A0B] font-mono text-[11px] font-bold text-amber-300 transition-colors cursor-pointer"
          >
            <Trophy className="w-3.5 h-3.5" />
            CELEBRATE TROPHY
          </button>
        </div>
      </div>

      {/* MAIN SPLIT TACTICAL BOARD */}
      <AnimatePresence mode="wait">
        {viewMode === 'pitch' ? (
          <motion.div
            key="pitch-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 space-y-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* LEFT: HYBRID RESPONSIVE STADIUM CANVAS (Desktop: Left 2-Row Dugout | Mobile: Bottom Dugout Strip) */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                <div
                  className="relative w-full aspect-[4/3] sm:aspect-[16/11] border-4 border-white/90 bg-[#147A3A] shadow-[inset_0_0_70px_rgba(0,0,0,0.45),0_14px_30px_rgba(0,0,0,0.55)] overflow-hidden select-none flex items-stretch"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 28px, rgba(0,0,0,0.05) 28px, rgba(0,0,0,0.05) 56px)',
                  }}
                >
                  {/* Stadium Corner Floodlight Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.16) 0%, transparent 35%), radial-gradient(circle at 100% 0%, rgba(255,255,255,0.16) 0%, transparent 35%)',
                    }}
                  />

                  {/* DESKTOP & TABLET (sm+): WIDENED LEFT 2-COLUMN DUGOUT BENCH */}
                  {hasBench && (
                    <div
                      className="hidden sm:flex relative z-20 w-40 md:w-44 shrink-0 bg-[#0A3E1E]/95 border-r-2 border-dashed border-white/60 flex-col shadow-[inset_-12px_0_24px_rgba(0,0,0,0.38)]"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 6px, transparent 6px, transparent 12px)',
                      }}
                    >
                      {/* Dugout Acrylic Canopy Header */}
                      <div className="bg-black/65 border-b border-white/25 px-2 py-1.5 text-center">
                        <span className="block font-mono text-[8px] font-bold tracking-widest text-amber-300 uppercase leading-none">
                          DUGOUT BENCH ({benchSquad.length})
                        </span>
                        <span className="block font-mono text-[7px] text-emerald-300/85 tracking-wider uppercase mt-0.5">
                          2-ROW TECH AREA
                        </span>
                      </div>

                      {/* 2-Column Stacked Bench Grid */}
                      <div
                        ref={benchScrollRef}
                        className="flex-1 overflow-y-auto overflow-x-hidden px-1.5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      >
                        <div className="grid grid-cols-2 gap-x-1.5 gap-y-2.5 place-items-center">
                          {benchSquad.map((sub, subIdx) => {
                            const isSelected = sub.id === selectedMember?.id;
                            return (
                              <motion.button
                                key={sub.id}
                                type="button"
                                onClick={() => setSelectedId(sub.id)}
                                whileHover={{ scale: 1.07 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative flex flex-col items-center cursor-pointer group focus:outline-none w-full"
                              >
                                {isSelected && (
                                  <motion.span
                                    initial={{ scale: 0.7, opacity: 0 }}
                                    animate={{ scale: [1, 1.24, 1], opacity: [0.9, 0.3, 0.9] }}
                                    transition={{ duration: 1.6, repeat: Infinity }}
                                    className="absolute -top-1 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-amber-300 bg-amber-400/25 pointer-events-none"
                                  />
                                )}

                                <div
                                  className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 overflow-hidden shadow-[0_4px_10px_rgba(0,0,0,0.65)] transition-colors ${
                                    isSelected
                                      ? 'border-amber-300 ring-2 ring-white'
                                      : 'border-white/85 group-hover:border-amber-300'
                                  }`}
                                >
                                  <MemberPortrait
                                    member={sub}
                                    category={entity.category}
                                    theme="matchday"
                                    className="w-full h-full bg-[#0D1B1E]"
                                  />
                                  <span
                                    className={`absolute bottom-0 inset-x-0 text-center font-mono text-[6.5px] font-bold leading-tight ${
                                      isSelected
                                        ? 'bg-amber-400 text-[#050A0B]'
                                        : 'bg-black/85 text-amber-300'
                                    }`}
                                  >
                                    S{subIdx + 1}
                                  </span>
                                </div>

                                <span
                                  className={`mt-1 px-1 py-0.5 font-mono text-[8px] font-bold max-w-full truncate shadow-sm transition-colors ${
                                    isSelected
                                      ? 'bg-amber-400 text-[#050A0B]'
                                      : 'bg-black/85 text-white border border-white/20'
                                  }`}
                                >
                                  {sub.name.split(' ')[0]}
                                </span>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Scroll Cue Indicator */}
                      {canScrollMoreSubs && (
                        <div className="pointer-events-none absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/85 to-transparent pt-4 pb-1 flex justify-center">
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-amber-400 text-[#050A0B] font-mono text-[7px] font-bold uppercase tracking-wider animate-bounce">
                            <ChevronDown className="w-2.5 h-2.5" />
                            MORE SUBS
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* MAIN PLAYING PITCH (Full width on mobile; flush right next to left bench on sm+) */}
                  <div className="relative flex-1 h-full">
                    {/* Detailed Stadium Chalk-White Pitch Markings SVG */}
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="94"
                        height="92"
                        fill="none"
                        stroke="rgba(255,255,255,0.85)"
                        strokeWidth="0.7"
                      />
                      <line
                        x1="3"
                        y1="50"
                        x2="97"
                        y2="50"
                        stroke="rgba(255,255,255,0.72)"
                        strokeWidth="0.55"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="13"
                        fill="none"
                        stroke="rgba(255,255,255,0.72)"
                        strokeWidth="0.55"
                      />
                      <circle cx="50" cy="50" r="1.2" fill="rgba(255,255,255,0.9)" />

                      {/* Top Penalty Box, 6-Yard Box & Penalty Spot */}
                      <rect
                        x="26"
                        y="4"
                        width="48"
                        height="17"
                        fill="none"
                        stroke="rgba(255,255,255,0.72)"
                        strokeWidth="0.55"
                      />
                      <rect
                        x="38"
                        y="4"
                        width="24"
                        height="6.5"
                        fill="none"
                        stroke="rgba(255,255,255,0.6)"
                        strokeWidth="0.45"
                      />
                      <circle cx="50" cy="14" r="0.8" fill="rgba(255,255,255,0.85)" />

                      {/* Bottom Penalty Box, 6-Yard Box & Penalty Spot */}
                      <rect
                        x="26"
                        y="79"
                        width="48"
                        height="17"
                        fill="none"
                        stroke="rgba(255,255,255,0.72)"
                        strokeWidth="0.55"
                      />
                      <rect
                        x="38"
                        y="89.5"
                        width="24"
                        height="6.5"
                        fill="none"
                        stroke="rgba(255,255,255,0.6)"
                        strokeWidth="0.45"
                      />
                      <circle cx="50" cy="86" r="0.8" fill="rgba(255,255,255,0.85)" />

                      {/* Line-of-Sight Tactical Passing Lanes */}
                      {selectedMember &&
                        isSelectedOnPitch &&
                        clearPassingTargets.map((teammate) => {
                          const x1 = selectedMember.matchday?.pitchX ?? 50;
                          const y1 = selectedMember.matchday?.pitchY ?? 50;
                          const x2 = teammate.matchday?.pitchX ?? 50;
                          const y2 = teammate.matchday?.pitchY ?? 50;
                          return (
                            <motion.line
                              key={`pass-${selectedMember.id}-${teammate.id}`}
                              x1={x1}
                              y1={y1}
                              x2={x2}
                              y2={y2}
                              stroke="#FBBF24"
                              strokeWidth="0.85"
                              strokeDasharray="2 1.8"
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 0.95 }}
                              transition={{ duration: 0.4, ease: 'easeOut' }}
                            />
                          );
                        })}
                    </svg>

                    {/* Tactical Pin Overlay Label */}
                    <div className="pointer-events-none absolute top-2.5 left-3 z-10 px-2.5 py-1 bg-black/80 border border-white/30 font-mono text-[9px] text-amber-300 tracking-wider uppercase">
                      STARTING XI ({startingXI.length}) // CLICK PIN TO INSPECT
                    </div>

                    {/* Single Animated Spotlight Halo (Mulai dari tengah lapangan 50%, 50% saat load) */}
                    {selectedMember && isSelectedOnPitch && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ left: '50%', top: '50%', scale: 0.4, opacity: 0 }}
                        animate={{
                          left: `${selectedMember.matchday?.pitchX ?? 50}%`,
                          top: `${selectedMember.matchday?.pitchY ?? 50}%`,
                          scale: 1,
                          opacity: 1,
                        }}
                        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-10"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.32, 1], opacity: [0.85, 0.25, 0.85] }}
                          transition={{ duration: 1.8, repeat: Infinity }}
                          className="w-14 h-14 sm:w-20 sm:h-20 -mt-3 rounded-full border-2 border-amber-300 bg-amber-400/25"
                        />
                      </motion.div>
                    )}

                    {/* Clickable Player Portrait Pins (Max 11 on Pitch) */}
                    {startingXI.map((member) => {
                      const posX = member.matchday?.pitchX ?? 50;
                      const posY = member.matchday?.pitchY ?? 50;
                      const posCode = member.matchday?.positionCode ?? member.numberOrCode;
                      const isSelected = member.id === selectedMember?.id;

                      return (
                        <motion.button
                          key={member.id}
                          type="button"
                          onClick={() => setSelectedId(member.id)}
                          style={{
                            left: `${posX}%`,
                            top: `${posY}%`,
                          }}
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.95 }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center cursor-pointer group focus:outline-none"
                        >
                          <div
                            className={`relative w-10 h-10 sm:w-13 sm:h-13 rounded-full border-2 overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.65)] transition-colors ${
                              isSelected
                                ? 'border-amber-300 ring-2 ring-white'
                                : 'border-white group-hover:border-amber-300'
                            }`}
                          >
                            <MemberPortrait
                              member={member}
                              category={entity.category}
                              theme="matchday"
                              className="w-full h-full bg-[#0D1B1E]"
                            />
                            <span
                              className={`absolute bottom-0 inset-x-0 text-center font-mono text-[7px] sm:text-[8px] font-bold leading-tight py-0.5 ${
                                isSelected
                                  ? 'bg-amber-400 text-[#050A0B]'
                                  : 'bg-black/80 text-amber-300'
                              }`}
                            >
                              {posCode}
                            </span>
                          </div>

                          <span
                            className={`mt-1 px-1.5 sm:px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold whitespace-nowrap shadow-sm transition-colors ${
                              isSelected
                                ? 'bg-amber-400 text-[#050A0B]'
                                : 'bg-black/85 text-white border border-white/25'
                            }`}
                          >
                            {member.name.split(' ')[0]} {member.numberOrCode}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* MOBILE ONLY (< sm): BOTTOM HORIZONTAL DUGOUT STRIP (Biar lapangan utama di HP tetap lega) */}
                {hasBench && (
                  <div
                    className="block sm:hidden border-2 border-white/40 bg-[#060E10] p-3 shadow-[4px_4px_0px_#000000]"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 24px)',
                    }}
                  >
                    <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                        <Armchair className="w-3.5 h-3.5 text-emerald-400" />
                        DUGOUT BENCH ({benchSquad.length})
                      </span>
                      <span className="font-mono text-[9px] text-emerald-300 uppercase">
                        SWIPE SUBS →
                      </span>
                    </div>

                    <div className="flex items-stretch gap-2 overflow-x-auto pb-1">
                      {benchSquad.map((sub, subIdx) => {
                        const isSelected = sub.id === selectedMember?.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => setSelectedId(sub.id)}
                            className={`shrink-0 flex items-center gap-2 px-2.5 py-1.5 border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'border-amber-300 bg-amber-400/20 shadow-[2px_2px_0px_#FBBF24]'
                                : 'border-white/20 bg-[#0D1A1D]'
                            }`}
                          >
                            <div className="relative w-9 h-9 rounded-full border border-white/75 overflow-hidden shrink-0">
                              <MemberPortrait
                                member={sub}
                                category={entity.category}
                                theme="matchday"
                                className="w-full h-full bg-[#0D1B1E]"
                              />
                            </div>
                            <div className="text-left font-mono">
                              <div className="text-[8px] font-bold text-amber-300">
                                S{subIdx + 1} • {sub.numberOrCode}
                              </div>
                              <div className="text-[11px] font-bold text-white whitespace-nowrap">
                                {sub.name.split(' ')[0]}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT: LIVE PLAYER TELEMETRY PANEL */}
              <div className="lg:col-span-5 flex flex-col">
                {selectedMember && (
                  <motion.div
                    key={selectedMember.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-2 border-white/25 bg-[#060D0F] p-5 flex-1 flex flex-col justify-between shadow-[6px_6px_0px_#15803D]"
                  >
                    <div>
                      <div className="flex items-start gap-3 border-b border-white/15 pb-3.5 mb-3.5">
                        <MemberPortrait
                          member={selectedMember}
                          category={entity.category}
                          theme="matchday"
                          className="w-16 h-16 shrink-0 border-2 border-amber-400 bg-[#0D1B1E]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                              TELEMETRY // {selectedMember.matchday?.positionCode ?? 'UNIT'}
                            </span>
                            {!isSelectedOnPitch && (
                              <span className="px-1.5 py-0.5 bg-amber-400/20 border border-amber-400/50 font-mono text-[8px] font-bold text-amber-300 uppercase">
                                DUGOUT BENCH
                              </span>
                            )}
                          </div>
                          <h4 className="font-oswald text-2xl font-bold uppercase tracking-wide text-white leading-tight mt-0.5">
                            {selectedMember.name}
                          </h4>
                          <p className="text-xs text-slate-300">{selectedMember.role}</p>
                        </div>
                        <div className="px-2.5 py-1 bg-amber-400 text-[#050A0B] font-oswald text-lg font-bold">
                          {selectedMember.numberOrCode}
                        </div>
                      </div>

                      <div className="mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/20 border border-emerald-400/40 font-mono text-[10px] text-emerald-200 mb-2">
                          <ShieldCheck className="w-3 h-3 text-emerald-400" />
                          SPECIALTY: {selectedMember.specialty.toUpperCase()}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {selectedMember.bio}
                        </p>
                      </div>

                      {/* Stat Bars */}
                      <div className="space-y-2.5 my-4">
                        {selectedMember.stats.map((stat) => (
                          <div key={stat.label}>
                            <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                              <span className="text-slate-300">{stat.label}</span>
                              <span className="font-bold text-amber-300">{stat.value}/100</span>
                            </div>
                            <div className="h-2.5 bg-white/10 overflow-hidden border border-white/10">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${stat.value}%` }}
                                transition={{ duration: 0.45, ease: 'easeOut' }}
                                className="h-full bg-gradient-to-r from-emerald-500 to-amber-400"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <blockquote className="bg-black/60 border-l-4 border-amber-400 px-3.5 py-2.5 text-xs italic text-slate-200">
                      “{selectedMember.quote}”
                    </blockquote>
                  </motion.div>
                )}
              </div>
            </div>

            {/* BOTTOM SPLIT ROW: MATCH PERIOD BOARD + COACH'S CLIPBOARD + TROPHY CABINET */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
              {/* MATCH PERIOD BOARD (KICKOFF -> HALFTIME -> FULLTIME) */}
              <div className="lg:col-span-5 border-2 border-amber-400/40 bg-[#050A0B] p-4 shadow-[4px_4px_0px_#000000]">
                <div className="flex items-center justify-between mb-3 border-b border-white/15 pb-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400 inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    MATCH PERIOD BOARD // CLUB CHRONOLOGY
                  </span>
                  <span className="font-mono text-[10px] text-emerald-400 font-bold">
                    {currentPeriod.minute}
                  </span>
                </div>

                {/* Clickable Period Tabs */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {matchPeriods.map((item, idx) => {
                    const isActive = idx === activePeriodIdx;
                    return (
                      <button
                        key={item.period + idx}
                        type="button"
                        onClick={() => setActivePeriodIdx(idx)}
                        className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase border transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-amber-400 text-[#050A0B] border-amber-300'
                            : 'bg-[#0E191C] text-slate-300 border-white/20 hover:border-amber-300'
                        }`}
                      >
                        {item.period} ({item.year})
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${entity.id}-period-${activePeriodIdx}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="bg-[#0B1517] border border-white/15 p-3.5"
                  >
                    <div className="font-oswald text-lg font-bold uppercase text-white mb-1">
                      {currentPeriod.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-2">
                      {currentPeriod.description}
                    </p>
                    <div className="font-mono text-[10px] text-emerald-300">
                      {currentPeriod.footnote}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* COACH'S TACTICAL CLIPBOARD (Team Manifesto) */}
              <div className="lg:col-span-3 flex flex-col">
                <div className="relative flex-1 bg-[#D8C7A6] text-[#111111] border-4 border-[#5C4428] p-4 pt-6 shadow-[5px_5px_0px_#000000] rotate-[-0.6deg]">
                  {/* Metal Clipboard Clip */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-gradient-to-b from-slate-300 to-slate-500 border-2 border-[#111111] flex items-center justify-center"
                  >
                    <div className="w-8 h-1 bg-[#111111]/40" />
                  </div>

                  {/* Ruled Tactical Paper */}
                  <div
                    className="bg-[#FAF6EC] border border-[#111111]/30 p-3 h-full flex flex-col justify-between"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(transparent, transparent 21px, rgba(21,128,61,0.18) 22px)',
                    }}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#B91C1C] mb-1.5">
                        <ClipboardList className="w-3.5 h-3.5" />
                        COACH&rsquo;S MANIFESTO
                      </div>
                      <p className="font-sans text-xs font-semibold leading-[22px] text-[#111111]">
                        “{entity.manifesto}”
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-dashed border-[#111111]/30 font-mono text-[9px] font-bold text-[#15803D] uppercase">
                      SIGNED // HEAD COACH {entity.foundedYear}
                    </div>
                  </div>
                </div>
              </div>

              {/* SIDELINE TROPHY CABINET & CHAMPIONSHIP BANNERS (Full Text, NO truncate) */}
              <div className="lg:col-span-4 border-2 border-emerald-400/40 bg-[#050A0B] p-4 shadow-[4px_4px_0px_#000000]">
                <div className="font-mono text-[10px] font-bold tracking-widest text-emerald-400 uppercase mb-3 border-b border-white/15 pb-2">
                  TROPHY CABINET &amp; CHAMPIONSHIP BANNERS
                </div>

                <div className="space-y-2.5">
                  {entity.achievements.map((ach, idx) => (
                    <div
                      key={ach.title}
                      style={{ transform: `rotate(${idx % 2 === 0 ? -0.5 : 0.5}deg)` }}
                      className="flex items-start gap-3 border-l-4 border-amber-400 bg-[#0D1A1C] p-2.5 border-y border-r border-white/15"
                    >
                      <div className="w-8 h-8 shrink-0 bg-amber-400/15 border border-amber-400/50 flex items-center justify-center text-amber-300">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-amber-400 text-[#050A0B]">
                            {ach.badge}
                          </span>
                          <span className="font-mono text-[10px] text-emerald-300 font-bold">
                            {ach.year}
                          </span>
                        </div>
                        <div className="font-oswald text-sm font-bold uppercase text-white leading-snug mt-1">
                          {ach.title}
                        </div>
                        <div className="font-mono text-[10px] text-slate-300 mt-0.5">
                          {ach.issuer}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="roster-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {activeSquad.map((member, idx) => (
              <div
                key={member.id}
                style={{ transform: `rotate(${idx % 2 === 0 ? -0.5 : 0.5}deg)` }}
                className="border-2 border-white/25 bg-[#060D0F] p-4 flex flex-col justify-between hover:border-amber-400 transition-colors shadow-[4px_4px_0px_#000000]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-0.5 bg-emerald-500/20 border border-emerald-400/40 font-mono text-[10px] font-bold text-emerald-300">
                      {idx < 11 ? (startingXI[idx]?.matchday?.positionCode ?? 'UNIT') : 'BENCH'}
                    </span>
                    <span className="font-oswald text-lg font-bold text-amber-400">
                      {member.numberOrCode}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <MemberPortrait
                      member={member}
                      category={entity.category}
                      theme="matchday"
                      className="w-14 h-14 shrink-0 border-2 border-white/70 bg-[#0D1B1E]"
                    />
                    <div>
                      <h4 className="font-oswald text-xl font-bold uppercase text-white leading-tight">
                        {member.name}
                      </h4>
                      <p className="text-xs text-slate-300">{member.role}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed mb-4">{member.bio}</p>

                  <div className="space-y-1.5 mb-4 border-t border-white/10 pt-2.5">
                    {member.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="flex items-center justify-between font-mono text-[10px]"
                      >
                        <span className="text-slate-400">{stat.label}</span>
                        <span className="font-bold text-amber-300">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(member.id);
                    setViewMode('pitch');
                  }}
                  className="w-full py-2 border-2 border-amber-400 bg-amber-400/10 hover:bg-amber-400 hover:text-[#050A0B] font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 transition-colors cursor-pointer"
                >
                  {idx < 11 ? 'LOCATE ON PITCH →' : 'LOCATE ON BENCH →'}
                </button>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}