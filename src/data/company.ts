/**
 * ============================================================================
 * UNICONSTRUCCIONES S.A.C. — ÚNICA FUENTE DE VERDAD
 * ----------------------------------------------------------------------------
 * Todos los textos y datos de esta página provienen EXCLUSIVAMENTE de los
 * documentos oficiales de la empresa:
 *   - BROCHURE institucional (23.06.25)
 *   - PRESENTACIÓN corporativa
 *   - CARTA de presentación institucional (GRUPO T&C, 10.07.25)
 * ============================================================================
 */

export const COMPANY = {
  name: 'UNICONSTRUCCIONES',
  legalName: 'UNICONSTRUCCIONES S.A.C.',
  tagline: 'Ingeniería & Construcción',
  claim: 'Construimos confianza. Gestionamos resultados.',
  domain: 'https://uniconstrucciones.pe',
  yearsOfExperience: 15,

  phones: [
    { number: '+51 994 837 930', tel: '+51994837930' },
    { number: '+51 969 089 264', tel: '+51969089264' },
  ],

  emails: [
    { address: 'uniconstrucciones.sac@gmail.com', label: 'Contacto general' },
    { address: 'gerenciadeproyectos072@gmail.com', label: 'Gerencia de proyectos' },
  ],

  address: {
    value: 'Jr. Lima 859 - urb. La Libertad',
    city: 'Lima, Perú',
  },

  leader: {
    name: 'Ing. Jaime F. Vidal Morales',
    shortName: 'Ing. Jaime Vidal Morales',
    credential: 'PMP®',
    role: 'Gerente General',
    secondContact: 'Ing. CIP Mario Junior Mendoza Tucto',
    email: 'mariomendoza202019@gmail.com',
  },

  // Certificaciones y credenciales (brochure + presentación, pág. certificaciones)
  certifications: [
    {
      title: 'Project Management Professional (PMP)',
      issuer: 'Project Management Institute (PMI)',
      description:
        'Certificación internacional en gestión de proyectos que respalda la aplicación de las mejores prácticas en la planificación, ejecución y control eficiente de cada proyecto.',
      badge: 'PMP® · PMI',
    },
    {
      title: 'Inspector Municipal de Obras de Edificaciones — CAT.4',
      issuer: 'Colegio de Ingenieros del Perú (CIP)',
      description:
        'Credencial para el seguimiento, acompañamiento y verificación de la correcta ejecución de obras de edificación, desde el inicio hasta su culminación.',
      badge: 'CIP · Cat. 4',
    },
    {
      title: 'Inspector Municipal de Habilitaciones Urbanas — CAT.4',
      issuer: 'Colegio de Ingenieros del Perú (CIP)',
      description:
        'Credencial para la inspección técnica de habilitaciones urbanas, velando por el cumplimiento de las especificaciones técnicas y la normativa vigente.',
      badge: 'CIP · Cat. 4',
    },
    {
      title: 'Supervisor de Seguridad y Salud en el Trabajo',
      issuer: 'Certificación oficial',
      description:
        'Certificado de supervisor de seguridad y salud en el trabajo, que garantiza protocolos estrictos de prevención en cada frente de obra.',
      badge: 'SST',
    },
  ],
} as const;

/** Sectores en los que trabaja la empresa (brochure, pág. sectores) */
export const SECTORS = [
  { key: 'residencial', label: 'Residencial', icon: 'Building2' },
  { key: 'educacion', label: 'Educación', icon: 'GraduationCap' },
  { key: 'salud', label: 'Salud', icon: 'HeartPulse' },
  { key: 'retail', label: 'Retail', icon: 'Store' },
] as const;

export interface Project {
  name: string;
  sector: 'Residencial' | 'Educación' | 'Salud' | 'Retail';
  location: string;
  area?: string;
  details: string[];
  role: string;
  /**
   * Término de búsqueda para Google Maps. Si se omite, se usa `${name} ${location}`.
   * Puede ser una consulta textual o coordenadas exactas (ej: "-12.098,-77.036").
   */
  mapsQuery?: string;
}

