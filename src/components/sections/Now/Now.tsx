import { now } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import { formatDate } from '../../../lib/format';
import { Section } from '../../layout/Section';
import styles from './Now.module.css';
import { delay } from '../../../lib/style';

export function Now() {
  const { s, t } = useLanguage();
  const reveal = useReveal();
  return (
    <Section id="now" label={s.navNow} title={s.nowTitle}>
      <div className={styles.grid}>
        {now.map((item, i) => (
          <div key={i} className={`${styles.item} rv`} ref={reveal} style={delay(i * 0.06)}>
            <small>{t(item.label)}</small>
            <p>{t(item.text)}</p>
          </div>
        ))}
      </div>
      <p className={`${styles.updated} rv`} ref={reveal}>
        {s.updated} <time dateTime={__BUILD_DATE__}>{formatDate(__BUILD_DATE__, s.locale)}</time> · {s.inspired}{' '}
        <a href="https://nownownow.com/about">{s.nowPages}</a>
      </p>
    </Section>
  );
}
