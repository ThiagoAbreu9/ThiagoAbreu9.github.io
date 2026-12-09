import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';
import styles from './Section.module.css';

interface Props {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
  /** Na página própria da seção, o rótulo vira o h1. */
  page?: boolean;
}

/** Seção padrão: rótulo à esquerda, frase-título e conteúdo à direita. */
export function Section({ id, label, title, children, className = '', page = false }: Props) {
  const Label = page ? 'h1' : 'h2';
  const reveal = useReveal();
  return (
    <section id={id} className={`${styles.section} ${page ? styles.page : ''} ${className}`}>
      <Label className={styles.label}>{label}</Label>
      <div className={styles.body}>
        <p className={`${styles.title} rv`} ref={reveal}>{title}</p>
        {children}
      </div>
    </section>
  );
}
