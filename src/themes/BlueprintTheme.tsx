import { useState } from 'react';
import { StageBackdrop } from '../components/StageBackdrop';
import { Compass, Layers, CheckCircle2, Cpu } from 'lucide-react';
import { EntityProfile } from '../types/shyt';
import { MemberPortrait } from '../components/MemberPortrait';

interface BlueprintThemeProps {
  entity: EntityProfile;
}

export function BlueprintTheme({ entity }: BlueprintThemeProps) {
  const [isWireframe, setIsWireframe] = useState(false);

  const bgColor = isWireframe ? 'bg-[#0A2540]' : 'bg-[#EEF3F8]';
  const textColor = isWireframe ? 'text-[#E0F2FE]' : 'text-[#0F172A]';
  const accentColor = isWireframe ? 'text-[#38BDF8]' : 'text-[#0047AB]';
  const borderColor = isWireframe ? 'border-[#38BDF8]/50' : 'border-[#0047AB]/40';
  const gridLineColor = isWireframe
    ? 'rgba(56, 189, 248, 0.14)'
    : 'rgba(203, 213, 225, 0.85)';

  return (
    <div
      className={`relative w-full min-h-[620px] ${bgColor} ${textColor} p-4 sm:p-8 transition-colors duration-300 select-none overflow-hidden`}
      style={{
        backgroundImage: `linear-gradient(to right, ${gridLineColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridLineColor} 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }}
    >
      <StageBackdrop variant="blueprint" watermark="SCHEMATIC" archiveCode={`DWG // ${entity.slug.toUpperCase()}`} />
      {/* Coordinate Axes Overlay in Wireframe Mode */}
      {isWireframe && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-4 right-4 flex justify-between font-mono text-[9px] text-[#38BDF8]/60"
        >
          <span>X: 000.00</span>
          <span>X: 480.00</span>
          <span>X: 960.00</span>
        </div>
      )}

      {/* Technical Title Block & Hardware Switch */}
      <div
        className={`border-2 ${borderColor} p-4 sm:p-6 mb-6 ${
          isWireframe ? 'bg-[#0A2540]/85' : 'bg-white/80'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className={`font-mono text-[10px] uppercase tracking-[0.25em] ${accentColor} font-bold`}>
              FIG. 01 // SCALE 1:1 // REV. B — {entity.city.toUpperCase()}
            </div>
            <h2 className="font-mono text-2xl sm:text-4xl font-bold uppercase tracking-tight mt-1">
              {entity.name}
            </h2>
            <p className="font-sans text-sm opacity-80 mt-1">{entity.tagline}</p>
          </div>

          {/* Hardware Toggle Switch */}
          <div className="flex items-center gap-2 self-start lg:self-center">
            <button
              type="button"
              onClick={() => setIsWireframe(false)}
              className={`px-3 py-2 font-mono text-[11px] font-bold uppercase border-2 cursor-pointer transition-colors ${
                !isWireframe
                  ? 'bg-[#0047AB] text-white border-[#0047AB]'
                  : 'bg-transparent text-[#38BDF8] border-[#38BDF8]/40'
              }`}
            >
              VIEW: RENDERED
            </button>
            <button
              type="button"
              onClick={() => setIsWireframe(true)}
              className={`px-3 py-2 font-mono text-[11px] font-bold uppercase border-2 cursor-pointer transition-colors ${
                isWireframe
                  ? 'bg-[#38BDF8] text-[#0A2540] border-[#38BDF8]'
                  : 'bg-transparent text-[#0047AB] border-[#0047AB]/40'
              }`}
            >
              VIEW: CAD WIREFRAME
            </button>
          </div>
        </div>
      </div>

      {/* System Architecture (Services / Focus) */}
      <div className="mb-7">
        <div className={`font-mono text-xs font-bold uppercase tracking-[0.2em] ${accentColor} mb-3 flex items-center gap-2`}>
          <Layers className="w-4 h-4" />
          SYSTEM ARCHITECTURE // CORE MODULES
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {entity.servicesOrFocus.map((service, idx) => (
            <div
              key={idx}
              className={`relative border-2 ${borderColor} p-4 ${
                isWireframe ? 'bg-[#0A2540]/70 border-dashed' : 'bg-white/85'
              }`}
            >
              <div className={`font-mono text-[10px] font-bold ${accentColor} mb-1`}>
                NODE_0{idx + 1} {isWireframe ? '// [128mm x 64mm]' : ''}
              </div>
              <div className="font-mono text-sm font-bold uppercase">{service}</div>
              {isWireframe && (
                <div className="mt-2 font-mono text-[9px] text-[#38BDF8]/80">
                  TOLERANCE: ±0.02mm • STATUS: VERIFIED
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lead Architects */}
      <div className="mb-7">
        <div className={`font-mono text-xs font-bold uppercase tracking-[0.2em] ${accentColor} mb-3 flex items-center gap-2`}>
          <Cpu className="w-4 h-4" />
          LEAD ARCHITECTS // PERSONNEL SCHEMATIC
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {entity.members.map((member) => {
            const archTitle = member.blueprint?.architectTitle ?? member.role;
            const modCode = member.blueprint?.moduleCode ?? member.numberOrCode;
            return (
              <div
                key={member.id}
                className={`border-2 ${borderColor} p-3.5 ${
                  isWireframe ? 'bg-[#0A2540]/80' : 'bg-white/90'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 shrink-0 border ${borderColor} overflow-hidden`}>
                    <MemberPortrait
                      member={member}
                      category={entity.category}
                      theme="blueprint"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className={`font-mono text-[10px] font-bold ${accentColor} truncate`}>
                      {modCode}
                    </div>
                    <div className="font-mono text-sm font-bold truncate">{member.name}</div>
                    <div className="font-sans text-[11px] opacity-75 truncate">{archTitle}</div>
                  </div>
                </div>
                <p className="font-sans text-xs opacity-85 leading-relaxed mb-2">
                  {member.blueprint?.specNote ?? member.specialty}
                </p>
                {isWireframe && (
                  <div className="font-mono text-[9px] text-[#38BDF8] border-t border-[#38BDF8]/30 pt-1.5">
                    VECTOR_ID: {member.id.toUpperCase()}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Verified Benchmarks & Origin Spec */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div
          className={`lg:col-span-7 border-2 ${borderColor} p-4 ${
            isWireframe ? 'bg-[#0A2540]/80' : 'bg-white/85'
          }`}
        >
          <div className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${accentColor} mb-2 flex items-center gap-1.5`}>
            <Compass className="w-3.5 h-3.5" />
            DESIGN SPECIFICATION // ORIGIN
          </div>
          <p className="font-sans text-sm leading-relaxed opacity-90">{entity.originStory}</p>
          <div className={`mt-3 pt-2 border-t ${borderColor} font-mono text-xs ${accentColor}`}>
            CORE PRINCIPLE: {entity.manifesto}
          </div>
        </div>

        <div
          className={`lg:col-span-5 border-2 ${borderColor} p-4 ${
            isWireframe ? 'bg-[#0A2540]/80' : 'bg-white/85'
          }`}
        >
          <div className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${accentColor} mb-2.5 flex items-center gap-1.5`}>
            <CheckCircle2 className="w-3.5 h-3.5" />
            VERIFIED BENCHMARKS
          </div>
          <div className="space-y-2">
            {entity.achievements.map((ach, idx) => (
              <div key={idx} className={`border-b ${borderColor} pb-2 last:border-b-0 last:pb-0`}>
                <div className="font-mono text-xs font-bold">
                  [{ach.year}] {ach.title}
                </div>
                <div className="font-mono text-[10px] opacity-75">
                  {ach.issuer} • {ach.badge}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
