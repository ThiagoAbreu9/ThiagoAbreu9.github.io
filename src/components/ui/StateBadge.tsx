import styles from './StateBadge.module.css';

/** Selo de estado. `strong` = em andamento (bege); senão, contorno discreto. */
export function StateBadge({ children, strong = false }: { children: string; strong?: boolean }) {
  return <b className={`${styles.badge} ${strong ? styles.strong : styles.quiet}`}>{children}</b>;
}
