function Contato({ email, links }) {
  return (
    <section className="contact-section section-shell" id="contato">
      <div className="contact-card">
        <div className="contact-copy">
          <p className="eyebrow">05 / vamos conversar</p>
          <h2>
            Tem uma ideia? <span>Vamos tirar do papel.</span>
          </h2>
          <p className="contact-description">
            Estou sempre aberto(a) a conhecer pessoas, trocar ideias e descobrir
            novos desafios.
          </p>
          {email ? (
            <a className="button button-light" href={`mailto:${email}`}>
              Escreva para mim <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <p className="contact-hint">
              Adicione seu e-mail no arquivo <code>portfolio.js</code> para
              habilitar o contato.
            </p>
          )}
        </div>
        <div className="contact-links">
          {links
            .filter((link) => link.url)
            .map((link) => (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}

export default Contato;
