import { cx } from '../../utils/format';

export function Card({ children, className, as: Component = 'div' }) {
  return (
    <Component className={cx('rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-[inset_0_1px_0_var(--surface-tint)] backdrop-blur-2xl', className)}>
      {children}
    </Component>
  );
}
