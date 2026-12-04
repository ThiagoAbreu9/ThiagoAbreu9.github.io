import type { StackGroup } from './types';
import { t2 } from './text';

/** `main: true` destaca o que mais uso hoje. */
export const stack: StackGroup[] = [
  { title: t2('Languages', 'Linguagens'), items: [
    { name: 'TypeScript', main: true }, { name: 'JavaScript', main: true }, { name: 'Java' }, { name: 'Kotlin' }, { name: 'SQL' }, { name: t2('HTML & CSS', 'HTML e CSS') },
  ] },
  { title: 'Front-end', items: [
    { name: 'React', main: true }, { name: 'Vite' }, { name: t2('State management', 'Gerenciamento de estado') }, { name: 'Bootstrap' }, { name: 'Mendix' },
  ] },
  { title: 'Back-end', items: [
    { name: 'Node.js', main: true }, { name: 'Express' }, { name: 'REST APIs' }, { name: 'Prisma' }, { name: 'PostgreSQL' }, { name: 'Supabase' },
  ] },
  { title: t2('Delivery', 'Entrega'), items: [
    { name: t2('Git, GitLab & Gerrit', 'Git, GitLab e Gerrit') }, { name: 'Docker' }, { name: t2('Testing', 'Testes') }, { name: 'CI/CD' }, { name: 'Vercel' }, { name: t2('Scrum & Jira', 'Scrum e Jira') },
  ] },
];
