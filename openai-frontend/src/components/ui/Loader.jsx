export function ThinkingLoader({ label = 'Finding the shape, tone, and strongest details' }) {
  return (
    <div className="grid min-h-[360px] place-items-center text-center text-[var(--text-secondary)]">
      <div className="grid gap-5">
        <div className="relative mx-auto h-16 w-16 animate-spin rounded-full border border-[var(--border-color)]">
          <span className="absolute left-7 -top-1 h-2 w-2 rounded-full bg-[var(--accent-secondary)] shadow-[0_0_18px_var(--accent-secondary)]" />
          <span className="absolute bottom-2 left-2 h-2 w-2 rounded-full bg-[var(--accent-secondary)] opacity-60" />
          <span className="absolute bottom-2 right-2 h-2 w-2 rounded-full bg-[var(--accent-secondary)] opacity-40" />
        </div>
        <h3 className="font-display text-xl text-[var(--text-primary)]">{label}</h3>
        <div className="mx-auto grid w-72 gap-2">
          <span className="h-2 rounded-full bg-[var(--active-bg)]" />
          <span className="h-2 w-10/12 rounded-full bg-[var(--active-bg)]" />
          <span className="h-2 w-8/12 rounded-full bg-[var(--active-bg)]" />
        </div>
      </div>
    </div>
  );
}
