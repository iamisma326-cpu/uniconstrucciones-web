import useSEO from '../hooks/useSEO';
import Services from '../components/Services';

export default function ServicesPage() {
  useSEO({
    title: 'Servicios | Uniconstrucciones — Ingeniería Civil y Construcción',
    description: 'Servicios de ingeniería civil: diseño de estructuras, construcción residencial, infraestructura vial y proyectos sostenibles en Lima y todo el Perú.',
    ogTitle: 'Servicios de Ingeniería Civil — Uniconstrucciones',
    ogDescription: 'Soluciones integrales de infraestructura: diseño estructural, construcción residencial, vías y sostenibilidad bajo normas peruanas.',
    keywords: 'servicios ingeniería civil, diseño estructuras Lima, construcción residencial, infraestructura vial',
    canonical: 'https://uniconstrucciones.com/servicios',
  });

  return <Services />;
}
