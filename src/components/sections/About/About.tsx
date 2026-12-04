import { experience } from '../../../content';
import { useLanguage } from '../../../i18n/LanguageContext';
import { Section } from '../../layout/Section';
import { ExperienceItem } from './ExperienceItem';

export function About() {
  const { s } = useLanguage();
  return (
    <Section id="about" label={s.navAbout} title={s.aboutTitle}>
      <div>{experience.map((x, i) => <ExperienceItem key={i} item={x} />)}</div>
    </Section>
  );
}
