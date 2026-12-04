import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';
import styles from './Section.module.css';

interface Props {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/** Seção padrão: rótulo à esquerda, frase-título e conteúdo à direita. */
export function Section({ id, label, title, children, className = '' }: Props) {
  const reveal = useReveal();
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <h2 className={styles.label}>{label}</h2>
      <div className={styles.body}>
        <p className={`${styles.title} rv`} ref={reveal}>{title}</p>
        {children}
      </div>
    </section>
  );
}
