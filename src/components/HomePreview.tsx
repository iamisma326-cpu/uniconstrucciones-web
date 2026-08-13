import { Link } from 'react-router-dom';
import { ArrowRight, Award, ShieldCheck, Ruler, Building, Landmark, Compass, Cpu, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollFloat from './animations/ScrollFloat';
import styles from '../styles/HomePreview.module.css';

const previewServices = [
  { icon: <Ruler size={24} />, title: 'Diseño Estructural' },
  { icon: <Building size={24} />, title: 'Construcción Residencial' },
  { icon: <Landmark size={24} />, title: 'Infraestructura Vial' },
  { icon: <Compass size={24} />, title: 'Proyectos Sostenibles' }
];

const stats = [
  { value: '15+', label: 'Años de Historia' },
  { value: '280+', label: 'Obras Completadas' },
  { value: '98%', label: 'Índice de Confianza' }
];

export default function HomePreview() {
  return (
    <section className={`section-padding ${styles.preview}`} id="inicio-resumen">
      <div className={styles.container}>
        {/* Resumen de la empresa */}
        <div className={styles.aboutRow}>
          <div className={styles.aboutText}>
            <span className={styles.badge}>
              <ShieldCheck size={14} /> Sobre Nosotros
            </span>
            <ScrollFloat
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="center bottom+=50%"
              scrollEnd="bottom bottom-=40%"
              stagger={0.03}
              containerClassName={styles.title}
            >
              Ingeniería civil que cimenta confianza
            </ScrollFloat>
            <p className={styles.desc}>
              Con más de una década liderando proyectos de ingeniería civil en Lima y todo el Perú, combinamos
              tecnología BIM, prácticas sostenibles e ingeniería estructural robusta para asegurar la durabilidad
              y funcionalidad de cada obra.
            </p>
            <Link to="/nosotros" className={styles.textLink}>
              Conoce nuestra historia <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.aboutStats}>
            {stats.map((s, i) => (
              <div className={styles.statItem} key={i}>
                <span className={styles.statNum}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
            <div className={styles.statBadge}>
              <Award size={20} />
              <span>Comprometidos con la calidad, la seguridad y el cumplimiento en cada obra</span>
            </div>
          </div>
        </div>

        {/* Servicios destacados */}
        <div className={styles.servicesHeader}>
          <span className={styles.badge}>
            <Cpu size={14} /> Nuestros Servicios
          </span>
          <h3 className={styles.servicesTitle}>Soluciones integrales de infraestructura</h3>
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
            <Leaf size={22} />
            <div>
              <h4 className={styles.ctaTitle}>¿Listo para cimentar su próximo proyecto?</h4>
              <p className={styles.ctaDesc}>Cotizaciones detalladas y consultoría inicial sin costo.</p>
            </div>
          </div>
          <div className={styles.ctaActions}>
            <Link to="/servicios" className={styles.btnGhost}>
              Ver Servicios <ArrowRight size={18} />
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
