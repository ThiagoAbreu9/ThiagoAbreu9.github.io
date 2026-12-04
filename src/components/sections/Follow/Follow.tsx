import { links } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import styles from './Follow.module.css';

export function Follow() {
  const { s } = useLanguage();
  const reveal = useReveal();
  return (
    <section id="follow" className={styles.follow}>
      <h2 className={styles.label}>{s.navFollow}</h2>
      <div className={styles.body}>
        <p className={`${styles.title} rv`} ref={reveal}>{s.followTitle}</p>
        <p className={`${styles.lead} rv`} ref={reveal}>{s.followLead}</p>
        <div className={`${styles.links} rv`} ref={reveal}>
          {links.map((l) => l.url
            ? <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">{l.label} <span aria-hidden="true">↗</span></a>
            : <span key={l.label} className={styles.soon}>{l.label} <em>{s.soon}</em></span>)}
        </div>
      </div>
    </section>
  );
}
