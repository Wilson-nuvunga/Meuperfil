export default function Hero() {
  return (
    <section className="hero" id="top">
      <p className="hero-greeting">
        OLÁ, SEJA BEM-VINDO AO MEU PORTFÓLIO
      </p>

      <div className="hero-content">
        <div className="hero-photo">
          <div className="hero-photo-frame glass">
            <img
              src="/images/profile.jpg"
              alt="Wilson Sérgio Nuvunga"
            />
          </div>
        </div>

        <div className="hero-text">
          <h1>
            Sou <span>Wilson Sérgio Nuvunga</span>
          </h1>

          <h2>
            Tecnologia, criatividade e gestão
            <span> para transformar ideias em soluções.</span>
          </h2>

          <p>
            Sou profissional de Tecnologia de Informação, com experiência
            em desenvolvimento web, design gráfico e assistência
            administrativa. Desenvolvo plataformas e aplicações web,
            crio soluções visuais e organizo processos e informação
            para tornar o trabalho mais eficiente.

            <br /><br />

            Combino pensamento criativo, capacidade analítica e
            conhecimentos técnicos para transformar necessidades
            em soluções digitais funcionais.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-glass">
              Explorar projetos
            </a>

            <a
              href="#experience"
              className="btn-glass btn-glass-outline"
            >
              Minha experiência
            </a>

            <a href="#contact" className="btn-glass btn-glass-outline">
              Fale comigo
            </a>
          </div>

          <div className="hero-skills">
            <span>Desenvolvimento Web</span>
            <span>Design Gráfico</span>
            <span>Assistência Administrativa</span>
          </div>
        </div>
      </div>
    </section>
  );
}