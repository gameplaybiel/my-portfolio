function Formacao({ entries }) {
  return (
    <section className="content-section section-shell" id="formacao">
      <div className="section-heading">
        <p className="eyebrow">01 / trajetória</p>
        <h2>Formação</h2>
        <p className="section-intro">
          Os conhecimentos que desenvolvi dentro e fora da sala de aula.
        </p>
      </div>
      <div className="timeline">
        {entries.map((entry) => (
          <article
            className="timeline-item"
            key={`${entry.course}-${entry.institution}`}
          >
            <span className="timeline-marker" aria-hidden="true" />
            <div className="timeline-content">
              <p className="timeline-period">{entry.period}</p>
              <h3>{entry.course}</h3>
              <p className="timeline-institution">{entry.institution}</p>
              <p className="body-copy">{entry.description}</p>
              <p className="body-copy">{entry.repository}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Formacao;
