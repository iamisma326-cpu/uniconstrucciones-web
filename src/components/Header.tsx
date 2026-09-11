import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';
import ShinyText from './animations/ShinyText';
import StaggeredMenu from './animations/StaggeredMenu';
import BrandTypewriter from './animations/BrandTypewriter';
import styles from '../styles/Header.module.css';

const menuItems = [
  { label: 'Inicio', ariaLabel: 'Ir al inicio', link: '/' },
  { label: 'Nosotros', ariaLabel: 'Conócenos', link: '/nosotros' },
  { label: 'Servicios', ariaLabel: 'Ver servicios', link: '/servicios' },
  { label: 'Proyectos', ariaLabel: 'Ver nuestros proyectos', link: '/proyectos' },
  { label: 'Trabajo', ariaLabel: 'Ver nuestro trabajo', link: '/trabajo' },
  { label: 'Contacto', ariaLabel: 'Contactar', link: '/contacto' }
];

const socialItems = [
  { label: 'LinkedIn', link: 'https://linkedin.com' },
  { label: 'Facebook', link: 'https://facebook.com' },
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'Twitter', link: 'https://twitter.com' }
];

// Devuelve true solo si el usuario NO ha pedido movimiento reducido. La
// evaluación se hace en cada render (no a nivel de módulo) para que el cambio
// de la preferencia del sistema se respete sin recargar.
function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  // Token que se incrementa en cada entrada a "/". Lo usamos como `key` del
  // BrandTypewriter para forzar su remontaje y reiniciar la animación de
  // escritura desde cero, sin necesidad de que el Header se desmonte.
  const [homeEntryToken, setHomeEntryToken] = useState(0);
  // Estado compartido por las dos instancias del typewriter (desktop y menú
  // móvil): arranca en `true` cuando la ruta actual no es "/" (no hay
  // animación) o cuando el usuario prefiere movimiento reducido.
  const [brandIntroDone, setBrandIntroDone] = useState(
    () => typeof window === 'undefined' || window.location.pathname !== '/' || prefersReducedMotion()
  );
  // Evita que las dos instancias llamen onComplete dos veces (idempotente).
  const completedRef = useRef(!brandIntroDone);

  // Cada vez que el usuario entra a la página principal (pathname "/"),
  // incrementamos el token. El `key` del BrandTypewriter está atado a este
  // token, así que cada entrada a "/" remonta el componente y reinicia la
  // animación de escritura. Si el usuario navega a "/contacto" y vuelve a
  // "/", el token se incrementa otra vez y la animación vuelve a aparecer.
  useEffect(() => {
    if (location.pathname === '/' && !prefersReducedMotion()) {
      completedRef.current = false;
      setBrandIntroDone(false);
      setHomeEntryToken((t) => t + 1);
    }
  }, [location.pathname]);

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
    <BrandTypewriter key={homeEntryToken} onComplete={handleBrandComplete} />
  );

  const brandMenuText = brandIntroDone ? (
    <>
      UNI<span className={styles.menuLogoAccent}>CONSTRUCCIONES</span>
    </>
  ) : (
    <BrandTypewriter key={homeEntryToken} onComplete={handleBrandComplete} />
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
          <Link to="/nosotros" className={styles.navLink}>Nosotros</Link>
          <Link to="/servicios" className={styles.navLink}>Servicios</Link>
          <Link to="/proyectos" className={styles.navLink}>Proyectos</Link>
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
