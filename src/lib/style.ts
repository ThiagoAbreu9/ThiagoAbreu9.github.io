import type { CSSProperties } from 'react';

/** Atraso da animação de entrada (variável CSS --d), em segundos. */
export const delay = (seconds: number): CSSProperties => ({ '--d': `${seconds}s` } as CSSProperties);
