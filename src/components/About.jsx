import Section from './Section'
import Reveal from './Reveal'

// How full each skill bar is. 'using' = comfortable, 'learning' = on the way.
const fill = { using: 80, learning: 35 }

export default function About({ paragraphs, skills }) {
  return (
    <Section id="about" number="01" title="About" note="the short version">
      <div className="about">
        <div className="about__text">
          {paragraphs.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 100}>{p}</Reveal>
          ))}
        </div>
        <Reveal className="skills" delay={150}>
          <h3>Toolkit <span className="mono muted">· confidence, %</span></h3>
          <ul>
            {skills.map((s, i) => (
              <li key={s.name} className="bar">
                <span className="bar__name">{s.name}</span>
                <span className="bar__track">
                  {/* --w and --i are CSS variables the stylesheet reads */}
                  <span className={`bar__fill bar__fill--${s.level}`} style={{ '--w': `${fill[s.level] ?? 50}%`, '--i': i }} />
                </span>
              </li>
            ))}
          </ul>
          <p className="mono source">Source: me, self-reported. Trending up.</p>
        </Reveal>
      </div>
    </Section>
  )
}
