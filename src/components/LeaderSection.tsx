import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { GraduationCap, Landmark, Briefcase, BadgeCheck, ArrowRight } from 'lucide-react';
import ProfileCard from './animations/ProfileCard';
import ScrollFloat from './animations/ScrollFloat';
import styles from '../styles/LeaderSection.module.css';

// ⚠️ DATOS DEL LÍDER — reemplaza los placeholders cuando tengas la información real
const LEADER = {
  name: '[Nombre del Gerente General]',
  title: 'Gerente General · Ingeniero Civil',
  handle: 'Ing. Civil',
  status: 'Colegiado CIP · Lima, Perú',
  university: '[Universidad]',
  years: '[X]',
  photo: '/imgs/leader.webp'
};

const credentials = [
  {
    icon: GraduationCap,
    label: 'Formación',
    value: 'Ingeniero Civil titulado'
  },
  {
    icon: Landmark,
    label: 'Universidad',
    value: LEADER.university
  },
  {
    icon: Briefcase,
    label: 'Experiencia',
    value: `${LEADER.years}+ años liderando obras`
  },
  {
    icon: BadgeCheck,
    label: 'Colegiación',
    value: 'Colegiado · CIP'
  }
];

export default function LeaderSection() {
  const navigate = useNavigate();

  const handleContactClick = useCallback(() => {
    navigate('/contacto');
  }, [navigate]);

  return (
    <motion.section
      className={`section-padding ${styles.leader}`}
      id="lider"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.badge}>Nuestro Líder</span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            Liderazgo con visión de ingeniería
          </ScrollFloat>
          <p className={styles.subtitle}>
            Detrás de cada obra hay una cabeza que la piensa, la planifica y la responde: el gerente general de UNICONSTRUCCIONES.
          </p>
        </motion.div>

        <div className={styles.grid}>
          <motion.div
            className={styles.cardWrap}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProfileCard
              name={LEADER.name}
              title={LEADER.title}
              handle={LEADER.handle}
              status={LEADER.status}
              contactText="Contáctanos"
              avatarUrl={LEADER.photo}
              showUserInfo
              enableTilt
              enableMobileTilt={false}
              onContactClick={handleContactClick}
              behindGlowColor="rgba(128, 0, 32, 0.6)"
              behindGlowEnabled
              className="pc-card-wrapper--leader"
            />
          </motion.div>

          <motion.div
            className={styles.info}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className={styles.name}>{LEADER.name}</h3>
            <p className={styles.role}>{LEADER.title}</p>
            <p className={styles.bio}>
              Nuestro gerente general es un ingeniero civil titulado y colegiado, graduado de {LEADER.university},
              con más de {LEADER.years} años de experiencia liderando proyectos de construcción en Lima y el Perú.
              Su visión combina el rigor técnico con un liderazgo cercano: supervisa personalmente cada obra,
              promueve una cultura de seguridad en todos los frentes y exige los más altos estándares de calidad
              en cada entrega.
            </p>

            <ul className={styles.creds}>
              {credentials.map((cred) => {
                const Icon = cred.icon;
                return (
                  <li key={cred.label} className={styles.credItem}>
                    <span className={styles.credIcon}>
                      <Icon size={20} />
                    </span>
                    <span className={styles.credText}>
                      <span className={styles.credLabel}>{cred.label}</span>
                      <span className={styles.credValue}>{cred.value}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <motion.button
              className={styles.ctaBtn}
              onClick={handleContactClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Trabaja con nosotros <ArrowRight size={16} className={styles.ctaIcon} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
