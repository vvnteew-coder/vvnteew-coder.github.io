import { useState, useEffect } from 'react';
import { navItems } from '../../data/navigation';
import './Header.css';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Detectar sección activa
      const sections = navItems.map((item) => item.id);
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`header ${scrolled ? 'header--scrolled' : ''}`}
      role="banner"
    >
      <div className="header__container container">
        <a
          href="#inicio"
          className="header__logo"
          aria-label="PENA DE MUERTE EN EL PERÚ - Ir al inicio"
        >
          <span className="header__logo-symbol" aria-hidden="true">§</span>
          <span className="header__logo-text">PENA DE MUERTE EN EL PERÚ</span>
        </a>

        <nav id="main-navigation" className={`header__nav ${mobileMenuOpen ? 'header__nav--open' : ''}`} role="navigation" aria-label="Navegación principal">
          <ul className="header__nav-list">
            {navItems.map((item) => (
              <li key={item.id} className="header__nav-item">
                <button
                  className={`header__nav-link ${activeSection === item.id ? 'header__nav-link--active' : ''}`}
                  onClick={() => scrollToSection(item.id)}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="header__menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="main-navigation"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          <span className="header__menu-bar" aria-hidden="true"></span>
          <span className="header__menu-bar" aria-hidden="true"></span>
          <span className="header__menu-bar" aria-hidden="true"></span>
        </button>
      </div>
    </header>
  );
}