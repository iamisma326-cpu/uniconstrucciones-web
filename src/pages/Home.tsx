import useSEO from '../hooks/useSEO';
import Hero from '../components/Hero';
import HomePreview from '../components/HomePreview';

export default function Home() {
  useSEO({
    title: 'Uniconstrucciones | Ingeniería Civil y Construcción en Lima, Perú',
    description: 'Empresa líder de ingeniería civil y construcción en Lima, Perú. Más de 15 años diseñando y ejecutando obras con integridad, precisión y sostenibilidad.',
    ogTitle: 'Uniconstrucciones — Construimos el futuro, cimentamos confianza',
    ogDescription: 'Soluciones avanzadas de ingeniería civil e infraestructura que perduran. Diseño de estructuras, construcción residencial e infraestructura vial en Lima.',
    keywords: 'construcción Lima, ingeniería civil Perú, empresa constructora, diseño de estructuras',
    canonical: 'https://uniconstrucciones.com/',
  });

  return (
    <>
      <Hero />
      <HomePreview />
    </>
  );
}
