import { useEffect, useState } from 'react';
import styles from './ProgressBar.module.css';

/** Barra que se enche ao montar. `key` diferente reinicia a animação. */
export function ProgressBar({ percent, label }: { percent: number; label: string }) {
  const [width, setWidth] = useState(percent);
  useEffect(() => {
    setWidth(0);
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setWidth(percent)));
    return () => cancelAnimationFrame(id);
  }, [percent]);

  return (
    <div className={styles.progress}>
      <div className={styles.track} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={label}>
        <b style={{ width: `${width}%` }} />
      </div>
      <span aria-live="polite">{label}</span>
    </div>
  );
}
