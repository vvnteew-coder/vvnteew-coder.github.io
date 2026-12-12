import { teamMembers } from '../../data/team';
import './TeamPreview.css';

export function TeamPreview() {
  return (
    <section id="equipo" className="team-preview section" aria-labelledby="team-preview-title">
      <div className="container">
        <header className="section-header">
          <h2 id="team-preview-title" className="section-title">Nuestro Equipo</h2>
          <p className="section-subtitle">
            Conoce a los cinco integrantes que han investigado, escrito y editado esta revista.
            Cada uno aporta su perspectiva única al debate sobre la pena de muerte.
          </p>
          <div className="divider" />
        </header>

        <div className="team-preview__grid" role="list">
          {teamMembers.map((member, index) => (
            <article
              key={member.id}
              className="team-preview__card"
              role="listitem"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="team-preview__photo-wrapper">
                <div
                  className={`placeholder-image team-preview__photo ${member.photo ? '' : 'placeholder-image--empty'}`}
                  style={{ backgroundImage: member.photo ? `url(${member.photo})` : undefined }}
                  role="img"
                  aria-label={member.photo ? `Fotografía de ${member.name}` : `Espacio reservado para la fotografía de ${member.name}`}
                >
                  {member.photo ? null : (
                    <span className="placeholder-image__text">
                      Foto de {member.name}
                    </span>
                  )}
                </div>
                <div className="team-preview__overlay">
                  <a
                    href="#equipo"
                    className="btn btn--ghost team-preview__view-btn"
                    aria-label={`Ver perfil completo de ${member.name}`}
                  >
                    Ver perfil
                  </a>
                </div>
              </div>

              <div className="team-preview__info">
                <h3 className="team-preview__name">{member.name}</h3>
                <p className="team-preview__role">{member.role}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="team-preview__cta">
          <a href="#equipo" className="btn btn--primary">
            Conoce al equipo completo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}