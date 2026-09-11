import useSEO from '../hooks/useSEO';
import Services from '../components/Services';

export default function ServicesPage() {
  useSEO({
    title: 'Servicios | Uniconstrucciones — Gerencia, Supervisión y Ejecución de Obras',
    description: 'Ejecución de obras civiles e infraestructura, supervisión de obras, inspección técnica municipal y gerencia de proyectos. Planos, metrados, valorizaciones, presupuestos, reforzamiento estructural y peritajes en Lima, Perú.',
    ogTitle: 'Servicios de Ingeniería y Construcción — Uniconstrucciones',
    ogDescription: 'El valor diferencial es la calidad, la experiencia y la optimización de recursos en sus proyectos.',
    keywords: 'supervisión de obras Lima, inspección técnica de obras, gerencia de proyectos Perú, metrados y valorizaciones, peritaje ingeniería civil, reforzamiento estructural, planos arquitectónicos',
    canonical: 'https://uniconstrucciones.pe/servicios',
  });

  return <Services />;
}
