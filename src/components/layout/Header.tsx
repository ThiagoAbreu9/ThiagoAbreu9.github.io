import { useLanguage } from '../../i18n/LanguageContext';
import type { RoutePath } from '../../routes';
import { LanguageSwitch } from '../ui/LanguageSwitch';
import { navItems } from './nav';
import styles from './Header.module.css';

export function Header({ path }: { path: RoutePath }) {
  const { s } = useLanguage();
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.logo} href="/">Thiago Abreu</a>
        <nav className={styles.menu} aria-label={s.navLabel}>
          {navItems.map((item) => (
            <a key={item.path} href={item.path} className={path === item.path ? styles.active : undefined} aria-current={path === item.path ? 'page' : undefined}>
              {item.label(s)}
            </a>
          ))}
        </nav>
        <LanguageSwitch />
      </div>
    </header>
  );
}
