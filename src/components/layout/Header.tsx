import { useActiveSection } from '../../hooks/useActiveSection';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSwitch } from '../ui/LanguageSwitch';
import { navIds, navItems } from './nav';
import styles from './Header.module.css';

export function Header() {
  const { s } = useLanguage();
  const active = useActiveSection(navIds);
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.logo} href="#top">Thiago Abreu</a>
        <nav className={styles.menu} aria-label={s.navLabel}>
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={active === item.id ? styles.active : undefined} aria-current={active === item.id ? 'location' : undefined}>
              {item.label(s)}
            </a>
          ))}
        </nav>
        <LanguageSwitch />
      </div>
    </header>
  );
}
