import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, utils } from 'animejs';
import { ArrowRight, Award, ShieldCheck, Briefcase, ClipboardCheck, SearchCheck, HardHat, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollFloat from './animations/ScrollFloat';
import styles from '../styles/HomePreview.module.css';

const previewServices = [
  { icon: <Briefcase size={24} />, title: 'Gerencia de Proyectos' },
  { icon: <ClipboardCheck size={24} />, title: 'Supervisión de Obras' },
  { icon: <SearchCheck size={24} />, title: 'Inspección Técnica de Obras' },
  { icon: <HardHat size={24} />, title: 'Ejecución de Obras' }
];

const stats = [
  { target: 15, suffix: '+', label: 'Años de Experiencia' },
  { target: 4, suffix: '', label: 'Líneas de Servicio' },
  { target: 100, suffix: '%', label: 'Compromiso con la Calidad' }
];

export default function HomePreview() {
  // Valores animados de las estadísticas: cuentan desde 0 al entrar al inicio.
  // NOTA: animejs v4 usa `onUpdate` (no `update`) y `modifier: utils.round()`
  // (no `round:`). Ambos se validaron en runtime contra animejs 4.5.0.
  const [values, setValues] = useState<number[]>([0, 0, 0]);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Respetar la preferencia de movimiento reducido: mostrar los valores finales
    if (reducedMotionRef.current) {
      setValues(stats.map((s) => s.target));
      return;
    }

    const counters = { v0: 0, v1: 0, v2: 0 };
    // Redondear aquí (y no solo vía modifier) garantiza enteros en cada frame
    const sync = () =>
      setValues([
        Math.round(counters.v0),
        Math.round(counters.v1),
        Math.round(counters.v2),
      ]);

    const animation = animate(counters, {
      v0: stats[0].target,
      v1: stats[1].target,
      v2: stats[2].target,
      modifier: utils.round(1),
      ease: 'outExpo',
      duration: 2200,
      delay: 350,
      onUpdate: sync,
      // Red de seguridad: garantiza el valor final aunque el último tick no dispare onUpdate
      onComplete: () => setValues(stats.map((s) => s.target)),
    });

    return () => {
      animation.pause();
    };
  }, []);

  return (
    <section className={`section-padding ${styles.preview}`} id="inicio-resumen">
      <div className={styles.container}>
        {/* Resumen de la empresa */}
        <div className={styles.aboutRow}>
          <div className={styles.aboutText}>
            <span className={styles.badge}>
              <ShieldCheck size={14} /> ¿Quiénes Somos?
            </span>
            <ScrollFloat
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="center bottom+=50%"
              scrollEnd="bottom bottom-=40%"
              stagger={0.03}
              containerClassName={styles.title}
            >
              Ingeniería y construcción que genera valor y confianza
            </ScrollFloat>
            <p className={styles.desc}>
              Somos una empresa peruana dedicada a brindar soluciones integrales para el desarrollo
              eficiente y seguro de proyectos. Nuestro equipo técnico, altamente calificado y con amplia
              experiencia, se especializa en gerencia de proyectos, supervisión e inspección técnica de
              obras y ejecución de obras de infraestructura e inmobiliarias.
            </p>
            <Link to="/nosotros" className={styles.textLink}>
              Conócenos <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.aboutStats}>
            {stats.map((s, i) => (
              <div className={styles.statItem} key={i}>
                <span className={styles.statNum}>{values[i]}{s.suffix}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
            <div className={styles.statBadge}>
              <Award size={20} />
              <span>Certificación internacional PMP® (PMI) e inspectores municipales de obras acreditados por el CIP</span>
            </div>
          </div>
        </div>

        {/* Servicios destacados */}
        <div className={styles.servicesHeader}>
          <span className={styles.badge}>
            <Cpu size={14} /> Nuestros Servicios
          </span>
          <h3 className={styles.servicesTitle}>Gerencia, supervisión y ejecución de obras</h3>
        </div>

        <div className={styles.servicesGrid}>
          {previewServices.map((service, index) => (
            <motion.div
              className={styles.serviceCard}
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.serviceIcon}>{service.icon}</div>
              <h4 className={styles.serviceTitle}>{service.title}</h4>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className={styles.ctaRow}>
          <div className={styles.ctaText}>
            <ShieldCheck size={22} />
            <div>
              <h4 className={styles.ctaTitle}>¿Listo para impulsar su próximo proyecto?</h4>
              <p className={styles.ctaDesc}>Asesoría técnica integral adaptada a su proyecto. Estamos listos para cualquier consulta.</p>
            </div>
          </div>
          <div className={styles.ctaActions}>
            <Link to="/proyectos" className={styles.btnGhost}>
              Ver Proyectos <ArrowRight size={18} />
            </Link>
            <Link to="/contacto" className={styles.btnPrimary}>
              Contactar Ahora <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
