import type { MouseEvent } from 'react';

import { Icon } from './Icon';
import type { Theme, ThemeOrigin } from '../hooks/usePortfolio';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: (origin: ThemeOrigin) => void;
  withLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ theme, onToggle, withLabel = false, className = '' }: ThemeToggleProps) {
  const nextLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    onToggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <button
      type="button"
      className={`theme-toggle ${withLabel ? 'theme-toggle--labeled' : ''} ${className}`.trim()}
      onClick={handleClick}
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
