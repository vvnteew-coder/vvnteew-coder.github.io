import { conclusions } from '../../data/conclusions';
import { teamMembers } from '../../data/team';
import { Accordion } from '../ui';
import './Conclusions.css';

export function Conclusions() {
  const generalContent = conclusions.general.content.map((block, index) => (
    <div key={index} className="conclusions__block">
      {block.type === 'heading' ? (
        <h3 className={`conclusions__heading conclusions__heading--h${block.level}`}>
          {block.text}
        </h3>
      ) : (
        <p className="conclusions__paragraph">{block.text}</p>
      )}
    </div>
  ));

  return (
    <section id="conclusiones" className="conclusions section" aria-labelledby="conclusions-title">
      <div className="container">
        <header className="section-header">
          <h2 id="conclusions-title" className="section-title">Conclusiones</h2>
          <p className="section-subtitle">
            Reflexiones finales del equipo editorial tras el análisis multidisciplinario
            desarrollado en los cinco artículos de esta revista.
          </p>
          <div className="divider" />
        </header>

        <article className="conclusions__general" aria-labelledby="general-title">
          <h3 id="general-title" className="conclusions__section-title">
            Conclusiones Generales
          </h3>
          <div className="conclusions__content">
            {generalContent}
          </div>
        </article>

        <section className="conclusions__individual" aria-labelledby="individual-title">
          <h3 id="individual-title" className="conclusions__section-title">
            Reflexiones Individuales
          </h3>
          <p className="conclusions__section-intro">
            Cada integrante comparte su reflexión personal sobre su investigación y el proceso colectivo.
          </p>

          <div className="conclusions__individual-grid">
            {conclusions.individualReflections.map((reflection, index) => {
              const member = teamMembers.find(m => m.id === reflection.authorId);
              return (
                <Accordion
                  key={reflection.authorId}
                  title={`${reflection.title}${member ? ` — ${member.name}` : ''}`}
                  defaultOpen={index === 0}
                >
                  <div className="conclusions__reflection">
                    {member && (
                      <div className="conclusions__reflection-author">
                        <div
                          className="conclusions__reflection-avatar"
                          style={{ backgroundImage: member.photo ? `url(${member.photo})` : undefined }}
                          role="img"
                          aria-label={member.photo ? `Foto de ${member.name}` : `Placeholder para ${member.name}`}
                        >
                          {!member.photo && (
                            <span className="conclusions__avatar-placeholder">{member.name.charAt(0)}</span>
                          )}
                        </div>
                        <div>
                          <p className="conclusions__reflection-name">{member.name}</p>
                          <p className="conclusions__reflection-role">{member.role}</p>
                        </div>
                      </div>
                    )}
                    <p className="conclusions__reflection-text">{reflection.content}</p>
                  </div>
                </Accordion>
              );
            })}
          </div>
        </section>

        <article className="conclusions__final" aria-labelledby="final-title">
          <h3 id="final-title" className="conclusions__section-title">
            Mensaje Final
          </h3>
          <div className="conclusions__final-content">
            <blockquote className="conclusions__blockquote">
              <p>{conclusions.finalMessage.content}</p>
              <footer className="conclusions__blockquote-footer">
                <cite>Equipo editorial de <strong>PENA DE MUERTE</strong></cite>
                <time dateTime={new Date().getFullYear().toString()}>{new Date().getFullYear()}</time>
              </footer>
            </blockquote>
          </div>
        </article>

        <div className="conclusions__credits">
          <h4 className="conclusions__credits-title">Créditos y Agradecimientos</h4>
          <div className="conclusions__credits-grid">
            <div className="conclusions__credit-item">
              <h5>Coordinación General</h5>
              <p>{teamMembers[0]?.name || '[Integrante 1]'}</p>
            </div>
            <div className="conclusions__credit-item">
              <h5>Edición y Diseño Web</h5>
              <p>{teamMembers[4]?.name || '[Integrante 5]'}</p>
            </div>
            <div className="conclusions__credit-item">
              <h5>Docente Tutor/a</h5>
              <p>Prof. [Nombre del Docente]</p>
            </div>
            <div className="conclusions__credit-item">
              <h5>Institución</h5>
              <p>{teamMembers[0]?.social?.email?.split('@')[1] || '[Universidad]'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}