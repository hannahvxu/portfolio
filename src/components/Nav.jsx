import { useEffect, useState } from 'react'

const sections = ['about', 'projects', 'experience', 'contact']

export default function Nav({ name }) {
  // `scrolled` adds a background to the bar once you leave the top of the page.
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#top" className="nav__mark">{name.split(' ')[0]}</a>
      <nav>
        {sections.map((id) => (
          <a key={id} href={`#${id}`}>{id}</a>
        ))}
      </nav>
    </header>
  )
}
