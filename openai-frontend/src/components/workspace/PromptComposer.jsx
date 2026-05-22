import { Send, Wand2 } from 'lucide-react';
import { creativityModes, templates } from '../../data/tools';
import { useStudio } from '../../context/studio';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export function PromptComposer() {
  const { creativity, generate, generateScene, isGenerating, openTool, prompt, setCreativity, setPrompt, tool, activeTool } = useStudio();

  const submit = () => {
    if (activeTool === 'scene') return generateScene();
    return generate();
  };

  return (
    <Card className="sticky top-4 grid gap-5 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Prompt</p>
          <h2 className="mt-1 font-display text-xl font-semibold">Tell the studio what you want to make</h2>
        </div>
        <Button icon={Wand2} onClick={() => setPrompt((current) => `${current || tool.seed}\n\nMake this richer, clearer, more specific, and more emotionally engaging.`)}>Enhance</Button>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-semibold text-[var(--text-secondary)]">{tool.promptLabel}</span>
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Describe the piece, mood, audience, visual style, or constraints..."
          className="min-h-48 resize-none rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] p-4 leading-7 text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-strong)] focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap gap-2">
        {tool.suggestions.map((chip) => (
          <button key={chip} onClick={() => setPrompt((current) => `${current}${current ? ', ' : ''}${chip.toLowerCase()}`)} className="rounded-full border border-[var(--border-color)] bg-[var(--input-bg)] px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--hover-bg)] hover:text-[var(--text-primary)]">
            {chip}
          </button>
        ))}
      </div>

      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Templates</p>
        <div className="flex flex-wrap gap-2">
          {templates.slice(0, 4).map((template) => (
            <button key={template.title} onClick={() => openTool(template.tool, template.prompt)} className="rounded-full border border-[var(--border-color)] bg-[var(--input-bg)] px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--hover-bg)]">
              {template.title}
            </button>
          ))}
        </div>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-semibold text-[var(--text-secondary)]">Creativity</span>
        <select value={creativity} onChange={(event) => setCreativity(event.target.value)} className="rounded-lg border border-[var(--border-color)] bg-[var(--input-bg)] px-3 py-3 text-[var(--text-primary)]">
          {creativityModes.map((mode) => <option key={mode}>{mode}</option>)}
        </select>
      </label>

      <Button variant="primary" icon={Send} loading={isGenerating} onClick={submit}>
        {activeTool === 'scene' ? 'Generate scene' : 'Generate'}
      </Button>
    </Card>
  );
}
