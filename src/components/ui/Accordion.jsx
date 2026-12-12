import { useState, useRef, useEffect } from 'react';
import './Accordion.css';

export function Accordion({ title, children, defaultOpen = false, className = '' }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  const toggle = () => {
    setIsOpen(!isOpen);
  };

  // Render children as text with proper line breaks
  const renderContent = (content) => {
    if (typeof content === 'string') {
      // Split by double newlines for paragraphs, single newlines for line breaks
      return content.split('\n\n').map((paragraph, i) => (
        <p key={i} className="accordion__paragraph">
          {paragraph.split('\n').map((line, j) => (
            <span key={j}>
              {line}
              {j < paragraph.split('\n').length - 1 && <br />}
            </span>
          ))}
        </p>
      ));
    }
    return content;
  };

  return (
    <details
      className={`accordion ${isOpen ? 'accordion--open' : ''} ${className}`}
      open={isOpen}
      onToggle={toggle}
    >
      <summary className="accordion__header" aria-expanded={isOpen}>
        <span className="accordion__title">{title}</span>
        <span className="accordion__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </summary>
      <div className="accordion__content" ref={contentRef} style={{ maxHeight: isOpen ? `${contentHeight}px` : '0' }}>
        <div className="accordion__content-inner">
          {renderContent(children)}
        </div>
      </div>
    </details>
  );
}

export function AccordionGroup({ items, className = '' }) {
  return (
    <div className={`accordion-group ${className}`} role="region" aria-label="Secciones desplegables">
      {items.map((item, index) => (
        <Accordion
          key={item.id || index}
          title={item.title}
          defaultOpen={item.defaultOpen}
        >
          {item.content}
        </Accordion>
      ))}
    </div>
  );
}