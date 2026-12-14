import Reveal from './Reveal'

// Shared wrapper so every section has the same numbered heading style.
export default function Section({ id, number, title, children }) {
  return (
    <section id={id} className="section">
      <Reveal className="section__head">
        <span className="section__num">{number}</span>
        <h2>{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}
