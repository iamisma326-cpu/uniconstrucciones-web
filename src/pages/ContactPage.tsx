import useSEO from '../hooks/useSEO';
import Contact from '../components/Contact';

export default function ContactPage() {
  useSEO({
    title: 'Contacto | Uniconstrucciones — Listos para Cualquier Consulta',
    description: 'Contáctanos: +51 994 837 930 / +51 969 089 264 · uniconstrucciones.sac@gmail.com · Jr. Lima 859, urb. La Libertad, Lima. Asesoría técnica integral para tu proyecto.',
    ogTitle: 'Contacto — Uniconstrucciones',
    ogDescription: 'Brindamos asesoría técnica integral adaptada a las características de cada proyecto. Coordinemos una reunión.',
    keywords: 'contacto uniconstrucciones, cotización obra Lima, asesoría técnica construcción, contrata supervisor de obras Perú',
    canonical: 'https://uniconstrucciones.pe/contacto',
  });

  return <Contact />;
}
