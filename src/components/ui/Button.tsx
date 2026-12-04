import type { AnchorHTMLAttributes } from 'react';
import styles from './Button.module.css';

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'outline';
}

export function Button({ variant = 'primary', className = '', ...rest }: Props) {
  return <a className={`${styles.btn} ${variant === 'outline' ? styles.outline : ''} ${className}`} {...rest} />;
}
