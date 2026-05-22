import { CheckCircle2, Layers } from 'lucide-react';
import { LandingHero } from '../components/landing/LandingHero';
import { Card } from '../components/ui/Card';
import { templates, toolOrder, tools } from '../data/tools';
import { useStudio } from '../context/studio';

export function LandingPage() {
  const { openTool } = useStudio();

  return (
    <main className="relative z-10 mx-auto w-[min(1180px,calc(100%-32px))] py-5">
      <nav className="mb-5 flex items-center justify-between">
        <button className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-[var(--hover-bg)]">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border-strong)] bg-[var(--active-bg)]">
            <Layers className="h-5 w-5" />
          </span>
          <span className="font-bold">Creative Studio</span>
        </button>
      </nav>

      <LandingHero />

      <section className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {toolOrder.map((key) => {
          const tool = tools[key];
          const Icon = tool.icon;
          return (
            <Card as="button" key={key} onClick={() => openTool(key)} className="group min-h-52 p-5 text-left transition hover:-translate-y-1 hover:bg-[var(--hover-bg)]">
              <Icon className="h-6 w-6 text-[var(--accent-secondary)]" />
              <h3 className="mt-5 font-display text-xl font-semibold">{tool.name}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{tool.description}</p>
            </Card>
          );
        })}
      </section>

      <section className="mt-5 grid gap-3 md:grid-cols-3">
        {[
          ['Create connected worlds', 'Move from prompt to story, image, poster, character, and soundtrack without context switching.'],
          ['Refine with taste', 'Quick actions help you rewrite, expand, simplify, and make drafts more cinematic or emotional.'],
          ['Keep it lightweight', 'History and favorites stay in localStorage while API services remain clean and swappable.'],
        ].map(([title, body]) => (
          <Card key={title} className="p-6">
            <CheckCircle2 className="h-5 w-5 text-[var(--accent-secondary)]" />
            <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
            <p className="mt-2 leading-7 text-[var(--text-secondary)]">{body}</p>
          </Card>
        ))}
      </section>

      <section id="templates" className="mt-5 rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 md:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Creative templates</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight">Start with a prompt that already has momentum.</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <button key={template.title} onClick={() => openTool(template.tool, template.prompt)} className="rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] p-4 text-left transition hover:-translate-y-1 hover:bg-[var(--hover-bg)]">
              <strong>{template.title}</strong>
              <span className="mt-2 block text-sm leading-6 text-[var(--text-secondary)]">{template.prompt}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
