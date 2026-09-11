import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { animate, stagger } from 'animejs';
import {
  Briefcase, ClipboardCheck, SearchCheck, HardHat, ArrowRight, DraftingCompass,
  Building2, Zap, Droplets, Calculator, FileText, FileCheck, Truck, BadgeCheck, Check
} from 'lucide-react';
import { motion } from 'motion/react';
import ScrollFloat from './animations/ScrollFloat';
import GlassCard from './GlassCard';
import { MAIN_SERVICES, SPECIALIZED_SERVICES } from '../data/company';
import styles from '../styles/Services.module.css';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  bullets: string[];
  link: string;
}

const SERVICE_ICONS = [HardHat, ClipboardCheck, SearchCheck, Briefcase];

const SPECIALIZED_ICONS = [
  DraftingCompass, Building2, Zap, Droplets,        // planos arquitectónicos, estructurales, eléctricos, sanitarios
  ClipboardCheck, BadgeCheck, HardHat, Briefcase,   // supervisión, inspectores, ejecución, gestión
  Calculator, FileText, FileCheck, Truck,           // metrados, reforzamiento, trámites, demoliciones
  SearchCheck                                       // peritajes
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const specializedRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);
  const specializedAnimatedRef = useRef(false);

  const servicesData: ServiceItem[] = MAIN_SERVICES.map((service, index) => ({
    icon: <ServiceIcon icon={SERVICE_ICONS[index % SERVICE_ICONS.length]} />,
    title: service.title,
    description: service.description,
    bullets: service.bullets,
    link: '/contacto'
  }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;

          // Stagger card entrances by 200ms as requested
          animate(`.${styles.card}`, {
            opacity: [0, 1],
            translateY: [40, 0],
            delay: stagger(200),
            duration: 1000,
            ease: 'easeOutQuart',
          });
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !specializedAnimatedRef.current) {
          specializedAnimatedRef.current = true;
          animate(`.${styles.specItem}`, {
            opacity: [0, 1],
            translateY: [18, 0],
            delay: stagger(50),
            duration: 600,
            ease: 'easeOutQuad',
          });
        }
      },
      { threshold: 0.1 }
    );

    if (specializedRef.current) {
      observer.observe(specializedRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <motion.section 
      className={`section-padding ${styles.services}`} 
      id="services"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.header}>
        <span className={styles.badge}>Servicios de Ingeniería & Construcción</span>
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          containerClassName={styles.title}
        >
          Gerencia, supervisión y ejecución de obras civiles
        </ScrollFloat>
        <p className={styles.subtitle}>
          El valor diferencial es la calidad, la experiencia y la optimización de recursos en sus proyectos: servicios integrales adaptados a las características comerciales, técnicas y financieras de cada proyecto.
        </p>
      </div>

      <div className={styles.grid} ref={containerRef}>
        {servicesData.map((service, index) => (
          <GlassCard variant="dark" className={styles.card} key={index} id={`service-card-${index}`}>
            <div className={styles.iconContainer}>
              {service.icon}
            </div>
            <div className={styles.cardAccentLine} style={{ backgroundColor: index % 2 === 0 ? 'var(--color-primary-light)' : 'rgba(255, 255, 255, 0.65)' }}></div>
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <p className={styles.cardDesc}>{service.description}</p>
            <ul className={styles.cardBullets}>
              {service.bullets.map((bullet, bulletIdx) => (
                <li key={bulletIdx}>
                  <Check size={15} /> {bullet}
                </li>
              ))}
            </ul>
            <Link to={service.link} className={styles.cardLink}>
              Solicitar servicio <ArrowRight size={16} />
            </Link>
          </GlassCard>
        ))}
      </div>

      {/* Servicios especializados complementarios */}
      <div className={styles.specialized} ref={specializedRef}>
        <h3 className={styles.specializedTitle}>Servicios Especializados</h3>
        <p className={styles.specializedSubtitle}>
          Complementamos nuestra oferta con servicios técnicos especializados para cada etapa de su proyecto.
        </p>
        <div className={styles.specializedGrid}>
          {SPECIALIZED_SERVICES.map((service, index) => {
            const Icon = SPECIALIZED_ICONS[index % SPECIALIZED_ICONS.length];
            return (
              <div className={styles.specItem} key={service.label}>
                <span className={styles.specIcon}>
                  <Icon size={18} />
                </span>
                <span className={styles.specLabel}>{service.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

function ServiceIcon({ icon: Icon }: { icon: typeof HardHat }) {
  return <Icon size={28} />;
}
