import { useLanguage } from '../../i18n/LanguageContext';
import styles from './Footer.module.css';

export function Footer() {
  const { s } = useLanguage();
  return (
    <footer className={styles.footer}>
      <span>© {new Date(__BUILD_DATE__).getUTCFullYear()} Thiago Abreu</span>
      <span>{s.footer}</span>
    </footer>
  );
}
