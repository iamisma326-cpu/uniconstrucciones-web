import { useState, useEffect } from 'react';
import { HardHat, PhoneCall } from 'lucide-react';
import ShinyText from './animations/ShinyText';
import StaggeredMenu from './animations/StaggeredMenu';
import styles from '../styles/Header.module.css';

const menuItems = [
  { label: 'Inicio', ariaLabel: 'Ir al inicio', link: '#hero' },
  { label: 'Nosotros', ariaLabel: 'Conócenos', link: '#about' },
  { label: 'Servicios', ariaLabel: 'Ver servicios', link: '#services' },
  { label: 'Trabajo', ariaLabel: 'Ver nuestro trabajo', link: '#trabajo' },
  { label: 'Valores', ariaLabel: 'Ver nuestros valores', link: '#valores' },
  { label: 'Contacto', ariaLabel: 'Contactar', link: '#contact' }
];

const socialItems = [
  { label: 'LinkedIn', link: 'https://linkedin.com' },
  { label: 'Facebook', link: 'https://facebook.com' },
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'Twitter', link: 'https://twitter.com' }
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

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
        <a href="#hero" className={styles.logo}>
          <div className={styles.logoIconBox}>
            <div className={styles.logoIconInner}></div>
          </div>
          <span className={styles.logoText}>
            UNI<ShinyText text="CONSTRUCCIONES" className={styles.logoAccent} speed={2.5} color={isScrolled ? '#F3F3F3' : '#800020'} shineColor={isScrolled ? '#FFFFFF' : '#A63A52'} spread={120} delay={0.8} />
          </span>
        </a>

        <nav className={styles.nav} id="main-nav">
          <a href="#hero" className={styles.navLink}>Inicio</a>
          <a href="#about" className={styles.navLink}>Sobre Nosotros</a>
          <a href="#services" className={styles.navLink}>Servicios</a>
          <a href="#trabajo" className={styles.navLink}>Trabajo</a>
          <a href="#valores" className={styles.navLink}>Valores</a>
          <a href="#contact" className={styles.contactBtn}>
            <PhoneCall size={16} style={{ marginRight: '8px' }} /> Contactar
          </a>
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
