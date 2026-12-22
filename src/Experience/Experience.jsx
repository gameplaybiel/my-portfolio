function Experiencia({ entries }) {
  return (
    <section className="content-section section-shell" id="experiencia">
      <div className="section-heading">
        <p className="eyebrow">02 / trajetória</p>
        <h2>Experiência Profissional</h2>
        <p className="section-intro">
          Minha experiência profissional que desenvolvi ao longo da minha carreira
        </p>
      </div>
      <div className="timeline">
        {entries.map((entry) => (
          <article
            className="timeline-item"
            key={`${entry.job}-${entry.company}`}
          >
            <span className="timeline-marker" aria-hidden="true" />
            <div className="timeline-content">
              <p className="timeline-period">{entry.period} · {entry.seniority}</p>
              <h3>{entry.job}</h3>
              <p className="timeline-company">{entry.company}</p>
              <p className="timeline-city">{entry.city}</p>
              {Array.isArray(entry.description) ? (<ul className="body-copy">
                {entry.description.map((desc, index) => (
                  <li key={index}>{desc}</li>
                ))}
              </ul>) : (
              <p className="body-copy">{entry.description}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experiencia;
