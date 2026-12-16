import type { Project } from './types';
import { t2 } from './text';

/** O projeto com `featured: true` ocupa a largura toda. */
export const projects: Project[] = [
  {
    name: 'Lily’s Club',
    description: t2('Website and event registration platform for a book club in Manaus, with security and LGPD compliance. Freelance client work, live.', 'Site e plataforma de inscrição em eventos para um clube do livro em Manaus, com segurança e LGPD. Trabalho freelance para cliente, no ar.'),
    stack: ['React', 'Node.js', 'Supabase', 'Docker'],
    year: '2026',
    url: 'https://www.lilybookclub.com.br',
    featured: true,
  },
  {
    name: t2('AI-powered web app', 'App web com IA'),
    description: t2('Real-time predictive charts that support business decisions. Built at CESAR, private code.', 'Gráficos preditivos em tempo real para apoiar decisões de negócio. Trabalho no CESAR, código privado.'),
    stack: ['React', 'TypeScript', 'REST'],
    year: '2025',
    url: '/#about',
  },
  {
    name: t2('React components for Mendix', 'Componentes React para Mendix'),
    description: t2('Custom widgets for data-heavy enterprise apps: an accordion and a filterable column selector.', 'Widgets próprios para apps corporativos com muitos dados: accordion e seletor de colunas com filtro.'),
    stack: ['React', 'TypeScript', 'Mendix'],
    year: '2026',
    url: 'https://github.com/ThiagoAbreu9',
  },
];
