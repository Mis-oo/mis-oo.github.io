import { useEffect, useRef, useState } from 'react';

import { profile } from '../data/portfolio';
import { useReveal } from '../hooks/usePortfolio';
import { Icon } from './Icon';

export function Contact() {
  const leftRef = useReveal<HTMLDivElement>();
  const listRef = useReveal<HTMLDivElement>();

  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt('Copy my email address:', profile.email);
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__left reveal" ref={leftRef}>
          <p className="eyebrow">
            <span className="eyebrow__index">04</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            <span>Contact</span>
          </p>

          <h2 id="contact-title" className="contact__title">
            Let’s put the next system <em>to work.</em>
          </h2>

          <p className="contact__intro">
            I am open to remote and international opportunities, including internships, fellowships,
            and scholarships in STEM and engineering. Email is the fastest way to reach me.
          </p>

          <p className="contact__status">
            <span className="status-dot" aria-hidden="true" />
            {profile.availabilityDetail}
          </p>
        </div>

        <div className="contact-list reveal" ref={listRef}>
          <div className="contact-row">
            <span className="contact-row__icon" aria-hidden="true">
              <Icon name="mail" size={17} />
            </span>
            <span className="contact-row__label">Email</span>
            <a className="contact-row__value" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact-row__action">
              <button
                type="button"
                className={`copy-button ${copied ? 'is-copied' : ''}`.trim()}
                onClick={handleCopy}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                <Icon name={copied ? 'check' : 'copy'} size={15} />
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <span className="sr-only" role="status">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>

          <div className="contact-row">
            <span className="contact-row__icon" aria-hidden="true">
              <Icon name="phone" size={17} />
            </span>
            <span className="contact-row__label">Phone</span>
            <a className="contact-row__value" href={profile.phoneHref}>
              {profile.phone}
            </a>
            <span className="contact-row__action" aria-hidden="true" />
          </div>

          <div className="contact-row">
            <span className="contact-row__icon" aria-hidden="true">
              <Icon name="arrow-up-right" size={17} />
            </span>
            <span className="contact-row__label">LinkedIn</span>
            <a
              className="contact-row__value"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/mison-gautam
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <span className="contact-row__action contact-row__arrow" aria-hidden="true">
              <Icon name="arrow-up-right" size={15} />
            </span>
          </div>

          <div className="contact-row">
            <span className="contact-row__icon" aria-hidden="true">
              <Icon name="globe" size={17} />
            </span>
            <span className="contact-row__label">Website</span>
            <a
              className="contact-row__value"
              href={profile.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              mis-oo.github.io
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <span className="contact-row__action contact-row__arrow" aria-hidden="true">
              <Icon name="arrow-up-right" size={15} />
            </span>
          </div>

          <div className="contact-row contact-row--pending">
            <span className="contact-row__icon" aria-hidden="true">
              <Icon name="code" size={17} />
            </span>
            <span className="contact-row__label">GitHub</span>
            {profile.githubUrl ? (
              <>
                <a
                  className="contact-row__value"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.githubUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <span className="contact-row__action contact-row__arrow" aria-hidden="true">
                  <Icon name="arrow-up-right" size={15} />
                </span>
              </>
            ) : (
              <>
                <span className="contact-row__value">GitHub link to be added</span>
                <span className="contact-row__action">
                  <span className="contact-row__badge">To add</span>
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
