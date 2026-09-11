import { motion } from 'motion/react';
import { Building2, GraduationCap, HeartPulse, Store, Handshake } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import { CLIENTS } from '../data/company';
import styles from '../styles/Clients.module.css';

const SECTOR_ICONS = [
  { icon: <GraduationCap size={22} />, label: 'Educación' },
  { icon: <HeartPulse size={22} />, label: 'Salud' },
  { icon: <Building2 size={22} />, label: 'Residencial' },
  { icon: <Store size={22} />, label: 'Retail' }
];

export default function Clients() {
  return (
    <motion.section
      className={`section-padding ${styles.clients}`}
      id="clientes"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            <Handshake size={14} /> Confían en Nosotros
          </span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            Clientes y Aliados Estratégicos
          </ScrollFloat>
          <p className={styles.subtitle}>
            A lo largo de nuestra trayectoria hemos colaborado con instituciones del sector público y
            privado, consolidando nuestra reputación como un aliado estratégico confiable.
          </p>
        </div>

        {/* Sectores */}
        <div className={styles.sectorsRow}>
          {SECTOR_ICONS.map((sector, i) => (
            <motion.div
              key={sector.label}
              className={styles.sectorChip}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              {sector.icon}
              <span>{sector.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Clientes */}
        <ul className={styles.clientsGrid}>
          {CLIENTS.map((client, i) => (
            <motion.li
              key={client}
              className={styles.clientItem}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.4) }}
            >
              {client}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
