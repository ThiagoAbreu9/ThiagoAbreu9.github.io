/** Páginas do site. Cada uma vira um HTML pré-renderizado no build (ex.: /roadmap → roadmap.html). */
export const routes = [
  { path: '/', id: 'home', title: 'Thiago Abreu', description: 'Thiago Abreu, Full Stack Software Engineer in Manaus, Brazil. Follow what I’m building and studying.' },
  { path: '/roadmap', id: 'roadmap', title: 'Roadmap · Thiago Abreu', description: 'What I’m studying: UFAM’s Web Academy and an applied AI roadmap, from LLM fundamentals to production.' },
  { path: '/projects', id: 'projects', title: 'Projects · Thiago Abreu', description: 'Recent work by Thiago Abreu, with the stack behind each project.' },
  { path: '/about', id: 'about', title: 'About · Thiago Abreu', description: 'Experience and stack: four years at CESAR, from Android to React, TypeScript and Node.js.' },
] as const;

export type Route = (typeof routes)[number];
export type RoutePath = Route['path'];

/** Acha a página de um endereço; endereço desconhecido cai na home. */
export function matchRoute(pathname: string): Route {
  const clean = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  return routes.find((r) => r.path === clean) ?? routes[0];
}
