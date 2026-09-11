import useSEO from '../hooks/useSEO';
import Hero from '../components/Hero';
import HomePreview from '../components/HomePreview';

export default function Home() {
  useSEO({
    title: 'Uniconstrucciones | Gerencia, Supervisión y Ejecución de Obras en Lima, Perú',
    description: 'Empresa peruana con más de 15 años de experiencia en ingeniería y construcción. Gerencia, supervisión y ejecución de obras civiles en Lima y todo el Perú. Certificación PMP (PMI).',
    ogTitle: 'Uniconstrucciones — Construimos confianza, gestionamos resultados',
    ogDescription: 'Gerencia, supervisión y ejecución de obras civiles e infraestructura en Lima, Perú. Más de 15 años de experiencia.',
    keywords: 'construcción Lima, ingeniería civil Perú, supervisión de obras, gerencia de proyectos, empresa constructora, ejecución de obras',
    canonical: 'https://uniconstrucciones.pe/',
  });

  return (
    <>
      <Hero />
      <HomePreview />
    </>
  );
}
