
const skills = {
  "Desenvolvimento Web": [
    "HTML5", "CSS3", "JavaScript", "React",
    "Vite", "Node.js", "WordPress",
    "PostgreSQL", "MySQL"
  ],
  "Design Gráfico": [
    "Adobe Photoshop", "Adobe Illustrator",
    "Canva", "Design para redes sociais",
    "Materiais digitais e impressão"
  ],
  "Suporte e Sistemas": [
    "Hardware e Software", "Redes e Sistemas Operativos",
    "Render", "APIs de pagamento",
    "Suporte Informático"
  ],
  "Produtividade e Gestão": [
    "Microsoft Word", "PowerPoint",
    "Excel Avançado", "Primavera",
    "Gestão de Informação"
  ],
};

const education = [
  {
    course: 'Técnico de Suporte Informático',
    institution:
      'Instituto Industrial e de Computação Armando Emílio Guebuza',
    period: '2024 – 2025',
    description:
      'Formação técnica na área de suporte informático, com conhecimentos de manutenção de equipamentos, sistemas informáticos e tecnologias de informação.',
  },
  {
    course: 'Programação de Aplicações Web',
    institution:
      'Instituto Industrial e de Computação Armando Emílio Guebuza',
    period: '2025',
    description:
      'Formação complementar orientada para o desenvolvimento de aplicações web e utilização de tecnologias de programação.',
  },
  {
    course: 'Electricidade Industrial — CV3',
    institution:
      'Instituto Industrial e de Computação Armando Emílio Guebuza',
    period: '2023',
    description:
      'Formação técnica em electricidade industrial, com conhecimentos de instalações e sistemas eléctricos.',
  },
];
export default function About() {
  return (
    <section className="section about-section" id="about">

      {/* Introdução */}
      <h2 className="section-title">
        Sobre <span>mim</span>
      </h2>

      <p className="section-subtitle">
        Conheça o meu percurso, formação e competências.
      </p>

      {/* Perfil profissional */}
      <div className="glass about-profile">
        <div className="about-label">
          <span className="about-dot"></span>
          PERFIL PROFISSIONAL
        </div>

        <p>
          Sou Wilson Sérgio Nuvunga, profissional de Tecnologia
          de Informação, com formação em Suporte Informático e
          experiência prática em desenvolvimento web, design
          gráfico e assistência administrativa.
        </p>

        <p>
          No desenvolvimento tecnológico, trabalho com a criação
          de plataformas de comércio electrónico, aplicações
          digitais e integração de soluções de pagamento,
          destacando-se o projecto StoreMoza, que integra
          pagamentos M-Pesa funcionais e a preparação da
          integração Visa.
        </p>

        <p>
          Na área do design gráfico, desenvolvo materiais
          visuais e soluções de comunicação digital. A minha
          experiência administrativa complementa estas
          competências através da organização documental,
          gestão de informação e utilização de ferramentas
          de produtividade para apoiar processos empresariais.
        </p>

        <p>
          Acredito na aprendizagem contínua, na inovação e na
          utilização da tecnologia para resolver problemas
          reais e criar valor para pessoas e organizações.
        </p>
      </div>

      {/* Formação académica */}
      <div className="about-block">
        <h3 className="about-heading">
          Formação <span>académica</span>
        </h3>

        <div className="education-grid">
          {education.map((item) => (
            <article className="glass education-card" key={item.course}>
              <span className="education-period">
                {item.period}
              </span>

              <h4>{item.course}</h4>

              <p className="education-institution">
                {item.institution}
              </p>

              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Competências */}
      <div className="about-block">
        <h3 className="about-heading">
          Competências <span>técnicas</span>
        </h3>

        <div className="projects-grid">
          {Object.entries(skills).map(([group, items]) => (
            <article key={group} className="glass skill-card">
              <h4>{group}</h4>

              <div className="skill-tags">
                {items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Áreas de actuação */}
      <div className="about-block">
        <h3 className="about-heading">
          As minhas áreas de <span>actuação</span>
        </h3>

        <div className="projects-grid">

          <article className="glass skill-card">
            <h4>Desenvolvimento Web</h4>
            <p>
              Criação de websites, plataformas de comércio
              electrónico e aplicações digitais.
            </p>
          </article>

          <article className="glass skill-card">
            <h4>Design Gráfico</h4>
            <p>
              Criação de identidades visuais, peças
              publicitárias e materiais de comunicação.
            </p>
          </article>

          <article className="glass skill-card">
            <h4>Assistência Administrativa</h4>
            <p>
              Organização documental, gestão de dados,
              controlo de informação e apoio aos processos
              operacionais.
            </p>
          </article>

        </div>
      </div>

    </section>
  );
}
