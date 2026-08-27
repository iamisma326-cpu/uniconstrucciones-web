import { useEffect, useRef, useState } from 'react';
import './BrandTypewriter.css';

const BRAND_TEXT = 'UNICONSTRUCCIONES';

interface BrandTypewriterProps {
  /** Pausa inicial antes de empezar a escribir (ms). */
  startDelay?: number;
  /** Tiempo base entre caracteres (ms). */
  charDelay?: number;
  /** Tiempo que el cursor sigue parpadeando tras el último carácter (ms). */
  endHold?: number;
  /** Se invoca cuando la animación termina por completo. */
  onComplete?: () => void;
}

/**
 * Escribe el nombre de la marca letra por letra con un cursor parpadeante.
 *
 * Reserva el ancho final del texto (mediante una copia invisible) para que el
 * resto del nav no se desplace mientras se escribe. Pensado para reproducirse
 * una única vez por carga de la página principal.
 */
export default function BrandTypewriter({
  startDelay = 250,
  charDelay = 70,
  endHold = 550,
  onComplete,
}: BrandTypewriterProps) {
  const [count, setCount] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (count >= BRAND_TEXT.length) {
      // Terminó de escribir: mantiene el cursor un instante y avisa.
      const t = window.setTimeout(() => onCompleteRef.current?.(), endHold);
      return () => window.clearTimeout(t);
    }

    // Primera letra tras la pausa inicial; el resto con un leve jitter humano.
    const delay = count === 0 ? startDelay : charDelay + Math.random() * 40;
    const t = window.setTimeout(() => setCount((c) => c + 1), delay);
    return () => window.clearTimeout(t);
  }, [count, startDelay, charDelay, endHold]);

  return (
    <span className="brand-typewriter" aria-label={BRAND_TEXT}>
      {/* Copia invisible que reserva el ancho final (evita layout shift). */}
      <span className="brand-typewriter-sizer" aria-hidden="true">
        {BRAND_TEXT}
      </span>
      {/* Texto que se va escribiendo, superpuesto a la copia invisible. */}
      <span className="brand-typewriter-live" aria-hidden="true">
        {BRAND_TEXT.slice(0, count)}
        <span className="brand-typewriter-caret" />
      </span>
    </span>
  );
}
