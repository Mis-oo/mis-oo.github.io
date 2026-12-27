import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { flushSync } from 'react-dom';

/* -------------------------------------------------------------------------- */
/*  Theme                                                                     */
/* -------------------------------------------------------------------------- */

export type Theme = 'light' | 'dark';

export interface ThemeOrigin {
  x: number;
  y: number;
}

interface ViewTransitionLike {
  finished: Promise<void>;
}

type DocumentWithTransitions = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function readTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const transitionCounter = useRef(0);
  const fallbackTimer = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#0b181b' : '#edf2ef';

    try {
      window.localStorage.setItem('theme', theme);
    } catch {
      // Storage can be unavailable in private browsing. The theme still applies.
    }
  }, [theme]);

  useEffect(
    () => () => {
      if (fallbackTimer.current) window.clearTimeout(fallbackTimer.current);
      const root = document.documentElement;
      delete root.dataset.themeTransition;
      delete root.dataset.themeSwitching;
      root.style.removeProperty('--theme-x');
      root.style.removeProperty('--theme-y');
      root.style.removeProperty('--theme-r');
    },
    [],
  );

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark';
      const root = document.documentElement;

      const apply = () => {
        root.dataset.theme = next;
        root.style.colorScheme = next;
        flushSync(() => setTheme(next));
      };

      if (prefersReducedMotion()) {
        apply();
        return;
      }

      const viewDocument = document as DocumentWithTransitions;
      const startViewTransition = viewDocument.startViewTransition;

      if (typeof startViewTransition === 'function') {
        // Reveal the new theme as a slow circle that grows from the toggle.
        const x = origin?.x ?? window.innerWidth / 2;
        const y = origin?.y ?? 0;
        const radius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        );
        const runId = ++transitionCounter.current;

        root.dataset.themeTransition = '';
        root.style.setProperty('--theme-x', `${x.toFixed(1)}px`);
        root.style.setProperty('--theme-y', `${y.toFixed(1)}px`);
        root.style.setProperty('--theme-r', `${Math.ceil(radius)}px`);

        const transition = startViewTransition.call(viewDocument, apply);

        const cleanup = () => {
          if (transitionCounter.current !== runId) return;
          delete root.dataset.themeTransition;
          root.style.removeProperty('--theme-x');
          root.style.removeProperty('--theme-y');
          root.style.removeProperty('--theme-r');
        };

        transition.finished.then(cleanup, cleanup);
        return;
      }

      // Older browsers: blend the colors with CSS transitions for a moment.
      if (fallbackTimer.current) window.clearTimeout(fallbackTimer.current);
      root.dataset.themeSwitching = '';
      apply();
      fallbackTimer.current = window.setTimeout(() => {
        delete root.dataset.themeSwitching;
        fallbackTimer.current = null;
      }, 760);
    },
    [theme],
  );

  return { theme, toggleTheme };
}

/* -------------------------------------------------------------------------- */
/*  Scroll reveal                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Sets `data-revealed="true"` once an element scrolls into view.
 * A data attribute is used instead of a class so later React re-renders of
 * className (for example, when a project card changes layout) cannot erase it.
 */
export function useReveal<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      element.dataset.revealed = 'true';
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            element.dataset.revealed = 'true';
            observer.unobserve(element);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/* -------------------------------------------------------------------------- */
/*  Active nav section                                                        */
/* -------------------------------------------------------------------------- */

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/* -------------------------------------------------------------------------- */
/*  Body scroll lock                                                          */
/* -------------------------------------------------------------------------- */

export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [locked]);
}

/* -------------------------------------------------------------------------- */
/*  Local time in the profile's time zone                                     */
/* -------------------------------------------------------------------------- */

export function useLocalTime(timeZone: string) {
  const format = () => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone,
      }).format(new Date());
    } catch {
      return '';
    }
  };

  const [time, setTime] = useState(format);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  return time;
}
