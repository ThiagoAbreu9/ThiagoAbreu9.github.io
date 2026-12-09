import type { Certification } from './types';
import { t2 } from './text';

/** Aba "Certificações" da seção Sobre. `year` é opcional. */
export const certifications: Certification[] = [
  {
    name: 'DevTITANS',
    detail: t2('Training in Android for embedded systems', 'Capacitação em Android para sistemas embarcados'),
    issuer: t2('IComp/UFAM in partnership with Motorola and Flextronics', 'IComp/UFAM em parceria com a Motorola e a Flextronics'),
  },
];
