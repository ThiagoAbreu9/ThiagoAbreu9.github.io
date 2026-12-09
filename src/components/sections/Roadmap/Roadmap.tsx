import { roadmap, trackProgress } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { usePersistentState } from '../../../hooks/usePersistentState';
import { useLanguage } from '../../../i18n/LanguageContext';
import { track as trackEvent } from '../../../lib/analytics';
import { Section } from '../../layout/Section';
import { ProgressBar } from './ProgressBar';
import { RoadmapModule } from './RoadmapModule';
import { TrackTabs } from './TrackTabs';
import styles from './Roadmap.module.css';

const isTrackIndex = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < roadmap.length;

export function Roadmap({ page = false }: { page?: boolean }) {
  const { s, t } = useLanguage();
  const reveal = useReveal();
  const [current, setCurrent] = usePersistentState('rm', 0, isTrackIndex);
  const track = roadmap[current];
  const { done, total, percent } = trackProgress(track);

  return (
    <Section id="roadmap" label={s.navRoadmap} title={s.roadmapTitle} page={page}>
      <div className="rv" ref={reveal}>
        <TrackTabs labels={roadmap.map((r) => t(r.label))} current={current} onChange={(i) => { setCurrent(i); trackEvent('roadmap_tab', { tab: roadmap[i].id }); }} />
        <ProgressBar key={track.id} percent={percent} label={s.progress(done, total)} />
      </div>
      <div className={styles.modules} id="roadmap-panel" role="tabpanel" aria-labelledby={`track-tab-${current}`}>
        {track.modules.map((m, i) => <RoadmapModule key={`${track.id}-${i}`} module={m} index={i} delay={i * 0.06} />)}
      </div>
    </Section>
  );
}
