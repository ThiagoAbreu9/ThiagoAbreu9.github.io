import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Button } from '../../ui/Button';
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
          <Button href="#roadmap">{s.ctaRoadmap}</Button>
          <Button href="#videos" variant="outline">{s.ctaVideos}</Button>
        </div>
      </div>
      <div className={`${styles.picture} rv`} ref={reveal} style={delay(.12)}>
        {/* Lugar da foto: troque o monograma por <img> quando tiver a imagem. */}
        <div className={styles.photo} aria-hidden="true"><b>TA</b></div>
        <div className={styles.caption}><span>{s.place}</span><span>UTC−4</span></div>
      </div>
    </section>
  );
}
