import { HTMLAttributes, Key, ReactNode } from 'react';
import styles from '../styles/GlassCard.module.css';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'dark' | 'light';
  className?: string;
  id?: string;
  key?: Key;
}

export default function GlassCard({
  children,
  variant = 'dark',
  className = '',
  ...rest
}: GlassCardProps) {
  const variantClass = variant === 'light' ? styles.light : styles.dark;

  return (
    <div className={`${styles.glass} ${variantClass} ${className}`.trim()} {...rest}>
      {/* Shine reflection sweeping across the glass */}
      <span className={styles.shine} aria-hidden="true" />
      {children}
    </div>
  );
}
