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
          {navItems.map((item) => {
            const on = path === item.path && !item.href.includes('#');
            return (
            <a key={item.href} href={item.href} className={on ? styles.active : undefined} aria-current={on ? 'page' : undefined}>
              {item.label(s)}
            </a>
            );
          })}
        </nav>
        <LanguageSwitch />
      </div>
    </header>
  );
}
