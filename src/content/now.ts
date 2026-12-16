import type { NowItem } from './types';
import { t2 } from './text';

/** O primeiro item aparece em destaque. */
export const now: NowItem[] = [
  { label: t2('Studying AI', 'Estudando IA'), text: t2('Applied AI: LLM fundamentals and structured output with Zod, then RAG and agents.', 'IA aplicada: fundamentos de LLM e saída estruturada com Zod, e depois RAG e agentes.') },
  { label: 'Web Academy', text: t2('UFAM’s Web Academy: cookies, sessions and authentication, then containers, testing and continuous deployment.', 'Web Academy da UFAM: cookies, sessões e autenticação, e depois contêineres, testes e deploy contínuo.') },
];
