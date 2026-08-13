import { motion } from 'motion/react';
import { Images } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import AccordionGallery from './animations/AccordionGallery';
import styles from '../styles/Gallery.module.css';

const obrasItems = [
  {
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Torre Corporativa',
    link: '#contact',
    alt: 'Torre corporativa en construcción'
  },
  {
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Grúa y Estructura',
    link: '#contact',
    alt: 'Grúa de construcción sobre estructura de acero'
  },
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Edificio Multifamiliar',
    link: '#contact',
    alt: 'Edificio multifamiliar moderno'
  },
  {
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Planos y Diseño',
    link: '#contact',
    alt: 'Planos de ingeniería sobre mesa de dibujo'
  },
  {
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Seguridad en Obra',
    link: '#contact',
    alt: 'Casco de seguridad sobre estructura de concreto'
  },
  {
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=900&h=1200',
    label: 'Vivienda Residencial',
    link: '#contact',
    alt: 'Vivienda residencial en construcción'
  }
];

export default function Gallery() {
  return (
    <motion.section
      className={`section-padding ${styles.gallery}`}
      id="obras"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.header}>
        <span className={styles.badge}>
          <Images size={14} /> Nuestras Obras
        </span>
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          containerClassName={styles.title}
        >
          Galería de Obras Ejecutadas
        </ScrollFloat>
        <p className={styles.subtitle}>
          Una muestra de los proyectos que hemos construido en Lima y todo el Perú: edificación, infraestructura y obras civiles con la calidad que nos distingue.
        </p>
      </div>

      <div className={styles.galleryWrap}>
        <div className={styles.galleryHint}>
          <span>Pasa el cursor o haz clic en cada imagen para expandirla · Usa las flechas del teclado para navegar</span>
        </div>
        <AccordionGallery
          items={obrasItems}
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
