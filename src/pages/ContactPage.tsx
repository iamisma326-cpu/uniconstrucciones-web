import useSEO from '../hooks/useSEO';
import Contact from '../components/Contact';

export default function ContactPage() {
  useSEO({
    title: 'Contacto | Uniconstrucciones — Consultas Técnico y Licitaciones',
    description: 'Contáctanos para cotizaciones detalladas, revisiones de planos estructurales, estudios geotécnicos y consultorías. Av. de la Ingeniería 450, San Isidro, Lima.',
    ogTitle: 'Contacto — Uniconstrucciones',
    ogDescription: 'Póngase en contacto con nuestra mesa de ingeniería. Cotizaciones y consultorías sin costo para proyectos corporativos.',
    keywords: 'contacto ingeniería civil Lima, cotización obra, consulta técnica, licitaciones construcción',
    canonical: 'https://uniconstrucciones.com/contacto',
  });

  return <Contact />;
}
