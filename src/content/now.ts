import type { NowItem } from './types';
import { t2 } from './text';

/** O primeiro item aparece em destaque. */
export const now: NowItem[] = [
  { label: t2('Building', 'Construindo'), text: t2('New features for the Lily’s Club platform, like “invite friends” with a discount on the next meetup.', 'Novas funções na plataforma do Lily’s Club, como o “convidar amigos” com desconto no próximo encontro.') },
  { label: t2('Studying', 'Estudando'), text: t2('UFAM’s Web Academy: Express, containers, testing and continuous deployment. Plus English toward C1.', 'Web Academy da UFAM: Express, contêineres, testes e deploy contínuo. E inglês rumo ao C1.') },
  { label: 'Freelance', text: t2('A WhatsApp CRM for a client: lead funnel, follow-ups and sales metrics.', 'Um CRM de WhatsApp para um cliente: funil de leads, follow-up e métricas de vendas.') },
  { label: t2('Recording', 'Gravando'), text: t2('The channel’s first videos, showing the behind the scenes of my projects.', 'Os primeiros vídeos do canal, mostrando os bastidores dos meus projetos.') },
];
