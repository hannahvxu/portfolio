import Reveal from './Reveal'

// Each section is a stop on the climb, labelled with an elevation.
const elevation = { '01': '1,200 m', '02': '2,400 m', '03': '3,100 m', '04': 'summit' }

export default function Section({ id, number, title, note, children }) {
  return (
    <section id={id} className="section">
      <Reveal className="section__head">
        <span className="section__num mono">▲ {elevation[number] ?? number}</span>
        <h2>{title}</h2>
        {note && <span className="scribble section__note">{note}</span>}
      </Reveal>
      {children}
    </section>
  )
}
