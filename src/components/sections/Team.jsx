import { teamMembers } from '../../data/team';
import './Team.css';

export function Team() {
  const scrollToArticle = (articleId) => {
    const element = document.getElementById(`articulo-${articleId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        element.focus({ preventScroll: true });
      }, 500);
    }
  };

  return (
    <section id="equipo" className="team section section--equipo" aria-labelledby="team-title">
      <div className="container">
        <header className="section-header">
          <h2 id="team-title" className="section-title">Conoce a Nuestro Equipo</h2>
          <p className="section-subtitle">
            Cinco estudiantes de Ingeniería de Sistemas (III Ciclo, UNTELS) que investigaron, analizaron y escribieron
            sobre la pena de muerte en el Perú desde perspectivas complementarias.
          </p>
          <div className="divider" />
        </header>

        <div className="team__grid" role="list">
          {teamMembers.map((member, index) => (
            <article
              key={member.id}
              className="team__card"
              role="listitem"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="team__photo-wrapper">
                <div
                  className={`team__photo ${member.photo ? '' : 'team__photo--placeholder'}`}
                  style={{ backgroundImage: member.photo ? `url(${member.photo})` : undefined }}
                  role="img"
                  aria-label={member.photo ? `Fotografía de ${member.name}` : `Espacio reservado para la fotografía de ${member.name}`}
                >
                  {!member.photo && (
                    <span className="team__placeholder-text">Foto de {member.name}</span>
                  )}
                </div>
              </div>

              <div className="team__content">
                <header className="team__header">
                  <h3 className="team__name">{member.name}</h3>
                </header>

                <div className="team__bio team__bio--wide">
                  <p>{member.bio}</p>
                </div>

                <footer className="team__footer">
                  <button
                    className="team__article-btn"
                    onClick={() => scrollToArticle(member.articleId)}
                    aria-label={`Ir al artículo de ${member.name}`}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                    <span>Leer su artículo</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}