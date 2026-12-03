
function Skills({ skills }) {
  return (
    <section className="content-section section-shell" id="skills">
      <div className="section-heading">
        <p className="eyebrow">04 / ferramentas</p>

        <h2>Skills</h2>

        <p className="section-intro">
          As tecnologias e ferramentas que fazem parte
          da minha caixa de ferramentas.
        </p>
      </div>

      {skills.map((category) => (
        <div className="skills-category" key={category.name}>
          <h3>{category.name}</h3>

          <ul className="skills-list">
            {category.items.map((skill, index) => (
              <li className="skill-card" key={skill}>
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{skill}</span>

                <span className="skill-arrow" aria-hidden="true">
                  ↗
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default Skills;

