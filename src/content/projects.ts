import type { Project } from './types';
import { t2 } from './text';

/** O projeto com `featured: true` ocupa a largura toda. */
export const projects: Project[] = [
  {
    name: 'Lily’s Club',
    description: t2('Website and platform for an in-person book club in Manaus: book of the month, past reads, FAQ, login and a meetup registration system with its own API.', 'Site e plataforma do clube do livro presencial de Manaus: livro do mês, acervo de leituras, FAQ, login e sistema de inscrição em encontros com API própria.'),
    stack: ['React', 'Node.js', 'Prisma', 'Supabase', 'Vercel'],
    year: '2026',
    url: 'https://www.lilybookclub.com.br',
    featured: true,
  },
  {
    name: t2('AI-powered web app', 'App web com IA'),
    description: t2('Real-time predictive charts that support business decisions. Built at CESAR, private code.', 'Gráficos preditivos em tempo real para apoiar decisões de negócio. Trabalho no CESAR, código privado.'),
    stack: ['React', 'TypeScript', 'REST'],
    year: '2025',
    url: '#about',
  },
  {
    name: t2('React components for Mendix', 'Componentes React para Mendix'),
    description: t2('Custom widgets for data-heavy enterprise apps: an accordion and a filterable column selector.', 'Widgets próprios para apps corporativos com muitos dados: accordion e seletor de colunas com filtro.'),
    stack: ['React', 'TypeScript', 'Mendix'],
    year: '2026',
    url: 'https://github.com/ThiagoAbreu9',
  },
];
