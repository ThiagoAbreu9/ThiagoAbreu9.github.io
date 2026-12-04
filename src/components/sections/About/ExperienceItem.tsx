import type { Experience } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import styles from './ExperienceItem.module.css';

export function ExperienceItem({ item }: { item: Experience }) {
  const { t } = useLanguage();
  const reveal = useReveal();
  return (
    <article className={`${styles.item} rv`} ref={reveal}>
      <time>{t(item.when)}</time>
      <div>
        <h3>{t(item.role)}{item.tag && <span> · {t(item.tag)}</span>}</h3>
        <p className={styles.where}>{t(item.where)}</p>
        {item.points.length > 0 && <ul>{item.points.map((p, i) => <li key={i}>{t(p)}</li>)}</ul>}
      </div>
    </article>
  );
}
