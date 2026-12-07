import { EntityCategory, EntityProfile, MemberDossier } from '../types/shyt';

export function getMemberAvatar(member: MemberDossier, category: EntityCategory): string {
  if (member.avatarUrl && member.avatarUrl.trim().length > 0) {
    return member.avatarUrl.trim();
  }
  const style = category === 'company' ? 'micah' : 'notionists';
  return `https://api.dicebear.com/9.x/${style}/svg?seed=${encodeURIComponent(member.name)}`;
}

// Formasi Sepak Bola 4-3-3 (11 Pemain Inti: Attack -> Mid -> Def -> GK)
const FOOTBALL_433_SLOTS: Array<[number, number, string]> = [
  [50, 16, 'ST'],   // 01: Striker
  [22, 24, 'LW'],   // 02: Left Wing
  [78, 24, 'RW'],   // 03: Right Wing
  [50, 46, 'CAM'],  // 04: Attacking Mid
  [30, 42, 'LCM'],  // 05: Left Center Mid
  [70, 42, 'RCM'],  // 06: Right Center Mid
  [18, 66, 'LB'],   // 07: Left Back
  [82, 66, 'RB'],   // 08: Right Back
  [39, 68, 'LCB'],  // 09: Left Center Back
  [61, 68, 'RCB'],  // 10: Right Center Back
  [50, 88, 'GK'],   // 11: Goalkeeper
];

const ELEMENTS: Array<'EMBER' | 'VOLT' | 'AETHER' | 'TERRA'> = [
  'VOLT',
  'AETHER',
  'EMBER',
  'TERRA',
];

function getRarityForIndex(idx: number): 'COMMON' | 'RARE' | 'SUPER RARE' | 'ULTRA HOLO' {
  if (idx === 0) return 'ULTRA HOLO';
  if (idx <= 2) return 'SUPER RARE';
  if (idx <= 6) return 'RARE';
  return 'COMMON';
}

function resolvePitchCoordinate(idx: number, total: number): { x: number; y: number; code: string } {
  // 1. Jika anggota ke-12 ke atas (index >= 11): parkir berjajar di garis pinggir kanan (Bench sementara)
  if (idx >= 11) {
    const benchIdx = idx - 11;
    const benchY = Math.min(90, 16 + benchIdx * 12);
    return { x: 93, y: benchY, code: `SUB${benchIdx + 1}` };
  }

  // 2. Formasi khusus untuk skuad kecil (3 - 6 orang) agar tetap seimbang di tengah lapangan
  if (total === 3) {
    const f3: Array<[number, number, string]> = [
      [50, 24, 'ST'],
      [26, 62, 'LCM'],
      [74, 62, 'RCM'],
    ];
    return { x: f3[idx][0], y: f3[idx][1], code: f3[idx][2] };
  }

  if (total === 4) {
    const f4: Array<[number, number, string]> = [
      [50, 20, 'ST'],
      [24, 48, 'LW'],
      [76, 48, 'RW'],
      [50, 76, 'CB'],
    ];
    return { x: f4[idx][0], y: f4[idx][1], code: f4[idx][2] };
  }

  if (total === 6) {
    // Formasi 2-3-1 (untuk Karsa Lab)
    const f6: Array<[number, number, string]> = [
      [50, 18, 'ST'],
      [22, 44, 'LW'],
      [50, 46, 'CAM'],
      [78, 44, 'RW'],
      [34, 74, 'LCB'],
      [66, 74, 'RCB'],
    ];
    return { x: f6[idx][0], y: f6[idx][1], code: f6[idx][2] };
  }

  if (total === 8) {
    // Formasi 3-3-2 (untuk Bandung Wolves)
    const f8: Array<[number, number, string]> = [
      [50, 18, 'ST'],
      [22, 28, 'LW'],
      [78, 28, 'RW'],
      [26, 52, 'LM'],
      [50, 50, 'CM'],
      [74, 52, 'RM'],
      [34, 76, 'LCB'],
      [66, 76, 'RCB'],
    ];
    return { x: f8[idx][0], y: f8[idx][1], code: f8[idx][2] };
  }

  // 3. Default untuk 5, 7, 9, 10, 11+ pemain: ikuti urutan slot 4-3-3
  const slot = FOOTBALL_433_SLOTS[idx];
  return { x: slot[0], y: slot[1], code: slot[2] };
}

function adaptMember(member: MemberDossier, idx: number, total: number): MemberDossier {
  const avgStat =
    member.stats.reduce((sum, item) => sum + item.value, 0) / Math.max(member.stats.length, 1);
  const firstName = member.name.trim().split(' ')[0]?.toUpperCase() || `UNIT${idx + 1}`;
  const serialPad = String(idx + 1).padStart(2, '0');
  const pitchSlot = resolvePitchCoordinate(idx, total);

  return {
    ...member,
    tcg: member.tcg ?? {
      rarity: getRarityForIndex(idx),
      element: ELEMENTS[idx % ELEMENTS.length],
      skillName: `${member.specialty} Mastery`,
      skillDesc: member.bio || `Mengaktifkan keahlian khusus ${member.specialty} untuk tim.`,
      power: Math.round(avgStat * 10),
    },
    // Selalu gunakan koordinat terpola agar anti-tabrakan di semua ukuran tim
    matchday: {
      positionCode: member.matchday?.positionCode ?? pitchSlot.code,
      pitchX: pitchSlot.x,
      pitchY: pitchSlot.y,
    },
    kabinet: member.kabinet ?? {
      ministryTitle: `Kementerian Urusan ${member.specialty}`,
      skNumber: `${serialPad}/SK-SHYT/2026`,
      mandate: member.bio,
    },
    dossier: member.dossier ?? {
      codename: `AGENT ${firstName}-${serialPad}`,
      clearanceLevel: idx === 0 ? 'LEVEL 5 // OMEGA' : 'LEVEL 4',
      redactedSecret: member.quote,
    },
    blueprint: member.blueprint ?? {
      architectTitle: member.role,
      moduleCode: `MOD-${serialPad}`,
      specNote: `${member.specialty} — ${member.bio}`,
    },
    missionControl: member.missionControl ?? {
      callsign: `CMD-${serialPad}`,
      station: member.specialty.toUpperCase(),
      status: idx < 4 ? 'ACTIVE' : 'NOMINAL',
    },
  };
}

export function adaptEntity(entity: EntityProfile): EntityProfile {
  const total = entity.members.length;
  return {
    ...entity,
    members: entity.members.map((member, idx) => adaptMember(member, idx, total)),
  };
}