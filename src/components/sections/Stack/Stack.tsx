import { stack } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Section } from '../../layout/Section';
import styles from './Stack.module.css';
import { delay } from '../../../lib/style';

export function Stack() {
  const { s, t } = useLanguage();
  const reveal = useReveal();
  return (
    <Section id="stack" label="Stack" title={s.stackTitle}>
      <div className={styles.grid}>
        {stack.map((group, i) => (
          <div key={i} className="rv" ref={reveal} style={delay(i * 0.06)}>
            <h3>{t(group.title)}</h3>
            <ul>{group.items.map((item, j) => <li key={j} className={item.main ? styles.main : undefined}>{t(item.name)}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className={`${styles.note} rv`} ref={reveal}>{s.stackNote}</p>
    </Section>
  );
}
