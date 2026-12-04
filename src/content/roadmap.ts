import type { RoadmapTrack, TopicState, Text } from './types';
import { t2 } from './text';

const topic = (title: Text, state: TopicState) => ({ title, state });

export const roadmap: RoadmapTrack[] = [
  {
    id: 'journey',
    label: t2('My journey', 'Minha jornada'),
    modules: [
      { title: t2('Foundation', 'Base'), topics: [
        topic(t2('Android internship at CESAR', 'Estágio Android no CESAR'), 'done'),
        topic(t2('Computer Engineering degree', 'Engenharia da Computação'), 'done'),
        topic(t2('English B2', 'Inglês B2'), 'done'),
        topic(t2('English C1', 'Inglês C1'), 'next'),
      ] },
      { title: t2('Proof of work', 'Prova de trabalho'), topics: [
        topic(t2('Lily’s Club live', 'Lily’s Club no ar'), 'done'),
        topic(t2('Invite friends on Lily’s', 'Convidar amigos no Lily'), 'now'),
        topic(t2('This website', 'Este site'), 'now'),
        topic(t2('Open source project', 'Projeto open source'), 'next'),
      ] },
      { title: t2('Career', 'Carreira'), topics: [
        topic(t2('Software Engineer at CESAR', 'Software Engineer no CESAR'), 'done'),
        topic(t2('YouTube channel live', 'Canal no YouTube no ar'), 'now'),
        topic(t2('Ten videos published', 'Dez vídeos publicados'), 'next'),
        topic(t2('My own product', 'Produto próprio'), 'next'),
      ] },
    ],
  },
  {
    id: 'web-academy',
    label: 'Web Academy',
    modules: [
      { title: 'Front-end', topics: [
        topic(t2('HTML, CSS and DOM', 'HTML, CSS e DOM'), 'done'),
        topic('JavaScript', 'done'),
        topic('Bootstrap', 'done'),
        topic('React', 'now'),
        topic(t2('State management', 'Gerenciamento de estado'), 'next'),
      ] },
      { title: 'Back-end', topics: [
        topic('Node.js', 'done'),
        topic('TypeScript', 'done'),
        topic('Express', 'now'),
        topic(t2('Databases', 'Banco de dados'), 'done'),
        topic('REST APIs', 'done'),
        topic(t2('Sessions and auth', 'Sessões e autenticação'), 'next'),
      ] },
      { title: t2('Delivery', 'Entrega'), topics: [
        topic(t2('Version control', 'Controle de versão'), 'done'),
        topic(t2('Agile process', 'Processo ágil'), 'done'),
        topic(t2('Containers', 'Contêineres'), 'next'),
        topic(t2('Testing', 'Testes'), 'next'),
        topic(t2('CI and deploy', 'CI e deploy'), 'next'),
        topic(t2('Guided final project', 'Projeto prático guiado'), 'next'),
      ] },
    ],
  },
  {
    id: 'full-stack',
    label: 'Full-stack',
    modules: [
      { title: 'Front-end', topics: [
        topic('React', 'done'),
        topic('TypeScript', 'done'),
        topic('Vite', 'done'),
        topic('Next.js App Router', 'now'),
        topic(t2('Testing with Vitest', 'Testes com Vitest'), 'next'),
      ] },
      { title: 'Back-end', topics: [
        topic('Node.js', 'done'),
        topic('Prisma', 'done'),
        topic('Supabase', 'done'),
        topic(t2('Queues and jobs', 'Filas e jobs'), 'next'),
      ] },
      { title: t2('Delivery', 'Entrega'), topics: [
        topic(t2('Deploy on Vercel', 'Deploy na Vercel'), 'done'),
        topic('Docker', 'now'),
        topic(t2('CI on GitHub', 'CI no GitHub'), 'now'),
        topic(t2('Observability', 'Observabilidade'), 'next'),
      ] },
    ],
  },
];

/** Quantos tópicos de uma trilha estão feitos. */
export function trackProgress(track: RoadmapTrack) {
  const all = track.modules.flatMap((m) => m.topics);
  const done = all.filter((t) => t.state === 'done').length;
  return { done, total: all.length, percent: all.length ? Math.round((done / all.length) * 100) : 0 };
}
