import HeroChart from './HeroChart'

export default function Hero({ profile }) {
  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <p className="mono hero__in" style={{ animationDelay: '0ms' }}>
          ● {profile.location}
        </p>
        <h1 className="hero__in" style={{ animationDelay: '120ms' }}>
          {profile.name.split(' ').map((word, i) => (
            <span key={i} className={i === 1 ? 'hl' : ''}>{word} </span>
          ))}
        </h1>
        <p className="hero__tagline scribble hero__in" style={{ animationDelay: '240ms' }}>
          {profile.tagline}
        </p>
        <p className="hero__intro hero__in" style={{ animationDelay: '360ms' }}>
          {profile.intro}
        </p>
        <div className="hero__links hero__in" style={{ animationDelay: '480ms' }}>
          {profile.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="pill">
              {l.label} <span aria-hidden>↗</span>
            </a>
          ))}
        </div>
      </div>
      <HeroChart />
    </section>
  )
}
