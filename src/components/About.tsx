import { achievements, education, profile, skillGroups } from '../data/portfolio';
import { useLocalTime, useReveal } from '../hooks/usePortfolio';
import { SectionHeading } from './SectionHeading';

export function About() {
  const time = useLocalTime(profile.timeZone);
  const bodyRef = useReveal<HTMLDivElement>();
  const cardRef = useReveal<HTMLElement>();
  const achievementsRef = useReveal<HTMLDivElement>();
  const toolkitRef = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="02"
          label="About"
          id="about-title"
          title={
            <>
              From coursework to <em>field systems.</em>
            </>
          }
          intro="Education, achievements, and the technical toolkit behind the projects."
        />

        <div className="about__grid">
          <div className="about__body reveal" ref={bodyRef}>
            <p className="about__lead">
              I study electrical and electronics engineering at Kathmandu University, where I follow
              ideas from the circuit up to the system.
            </p>
            <p>
              My work spans power systems, embedded hardware, computer vision, and signal
              processing. I am expected to graduate in {education.expected} and am open to remote
              and international internships, fellowships, and scholarships in STEM and engineering.
            </p>
            <p>
              I am based in {profile.location}. Outside coursework, I have helped organize
              tech conferences with ICT Foundation Nepal and produce video and audio for DoEEE at
              Kathmandu University.
            </p>

            <dl className="about__meta">
              <div>
                <dt>Based in</dt>
                <dd>
                  {profile.location}
                  {time ? ` · ${time} ${profile.timeZoneLabel}` : ''}
                </dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{profile.availability}</dd>
              </div>
              <div className="about__meta-wide">
                <dt>Languages</dt>
                <dd>
                  <ul className="inline-list">
                    {profile.languages.map((language) => (
                      <li key={language}>{language}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="about__meta-wide">
                <dt>Interests</dt>
                <dd>
                  <ul className="tags">
                    {profile.interests.map((interest) => (
                      <li key={interest} className="tag">
                        {interest}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>

          <article className="education-card reveal" ref={cardRef}>
            <div className="education-card__head">
              <span>Education</span>
              <span>Expected {education.expected}</span>
            </div>
            <div className="education-card__body">
              <h3 className="education-card__school">{education.school}</h3>
              <p className="education-card__place">{education.location}</p>
              <p className="education-card__degree">{education.degree}</p>

              <dl className="education-card__numbers">
                <div>
                  <dt>GPA</dt>
                  <dd>{education.gpa}</dd>
                </div>
                <div>
                  <dt>Graduating</dt>
                  <dd>{education.expected}</dd>
                </div>
              </dl>

              <div className="education-card__coursework">
                <h4>Relevant coursework</h4>
                <ul className="tags">
                  {education.coursework.map((course) => (
                    <li key={course} className="tag">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>

        <div className="about__lower">
          <div className="reveal" ref={achievementsRef}>
            <h3 className="subhead">Academic achievements</h3>
            <ol className="achievements">
              {achievements.map((item) => (
                <li className="achievement" key={item.title}>
                  <span className="achievement__year">{item.year}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="reveal" ref={toolkitRef}>
            <h3 className="subhead">Technical toolkit</h3>
            <div className="toolkit">
              {skillGroups.map((group) => (
                <div className="toolkit__group" key={group.label}>
                  <h4>{group.label}</h4>
                  <ul className="tags">
                    {group.items.map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
