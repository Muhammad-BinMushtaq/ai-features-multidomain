import { Menu, Search } from 'lucide-react';
import { useState } from 'react';
import { useStudio } from '../context/studio';
import { Sidebar } from './Sidebar';
import { Button } from '../components/ui/Button';
import { themes, toolOrder, tools } from '../data/tools';

export function AppLayout({ children, onSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeTool, openTool, setFocusMode, setTheme, setView, theme, tool } = useStudio();

  return (
    <div className="relative z-10 flex min-h-screen">
      <Sidebar onSearch={onSearch} />
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="h-full w-72 overflow-auto border-r border-[var(--border-color)] bg-[var(--bg-secondary)] p-4" onClick={(event) => event.stopPropagation()}>
            <button onClick={() => setView('landing')} className="mb-5 rounded-xl p-3 text-left font-bold">Creative Studio</button>
            <nav className="grid gap-1">
              {toolOrder.map((key) => {
                const ToolIcon = tools[key].icon;
                return (
                  <button key={key} onClick={() => { openTool(key); setMobileOpen(false); }} className={`flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm ${activeTool === key ? 'bg-[var(--active-bg)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
                    <ToolIcon className="h-4 w-4" />
                    {tools[key].nav}
                  </button>
                );
              })}
            </nav>
            <div className="mt-6 grid gap-2">
              {themes.map((item) => (
                <button key={item} onClick={() => setTheme(item)} className={`rounded-lg px-3 py-2 text-left text-sm capitalize ${theme === item ? 'bg-[var(--active-bg)]' : 'text-[var(--text-secondary)]'}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <main className="min-w-0 flex-1 px-4 pb-12 pt-4 sm:px-6 lg:px-10">
        <header className="mb-4 flex min-h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button icon={Menu} onClick={() => setMobileOpen(true)} className="lg:hidden" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Now creating</p>
              <h1 className="font-display text-lg font-semibold">{tool.name}</h1>
            </div>
          </div>
          <div className="hidden gap-2 sm:flex">
            <Button icon={Search} onClick={onSearch}>Search</Button>
            <Button onClick={() => setFocusMode(true)}>Focus mode</Button>
            <Button onClick={() => setView('landing')}>Landing</Button>
          </div>
        </header>
        <div className="mb-4 flex gap-2 overflow-auto pb-1 lg:hidden">
          {toolOrder.map((key) => {
            const ToolIcon = tools[key].icon;
            return (
              <button key={key} onClick={() => openTool(key)} className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-sm ${activeTool === key ? 'border-[var(--accent-primary)] bg-[var(--active-bg)]' : 'border-[var(--border-color)] text-[var(--text-secondary)]'}`}>
                <ToolIcon className="h-4 w-4" />
                {tools[key].nav}
              </button>
            );
          })}
        </div>
        {children}
      </main>
    </div>
  );
}
