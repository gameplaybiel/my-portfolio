function Projetos({ projects }) {
  return (
    <section className="content-section section-shell section-tinted" id="projetos">
      <div className="section-heading">
        <p className="eyebrow">03 / coisas que fiz</p>
        <h2>
          Projetos<span className="hero-period">.</span>
        </h2>
        <p className="section-intro">
          Ideias que saíram do papel na prática e o que aprendi no caminho.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.name}>
            <div className={`project-visual project-visual-${(index % 3) + 1}`}>
              <span className="project-index">0{index + 1}</span>
              <span className="project-visual-symbol" aria-hidden="true">
                {"</>"}
              </span>
            </div>
            <div className="project-body">
              <h3>{project.name}</h3>
              <p className="body-copy">{project.description}</p>
              <ul className="tag-list" aria-label="Tecnologias utilizadas">
                {project.stack.map((technology) => (
                  <li className="tag" key={technology}>
                    {technology}
                  </li>
                ))}
              </ul>
              {(project.repository || project.demo) && (
                <div className="project-links">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Ver projeto <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.repository && (
                    <a href={project.repository} target="_blank" rel="noreferrer">
                      Código <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projetos;
