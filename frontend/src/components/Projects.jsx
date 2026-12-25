const projects = [
  {
    title: 'StoreMoza',
    description:
      'Plataforma de comércio electrónico e marketplace com funcionalidades para clientes, comerciantes, produtos, encomendas e entregas. Integração de pagamentos M-Pesa funcional e preparação da integração Visa.',
    tech: ['React', 'Vite', 'Node.js', 'PostgreSQL', 'M-Pesa API'],
    link: 'https://storemoza.com',
  },
  {
    title: 'Lemor — Aplicação Android',
    description:
      'Aplicação Android publicada na Google Play Store, associada ao ecossistema StoreMoza, com funcionalidades de marketplace e serviços digitais.',
    tech: ['Android', 'Google Play', 'Marketplace'],
    link: 'https://play.google.com/store/apps/details?id=com.infinityall.app',
  },
  {
    title: 'ElectroMuvenny — Website Institucional',
    description:
      'Website institucional da Electro-Muvenny, Lda, empresa moçambicana do sector de energia eléctrica, alojado na plataforma Render.',
    tech: ['React', 'Vite', 'Render'],
    link: 'https://electro-muvenny.onrender.com/sobre',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section-title">Meus <span>projetos</span></h2>
      <p className="section-subtitle">Alguns trabalhos recentes.</p>
      <div className="projects-grid">
        {projects.map(p => (
          <article key={p.title} className="glass project-card">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div>
              {p.tech.map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
                style={{ marginTop: '0.5rem' }}
              >
                Ver projeto
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}