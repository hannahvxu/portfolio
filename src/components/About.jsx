import Section from './Section'
import Reveal from './Reveal'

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
          <h3>Toolkit</h3>
          <ul>
            {skills.map((s) => (
              <li key={s.name} className={`skill skill--${s.level}`}>
                {s.name}
                {s.level === 'learning' && <span className="skill__tag">learning</span>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
