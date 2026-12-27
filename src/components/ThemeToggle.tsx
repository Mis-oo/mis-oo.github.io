import { Icon } from './Icon';
import type { Theme } from '../hooks/usePortfolio';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
  withLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ theme, onToggle, withLabel = false, className = '' }: ThemeToggleProps) {
  const nextLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      className={`theme-toggle ${withLabel ? 'theme-toggle--labeled' : ''} ${className}`.trim()}
      onClick={onToggle}
      aria-label={withLabel ? undefined : nextLabel}
      title={withLabel ? undefined : nextLabel}
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
      </span>
      {withLabel && (
        <span className="theme-toggle__label">
          {theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
        </span>
      )}
    </button>
  );
}
