import { useState, useEffect, useRef } from 'react';
import './ArticleReader.css';

function renderContentBlock(block) {
  switch (block.type) {
    case 'paragraph':
      return <p className="article-text__paragraph">{block.text}</p>;

    case 'heading':
      const HeadingTag = `h${block.level}`;
      return <HeadingTag className={`article-text__heading article-text__heading--h${block.level}`}>{block.text}</HeadingTag>;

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

    default:
      return null;
  }
}

export function ArticleReader({ article, onClose }) {
  const [readProgress, setReadProgress] = useState(0);
  const articleRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return;
      const { scrollTop, scrollHeight, clientHeight } = articleRef.current;
      const progress = scrollHeight > clientHeight
        ? (scrollTop / (scrollHeight - clientHeight)) * 100
        : 100;
      setReadProgress(Math.min(100, Math.max(0, progress)));
    };

    const element = articleRef.current;
    element?.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => element?.removeEventListener('scroll', handleScroll);
  }, []);

  const authorName = article.author?.name || 'Autor desconocido';

  return (
    <div className="article-reader">
      <div className="article-reader__header">
        <div className="article-reader__meta">
          <span className="article-reader__number">Artículo {article.number}</span>
          <span className="article-reader__author">por {authorName}</span>
        </div>
        <h1 className="article-reader__title">{article.title}</h1>
        <p className="article-reader__subtitle">{article.subtitle}</p>
        {article.keywords && article.keywords.length > 0 && (
          <div className="article-reader__keywords" aria-label="Palabras clave">
            {article.keywords.map((kw, i) => (
              <span key={i} className="article-reader__keyword">{kw}</span>
            ))}
          </div>
        )}
        <div className="article-reader__progress" role="progressbar" aria-valuenow={Math.round(readProgress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso de lectura del artículo">
          <div className="article-reader__progress-bar" style={{ width: `${readProgress}%` }} />
          <span className="article-reader__progress-text">{Math.round(readProgress)}% leído</span>
        </div>
      </div>

      <div
        className="article-reader__content"
        ref={articleRef}
        role="article"
        aria-label={article.title}
      >
        {article.content.map((block, index) => (
          <div key={index} className="article-text__block">
            {renderContentBlock(block)}
          </div>
        ))}

        {article.references && article.references.length > 0 && (
          <section className="article-reader__references" aria-labelledby="references-title">
            <h3 id="references-title" className="article-reader__references-title">Referencias bibliográficas</h3>
            <ol className="article-reader__references-list">
              {article.references.map((ref, i) => (
                <li key={i} className="article-reader__reference">{ref}</li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}