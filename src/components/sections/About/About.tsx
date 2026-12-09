import { certifications, experience } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { usePersistentState } from '../../../hooks/usePersistentState';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Section } from '../../layout/Section';
import { TrackTabs } from '../Roadmap/TrackTabs';
import { ExperienceItem } from './ExperienceItem';
import styles from './ExperienceItem.module.css';

const isTab = (v: unknown): v is number => v === 0 || v === 1;

export function About({ page = false }: { page?: boolean }) {
  const { s, t } = useLanguage();
  const reveal = useReveal();
  const [tab, setTab] = usePersistentState('about-tab', 0, isTab);
  return (
    <Section id="about" label={s.navAbout} title={s.aboutTitle} page={page}>
      <div className="rv" ref={reveal}>
        <TrackTabs labels={[s.experienceTab, s.certificationsTab]} current={tab} onChange={setTab} idPrefix="about-tab" panelId="about-panel" ariaLabel={s.navAbout} />
      </div>
      <div id="about-panel" role="tabpanel" aria-labelledby={`about-tab-${tab}`}>
        {tab === 0
          ? experience.map((x, i) => <ExperienceItem key={i} item={x} />)
          : certifications.map((c, i) => (
            <article key={i} className={`${styles.item} in`}>
              <time>{c.year ?? s.certificate}</time>
              <div>
                <h3>{c.name}</h3>
                <p className={styles.where}>{t(c.detail)} · {t(c.issuer)}</p>
              </div>
            </article>
          ))}
      </div>
    </Section>
  );
}
