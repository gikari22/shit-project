const MARQUEE_ITEMS = [
  '🃏 TCG BOOSTER PACK',
  '🏟️ MATCHDAY TACTICAL',
  '🎬 ENSEMBLE CAST',
  '🏛️ KABINET PEMERINTAH',
  '🕵️ CLASSIFIED DOSSIER',
  '📐 THE BLUEPRINT',
  '🚀 MISSION CONTROL',
  '📰 BUSINESS PRESS',
];

export function EditorialMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="8 Playable Universes"
      className="border-y-2 border-[#111111] bg-[#111111] text-[#F8F7F4] py-2.5 overflow-hidden select-none mb-8"
    >
      <div className="animate-shyt-marquee items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center gap-8 shrink-0">
            <span className="font-mono text-xs font-bold tracking-[0.18em] uppercase whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#D9381E] font-mono text-xs font-bold">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
