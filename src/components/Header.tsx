import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';
import ShinyText from './animations/ShinyText';
import StaggeredMenu from './animations/StaggeredMenu';
import BrandTypewriter from './animations/BrandTypewriter';
import styles from '../styles/Header.module.css';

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

// La animación de escritura se reproduce una vez por cada carga real de la
// página principal ("/"). Un F5 recarga el módulo, vuelve a evaluar esta
// expresión y se re-anima. La navegación SPA entre rutas no recarga el módulo
// ni remonta el Header, así que la animación no se repite. También se omite
// si el usuario prefiere movimiento reducido.
const brandIntroEligible =
  typeof window !== 'undefined' &&
  window.location.pathname === '/' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  // Estado único compartido por las dos instancias del typewriter (desktop y
  // móvil): cuando una termina, ambas pasan al modo "estático" en el mismo
  // render, evitando parpadeos.
  const [brandIntroDone, setBrandIntroDone] = useState(!brandIntroEligible);
  const navigate = useNavigate();
  // Evita que las dos instancias llamen onComplete dos veces (idempotente).
  const completedRef = useRef(!brandIntroEligible);

  const handleBrandComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setBrandIntroDone(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const brandText = brandIntroDone ? (
    <>
      UNI<ShinyText text="CONSTRUCCIONES" className={styles.logoAccent} speed={2.5} color="#800020" shineColor="#A63A52" spread={120} delay={0.8} />
    </>
  ) : (
    <BrandTypewriter onComplete={handleBrandComplete} />
  );

  const brandMenuText = brandIntroDone ? (
    <>
      UNI<span className={styles.menuLogoAccent}>CONSTRUCCIONES</span>
    </>
  ) : (
    <BrandTypewriter onComplete={handleBrandComplete} />
  );

  return (
    <>
      {/* Desktop header (> 1024px): horizontal nav */}
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`} id="main-header">
        <Link to="/" className={styles.logo}>
          <img src="/imgs/logo.webp" alt="Logo de Uniconstrucciones" className={styles.logoImg} width={44} height={44} draggable={false} onError={(e) => { (e.target as HTMLImageElement).src = '/imgs/logo.png'; }} />
          <span className={styles.logoText}>
            {brandText}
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
              {brandMenuText}
            </span>
          </div>
        }
      />
    </>
  );
}
