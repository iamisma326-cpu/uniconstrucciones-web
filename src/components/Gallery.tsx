import { motion } from 'motion/react';
import { HardHat } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import AccordionGallery from './animations/AccordionGallery';
import styles from '../styles/Gallery.module.css';

const trabajoItems = [
  {
    image: '/imgs/obra-1.webp',
    fallback: '/imgs/obra-1.jpeg',
    label: 'Escaleras y Acabados',
    link: '/contacto',
    alt: 'Operario nivelando peldaños de escalera en obra'
  },
  {
    image: '/imgs/obra-2.webp',
    fallback: '/imgs/obra-2.jpeg',
    label: 'Instalación de Cerámica',
    link: '/contacto',
    alt: 'Trabajador colocando azulejos en pared'
  },
  {
    image: '/imgs/obra-3.webp',
    fallback: '/imgs/obra-3.jpeg',
    label: 'Acabados en Pared',
    link: '/contacto',
    alt: 'Albañil aplicando friso en pared interior'
  },
  {
    image: '/imgs/obra-4.webp',
    fallback: '/imgs/obra-4.jpeg',
    label: 'Pisos y Porcelanatos',
    link: '/contacto',
    alt: 'Operario instalando piso de porcelanato'
  },
  {
    image: '/imgs/obra-5.webp',
    fallback: '/imgs/obra-5.jpeg',
    label: 'Demolición y Estructura',
    link: '/contacto',
    alt: 'Trabajador con martillo demoledor en escalera de concreto'
  },
  {
    image: '/imgs/obra-6.webp',
    fallback: '/imgs/obra-6.jpeg',
    label: 'Proyectos en Marcha',
    link: '/contacto',
    alt: 'Vista general de obra en ejecución'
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
