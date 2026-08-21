import useSEO from '../hooks/useSEO';
import Gallery from '../components/Gallery';
import GalleryCompleted from '../components/GalleryCompleted';

export default function WorkPage() {
  useSEO({
    title: 'Nuestro Trabajo | Uniconstrucciones — Galería de Obras',
    description: 'Galería de trabajos y obras ejecutadas por Uniconstrucciones: acabados, instalaciones, supervisión técnica y detalles de calidad en proyectos de Lima.',
    ogTitle: 'Nuestro Trabajo — Uniconstrucciones',
    ogDescription: 'Así trabajamos en cada obra: dedicación, seguridad y precisión en cada proyecto.',
    keywords: 'obras construcción Lima, galería trabajos, ingeniería civil Perú',
    canonical: 'https://uniconstrucciones.com/trabajo',
  });

  return (
    <>
      <Gallery />
      <GalleryCompleted />
    </>
  );
}
