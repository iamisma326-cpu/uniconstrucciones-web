import { useEffect, useRef } from 'react';
import { animate, createTimeline, stagger } from 'animejs';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import House3D from './3d/House3D';
import SplitText from './animations/SplitText';
import GradientWaves from './animations/GradientWaves';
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
        <GradientWaves
          horizonColor="#3A0010"
          waveColor="#800020"
          crestColor="#B3455C"
          speed={0.25}
          amplitude={2.2}
          waveScale={0.55}
          waveRatio={0.9}
          swell={35}
          turbulence={20}
          tilt={1.05}
          zoom={1.0}
          height={4.5}
          fogDepth={10}
          detail="medium"
          brightness={0.9}
          opacity={0.85}
          mouseInteraction={true}
          parallaxStrength={0.4}
          grain={true}
          grainIntensity={0.04}
        />
      </div>
      <div className={styles.videoOverlay}></div>

      <div className={styles.container} ref={containerRef}>
        <div className={styles.content}>
          <div className={styles.badge} ref={badgeRef}>
            <ShieldCheck size={16} /> Solidez y Excelencia Certificada
          </div>
          <h1 className={styles.title}>
            <SplitText
              text={'Construimos el\u00A0'}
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
            <SplitText
              text="futuro,"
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
              text={'cimentamos\u00A0'}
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
            <SplitText
              text="confianza."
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
            Ofrecemos soluciones avanzadas de ingeniería civil e infraestructura que perduran a lo largo de las generaciones, impulsando el progreso de manera sostenible, eficiente y segura.
          </p>
          <div className={styles.actions} ref={actionsRef}>
            <a href="#portfolio" className={styles.btnPrimary}>
              Nuestros Proyectos <ArrowRight size={18} />
            </a>
            <a href="#about" className={styles.btnSecondary}>
              Nuestra Historia
            </a>
          </div>
        </div>
        <div className={styles.canvasContainer}>
          <House3D />
          <div className={styles.instructionBadge}>
            <span className={styles.pulse}></span>
            <Compass size={14} /> Arrastra para girar en 3D
          </div>
        </div>
      </div>
    </section>
  );
}
