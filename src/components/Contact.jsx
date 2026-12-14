import Section from './Section'
import Reveal from './Reveal'

const year = new Date().getFullYear()

export default function Contact({ profile }) {
  return (
    <Section id="contact" number="04" title="Contact">
      <Reveal className="contact">
        <p className="contact__line">
          Open to internships in economics, policy and data.
          <br />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
      </Reveal>
      <footer className="footer">
        <span>© {year} {profile.name}</span>
        <span>Built with React + Vite · <a href="#top">back to top ↑</a></span>
      </footer>
    </Section>
  )
}
