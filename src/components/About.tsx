import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import simpleParallax from 'simple-parallax-js/vanilla';
import { Award, Shield, Cpu, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollFloat from './animations/ScrollFloat';
import GlassCard from './GlassCard';
import styles from '../styles/About.module.css';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [stats, setStats] = useState({ years: 0, projects: 0, satisfaction: 90 });
  const animatedRef = useRef(false);

  useEffect(() => {
    // 1. Parallax initialization
    if (imageRef.current) {
      const parallaxInstance = new simpleParallax(imageRef.current, {
        delay: 0.5,
        orientation: 'up',
        scale: 1.25,
        overflow: true,
      });

      return () => {
        parallaxInstance.destroy();
      };
    }
  }, []);

  useEffect(() => {
    // 2. IntersectionObserver to trigger statistics counters
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;

          // Target values
          const statsObj = { years: 0, projects: 0, satisfaction: 0 };

          animate(statsObj, {
            years: 15,
            projects: 280,
            satisfaction: 98,
            round: 1, // Round values to integers
            ease: 'easeOutExpo',
            duration: 2500,
            update: () => {
              setStats({
                years: statsObj.years,
                projects: statsObj.projects,
                satisfaction: statsObj.satisfaction,
              });
            },
          });

          // Text entries fade in too
          animate(`.${styles.valueItem}`, {
            opacity: [0, 1],
            translateY: [20, 0],
            delay: stagger(150),
            ease: 'easeOutQuad',
            duration: 800,
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <motion.section 
      className={`section-padding ${styles.about}`} 
      id="about" 
      ref={sectionRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.container}>
        <div className={styles.imageWrapper}>
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200"
            alt="Ingeniero civil inspeccionando estructura en obra de construcción"
            className={`${styles.aboutImage} parallax-img`}
            loading="lazy"
            width={800}
            height={600}
          />
        </div>

        <div className={styles.content}>
          <span className={styles.badge}>Sobre Nosotros</span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            Diseñamos infraestructuras resilientes con integridad y precisión
          </ScrollFloat>
          <p className={styles.description}>
            Con más de una década liderando proyectos de ingeniería civil, somos referentes en planificar y ejecutar obras complejas. Nuestro enfoque combina las últimas tecnologías digitales de modelado, prácticas sostenibles e ingeniería estructural robusta para asegurar la durabilidad y funcionalidad de cada obra.
          </p>

          <div className={styles.valuesGrid}>
            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <Shield size={22} />
              </div>
              <div>
                <h3 className={styles.valueTitle}>Rigurosa Seguridad</h3>
                <p className={styles.valueDesc}>Cero compromisos. Cada cimiento se diseña superando los estándares sísmicos y de carga vigentes.</p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <Award size={22} />
              </div>
              <div>
                <h3 className={styles.valueTitle}>Precisión Técnica</h3>
                <p className={styles.valueDesc}>Utilizamos BIM avanzado para prever colisiones estructurales y garantizar un presupuesto exacto.</p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <Cpu size={22} />
              </div>
              <div>
                <h3 className={styles.valueTitle}>Tecnología Moderna</h3>
                <p className={styles.valueDesc}>Modelado paramétrico 3D, simulaciones dinámicas y materiales constructivos inteligentes.</p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <Leaf size={22} />
              </div>
              <div>
                <h3 className={styles.valueTitle}>Sostenibilidad Civil</h3>
                <p className={styles.valueDesc}>Reducción de huella de carbono incorporando materiales reciclados y optimización del agua.</p>
              </div>
            </div>
          </div>

          <div className={styles.statsRow}>
            <GlassCard variant="light" className={styles.statItem}>
              <span className={styles.statNum}>{stats.years}+</span>
              <span className={styles.statLabel}>Años de Historia</span>
            </GlassCard>
            <GlassCard variant="light" className={styles.statItem}>
              <span className={styles.statNum}>{stats.projects}+</span>
              <span className={styles.statLabel}>Obras Completadas</span>
            </GlassCard>
            <GlassCard variant="light" className={styles.statItem}>
              <span className={styles.statNum}>{stats.satisfaction}%</span>
              <span className={styles.statLabel}>Índice de Confianza</span>
            </GlassCard>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
