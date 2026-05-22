import { Loader2 } from 'lucide-react';
import { cx } from '../../utils/format';

const variants = {
  primary: 'bg-[var(--accent-primary)] text-[var(--text-inverse)] border-[var(--accent-primary)] shadow-[0_18px_50px_var(--shadow-color)] hover:-translate-y-0.5',
  secondary: 'bg-[var(--input-bg)] text-[var(--text-secondary)] border-[var(--border-color)] hover:bg-[var(--hover-bg)] hover:text-[var(--text-primary)]',
  ghost: 'bg-transparent text-[var(--text-secondary)] border-transparent hover:bg-[var(--hover-bg)] hover:text-[var(--text-primary)]',
};

export function Button({ children, className, icon: Icon, loading, variant = 'secondary', ...props }) {
  return (
    <button
      className={cx(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        className,
      )}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}
