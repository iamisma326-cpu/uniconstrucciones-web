import useSEO from '../hooks/useSEO';
import Projects from '../components/Projects';

export default function ProjectsPage() {
  useSEO({
    title: 'Proyectos | Uniconstrucciones — Obras en Educación, Salud, Residencial y Retail',
    description:
      'Portafolio de proyectos de Uniconstrucciones: colegios Bicentenario (PEIP), Universidad Peruana Cayetano Heredia, edificios multifamiliares, centros comerciales y obras de salud en Lima, Perú.',
    ogTitle: 'Proyectos — Uniconstrucciones',
    ogDescription:
      'Más de 20 obras gerenciadas, supervisadas y ejecutadas: educación, salud, residencial y retail en Lima y el Perú.',
    keywords:
      'proyectos construcción Lima, obras educativas PEIP, edificios multifamiliares Lima, centros comerciales construcción, supervisión de obras Perú',
    canonical: 'https://uniconstrucciones.pe/proyectos',
  });

  return <Projects />;
}
