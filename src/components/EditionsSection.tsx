const EDITIONS = [
  {
    name: 'FREE',
    price: 'Rp 0',
    tagline: 'Untuk skuad, band, atau komunitas yang baru memulai.',
    features: [
      'Akses template universe inti',
      'Hingga 5 kartu profil anggota',
      'Subdomain shyt.press/nama-tim',
      'Shareable stage link',
    ],
    highlight: false,
  },
  {
    name: 'PRO',
    price: 'Rp 99K / bln',
    tagline: 'Untuk tim & studio yang ingin tampil maksimal.',
    features: [
      'Semua 8 universe interaktif penuh',
      'Anggota & milestone tak terbatas',
      'Custom domain (about.timkamu.com)',
      'Analitik interaksi pengunjung',
    ],
    highlight: true,
  },
  {
    name: 'CUSTOM',
    price: 'Bespoke',
    tagline: 'Untuk brand, agensi, atau kampanye peluncuran khusus.',
    features: [
      'Art direction & universe kustom',
      'Integrasi data API / CMS internal',
      'Onboarding & kurasi cerita tim',
      'Dukungan prioritas',
    ],
    highlight: false,
  },
];

export function EditionsSection() {
  return (
    <footer className="border-t-2 border-[#111111] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9381E] mb-2">
            EDITIONS &amp; PRICING
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#111111]">
            Choose your stage edition.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDITIONS.map((tier) => (
            <div
              key={tier.name}
              className={`border-2 border-[#111111] p-6 flex flex-col justify-between ${
                tier.highlight
                  ? 'bg-[#111111] text-[#F8F7F4] shadow-[4px_4px_0px_#D9381E]'
                  : 'bg-[#F8F7F4] text-[#111111] shadow-[4px_4px_0px_#111111]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">
                    {tier.name}
                  </span>
                  <span className="font-oswald text-2xl font-bold">{tier.price}</span>
                </div>
                <p
                  className={`text-sm mb-5 ${
                    tier.highlight ? 'text-slate-300' : 'text-[#111111]/75'
                  }`}
                >
                  {tier.tagline}
                </p>
                <ul className="space-y-2 text-sm">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="font-mono text-[#D9381E] font-bold">→</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-[#111111]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#111111]/65">
          <span>© 2026 Sh̵YT — Every Team Has a Story.</span>
          <span>BUILT FOR PLAYABLE DIGITAL STORYTELLING</span>
        </div>
      </div>
    </footer>
  );
}
