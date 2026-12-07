import React from 'react';
import { EntityProfile, ThemeId } from '../types/shyt';
import { TcgTheme } from './TcgTheme';
import { MatchdayTheme } from './MatchdayTheme';
import { EnsembleTheme } from './EnsembleTheme';
import { KabinetTheme } from './KabinetTheme';
import { DossierTheme } from './DossierTheme';
import { BlueprintTheme } from './BlueprintTheme';
import { MissionControlTheme } from './MissionControlTheme';
import { BusinessPressTheme } from './BusinessPressTheme';

export interface ThemeDefinition {
  id: ThemeId;
  label: string;
  category: 'team' | 'company';
  icon: string;
  shortDesc: string;
  component: React.ComponentType<{ entity: EntityProfile }>;
}

export const THEME_REGISTRY: ThemeDefinition[] = [
  {
    id: 'tcg',
    label: 'TCG Booster Pack',
    category: 'team',
    icon: '🃏',
    shortDesc: 'Brewek kemasan foil & koleksi kartu holografik 3D.',
    component: TcgTheme,
  },
  {
    id: 'matchday',
    label: 'Matchday',
    category: 'team',
    icon: '🏟️',
    shortDesc: 'Papan taktik lapangan interaktif & papan skor stadion.',
    component: MatchdayTheme,
  },
  {
    id: 'ensemble',
    label: 'Ensemble Cast',
    category: 'team',
    icon: '🎬',
    shortDesc: 'Poster film 3D & clapperboard sinema.',
    component: EnsembleTheme,
  },
  {
    id: 'kabinet',
    label: 'Kabinet',
    category: 'team',
    icon: '🏛️',
    shortDesc: 'Lembaran negara & stempel resmi DISAHKAN.',
    component: KabinetTheme,
  },
  {
    id: 'dossier',
    label: 'Classified Dossier',
    category: 'team',
    icon: '🕵️',
    shortDesc: 'Arsip intelijen dengan sensor bar klik-untuk-buka.',
    component: DossierTheme,
  },
  {
    id: 'blueprint',
    label: 'The Blueprint',
    category: 'company',
    icon: '📐',
    shortDesc: 'Skema teknik CAD & mode X-Ray wireframe.',
    component: BlueprintTheme,
  },
  {
    id: 'mission-control',
    label: 'Mission Control',
    category: 'company',
    icon: '🚀',
    shortDesc: 'Konsol rencana terbang & telemetri kru.',
    component: MissionControlTheme,
  },
  {
    id: 'business-press',
    label: 'Business Press',
    category: 'company',
    icon: '📰',
    shortDesc: 'Edisi majalah editorial & press pass.',
    component: BusinessPressTheme,
  },
];
