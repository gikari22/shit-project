import { Layers, Sparkles, Share2 } from 'lucide-react';

const STEPS = [
  {
    step: 'STEP 01',
    title: 'Input Identitas Tim',
    subtitle: 'ONE SOURCE OF TRUTH',
    desc: 'Masukkan nama tim, kota, manifesto, dan 3–4 anggota inti. Sistem otomatis menghasilkan potret unik & metadata untuk semua tema.',
    icon: Layers,
    tilt: '-rotate-[0.7deg]',
    accent: 'bg-[#D9381E] text-white',
  },
  {
    step: 'STEP 02',
    title: 'Pilih Universe Playable',
    subtitle: '8 ART DIRECTIONS',
    desc: 'Ubah satu profil tim menjadi kemasan TCG foil, papan taktik stadion, lembaran kabinet, hingga broadsheet editorial Swiss dalam satu klik.',
    icon: Sparkles,
    tilt: 'rotate-[0.5deg]',
    accent: 'bg-[#111111] text-[#F8F7F4]',
  },
  {
    step: 'STEP 03',
    title: 'Bagikan Layar Penuh',
    subtitle: 'WATCH & PLAY',
    desc: 'Buka mode Fullscreen (100vw × 100vh) atau bagikan tautan interaktif agar pengunjung langsung bermain, bukan sekadar membaca teks pasif.',
    icon: Share2,
    tilt: '-rotate-[0.5deg]',
    accent: 'bg-amber-300 text-[#111111]',
  },
];

export function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="border-t-2 border-[#F2EFE9]/20 pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9381E] mb-2">
              HOW IT WORKS // 01 → 03
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F2EFE9]">
              From plain bio to playable world.
            </h2>
          </div>
          <span className="inline-block px-2.5 py-1 border-2 border-[#F2EFE9] bg-[#F2EFE9] font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111] shadow-[3px_3px_0px_#D9381E]">
            ZERO TEMPLATES // PURE CRAFT
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`border-2 border-[#111111] bg-[#F8F7F4] p-6 shadow-[4px_4px_0px_#D9381E] ${item.tilt} transition-transform hover:rotate-0`}
              >
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-dashed border-[#111111]/25">
                  <span
                    className={`px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase ${item.accent}`}
                  >
                    {item.step}
                  </span>
                  <Icon className="w-4 h-4 text-[#111111]" />
                </div>

                <div className="font-mono text-[10px] font-bold tracking-widest text-[#D9381E] uppercase mb-1">
                  {item.subtitle}
                </div>
                <h3 className="font-oswald text-2xl font-bold uppercase text-[#111111] mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-[#111111]/80 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}