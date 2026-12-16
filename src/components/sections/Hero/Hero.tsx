import { links } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Button } from '../../ui/Button';
import photoJpg from '../../../assets/thiago.jpg';
import photoWebp from '../../../assets/thiago.webp';
import styles from './Hero.module.css';
import { delay } from '../../../lib/style';

export function Hero() {
  const { s } = useLanguage();
  const reveal = useReveal();
  return (
    <section className={styles.hero} id="top">
      <div className={styles.text}>
        <span className={`${styles.status} rv`} ref={reveal}><i aria-hidden="true" />{s.status}</span>
        <h1 className={`${styles.title} rv`} ref={reveal} style={delay(.08)}>
          {s.heroTitleA}<span>{s.heroTitleB}</span>
        </h1>
        <p className={`${styles.lead} rv`} ref={reveal} style={delay(.16)}>
          {s.heroLeadA}<b>{s.heroLeadB}</b>{s.heroLeadC}
        </p>
        <div className={`${styles.actions} rv`} ref={reveal} style={delay(.24)}>
          <Button href="/roadmap">{s.ctaRoadmap}</Button>
          <Button href="/projects" variant="outline">{s.ctaProjects}</Button>
        </div>
        <nav className={`${styles.social} rv`} ref={reveal} style={delay(.3)} aria-label={s.socialLabel}>
          {links.filter((l) => l.url).map((l) => (
            <a key={l.label} href={l.url} {...(l.url?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label} <span aria-hidden="true">↗</span></a>
          ))}
        </nav>
      </div>
      <div className={`${styles.picture} rv`} ref={reveal} style={delay(.12)}>
        <picture className={styles.photo}>
          <source srcSet={photoWebp} type="image/webp" />
          <img src={photoJpg} width={704} height={880} alt={s.photoAlt} fetchPriority="high" decoding="async" />
        </picture>
        <div className={styles.caption}><span>{s.place}</span><span>UTC−4</span></div>
      </div>
    </section>
  );
}
