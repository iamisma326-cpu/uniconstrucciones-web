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
            <li><a href="#hero" className={styles.link}>Inicio</a></li>
            <li><a href="#about" className={styles.link}>Sobre Nosotros</a></li>
            <li><a href="#services" className={styles.link}>Servicios</a></li>
            <li><a href="#trabajo" className={styles.link}>Trabajo</a></li>
            <li><a href="#valores" className={styles.link}>Valores</a></li>
          </ul>
        </div>

        <div className={styles.servicesCol}>
          <h4 className={styles.colTitle}>Servicios Clave</h4>
          <ul className={styles.linkList}>
            <li><a href="#services" className={styles.link}>Diseño Estructural</a></li>
            <li><a href="#services" className={styles.link}>Construcción Civil</a></li>
            <li><a href="#services" className={styles.link}>Infraestructura Vial</a></li>
            <li><a href="#services" className={styles.link}>Hidráulica y Ambiental</a></li>
            <li><a href="#services" className={styles.link}>Edificación Sostenible</a></li>
          </ul>
        </div>

        <div className={styles.legalCol}>
          <h4 className={styles.colTitle}>Regulaciones</h4>
          <ul className={styles.linkList}>
            <li><a href="#about" className={styles.link}>Normas Sismorresistentes</a></li>
            <li><a href="#about" className={styles.link}>Certificación LEED</a></li>
            <li><a href="#about" className={styles.link}>Seguridad de Obra (OSHA)</a></li>
            <li><a href="#about" className={styles.link}>Metodología BIM</a></li>
            <li><a href="#contact" className={styles.link}>Canal de Licitaciones</a></li>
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
