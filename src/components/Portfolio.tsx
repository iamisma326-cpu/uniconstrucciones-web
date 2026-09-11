import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, BadgeCheck, ArrowRight, MousePointerClick } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import CircularGallery from './animations/CircularGallery';
import ErrorBoundary from './ErrorBoundary';
import { VALUES } from '../data/company';
import styles from '../styles/Portfolio.module.css';

interface Spec {
  label: string;
  value: string;
}

interface Value {
  title: string;
  short: string;
  category: string;
  desc: string;
  longDesc: string;
  image: string;
  gallery: string[];
  specs: Spec[];
  scope: string;
  commitment: string;
}

// Imágenes constructivas de apoyo para la galería de valores (una por valor + vistas de detalle)
const VALUE_IMAGES = [
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800'
];

const valuesData: Value[] = VALUES.map((value, index) => ({
  ...value,
  specs: value.specs.map((spec) => ({ ...spec })),
  image: VALUE_IMAGES[index % VALUE_IMAGES.length],
  gallery: [
    VALUE_IMAGES[index % VALUE_IMAGES.length],
    VALUE_IMAGES[(index + 1) % VALUE_IMAGES.length],
    VALUE_IMAGES[(index + 2) % VALUE_IMAGES.length]
  ]
}));

const galleryItems = valuesData.map((value) => ({
  image: value.image,
  text: value.short
}));

export default function Portfolio() {
  const navigate = useNavigate();
  const [selectedValue, setSelectedValue] = useState<Value | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  useEffect(() => {
    if (selectedValue) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedValue]);

  const handleOpenModal = useCallback((value: Value) => {
    setSelectedValue(value);
    setActiveImageIndex(0);
  }, []);

  const handleGallerySelect = useCallback((index: number) => {
    handleOpenModal(valuesData[index]);
  }, [handleOpenModal]);

  const handleCloseModal = useCallback(() => {
    setSelectedValue(null);
  }, []);

  const handleContactClick = useCallback(() => {
    handleCloseModal();
    navigate('/contacto');
  }, [handleCloseModal, navigate]);

  return (
    <section className={`section-padding ${styles.portfolio}`} id="valores">
      <motion.div 
        className={styles.header}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className={styles.badge}>Nuestros Valores</span>
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          containerClassName={styles.title}
        >
          ¿Qué nos guía? Valores y Principios
        </ScrollFloat>
        <p className={styles.subtitle}>
          La innovación, la orientación al cliente y la conducta ética guían cada decisión que tomamos: estos son los principios que cimentan cada obra y cada relación con nuestros clientes.
        </p>
      </motion.div>

      <motion.div
        className={styles.galleryWrap}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.galleryHint}>
          <MousePointerClick size={16} />
          <span>Desliza con la rueda del mouse o arrastra para explorar · Haz clic en un valor para conocerlo en detalle</span>
        </div>
        <div className={styles.galleryContainer}>
          <ErrorBoundary fallback={<div style={{height:'100%',display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(128,0,32,0.05)',borderRadius:'16px',color:'var(--color-text-muted)',fontSize:'0.9rem'}}>Galería no disponible</div>}>
          <CircularGallery
            items={galleryItems}
            bend={1}
            textColor="#800020"
            borderRadius={0.05}
            font="bold 28px Inter"
            scrollEase={0.05}
            scrollSpeed={2}
            onSelect={handleGallerySelect}
          />
          </ErrorBoundary>
        </div>
      </motion.div>

      {/* Modern Overlay Modal */}
      <AnimatePresence>
        {selectedValue && (
          <motion.div 
            className={styles.modalOverlay} 
            onClick={handleCloseModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className={styles.modalContent}
              initial={{ opacity: 0, y: 60, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button 
                className={styles.closeBtn} 
                onClick={handleCloseModal}
                aria-label="Cerrar modal"
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={20} />
              </motion.button>

              <div className={styles.modalBody}>
                {/* Image Gallery Column */}
                <div className={styles.modalGalleryCol}>
                  <div className={styles.modalActiveImageWrapper}>
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={activeImageIndex}
                        src={selectedValue.gallery[activeImageIndex]} 
                        alt={selectedValue.title} 
                        className={styles.modalActiveImage}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      />
                    </AnimatePresence>
                  </div>
                  <div className={styles.modalThumbnails}>
                    {selectedValue.gallery.map((imgUrl, thumbIdx) => (
                      <motion.button
                        key={thumbIdx}
                        className={`${styles.modalThumbnailBtn} ${activeImageIndex === thumbIdx ? styles.activeThumbnail : ''}`}
                        onClick={() => setActiveImageIndex(thumbIdx)}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <img src={imgUrl} alt={`Vista ${thumbIdx + 1}`} className={styles.modalThumbnailImg} />
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Information Column */}
                <div className={styles.modalInfoCol}>
                  <motion.div 
                    className={styles.modalHeader}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                  >
                    <span className={styles.modalCategoryBadge}>{selectedValue.category}</span>
                    <h3 className={styles.modalTitle}>{selectedValue.title}</h3>
                    <p className={styles.modalShortDesc}>{selectedValue.desc}</p>
                    
                    <div className={styles.modalMetaRow}>
                      <span className={styles.modalMetaItem}>
                        <ShieldCheck size={16} className={styles.metaIcon} />
                        Alcance: {selectedValue.scope}
                      </span>
                      <span className={styles.modalMetaItem}>
                        <BadgeCheck size={16} className={styles.metaIcon} />
                        Compromiso: {selectedValue.commitment}
                      </span>
                    </div>
                  </motion.div>

                  <motion.div 
                    className={styles.modalDivider}
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.15, duration: 0.4 }}
                    style={{ transformOrigin: 'left' }}
                  ></motion.div>

                  <motion.div 
                    className={styles.modalDescriptionSec}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    <h4 className={styles.sectionHeading}>En qué creemos</h4>
                    <p className={styles.modalLongDesc}>{selectedValue.longDesc}</p>
                  </motion.div>

                  <motion.div 
                    className={styles.modalDivider}
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.25, duration: 0.4 }}
                    style={{ transformOrigin: 'left' }}
                  ></motion.div>

                  <motion.div 
                    className={styles.modalSpecsSec}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                  >
                    <h4 className={styles.sectionHeading}>Cómo lo ponemos en práctica</h4>
                    <div className={styles.modalSpecsList}>
                      {selectedValue.specs.map((spec, specIdx) => (
                        <motion.div 
                          key={specIdx} 
                          className={styles.modalSpecItem}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.32 + specIdx * 0.05, duration: 0.3 }}
                        >
                          <span className={styles.modalSpecLabel}>{spec.label}</span>
                          <span className={styles.modalSpecValue}>{spec.value}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.button 
                    className={styles.modalCtaBtn} 
                    onClick={handleContactClick}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Trabaja con nosotros <ArrowRight size={16} className={styles.ctaIcon} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