/**
 * URL universal de Google Maps: abre la búsqueda en web y en la app móvil.
 * Documentación: https://developers.google.com/maps/documentation/urls
 */
export function getMapsUrl(project: Project): string {
  const query = project.mapsQuery ?? `${project.name} ${project.location}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * Portafolio de proyectos (brochure, págs. de sectores + presentación, fichas técnicas)
 */
export const PROJECTS: Project[] = [
  // ---- EDUCACIÓN ----
  {
    name: 'Universidad Peruana Cayetano Heredia (Campus La Molina)',
    sector: 'Educación',
    location: 'La Molina, Lima',
    area: '10,634.20 m²',
    details: ['Gerencia, supervisión y ejecución de obra'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'IE Jorge Basadre Grohmann — Escuelas Bicentenario (PEIP)',
    sector: 'Educación',
    location: 'Los Olivos, Lima',
    area: '3,689.18 m²',
    details: ['Supervisión de obra'],
    role: 'Supervisión de obra',
  },
  {
    name: 'IE 0132 Toribio de Luzuriaga y Mejía — Escuelas Bicentenario (PEIP)',
    sector: 'Educación',
    location: 'San Juan de Lurigancho, Lima',
    area: '9,776.10 m²',
    details: ['4 pisos + azotea · Activos diferentes', 'Beneficiarios: 2,301 estudiantes'],
    role: 'Supervisión de obra',
  },
  {
    name: 'IE 100 Santa Elizabeth — Escuelas Bicentenario (PEIP)',
    sector: 'Educación',
    location: 'San Juan de Lurigancho, Lima',
    area: '6,519.87 m²',
    details: ['Gerencia, supervisión y ejecución de obra'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'IE 109 Inca Manco Cápac — Escuelas Bicentenario (PEIP)',
    sector: 'Educación',
    location: 'San Juan de Lurigancho, Lima',
    area: '7,067.18 m²',
    details: ['Gerencia, supervisión y ejecución de obra'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'IE 1179 Tomás Alva Edison — Escuelas Bicentenario (PEIP)',
    sector: 'Educación',
    location: 'San Juan de Lurigancho, Lima',
    area: '15,602.54 m²',
    details: ['Gerencia, supervisión y ejecución de obra'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'IE 126 Javier Pérez de Cuéllar — Escuelas Bicentenario (PEIP)',
    sector: 'Educación',
    location: 'San Juan de Lurigancho, Lima',
    area: '7,062.53 m²',
    details: ['4 pisos + azotea · Activos diferentes', 'Beneficiarios: 1,247 estudiantes'],
    role: 'Ejecución de obra',
  },

  // ---- SALUD ----
  {
    name: 'Instituto de Gamma Knife del Pacífico',
    sector: 'Salud',
    location: 'Lima',
    area: '715.75 m²',
    details: ['Gerencia, supervisión y ejecución de obra', 'Proyecto en entorno operativo hospitalario'],
    role: 'Gerencia / Supervisión / Ejecución',
  },

  // ---- RESIDENCIAL ----
  {
    name: 'Edificio Multifamiliar Lombardía',
    sector: 'Residencial',
    location: 'Lince, Lima',
    area: '1,500 m²',
    details: ['13 pisos, 5 sótanos + azotea', '5 departamentos por piso'],
    role: 'Ejecución de obra — inicio a fin',
  },
  {
    name: 'Edificio Multifamiliar Vernazza',
    sector: 'Residencial',
    location: 'Jesús María, Lima',
    area: '549.89 m²',
    details: ['Proyecto del grupo inmobiliario TORATTO'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Edificio Multifamiliar Toscana',
    sector: 'Residencial',
    location: 'Lince, Lima',
    details: ['8 pisos, 2 sótanos + azotea'],
    role: 'Supervisión de obra',
  },
  {
    name: 'Edificio Multifamiliar Livorno',
    sector: 'Residencial',
    location: 'Lince, Lima',
    details: ['Proyecto del grupo inmobiliario TORATTO'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Edificio Multifamiliar Prada',
    sector: 'Residencial',
    location: 'Jesús María, Lima',
    area: '6,510.23 m²',
    details: ['Proyecto de MAXX Grupo Inmobiliario'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Edificio Multifamiliar Parque Sur 668',
    sector: 'Residencial',
    location: 'San Borja Sur, Lima',
    area: '4,998.55 m²',
    details: ['Gerencia, supervisión y ejecución de obra'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Edificio Multifamiliar Rokka',
    sector: 'Residencial',
    location: 'Pueblo Libre, Lima',
    details: ['17 pisos, 3 sótanos + azotea', '5 departamentos por piso'],
    role: 'Supervisión de obra',
  },
  {
    name: 'Edificio Multifamiliar Del Río 294',
    sector: 'Residencial',
    location: 'Pueblo Libre, Lima',
    area: '7,759.51 m²',
    details: ['Proyecto de ECO HÁBITAT Desarrollo Inmobiliario'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Edificio Multifamiliar Entrenos',
    sector: 'Residencial',
    location: 'Magdalena, Lima',
    area: '6,094.36 m²',
    details: ['14 pisos, 3 sótanos + azotea', '60 departamentos'],
    role: 'Ejecución de obra — inicio a fin',
  },

  // ---- RETAIL ----
  {
    name: 'Centro Comercial Central Plaza',
    sector: 'Retail',
    location: 'Santa Anita, Lima',
    area: '6,000 m²',
    details: ['Gerencia, supervisión y ejecución de obra'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Centro Comercial Santa Anita Market Plaza',
    sector: 'Retail',
    location: 'Santa Anita, Lima',
    area: '2,558.32 m²',
    details: ['Gerencia, supervisión y ejecución de obra'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Centro Comercial de Autopartes Market — Talleres 48',
    sector: 'Retail',
    location: 'Independencia, Lima',
    area: '5,376.92 m²',
    details: ['Gerencia, supervisión y ejecución de obra'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Centro Comercial Wiñay Perú',
    sector: 'Retail',
    location: 'Centro de Lima',
    details: ['7 pisos, 2 sótanos + azotea', 'Locales comerciales'],
    role: 'Gerencia / Supervisión / Ejecución',
  },
  {
    name: 'Tiendas MASS a nivel nacional',
    sector: 'Retail',
    location: 'Lima y principales ciudades del Perú',
    area: '325 m² (tienda tipo)',
    details: ['Ejecución y adecuación de locales comerciales'],
    role: 'Ejecución de obra',
  },
];

/** Clientes y aliados estratégicos (brochure + carta de presentación) */
export const CLIENTS = [
  'Universidad Peruana Cayetano Heredia',
  'Escuelas Bicentenarios · PEIP',
  'Instituto de Gamma Knife del Pacífico',
  'TORATTO Grupo Inmobiliario',
  'MAXX Grupo Inmobiliario',
  'ECO HÁBITAT Desarrollo Inmobiliario',
  'ARHEZ Inmobiliaria',
  'INARCO',
  'PROMSAL Inmobiliaria',
  'Tiendas MASS',
  'Central Plaza',
  'Touring y Automóvil Club del Perú',
];

/**
 * Los 4 servicios principales (presentación, pág. servicios + brochure)
 */
export const MAIN_SERVICES = [
  {
    key: 'ejecucion',
    title: 'Ejecución de Obras Civiles e Infraestructura',
    short: 'Ejecución de Obras',
    description:
      'Ejecutamos obras civiles, de infraestructura y proyectos inmobiliarios con la calidad que el proyecto amerita, en el plazo establecido y optimizando costos en beneficio del cliente. Desde la planificación hasta la entrega final.',
    bullets: [
      'Ejecución de proyectos inmobiliarios de calidad',
      'Mejora de plazos y optimización de costos',
      'De la planificación a la entrega final',
    ],
  },
  {
    key: 'supervision',
    title: 'Supervisión de Obras',
    short: 'Supervisión de Obras',
    description:
      'Velamos por la ejecución de las obras que el cliente contrata a un tercero, para que se realicen bajo el cumplimiento de las especificaciones técnicas y de la normativa vigente.',
    bullets: [
      'Control de calidad de ejecución en campo',
      'Control y seguimiento de plazos y cronograma',
      'Optimización de costos y verificación de volúmenes reales',
    ],
  },
  {
    key: 'inspeccion',
    title: 'Inspección Técnica de Obras',
    short: 'Inspección Técnica',
    description:
      'Contamos con Inspectores Municipales de Obras acreditados por el CIP, de amplia experiencia, para el seguimiento, acompañamiento y verificación de la correcta ejecución del proyecto desde el inicio hasta su culminación.',
    bullets: [
      'Control de avance físico y programación',
      'Verificación de materiales y procesos constructivos',
      'Informes al administrado y municipios de la jurisdicción',
    ],
  },
  {
    key: 'gerencia',
    title: 'Gerencia de Proyectos',
    short: 'Gerencia de Proyectos',
    description:
      'Nos encargamos de la dirección y coordinación de todas las actividades del proyecto a lo largo de sus diferentes etapas, de tal forma que se realice dentro de las restricciones de alcance, tiempo y costo planteadas desde su inicio.',
    bullets: [
      'Dirección y coordinación integral del proyecto',
      'Gestión bajo estándares PMI (PMP®)',
      'Cierre del proyecto con entregables verificables',
    ],
  },
];

/**
 * Servicios especializados complementarios (brochure, pág. "Nuestros Servicios")
 */
export const SPECIALIZED_SERVICES = [
  { label: 'Planos arquitectónicos' },
  { label: 'Planos estructurales' },
  { label: 'Planos de instalaciones eléctricas' },
  { label: 'Planos de instalaciones sanitarias' },
  { label: 'Supervisión de obras' },
  { label: 'Inspectores municipales de obras' },
  { label: 'Ejecución de obras privadas y públicas' },
  { label: 'Gestión de proyectos' },
  { label: 'Metrados, valorizaciones y costos + presupuestos' },
  { label: 'Reforzamiento estructural' },
  { label: 'Trámites municipales' },
  { label: 'Demoliciones y movimiento de tierras' },
  { label: 'Peritaje de ingeniería civil (acreditados)' },
];

/** Misión, visión y valores (presentación, pág. "¿Qué nos guía?") */
export const MISSION =
  'En UNICONSTRUCCIONES brindamos servicios especializados de gerencia, supervisión y ejecución de obras civiles, garantizando calidad, cumplimiento de plazos, seguridad y sostenibilidad. Nos comprometemos a ejecutar cada proyecto bajo los más altos estándares técnicos y normativos, generando valor, confianza y contribuyendo al desarrollo responsable.';

export const VISION =
  'Ser reconocidos a nivel nacional como una empresa líder en supervisión, ejecución y gestión de obras, destacando por nuestra ética profesional, innovación técnica y la capacidad de entregar resultados seguros, eficientes y de alta calidad en cada proyecto que desarrollamos.';

export const VALUES = [
  {
    title: 'Innovación',
    short: 'Innovación',
    category: 'Forma de trabajar',
    desc: 'Aplicamos soluciones técnicas modernas y eficientes en cada proyecto.',
    longDesc:
      'La innovación nos permite entregar más valor en menos tiempo. Incorporamos soluciones técnicas modernas, herramientas digitales de gestión y mejores prácticas de la ingeniería para anticipar problemas, optimizar recursos y construir con mayor precisión en cada obra que gestionamos.',
    specs: [
      { label: 'Enfoque', value: 'Soluciones técnicas modernas' },
      { label: 'Eficiencia', value: 'Optimización de plazos y costos' },
      { label: 'Herramientas', value: 'Gestión digital de proyectos' },
      { label: 'Mejora', value: 'Adopción continua de mejores prácticas' },
    ],
    scope: 'En cada proyecto',
    commitment: 'Constante',
  },
  {
    title: 'Orientación al Cliente',
    short: 'Orientación',
    category: 'Relación con el cliente',
    desc: 'Atendemos con cercanía, compromiso y enfoque en sus objetivos.',
    longDesc:
      'Trabajamos por el logro efectivo de los proyectos de nuestros clientes. Los atendemos con cercanía y compromiso, enfocándonos en sus objetivos comerciales, técnicos y financieros, y proponiendo soluciones personalizadas que optimizan resultados y generan relaciones de largo plazo.',
    specs: [
      { label: 'Cercanía', value: 'Atención personalizada' },
      { label: 'Enfoque', value: 'Objetivos del cliente primero' },
      { label: 'Soluciones', value: 'Personalizadas por proyecto' },
      { label: 'Resultado', value: 'Clientes que vuelven' },
    ],
    scope: 'Con cada cliente',
    commitment: 'Cercana',
  },
  {
    title: 'Conducta Ética',
    short: 'Ética',
    category: 'Integridad',
    desc: 'Actuamos con integridad, transparencia y respeto en todas nuestras acciones.',
    longDesc:
      'La ética profesional es el cimiento de nuestra reputación. Nuestros ingenieros colegiados ejercen bajo el código de ética del CIP: presupuestos con costos reales, materiales certificados, informes veraces y tolerancia cero a prácticas que comprometan la confianza de nuestros clientes y aliados.',
    specs: [
      { label: 'Integridad', value: 'Costos reales y detallados' },
      { label: 'Transparencia', value: 'Informes veraces y oportunos' },
      { label: 'Colegiación', value: 'Ingenieros CIP en plana mayor' },
      { label: 'Política', value: 'Tolerancia cero a la corrupción' },
    ],
    scope: 'En cada decisión',
    commitment: 'Innegociable',
  },
  {
    title: 'Responsabilidad',
    short: 'Responsabilidad',
    category: 'Compromiso social',
    desc: 'Cumplimos con nuestros compromisos sociales, contractuales y ambientales.',
    longDesc:
      'Cumplimos lo que acordamos: con nuestros clientes, con los organismos supervisores y con las comunidades donde intervenimos. Ejecutamos bajo la normativa vigente, promovemos prácticas responsables con el ambiente y velamos por la seguridad y salud de cada trabajador en obra.',
    specs: [
      { label: 'Normativa', value: 'Cumplimiento total (RNE)' },
      { label: 'Seguridad', value: 'Protocolos estrictos en obra' },
      { label: 'Ambiente', value: 'Prácticas responsables' },
      { label: 'Comunidad', value: 'Diálogo y coordinación' },
    ],
    scope: 'En todos los frentes',
    commitment: 'Total',
  },
  {
    title: 'Compromiso',
    short: 'Compromiso',
    category: 'Dedicación',
    desc: 'Asumimos cada obra con dedicación total y sentido de pertenencia.',
    longDesc:
      'Cada proyecto se asume como propio: supervisamos personalmente cada frente, comunicamos avances con honestidad y asumimos responsabilidad plena por la calidad de lo entregado, acompañando al cliente incluso después de la entrega de la obra.',
    specs: [
      { label: 'Dedicación', value: 'Cada obra como propia' },
      { label: 'Comunicación', value: 'Avances claros y oportunos' },
      { label: 'Plazos', value: 'Cronogramas cumplidos' },
      { label: 'Post-entrega', value: 'Acompañamiento y garantía' },
    ],
    scope: 'En cada relación',
    commitment: 'De principio a fin',
  },
  {
    title: 'Excelencia',
    short: 'Excelencia',
    category: 'Calidad',
    desc: 'Buscamos superar los estándares de calidad en cada fase del proyecto.',
    longDesc:
      'El valor diferencial de UNICONSTRUCCIONES es la calidad, la experiencia y la optimización de recursos en sus proyectos. Nuestro equipo técnico, respaldado por certificaciones internacionales y credenciales profesionales, exige los más altos estándares técnicos y normativos en cada fase: de la planificación a la entrega final.',
    specs: [
      { label: 'Estándares', value: 'Técnicos y normativos superados' },
      { label: 'Equipo', value: 'Certificación internacional PMP®' },
      { label: 'Calidad', value: 'Verificada en cada partida' },
      { label: 'Diferencial', value: 'Experiencia y optimización de recursos' },
    ],
    scope: 'En cada fase',
    commitment: 'Sin concesiones',
  },
];
