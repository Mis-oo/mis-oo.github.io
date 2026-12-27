import { education, profile } from '../data/portfolio';
import { Icon } from './Icon';

const SIGNAL_STEPS = [
  {
    number: '01',
    phase: 'Sense',
    title: 'Smoke on the edge',
    text: 'YOLOv8n on a Raspberry Pi 4 with a rotating camera.',
  },
  {
    number: '02',
    phase: 'Link',
    title: '433 MHz LoRa',
    text: 'SX127x / Ra-01 to an ESP32 receiver, tested to 1,000 m.',
  },
  {
    number: '03',
    phase: 'Decide',
    title: 'Dashboard alert',
    text: 'Supabase logging and a web dashboard, in 5–6 s per event.',
  },
] as const;

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <h1 id="hero-title" className="hero__title">
            <span>Mison</span>
            <span className="hero__title-offset">Gautam</span>
          </h1>

          <p className="hero__statement">
            I work where physical signals become <em>useful decisions.</em>
          </p>

          <p className="hero__lede">
            Electrical and Electronics Engineering student at Kathmandu University School of
            Engineering, expected 2027. I build and analyze systems across power, embedded devices,
            computer vision, and signal processing.
          </p>

          <div className="hero__actions">
            <a className="btn" href="#work">
              Explore engineering work
              <span className="btn__icon" aria-hidden="true">
                <Icon name="arrow-down" size={17} />
              </span>
            </a>
            <a className="text-link" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={16} />
              {profile.email}
            </a>
          </div>

          <dl className="hero__facts">
            <div>
              <dt>Degree</dt>
              <dd>B.E. EEE · Expected {education.expected}</dd>
            </div>
            <div>
              <dt>GPA</dt>
              <dd>{education.gpa}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </div>

        <aside
          className="signal-panel"
          aria-label="Signal path from the wildfire detection project"
        >
          <div className="signal-panel__head">
            <span>Signal path / 01</span>
            <span>Wildfire detection · 2026</span>
          </div>

          <div className="signal-panel__scope">
            <svg
              viewBox="0 0 520 170"
              role="img"
              aria-label="Schematic waveform: a smoke event rises above a threshold, followed by an alert within five to six seconds."
            >
              <g className="scope__grid">
                <path d="M0 42H520M0 84H520M0 126H520M104 0V170M208 0V170M312 0V170M416 0V170" />
              </g>
              <path className="scope__threshold" d="M0 58H520" />
              <path
                className="scope__trace"
                d="M12 102H262C280 102 286 88 294 70C303 48 313 48 322 70C332 92 342 102 364 102H508"
              />
              <path className="scope__marker" d="M302 10V154" />
              <circle cx="302" cy="58" r="5" className="scope__dot" />
              <text x="316" y="28" className="scope__label">smoke event</text>
              <text x="14" y="24" className="scope__label scope__label--muted">signal level</text>
              <text x="14" y="160" className="scope__label scope__label--muted">time</text>
            </svg>
          </div>

          <ol className="signal-steps">
            {SIGNAL_STEPS.map((step) => (
              <li key={step.number}>
                <span className="signal-steps__number" aria-hidden="true">
                  {step.number}
                </span>
                <div className="signal-steps__text">
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
                <span className="signal-steps__phase">{step.phase}</span>
              </li>
            ))}
          </ol>

          <div className="signal-panel__foot">
            <span>3.14 km² coverage</span>
            <span>0.699 mAP@50</span>
            <span className="signal-panel__alert">5–6 s alert</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
