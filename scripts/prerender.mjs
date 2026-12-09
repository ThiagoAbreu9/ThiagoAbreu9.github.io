// Pré-renderiza cada página em inglês (index.html, roadmap.html, projects.html, about.html),
// para o site abrir rápido e funcionar mesmo sem JavaScript.
// O GitHub Pages serve /roadmap a partir de roadmap.html. O 404.html é a home.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const SITE = 'https://thiagoabreu9.github.io';
const clientDir = resolve('dist/client');
const { render, routes } = await import(pathToFileURL(resolve('dist/server/entry-server.js')).href);

const template = readFileSync(resolve(clientDir, 'index.html'), 'utf8');
if (!template.includes('<!--app-->')) throw new Error('Marcador <!--app--> não encontrado no index.html');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const page = (route) => {
  const url = SITE + route.path;
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(route.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(route.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(route.description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace('</head>', `<link rel="canonical" href="${url}">\n</head>`)
    .replace('<!--app-->', render(route.path));
};

for (const route of routes) {
  const name = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  const html = page(route);
  writeFileSync(resolve(clientDir, name), html);
  if (route.path === '/') writeFileSync(resolve(clientDir, '404.html'), html.replace('</head>', '<meta name="robots" content="noindex">\n</head>'));
  console.log(`Pré-renderizado: ${name}`);
}
rmSync(resolve('dist/server'), { recursive: true, force: true });
