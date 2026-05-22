import { Home, Search, Sparkles } from 'lucide-react';
import { toolOrder, tools, themes } from '../data/tools';
import { useStudio } from '../context/studio';
import { Button } from '../components/ui/Button';

export function Sidebar({ onSearch }) {
  const { activeTool, openTool, setTheme, setView, theme } = useStudio();

  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 lg:flex lg:flex-col">
      <button onClick={() => setView('landing')} className="mb-6 flex items-center gap-3 rounded-xl p-2 text-left transition hover:bg-[var(--hover-bg)]">
        <div className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border-strong)] bg-[var(--active-bg)]">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold">Creative Studio</p>
          <p className="text-xs text-[var(--text-secondary)]">AI creative OS</p>
        </div>
      </button>

      <nav className="grid gap-1">
        {toolOrder.map((key) => {
          const tool = tools[key];
          const Icon = tool.icon;
          return (
            <button
              key={key}
              onClick={() => openTool(key)}
              className={`flex min-h-11 items-center gap-3 rounded-lg border px-3 text-left text-sm transition ${
                activeTool === key
                  ? 'border-[var(--border-color)] bg-[var(--active-bg)] text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border-color)] hover:bg-[var(--hover-bg)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tool.nav}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto grid gap-3">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Theme</p>
          <div className="grid gap-1">
            {themes.map((item) => (
              <button
                key={item}
                onClick={() => setTheme(item)}
                className={`rounded-lg px-3 py-2 text-left text-sm capitalize transition ${theme === item ? 'bg-[var(--active-bg)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <Button icon={Search} onClick={onSearch} className="justify-start">Command palette</Button>
        <Button icon={Home} onClick={() => setView('landing')} className="justify-start">Home</Button>
      </div>
    </aside>
  );
}
