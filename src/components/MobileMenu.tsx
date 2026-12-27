import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

import { navItems, profile } from '../data/portfolio';
import { useBodyScrollLock } from '../hooks/usePortfolio';
import type { Theme, ThemeOrigin } from '../hooks/usePortfolio';
import { Icon } from './Icon';
import { ThemeToggle } from './ThemeToggle';

interface MobileMenuProps {
  onClose: (restoreFocus?: boolean) => void;
  theme: Theme;
  onToggleTheme: (origin: ThemeOrigin) => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ onClose, theme, onToggleTheme }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useBodyScrollLock(true);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const inertTargets = [
      document.querySelector<HTMLElement>('.site-header'),
      document.getElementById('main-content'),
      document.querySelector<HTMLElement>('.site-footer'),
    ].filter((element): element is HTMLElement => Boolean(element));

    inertTargets.forEach((element) => element.setAttribute('inert', ''));
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose(true);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null,
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && (current === first || !panel.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 921px)');
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) onClose(false);
    };

    document.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onDesktop);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktop);
      inertTargets.forEach((element) => element.removeAttribute('inert'));
    };
  }, [onClose]);

  return (
    <div
      id="mobile-menu"
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      ref={panelRef}
    >
      <div className="container mobile-menu__top">
        <a className="brand brand--menu" href="#top" onClick={() => onClose(false)}>
          <span className="brand__mark" aria-hidden="true">MG</span>
          <span className="brand__name">{profile.name}</span>
          <span className="brand__dot" aria-hidden="true" />
          <span className="sr-only">— back to top</span>
        </a>

        <button
          ref={closeRef}
          type="button"
          className="icon-button mobile-menu__close"
          onClick={() => onClose(true)}
          aria-label="Close menu"
        >
          <Icon name="close" size={22} />
        </button>
      </div>

      <nav className="container mobile-menu__nav" aria-label="Mobile">
        {navItems.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="mobile-menu__link"
            onClick={() => onClose(false)}
            style={{ '--menu-index': index } as CSSProperties}
          >
            <span className="mobile-menu__number" aria-hidden="true">
              {item.number}
            </span>
            <span className="mobile-menu__label">{item.label}</span>
            <Icon name="arrow-up-right" size={24} />
          </a>
        ))}
      </nav>

      <div className="container mobile-menu__foot">
        <a
          href={`mailto:${profile.email}`}
          className="mobile-menu__email"
          onClick={() => onClose(false)}
        >
          {profile.email}
        </a>
        <div className="mobile-menu__meta">
          <p className="mobile-menu__availability">
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} withLabel />
        </div>
      </div>
    </div>
  );
}
