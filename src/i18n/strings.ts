import type { Lang, TopicState, VideoState } from '../content/types';

/** Textos fixos da interface. Toda chave existe nos dois idiomas (o teste garante). */
export const strings = {
  en: {
    navHome: 'Home', navNow: 'Now', navRoadmap: 'Roadmap', navProjects: 'Projects', navVideos: 'Videos', navAbout: 'About', navFollow: 'Follow',
    navLabel: 'Sections', langLabel: 'Language',
    status: 'Open to remote roles · building in public',
    heroTitleA: 'Follow what I’m ', heroTitleB: 'building and learning.',
    heroLeadA: 'I’m Thiago, a Software Engineer at CESAR in Manaus, Brazil. Here I log my projects with ',
    heroLeadB: 'React, TypeScript and Node.js',
    heroLeadC: ' and the roadmap of what I’m studying.',
    ctaRoadmap: 'See the roadmap', ctaVideos: 'Upcoming videos', ctaProjects: 'See projects', place: 'Manaus, Brazil',
    photoAlt: 'Thiago smiling, sitting inside a blue cable car with trees in the background',
    nowTitle: 'What I’m focused on this month.',
    updated: 'Updated', inspired: 'inspired by', nowPages: '/now pages',
    roadmapTitle: 'Where I’m heading, and what’s already behind me.',
    roadmapTeaserTitle: 'What I’m studying, track by track.', roadmapMore: 'See the full roadmap', studyingNow: 'now:',
    projectsTeaserTitle: 'Some of what I’ve built.', projectsMore: 'See the projects',
    progress: (done: number, total: number) => `${done} of ${total} done`,
    projectsTitle: 'Recent work, with the stack behind each one.', featured: 'Featured',
    videosTitle: 'Coming soon on YouTube.',
    videosLead: 'Behind the scenes of my projects, with React, TypeScript and Node. The channel launches soon.',
    aboutTitle: 'Where I come from: four years at CESAR, from the operating system to the browser.',
    experienceTab: 'Experience', certificationsTab: 'Certifications', certificate: 'Certificate', socialLabel: 'Social media',
    stackTitle: 'The languages and tools I use every day.', stackNote: 'Highlighted: what I use the most today.',
    followTitle: 'Follow the journey.',
    followLead: 'The code lives on GitHub and the videos are coming to YouTube. I update this page every week.',
    soon: 'soon',
    footer: 'Manaus, Brazil · Computer Engineering, UFAM',
    locale: 'en-US',
  },
  pt: {
    navHome: 'Início', navNow: 'Agora', navRoadmap: 'Roadmap', navProjects: 'Projetos', navVideos: 'Vídeos', navAbout: 'Sobre', navFollow: 'Acompanhar',
    navLabel: 'Seções', langLabel: 'Idioma',
    status: 'Aberto a vagas remotas · construindo em público',
    heroTitleA: 'Acompanhe o que estou ', heroTitleB: 'construindo e aprendendo.',
    heroLeadA: 'Sou o Thiago, Software Engineer no CESAR, em Manaus. Aqui registro meus projetos com ',
    heroLeadB: 'React, TypeScript e Node.js',
    heroLeadC: ' e o roadmap do que estou estudando.',
    ctaRoadmap: 'Ver o roadmap', ctaVideos: 'Próximos vídeos', ctaProjects: 'Ver projetos', place: 'Manaus, AM',
    photoAlt: 'Thiago sorrindo, sentado numa cabine azul de teleférico com árvores ao fundo',
    nowTitle: 'No que estou focado neste mês.',
    updated: 'Atualizado em', inspired: 'inspirado nas', nowPages: 'páginas /now',
    roadmapTitle: 'Para onde estou indo, e o que já ficou para trás.',
    roadmapTeaserTitle: 'O que estou estudando, trilha por trilha.', roadmapMore: 'Ver o roadmap completo', studyingNow: 'agora:',
    projectsTeaserTitle: 'Um pouco do que já construí.', projectsMore: 'Ver os projetos',
    progress: (done: number, total: number) => `${done} de ${total} feitos`,
    projectsTitle: 'Trabalho recente, com a stack de cada um.', featured: 'Destaque',
    videosTitle: 'Em breve no YouTube.',
    videosLead: 'Os bastidores dos meus projetos, com React, TypeScript e Node. O canal estreia em breve.',
    aboutTitle: 'De onde venho: quatro anos no CESAR, do sistema operacional ao navegador.',
    experienceTab: 'Experiência', certificationsTab: 'Certificações', certificate: 'Certificado', socialLabel: 'Redes sociais',
    stackTitle: 'As linguagens e ferramentas que uso no dia a dia.', stackNote: 'Em destaque: o que mais uso hoje.',
    followTitle: 'Acompanhe a jornada.',
    followLead: 'O código fica no GitHub e os vídeos vão para o YouTube. Atualizo esta página toda semana.',
    soon: 'em breve',
    footer: 'Manaus, AM · Engenharia da Computação, UFAM',
    locale: 'pt-BR',
  },
} as const;

export type Strings = (typeof strings)[Lang];

export const topicStateLabel: Record<Lang, Record<TopicState, string>> = {
  en: { done: 'done', now: 'now', next: 'later' },
  pt: { done: 'feito', now: 'agora', next: 'depois' },
};

export const videoStateLabel: Record<Lang, Record<VideoState, string>> = {
  en: { script: 'scripting', rec: 'recording', plan: 'planned' },
  pt: { script: 'roteiro', rec: 'gravando', plan: 'planejado' },
};
