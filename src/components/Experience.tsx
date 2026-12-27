import { experience } from '../data/portfolio';
import { useReveal } from '../hooks/usePortfolio';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const listRef = useReveal<HTMLDivElement>();

  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          index="03"
          label="Experience & service"
          id="experience-title"
          title={
            <>
              Work beyond the <em>lab bench.</em>
            </>
          }
          intro="Conference organizing, technical production, and volunteer leadership alongside engineering study."
        />

        <div className="experience__list reveal" ref={listRef}>
          {experience.map((item) => (
            <article className="exp-row" key={`${item.role}-${item.org}`}>
              <p className="exp-row__period">{item.period}</p>
              <div>
                <header className="exp-row__head">
                  <h3 className="exp-row__role">{item.role}</h3>
                  <p className="exp-row__org">{item.org}</p>
                </header>
                <ul className="exp-row__list">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <ul className="tags exp-row__tags" aria-label="Events and productions">
                  {item.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
