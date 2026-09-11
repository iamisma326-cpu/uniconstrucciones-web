import { motion } from 'motion/react';
import { Target, Eye } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import GlassCard from './GlassCard';
import { MISSION, VISION } from '../data/company';
import styles from '../styles/MissionVision.module.css';

export default function MissionVision() {
  return (
    <motion.section
      className={`section-padding ${styles.missionVision}`}
      id="mision-vision"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>Nuestra Esencia</span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            Misión y Visión
          </ScrollFloat>
          <p className={styles.subtitle}>
            Los principios que nos comprometen a ejecutar cada proyecto bajo los más altos estándares técnicos y normativos.
          </p>
        </div>

        <div className={styles.grid}>
          <GlassCard variant="dark" className={styles.card}>
            <div className={styles.iconWrap} aria-hidden="true">
              <Target size={30} />
            </div>
            <h3 className={styles.cardTitle}>Misión</h3>
            <p className={styles.cardText}>{MISSION}</p>
          </GlassCard>

          <GlassCard variant="dark" className={styles.card}>
            <div className={styles.iconWrap} aria-hidden="true">
              <Eye size={30} />
            </div>
            <h3 className={styles.cardTitle}>Visión</h3>
            <p className={styles.cardText}>{VISION}</p>
          </GlassCard>
        </div>

        <p className={styles.claim}>
          Construimos confianza. Gestionamos resultados.
        </p>
      </div>
    </motion.section>
  );
}
