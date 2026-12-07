import { useState, useEffect, useCallback, useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SEED_ENTITIES } from './data/seedEntities';
import { ThemeId } from './types/shyt';
import { THEME_REGISTRY } from './themes/registry';
import { adaptEntity } from './utils/themeAdapter';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialMarquee } from './components/EditorialMarquee';
import { LiveStage } from './components/LiveStage';
import { HowItWorks } from './components/HowItWorks';
import { EditionsSection } from './components/EditionsSection';

function readUrlState(entityIds: string[]) {
  if (typeof window === 'undefined') {
    return {
      isFullscreen: false,
      entityId: entityIds[0] ?? 'bandung-wolves',
      themeId: 'tcg' as ThemeId,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const preview = params.get('preview') === 'fullscreen';
  const entityParam = params.get('entity');
  const themeParam = params.get('theme') as ThemeId | null;

  const validEntity =
    SEED_ENTITIES.find((e) => e.id === entityParam || e.slug === entityParam)?.id ??
    entityIds[0] ??
    'bandung-wolves';
  const validTheme =
    THEME_REGISTRY.find((t) => t.id === themeParam)?.id ?? ('tcg' as ThemeId);

  return {
    isFullscreen: preview,
    entityId: validEntity,
    themeId: validTheme,
  };
}

export function App() {
  const adaptedEntities = useMemo(
    () => SEED_ENTITIES.map((ent) => adaptEntity(ent)),
    []
  );

  const initial = readUrlState(adaptedEntities.map((e) => e.id));
  const [isFullscreen, setIsFullscreen] = useState<boolean>(initial.isFullscreen);
  const [activeEntityId, setActiveEntityId] = useState<string>(initial.entityId);
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>(initial.themeId);

  const syncUrl = useCallback((fullscreen: boolean, entityId: string, themeId: ThemeId) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (fullscreen) {
      url.searchParams.set('preview', 'fullscreen');
      url.searchParams.set('entity', entityId);
      url.searchParams.set('theme', themeId);
    } else {
      url.searchParams.delete('preview');
      url.searchParams.delete('entity');
      url.searchParams.delete('theme');
    }
    window.history.pushState({}, '', url.toString());
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const next = readUrlState(adaptedEntities.map((e) => e.id));
      setIsFullscreen(next.isFullscreen);
      setActiveEntityId(next.entityId);
      setActiveThemeId(next.themeId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [adaptedEntities]);

  const handleOpenFullscreen = () => {
    setIsFullscreen(true);
    syncUrl(true, activeEntityId, activeThemeId);
  };

  const handleCloseFullscreen = () => {
    setIsFullscreen(false);
    syncUrl(false, activeEntityId, activeThemeId);
  };

  const handleFullscreenEntityChange = (id: string) => {
    setActiveEntityId(id);
    syncUrl(true, id, activeThemeId);
  };

  const handleFullscreenThemeChange = (id: ThemeId) => {
    setActiveThemeId(id);
    syncUrl(true, activeEntityId, id);
  };

  const activeEntity =
    adaptedEntities.find((e) => e.id === activeEntityId) ?? adaptedEntities[0];
  const activeTheme =
    THEME_REGISTRY.find((t) => t.id === activeThemeId) ?? THEME_REGISTRY[0];
  const ActiveComponent = activeTheme.component;

  if (isFullscreen) {
    return (
      <div className="relative w-screen min-h-screen overflow-x-hidden bg-[#111111]">
        <div className="w-full min-h-screen">
          <ActiveComponent entity={activeEntity} />
        </div>

        {/* Floating Corner Control Bar */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-wrap items-center gap-2 border-2 border-[#111111] bg-[#F8F7F4]/95 backdrop-blur-sm p-2 shadow-[4px_4px_0px_#D9381E]">
          <button
            type="button"
            onClick={handleCloseFullscreen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border-2 border-[#111111] bg-[#111111] text-[#F8F7F4] hover:bg-[#D9381E] hover:border-[#D9381E] font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" />
            BERANDA
          </button>

          <select
            aria-label="Pilih Entitas"
            value={activeEntity.id}
            onChange={(e) => handleFullscreenEntityChange(e.target.value)}
            className="px-2 py-1.5 border-2 border-[#111111] bg-white text-[#111111] font-mono text-[10px] font-bold uppercase cursor-pointer"
          >
            {adaptedEntities.map((ent) => (
              <option key={ent.id} value={ent.id}>
                {ent.name} ({ent.members.length})
              </option>
            ))}
          </select>

          <select
            aria-label="Pilih Tema"
            value={activeTheme.id}
            onChange={(e) => handleFullscreenThemeChange(e.target.value as ThemeId)}
            className="px-2 py-1.5 border-2 border-[#111111] bg-white text-[#111111] font-mono text-[10px] font-bold uppercase cursor-pointer"
          >
            {THEME_REGISTRY.map((thm) => (
              <option key={thm.id} value={thm.id}>
                {thm.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-[#23201C] via-[#141311] to-[#090908] text-[#F2EFE9]">
      <div className="pointer-events-none fixed inset-0 paper-grain" aria-hidden="true" />
      <Navbar onLaunchClick={handleOpenFullscreen} />

      <main className="flex-1">
        <Hero />
        <EditorialMarquee />
        <LiveStage
          entities={adaptedEntities}
          activeEntityId={activeEntityId}
          onSelectEntity={setActiveEntityId}
          activeThemeId={activeThemeId}
          onSelectTheme={setActiveThemeId}
          onOpenFullscreen={handleOpenFullscreen}
        />
        <HowItWorks />
      </main>

      <EditionsSection />
    </div>
  );
}

export default App;