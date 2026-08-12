import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, ArrowRight, MousePointerClick } from 'lucide-react';
import ScrollFloat from './animations/ScrollFloat';
import CircularGallery from './animations/CircularGallery';
import styles from '../styles/Portfolio.module.css';

interface Spec {
  label: string;
  value: string;
}

interface Project {
  title: string;
  short: string;
  category: string;
  desc: string;
  longDesc: string;
  image: string;
  gallery: string[];
  specs: Spec[];
  location: string;
  year: string;
}

const projectsData: Project[] = [
  {
    title: "Viaducto Bicentenario",
    short: "Viaducto Bicentenario",
    category: "Infraestructura Vial",
    desc: "Diseño geométrico y cálculo estructural de un viaducto elevado de 1.2 km de longitud con aislamiento sísmico elastomérico de última tecnología.",
    longDesc: "Este viaducto de vanguardia representa uno de los hitos de infraestructura vial más complejos de Lima Este. Diseñado para soportar sismos de gran magnitud gracias a sus aisladores elastoméricos HDRB, la estructura conecta flujos vehiculares críticos entre San Juan de Lurigancho y el centro de la ciudad, optimizando la movilidad urbana. Se emplearon vigas cajón pretensadas de concreto de alta resistencia y un sistema de monitoreo estructural en tiempo real con sensores de fibra óptica.",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Ministerio de Obras Públicas" },
      { label: "Longitud", value: "1,200 metros lineales" },
      { label: "Tecnología Sísmica", value: "Aisladores elastoméricos HDRB" },
      { label: "Concreto", value: "Resistencia f'c = 450 kg/cm²" },
      { label: "Presupuesto", value: "S/ 156 millones" }
    ],
    location: "San Juan de Lurigancho, Lima",
    year: "2025"
  },
  {
    title: "Torre Residencial Altus",
    short: "Torre Altus",
    category: "Edificación Sostenible",
    desc: "Complejo habitacional inteligente de 32 plantas certificado LEED Gold, optimizando un 45% el consumo de energía e integrando captación pluvial.",
    longDesc: "Ubicada en el centro financiero de San Isidro, Lima, la Torre Altus redefine la construcción vertical ecológica en el Perú. Cuenta con una fachada ventilada termoclimática, vidrios dobles de baja emisividad (Low-E) y paneles fotovoltaicos en azotea que alimentan las áreas comunes. El agua gris es tratada in-situ para el riego de muros verdes verticales que reducen el efecto de isla de calor, logrando la certificación LEED Gold del USGBC.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Inmobiliaria Altamar S.A." },
      { label: "Altura", value: "115 metros (32 pisos)" },
      { label: "Certificación", value: "LEED Gold USGBC" },
      { label: "Área Construida", value: "48,500 m²" },
      { label: "Ahorro Energético", value: "45% anual verificado" }
    ],
    location: "San Isidro, Lima",
    year: "2026"
  },
  {
    title: "Central Hidroeléctrica EcoFlow",
    short: "Central EcoFlow",
    category: "Hidráulica y Ambiental",
    desc: "Presa de gravedad y sistema de conducción fluvial con 12 km de canalizaciones optimizadas mediante modelado CFD para generación limpia.",
    longDesc: "Una obra maestra de ingeniería hidráulica en la cuenca del río Santa Eulalia que minimiza la afectación biológica local. Comprende una presa de gravedad de concreto compactado con rodillo (CCR) de 45 metros de altura y un túnel de aducción subterráneo. El diseño hidráulico fue validado mediante simulaciones tridimensionales de dinámica de fluidos computacional (CFD) para evitar zonas de erosión excesiva y maximizar la eficiencia del vertedero en época de lluvias.",
    image: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Consorcio Energético EcoFlow" },
      { label: "Capacidad", value: "45 MW de energía renovable" },
      { label: "Tipo de Presa", value: "Gravedad en concreto CCR" },
      { label: "Modelado", value: "CFD ANSYS Fluent" },
      { label: "Impacto", value: "Energía para 80,000 hogares" }
    ],
    location: "Huarochirí, Lima",
    year: "2024"
  },
  {
    title: "Domus Arenas",
    short: "Domus Arenas",
    category: "Diseño de Estructuras",
    desc: "Techo tridimensional autoportante de acero estructural de alta resistencia cubriendo una luz libre de 85 metros sin soportes intermedios.",
    longDesc: "El centro deportivo y multiusos Domus Arenas, frente a la Costa Verde, destaca por su cubierta tridimensional de acero galvanizado con nudos de conexión esférica. La ingeniería estructural requirió análisis no lineales de grandes deformaciones y pandeo dinámico para garantizar la estabilidad frente a vientos huracanados y sismos. La cubierta cuenta con un revestimiento de paneles de policarbonato alveolar con protección UV para iluminación cenital natural.",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Patronato Deportivo Nacional" },
      { label: "Luz Libre", value: "85 metros sin apoyos" },
      { label: "Estructura", value: "Celosía espacial tridimensional" },
      { label: "Peso de Acero", value: "320 toneladas de alta resistencia" },
      { label: "Capacidad", value: "12,000 espectadores" }
    ],
    location: "San Miguel, Lima",
    year: "2025"
  },
  {
    title: "Intercambio Vial Javier Prado",
    short: "Intercambio J. Prado",
    category: "Infraestructura Vial",
    desc: "Viaducto elevado de 4 niveles en la intersección de mayor tráfico de Lima, con 8.4 km de rampas que descongestionan la avenida más transitada del país.",
    longDesc: "El intercambio vial más ambicioso de la capital: un sistema de 4 niveles con viaductos de acero y concreto que permite flujos continuos en las 16 direcciones de la intersección Javier Prado – La Marina. La obra incluyó la reubicación de redes de agua y desagüe de Sedapal, el reforzamiento del suelo con pilotes de 30 metros y un sistema de iluminación LED inteligente que reduce el consumo en 60%. El tráfico de la zona se redujo en 45%.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Municipalidad Metropolitana de Lima" },
      { label: "Rampas", value: "8.4 km de viaductos" },
      { label: "Niveles", value: "4 niveles de circulación" },
      { label: "Cimentación", value: "Pilotes de 30 m de profundidad" },
      { label: "Reducción de Tráfico", value: "45% en hora punta" }
    ],
    location: "Jesús María, Lima",
    year: "2024"
  },
  {
    title: "Hospital de Emergencias SJL",
    short: "Hospital SJL",
    category: "Salud y Hospitalaria",
    desc: "Hospital de alta complejidad con 350 camas, diseño sismo-resistente con aislamiento de base y sistema de gases medicinales integral.",
    longDesc: "Una respuesta concreta a la demanda sanitaria de uno de los distritos más poblados del Perú. El hospital cuenta con 350 camas, 12 quirófanos de alta tecnología y un servicio de emergencia de 90 estaciones con ingreso exclusivo para ambulancias. El edificio usa aislamiento sísmico de base — 180 aisladores elastoméricos — que lo mantiene operativo incluso tras un sismo de gran magnitud, siguiendo la norma técnica E.030 del RNE.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "MINSA – Dirección Regional" },
      { label: "Camas", value: "350 camas de hospitalización" },
      { label: "Quirófanos", value: "12 salas de alta tecnología" },
      { label: "Aislamiento Sísmico", value: "180 aisladores de base" },
      { label: "Área Construida", value: "38,000 m²" }
    ],
    location: "San Juan de Lurigancho, Lima",
    year: "2026"
  },
  {
    title: "Parque Industrial del Callao",
    short: "Parque Callao",
    category: "Edificaciones Industriales",
    desc: "Plataforma logística de 120,000 m² con 12 naves industriales, patio de contenedores y conexión directa al puerto del Callao.",
    longDesc: "El mayor parque industrial privado del Callao, diseñado para potenciar la cadena logística del principal puerto del Perú. Comprende 12 naves industriales de gran altura con losas de alta resistencia para racks pesados, 40 muelles de carga nivelados automáticamente y un patio de maniobras para 200 camiones. Incluye una subestación eléctrica propia de 10 MW, sistema contra incendios con tanques de 500,000 litros y certificación en construcción industrial pesada.",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Grupo Logístico Portuario S.A." },
      { label: "Naves Industriales", value: "12 naves de gran altura" },
      { label: "Área Total", value: "120,000 m²" },
      { label: "Muelles de Carga", value: "40 muelles niveladores" },
      { label: "Subestación", value: "10 MW de potencia propia" }
    ],
    location: "Callao, Lima",
    year: "2025"
  },
  {
    title: "Estación Central Línea 2 del Metro",
    short: "Metro Línea 2",
    category: "Infraestructura Urbana",
    desc: "Estación subterránea de 3 niveles a 26 metros de profundidad, con muros pantalla de 40 m y túneles de 9.7 m de diámetro bajo el Cercado de Lima.",
    longDesc: "Obra clave del primer metro subterráneo del Perú. La estación central de 3 niveles a 26 metros de profundidad fue construida con el método de muros pantalla y losa de fondo, excavando 180,000 m³ de suelo limeño. Incluye 4 andenes de 180 metros para trenes de 7 coches, 12 escaleras mecánicas, ascensores panorámicos y sistemas de ventilación forzada. La ingeniería geotécnica trabajó sobre el suelo blando de Lima para garantizar asentamientos menores a 2 cm.",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Metro de Lima Línea 2 S.A." },
      { label: "Profundidad", value: "26 metros bajo tierra" },
      { label: "Muros Pantalla", value: "40 m de profundidad" },
      { label: "Túneles", value: "9.7 m de diámetro (TBM)" },
      { label: "Andenes", value: "4 andenes de 180 m" }
    ],
    location: "Cercado de Lima, Lima",
    year: "2026"
  },
  {
    title: "Colegio de Alto Rendimiento Pachacútec",
    short: "COAR Pachacútec",
    category: "Infraestructura Educativa",
    desc: "Colegio de alto rendimiento con residencia estudiantil para 2,100 alumnos, 30 aulas talleres y campus deportivo en Ventanilla.",
    longDesc: "Un campus educativo de primer nivel para los talentos académicos del Callao, con capacidad para 2,100 estudiantes en régimen de residencia. El proyecto incluye 30 aulas talleres especializadas, 6 laboratorios de ciencias, biblioteca central de 3 niveles, 2 polideportivos techados y 4 bloques residenciales. Las edificaciones fueron diseñadas con ventilación cruzada para el clima de Ventanilla y paneles solares que cubren el 70% de la demanda energética del campus.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "MINEDU – COAR" },
      { label: "Estudiantes", value: "2,100 en residencia" },
      { label: "Aulas Talleres", value: "30 aulas especializadas" },
      { label: "Campus Deportivo", value: "2 polideportivos techados" },
      { label: "Energía Solar", value: "70% de la demanda cubierta" }
    ],
    location: "Ventanilla, Callao",
    year: "2024"
  },
  {
    title: "Torre Corporativa Almirante Grau",
    short: "Torre Grau",
    category: "Edificación de Oficinas",
    desc: "Torre de oficinas Clase A+ de 28 pisos en Miraflores con doble fachada de vidrio, certificación LEED Platinum y planta libre inteligente.",
    longDesc: "El nuevo ícono corporativo del eje financiero de Miraflores: 28 pisos de oficinas Clase A+ sobre 42,000 m² construidos con doble fachada de vidrio Low-E que regula la ganancia térmica. Cuenta con 8 ascensores de alta velocidad, 3 sótanos de estacionamiento robotizado para 400 vehículos y un sistema BMS que automatiza iluminación, climatización y seguridad. Es el primer edificio privado del Perú con certificación LEED Platinum en operación.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Fondo Inmobiliario Grau" },
      { label: "Altura", value: "28 pisos (110 metros)" },
      { label: "Certificación", value: "LEED Platinum" },
      { label: "Área Construida", value: "42,000 m²" },
      { label: "Estacionamiento", value: "400 vehículos robotizados" }
    ],
    location: "Miraflores, Lima",
    year: "2025"
  },
  {
    title: "Puente Atirantado Rímac",
    short: "Puente Rímac",
    category: "Infraestructura Vial",
    desc: "Puente atirantado de 480 metros con pilón central de 120 metros, 6 carriles y diseño sísmico para cruzar el río Rímac.",
    longDesc: "El puente atirantado más largo del Perú: 480 metros de tablero sustentados por 72 tirantes de acero desde un pilón central de 120 metros en forma de diamante. Con 6 carriles y veredas peatonales panorámicas, une los distritos del Rímac y el Callao descongestionando los accesos al puerto. El análisis dinámico consideró sismos máximos creíbles con periodo de retorno de 2,500 años, y la construcción por voladizos sucesivos se completó en 28 meses sin interrumpir el tránsito del río.",
    image: "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Ministerio de Transportes (MTC)" },
      { label: "Longitud", value: "480 metros de tablero" },
      { label: "Pilón", value: "120 metros en forma de diamante" },
      { label: "Tirantes", value: "72 tirantes de acero" },
      { label: "Construcción", value: "Voladizos sucesivos (28 meses)" }
    ],
    location: "Rímac – Callao, Lima",
    year: "2026"
  },
  {
    title: "Centro Comercial y de Convenciones Surco",
    short: "Mall Surco",
    category: "Edificación Comercial",
    desc: "Complejo comercial de 3 niveles con 120 tiendas, centro de convenciones para 5,000 personas y estacionamiento para 2,500 vehículos.",
    longDesc: "Un nuevo polo comercial en el sur de Lima: 3 niveles de tiendas ancla y boutiques, un centro de convenciones con salón principal para 5,000 personas y una plaza central de eventos con techo retráctil. La estructura de 90,000 m² usa losas postensadas de gran luz que permiten columnas cada 16 metros para máxima flexibilidad comercial. Incluye 2,500 estacionamientos en 5 sótanos y accesos directos desde la Panamericana Sur.",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
    ],
    specs: [
      { label: "Cliente", value: "Inmobiliaria Surco Plaza" },
      { label: "Tiendas", value: "120 locales comerciales" },
      { label: "Convenciones", value: "Salón para 5,000 personas" },
      { label: "Estructura", value: "Losas postensadas de 16 m de luz" },
      { label: "Estacionamiento", value: "2,500 vehículos en 5 sótanos" }
    ],
    location: "Santiago de Surco, Lima",
    year: "2024"
  }
];

