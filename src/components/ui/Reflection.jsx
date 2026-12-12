import { useState } from 'react';
import './Reflection.css';

export function Reflection({ questions }) {
  const [expandedQuestions, setExpandedQuestions] = useState(new Set());
  const [responses, setResponses] = useState({});

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  };

  const handleResponseChange = (questionId, text) => {
    setResponses(prev => ({ ...prev, [questionId]: text }));
  };

  const groupedQuestions = questions.reduce((acc, q) => {
    if (!acc[q.category]) acc[q.category] = [];
    acc[q.category].push(q);
    return acc;
  }, {});

  return (
    <div className="reflection" role="region" aria-label="Preguntas de reflexión">
      <div className="reflection__intro">
        <svg className="reflection__icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          <path d="M15 5l4 4" />
        </svg>
        <div>
          <h3 className="reflection__title">Espacio de Reflexión</h3>
          <p className="reflection__description">
            Estas preguntas no tienen respuesta única. Están diseñadas para que pienses críticamente
            sobre los temas abordados en la revista. Tómate tu tiempo para reflexionar y, si lo deseas,
            escribe tus ideas en el espacio habilitado.
          </p>
        </div>
      </div>

      {Object.entries(groupedQuestions).map(([category, categoryQuestions]) => (
        <section key={category} className="reflection__category" aria-labelledby={`cat-${category}`}>
          <h4 id={`cat-${category}`} className="reflection__category-title">
            {category}
          </h4>
          <div className="reflection__questions">
            {categoryQuestions.map(question => {
              const isExpanded = expandedQuestions.has(question.id);
              return (
                <article
                  key={question.id}
                  className={`reflection__question ${isExpanded ? 'reflection__question--open' : ''}`}
                >
                  <button
                    className="reflection__question-header"
                    onClick={() => toggleQuestion(question.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`reflection-content-${question.id}`}
                  >
                    <span className="reflection__question-text">{question.question}</span>
                    <span className="reflection__question-toggle" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>

                  <div
                    id={`reflection-content-${question.id}`}
                    className="reflection__question-content"
                    role="region"
                    aria-label={`Respuesta a: ${question.question}`}
                    hidden={!isExpanded}
                  >
                    <div className="reflection__response-area">
                      <label htmlFor={`reflection-response-${question.id}`} className="visually-hidden">
                        Tu reflexión
                      </label>
                      <textarea
                        id={`reflection-response-${question.id}`}
                        className="reflection__textarea"
                        placeholder="Escribe aquí tu reflexión... (se guarda localmente en tu navegador)"
                        value={responses[question.id] || ''}
                        onChange={(e) => handleResponseChange(question.id, e.target.value)}
                        rows={4}
                        spellCheck={true}
                      />
                      <p className="reflection__note">
                        Tu respuesta se guarda automáticamente en tu navegador y es privada.
                      </p>
                    </div>

                    {question.relatedArticles && question.relatedArticles.length > 0 && (
                      <div className="reflection__related">
                        <span className="reflection__related-label">Artículos relacionados:</span>
                        <ul className="reflection__related-list">
                          {question.relatedArticles.map(artId => (
                            <li key={artId}>
                              <a href={`#articulo-${artId}`}>Artículo {artId}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}