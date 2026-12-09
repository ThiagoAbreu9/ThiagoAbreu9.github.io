import { useRef, type KeyboardEvent } from 'react';
import styles from './TrackTabs.module.css';

interface Props { labels: string[]; current: number; onChange: (i: number) => void; idPrefix?: string; panelId?: string; ariaLabel?: string }

/** Abas acessíveis: setas ← →, Home e End mudam de trilha. */
export function TrackTabs({ labels, current, onChange, idPrefix = 'track-tab', panelId = 'roadmap-panel', ariaLabel = 'Roadmap' }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => { onChange(i); refs.current[i]?.focus(); };
  const onKeyDown = (e: KeyboardEvent) => {
    const last = labels.length - 1;
    const next = { ArrowRight: current === last ? 0 : current + 1, ArrowLeft: current === 0 ? last : current - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next);
  };

  return (
    <div className={styles.tabs} role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown}>
      {labels.map((label, i) => (
        <button
          key={label}
          ref={(el) => { refs.current[i] = el; }}
          id={`${idPrefix}-${i}`}
          type="button"
          role="tab"
          aria-selected={i === current}
          aria-controls={panelId}
          tabIndex={i === current ? 0 : -1}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
