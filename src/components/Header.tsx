import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { navItems, profile } from '../data/portfolio';
import type { Theme, ThemeOrigin } from '../hooks/usePortfolio';
import { Icon } from './Icon';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: (origin: ThemeOrigin) => void;
  activeSection: string;
  menuOpen: boolean;
  onOpenMenu: () => void;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
}

export function Header({
  theme,
  onToggleTheme,
  activeSection,
  menuOpen,
  onOpenMenu,
  menuButtonRef,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 16);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressRef.current?.style.setProperty('--progress', progress.toFixed(4));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`.trim()}>
      <div className="container site-header__inner">
        <a className="brand" href="#top">
          <span className="brand__mark" aria-hidden="true">MG</span>
          <span className="brand__name">{profile.name}</span>
          <span className="brand__dot" aria-hidden="true" />
          <span className="sr-only">— back to top</span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`primary-nav__link ${isActive ? 'is-active' : ''}`.trim()}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <a className="btn btn--small header__cta" href={`mailto:${profile.email}`}>
            Email me
            <Icon name="mail" size={15} />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls={menuOpen ? 'mobile-menu' : undefined}
            aria-expanded={menuOpen}
            onClick={onOpenMenu}
          >
            <span className="menu-button__text" aria-hidden="true">
              Menu
            </span>
            <Icon name="menu" size={22} />
          </button>
        </div>
      </div>

      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
}
