import { useState, useMemo } from 'react';
import './Glossary.css';

export function Glossary({ terms }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [expandedTerm, setExpandedTerm] = useState(null);

  const letters = useMemo(() => {
    const uniqueLetters = [...new Set(
      terms.map(t => t.term.charAt(0).toUpperCase())
    )].sort();
    return uniqueLetters;
  }, [terms]);

  const filteredTerms = useMemo(() => {
    return terms.filter(term => {
      const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           term.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLetter = !selectedLetter || term.term.charAt(0).toUpperCase() === selectedLetter;
      return matchesSearch && matchesLetter;
    });
  }, [terms, searchTerm, selectedLetter]);

  const groupedTerms = useMemo(() => {
    const groups = {};
    filteredTerms.forEach(term => {
      const letter = term.term.charAt(0).toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(term);
    });
    return groups;
  }, [filteredTerms]);

  const toggleTerm = (termId) => {
    setExpandedTerm(prev => prev === termId ? null : termId);
  };

  return (
    <div className="glossary" role="region" aria-label="Glosario de términos">
      <div className="glossary__search">
        <label htmlFor="glossary-search" className="visually-hidden">Buscar en el glosario</label>
        <svg className="glossary__search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          id="glossary-search"
          type="search"
          className="glossary__search-input"
          placeholder="Buscar término..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && (e.target.blur(), setSearchTerm(''))}
        />
        {searchTerm && (
          <button
            className="glossary__search-clear"
            onClick={() => setSearchTerm('')}
            aria-label="Limpiar búsqueda"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      <div className="glossary__letters" role="tablist" aria-label="Filtrar por letra inicial">
        <button
          className={`glossary__letter ${!selectedLetter ? 'glossary__letter--active' : ''}`}
          onClick={() => setSelectedLetter(null)}
          role="tab"
          aria-selected={!selectedLetter}
          aria-controls="glossary-panel"
        >
          Todas
        </button>
        {letters.map(letter => (
          <button
            key={letter}
            className={`glossary__letter ${selectedLetter === letter ? 'glossary__letter--active' : ''}`}
            onClick={() => setSelectedLetter(letter)}
            role="tab"
            aria-selected={selectedLetter === letter}
            aria-controls="glossary-panel"
          >
            {letter}
          </button>
        ))}
      </div>

      <div id="glossary-panel" className="glossary__list" role="tabpanel">
        {Object.keys(groupedTerms).length === 0 ? (
          <div className="glossary__empty">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            <p>No se encontraron términos que coincidan con tu búsqueda.</p>
          </div>
        ) : (
          Object.entries(groupedTerms).map(([letter, terms]) => (
            <div key={letter} className="glossary__group">
              <h3 className="glossary__group-title">{letter}</h3>
              <ul className="glossary__terms" role="list">
                {terms.map(term => (
                  <li key={term.term} className="glossary__term-item">
                    <button
                      className={`glossary__term ${expandedTerm === term.term ? 'glossary__term--open' : ''}`}
                      onClick={() => toggleTerm(term.term)}
                      aria-expanded={expandedTerm === term.term}
                    >
                      <span className="glossary__term-name">{term.term}</span>
                      <span className="glossary__term-toggle" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>
                    <div className="glossary__definition" role="region" aria-label={`Definición de ${term.term}`} hidden={expandedTerm !== term.term}>
                      <p>{term.definition}</p>
                      {term.relatedArticles && term.relatedArticles.length > 0 && (
                        <div className="glossary__related">
                          <span className="glossary__related-label">Artículos relacionados:</span>
                          <ul className="glossary__related-list">
                            {term.relatedArticles.map(artId => (
                              <li key={artId}>
                                <a href={`#articulo-${artId}`}>Artículo {artId}</a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}