import useSEO from '../hooks/useSEO';
import About from '../components/About';
import LeaderSection from '../components/LeaderSection';
import Portfolio from '../components/Portfolio';

export default function AboutPage() {
  useSEO({
    title: 'Nosotros | Uniconstrucciones — Ingeniería Civil en Lima',
    description: 'Conoce a Uniconstrucciones: más de 15 años de experiencia en ingeniería civil,我们的.values de integridad, ética profesional y compromiso con la calidad.',
    ogTitle: 'Nosotros — Uniconstrucciones',
    ogDescription: 'Sobre nosotros: empresa de ingeniería civil en Lima con más de 280 obras completadas y 98% de satisfacción.',
    keywords: 'sobre nosotros, ingeniería civil Lima, empresa constructora Perú,我们的 historia',
    canonical: 'https://uniconstrucciones.com/nosotros',
  });

  return (
    <>
      <About />
      <LeaderSection />
      <Portfolio />
    </>
  );
}
