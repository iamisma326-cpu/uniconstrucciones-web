import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HardHat, PhoneCall } from 'lucide-react';
import ShinyText from './animations/ShinyText';
import StaggeredMenu from './animations/StaggeredMenu';
import styles from '../styles/Header.module.css';

const menuItems = [
  { label: 'Inicio', ariaLabel: 'Ir al inicio', link: '/' },
  { label: 'Nosotros', ariaLabel: 'Conócenos', link: '/nosotros' },
  { label: 'Servicios', ariaLabel: 'Ver servicios', link: '/servicios' },
  { label: 'Trabajo', ariaLabel: 'Ver nuestro trabajo', link: '/trabajo' },
  { label: 'Valores', ariaLabel: 'Ver nuestros valores', link: '/nosotros#valores' },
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
          <div className={styles.logoIconBox}>
            <div className={styles.logoIconInner}></div>
          </div>
          <span className={styles.logoText}>
            UNI<ShinyText text="CONSTRUCCIONES" className={styles.logoAccent} speed={2.5} color={isScrolled ? '#F3F3F3' : '#800020'} shineColor={isScrolled ? '#FFFFFF' : '#A63A52'} spread={120} delay={0.8} />
          </span>
        </Link>

        <nav className={styles.nav} id="main-nav">
          <Link to="/" className={styles.navLink}>Inicio</Link>
          <Link to="/nosotros" className={styles.navLink}>Sobre Nosotros</Link>
          <Link to="/servicios" className={styles.navLink}>Servicios</Link>
          <Link to="/trabajo" className={styles.navLink}>Trabajo</Link>
          <Link to="/nosotros#valores" className={styles.navLink}>Valores</Link>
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
        menuButtonColor="#ffffff"
        openMenuButtonColor="#800020"
        changeMenuColorOnOpen
        colors={['#FFFFFF', '#F3F3F3', '#A63A52', '#800020']}
        accentColor="#800020"
        isFixed
        closeOnClickAway
        onNavigate={(link) => navigate(link)}
        logo={
          <div className={styles.menuLogo}>
            <div className={styles.menuLogoBox}>
              <div className={styles.menuLogoInner}></div>
            </div>
            <span className={styles.menuLogoText}>
              UNI<span className={styles.menuLogoAccent}>CONSTRUCCIONES</span>
            </span>
          </div>
        }
      />
    </>
  );
}
