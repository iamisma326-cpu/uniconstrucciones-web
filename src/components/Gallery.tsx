import { motion } from 'motion/react';
import { HardHat } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import AccordionGallery from './animations/AccordionGallery';
import styles from '../styles/Gallery.module.css';

const trabajoItems = [
  {
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Ingeniería en Obra',
    link: '/contacto',
    alt: 'Ingeniero revisando planos en obra con casco'
  },
  {
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Supervisión de Estructuras',
    link: '/contacto',
    alt: 'Supervisor inspeccionando la estructura en obra'
  },
  {
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Nuestro Equipo en Obra',
    link: '/contacto',
    alt: 'Cuadrilla de trabajadores de construcción con cascos'
  },
  {
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Seguridad Primero',
    link: '/contacto',
    alt: 'Casco de seguridad sobre concreto en obra'
  },
  {
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Control de Calidad',
    link: '/contacto',
    alt: 'Ingeniera supervisando avance con tablet en obra'
  },
  {
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Precisión en Cada Detalle',
    link: '/contacto',
    alt: 'Trabajador de construcción realizando tareas de precisión'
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
