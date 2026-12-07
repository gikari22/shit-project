import { useState } from 'react';
import { StageBackdrop } from '../components/StageBackdrop';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Award, Clapperboard, X, Sparkles } from 'lucide-react';
import { EntityProfile, MemberDossier } from '../types/shyt';
import { MemberPortrait } from '../components/MemberPortrait';

interface EnsembleThemeProps {
  entity: EntityProfile;
}

export function EnsembleTheme({ entity }: EnsembleThemeProps) {
  const [viewMode, setViewMode] = useState<'posters' | 'spotlight'>('posters');
  const [isFlashing, setIsFlashing] = useState(false);
  const [clapCount, setClapCount] = useState(4);
  const [selectedMember, setSelectedMember] = useState<MemberDossier | null>(null);
  const [tiltState, setTiltState] = useState<{ id: string; x: number; y: number } | null>(null);

  const handleClapperClick = () => {
    setIsFlashing(true);
    setClapCount((c) => c + 1);
    setViewMode((prev) => (prev === 'posters' ? 'spotlight' : 'posters'));
    setTimeout(() => setIsFlashing(false), 320);
  };

  return (
    <div
      className="relative w-full min-h-[620px] bg-[#0B0B0E] text-[#F5EFE6] overflow-hidden select-none p-5 sm:p-8"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 0%, rgba(245,166,35,0.16) 0%, rgba(11,11,14,0.95) 60%)',
      }}
    >
      <StageBackdrop variant="ensemble" watermark="PREMIERE" archiveCode={`REEL // ${entity.foundedYear}`} />
      {/* Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage:
            'repeating-radial-gradient(circle at 17% 32%, rgba(255,255,255,0.2) 0, rgba(0,0,0,0.2) 1px, transparent 2px)',
          backgroundSize: '3px 3px',
        }}
      />

      {/* Camera Flash Effect */}
      <AnimatePresence>
        {isFlashing && (
          <motion.div
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            className="pointer-events-none absolute inset-0 z-50 bg-white"
          />
        )}
      </AnimatePresence>

      {/* Top Premiere Header + Interactive Clapperboard */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6 border-b border-[#F5A623]/30 pb-6 mb-7">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="px-2 py-0.5 bg-[#F5A623] text-[#0B0B0E] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
              WORLD PREMIERE
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#F5A623]/90">
              {entity.city} • EST. {entity.foundedYear}
            </span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-wide text-white uppercase leading-none">
            {entity.name}
          </h2>
          <p className="font-instrument italic text-lg sm:text-xl text-[#F5A623] mt-2">
            “{entity.tagline}”
          </p>
        </div>

        {/* Interactive Film Clapperboard */}
        <button
          type="button"
          onClick={handleClapperClick}
          className="group relative self-start text-left bg-[#16161C] border-2 border-[#F5EFE6]/80 shadow-[4px_4px_0px_#F5A623] hover:translate-x-[1px] hover:translate-y-[1px] transition-transform cursor-pointer w-64"
        >
          {/* Hinged Top Clapper Arm */}
          <motion.div
            animate={{ rotate: isFlashing ? -14 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            style={{ transformOrigin: 'left bottom' }}
            className="h-5 w-full border-b-2 border-[#F5EFE6]/80 flex overflow-hidden"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className={`flex-1 h-full -skew-x-12 ${
                  idx % 2 === 0 ? 'bg-[#F5EFE6]' : 'bg-[#0B0B0E]'
                }`}
              />
            ))}
          </motion.div>
          <div className="p-3 font-mono text-[11px]">
            <div className="flex items-center justify-between text-[#F5A623] font-bold mb-1">
              <span className="flex items-center gap-1.5">
                <Clapperboard className="w-3.5 h-3.5" />
                SCENE 01 / TAKE {String(clapCount).padStart(2, '0')}
              </span>
              <span className="text-[9px] px-1.5 py-0.5 border border-[#F5A623]/50">
                CLICK TO SNAP
              </span>
            </div>
            <div className="text-[#F5EFE6]/80 text-[10px] uppercase tracking-wider">
              MODE:{' '}
              <span className="text-white font-bold">
                {viewMode === 'posters' ? 'FULL BILLING POSTERS' : "DIRECTOR'S SPOTLIGHT"}
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {viewMode === 'posters' ? (
          <motion.div
            key="posters"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-10 space-y-8"
          >
            {/* Starring Cast 3D Tilt Posters */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-[#F5A623] flex items-center gap-2">
                  <Film className="w-4 h-4" />
                  STARRING CAST — CLICK POSTER FOR DIRECTOR&apos;S CUT
                </h3>
                <span className="font-mono text-[10px] text-[#F5EFE6]/60 hidden sm:inline">
                  {entity.members.length} PRINCIPAL CREDITS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {entity.members.map((member, idx) => {
                  const isTilted = tiltState?.id === member.id;
                  const baseTilt = idx % 2 === 0 ? -0.7 : 0.7;
                  return (
                    <motion.div
                      key={member.id}
                      onClick={() => setSelectedMember(member)}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
                        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
                        setTiltState({ id: member.id, x, y });
                      }}
                      onMouseLeave={() => setTiltState(null)}
                      style={{
                        transform: isTilted
                          ? `perspective(800px) rotateX(${tiltState.y}deg) rotateY(${tiltState.x}deg)`
                          : `rotate(${baseTilt}deg)`,
                      }}
                      className="group cursor-pointer bg-[#141419] border border-[#F5A623]/40 p-3 shadow-[6px_6px_0px_rgba(0,0,0,0.85)] transition-transform duration-150"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/15 mb-3">
                        <MemberPortrait
                          member={member}
                          category={entity.category}
                          theme="ensemble"
                          className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E] via-transparent to-transparent" />
                        <div className="absolute top-2 left-2 bg-[#0B0B0E]/85 border border-[#F5A623]/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[#F5A623]">
                          {member.numberOrCode}
                        </div>
                        <div className="absolute bottom-2.5 left-2.5 right-2.5">
                          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5A623]">
                            STARRING AS
                          </div>
                          <div className="font-cinzel text-lg font-bold text-white leading-tight">
                            {member.name}
                          </div>
                          <div className="font-mono text-[10px] text-white/75 uppercase">
                            {member.role}
                          </div>
                        </div>
                      </div>
                      <p className="font-instrument italic text-xs text-[#F5EFE6]/80 line-clamp-2 border-t border-white/10 pt-2">
                        “{member.quote}”
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Plot Synopsis & Festival Laurels */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              <div className="lg:col-span-7 bg-[#141419] border border-[#F5EFE6]/20 p-5 relative">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#F5A623] mb-2">
                  PLOT SYNOPSIS // ORIGIN STORY
                </div>
                <p className="font-instrument text-lg leading-relaxed text-[#F5EFE6]/90">
                  {entity.originStory}
                </p>
                <div className="mt-4 pt-3 border-t border-white/10 font-mono text-xs text-[#F5A623]/90">
                  DIRECTOR&apos;S NOTE: {entity.manifesto}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#141419] border border-[#F5A623]/35 p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#F5A623] mb-3 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  FESTIVAL LAURELS &amp; HONORS
                </div>
                <div className="space-y-3">
                  {entity.achievements.map((ach, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="px-2 py-1 bg-[#F5A623]/15 border border-[#F5A623]/50 font-mono text-[10px] font-bold text-[#F5A623] shrink-0">
                        {ach.year}
                      </span>
                      <div>
                        <div className="font-cinzel text-sm font-bold text-white">
                          {ach.title}
                        </div>
                        <div className="font-mono text-[10px] text-white/65">
                          {ach.issuer} • {ach.badge}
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
            key="spotlight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-7 bg-[#141419] border-2 border-[#F5A623]/60 p-6 sm:p-8 shadow-[6px_6px_0px_#F5A623]">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#F5A623] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                DIRECTOR&apos;S SPOTLIGHT // FEATURETTE
              </div>
              <blockquote className="font-instrument italic text-2xl sm:text-3xl text-white leading-snug mb-6">
                “{entity.manifesto}”
              </blockquote>
              <p className="font-sans text-sm sm:text-base text-[#F5EFE6]/85 leading-relaxed mb-6">
                {entity.originStory}
              </p>
              <div className="flex flex-wrap gap-2">
                {entity.servicesOrFocus.map((focus, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-[#0B0B0E] border border-[#F5A623]/40 font-mono text-[11px] uppercase tracking-wider text-[#F5A623]"
                  >
                    REEL 0{i + 1}: {focus}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#141419] border border-white/20 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#F5A623] mb-4">
                PRODUCTION TIMELINE
              </div>
              <div className="space-y-4">
                {entity.milestones.map((ms, idx) => (
                  <div key={idx} className="border-l-2 border-[#F5A623] pl-4">
                    <div className="font-mono text-[11px] font-bold text-[#F5A623]">
                      {ms.year} — {ms.title}
                    </div>
                    <p className="text-xs text-[#F5EFE6]/80 mt-1">{ms.description}</p>
                    <div className="font-mono text-[10px] text-white/50 mt-1">{ms.footnote}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Director's Cut Dossier Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#141419] border-2 border-[#F5A623] p-6 shadow-[8px_8px_0px_#F5A623] text-[#F5EFE6]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4 mb-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#F5A623]">
                    DIRECTOR&apos;S CUT DOSSIER // {selectedMember.numberOrCode}
                  </div>
                  <h4 className="font-cinzel text-2xl font-bold text-white mt-1">
                    {selectedMember.name}
                  </h4>
                  <div className="font-mono text-xs text-white/70">{selectedMember.role}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="p-1.5 border border-white/25 hover:border-[#F5A623] text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                <div className="aspect-[3/4] border border-white/20 overflow-hidden">
                  <MemberPortrait
                    member={selectedMember}
                    category={entity.category}
                    theme="ensemble"
                    className="w-full h-full"
                  />
                </div>
                <div className="sm:col-span-2 space-y-3">
                  <p className="font-instrument italic text-base text-[#F5A623]">
                    “{selectedMember.quote}”
                  </p>
                  <p className="text-xs text-[#F5EFE6]/85 leading-relaxed">{selectedMember.bio}</p>
                  <div className="font-mono text-[10px] uppercase text-white/70">
                    SIGNATURE SCENE: <span className="text-white">{selectedMember.specialty}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 border-t border-white/15 pt-4">
                {selectedMember.stats.map((st, i) => (
                  <div key={i} className="flex items-center gap-3 font-mono text-[11px]">
                    <span className="w-28 text-white/70 uppercase truncate">{st.label}</span>
                    <div className="flex-1 h-2 bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-[#F5A623]"
                        style={{ width: `${st.value}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[#F5A623] font-bold">{st.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
