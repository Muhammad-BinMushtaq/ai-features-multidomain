import { useEffect, useState } from 'react';
import { StudioProvider } from './context/StudioContext';
import { useStudio } from './context/studio';
import { LandingPage } from './pages/LandingPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { CommandPalette } from './components/workspace/CommandPalette';
import { FocusMode } from './features/FocusMode';
import { CinematicMode } from './features/CinematicMode';

function StudioApp() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { activeTool, theme, view, generate } = useStudio();

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        generate();
      }
      if (event.key === 'Escape') setPaletteOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [generate]);

  return (
    <div className={`theme-${theme} min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]`} data-tool={activeTool}>
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_72%_10%,var(--glow-soft),transparent_32%),linear-gradient(135deg,var(--surface-tint),transparent_34%)]" />
      {view === 'landing' ? <LandingPage /> : <WorkspacePage onSearch={() => setPaletteOpen(true)} />}
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <FocusMode />
      <CinematicMode />
    </div>
  );
}

export default function App() {
  return (
    <StudioProvider>
      <StudioApp />
    </StudioProvider>
  );
}
