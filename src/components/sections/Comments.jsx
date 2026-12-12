import { useState } from 'react';
import './Comments.css';

const STORAGE_KEY = 'pena-de-muerte-comments';
const MAX_COMMENT_LENGTH = 1000;

function readStoredComments() {
  if (typeof window === 'undefined') return [];

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(saved)) return [];

    return saved
      .filter((comment) => (
        comment &&
        (typeof comment.id === 'string' || typeof comment.id === 'number') &&
        typeof comment.name === 'string' &&
        typeof comment.text === 'string' &&
        typeof comment.date === 'string' &&
        !Number.isNaN(Date.parse(comment.date))
      ))
      .map((comment) => ({
        id: String(comment.id),
        name: comment.name,
        text: comment.text,
        date: comment.date
      }));
  } catch {
    return [];
  }
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function formatDate(isoDate) {
  return new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'long',
    timeStyle: 'short'
  }).format(new Date(isoDate));
}

export function Comments() {
  const [comments, setComments] = useState(readStoredComments);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const saveComments = (nextComments) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextComments));
    setComments(nextComments);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanText = text.trim();
    if (!cleanName || !cleanText) return;

    const comment = {
      id: window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: cleanName,
      text: cleanText,
      date: new Date().toISOString()
    };

    try {
      saveComments([comment, ...comments]);
      setName('');
      setText('');
      setError('');
      setNotice('Comentario publicado en este navegador.');
    } catch {
      setNotice('');
      setError('No se pudo guardar el comentario. Comprueba que tu navegador permita el almacenamiento local.');
    }
  };

  const handleDelete = (commentId) => {
    try {
      saveComments(comments.filter((comment) => comment.id !== commentId));
      setError('');
      setNotice('Comentario eliminado.');
    } catch {
      setNotice('');
      setError('No se pudo eliminar el comentario. Inténtalo de nuevo.');
    }
  };

  const sortedComments = [...comments].sort((a, b) => {
    const difference = new Date(a.date) - new Date(b.date);
    return sortOrder === 'newest' ? -difference : difference;
  });

  return (
    <section id="comentarios" className="comments section" aria-labelledby="comments-title">
      <div className="container comments__container">
        <header className="section-header">
          <h2 id="comments-title" className="section-title">Comentarios</h2>
          <p className="section-subtitle">
            Comparte una opinión, reflexión o pregunta sobre los artículos de la revista.
          </p>
          <div className="divider" />
        </header>

        <form className="comments__form" onSubmit={handleSubmit} aria-label="Escribir un comentario">
          <div className="comments__form-heading">
            <h3>Escribe tu comentario</h3>
            <p>
              Solo se guardará en este navegador. No se compartirá con otros visitantes.
            </p>
          </div>

          <div className="comments__field">
            <label htmlFor="comment-name" className="comments__label">Nombre</label>
            <input
              id="comment-name"
              type="text"
              className="comments__input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Escribe tu nombre"
              required
              maxLength={60}
              autoComplete="name"
            />
          </div>

          <div className="comments__field">
            <label htmlFor="comment-text" className="comments__label">Comentario</label>
            <textarea
              id="comment-text"
              className="comments__textarea"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Escribe tu reflexión, opinión o pregunta..."
              required
              maxLength={MAX_COMMENT_LENGTH}
              rows={5}
              aria-describedby="comment-text-hint comment-text-count"
            />
            <div className="comments__field-footer">
              <p id="comment-text-hint" className="comments__hint">Evita incluir datos personales.</p>
              <span id="comment-text-count" className="comments__character-count">
                {text.length}/{MAX_COMMENT_LENGTH}
              </span>
            </div>
          </div>

          <div className="comments__actions">
            <button
              type="submit"
              className="btn btn--primary"
              disabled={!name.trim() || !text.trim()}
            >
              Publicar comentario
            </button>
          </div>

          {notice && <p className="comments__notice" role="status">{notice}</p>}
          {error && <p className="comments__error" role="alert">{error}</p>}
        </form>

        <div className="comments__list-wrapper">
          <div className="comments__toolbar">
            <h3 className="comments__list-title">
              Comentarios guardados{' '}
              <span className="comments__count">({comments.length})</span>
            </h3>

            {comments.length > 1 && (
              <div className="comments__sort">
                <label htmlFor="comment-sort">Ordenar:</label>
                <select
                  id="comment-sort"
                  className="comments__select"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                >
                  <option value="newest">Más recientes</option>
                  <option value="oldest">Más antiguos</option>
                </select>
              </div>
            )}
          </div>

          {comments.length === 0 ? (
            <div className="comments__empty">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <p>Aún no hay comentarios. El primero que publiques aparecerá aquí.</p>
            </div>
          ) : (
            <ul className="comments__list" aria-label="Comentarios guardados en este navegador">
              {sortedComments.map((comment) => (
                <li key={comment.id} className="comments__item">
                  <article className="comment">
                    <header className="comment__header">
                      <div className="comment__avatar" aria-hidden="true">
                        {getInitials(comment.name)}
                      </div>
                      <div className="comment__meta">
                        <h4 className="comment__author">{comment.name}</h4>
                        <time className="comment__date" dateTime={comment.date}>
                          {formatDate(comment.date)}
                        </time>
                      </div>
                      <button
                        type="button"
                        className="comment__delete"
                        onClick={() => handleDelete(comment.id)}
                        aria-label={`Eliminar el comentario de ${comment.name}`}
                      >
                        Eliminar
                      </button>
                    </header>
                    <p className="comment__content">{comment.text}</p>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
