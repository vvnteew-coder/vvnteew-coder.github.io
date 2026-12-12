import { projectInfo } from '../../data/team';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer section" role="contentinfo" style={{ background: 'var(--fondo-inicio)' }}>
      <div className="footer__container container">
        <div className="footer__main">
          <div className="footer__brand">
            <a href="#inicio" className="footer__logo" aria-label="PENA DE MUERTE EN EL PERÚ - Inicio">
              <span className="footer__logo-symbol" aria-hidden="true">§</span>
              <span className="footer__logo-text">PENA DE MUERTE EN EL PERÚ</span>
            </a>
            <p className="footer__tagline">
              Revista Digital Universitaria sobre Justicia, Derecho y Derechos Humanos en el Perú
            </p>
          </div>

          <div className="footer__info">
            <h3 className="footer__title">Información del Proyecto</h3>
            <dl className="footer__details">
              <div className="footer__detail">
                <dt>Universidad</dt>
                <dd>{projectInfo.university}</dd>
              </div>
              <div className="footer__detail">
                <dt>Curso</dt>
                <dd>{projectInfo.course}</dd>
              </div>
              <div className="footer__detail">
                <dt>Período</dt>
                <dd>{projectInfo.semester}</dd>
              </div>
              <div className="footer__detail">
                <dt>Docente</dt>
                <dd>{projectInfo.professor}</dd>
              </div>
              <div className="footer__detail">
                <dt>Publicación</dt>
                <dd>{projectInfo.publicationDate}</dd>
              </div>
            </dl>
          </div>

          <div className="footer__contact">
            <h3 className="footer__title">Contacto</h3>
            <address className="footer__address">
              <p>Para consultas académicas o editoriales:</p>
              <a href="mailto:revista.penademuerte@untels.edu.pe" className="footer__email">
                revista.penademuerte@untels.edu.pe
              </a>
            </address>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__credits">
            <p>
              © {currentYear} <strong>PENA DE MUERTE EN EL PERÚ</strong> — Revista Digital Universitaria.
              Todos los derechos reservados.
            </p>
            <p className="footer__license">
              Contenido bajo licencia <a href="#" rel="license">CC BY-NC-SA 4.0</a>
            </p>
          </div>

          <nav className="footer__nav" aria-label="Enlaces institucionales">
            <ul className="footer__nav-list">
              <li><a href="#" rel="noopener">Aviso Legal</a></li>
              <li><a href="#" rel="noopener">Política de Privacidad</a></li>
              <li><a href="#" rel="noopener">Accesibilidad</a></li>
              <li><a href="#" rel="noopener">Créditos</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}