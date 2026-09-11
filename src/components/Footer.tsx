import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';
import ShinyText from './animations/ShinyText';
import { COMPANY } from '../data/company';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="main-footer">
      <div className={styles.container}>
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            <img src="/imgs/logo.webp" alt="Logo de Uniconstrucciones" className={styles.logoImg} width={46} height={46} draggable={false} onError={(e) => { (e.target as HTMLImageElement).src = '/imgs/logo.png'; }} />
            <span>
              UNI<ShinyText text="CONSTRUCCIONES" className={styles.logoAccent} speed={2.5} color="#F3F3F3" shineColor="#FFFFFF" spread={120} delay={0.8} />
            </span>
          </div>
          <p className={styles.desc}>
            Empresa peruana especializada en gerencia, supervisión y ejecución de obras civiles. {COMPANY.claim}
          </p>
          <ul className={styles.contactList}>
            <li>
              <Phone size={15} />
              <a href={`tel:${COMPANY.phones[0].tel}`}>{COMPANY.phones[0].number}</a>
              <span aria-hidden="true">/</span>
              <a href={`tel:${COMPANY.phones[1].tel}`}>{COMPANY.phones[1].number}</a>
            </li>
            <li>
              <Mail size={15} />
              <a href={`mailto:${COMPANY.emails[0].address}`}>{COMPANY.emails[0].address}</a>
            </li>
            <li>
              <MapPin size={15} />
              <span>{COMPANY.address.value}, {COMPANY.address.city}</span>
            </li>
          </ul>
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
            <li><Link to="/nosotros" className={styles.link}>Nosotros</Link></li>
            <li><Link to="/servicios" className={styles.link}>Servicios</Link></li>
            <li><Link to="/proyectos" className={styles.link}>Proyectos</Link></li>
            <li><Link to="/trabajo" className={styles.link}>Trabajo</Link></li>
            <li><Link to="/contacto" className={styles.link}>Contacto</Link></li>
          </ul>
        </div>

        <div className={styles.servicesCol}>
          <h4 className={styles.colTitle}>Servicios</h4>
          <ul className={styles.linkList}>
            <li><Link to="/servicios" className={styles.link}>Ejecución de Obras Civiles e Infraestructura</Link></li>
            <li><Link to="/servicios" className={styles.link}>Supervisión de Obras</Link></li>
            <li><Link to="/servicios" className={styles.link}>Inspección Técnica de Obras</Link></li>
            <li><Link to="/servicios" className={styles.link}>Gerencia de Proyectos</Link></li>
            <li><Link to="/servicios" className={styles.link}>Metrados, Valorizaciones y Costos</Link></li>
            <li><Link to="/servicios" className={styles.link}>Peritaje de Ingeniería Civil</Link></li>
          </ul>
        </div>

        <div className={styles.sectorsCol}>
          <h4 className={styles.colTitle}>Sectores</h4>
          <ul className={styles.linkList}>
            <li><Link to="/proyectos" className={styles.link}>Educación</Link></li>
            <li><Link to="/proyectos" className={styles.link}>Salud</Link></li>
            <li><Link to="/proyectos" className={styles.link}>Residencial</Link></li>
            <li><Link to="/proyectos" className={styles.link}>Retail</Link></li>
          </ul>
        </div>

      </div>

      <div className={styles.copyrightRow}>
        <span>&copy; {currentYear} {COMPANY.legalName}. Todos los derechos reservados.</span>
      </div>
    </footer>
  );
}
