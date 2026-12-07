import { useState } from 'react';
import { StageBackdrop } from '../components/StageBackdrop';
import { Radio, Activity, Rocket, Terminal } from 'lucide-react';
import { EntityProfile } from '../types/shyt';
import { MemberPortrait } from '../components/MemberPortrait';

interface MissionControlThemeProps {
  entity: EntityProfile;
}

export function MissionControlTheme({ entity }: MissionControlThemeProps) {
  const [activePhase, setActivePhase] = useState<number>(0);

  const assignedMember =
    entity.members[activePhase % entity.members.length] ?? entity.members[0];

  const telemetryMetrics = [
    { label: 'ORBITAL_SYNC', value: '99.94%', status: 'NOMINAL' },
    { label: 'PAYLOAD_MASS', value: `${142 + activePhase * 38} KG`, status: 'LOCKED' },
    { label: 'DOWNLINK_RATE', value: `${480 + activePhase * 120} MBPS`, status: 'ACTIVE' },
  ];

  return (
    <div
      className="relative w-full min-h-[620px] bg-[#0F172A] text-[#E2E8F0] p-4 sm:p-7 select-none overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(rgba(16,185,129,0.08) 1px, transparent 0)',
        backgroundSize: '20px 20px',
      }}
    >
      <StageBackdrop variant="mission-control" watermark="TELEMETRY" archiveCode={`OPS // ${entity.slug.toUpperCase()}`} />
      {/* Top Telemetry Masthead */}
      <div className="border border-[#334155] bg-[#0B1120] p-4 sm:p-5 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#10B981]">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            MISSION CONTROL // {entity.city.toUpperCase()} • T+{entity.foundedYear}
          </div>
          <h2 className="font-mono text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mt-1">
            {entity.name}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-1">
            {entity.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-[11px]">
          <span className="px-2.5 py-1 border border-[#10B981]/50 bg-[#10B981]/10 text-[#10B981]">
            SYS: NOMINAL
          </span>
          <span className="px-2.5 py-1 border border-[#F59E0B]/50 bg-[#F59E0B]/10 text-[#F59E0B]">
            CREW: {entity.members.length} ON DUTY
          </span>
        </div>
      </div>

      {/* Interactive Flight Plan Node Track (3 Services) */}
      <div className="mb-6">
        <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B] mb-3 flex items-center gap-2">
          <Rocket className="w-4 h-4" />
          FLIGHT PLAN &amp; PAYLOADS — SELECT PHASE TO INSPECT TELEMETRY
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {entity.servicesOrFocus.map((service, idx) => {
            const isActive = activePhase === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActivePhase(idx)}
                className={`text-left p-4 border-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#10B981] bg-[#10B981]/10'
                    : 'border-[#334155] bg-[#0B1120] hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] mb-1.5">
                  <span className={isActive ? 'text-[#10B981] font-bold' : 'text-slate-400'}>
                    PHASE 0{idx + 1}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 ${
                      isActive ? 'bg-[#10B981] text-[#0F172A] font-bold' : 'bg-[#1E293B] text-slate-400'
                    }`}
                  >
                    {isActive ? 'ACTIVE' : 'STANDBY'}
                  </span>
                </div>
                <div className="font-mono text-sm font-bold text-white uppercase">
                  {service}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Telemetry Diagnostic Readout + Crew on Duty */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
        <div className="lg:col-span-7 border border-[#334155] bg-[#0B1120] p-4">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            TELEMETRY DIAGNOSTIC READOUT // PHASE 0{activePhase + 1}
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {telemetryMetrics.map((m, i) => (
              <div key={i} className="border border-[#334155] bg-[#0F172A] p-2.5 font-mono">
                <div className="text-[9px] text-slate-400">{m.label}</div>
                <div className="text-sm sm:text-base font-bold text-white mt-0.5">{m.value}</div>
                <div className="text-[9px] text-[#10B981]">{m.status}</div>
              </div>
            ))}
          </div>
          <div className="border-t border-[#334155] pt-3 font-mono text-xs text-slate-300 leading-relaxed">
            <span className="text-[#F59E0B] font-bold">MISSION BRIEF: </span>
            {entity.originStory}
          </div>
        </div>

        {assignedMember && (
          <div className="lg:col-span-5 border border-[#10B981]/60 bg-[#0B1120] p-4">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F59E0B] mb-3">
              STATION OFFICER ON DUTY
            </div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className="w-14 h-14 shrink-0 border border-[#10B981] overflow-hidden">
                <MemberPortrait
                  member={assignedMember}
                  category={entity.category}
                  theme="mission-control"
                  className="w-full h-full"
                />
              </div>
              <div className="min-w-0 font-mono">
                <div className="text-[10px] text-[#10B981] font-bold">
                  CALLSIGN: {assignedMember.missionControl?.callsign ?? assignedMember.numberOrCode}
                </div>
                <div className="text-base font-bold text-white truncate">
                  {assignedMember.name}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {assignedMember.missionControl?.station ?? assignedMember.role}
                </div>
              </div>
            </div>
            <p className="font-sans text-xs text-slate-300 leading-relaxed border-t border-[#334155] pt-2.5">
              “{assignedMember.quote}”
            </p>
          </div>
        )}
      </div>

      {/* Cockpit & Ground Crew Roster + Mission Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 border border-[#334155] bg-[#0B1120] p-4">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">
            COCKPIT &amp; GROUND CREW
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {entity.members.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 border border-[#334155] bg-[#0F172A] p-2.5"
              >
                <div className="w-10 h-10 shrink-0 border border-[#334155] overflow-hidden">
                  <MemberPortrait
                    member={member}
                    category={entity.category}
                    theme="mission-control"
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0 font-mono">
                  <div className="text-[10px] text-[#10B981] font-bold truncate">
                    {member.missionControl?.callsign ?? member.numberOrCode}
                  </div>
                  <div className="text-xs font-bold text-white truncate">{member.name}</div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {member.missionControl?.station ?? member.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 border border-[#334155] bg-[#0B1120] p-4">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F59E0B] mb-3 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            MISSION LOG
          </div>
          <div className="space-y-2.5 font-mono text-xs">
            {entity.milestones.map((ms, idx) => (
              <div key={idx} className="border-l-2 border-[#10B981] pl-3">
                <div className="text-white font-bold">
                  [{ms.year}] {ms.title}
                </div>
                <div className="text-[11px] text-slate-400">{ms.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
