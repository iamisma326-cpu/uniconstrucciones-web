import React, { useCallback, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, GraduationCap, HeartPulse, Building2, Store, Layers, Ruler, ArrowRight } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import { PROJECTS, getMapsUrl } from '../data/company';
import styles from '../styles/Projects.module.css';

const SECTOR_FILTERS = [
  { key: 'todos', label: 'Todos' },
  { key: 'Educación', label: 'Educación' },
  { key: 'Salud', label: 'Salud' },
  { key: 'Residencial', label: 'Residencial' },
  { key: 'Retail', label: 'Retail' },
] as const;

type FilterKey = (typeof SECTOR_FILTERS)[number]['key'];

const SECTOR_ICONS: Record<string, React.ReactNode> = {
  'Educación': <GraduationCap size={16} />,
  'Salud': <HeartPulse size={16} />,
  'Residencial': <Building2 size={16} />,
  'Retail': <Store size={16} />,
};

export default function Projects() {
  const [filter, setFilter] = useState<FilterKey>('todos');

  const filtered = useMemo(
    () => (filter === 'todos' ? PROJECTS : PROJECTS.filter((p) => p.sector === filter)),
    [filter]
  );

  const handleFilter = useCallback((key: FilterKey) => setFilter(key), []);

  return (
    <section className={`section-padding ${styles.projects}`} id="proyectos">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            <Layers size={14} /> Portafolio
          </span>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
            containerClassName={styles.title}
          >
            Proyectos Gerenciados, Supervisados y Ejecutados
          </ScrollFloat>
          <p className={styles.subtitle}>
            Obras en los sectores de educación, salud, residencial y retail: cada proyecto garantizado por
            la experiencia de nuestro personal, altamente calificado en el sector inmobiliario y de construcción.
          </p>
        </div>

        {/* Filtros por sector */}
        <div className={styles.filters} role="tablist" aria-label="Filtrar proyectos por sector">
          {SECTOR_FILTERS.map((s) => (
            <button
              key={s.key}
              role="tab"
              aria-selected={filter === s.key}
              className={`${styles.filterBtn} ${filter === s.key ? styles.filterActive : ''}`}
              onClick={() => handleFilter(s.key)}
            >
              {s.key !== 'todos' && SECTOR_ICONS[s.key]}
              {s.label}
            </button>
          ))}
        </div>

        {/* Conteo */}
        <p className={styles.count}>
          {filtered.length} {filtered.length === 1 ? 'proyecto' : 'proyectos'}
          {filter !== 'todos' ? ` en ${filter}` : ' en portafolio'}
        </p>

        {/* Grid de proyectos */}
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.name}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.sectorChip}>
                    {SECTOR_ICONS[project.sector]}
                    {project.sector}
                  </span>
                  {project.area && (
                    <span className={styles.areaChip}>
                      <Ruler size={13} /> {project.area}
                    </span>
                  )}
                </div>

                <h3 className={styles.cardTitle}>{project.name}</h3>

                <p className={styles.cardLocation}>
                  <MapPin size={14} /> {project.location}
                </p>

                <ul className={styles.cardDetails}>
                  {project.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>

                <div className={styles.cardFooter}>
                  <span className={styles.roleChip}>{project.role}</span>
                  <a
                    href={getMapsUrl(project)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mapsBtn}
                    aria-label={`Ver ubicación de ${project.name} en Google Maps`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Navigation size={14} /> Ver ubicación
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <div className={styles.ctaWrap}>
          <p className={styles.ctaText}>
            ¿Tiene un proyecto en mente? Trabajemos juntos por el logro efectivo de sus objetivos.
          </p>
          <a href="/contacto" className={styles.ctaButton}>
            Solicitar asesoría <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
