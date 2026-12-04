import type { Lang } from '../../content/types';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './LanguageSwitch.module.css';

const options: { value: Lang; label: string }[] = [{ value: 'en', label: 'EN' }, { value: 'pt', label: 'PT' }];

export function LanguageSwitch() {
  const { lang, setLang, s } = useLanguage();
  return (
    <div className={styles.switch} role="group" aria-label={s.langLabel}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={lang === o.value} onClick={() => setLang(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
