import { useEffect, useRef } from 'react';
import { projectInfo } from '../../data/team';
import scalesImage from '../../assets/balanza-justicia.webp';
import './Hero.css';

export function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationFrame = null;

    const updatePerspective = () => {
      animationFrame = null;

      if (motionPreference.matches) {
        hero.style.setProperty('--hero-scroll', '0');
        return;
      }

      const { top } = hero.getBoundingClientRect();
      const scrollDistance = Math.max(hero.offsetHeight, 1);
      const progress = Math.min(Math.max(-top / scrollDistance, 0), 1);
      hero.style.setProperty('--hero-scroll', progress.toFixed(4));
    };

    const requestUpdate = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updatePerspective);
      }
    };

    const handleMotionPreference = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      updatePerspective();
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    motionPreference.addEventListener('change', handleMotionPreference);
    updatePerspective();

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      motionPreference.removeEventListener('change', handleMotionPreference);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <section ref={heroRef} id="inicio" className="hero section section--inicio" aria-labelledby="hero-title">
      <div className="hero__background" aria-hidden="true">
        <img
          className="hero__background-image"
          src={scalesImage}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__background-shade" />
      </div>

      <div className="hero__container container">
        <header className="hero__header">
          <span className="hero__badge">Revista Digital Universitaria</span>
          <h1 id="hero-title" className="hero__title">PENA DE MUERTE EN EL PERÚ</h1>
          <p className="hero__subtitle">
            Una exploración académica, crítica y multidisciplinaria sobre la pena capital
            en el contexto peruano: jurídica, ética, social y económica.
          </p>
        </header>

        <div className="hero__info">
          <dl className="hero__details">
            <div className="hero__detail">
              <dt>Universidad</dt>
              <dd>{projectInfo.university}</dd>
            </div>
            <div className="hero__detail">
              <dt>Curso</dt>
              <dd>{projectInfo.course}</dd>
            </div>
            <div className="hero__detail">
              <dt>Período</dt>
              <dd>{projectInfo.semester}</dd>
            </div>
            <div className="hero__detail">
              <dt>Docente</dt>
              <dd>{projectInfo.professor}</dd>
            </div>
          </dl>
        </div>

        <nav className="hero__nav" aria-label="Navegación rápida a secciones">
          <a href="#equipo" className="hero__nav-link">
            <span className="hero__nav-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <span>Nuestro Equipo</span>
          </a>
          <a href="#articulos" className="hero__nav-link">
            <span className="hero__nav-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </span>
            <span>Artículos</span>
          </a>
          <a href="#didactica" className="hero__nav-link">
            <span className="hero__nav-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            </span>
            <span>Experiencia Didáctica</span>
          </a>
        </nav>

        <div className="hero__scroll-indicator" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}