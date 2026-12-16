import { links } from '../../content';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './Footer.module.css';

/** Rodapé de todas as páginas, com as redes sociais. */
export function Footer() {
  const { s } = useLanguage();
  return (
    <footer className={styles.footer}>
      <nav className={styles.social} aria-label={s.socialLabel}>
        {links.filter((l) => l.url).map((l) => (
          <a key={l.label} href={l.url} {...(l.url?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label} <span aria-hidden="true">↗</span></a>
        ))}
      </nav>
      <div className={styles.meta}>
        <span>© {new Date(__BUILD_DATE__).getUTCFullYear()} Thiago Abreu</span>
        <span>{s.footer}</span>
      </div>
    </footer>
  );
}
