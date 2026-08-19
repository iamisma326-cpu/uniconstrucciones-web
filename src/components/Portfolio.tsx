import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, BadgeCheck, ArrowRight, MousePointerClick } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import CircularGallery from './animations/CircularGallery';
import ErrorBoundary from './ErrorBoundary';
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

const valuesData: Value[] = [
  {
    title: "Integridad",
    short: "Integridad",
    category: "Ética",
    desc: "Hacemos lo correcto aunque nadie nos observe: honestidad total en presupuestos, materiales y entregables.",
    longDesc: "La integridad es el cimiento de nuestra reputación. Cada presupuesto refleja costos reales, cada material es el que se contrata y cada informe muestra el estado verdadero de la obra. No aceptamos atajos que comprometan la calidad ni prácticas que vulneren la confianza de nuestros clientes y colaboradores.",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Presupuestos", value: "Costos reales y detallados" },
      { label: "Materiales", value: "Certificados y verificados" },
      { label: "Informes", value: "Avances veraces y oportunos" },
      { label: "Confidencialidad", value: "Respeto absoluto de la información" },
      { label: "Política", value: "Tolerancia cero a la corrupción" }
    ],
    scope: "Toda la organización",
    commitment: "Innegociable"
  },
  {
    title: "Ética Profesional",
    short: "Ética",
    category: "Ética",
    desc: "Nos regimos por el código de ética del ingeniero: responsabilidad técnica, imparcialidad y cumplimiento normativo.",
    longDesc: "Nuestros ingenieros colegiados (CIP) ejercen bajo un estricto código de ética profesional. Rechazamos cualquier acto de soborno, conflicto de interés o favoritismo. Cumplimos la normativa vigente —RNE, normas E.030 sismorresistentes y la Ley de Contrataciones del Estado— y auditamos nuestros procesos para garantizar decisiones imparciales.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Colegiación", value: "Ingenieros CIP en plana mayor" },
      { label: "Sobornos", value: "Tolerancia cero en cualquier nivel" },
      { label: "Conflictos", value: "Declarados y gestionados" },
      { label: "Normativa", value: "RNE y E.030 al día" },
      { label: "Auditorías", value: "Procesos auditables" }
    ],
    scope: "En cada decisión",
    commitment: "Permanente"
  },
  {
    title: "Transparencia",
    short: "Transparencia",
    category: "Ética",
    desc: "Información clara y acceso real a los avances: lo que ves en nuestros reportes es lo que ocurre en obra.",
    longDesc: "Creamos relaciones de largo plazo basadas en la transparencia. Compartimos paneles de avance, fotografías de obra y bitácoras digitales con nuestros clientes. Ante un imprevisto, lo comunicamos con honestidad y propuestas de solución inmediatas, nunca ocultando información para evitar una conversación difícil.",
    image: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Reportes", value: "Avances fotográficos semanales" },
      { label: "Bitácoras", value: "Registros digitales de obra" },
      { label: "Imprevistos", value: "Comunicación inmediata y honesta" },
      { label: "Costos", value: "Estados de cuenta detallados" },
      { label: "Acceso", value: "Información disponible a demanda" }
    ],
    scope: "Con clientes y socios",
    commitment: "Abierta"
  },
  {
    title: "Profesionalismo",
    short: "Profesionalismo",
    category: "Excelencia",
    desc: "Rigor técnico, planificación rigurosa y ejecución impecable en cada fase del proyecto.",
    longDesc: "El profesionalismo se refleja en los detalles: planos precisos, programaciones realistas y cuadrillas capacitadas. Nuestros equipos trabajan bajo metodologías de gestión de proyectos (PMI) y supervisión permanente, cumpliendo plazos, presupuestos y especificaciones con una actitud de mejora continua.",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Metodología", value: "Gestión de proyectos PMI" },
      { label: "Supervisión", value: "Ingenieros residentes en obra" },
      { label: "Programación", value: "Cronogramas realistas y medibles" },
      { label: "Documentación", value: "Planos y memorias completas" },
      { label: "Capacitación", value: "Equipos certificados" }
    ],
    scope: "En cada proyecto",
    commitment: "Exigente"
  },
  {
    title: "Calidad sin Concesiones",
    short: "Calidad",
    category: "Excelencia",
    desc: "Estándares de calidad verificables en cada partida: concreto ensayado, soldaduras inspeccionadas y acabados impecables.",
    longDesc: "La calidad no se improvisa: se planifica y se mide. Aplicamos control de calidad en cada etapa —ensayos de materiales, pruebas de concreto, inspecciones de soldadura y verificaciones dimensionales— bajo los estándares del RNE e ISO 9001. Ninguna urgencia justifica bajar el nivel de lo que entregamos.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Concreto", value: "Ensayos de rotura certificados" },
      { label: "Acero", value: "Tracción y doblado verificados" },
      { label: "Inspección", value: "Control en cada partida" },
      { label: "ISO 9001", value: "Sistema de gestión de calidad" },
      { label: "Entregables", value: "Acabados inspeccionados" }
    ],
    scope: "Cada partida de obra",
    commitment: "No negociable"
  },
  {
    title: "Innovación",
    short: "Innovación",
    category: "Excelencia",
    desc: "Adoptamos BIM, modelado 3D y tecnologías digitales para anticipar problemas y construir con mayor precisión.",
    longDesc: "La innovación nos permite entregar más valor en menos tiempo. Trabajamos con metodología BIM para detectar interferencias antes de construir, usamos drones para el monitoreo de avance y aplicamos prefabricación inteligente que reduce plazos y desperdicios en obra.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "BIM", value: "Modelado colaborativo 5D" },
      { label: "Drones", value: "Monitoreo de avance aéreo" },
      { label: "Prefabricación", value: "Elementos de alta precisión" },
      { label: "Software", value: "ETABS, Revit, Civil 3D" },
      { label: "I+D", value: "Mejora continua de procesos" }
    ],
    scope: "En toda la cadena de valor",
    commitment: "Constante"
  },
  {
    title: "Seguridad Primero",
    short: "Seguridad",
    category: "Responsabilidad",
    desc: "Ninguna obra, plazo ni presupuesto justifica arriesgar una vida: la seguridad es nuestra primera prioridad.",
    longDesc: "La seguridad y salud en el trabajo son innegociables. Aplicamos la Ley 29783 con planes de prevención, equipos de protección certificados, capacitaciones semanales y supervisiones de seguridad en cada frente. Nuestro objetivo es que cada trabajador regrese a casa sano todos los días.",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Ley 29783", value: "Plan de seguridad cumplido" },
      { label: "EPP", value: "Equipos certificados y obligatorios" },
      { label: "Capacitación", value: "Charlas y simulacros semanales" },
      { label: "Supervisión", value: "Prevencionistas en obra" },
      { label: "Meta", value: "Cero accidentes incapacitantes" }
    ],
    scope: "En todos los frentes",
    commitment: "Innegociable"
  },
  {
    title: "Responsabilidad Social",
    short: "Responsabilidad",
    category: "Responsabilidad",
    desc: "Construimos con la comunidad, no solo en la comunidad: empleo local, proveedores de la zona y diálogo permanente.",
    longDesc: "Cada obra convive con personas y generamos desarrollo donde trabajamos. Priorizamos la contratación de mano de obra local, capacitamos a jóvenes de la zona y coordinamos con vecinos y municipalidades para minimizar molestias. Creemos que una obra exitosa beneficia a quienes la rodean.",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Empleo local", value: "Prioridad a la zona de obra" },
      { label: "Capacitación", value: "Programas para jóvenes técnicos" },
      { label: "Vecinos", value: "Diálogo y coordinación constante" },
      { label: "Municipalidades", value: "Licencias y permisos en regla" },
      { label: "Comunidad", value: "Obras de impacto positivo" }
    ],
    scope: "Con cada comunidad",
    commitment: "Cercana"
  },
  {
    title: "Sostenibilidad",
    short: "Sostenibilidad",
    category: "Responsabilidad",
    desc: "Construimos pensando en las próximas generaciones: eficiencia energética, agua y materiales responsables.",
    longDesc: "La construcción sostenible no es una opción, es nuestra forma de trabajar. Diseñamos edificaciones eficientes en energía y agua, gestionamos residuos de obra con segregación y reciclaje, y promovemos certificaciones como LEED y EDGE en los proyectos que lo permiten.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Energía", value: "Diseños de alta eficiencia" },
      { label: "Agua", value: "Sistemas de uso responsable" },
      { label: "Residuos", value: "Segregación y reciclaje en obra" },
      { label: "Certificaciones", value: "LEED y EDGE" },
      { label: "Huella", value: "Menor impacto en cada etapa" }
    ],
    scope: "En cada construcción",
    commitment: "A largo plazo"
  },
  {
    title: "Compromiso con el Cliente",
    short: "Compromiso",
    category: "Confianza",
    desc: "Cumplimos plazos, presupuestos y promesas: el cliente es la razón de ser de cada proyecto.",
    longDesc: "Un proyecto exitoso es aquel en el que el cliente confía de principio a fin. Nos comprometemos con cronogramas realistas, comunicamos avances y asumimos responsabilidad plena por la calidad de lo entregado, acompañando al cliente incluso después de la entrega con garantías y soporte técnico.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Plazos", value: "Cronogramas cumplidos" },
      { label: "Presupuesto", value: "Control y rendición de costos" },
      { label: "Garantías", value: "Post-entrega real y cumplida" },
      { label: "Comunicación", value: "Un solo canal responsable" },
      { label: "Satisfacción", value: "Clientes que vuelven" }
    ],
    scope: "En cada relación",
    commitment: "Total"
  },
  {
    title: "Respeto",
    short: "Respeto",
    category: "Confianza",
    desc: "Tratamos a cada persona con dignidad: colaboradores, subcontratistas, clientes y comunidad.",
    longDesc: "El respeto es la base del trabajo en equipo y de las relaciones de largo plazo. Garantizamos condiciones laborales justas, trato digno a subcontratistas y proveedores, y cumplimiento puntual de pagos. Un ambiente de respeto construye mejores obras y mejores equipos.",
    image: "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Colaboradores", value: "Trato digno y justo" },
      { label: "Pagos", value: "Oportunos a proveedores" },
      { label: "Subcontratistas", value: "Relaciones transparentes" },
      { label: "Diversidad", value: "Equipos inclusivos" },
      { label: "Clima laboral", value: "Seguro y saludable" }
    ],
    scope: "Con todas las personas",
    commitment: "Recíproco"
  },
  {
    title: "Mejora Continua",
    short: "Mejora",
    category: "Confianza",
    desc: "Cada obra nos deja lecciones: medimos resultados, aprendemos y aplicamos lo aprendido en el siguiente proyecto.",
    longDesc: "No nos conformamos con terminar bien: queremos terminar mejor. Al cierre de cada obra realizamos una revisión de lecciones aprendidas —plazos, costos, calidad y seguridad— y las aplicamos sistemáticamente en los siguientes proyectos, mejorando nuestros estándares año tras año.",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Lecciones", value: "Revisión post-proyecto" },
      { label: "Métricas", value: "KPIs de calidad y plazo" },
      { label: "Estándares", value: "Actualizados tras cada obra" },
      { label: "Retroalimentación", value: "De clientes y equipos" },
      { label: "Evolución", value: "Mejoramos cada año" }
    ],
    scope: "Proyecto tras proyecto",
    commitment: "Sin límite"
  }
];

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
          Valores y Principios
        </ScrollFloat>
        <p className={styles.subtitle}>
          La integridad, la ética y el profesionalismo guían cada decisión que tomamos: estos son los principios que cimentan cada obra y cada relación con nuestros clientes.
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
