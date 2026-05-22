import { Copy, Send } from 'lucide-react';
import { useStudio } from '../context/studio';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { renderMarkdownLite } from '../utils/format';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { ThinkingLoader } from '../components/ui/Loader';

export function FocusMode() {
  const { focusMode, generate, isGenerating, prompt, result, setFocusMode, setPrompt } = useStudio();
  const visible = useTypingEffect(result);

  if (!focusMode) return null;

  return (
    <Modal title="Focus Mode" onClose={() => setFocusMode(false)}>
      <div className="grid gap-4">
        <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} className="min-h-72 rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] p-5 text-lg leading-8" placeholder="Let the idea breathe..." />
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" icon={Send} loading={isGenerating} onClick={() => generate()}>Generate in focus</Button>
          {result && <Button icon={Copy} onClick={() => navigator.clipboard.writeText(result)}>Copy</Button>}
        </div>
        {isGenerating && <ThinkingLoader label="Creating a cleaner draft" />}
        {result && !isGenerating && <article className="prose-document rounded-xl bg-[var(--document-bg)] p-8 text-[var(--document-text)]" dangerouslySetInnerHTML={{ __html: renderMarkdownLite(visible) }} />}
      </div>
    </Modal>
  );
}
