import { Plus } from 'lucide-react';

interface NavbarProps {
  onLaunchClick: () => void;
}

export function Navbar({ onLaunchClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#F2EFE9]/20 bg-[#161513]/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="inline-flex items-baseline font-oswald text-2xl sm:text-3xl font-bold tracking-tight text-[#F2EFE9] select-none"
          >
            <span>S</span>
            <span className="relative inline-block mx-[0.5px]">
              h
              <span
                aria-hidden="true"
                className="absolute left-[-2px] right-[-2px] top-[54%] h-[3px] bg-[#D9381E] -translate-y-1/2"
              />
            </span>
            <span>YT</span>
          </a>
          <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 border-2 border-[#F2EFE9]/30 bg-[#23201C] font-mono text-[10px] font-bold tracking-widest uppercase text-[#F2EFE9]">
            MULTI-UNIVERSE SHOWCASE
          </span>
        </div>

        <button
          type="button"
          onClick={onLaunchClick}
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 border-2 border-[#F2EFE9] bg-[#F2EFE9] text-[#111111] hover:bg-[#D9381E] hover:border-[#D9381E] hover:text-white font-mono text-xs font-bold tracking-wider uppercase transition-colors shadow-[2px_2px_0px_#D9381E] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          LAUNCH YOUR STAGE
        </button>
      </div>
    </header>
  );
}
