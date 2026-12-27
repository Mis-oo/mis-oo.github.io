import { useCallback, useEffect, useRef, useState } from 'react';

import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileMenu } from './components/MobileMenu';
import { ProjectDialog } from './components/ProjectDialog';
import { Ticker } from './components/Ticker';
import { Work } from './components/Work';
import { navItems, projects } from './data/portfolio';
import { useActiveSection, useTheme } from './hooks/usePortfolio';

const SECTION_IDS = navItems.map((item) => item.id);

function projectSlugFromHash(hash: string): string | null {
  const match = /^#project-([a-z0-9-]+)$/.exec(hash);
  if (!match) return null;
  const slug = match[1];
  return projects.some((project) => project.slug === slug) ? slug : null;
}

function currentUrl() {
  return `${window.location.pathname}${window.location.search}`;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : projectSlugFromHash(window.location.hash),
  );

  const activeProject = projects.find((project) => project.slug === activeSlug) ?? null;

  useEffect(() => {
    const syncFromLocation = () => setActiveSlug(projectSlugFromHash(window.location.hash));
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const openProject = useCallback((slug: string) => {
    setMenuOpen(false);
    setActiveSlug(slug);
    window.history.pushState({ project: slug }, '', `${currentUrl()}#project-${slug}`);
  }, []);

  const closeProject = useCallback(() => {
    setActiveSlug(null);
    if (projectSlugFromHash(window.location.hash)) {
      window.history.replaceState(null, '', currentUrl());
    }
  }, []);

  const navigateProject = useCallback((slug: string) => {
    setActiveSlug(slug);
    window.history.replaceState({ project: slug }, '', `${currentUrl()}#project-${slug}`);
  }, []);

  const openMenu = useCallback(() => setMenuOpen(true), []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) {
      window.setTimeout(() => menuButtonRef.current?.focus(), 0);
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        menuOpen={menuOpen}
        onOpenMenu={openMenu}
        menuButtonRef={menuButtonRef}
      />

      {menuOpen && (
        <MobileMenu onClose={closeMenu} theme={theme} onToggleTheme={toggleTheme} />
      )}

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Ticker />
        <Work onOpenProject={openProject} />
        <About />
        <Experience />
        <Contact />
      </main>

      <Footer />

      {activeProject && (
        <ProjectDialog
          key="project-dialog"
          project={activeProject}
          onClose={closeProject}
          onNavigate={navigateProject}
        />
      )}
    </>
  );
}
