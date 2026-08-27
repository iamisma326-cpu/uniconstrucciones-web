import { useEffect, useRef, useState, type Key } from 'react';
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
  /** Reserved by React for list reconciliation. Accepted to allow parents
   * to force a remount of the typewriter (e.g. on route changes). */
  key?: Key;
}

/**
 * Escribe el nombre de la marca letra por letra con un cursor parpadeante.
 *
 * - Usa `position: relative` + un sizer invisible y un live superpuesto, por
 *   lo que funciona aunque el contenedor padre sea `inline-flex` (caso del
 *   `.logoText` del header).
 * - El `display: inline-block` del propio wrapper hace que el cursor y el
 *   texto vivo queden dentro del flujo y se rendericen correctamente.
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
      const t = window.setTimeout(() => onCompleteRef.current?.(), endHold);
      return () => window.clearTimeout(t);
    }
    const delay = count === 0 ? startDelay : charDelay + Math.random() * 40;
    const t = window.setTimeout(() => setCount((c) => c + 1), delay);
    return () => window.clearTimeout(t);
  }, [count, startDelay, charDelay, endHold]);

  return (
    <span className="brand-typewriter" aria-label={BRAND_TEXT}>
      {/* Sizer invisible: define el ancho final del contenedor para que el
          resto del nav no se desplace mientras se escribe. Como el contenedor
          es position:relative, los dos siguientes spans se apilan sobre él. */}
      <span className="brand-typewriter-sizer" aria-hidden="true">
        {BRAND_TEXT}
      </span>
      {/* Texto en escritura, superpuesto a la copia invisible. */}
      <span className="brand-typewriter-live" aria-hidden="true">
        {BRAND_TEXT.slice(0, count)}
        <span className="brand-typewriter-caret" />
      </span>
    </span>
  );
}
