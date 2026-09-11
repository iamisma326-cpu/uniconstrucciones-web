import useSEO from '../hooks/useSEO';
import About from '../components/About';
import MissionVision from '../components/MissionVision';
import LeaderSection from '../components/LeaderSection';
import Certifications from '../components/Certifications';
import Portfolio from '../components/Portfolio';
import Clients from '../components/Clients';

export default function AboutPage() {
  useSEO({
    title: 'Nosotros | Uniconstrucciones — Ingeniería & Construcción en Lima',
    description:
      'Conoce a Uniconstrucciones: empresa peruana con más de 15 años de experiencia en gerencia, supervisión y ejecución de obras. Misión, visión, valores, certificaciones PMP y CIP Cat. 4.',
    ogTitle: 'Nosotros — Uniconstrucciones',
    ogDescription:
      'Equipo técnico altamente calificado, respaldado por certificaciones internacionales y credenciales profesionales: PMP (PMI) e inspector municipal CIP Cat. 4.',
    keywords:
      'sobre nosotros, uniconstrucciones, misión visión valores, certificación PMP Perú, inspector CIP, empresa constructora Lima',
    canonical: 'https://uniconstrucciones.pe/nosotros',
  });

  return (
    <>
      <About />
      <MissionVision />
      <LeaderSection />
      <Certifications />
      <Portfolio />
      <Clients />
    </>
  );
}
