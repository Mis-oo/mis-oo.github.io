import { education, navItems, profile } from '../data/portfolio';
import { useLocalTime } from '../hooks/usePortfolio';
import { Icon } from './Icon';

export function Footer() {
  const time = useLocalTime(profile.timeZone);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand brand--footer" href="#top">
              <span className="brand__mark" aria-hidden="true">MG</span>
              <span className="brand__name">{profile.name}</span>
              <span className="brand__dot" aria-hidden="true" />
              <span className="sr-only">— back to top</span>
            </a>
            <p>
              {education.shortDegree} student at {education.shortUniversity}.
              <br />
              Expected graduation: {education.expected}.
            </p>
          </div>

          <nav className="footer__col" aria-label="Footer navigation">
            <p className="footer__label">Explore</p>
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <p className="footer__label">Elsewhere</p>
            <ul>
              <li>
                <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <Icon name="arrow-up-right" size={13} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={profile.websiteUrl} target="_blank" rel="noopener noreferrer">
                  mis-oo.github.io
                  <Icon name="arrow-up-right" size={13} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              {profile.githubUrl ? (
                <li>
                  <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub
                    <Icon name="arrow-up-right" size={13} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ) : (
                <li className="footer__pending">GitHub — link to be added</li>
              )}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__label">Contact</p>
            <ul>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </li>
              <li className="footer__muted">
                {profile.locationShort}
                {time ? ` · ${time} ${profile.timeZoneLabel}` : ''}
              </li>
            </ul>
          </div>
        </div>

        <p className="footer__wordmark" aria-hidden="true">
          Mison Gautam
        </p>

        <div className="footer__bottom">
          <p>© {year} {profile.name}. Engineering portfolio.</p>
          <p className="footer__credit">Content from CV · Last updated {profile.updated}</p>
          <a className="footer__back" href="#top">
            Back to top
            <span className="footer__back-icon" aria-hidden="true">
              <Icon name="arrow-up" size={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
