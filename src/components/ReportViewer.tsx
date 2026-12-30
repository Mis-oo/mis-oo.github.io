import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { AnimationEvent } from 'react';

import { Icon } from './Icon';

interface ReportViewerProps {
  url: string;
  title: string;
  label: string;
  onClose: () => void;
}

type NetworkInformation = { saveData?: boolean; effectiveType?: string };
type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
};

const prefetched = new Set<string>();

/** Warm the browser cache for a report PDF once, at low priority. */
export function preloadReport(url: string) {
  if (!url || prefetched.has(url) || typeof window === 'undefined') return;

  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (connection?.saveData) return;
  if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) return;

  prefetched.add(url);

  const run = () => {
    fetch(url, { priority: 'low' } as RequestInit)
      .then((response) => (response.ok ? response.blob() : undefined))
      .catch(() => {
        prefetched.delete(url);
      });
  };

  const idle = (window as IdleWindow).requestIdleCallback;
  if (idle) {
    idle(run, { timeout: 1800 });
  } else {
    window.setTimeout(run, 350);
  }
}

/**
 * Small screens and touch devices: iOS Safari and Android Chrome do not show
 * PDFs reliably inside an iframe, so open the PDF directly instead.
 */
export function opensPdfDirectly(): boolean {
  if (typeof window === 'undefined') return false;

  const userAgent = navigator.userAgent;
  const mobile = /iPad|iPhone|iPod|Android|Mobile/i.test(userAgent);
  const iPadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  const smallTouch = window.matchMedia('(max-width: 700px) and (pointer: coarse)').matches;

  return mobile || iPadOs || smallTouch;
}

export function ReportViewer({ url, title, label, onClose }: ReportViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [closing, setClosing] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const closingRef = useRef(false);

  const titleId = `report-viewer-title-${title.replace(/\W+/g, '-').toLowerCase()}`;
  const frameUrl = `${url}#view=FitH&navpanes=0`;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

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
    closeTimerRef.current = window.setTimeout(finishClose, 260);
  }, [finishClose]);

  // Esc closes the viewer first, never the project dialog behind it.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      requestClose();
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [requestClose]);

  const handlePanelAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (!closingRef.current) return;
    if (event.target !== event.currentTarget) return;
    if (event.animationName === 'report-viewer-out') finishClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={`report-viewer ${closing ? 'is-closing' : ''} ${loaded ? 'is-loaded' : ''}`.trim()}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
    >
      <div className="report-viewer__panel" onAnimationEnd={handlePanelAnimationEnd}>
        <div className="report-viewer__bar">
          <div className="report-viewer__heading">
            <p className="report-viewer__eyebrow">
              Report <span aria-hidden="true">/</span> {label}
            </p>
            <h2 id={titleId} className="report-viewer__title">
              {title}
            </h2>
          </div>

          <div className="report-viewer__actions">
            <a
              className="report-viewer__action"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open report in a new tab"
            >
              <Icon name="arrow-up-right" size={16} />
              <span className="report-viewer__action-label">Open in new tab</span>
            </a>
            <a
              className="report-viewer__action"
              href={url}
              download={`${slugFromUrl(url)}-report.pdf`}
              aria-label="Download report PDF"
            >
              <Icon name="download" size={16} />
              <span className="report-viewer__action-label">Download</span>
            </a>
            <button
              ref={closeRef}
              type="button"
              className="report-viewer__close"
              onClick={requestClose}
              aria-label="Close report viewer"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
        </div>

        <div className="report-viewer__body">
          {!loaded && (
            <div className="report-viewer__loader" role="status">
              <span className="report-viewer__spinner" aria-hidden="true" />
              <p className="report-viewer__loader-text">
                Loading report…
                <span>
                  If the viewer stays blank, use <strong>Open in new tab</strong>.
                </span>
              </p>
            </div>
          )}
          <iframe
            key={frameUrl}
            className={`report-viewer__frame ${loaded ? 'is-loaded' : ''}`.trim()}
            src={frameUrl}
            title={`${title} — ${label} (PDF)`}
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
    </dialog>
  );
}

function slugFromUrl(url: string): string {
  const match = /\/reports\/([^/]+)\//.exec(url);
  return match ? match[1] : 'project';
}
