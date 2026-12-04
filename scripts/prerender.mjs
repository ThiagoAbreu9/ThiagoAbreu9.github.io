// Pré-renderiza a página em inglês no index.html do build,
// para o site abrir rápido e funcionar mesmo sem JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const clientDir = resolve('dist/client');
const serverEntry = resolve('dist/server/entry-server.js');

const { render } = await import(pathToFileURL(serverEntry).href);
const html = render();

const file = resolve(clientDir, 'index.html');
const template = readFileSync(file, 'utf8');
if (!template.includes('<!--app-->')) throw new Error('Marcador <!--app--> não encontrado no index.html');
writeFileSync(file, template.replace('<!--app-->', html));
rmSync(resolve('dist/server'), { recursive: true, force: true });
console.log(`Pré-renderizado: dist/client/index.html (${(html.length / 1024).toFixed(1)} KB de HTML)`);
