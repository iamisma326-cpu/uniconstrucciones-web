import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';
import ShinyText from './animations/ShinyText';
import StaggeredMenu from './animations/StaggeredMenu';
import BrandTypewriter from './animations/BrandTypewriter';
import styles from '../styles/Header.module.css';

// La animación de escritura del nombre de la marca se reproduce una única vez
// por cada recarga real de la página principal ("/"). El valor se calcula al
// cargar el módulo: una recarga (F5) lo reevalúa, mientras que la navegación
// SPA entre rutas ni recarga el módulo ni remonta el Header, así que no se
// repite. También se omite si el usuario prefiere movimiento reducido.
const brandIntroEligible =
  typeof window !== 'undefined' &&
  window.location.pathname === '/' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const menuItems = [
  { label: 'Inicio', ariaLabel: 'Ir al inicio', link: '/' },
  { label: 'Nosotros', ariaLabel: 'Conócenos', link: '/nosotros' },
  { label: 'Servicios', ariaLabel: 'Ver servicios', link: '/servicios' },
  { label: 'Trabajo', ariaLabel: 'Ver nuestro trabajo', link: '/trabajo' },
  { label: 'Contacto', ariaLabel: 'Contactar', link: '/contacto' }
];

const socialItems = [
  { label: 'LinkedIn', link: 'https://linkedin.com' },
  { label: 'Facebook', link: 'https://facebook.com' },
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'Twitter', link: 'https://twitter.com' }
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  // La intro escrita termina (o se omite de entrada) según la elegibilidad.
  const [brandIntroDone, setBrandIntroDone] = useState(!brandIntroEligible);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop header (> 1024px): horizontal nav */}
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`} id="main-header">
        <Link to="/" className={styles.logo}>
          <img src="/imgs/logo.webp" alt="Logo de Uniconstrucciones" className={styles.logoImg} width={44} height={44} draggable={false} onError={(e) => { (e.target as HTMLImageElement).src = '/imgs/logo.png'; }} />
          <span className={styles.logoText}>
            {brandIntroDone ? (
              <>
                UNI<ShinyText text="CONSTRUCCIONES" className={styles.logoAccent} speed={2.5} color="#800020" shineColor="#A63A52" spread={120} delay={0.8} />
              </>
            ) : (
              <BrandTypewriter onComplete={() => setBrandIntroDone(true)} />
            )}
          </span>
        </Link>

        <nav className={styles.nav} id="main-nav">
          <Link to="/" className={styles.navLink}>Inicio</Link>
          <Link to="/nosotros" className={styles.navLink}>Sobre Nosotros</Link>
          <Link to="/servicios" className={styles.navLink}>Servicios</Link>
          <Link to="/trabajo" className={styles.navLink}>Trabajo</Link>
          <Link to="/contacto" className={styles.contactBtn}>
            <PhoneCall size={16} style={{ marginRight: '8px' }} /> Contactar
          </Link>
        </nav>
      </header>

      {/* Mobile/tablet header (<= 1024px): staggered full-screen menu with the brand logo */}
      <StaggeredMenu
        className={styles.staggeredWrap}
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials
        displayItemNumbering
        menuButtonColor="#222222"
        openMenuButtonColor="#222222"
        colors={['#FFFFFF', '#F3F3F3', '#A63A52', '#800020']}
        accentColor="#800020"
        isFixed
        closeOnClickAway
        onNavigate={(link) => navigate(link)}
        logo={
          <div className={styles.menuLogo}>
            <img src="/imgs/logo.webp" alt="Logo de Uniconstrucciones" className={styles.menuLogoImg} width={44} height={44} draggable={false} onError={(e) => { (e.target as HTMLImageElement).src = '/imgs/logo.png'; }} />
            <span className={styles.menuLogoText}>
              {brandIntroDone ? (
                <>
                  UNI<span className={styles.menuLogoAccent}>CONSTRUCCIONES</span>
                </>
              ) : (
                <BrandTypewriter onComplete={() => setBrandIntroDone(true)} />
              )}
            </span>
          </div>
        }
      />
    </>
  );
}
