import { useEffect, useState } from "react";
import portfolio from "../portfolio.js";
import Contato from "./components/Contacts/Contato.jsx";
import Formacao from "./components/Formation/Formacao.jsx";
import Header from "./components/Header/Header.jsx";
import Projetos from "./components/Projects/Projetos.jsx";
import Skills from "./components/Skills/Skills.jsx";
import "./App.css";
import Experiencia from "./Experience/Experience.jsx";

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  }

  return (
    <>
      <Header name={portfolio.name} onToggleTheme={toggleTheme} theme={theme} />
      <main>
        <section className="hero section-shell" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Olá, eu sou
            </p>
            <h1>
              {portfolio.name}
              <span className="hero-period">.</span>
            </h1>
            <p className="hero-role">{portfolio.role}</p>
            <p className="hero-description">{portfolio.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">
                Ver projetos <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href="#contato">
                Entrar em contato
              </a>
            </div>
          </div>
          <div className="hero-art" aria-label="Ilustração de código">
            <div className="hero-art-orbit hero-art-orbit-outer" />
            <div className="hero-art-orbit hero-art-orbit-inner" />
            <div className="code-card">
              <span className="code-card-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="code-line code-line-muted">const</span>
              <span className="code-line">
                <span className="code-highlight">criatividade</span> ={" "}
                <span className="code-string">"ideias na prática"</span>;
              </span>
              <span className="code-line code-line-spacer">
                <span className="code-muted">{"// "}</span>sempre evoluindo aos poucos
              </span>
              <span className="code-cursor" aria-hidden="true" />
            </div>
            <span className="hero-art-spark hero-art-spark-one" aria-hidden="true">
              ✳
            </span>
            <span className="hero-art-spark hero-art-spark-two" aria-hidden="true">
              +
            </span>
          </div>
          <a className="scroll-cue" href="#formacao">
            <span aria-hidden="true">↓</span> Role para explorar mais
          </a>
        </section>

        <Formacao entries={portfolio.education} />
        <Experiencia entries={portfolio.experience}/>
        <Projetos projects={portfolio.projects} />
        <Skills skills={portfolio.skills} />
        <Contato email={portfolio.email} links={portfolio.links} />
      </main>
      <footer className="site-footer">
        <p>Feito com criatividade e um pouco de café.</p>
        <a href="#inicio">Voltar ao topo ↑</a>
      </footer>
    </>
  );
}

export default App;
