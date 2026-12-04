import type { RoadmapModule as Module } from '../../../content';
import { topicStateLabel } from '../../../i18n/strings';
import { useLanguage } from '../../../i18n/LanguageContext';
import styles from './RoadmapModule.module.css';
import { delay as delayStyle } from '../../../lib/style';

export function RoadmapModule({ module, delay }: { module: Module; delay: number }) {
  const { lang, t } = useLanguage();
  const done = module.topics.filter((tp) => tp.state === 'done').length;
  return (
    <div className={styles.module} style={delayStyle(delay)}>
      <h3>{t(module.title)}<small>{done}/{module.topics.length}</small></h3>
      <ul>
        {module.topics.map((topic, i) => (
          <li key={i} className={styles[topic.state]}>
            <span>{t(topic.title)}</span>
            <em>{topicStateLabel[lang][topic.state]}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
