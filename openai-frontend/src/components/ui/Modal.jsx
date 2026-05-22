import { X } from 'lucide-react';
import { Button } from './Button';

export function Modal({ children, onClose, title }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[color-mix(in_srgb,var(--bg-primary)_74%,transparent)] p-4 backdrop-blur-xl">
      <div className="max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 shadow-[0_24px_90px_var(--shadow-color)]">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold">{title}</h2>
          <Button icon={X} onClick={onClose}>Close</Button>
        </div>
        {children}
      </div>
    </div>
  );
}
