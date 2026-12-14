export default function Hero({ profile }) {
  return (
    <section className="hero" id="top">
      <p className="eyebrow hero__in" style={{ animationDelay: '0ms' }}>
        {profile.location}
      </p>
      <h1 className="hero__in" style={{ animationDelay: '120ms' }}>
        {profile.name}
      </h1>
      <p className="hero__tagline hero__in" style={{ animationDelay: '240ms' }}>
        <em>{profile.tagline}</em>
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
    </section>
  )
}
