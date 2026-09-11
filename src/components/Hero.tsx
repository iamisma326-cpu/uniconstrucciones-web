import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { animate, createTimeline, stagger } from 'animejs';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import SplitText from './animations/SplitText';
import GradientWaves from './animations/GradientWaves';
import ErrorBoundary from './ErrorBoundary';
import styles from '../styles/Hero.module.css';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Anime.js timeline animation for elegant entrance
    const tl = createTimeline({
      defaults: {
        ease: 'easeOutExpo',
        duration: 1000,
      }
    });

    if (badgeRef.current) {
      tl.add(badgeRef.current, {
        opacity: [0, 1],
        translateY: [30, 0],
        delay: 200,
      });
    }

    if (subtitleRef.current) {
      tl.add(subtitleRef.current, {
        opacity: [0, 1],
        translateY: [30, 0],
      }, '-=700');
    }

    if (actionsRef.current) {
      tl.add(Array.from(actionsRef.current.children), {
        opacity: [0, 1],
        translateY: [30, 0],
        delay: stagger(150),
      }, '-=700');
    }

    // Pulsing load animation for buttons
    animate(`.${styles.btnPrimary}`, {
      scale: [1, 1.02, 1],
      duration: 2000,
      loop: true,
      ease: 'easeInOutSine',
      delay: 2000,
    });
  }, []);

  return (
    <section className={styles.hero} id="hero">
      {/* Fondo de olas raymarched en bordó (GradientWaves) */}
      <div className={styles.waveBackground}>
        <ErrorBoundary fallback={<div style={{width:'100%',height:'100%',background:'radial-gradient(120% 90% at 50% 100%, rgba(128, 0, 32, 0.5) 0%, rgba(34, 34, 34, 0.2) 55%, transparent 100%)'}} /> }>
        <GradientWaves
          horizonColor="#3A0010"
          waveColor="#800020"
          crestColor="#E08093"
          speed={0.3}
          amplitude={2.4}
          waveScale={0.6}
          waveRatio={0.9}
          swell={35}
          turbulence={20}
          tilt={1.05}
          zoom={1.0}
          height={4.5}
          fogDepth={20}
          detail="medium"
          brightness={1.05}
          opacity={1.0}
          mouseInteraction={true}
          parallaxStrength={0.4}
          grain={true}
          grainIntensity={0.04}
        />
        </ErrorBoundary>
      </div>
      <div className={styles.videoOverlay}></div>

      <div className={styles.container} ref={containerRef}>
        <div className={styles.content}>
          <div className={styles.badge} ref={badgeRef}>
            <ShieldCheck size={16} /> +15 años de experiencia · Certificación PMP® (PMI)
          </div>
          <h1 className={styles.title}>
            {/*
              Cada palabra va en su propio SplitText (span inline-block, forzado
              dentro de SplitText) y se separan con spans de espacio normal:
              los espacios dentro de un inline-block se colapsan, así que
              pegarlos al texto ('Construimos ') no renderiza ningún espacio.
            */}
            <SplitText
              text="Construimos"
              tag="span"
              splitType="chars"
              delay={30}
              duration={1}
              ease="power3.out"
              from={{opacity: 0, y: 40}}
              to={{opacity: 1, y: 0}}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="inherit"
            />
            {' '}
            <SplitText
              text="confianza,"
              tag="span"
              splitType="chars"
              delay={30}
              duration={1}
              ease="power3.out"
              from={{opacity: 0, y: 40}}
              to={{opacity: 1, y: 0}}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="inherit"
              className={styles.textAccent}
            />
            {' '}
            <SplitText
              text="gestionamos"
              tag="span"
              splitType="chars"
              delay={30}
              duration={1}
              ease="power3.out"
              from={{opacity: 0, y: 40}}
              to={{opacity: 1, y: 0}}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="inherit"
            />
            {' '}
            <SplitText
              text="resultados."
              tag="span"
              splitType="chars"
              delay={30}
              duration={1}
              ease="power3.out"
              from={{opacity: 0, y: 40}}
              to={{opacity: 1, y: 0}}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="inherit"
              className={`${styles.textAccent} ${styles.textHighlightItalic}`}
            />
          </h1>
          <p className={styles.subtitle} ref={subtitleRef}>
            Somos una empresa peruana con más de 15 años de trayectoria en Ingeniería y Construcción, especializada en gerencia, supervisión y ejecución de obras civiles: garantizamos calidad, cumplimiento de plazos y seguridad en cada proyecto.
          </p>
          <div className={styles.actions} ref={actionsRef}>
            <Link to="/servicios" className={styles.btnPrimary}>
              Nuestros Servicios <ArrowRight size={18} />
            </Link>
            <Link to="/proyectos" className={styles.btnSecondary}>
              Proyectos Destacados
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
