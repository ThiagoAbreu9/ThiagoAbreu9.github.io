import { useEffect, useRef, useState } from 'react';
import type { RoadmapModule as Module, RoadmapTopic } from '../../../content';
import { topicStateLabel } from '../../../i18n/strings';
import { useLanguage } from '../../../i18n/LanguageContext';
import styles from './RoadmapModule.module.css';
import { delay as delayStyle } from '../../../lib/style';

interface Wire { d: string; state?: string }

/** Mede a posição de cada tópico e desenha uma curva até o módulo central. */
function useWires(row: React.RefObject<HTMLDivElement | null>, deps: unknown[]) {
  const [wires, setWires] = useState<Wire[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const draw = () => {
      const hub = el.querySelector<HTMLElement>('[data-hub]');
      if (!hub || getComputedStyle(el).getPropertyValue('--wires').trim() === 'off') { setWires([]); return; }
      const hy = hub.offsetTop + hub.offsetHeight / 2, hl = hub.offsetLeft, hr = hl + hub.offsetWidth;
      const next: Wire[] = [];
      el.querySelectorAll<HTMLElement>('[data-side]').forEach((side) => {
        const left = side.dataset.side === 'l';
        side.querySelectorAll<HTMLElement>('li').forEach((li) => {
          const y = li.offsetTop + li.offsetHeight / 2;
          const x = left ? li.offsetLeft + li.offsetWidth : li.offsetLeft;
          const x2 = left ? hl : hr, c = (x2 - x) * 0.55;
          next.push({ d: `M${x} ${y}C${x + c} ${y} ${x2 - c} ${hy} ${x2} ${hy}`, state: li.dataset.state });
        });
      });
      setBox({ w: el.offsetWidth, h: el.offsetHeight });
      setWires(next);
    };
    draw();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
    ro?.observe(el);
    document.fonts?.ready.then(draw).catch(() => {});
    return () => ro?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { wires, box };
}

export function RoadmapModule({ module, index, delay }: { module: Module; index: number; delay: number }) {
  const { lang, t } = useLanguage();
  const row = useRef<HTMLDivElement>(null);
  const { wires, box } = useWires(row, [lang, module]);

  const done = module.topics.filter((tp) => tp.state === 'done').length;
  const state = done === module.topics.length ? 'done' : module.topics.some((tp) => tp.state === 'now') ? 'now' : 'next';
  const half = Math.ceil(module.topics.length / 2);

  const list = (topics: RoadmapTopic[], side: 'l' | 'r') => (
    <ul className={styles.side} data-side={side}>
      {topics.map((topic, i) => {
        const title = t(topic.title);
        return (
          <li key={i} data-state={topic.state} className={`${styles[topic.state]} ${/^Proj/.test(title) ? styles.project : ''}`}>
            <span>{title}</span>
            <em>{topicStateLabel[lang][topic.state]}</em>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className={styles.row} ref={row} style={delayStyle(delay)}>
      <svg className={styles.wires} viewBox={`0 0 ${box.w || 1} ${box.h || 1}`} aria-hidden="true">
        {wires.map((w, i) => <path key={i} d={w.d} className={w.state === 'now' ? styles.active : w.state === 'done' ? styles.finished : undefined} />)}
      </svg>
      {list(module.topics.slice(0, half), 'l')}
      <h3 className={`${styles.hub} ${styles['hub-' + state]}`} data-hub>
        <b>{String(index + 1).padStart(2, '0')}</b>
        <span>{t(module.title)}</span>
        <small>{done}/{module.topics.length}</small>
      </h3>
      {list(module.topics.slice(half), 'r')}
    </div>
  );
}
