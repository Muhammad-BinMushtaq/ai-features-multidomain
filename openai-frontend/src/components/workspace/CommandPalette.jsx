import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { templates, themes, toolOrder, tools } from '../../data/tools';
import { useStudio } from '../../context/studio';
import { Button } from '../ui/Button';

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const { openTool, setTheme } = useStudio();

  const entries = useMemo(() => {
    const normalized = query.toLowerCase();
    return [
      ...toolOrder.map((key) => ({ type: 'tool', title: tools[key].name, body: tools[key].description, icon: tools[key].icon, action: () => openTool(key) })),
      ...templates.map((template) => ({ type: 'template', title: template.title, body: template.prompt, icon: Search, action: () => openTool(template.tool, template.prompt) })),
      ...themes.map((theme) => ({ type: 'theme', title: `Theme: ${theme}`, body: 'Switch the full interface theme', icon: Search, action: () => setTheme(theme) })),
    ].filter((entry) => `${entry.title} ${entry.body}`.toLowerCase().includes(normalized));
  }, [openTool, query, setTheme]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-start bg-[color-mix(in_srgb,var(--bg-primary)_74%,transparent)] p-4 pt-[8vh] backdrop-blur-xl" onMouseDown={onClose}>
      <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-[0_24px_90px_var(--shadow-color)]" onMouseDown={(event) => event.stopPropagation()}>
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-[var(--border-color)] p-4">
          <Search className="h-5 w-5 text-[var(--text-secondary)]" />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tools, templates, themes..." className="border-0 bg-transparent text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]" />
          <Button onClick={onClose}>Close</Button>
        </div>
        <div className="max-h-[560px] overflow-auto p-2">
          {entries.map((entry) => {
            const Icon = entry.icon;
            return (
              <button key={`${entry.type}-${entry.title}`} onClick={() => { entry.action(); onClose(); }} className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-[var(--hover-bg)]">
                <Icon className="h-5 w-5 text-[var(--accent-secondary)]" />
                <span>
                  <strong className="block text-sm">{entry.title}</strong>
                  <small className="mt-1 line-clamp-1 block text-xs text-[var(--text-secondary)]">{entry.body}</small>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
