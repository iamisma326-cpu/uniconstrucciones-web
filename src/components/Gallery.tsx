import { motion } from 'motion/react';
import { HardHat } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import AccordionGallery from './animations/AccordionGallery';
import styles from '../styles/Gallery.module.css';

const trabajoItems = [
  {
    image: '/imgs/obra-1.webp',
    fallback: '/imgs/obra-1.jpeg',
    label: 'Acabados y Terminaciones',
    link: '/contacto',
    alt: 'Trabajador realizando acabados en pared'
  },
  {
    image: '/imgs/obra-2.webp',
    fallback: '/imgs/obra-2.jpeg',
    label: 'Instalaciones en Obra',
    link: '/contacto',
    alt: 'Equipo trabajando en instalaciones de construcción'
  },
  {
    image: '/imgs/obra-3.webp',
    fallback: '/imgs/obra-3.jpeg',
    label: 'Trabajo en Equipo',
    link: '/contacto',
    alt: 'Cuadrilla coordinando tareas en obra'
  },
  {
    image: '/imgs/obra-4.webp',
    fallback: '/imgs/obra-4.png',
    label: 'Supervisión Técnica',
    link: '/contacto',
    alt: 'Ingeniero supervisando avance de obra'
  },
  {
    image: '/imgs/obra-5.webp',
    fallback: '/imgs/obra-5.png',
    label: 'Estructuras y Framework',
    link: '/contacto',
    alt: 'Construcción de estructura metálica'
  },
  {
    image: '/imgs/obra-6.webp',
    fallback: '/imgs/obra-6.png',
    label: 'Detalles de Calidad',
    link: '/contacto',
    alt: 'Detalles de acabados de alta calidad en obra'
  }
];

export default function Gallery() {
  return (
    <motion.section
      className={`section-padding ${styles.gallery}`}
      id="trabajo"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.header}>
        <span className={styles.badge}>
          <HardHat size={14} /> Nuestro Trabajo
        </span>
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          containerClassName={styles.title}
        >
          Así Trabajamos en Cada Obra
        </ScrollFloat>
        <p className={styles.subtitle}>
          El verdadero valor está en las personas que construyen: nuestros ingenieros y cuadrillas trabajando con dedicación, seguridad y precisión en cada proyecto de Lima y el Perú.
        </p>
      </div>

      <div className={styles.galleryWrap}>
        <div className={styles.galleryHint}>
          <span>Pasa el cursor o haz clic en cada imagen para expandirla · Usa las flechas del teclado para navegar</span>
        </div>
        <AccordionGallery
          items={trabajoItems}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#800020"
          overlayColor="#222222"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={480}
          gap={10}
          radius={16}
          orientation="horizontal"
        />
      </div>
    </motion.section>
  );
}
