import { useState, useEffect } from 'react';
import { HardHat, Menu, X, PhoneCall } from 'lucide-react';
import ShinyText from './animations/ShinyText';
import styles from '../styles/Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`} id="main-header">
      <a href="#hero" className={styles.logo} onClick={closeMenu}>
        <div className={styles.logoIconBox}>
          <div className={styles.logoIconInner}></div>
        </div>
        <span className={styles.logoText}>
          UNI<ShinyText text="CONSTRUCCIONES" className={styles.logoAccent} speed={2.5} color={isScrolled ? '#F3F3F3' : '#800020'} shineColor={isScrolled ? '#FFFFFF' : '#A63A52'} spread={120} delay={0.8} />
        </span>
      </a>

      <nav className={`${styles.nav} ${isMenuOpen ? styles.open : ''}`} id="main-nav">
        <a href="#hero" className={styles.navLink} onClick={closeMenu}>Inicio</a>
        <a href="#about" className={styles.navLink} onClick={closeMenu}>Sobre Nosotros</a>
        <a href="#services" className={styles.navLink} onClick={closeMenu}>Servicios</a>
        <a href="#trabajo" className={styles.navLink} onClick={closeMenu}>Trabajo</a>
        <a href="#valores" className={styles.navLink} onClick={closeMenu}>Valores</a>
        <a href="#contact" className={styles.contactBtn} onClick={closeMenu}>
          <PhoneCall size={16} style={{ marginRight: '8px' }} /> Contactar
        </a>
      </nav>

      <button className={styles.mobileMenuBtn} onClick={toggleMenu} aria-label="Toggle menu" id="mobile-menu-toggle">
        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </header>
  );
}
