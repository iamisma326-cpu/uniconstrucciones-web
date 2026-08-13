import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { animate, stagger } from 'animejs';
import { Ruler, Building, Landmark, Compass, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import ScrollFloat from './animations/ScrollFloat';
import GlassCard from './GlassCard';
import styles from '../styles/Services.module.css';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  const servicesData: ServiceItem[] = [
    {
      icon: <Ruler size={28} />,
      title: "Diseño de Estructuras",
      description: "Cálculos estructurales de alta precisión adaptados a la zona de alta sismicidad de Lima y todo el Perú, bajo el Reglamento Nacional de Edificaciones (RNE).",
      link: "/contacto"
    },
    {
      icon: <Building size={28} />,
      title: "Construcción Residencial",
      description: "Edificación residencial de alta gama y complejos multifamiliares en los principales distritos de Lima Metropolitana, gestionados bajo metodologías Lean Construction.",
      link: "/contacto"
    },
    {
      icon: <Landmark size={28} />,
      title: "Infraestructura Vial",
      description: "Ingeniería, pavimentación y diseño geométrico de vías urbanas en Lima y carreteras a nivel nacional con alta durabilidad y adaptabilidad climática.",
      link: "/contacto"
    },
    {
      icon: <Compass size={28} />,
      title: "Proyectos Sostenibles",
      description: "Consultoría y construcción eco-eficiente con certificación LEED para proyectos sostenibles en Lima, optimizando recursos hídricos y materiales de bajo impacto.",
      link: "/contacto"
    }
  ];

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
        <span className={styles.badge}>Servicios de Ingeniería</span>
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          containerClassName={styles.title}
        >
          Soluciones integrales de infraestructura en Lima y todo el Perú
        </ScrollFloat>
        <p className={styles.subtitle}>
          Combinamos conocimientos técnicos especializados adaptados a las normativas peruanas y tecnología de vanguardia para responder a los desafíos de diseño y edificación de Lima Metropolitana.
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
            <Link to={service.link} className={styles.cardLink}>
              Saber más <ArrowRight size={16} />
            </Link>
          </GlassCard>
        ))}
      </div>
    </motion.section>
  );
}
