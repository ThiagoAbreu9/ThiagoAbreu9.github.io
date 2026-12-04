import type { Video } from './types';
import { t2 } from './text';

export const videos: Video[] = [
  { title: t2('How I built the Lily’s Club platform', 'Como construí a plataforma do Lily’s Club'), state: 'script' },
  { title: t2('From Android to React: what changed in my career', 'Do Android ao React: o que mudou na minha carreira'), state: 'rec' },
  { title: t2('Reusable React components with TypeScript and Vite', 'Componentes React reutilizáveis com TypeScript e Vite'), state: 'plan' },
  { title: t2('An event registration API with Node.js and Prisma', 'API de inscrição em eventos com Node.js e Prisma'), state: 'plan' },
  { title: t2('What I’m learning at UFAM’s Web Academy', 'O que estou aprendendo no Web Academy da UFAM'), state: 'plan' },
  { title: t2('My development setup for 2027', 'Meu setup de desenvolvimento em 2027'), state: 'plan' },
];
