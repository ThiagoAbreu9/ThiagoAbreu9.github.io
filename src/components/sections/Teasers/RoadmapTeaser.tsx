import { roadmap, trackProgress } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Section } from '../../layout/Section';
import { Button } from '../../ui/Button';
import styles from './Teasers.module.css';

/** Resumo das trilhas na home, com botão para a página /roadmap. */
export function RoadmapTeaser() {
  const { s, t } = useLanguage();
  const reveal = useReveal();
  return (
    <Section id="roadmap" label={s.navRoadmap} title={s.roadmapTeaserTitle}>
      <ul className={`${styles.list} rv`} ref={reveal}>
        {roadmap.map((track) => {
          const { done, total, percent } = trackProgress(track);
          const studying = track.modules.flatMap((m) => m.topics).filter((tp) => tp.state === 'now');
          return (
            <li key={track.id} className={styles.row}>
              <h3>{t(track.label)}</h3>
              <small>{s.progress(done, total)}</small>
              <div className={styles.bar} aria-hidden="true"><b style={{ width: `${percent}%` }} /></div>
              {studying.length > 0 && (
                <div className={styles.chips}><em>{s.studyingNow}</em>{studying.map((tp, i) => <span key={i}>{t(tp.title)}</span>)}</div>
              )}
            </li>
          );
        })}
      </ul>
      <Button href="/roadmap">{s.roadmapMore} →</Button>
    </Section>
  );
}
