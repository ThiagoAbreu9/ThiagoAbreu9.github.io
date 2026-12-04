import type { Text } from './types';

/** Atalho para escrever um par [inglês, português]. */
export const t2 = (en: string, pt: string): Text => [en, pt] as const;
