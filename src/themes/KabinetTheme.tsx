import { useState } from 'react';
import { StageBackdrop } from '../components/StageBackdrop';
import { motion, AnimatePresence } from 'framer-motion';
import { Stamp, FileText, ChevronDown, ChevronUp, Award, RotateCcw } from 'lucide-react';
import { EntityProfile } from '../types/shyt';
import { MemberPortrait } from '../components/MemberPortrait';

interface KabinetThemeProps {
  entity: EntityProfile;
}

export function KabinetTheme({ entity }: KabinetThemeProps) {
  const [isStamped, setIsStamped] = useState(false);
  const [openFolderId, setOpenFolderId] = useState<string | null>(
    entity.members[0]?.id ?? null
  );

  return (
    <div
      className="relative w-full min-h-[620px] bg-[#F4EFE6] text-[#162447] p-4 sm:p-8 select-none overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(rgba(22,36,71,0.05) 1px, transparent 0)',
        backgroundSize: '18px 18px',
      }}
    >
      <StageBackdrop variant="kabinet" watermark="SEKRETARIAT" archiveCode={`SK // ${entity.foundedYear}-SHYT`} />
      {/* Double-Ruled Kop Surat Frame */}
      <div className="relative border-4 border-double border-[#162447] p-5 sm:p-8 bg-[#FAF7F0] shadow-[6px_6px_0px_rgba(22,36,71,0.18)]">
        {/* Official DISAHKAN Crimson Stamp */}
        <AnimatePresence>
          {isStamped && (
            <motion.div
              initial={{ scale: 2.2, opacity: 0, rotate: -22 }}
              animate={{ scale: 1, opacity: 0.92, rotate: -12 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              className="pointer-events-none absolute top-6 right-6 sm:top-8 sm:right-10 z-30 w-36 h-36 sm:w-40 sm:h-40 rounded-full border-4 border-[#A61C1C] flex flex-col items-center justify-center text-center p-2 text-[#A61C1C] bg-[#FAF7F0]/70"
              style={{
                boxShadow: 'inset 0 0 0 2px #A61C1C',
              }}
            >
              <span className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase">
                ARSIP NEGARA 2026
              </span>
              <span className="font-oswald text-2xl sm:text-3xl font-bold tracking-wider uppercase border-y-2 border-[#A61C1C] my-1 px-2">
                DISAHKAN
              </span>
              <span className="font-mono text-[8px] font-bold uppercase tracking-widest">
                LEMBARAN RESMI
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Kop Surat Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b-4 border-double border-[#162447] pb-5 mb-6">
          <div className="flex items-start gap-4">
            {/* Geometric State Emblem */}
            <div className="w-14 h-14 shrink-0 border-2 border-[#162447] bg-[#162447] text-[#F4EFE6] flex items-center justify-center font-instrument text-2xl font-bold">
              §
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#A61C1C] font-bold">
                LEMBARAN NEGARA &amp; MANDAT // {entity.city.toUpperCase()}
              </div>
              <h2 className="font-instrument text-3xl sm:text-4xl font-bold text-[#162447] leading-tight">
                {entity.name}
              </h2>
              <p className="font-mono text-xs text-[#162447]/75 mt-1">
                NOMOR REGISTRASI: {entity.slug.toUpperCase()}-{entity.foundedYear} • {entity.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-center">
            {!isStamped ? (
              <button
                type="button"
                onClick={() => setIsStamped(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#A61C1C] text-white font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#162447] shadow-[3px_3px_0px_#162447] hover:translate-x-[1px] hover:translate-y-[1px] transition-transform cursor-pointer"
              >
                <Stamp className="w-4 h-4" />
                BUBUHKAN STEMPEL RESMI
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsStamped(false)}
                className="flex items-center gap-1.5 px-3 py-2 bg-[#F4EFE6] text-[#162447] font-mono text-[11px] font-bold uppercase border-2 border-[#162447] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                CABUT STEMPEL
              </button>
            )}
          </div>
        </div>

        {/* Mandat & Origin Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-7">
          <div className="lg:col-span-7 border border-[#162447]/30 bg-[#F4EFE6]/70 p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A61C1C] font-bold mb-1.5">
              PASAL 01 — MANDAT &amp; SEJARAH PENDIRIAN
            </div>
            <p className="font-instrument text-lg leading-relaxed text-[#162447]">
              {entity.originStory}
            </p>
            <div className="mt-3 pt-3 border-t border-[#162447]/20 font-mono text-xs text-[#162447]/80">
              GARIS BESAR HALUAN: “{entity.manifesto}”
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#162447]/30 bg-[#F4EFE6]/70 p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A61C1C] font-bold mb-2.5 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              PIAGAM PENGHARGAAN
            </div>
            <div className="space-y-2.5">
              {entity.achievements.map((ach, idx) => (
                <div key={idx} className="border-b border-[#162447]/15 pb-2 last:border-b-0 last:pb-0">
                  <div className="font-mono text-xs font-bold text-[#162447]">
                    [{ach.year}] {ach.title}
                  </div>
                  <div className="font-mono text-[10px] text-[#162447]/70">
                    {ach.issuer} — {ach.badge}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dewan Menteri & Eksekutif — Interactive SK Folders */}
        <div className="mb-7">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#162447] mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#A61C1C]" />
            DEWAN MENTERI &amp; EKSEKUTIF — KLIK UNTUK MEMBUKA BERKAS SK
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {entity.members.map((member) => {
              const isOpen = openFolderId === member.id;
              const ministryTitle = member.kabinet?.ministryTitle ?? member.role;
              const skNumber =
                member.kabinet?.skNumber ?? `SK-${entity.foundedYear}/${member.numberOrCode}`;
              const mandate = member.kabinet?.mandate ?? member.specialty;

              return (
                <div
                  key={member.id}
                  className="border-2 border-[#162447] bg-[#F4EFE6] transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFolderId(isOpen ? null : member.id)}
                    className="w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#EAE2D3] cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-14 shrink-0 border border-[#162447] overflow-hidden">
                        <MemberPortrait
                          member={member}
                          category={entity.category}
                          theme="kabinet"
                          className="w-full h-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] font-bold text-[#A61C1C] uppercase truncate">
                          {skNumber}
                        </div>
                        <div className="font-instrument text-xl font-bold text-[#162447] leading-tight truncate">
                          {member.name}
                        </div>
                        <div className="font-mono text-[11px] text-[#162447]/75 truncate">
                          {ministryTitle}
                        </div>
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-[#162447]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-[#162447]" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden border-t border-[#162447]/30 bg-[#FAF7F0]"
                      >
                        <div className="p-3.5 space-y-2 font-mono text-xs">
                          <div>
                            <span className="font-bold text-[#A61C1C]">MANDAT RESMI: </span>
                            <span className="text-[#162447]">{mandate}</span>
                          </div>
                          <p className="font-sans text-xs text-[#162447]/85 leading-relaxed">
                            {member.bio}
                          </p>
                          <div className="pt-1 text-[11px] italic text-[#162447]/75">
                            “{member.quote}”
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Arsip Kronologi */}
        <div className="border-t-2 border-[#162447] pt-4">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#A61C1C] mb-3">
            ARSIP KRONOLOGI NEGARA
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {entity.milestones.map((ms, idx) => (
              <div key={idx} className="border border-[#162447]/30 bg-[#F4EFE6] p-3">
                <div className="font-mono text-xs font-bold text-[#162447]">
                  {ms.year} — {ms.title}
                </div>
                <p className="text-xs text-[#162447]/80 mt-1">{ms.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
