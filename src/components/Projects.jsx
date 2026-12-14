import Section from './Section'
import Reveal from './Reveal'
import Sparkline from './Sparkline'

export default function Projects({ projects }) {
  return (
    <Section id="projects" number="02" title="Projects" note="the trail so far">
      <div className="projects">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title} delay={i * 90} className="card">
            <div className="card__meta mono">
              <span>{p.year}</span>
              <span className={`status status--${p.status.replace(' ', '-')}`}>{p.status}</span>
            </div>
            <Sparkline seed={p.title} />
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="card__learned">
              <span className="mono muted">what I learned</span>
              <ul>
                {p.learned.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            {p.links.length > 0 && (
              <div className="card__links">
                {p.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                    {l.label} →
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
