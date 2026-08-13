import { Link } from 'react-router-dom';
import { HardHat, Linkedin, Facebook, Instagram, Twitter } from 'lucide-react';
import ShinyText from './animations/ShinyText';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="main-footer">
      <div className={styles.container}>
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            <div className={styles.logoIconBox}>
              <div className={styles.logoIconInner}></div>
            </div>
            <span>
              UNI<ShinyText text="CONSTRUCCIONES" className={styles.logoAccent} speed={2.5} color="#F3F3F3" shineColor="#FFFFFF" spread={120} delay={0.8} />
            </span>
          </div>
          <p className={styles.desc}>
            Empresa líder de ingeniería civil y edificación de alta complejidad. Cimentando confianza, resiliencia estructural y desarrollo sostenible desde hace más de una década.
          </p>
          <div className={styles.socialRow}>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div className={styles.navCol}>
          <h4 className={styles.colTitle}>Navegación</h4>
          <ul className={styles.linkList}>
            <li><Link to="/" className={styles.link}>Inicio</Link></li>
            <li><Link to="/nosotros" className={styles.link}>Sobre Nosotros</Link></li>
            <li><Link to="/servicios" className={styles.link}>Servicios</Link></li>
            <li><Link to="/trabajo" className={styles.link}>Trabajo</Link></li>
            <li><Link to="/nosotros#valores" className={styles.link}>Valores</Link></li>
            <li><Link to="/contacto" className={styles.link}>Contacto</Link></li>
          </ul>
        </div>

        <div className={styles.servicesCol}>
          <h4 className={styles.colTitle}>Servicios Clave</h4>
          <ul className={styles.linkList}>
            <li><Link to="/servicios" className={styles.link}>Diseño Estructural</Link></li>
            <li><Link to="/servicios" className={styles.link}>Construcción Civil</Link></li>
            <li><Link to="/servicios" className={styles.link}>Infraestructura Vial</Link></li>
            <li><Link to="/servicios" className={styles.link}>Hidráulica y Ambiental</Link></li>
            <li><Link to="/servicios" className={styles.link}>Edificación Sostenible</Link></li>
          </ul>
        </div>

        <div className={styles.legalCol}>
          <h4 className={styles.colTitle}>Regulaciones</h4>
          <ul className={styles.linkList}>
            <li><Link to="/nosotros" className={styles.link}>Normas Sismorresistentes</Link></li>
            <li><Link to="/nosotros" className={styles.link}>Certificación LEED</Link></li>
            <li><Link to="/nosotros" className={styles.link}>Seguridad de Obra (OSHA)</Link></li>
            <li><Link to="/nosotros" className={styles.link}>Metodología BIM</Link></li>
            <li><Link to="/contacto" className={styles.link}>Canal de Licitaciones</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.copyrightRow}>
        <span>&copy; {currentYear} Uniconstrucciones S.A. Todos los derechos reservados.</span>
        <div className={styles.legalLinks}>
          <a href="#legal" className={styles.legalLink}>Política de Privacidad</a>
          <a href="#legal" className={styles.legalLink}>Términos de Servicio</a>
          <a href="#legal" className={styles.legalLink}>Mapa del Sitio</a>
        </div>
      </div>
    </footer>
  );
}
