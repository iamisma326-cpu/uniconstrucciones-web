import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { GraduationCap, BadgeCheck, Briefcase, Award, ArrowRight } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import { COMPANY } from '../data/company';
import styles from '../styles/LeaderSection.module.css';

const LEADER = {
  name: COMPANY.leader.name,
  title: `${COMPANY.leader.role} · ${COMPANY.leader.credential}`,
  photo: '/imgs/leader.webp'
};

const credentials = [
  {
    icon: Award,
    label: 'Certificación',
    value: 'Project Management Professional (PMP) — PMI'
  },
  {
    icon: BadgeCheck,
    label: 'Credenciales CIP',
    value: 'Inspector Municipal de Obras de Edificaciones y Habilitaciones Urbanas, CAT.4'
  },
  {
    icon: Briefcase,
    label: 'Experiencia',
    value: 'Más de 15 años en gerencia, supervisión y ejecución de obras'
  },
  {
    icon: GraduationCap,
    label: 'Formación',
    value: 'Ingeniero Civil titulado y colegiado'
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
            Liderazgo certificado con visión de ingeniería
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
            <div className={styles.leaderPhoto}>
              <img
                src={LEADER.photo}
                alt={`${LEADER.name}, ${LEADER.title} de Uniconstrucciones`}
                className={styles.leaderImg}
                loading="lazy"
              />
            </div>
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
              Nuestra organización nace del compromiso y la visión de un equipo de profesionales con una
              sólida y reconocida trayectoria en el sector de la construcción y la gerencia de proyectos.
              El Ing. Jaime F. Vidal Morales, ingeniero civil certificado como Project Management
              Professional (PMP®) por el Project Management Institute (PMI), lidera cada obra supervisando
              personalmente los frentes de trabajo y aplicando las mejores prácticas de la gestión integral
              de proyectos: planificación, ejecución y control eficientes, con seriedad, responsabilidad,
              calidad y compromiso con cada cliente.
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
