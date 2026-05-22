import { AppLayout } from '../layouts/AppLayout';
import { PromptComposer } from '../components/workspace/PromptComposer';
import { ResultViewer } from '../components/workspace/ResultViewer';
import { Card } from '../components/ui/Card';
import { useStudio } from '../context/studio';
import { tools } from '../data/tools';

export function WorkspacePage({ onSearch }) {
  const { favorites, history, setMedia, setPrompt, setResult, tool } = useStudio();

  const restore = (item) => {
    setPrompt(item.prompt);
    setResult(item.result);
    setMedia(item.media || null);
  };

  return (
    <AppLayout onSearch={onSearch}>
      <section className="mb-5 grid min-h-80 items-end gap-6 rounded-2xl border border-[var(--border-color)] bg-[radial-gradient(circle_at_76%_18%,var(--glow-soft),transparent_34%),linear-gradient(135deg,var(--surface-tint),transparent_42%),var(--card-bg)] p-7 shadow-[0_24px_90px_var(--shadow-color)] lg:grid-cols-[1fr_360px] lg:p-12">
        <div>
          <span className="rounded-full border border-[var(--border-color)] bg-[var(--input-bg)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)]">Guided creative workspace</span>
          <h2 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[0.92] tracking-tight md:text-7xl">{tool.headline}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">{tool.description}</p>
        </div>
        <Card className="p-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Try this</p>
          <div className="mt-3 grid gap-2">
            {tool.suggestions.map((item) => (
              <button key={item} onClick={() => setPrompt(`${tools.scene.seed}, ${item.toLowerCase()}`)} className="rounded-lg p-3 text-left text-sm text-[var(--text-secondary)] transition hover:bg-[var(--hover-bg)]">{item}</button>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-5 xl:grid-cols-[460px_1fr]">
        <PromptComposer />
        <ResultViewer />
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-2">
        <Memory title="Recent work" items={history} onRestore={restore} />
        <Memory title="Favorites" items={favorites} onRestore={restore} />
      </section>
    </AppLayout>
  );
}

function Memory({ items, onRestore, title }) {
  return (
    <Card className="p-5">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <div className="mt-4 grid gap-2">
        {items.length === 0 && <p className="text-sm text-[var(--text-secondary)]">Saved creative work will appear here.</p>}
        {items.slice(0, 4).map((item) => (
          <button key={item.id} onClick={() => onRestore(item)} className="rounded-lg border border-transparent p-3 text-left transition hover:border-[var(--border-color)] hover:bg-[var(--hover-bg)]">
            <strong className="block text-sm">{tools[item.tool]?.name}</strong>
            <span className="mt-1 line-clamp-2 block text-sm text-[var(--text-secondary)]">{item.prompt}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
