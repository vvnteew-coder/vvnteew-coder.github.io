import { articles, teamMembers } from '../../data';
import './Articles.css';

function renderContentBlock(block) {
  switch (block.type) {
    case 'paragraph':
      return <p className="article-text__paragraph">{block.text}</p>;

    case 'quote':
      return (
        <blockquote className="article-text__quote">
          <p>{block.text}</p>
          {block.author && <cite className="article-text__quote-author">— {block.author}</cite>}
        </blockquote>
      );

    case 'list':
      return (
        <ul className="article-text__list">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );

    case 'table':
      return (
        <div className="article-text__table-wrapper">
          <table className="article-text__table">
            <thead>
              <tr>
                {block.headers.map((header, i) => (
                  <th key={i}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'heading':
      // Ignorar headings (subtítulos) - el usuario pidió solo TÍTULO, NOMBRE Y TEXTO
      return null;

    default:
      return null;
  }
}

function ArticleContent({ article, authorName }) {
  // Fondos degradados únicos por artículo
  const articleBackgrounds = {
    1: 'var(--articulo-1-fondo)',
    2: 'var(--articulo-2-fondo)',
    3: 'var(--articulo-3-fondo)',
    4: 'var(--articulo-4-fondo)',
    5: 'var(--articulo-5-fondo)'
  };

  const backgroundStyle = {
    background: articleBackgrounds[article.id] || 'var(--fondo-articulos)',
    // Añadir un patrón sutil de "estrellas" con CSS
    position: 'relative',
    overflow: 'hidden'
  };

  return (
    <article
      id={`articulo-${article.id}`}
      className="article-full"
      tabIndex="0"
      role="article"
      aria-labelledby={`article-title-${article.id}`}
      style={backgroundStyle}
    >
      {/* Overlay decorativo con puntos/estrellas */}
      <div className="article-full__bg-pattern" aria-hidden="true" />

      <header className="article-full__header">
        <div className="article-full__meta">
          <span className="article-full__number">Artículo {article.number}</span>
          <span className="article-full__author">Redactado por: {authorName}</span>
        </div>
        <h2 id={`article-title-${article.id}`} className="article-full__title">{article.title}</h2>
        {/* Subtítulo eliminado por solicitud del usuario */}
      </header>

      <div className="article-full__content" role="article" aria-label={article.title}>
        {article.content.map((block, index) => (
          <div key={index} className="article-text__block">
            {renderContentBlock(block)}
          </div>
        ))}
        {/* Bibliografía/Referencias eliminada por solicitud del usuario */}
      </div>
    </article>
  );
}

export function Articles() {
  const getAuthorName = (authorId) => {
    const author = teamMembers.find(m => m.id === authorId);
    return author?.name || 'Autor desconocido';
  };

  return (
    <section id="articulos" className="articles section section--articulos" aria-labelledby="articles-title">
      <div className="container">
        <header className="section-header">
          <h2 id="articles-title" className="section-title">Artículos de la Revista</h2>
          <p className="section-subtitle">
            Cinco investigaciones originales que abordan la pena de muerte en el Perú desde ángulos complementarios:
            jurídico, ético, histórico, comparado y prospectivo.
          </p>
          <div className="divider" />
        </header>

        <div className="articles__list" role="list">
          {articles.map((article, index) => (
            <ArticleContent
              key={article.id}
              article={article}
              authorName={getAuthorName(article.authorId)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}