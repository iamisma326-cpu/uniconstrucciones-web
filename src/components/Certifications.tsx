import { motion } from 'motion/react';
import { Award, BadgeCheck, ShieldCheck, HardHat } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import { COMPANY } from '../data/company';
import styles from '../styles/Certifications.module.css';

const ICONS = [Award, BadgeCheck, BadgeCheck, HardHat];

export default function Certifications() {
  return (
    <motion.section
      className={`section-padding ${styles.certifications}`}
      id="certificaciones"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            <ShieldCheck size={14} /> Respaldo Profesional
          </span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            Certificaciones y Credenciales
          </ScrollFloat>
          <p className={styles.subtitle}>
            En UNICONSTRUCCIONES nos comprometemos con la mejora continua: contamos con un equipo técnico
            altamente calificado, respaldado por certificaciones internacionales y credenciales profesionales
            que garantizan una adecuada formación profesional para plasmarla en la ejecución de sus proyectos.
          </p>
        </div>

        <div className={styles.grid}>
          {COMPANY.certifications.map((cert, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <motion.article
                key={cert.title}
                className={styles.card}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.iconWrap}>
                    <Icon size={26} />
                  </span>
                  <span className={styles.badgeChip}>{cert.badge}</span>
                </div>
                <h3 className={styles.cardTitle}>{cert.title}</h3>
                <p className={styles.cardIssuer}>{cert.issuer}</p>
                <p className={styles.cardDesc}>{cert.description}</p>
              </motion.article>
            );
          })}
        </div>

        <p className={styles.footNote}>
          Estas acreditaciones respaldan nuestro compromiso con la excelencia técnica y reflejan nuestra
          responsabilidad social como organización.
        </p>
      </div>
    </motion.section>
  );
}
