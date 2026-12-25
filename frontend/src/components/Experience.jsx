import { useState } from 'react';

const designImages = [
  '/images/design-1.png',
  '/images/design-2.png',
  '/images/design-3.jpg',
  '/images/design-4.png',
  '/images/design-5.png',
  '/images/design-6.png',
];

const helpdeskImages = [
  '/images/helpdesk-1.jpg',
  '/images/helpdesk-2.jpg',
  '/images/helpdesk-3.jpg',
];


const livroImages = [
  '/images/muvenny-livro-capa.jpg',
  '/images/muvenny-livro-1.jpg',
  '/images/muvenny-livro-2.jpg',
  '/images/muvenny-livro-3.jpg',
];

function Gallery({ images, label }) {
  const [active, setActive] = useState(null);

  return (
    <>
      <div className="gallery-grid">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            className="gallery-item glass"
            onClick={() => setActive(src)}
            aria-label={`${label} ${i + 1}`}
          >
            <img src={src} alt={`${label} ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      {active && (
        <div
          className="lightbox"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <img src={active} alt={label} />
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActive(null)}
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <h2 className="section-title">
        Experiência <span>profissional</span>
      </h2>

      <p className="section-subtitle">
        Minha experiência no ambiente profissional.
      </p>

      {/* Electro-Muvenny */}
      <article className="glass project-card">
        <h3>Assistente Administrativo</h3>

        <h4>ELECTRO-MUVENNY, LDA</h4>

        <p className="experience-period">
          Junho de 2026 — Presente
        </p>

        <p>
          Actuação na área administrativa de uma empresa
          moçambicana do sector de energia eléctrica,
          com actividades ligadas à organização documental,
          gestão de informação e apoio aos processos
          operacionais.
        </p>

        <h4>Principais responsabilidades</h4>

        <ul>
          <li>
            Organização, conferência e controlo de guias
            de remessa de materiais eléctricos.
          </li>
          <li>
            Organização e actualização de listas de clientes
            para novas ligações eléctricas.
          </li>
          <li>
            Tratamento, validação e organização de dados
            administrativos e operacionais.
          </li>
          <li>
            Elaboração e actualização de mapas de controlo
            utilizando Microsoft Excel.
          </li>
          <li>
            Apoio à organização documental e ao
            acompanhamento de projectos eléctricos.
          </li>
        </ul>

        <h4>Livro de perfil da empresa — Adobe Illustrator</h4>

        <p>
          Conceito, diagramação e produção do livro de perfil
          institucional da Electro-Muvenny, com apresentação
          da empresa, serviços, projectos e identidade visual.
        </p>

        <Gallery images={livroImages} label="Livro de perfil" />

        <div>
          {[
            'Gestão documental',
            'Microsoft Excel',
            'Gestão de dados',
            'Organização administrativa',
            'Sector eléctrico',
            'Adobe Illustrator',
            'Design editorial',
          ].map(skill => (
            <span key={skill} className="tag">
              {skill}
            </span>
          ))}
        </div>
      </article>

      {/* Estágio — Instituto Industrial Armando Emílio Guebuza */}
      <article className="glass project-card" style={{ marginTop: '1.5rem' }}>
        <h3>Estagiário — Design Gráfico e Help Desk</h3>

        <h4>INSTITUTO INDUSTRIAL E DE COMPUTAÇÃO ARMANDO EMÍLIO GUEBUZA</h4>

        <p className="experience-period">
          Estágio curricular
        </p>

        <p>
          Estágio realizado no Instituto Industrial e de Computação
          Armando Emílio Guebuza, com actuação em duas áreas:
          Design Gráfico (criação de materiais visuais com Adobe
          Illustrator e Canva) e Help Desk (suporte a utilizadores,
          equipamentos e sistemas informáticos).
        </p>

        {/* Design Gráfico */}
        <h4>Design Gráfico — Illustrator e Canva</h4>

        <p>
          Criação de peças gráficas, materiais de comunicação e
          conteúdos visuais para redes sociais e impressão,
          utilizando Adobe Illustrator e Canva.
        </p>

        <Gallery images={designImages} label="Design Gráfico" />

        <div>
          {['Adobe Illustrator', 'Canva', 'Design gráfico', 'Comunicação visual']
            .map(skill => (
              <span key={skill} className="tag">
                {skill}
              </span>
            ))}
        </div>

        {/* Help Desk */}
        <h4>Help Desk — Suporte Informático</h4>

        <p>
          Suporte técnico a utilizadores, manutenção de equipamentos
          e apoio à resolução de problemas informáticos no ambiente
          escolar.
        </p>

        <Gallery images={helpdeskImages} label="Help Desk" />

        <div>
          {['Suporte informático', 'Hardware e Software', 'Redes', 'Atendimento a utilizadores']
            .map(skill => (
              <span key={skill} className="tag">
                {skill}
              </span>
            ))}
        </div>
      </article>
    </section>
  );
}

export default Experience;