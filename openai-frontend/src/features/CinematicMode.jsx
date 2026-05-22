import { useStudio } from '../context/studio';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { renderMarkdownLite } from '../utils/format';
import { Button } from '../components/ui/Button';

export function CinematicMode() {
  const { cinematicMode, media, result, setCinematicMode } = useStudio();
  const visible = useTypingEffect(result, 20);

  if (!cinematicMode) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-black text-white">
      {media?.image?.url && <img src={media.image.url} alt="" className="fixed inset-0 h-full w-full object-cover opacity-40" />}
      <div className="fixed inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black" />
      <div className="relative mx-auto max-w-4xl px-6 py-8">
        <div className="mb-16 flex justify-end">
          <Button onClick={() => setCinematicMode(false)}>Exit cinematic mode</Button>
        </div>
        <article className="prose-document cinematic-copy text-xl leading-9" dangerouslySetInnerHTML={{ __html: renderMarkdownLite(visible) }} />
        {media?.track && <p className="mt-10 rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white/80">Soundtrack: {media.track.description || media.track.prompt}</p>}
      </div>
    </div>
  );
}
