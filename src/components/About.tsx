import { useEffect, useRef, useState } from 'react';
import { animate, stagger, utils } from 'animejs';
import simpleParallax from 'simple-parallax-js/vanilla';
import { Award, ShieldCheck, GraduationCap, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollFloat from './animations/ScrollFloat';
import GlassCard from './GlassCard';
import styles from '../styles/About.module.css';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [stats, setStats] = useState({ years: 0, sectors: 0, satisfaction: 90 });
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
          // NOTA: animejs v4 usa `onUpdate` (no `update`) y `modifier: utils.round()`.
          const statsObj = { years: 0, sectors: 0, satisfaction: 0 };
          const syncStats = () => {
            // Redondear aquí garantiza enteros en cada frame
            setStats({
              years: Math.round(statsObj.years),
              sectors: Math.round(statsObj.sectors),
              satisfaction: Math.round(statsObj.satisfaction),
            });
          };

          animate(statsObj, {
            years: 15,
            sectors: 4,
            satisfaction: 100,
            modifier: utils.round(1), // Redondear a enteros (v4: modifier, no round)
            ease: 'outExpo',
            duration: 2500,
            onUpdate: syncStats,
            onComplete: () => {
              // Red de seguridad: valores finales exactos aunque el último tick no dispare onUpdate
              setStats({ years: 15, sectors: 4, satisfaction: 100 });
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
            alt="Equipo técnico de Uniconstrucciones supervisando una obra de construcción"
            className={`${styles.aboutImage} parallax-img`}
            loading="lazy"
            width={800}
            height={600}
          />
        </div>

        <div className={styles.content}>
          <span className={styles.badge}>¿Quiénes Somos?</span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            Una empresa peruana que construye confianza y gestiona resultados
          </ScrollFloat>
          <p className={styles.description}>
            Somos una empresa peruana cuyo equipo técnico cuenta con más de 15 años de experiencia en los
            diversos rubros de Ingeniería y Construcción, especializándonos en gerencia, supervisión,
            construcción, inspección técnica de obras y asesoría de proyectos inmobiliarios y de
            infraestructura. Trabajamos por el logro efectivo de sus proyectos, abordando aquellas
            oportunidades donde estamos seguros de aportar conocimientos y experiencia.
          </p>

          <div className={styles.valuesGrid}>
            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3 className={styles.valueTitle}>Garantía Técnica</h3>
                <p className={styles.valueDesc}>Cada obra se ejecuta conforme a los más altos estándares técnicos y normativos vigentes (RNE).</p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <Award size={22} />
              </div>
              <div>
                <h3 className={styles.valueTitle}>Calidad Certificada</h3>
                <p className={styles.valueDesc}>Equipo respaldado por certificaciones internacionales y credenciales profesionales: PMP® (PMI) e inspectores CIP Cat. 4.</p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className={styles.valueTitle}>Mejora Continua</h3>
                <p className={styles.valueDesc}>Equipo técnico altamente calificado y en formación permanente para plasmarlo en la ejecución de sus proyectos.</p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <Leaf size={22} />
              </div>
              <div>
                <h3 className={styles.valueTitle}>Desarrollo Sostenible</h3>
                <p className={styles.valueDesc}>Promovemos el desarrollo sostenible y la satisfacción de nuestros clientes en cada proyecto que gestionamos.</p>
              </div>
            </div>
          </div>

          <div className={styles.statsRow}>
            <GlassCard variant="light" className={styles.statItem}>
              <span className={styles.statNum}>{stats.years}+</span>
              <span className={styles.statLabel}>Años de Experiencia</span>
            </GlassCard>
            <GlassCard variant="light" className={styles.statItem}>
              <span className={styles.statNum}>{stats.sectors}</span>
              <span className={styles.statLabel}>Sectores de Obra</span>
            </GlassCard>
            <GlassCard variant="light" className={styles.statItem}>
              <span className={styles.statNum}>{stats.satisfaction}%</span>
              <span className={styles.statLabel}>Compromiso con el Cliente</span>
            </GlassCard>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
