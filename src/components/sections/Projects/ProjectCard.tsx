import type { Project } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import styles from './ProjectCard.module.css';
import { delay } from '../../../lib/style';

const tones = [styles.sky, styles.beige, styles.navy];

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { s, t } = useLanguage();
  const reveal = useReveal();
  const external = project.url.startsWith('http');
  return (
    <a
      className={`${styles.card} ${project.featured ? styles.featured : ''} rv`}
      ref={reveal}
      href={project.url}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      style={delay(index * 0.08)}
    >
      <div className={`${styles.cover} ${tones[index % tones.length]}`}>
        {project.featured && <span className={styles.badge}>{s.featured}</span>}
        <span className={styles.stack}>{project.stack.join(' · ')}</span>
      </div>
      <h3>{t(project.name)} <span aria-hidden="true">↗</span><small>{project.year}</small></h3>
      <p>{t(project.description)}</p>
    </a>
  );
}
