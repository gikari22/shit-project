import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EntityProfile, ThemeId } from '../types/shyt';
import { THEME_REGISTRY } from '../themes/registry';

interface LiveStageProps {
  entities: EntityProfile[];
  activeEntityId: string;
  onSelectEntity: (id: string) => void;
  activeThemeId: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  onOpenFullscreen: () => void;
}

export function LiveStage({
  entities,
  activeEntityId,
  onSelectEntity,
  activeThemeId,
  onSelectTheme,
  onOpenFullscreen,
}: LiveStageProps) {
  const [universeGroup, setUniverseGroup] = useState<'team' | 'company'>(() => {
    const found = THEME_REGISTRY.find((t) => t.id === activeThemeId);
    return found?.category ?? 'team';
  });

  const activeEntity = entities.find((e) => e.id === activeEntityId) ?? entities[0];
  const activeTheme = THEME_REGISTRY.find((t) => t.id === activeThemeId) ?? THEME_REGISTRY[0];
  const ActiveComponent = activeTheme.component;

  const teamThemes = THEME_REGISTRY.filter((t) => t.category === 'team');
  const companyThemes = THEME_REGISTRY.filter((t) => t.category === 'company');
  const visibleThemes = universeGroup === 'team' ? teamThemes : companyThemes;

  const handleGroupSwitch = (group: 'team' | 'company') => {
    setUniverseGroup(group);
    const groupThemes = group === 'team' ? teamThemes : companyThemes;
    if (!groupThemes.some((t) => t.id === activeThemeId) && groupThemes[0]) {
      onSelectTheme(groupThemes[0].id);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="border-2 border-[#111111] bg-white shadow-[5px_5px_0px_#111111] overflow-hidden">
        {/* Control Bar: Axis A (Entity) + Axis B (Two-Tier Universe) */}
        <div className="border-b-2 border-[#111111] bg-[#F8F7F4] p-4 sm:p-5 space-y-4">
          {/* Axis A: Entity Selector + Fullscreen Trigger */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111]/60">
                01 // SELECT ENTITY
              </span>
              <button
                type="button"
                onClick={onOpenFullscreen}
                className="inline-flex items-center gap-1 px-2.5 py-1 border-2 border-[#111111] bg-amber-300 hover:bg-[#111111] hover:text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111] transition-colors shadow-[2px_2px_0px_#111111] cursor-pointer"
              >
                OPEN FULLSCREEN ↗
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {entities.map((entity) => {
                const isActive = entity.id === activeEntity.id;
                return (
                  <button
                    key={entity.id}
                    type="button"
                    onClick={() => onSelectEntity(entity.id)}
                    className={`px-3.5 py-1.5 border-2 font-sans text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#111111] bg-[#111111] text-white shadow-[2px_2px_0px_#D9381E]'
                        : 'border-[#111111]/30 bg-white text-[#111111] hover:border-[#111111]'
                    }`}
                  >
                    {entity.name}
                    <span className="ml-1.5 font-mono text-[10px] opacity-70">
                      ({entity.city})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Axis B: Two-Tier Universe Selector */}
          <div className="pt-3 border-t border-[#111111]/15 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111]/60">
                02 // SELECT UNIVERSE
              </span>
              <div className="inline-flex border-2 border-[#111111] bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => handleGroupSwitch('team')}
                  className={`px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    universeGroup === 'team'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  TIM &amp; KOMUNITAS ({teamThemes.length})
                </button>
                <button
                  type="button"
                  onClick={() => handleGroupSwitch('company')}
                  className={`px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    universeGroup === 'company'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  COMPANY &amp; BISNIS ({companyThemes.length})
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {visibleThemes.map((theme) => {
                const isActive = theme.id === activeTheme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onSelectTheme(theme.id)}
                    title={theme.shortDesc}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 border-2 text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#111111] bg-[#D9381E] text-white shadow-[2px_2px_0px_#111111]'
                        : 'border-[#111111]/25 bg-white text-[#111111] hover:border-[#111111]'
                    }`}
                  >
                    <span>{theme.icon}</span>
                    <span>{theme.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stage Viewport */}
        <div className="relative overflow-hidden bg-[#141413]">
          {/* Layer A: Subtle dot/grain texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          {/* Layer B: Radial spotlight & soft vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(255,255,255,0.06) 0%, transparent 58%), radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)',
            }}
          />
          {/* Layer C: Faint typography watermark & edge archive ruler */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
          >
            <span className="font-mono text-[7rem] sm:text-[11rem] font-black uppercase tracking-tighter text-white/[0.04] whitespace-nowrap -rotate-6">
              {activeEntity.slug}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-3 z-10 font-mono text-[9px] tracking-[0.22em] uppercase text-white/25"
          >
            STAGE // {activeTheme.id.toUpperCase()} · {activeEntity.members.length} UNITS
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeEntity.id}-${activeTheme.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="relative z-[1]"
            >
              <ActiveComponent entity={activeEntity} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