const galleryItems = projectsData.map((project) => ({
  image: project.image,
  text: project.short
}));

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleOpenModal = useCallback((project: Project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  }, []);

  const handleGallerySelect = useCallback((index: number) => {
    handleOpenModal(projectsData[index]);
  }, [handleOpenModal]);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleContactClick = useCallback(() => {
    handleCloseModal();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, [handleCloseModal]);

  return (
    <section className={`section-padding ${styles.portfolio}`} id="portfolio">
      <motion.div 
        className={styles.header}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className={styles.badge}>Portafolio de Obras</span>
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          containerClassName={styles.title}
        >
          Nuestros Proyectos Destacados
        </ScrollFloat>
        <p className={styles.subtitle}>
          Cada estructura representa nuestro compromiso con la solidez ingenieril, la eficiencia constructiva y la preservación ambiental del entorno.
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
          <span>Desliza con la rueda del mouse o arrastra para explorar · Haz clic en una obra para ver los detalles</span>
        </div>
        <div className={styles.galleryContainer}>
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
        </div>
      </motion.div>

      {/* Modern Overlay Modal */}
      <AnimatePresence>
        {selectedProject && (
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
                        src={selectedProject.gallery[activeImageIndex]} 
                        alt={selectedProject.title} 
                        className={styles.modalActiveImage}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      />
                    </AnimatePresence>
                  </div>
                  <div className={styles.modalThumbnails}>
                    {selectedProject.gallery.map((imgUrl, thumbIdx) => (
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
                    <span className={styles.modalCategoryBadge}>{selectedProject.category}</span>
                    <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                    <p className={styles.modalShortDesc}>{selectedProject.desc}</p>
                    
                    <div className={styles.modalMetaRow}>
                      <span className={styles.modalMetaItem}>
                        <MapPin size={16} className={styles.metaIcon} />
                        {selectedProject.location}
                      </span>
                      <span className={styles.modalMetaItem}>
                        <Calendar size={16} className={styles.metaIcon} />
                        {selectedProject.year}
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
                    <h4 className={styles.sectionHeading}>Resumen del Proyecto</h4>
                    <p className={styles.modalLongDesc}>{selectedProject.longDesc}</p>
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
                    <h4 className={styles.sectionHeading}>Especificaciones Técnicas</h4>
                    <div className={styles.modalSpecsList}>
                      {selectedProject.specs.map((spec, specIdx) => (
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
                    Consultar por un proyecto similar <ArrowRight size={16} className={styles.ctaIcon} />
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
