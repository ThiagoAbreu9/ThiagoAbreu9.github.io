import { videos } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { videoStateLabel } from '../../../i18n/strings';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Section } from '../../layout/Section';
import { StateBadge } from '../../ui/StateBadge';
import styles from './Videos.module.css';
import { delay } from '../../../lib/style';

export function Videos() {
  const { lang, s, t } = useLanguage();
  const reveal = useReveal();
  return (
    <Section id="videos" label={s.navVideos} title={s.videosTitle}>
      <p className={`${styles.lead} rv`} ref={reveal}>{s.videosLead}</p>
      <ol className={styles.list}>
        {videos.map((v, i) => (
          <li key={i} className="rv" ref={reveal} style={delay(i * 0.05)}>
            <span className={styles.n}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.title}>{t(v.title)}</span>
            <StateBadge strong={v.state !== 'plan'}>{videoStateLabel[lang][v.state]}</StateBadge>
          </li>
        ))}
      </ol>
    </Section>
  );
}
