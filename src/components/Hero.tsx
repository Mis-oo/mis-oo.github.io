import { education, profile } from '../data/portfolio';
import { Icon } from './Icon';

const SIGNAL_STEPS = [
  {
    number: '01',
    phase: 'Sense',
    title: 'Smoke Detection',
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
    text: 'Supabase logging and a web dashboard, reporting under 6s per event.',
  },
] as const;

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            <span>Mison</span>
            <span className="hero__title-offset">Gautam</span>
          </h1>

          <p className="hero__statement">
            I want to explore how digital signals become <em>useful decisions.</em>
          </p>

          <p className="hero__lede">
            Electrical and Electronics Engineering student at Kathmandu University School of
            Engineering. I build and analyze systems across power, embedded devices,
            computer vision, and signal processing.
          </p>

          <div className="hero__actions">
            <a className="btn" href="#work">
              Explore My Work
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
              viewBox="0 0 440 160"
              role="img"
              aria-label="System diagram: an edge camera running YOLOv8n on a Raspberry Pi 4 detects smoke, sends the event over a 433 MHz LoRa link from an SX127x radio to an ESP32 receiver, and a Supabase dashboard shows an alert in five to six seconds."
            >
              <g className="scope__grid" aria-hidden="true">
                <path d="M0 50H440M0 102H440M146 0V160M294 0V160" />
              </g>

              <g className="scope__links" aria-hidden="true">
                <path className="scope__link" d="M108 76H180" />
                <path className="scope__flow" d="M108 76H180" />
                <path className="scope__arrow" d="M175 70L182 76L175 82" />
                <path className="scope__link" d="M256 76H328" />
                <path className="scope__flow scope__flow--2" d="M256 76H328" />
                <path className="scope__arrow" d="M323 70L330 76L323 82" />
              </g>

              <g className="scope__stage">
                <circle className="scope__node" cx="72" cy="76" r="29" />
                <g className="scope__icon" transform="translate(72 76)">
                  <rect x="-16" y="-9" width="21" height="18" rx="3.5" />
                  <circle cx="-5.5" cy="0" r="4.6" />
                  <path d="M5 -4.5L15 -10V10L5 4.5Z" />
                </g>
                <text className="scope__phase" x="72" y="20" textAnchor="middle">
                  01 SENSE
                </text>
                <text className="scope__name" x="72" y="130" textAnchor="middle">
                  Edge camera
                </text>
                <text className="scope__detail" x="72" y="147" textAnchor="middle">
                  YOLOv8n · Pi 4
                </text>
              </g>

              <g className="scope__stage">
                <circle className="scope__node" cx="220" cy="76" r="29" />
                <g className="scope__icon" transform="translate(220 76)">
                  <path d="M-7.5 6.5A10.6 10.6 0 0 1 7.5 6.5" />
                  <path d="M-13.5 0.5A18.9 18.9 0 0 1 13.5 0.5" />
                  <path d="M-19.5 -5.5A27.2 27.2 0 0 1 19.5 -5.5" />
                  <circle className="scope__icon-fill" cx="0" cy="13" r="2.6" />
                </g>
                <text className="scope__phase" x="220" y="20" textAnchor="middle">
                  02 LINK
                </text>
                <text className="scope__name" x="220" y="130" textAnchor="middle">
                  LoRa 433 MHz
                </text>
                <text className="scope__detail" x="220" y="147" textAnchor="middle">
                  SX127x → ESP32
                </text>
              </g>

              <g className="scope__stage">
                <circle className="scope__node scope__node--alert" cx="368" cy="76" r="29" />
                <g className="scope__icon" transform="translate(368 76)">
                  <rect x="-16" y="-12" width="32" height="24" rx="3.5" />
                  <path d="M-16 -4.5H16" />
                  <circle className="scope__icon-fill" cx="-11" cy="-8.2" r="1.1" />
                  <circle className="scope__icon-fill" cx="-7" cy="-8.2" r="1.1" />
                  <path d="M-9 10V3M-3 10V-1M3 10V5M9 10V1" />
                </g>
                <circle className="scope__alert" cx="389" cy="55" r="4.5" />
                <text className="scope__phase" x="368" y="20" textAnchor="middle">
                  03 DECIDE
                </text>
                <text className="scope__name" x="368" y="130" textAnchor="middle">
                  Dashboard
                </text>
                <text className="scope__detail" x="368" y="147" textAnchor="middle">
                  Supabase alert
                </text>
              </g>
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
