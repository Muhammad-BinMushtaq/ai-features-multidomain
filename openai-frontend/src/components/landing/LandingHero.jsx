import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { useStudio } from '../../context/studio';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export function LandingHero() {
  const { openTool } = useStudio();

  return (
    <section className="grid min-h-[680px] items-center gap-8 rounded-2xl border border-[var(--border-color)] bg-[radial-gradient(circle_at_78%_18%,var(--glow-soft),transparent_34%),linear-gradient(135deg,var(--surface-tint),transparent_42%),var(--card-bg)] p-7 shadow-[0_28px_100px_var(--shadow-color)] md:grid-cols-[1.1fr_.75fr] md:p-14 lg:p-20">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--input-bg)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)] shadow-[0_0_16px_var(--accent-secondary)]" />
          AI creative operating system
        </span>
        <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
          Make the blank page feel alive.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
          Creative Studio connects writing, images, character design, posters, and soundtracks in one calm workspace for turning fragile ideas into finished creative directions.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="primary" icon={ArrowRight} onClick={() => openTool('scene')}>Create a scene</Button>
          <Button icon={Layers} onClick={() => document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' })}>Explore templates</Button>
        </div>
      </div>

      <Card className="p-5">
        <div className="mb-8 flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-tertiary)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-tertiary)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-tertiary)]" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Scene Lab</p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight">A story, poster, and soundtrack direction from one prompt.</h2>
        <div className="mt-8 grid gap-3">
          {['Write cinematic treatment', 'Generate artwork preview', 'Compose soundtrack brief'].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--input-bg)] p-3 text-sm text-[var(--text-secondary)]">
              <Sparkles className="h-4 w-4 text-[var(--accent-secondary)]" />
              {item}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
