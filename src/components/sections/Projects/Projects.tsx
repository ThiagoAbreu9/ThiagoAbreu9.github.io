import { projects } from '../../../content';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Section } from '../../layout/Section';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

export function Projects({ page = false }: { page?: boolean }) {
  const { s } = useLanguage();
  return (
    <Section id="projects" label={s.navProjects} title={s.projectsTitle} page={page}>
      <div className={styles.grid}>
        {projects.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
      </div>
    </Section>
  );
}
