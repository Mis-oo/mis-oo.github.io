import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { AnimationEvent, MouseEvent } from 'react';

import { projects } from '../data/portfolio';
import type { Project } from '../data/portfolio';
import { Icon } from './Icon';
import { ProjectCarousel } from './ProjectCarousel';
import { ProjectDiagram } from './ProjectDiagram';
import { opensPdfDirectly, preloadReport, ReportViewer } from './ReportViewer';

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}

interface LinkSlotProps {
  icon: 'code' | 'folder';
  label: string;
  href: string;
  pendingText: string;
}

function ProjectLinkSlot({ icon, label, href, pendingText }: LinkSlotProps) {
  if (href) {
    return (
      <a className="project-link" href={href} target="_blank" rel="noopener noreferrer">
        <span className="project-link__icon" aria-hidden="true">
          <Icon name={icon} size={17} />
        </span>
        <span className="project-link__text">
          <strong>{label}</strong>
          <span>Open link</span>
        </span>
        <Icon name="arrow-up-right" size={16} />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <div className="project-link project-link--pending">
      <span className="project-link__icon" aria-hidden="true">
        <Icon name={icon} size={17} />
      </span>
      <span className="project-link__text">
        <strong>{label}</strong>
        <span>{pendingText}</span>
      </span>
      <span className="project-link__status">To add</span>
    </div>
  );
}

export function ProjectDialog({ project, onClose, onNavigate }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reportButtonRef = useRef<HTMLButtonElement>(null);
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [directReport] = useState(() => opensPdfDirectly());

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const titleId = `project-title-${project.slug}`;
  const workId = `project-work-${project.slug}`;
  const numbersId = `project-numbers-${project.slug}`;
  const galleryId = `project-gallery-${project.slug}`;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus();
  }, [project.slug]);

  // Warm the PDF cache while the visitor reads the project page.
  useEffect(() => {
    preloadReport(project.reportUrl);
    setViewerOpen(false);
  }, [project.reportUrl]);

  useEffect(
    () => () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    },
    [],
  );

  const finishClose = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }, []);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    setClosing(true);
    // Safety net in case the exit animation does not fire.
    closeTimerRef.current = window.setTimeout(finishClose, 320);
  }, [finishClose]);

  const handlePanelAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (!closingRef.current) return;
    if (event.target !== event.currentTarget) return;
    if (event.animationName === 'project-panel-out') finishClose();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) requestClose();
  };

  const openReport = useCallback(() => {
    preloadReport(project.reportUrl);
    setViewerOpen(true);
  }, [project.reportUrl]);

  const closeReport = useCallback(() => {
    setViewerOpen(false);
    window.setTimeout(() => reportButtonRef.current?.focus({ preventScroll: true }), 0);
  }, []);

  const warmReport = useCallback(() => preloadReport(project.reportUrl), [project.reportUrl]);

  const reportButtonContent = (
    <>
      <span className="report-button__icon" aria-hidden="true">
        <Icon name="file-text" size={18} />
      </span>
      <span className="report-button__text">
        <strong>Open report</strong>
        <span>{project.reportLabel} · PDF</span>
      </span>
      <Icon name={directReport ? 'arrow-up-right' : 'arrow-right'} size={17} />
    </>
  );

  return (
    <>
      <dialog
        ref={dialogRef}
        className={`case-dialog ${closing ? 'is-closing' : ''}`.trim()}
        aria-labelledby={titleId}
        onClose={onClose}
        onCancel={(event) => {
          event.preventDefault();
          requestClose();
        }}
        onClick={handleBackdropClick}
      >
        <div className="project-dialog__panel" onAnimationEnd={handlePanelAnimationEnd}>
          <div className="project-dialog__bar">
            <p className="project-dialog__bar-label">
              Project <span aria-hidden="true">/</span> <span>{project.title}</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              className="icon-button project-dialog__close"
              onClick={requestClose}
              aria-label="Close project"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <div className="project-dialog__scroll" ref={scrollRef}>
            <article className="project" key={project.slug}>
              <header className="project__hero">
                <p className="project__topline">
                  <span>{project.categories.join(' · ')}</span>
                  <span>{project.period}</span>
                </p>
                <h2 id={titleId} className="project__title">
                  {project.title}
                </h2>
                <p className="project__summary">{project.summary}</p>
                <div className="project__actions">
                  {directReport ? (
                    <a
                      className="report-button"
                      href={project.reportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerEnter={warmReport}
                      onFocus={warmReport}
                      aria-label={`Open report: ${project.title} (${project.reportLabel} PDF, opens in a new tab)`}
                    >
                      {reportButtonContent}
                    </a>
                  ) : (
                    <button
                      ref={reportButtonRef}
                      type="button"
                      className="report-button"
                      onClick={openReport}
                      onPointerEnter={warmReport}
                      onFocus={warmReport}
                      aria-haspopup="dialog"
                    >
                      {reportButtonContent}
                    </button>
                  )}
                </div>
              </header>

              <figure className="project__cover">
                <ProjectDiagram
                  name={project.diagram}
                  label={`Schematic illustration for ${project.title}`}
                />
                <figcaption>Method sketch based on the project report.</figcaption>
              </figure>

              <div className="project__layout">
                <div className="project__main">
                  <section className="project-section" aria-labelledby={workId}>
                    <p className="project-section__label">What I did</p>
                    <h3 id={workId}>Contributions and methods</h3>
                    <ul className="project__bullets">
                      {project.contributions.map((contribution) => (
                        <li key={contribution}>{contribution}</li>
                      ))}
                    </ul>
                  </section>

                  {project.metrics.length > 0 && (
                    <section className="project-section" aria-labelledby={numbersId}>
                      <p className="project-section__label">Numbers from the work</p>
                      <h3 id={numbersId}>Results and scope</h3>
                      <div className="project__metrics">
                        {project.metrics.map((metric) => (
                          <div className="project__metric" key={metric.label}>
                            <strong>{metric.value}</strong>
                            <span>{metric.label}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                <aside className="project__aside" aria-label="Project details and links">
                  {project.stack.length > 0 && (
                    <div className="project__panel">
                      <h3>Stack</h3>
                      <ul className="tags">
                        {project.stack.map((item) => (
                          <li key={item} className="tag">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="project__panel">
                    <h3>Focus areas</h3>
                    <ul className="project__focus">
                      {project.focus.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project__panel">
                    <h3>Project links</h3>
                    <div className="project-links">
                      <ProjectLinkSlot
                        icon="code"
                        label="GitHub repository"
                        href={project.repoUrl}
                        pendingText="Repository link to be added"
                      />
                      <ProjectLinkSlot
                        icon="folder"
                        label="Project files"
                        href={project.filesUrl}
                        pendingText="Files link to be added"
                      />
                    </div>
                  </div>
                </aside>
              </div>

              {project.images.length > 0 && (
                <section className="project-gallery" aria-labelledby={galleryId}>
                  <p className="project-section__label">From the report</p>
                  <h3 id={galleryId} className="project-gallery__title">
                    Figures and results
                  </h3>
                  <figure className="project-gallery__frame">
                    <ProjectCarousel images={project.images} label={project.title} />
                    <figcaption>Figures extracted from the project report.</figcaption>
                  </figure>
                </section>
              )}

              <footer className="project__next">
                <p className="eyebrow">Next project</p>
                <button
                  type="button"
                  className="project__next-button"
                  onClick={() => onNavigate(nextProject.slug)}
                  aria-label={`Open next project: ${nextProject.title}`}
                >
                  <span className="project__next-text">
                    <span className="project__next-title">{nextProject.title}</span>
                    <span className="project__next-meta">{nextProject.period}</span>
                  </span>
                  <span className="arrow-circle" aria-hidden="true">
                    <Icon name="arrow-right" size={20} />
                  </span>
                </button>
              </footer>
            </article>
          </div>
        </div>
      </dialog>

      {viewerOpen && (
        <ReportViewer
          url={project.reportUrl}
          title={project.title}
          label={project.reportLabel}
          onClose={closeReport}
        />
      )}
    </>
  );
}
