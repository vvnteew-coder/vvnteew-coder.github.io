import { quizQuestions, reflectionQuestions, faqItems, additionalResources } from '../../data/didactic';
import { Quiz, Reflection, Accordion, AccordionGroup } from '../ui';
import './Didactic.css';

export function Didactic() {
  return (
    <section id="didactica" className="didactic section section--didactica" aria-labelledby="didactic-title">
      <div className="container">
        <header className="section-header">
          <h2 id="didactic-title" className="section-title">Experiencia Didáctica</h2>
          <p className="section-subtitle">
            Herramientas interactivas para evaluar tu comprensión y reflexionar críticamente
            sobre los temas abordados en los cinco artículos de la revista.
          </p>
          <div className="divider" />
        </header>

        <div className="didactic__grid">
          <div className="didactic__main">
            <section className="didactic__module" aria-labelledby="quiz-title">
              <header className="didactic__module-header">
                <h3 id="quiz-title" className="didactic__module-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  Cuestionario de Comprensión
                </h3>
                <p className="didactic__module-description">
                  {quizQuestions.length} preguntas de opción múltiple con retroalimentación inmediata.
                  Basadas exclusivamente en el contenido de los cinco artículos.
                </p>
              </header>
              <Quiz
                questions={quizQuestions.map(q => ({
                  ...q,
                  correctAnswer: q.options.find(o => o.correct)?.id
                }))}
              />
            </section>

            <section className="didactic__module" aria-labelledby="reflection-title">
              <header className="didactic__module-header">
                <h3 id="reflection-title" className="didactic__module-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                    <path d="M15 5l4 4" />
                  </svg>
                  Preguntas de Reflexión
                </h3>
                <p className="didactic__module-description">
                  {reflectionQuestions.length} preguntas abiertas para pensamiento crítico.
                  Escribe tus respuestas; se guardan localmente en tu navegador.
                </p>
              </header>
              <Reflection questions={reflectionQuestions} />
            </section>
          </div>

          <aside className="didactic__sidebar" aria-label="Recursos adicionales">
            <section className="didactic__module didactic__module--compact" aria-labelledby="faq-title">
              <header className="didactic__module-header">
                <h3 id="faq-title" className="didactic__module-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  Preguntas Frecuentes
                </h3>
              </header>
              <AccordionGroup items={faqItems} />
            </section>

            <section className="didactic__module didactic__module--compact" aria-labelledby="resources-title">
              <header className="didactic__module-header">
                <h3 id="resources-title" className="didactic__module-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                  Recursos para Profundizar
                </h3>
              </header>
              <ul className="didactic__resources" role="list">
                {additionalResources.map((resource, index) => (
                  <li key={index} className="didactic__resource">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="didactic__resource-link"
                    >
                      <span className="didactic__resource-title">{resource.title}</span>
                      <span className="didactic__resource-type">{resource.type}</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="didactic__resource-external">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </section>
  );
}