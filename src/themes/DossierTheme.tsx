import { useState } from 'react';
import { StageBackdrop } from '../components/StageBackdrop';
import { motion } from 'framer-motion';
import { Eye, Lock, Paperclip, ShieldAlert } from 'lucide-react';
import { EntityProfile } from '../types/shyt';
import { MemberPortrait } from '../components/MemberPortrait';

interface DossierThemeProps {
  entity: EntityProfile;
}

export function DossierTheme({ entity }: DossierThemeProps) {
  const [declassifiedIds, setDeclassifiedIds] = useState<Record<string, boolean>>({});

  const toggleDeclassify = (key: string) => {
    setDeclassifiedIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const declassifyAll = () => {
    const next: Record<string, boolean> = { origin: true, manifesto: true };
    entity.members.forEach((m) => {
      next[`secret-${m.id}`] = true;
      next[`spec-${m.id}`] = true;
    });
    setDeclassifiedIds(next);
  };

  const reclassifyAll = () => {
    setDeclassifiedIds({});
  };

  const hasAnyDeclassified = Object.values(declassifiedIds).some(Boolean);

  return (
    <div
      className="relative w-full min-h-[620px] bg-[#E5DEC9] text-[#232320] p-4 sm:p-8 select-none overflow-hidden"
      style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, rgba(35,35,32,0.03) 0px, rgba(35,35,32,0.03) 1px, transparent 1px, transparent 24px)',
      }}
    >
      <StageBackdrop variant="dossier" watermark="CLASSIFIED" archiveCode={`CASE // ${entity.slug.toUpperCase()}`} />
      {/* Manila Folder Top Tab */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-0">
        <div className="bg-[#232320] text-[#E5DEC9] px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-2">
          <ShieldAlert className="w-3.5 h-3.5 text-[#D9381E]" />
          FILE #{entity.slug.toUpperCase()}-{entity.foundedYear} // EYES ONLY
        </div>

        <div className="flex items-center gap-2 pb-1">
          <button
            type="button"
            onClick={declassifyAll}
            className="px-3 py-1.5 bg-[#232320] text-[#E5DEC9] font-mono text-[10px] font-bold uppercase tracking-wider hover:bg-[#3a3a35] cursor-pointer flex items-center gap-1.5"
          >
            <Eye className="w-3 h-3" />
            DECLASSIFY ALL
          </button>
          {hasAnyDeclassified && (
            <button
              type="button"
              onClick={reclassifyAll}
              className="px-3 py-1.5 border border-[#232320] bg-[#EFE9D6] text-[#232320] font-mono text-[10px] font-bold uppercase tracking-wider hover:bg-[#dfd7be] cursor-pointer flex items-center gap-1.5"
            >
              <Lock className="w-3 h-3" />
              RE-CLASSIFY ALL
            </button>
          )}
        </div>
      </div>

      {/* Main Folder Sheet */}
      <div className="border-2 border-[#232320] bg-[#EFE9D6] p-5 sm:p-7 shadow-[6px_6px_0px_#232320] relative">
        {/* TOP SECRET Stamp */}
        <div className="pointer-events-none absolute top-4 right-5 border-2 border-[#A61C1C] text-[#A61C1C] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.25em] -rotate-6 opacity-85">
          TOP SECRET // EYES ONLY
        </div>

        {/* Header */}
        <div className="border-b-2 border-[#232320]/30 pb-4 mb-6 pr-36">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#232320]/70">
            INTELLIGENCE BRIEFING • {entity.city.toUpperCase()} • EST. {entity.foundedYear}
          </div>
          <h2 className="font-mono text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#232320] mt-1">
            {entity.name}
          </h2>
          <p className="font-mono text-xs text-[#232320]/80 mt-1">{entity.tagline}</p>
        </div>

        {/* Operative Cards with Paperclips & Redacted Bars */}
        <div className="mb-7">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#232320] mb-4">
            FIELD OPERATIVES — CLICK BLACK BARS TO DECLASSIFY INTEL
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {entity.members.map((member, idx) => {
              const codename =
                member.dossier?.codename ?? `AGENT-${member.numberOrCode}`;
              const clearance =
                member.dossier?.clearanceLevel ?? 'LEVEL 4';
              const secret =
                member.dossier?.redactedSecret ?? member.quote;
              const isSecretOpen = !!declassifiedIds[`secret-${member.id}`];
              const isSpecOpen = !!declassifiedIds[`spec-${member.id}`];
              const tilt = idx % 2 === 0 ? '-0.6deg' : '0.6deg';

              return (
                <div
                  key={member.id}
                  style={{ transform: `rotate(${tilt})` }}
                  className="relative border border-[#232320] bg-[#FAF6EA] p-4 shadow-[4px_4px_0px_rgba(35,35,32,0.22)]"
                >
                  {/* Paperclip Accent */}
                  <div className="absolute -top-2.5 right-4 text-[#232320]/70">
                    <Paperclip className="w-5 h-5 rotate-12" />
                  </div>

                  <div className="flex gap-4">
                    {/* Tilted Grainy Photo */}
                    <div className="w-20 h-24 shrink-0 border-2 border-[#232320] bg-white p-1 -rotate-2 shadow-sm">
                      <MemberPortrait
                        member={member}
                        category={entity.category}
                        theme="dossier"
                        className="w-full h-full"
                      />
                    </div>

                    <div className="min-w-0 flex-1 font-mono">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold bg-[#232320] text-[#E5DEC9] px-1.5 py-0.5 uppercase">
                          {codename}
                        </span>
                        <span className="text-[9px] text-[#A61C1C] font-bold">
                          {clearance}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#232320] mt-1 truncate">
                        {member.name}
                      </h3>
                      <div className="text-[11px] text-[#232320]/75 mb-2">
                        {member.role}
                      </div>

                      {/* Redacted Specialty */}
                      <div className="text-[11px] mb-2">
                        <span className="font-bold">SPECIALTY: </span>
                        <button
                          type="button"
                          onClick={() => toggleDeclassify(`spec-${member.id}`)}
                          className="inline-block text-left cursor-pointer align-middle"
                        >
                          {isSpecOpen ? (
                            <motion.span
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="bg-amber-200/70 px-1 text-[#232320] font-semibold"
                            >
                              {member.specialty}
                            </motion.span>
                          ) : (
                            <span className="inline-block bg-[#232320] text-[#232320] px-2 select-none hover:bg-[#3a3a35]">
                              ██████████████
                            </span>
                          )}
                        </button>
                      </div>

                      {/* Redacted Secret */}
                      <div className="text-[11px]">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold">CLASSIFIED NOTE:</span>
                          {isSecretOpen && (
                            <span className="text-[9px] font-bold text-emerald-800 border border-emerald-800 px-1">
                              DECLASSIFIED
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleDeclassify(`secret-${member.id}`)}
                          className="w-full text-left cursor-pointer"
                        >
                          {isSecretOpen ? (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="p-2 bg-amber-100/80 border border-[#232320]/30 text-[#232320] leading-relaxed"
                            >
                              {secret}
                            </motion.div>
                          ) : (
                            <div className="p-2 bg-[#232320] text-[#E5DEC9] text-[10px] tracking-widest hover:bg-[#3a3a35] transition-colors">
                              ████████████████████ [CLICK TO DECLASSIFY]
                            </div>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operation Notes & Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 border-t-2 border-[#232320]/30 pt-5">
          <div className="lg:col-span-7 space-y-3 font-mono text-xs">
            <div className="font-bold uppercase tracking-[0.2em] text-[#A61C1C]">
              OPERATION NOTES // ORIGIN &amp; DIRECTIVE
            </div>
            <p className="leading-relaxed text-[#232320]/90">{entity.originStory}</p>
            <div className="p-3 border border-dashed border-[#232320] bg-[#FAF6EA]">
              <span className="font-bold">DIRECTIVE: </span>
              {entity.manifesto}
            </div>
          </div>

          <div className="lg:col-span-5 font-mono text-xs">
            <div className="font-bold uppercase tracking-[0.2em] text-[#A61C1C] mb-2.5">
              INTERCEPTED TIMELINE
            </div>
            <div className="space-y-2.5">
              {entity.milestones.map((ms, idx) => (
                <div key={idx} className="border-l-2 border-[#232320] pl-3">
                  <div className="font-bold">
                    {ms.year} // {ms.title}
                  </div>
                  <div className="text-[11px] text-[#232320]/80">{ms.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
