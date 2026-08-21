import { motion } from 'motion/react';
import { Camera } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import Masonry from './animations/Masonry';
import styles from '../styles/GalleryCompleted.module.css';

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

const baseHeight = isMobile ? 200 : 400;

const obrasItems = [
  {
    id: 'oc-1',
    img: '/imgs/obra-1.webp',
    fallback: '/imgs/obra-1.jpeg',
    url: '/imgs/obra-1.jpeg',
    height: baseHeight + (isMobile ? 30 : 60),
    label: 'Escaleras y Acabados'
  },
  {
    id: 'oc-2',
    img: '/imgs/obra-2.webp',
    fallback: '/imgs/obra-2.jpeg',
    url: '/imgs/obra-2.jpeg',
    height: baseHeight - (isMobile ? 10 : 0),
    label: 'Instalación de Cerámica'
  },
  {
    id: 'oc-3',
    img: '/imgs/obra-3.webp',
    fallback: '/imgs/obra-3.jpeg',
    url: '/imgs/obra-3.jpeg',
    height: baseHeight + (isMobile ? 10 : 30),
    label: 'Acabados en Pared'
  },
  {
    id: 'oc-4',
    img: '/imgs/obra-4.webp',
    fallback: '/imgs/obra-4.jpeg',
    url: '/imgs/obra-4.jpeg',
    height: baseHeight - (isMobile ? 20 : 20),
    label: 'Pisos y Porcelanatos'
  },
  {
    id: 'oc-5',
    img: '/imgs/obra-5.webp',
    fallback: '/imgs/obra-5.jpeg',
    url: '/imgs/obra-5.jpeg',
    height: baseHeight + (isMobile ? 20 : 40),
    label: 'Demolición y Estructura'
  },
  {
    id: 'oc-6',
    img: '/imgs/obra-6.webp',
    fallback: '/imgs/obra-6.jpeg',
    url: '/imgs/obra-6.jpeg',
    height: baseHeight + (isMobile ? 40 : 70),
    label: 'Proyectos en Marcha'
  },
  {
    id: 'oc-7',
    img: '/imgs/obra-1.webp',
    fallback: '/imgs/obra-1.jpeg',
    url: '/imgs/obra-1.jpeg',
    height: baseHeight - (isMobile ? 5 : 10),
    label: 'Trabajo en Altura'
  },
  {
    id: 'oc-8',
    img: '/imgs/obra-3.webp',
    fallback: '/imgs/obra-3.jpeg',
    url: '/imgs/obra-3.jpeg',
    height: baseHeight + (isMobile ? 50 : 90),
    label: 'Terminaciones de Calidad'
  },
  {
    id: 'oc-9',
    img: '/imgs/obra-5.webp',
    fallback: '/imgs/obra-5.jpeg',
    url: '/imgs/obra-5.jpeg',
    height: baseHeight + (isMobile ? 15 : 25),
    label: 'Movimiento de Tierra'
  },
  {
    id: 'oc-10',
    img: '/imgs/obra-2.webp',
    fallback: '/imgs/obra-2.jpeg',
    url: '/imgs/obra-2.jpeg',
    height: baseHeight + (isMobile ? 25 : 50),
    label: 'Instalaciones Sanitarias'
  }
];

export default function GalleryCompleted() {
  const masonryItems = obrasItems.map(item => ({
    id: item.id,
    img: item.img,
    url: item.url,
    height: item.height
  }));

  return (
    <motion.section
      className={`section-padding ${styles.galleryCompleted}`}
      id="obras-realizadas"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.header}>
        <span className={styles.badge}>
          <Camera size={14} /> Obras Realizadas
        </span>
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          containerClassName={styles.title}
        >
          Nuestros Proyectos Completados
        </ScrollFloat>
        <p className={styles.subtitle}>
          Explora nuestra galería de trabajos finalizados. Cada proyecto refleja nuestro compromiso con la calidad, la seguridad y la satisfacción del cliente en Lima y todo el Perú.
        </p>
      </div>

      <div className={styles.masonryWrap}>
        <Masonry
          items={masonryItems}
          ease="power3.out"
          duration={0.6}
          stagger={0.05}
          animateFrom="bottom"
          scaleOnHover
          hoverScale={0.95}
          blurToFocus
          colorShiftOnHover={false}
        />
      </div>

      <div className={styles.ctaWrap}>
        <p className={styles.ctaText}>
          ¿Tienes un proyecto en mente? Contáctanos para una cotización sin compromiso.
        </p>
        <a href="/contacto" className={styles.ctaButton}>
          Solicitar Cotización
        </a>
      </div>
    </motion.section>
  );
}
