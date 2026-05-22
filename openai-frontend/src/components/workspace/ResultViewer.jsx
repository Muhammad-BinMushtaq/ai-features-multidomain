import { Copy, Download, FileText, Heart, Image, Music2, Presentation, Volume2 } from 'lucide-react';
import { useStudio } from '../../context/studio';
import { quickActions } from '../../data/tools';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { downloadFile, escapeHtml, renderMarkdownLite } from '../../utils/format';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ThinkingLoader } from '../ui/Loader';

export function ResultViewer() {
  const { activeTool, generate, generateArtwork, generateSoundtrack, isGenerating, media, result, setCinematicMode, toggleFavorite, tool } = useStudio();
  const visible = useTypingEffect(result);
  const EmptyIcon = tool.icon;

  const copy = () => navigator.clipboard.writeText(result);
  const pdf = () => {
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`<html><head><title>Creative Studio Export</title><style>body{font-family:Inter,Arial,sans-serif;max-width:760px;margin:48px auto;line-height:1.7;color:#111;background:#fff}pre{background:#f6f6f6;color:#111;padding:18px;border-radius:8px;white-space:pre-wrap}</style></head><body><pre>${escapeHtml(result)}</pre></body></html>`);
    win.document.close();
    win.print();
  };

  return (
    <Card className="min-h-[620px] p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Result</p>
          <h2 className="mt-1 font-display text-xl font-semibold">{result ? 'A polished creative draft' : 'Your imagination starts here.'}</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button icon={Copy} disabled={!result} onClick={copy}>Copy</Button>
          <Button icon={Heart} disabled={!result} onClick={toggleFavorite}>Save</Button>
          <Button icon={Download} disabled={!result} onClick={() => downloadFile(result, 'creative-studio-output.txt', 'text/plain')}>TXT</Button>
          <Button icon={FileText} disabled={!result} onClick={() => downloadFile(result, 'creative-studio-output.md', 'text/markdown')}>MD</Button>
          <Button disabled={!result} onClick={pdf}>PDF</Button>
        </div>
      </div>

      <div className="mt-5">
        {isGenerating && <ThinkingLoader />}

        {!isGenerating && !result && (
          <div className="grid min-h-[460px] place-items-center text-center">
            <div>
              <EmptyIcon className="mx-auto h-10 w-10 text-[var(--accent-secondary)]" />
              <h3 className="mt-5 font-display text-2xl font-semibold">Create something worth keeping.</h3>
              <p className="mx-auto mt-3 max-w-md leading-7 text-[var(--text-secondary)]">Choose a template, add a direction, and generate a first draft you can shape with rewrite actions.</p>
            </div>
          </div>
        )}

        {!isGenerating && result && (
          <>
            {media?.image?.url && (
              <img src={media.image.url} alt="Generated creative artwork" className="mb-5 aspect-video w-full rounded-xl border border-[var(--border-color)] object-cover" />
            )}
            {media?.track && (
              <div className="mb-5 rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] p-4">
                <div className="flex items-center gap-3">
                  <Volume2 className="h-5 w-5 text-[var(--accent-secondary)]" />
                  <div>
                    <p className="font-semibold">{media.track.title || 'Soundtrack generated'}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{media.track.description || media.track.prompt}</p>
                  </div>
                </div>
              </div>
            )}
            <article className="prose-document rounded-xl border border-[var(--border-color)] bg-[var(--document-bg)] p-6 text-[var(--document-text)] shadow-[0_24px_80px_var(--shadow-color)] md:p-10" dangerouslySetInnerHTML={{ __html: renderMarkdownLite(visible) }} />

            <div className="mt-5 rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">Rewrite Studio</p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action) => <Button key={action} onClick={() => generate(action)}>{action}</Button>)}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {activeTool === 'character' && <Button icon={Image} onClick={() => generateArtwork('portrait')}>Visualize character</Button>}
              {['story', 'scene'].includes(activeTool) && <Button icon={Image} onClick={() => generateArtwork('story')}>Story to image</Button>}
              {['story', 'scene', 'business'].includes(activeTool) && <Button icon={Presentation} onClick={() => generateArtwork('poster')}>Generate poster</Button>}
              {['story', 'scene'].includes(activeTool) && <Button icon={Music2} onClick={generateSoundtrack}>Generate soundtrack</Button>}
              {result && <Button onClick={() => setCinematicMode(true)}>Cinematic mode</Button>}
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
