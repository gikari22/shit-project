import { useState } from 'react';
import { StageBackdrop } from '../components/StageBackdrop';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Newspaper, Ticket } from 'lucide-react';
import { EntityProfile } from '../types/shyt';
import { MemberPortrait } from '../components/MemberPortrait';

interface BusinessPressThemeProps {
  entity: EntityProfile;
}

type ChapterId = 'cover' | 'leadership' | 'chronology' | 'press-pass';

const CHAPTERS: { id: ChapterId; label: string }[] = [
  { id: 'cover', label: '01 COVER STORY' },
  { id: 'leadership', label: '02 LEADERSHIP' },
  { id: 'chronology', label: '03 CHRONOLOGY' },
  { id: 'press-pass', label: '04 PRESS PASS' },
];

export function BusinessPressTheme({ entity }: BusinessPressThemeProps) {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('cover');
  const [copied, setCopied] = useState(false);

  const pressUrl = `https://shyt.press/${entity.slug}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(pressUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const firstChar = entity.originStory.charAt(0);
  const restOrigin = entity.originStory.slice(1);

  return (
    <div className="relative w-full min-h-[620px] bg-[#F6F4EF] text-[#121212] p-5 sm:p-8 select-none overflow-hidden">
      <StageBackdrop variant="business-press" watermark="BROADSHEET" archiveCode={`EDITION // ${entity.foundedYear}`} />
      {/* Newspaper Masthead */}
      <div className="border-y-2 border-[#121212] py-4 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#121212]/70 mb-2">
          <span className="flex items-center gap-1.5">
            <Newspaper className="w-3.5 h-3.5 text-[#D9381E]" />
            SWISS EDITORIAL BROADSHEET
          </span>
          <span>
            {entity.city.toUpperCase()} • EST. {entity.foundedYear} • VOL. 26
          </span>
        </div>
        <h2 className="font-instrument text-4xl sm:text-5xl font-bold tracking-tight text-[#121212] leading-none">
          {entity.name}
        </h2>
        <p className="font-instrument italic text-lg text-[#D9381E] mt-1.5">
          {entity.tagline}
        </p>
      </div>

      {/* 4 Interactive Chapters Navigation */}
      <div className="flex flex-wrap gap-4 sm:gap-7 border-b border-[#121212]/25 pb-2.5 mb-6">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setActiveChapter(ch.id)}
              className={`relative pb-2 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                isActive ? 'text-[#D9381E]' : 'text-[#121212]/65 hover:text-[#121212]'
              }`}
            >
              {ch.label}
              {isActive && (
                <motion.div
                  layoutId="press-chapter-underline"
                  className="absolute left-0 right-0 -bottom-[11px] h-[2px] bg-[#D9381E]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Chapter Content */}
      <AnimatePresence mode="wait">
        {activeChapter === 'cover' && (
          <motion.div
            key="cover"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-7 border-r-0 lg:border-r border-[#121212]/20 lg:pr-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D9381E] font-bold mb-2">
                FEATURED DISPATCH
              </div>
              <p className="font-instrument text-xl sm:text-2xl leading-relaxed text-[#121212]">
                <span className="float-left font-instrument text-6xl font-bold leading-[0.8] mr-3 mt-1 text-[#D9381E]">
                  {firstChar}
                </span>
                {restOrigin}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="border-t-2 border-[#121212] pt-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#121212]/70 mb-1.5">
                  EDITORIAL MANIFESTO
                </div>
                <blockquote className="font-instrument italic text-xl text-[#121212]">
                  “{entity.manifesto}”
                </blockquote>
              </div>

              <div className="border-t border-[#121212]/25 pt-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#121212]/70 mb-2">
                  CORE PILLARS
                </div>
                <ul className="space-y-1.5 font-mono text-xs">
                  {entity.servicesOrFocus.map((s, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-[#D9381E] font-bold">0{i + 1}.</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {activeChapter === 'leadership' && (
          <motion.div
            key="leadership"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {entity.members.map((member) => (
              <div
                key={member.id}
                className="border-t-2 border-[#121212] pt-3 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/5] w-full border border-[#121212]/30 overflow-hidden mb-3">
                    <MemberPortrait
                      member={member}
                      category={entity.category}
                      theme="business-press"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="font-mono text-[10px] text-[#D9381E] font-bold uppercase">
                    {member.numberOrCode}
                  </div>
                  <h3 className="font-instrument text-2xl font-bold text-[#121212] leading-tight">
                    {member.name}
                  </h3>
                  <div className="font-mono text-[11px] text-[#121212]/70 mb-2">
                    {member.role}
                  </div>
                  <p className="font-sans text-xs text-[#121212]/85 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
                <p className="font-instrument italic text-sm text-[#121212]/80 border-t border-[#121212]/20 mt-3 pt-2">
                  “{member.quote}”
                </p>
              </div>
            ))}
          </motion.div>
        )}

        {activeChapter === 'chronology' && (
          <motion.div
            key="chronology"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {entity.milestones.map((ms, idx) => (
                <div key={idx} className="border-t-2 border-[#121212] pt-3">
                  <div className="font-mono text-xs font-bold text-[#D9381E]">
                    {ms.year}
                  </div>
                  <h3 className="font-instrument text-2xl font-bold text-[#121212] mt-1">
                    {ms.title}
                  </h3>
                  <p className="font-sans text-xs text-[#121212]/85 mt-2 leading-relaxed">
                    {ms.description}
                  </p>
                  <div className="font-mono text-[10px] text-[#121212]/60 mt-2">
                    NOTE: {ms.footnote}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#121212]/25 pt-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#121212]/70 mb-2.5">
                HONORS &amp; CITATIONS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {entity.achievements.map((ach, i) => (
                  <div key={i} className="font-mono text-xs border-l-2 border-[#D9381E] pl-3">
                    <span className="font-bold">[{ach.year}] {ach.title}</span> — {ach.issuer}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeChapter === 'press-pass' && (
          <motion.div
            key="press-pass"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="max-w-xl mx-auto py-4"
          >
            <div className="border-2 border-[#121212] bg-[#FAF8F4] p-6 shadow-[6px_6px_0px_#121212] relative">
              <div className="flex items-center justify-between border-b border-dashed border-[#121212] pb-3 mb-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#D9381E]">
                  <Ticket className="w-4 h-4" />
                  OFFICIAL PRESS PASS
                </div>
                <span className="font-mono text-[10px] bg-[#121212] text-[#F6F4EF] px-2 py-0.5">
                  ALL ACCESS
                </span>
              </div>

              <h3 className="font-instrument text-3xl font-bold text-[#121212]">
                {entity.name}
              </h3>
              <p className="font-mono text-xs text-[#121212]/70 mt-1 mb-5">
                {entity.city} • {entity.categoryLabel}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex-1 px-3 py-2 bg-[#F6F4EF] border border-[#121212] font-mono text-xs truncate">
                  {pressUrl}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-4 py-2 bg-[#121212] text-[#F6F4EF] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#D9381E] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      COPY LINK
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
