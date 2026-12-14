import Reveal from './Reveal'

// Every section heading looks like a figure caption in a paper: "fig. 01".
// `note` is an optional handwritten aside next to the title.
export default function Section({ id, number, title, note, children }) {
  return (
    <section id={id} className="section">
      <Reveal className="section__head">
        <span className="section__num mono">fig. {number}</span>
        <h2>{title}</h2>
        {note && <span className="scribble section__note">{note}</span>}
      </Reveal>
      {children}
    </section>
  )
}
