import { projects } from '../../../content';
import { useReveal } from '../../../hooks/useReveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Section } from '../../layout/Section';
import { Button } from '../../ui/Button';
import styles from './Teasers.module.css';

/** Lista curta dos projetos na home, com botão para a página /projects. */
export function ProjectsTeaser() {
  const { s, t } = useLanguage();
  const reveal = useReveal();
  return (
    <Section id="projects" label={s.navProjects} title={s.projectsTeaserTitle}>
      <ul className={`${styles.list} rv`} ref={reveal}>
        {projects.map((p, i) => (
          <li key={i} className={styles.row}>
            <h3>{t(p.name)}</h3>
            <small>{p.year}</small>
            <p>{p.stack.join(' · ')}</p>
          </li>
        ))}
      </ul>
      <Button href="/projects">{s.projectsMore} →</Button>
    </Section>
  );
}
