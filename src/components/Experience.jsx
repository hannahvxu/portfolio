import Section from './Section'
import Reveal from './Reveal'

// Drawn as a vertical x-axis: each job is a data point on the line.
export default function Experience({ items }) {
  return (
    <Section id="experience" number="03" title="Experience">
      <ol className="timeline">
        {items.map((x, i) => (
          <Reveal as="li" key={i} delay={i * 90}>
            <span className="timeline__when mono">{x.when}</span>
            <span className="timeline__dot" aria-hidden />
            <div>
              <h3>{x.role} <span className="muted">· {x.org}</span></h3>
              <p>{x.detail}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
