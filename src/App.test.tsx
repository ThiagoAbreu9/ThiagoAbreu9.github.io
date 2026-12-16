import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { matchRoute, routes } from './routes';

const html = (path: Parameters<typeof App>[0]['path']) => renderToString(<App path={path} />);

describe('páginas (HTML do build)', () => {
  it('home tem topo, Agora, resumos com botão, Sobre e Stack, em inglês por padrão', () => {
    const h = html('/');
    for (const id of ['now', 'roadmap', 'projects', 'about', 'stack']) expect(h).toContain(`id="${id}"`);
    expect(h).toContain('Follow what I’m');
    expect(h).toMatch(/href="\/roadmap"[^>]*>See the full roadmap/);
    expect(h).toMatch(/href="\/projects"[^>]*>See the projects/);
  });

  it('cada página tem a sua seção e um h1', () => {
    expect(html('/roadmap')).toMatch(/<h1[^>]*>Roadmap<\/h1>/);
    expect(html('/projects')).toMatch(/<h1[^>]*>Projects<\/h1>/);
    expect(html('/roadmap')).not.toContain('id="about"');
  });

  it('home tem redes sociais e a aba de certificações', () => {
    const h = html('/');
    expect(h).toContain('href="https://www.instagram.com/thiagoabreu.dev/"');
    expect(h).toContain('href="https://github.com/ThiagoAbreu9"');
    expect(h).toContain('linkedin.com/in/thiago-abreu-dos-santos');
    expect(h).toContain('Certifications');
  });

  it('todas as páginas têm as redes sociais no rodapé', () => {
    for (const r of routes) {
      const footer = html(r.path).split('<footer')[1] ?? '';
      expect(footer).toContain('instagram.com/thiagoabreu.dev');
      expect(footer).toContain('github.com/ThiagoAbreu9');
      expect(footer).toContain('linkedin.com/in/');
      expect(footer).toContain('href="mailto:');
    }
  });

  it('o menu leva às páginas e marca a atual', () => {
    const h = html('/roadmap');
    for (const r of routes) expect(h).toContain(`href="${r.path}"`);
    expect(h).toContain('href="/#about"');
    expect(h).toMatch(/href="\/roadmap"[^>]*aria-current="page"/);
  });

  it('roadmap só com Web Academy e IA aplicada', () => {
    const h = html('/roadmap');
    expect(h).toContain('Web Academy');
    expect(h).toContain('Applied AI');
    expect(h).not.toContain('My journey');
  });

  it('não mostra vídeos nem a seção de acompanhar', () => {
    for (const r of routes) {
      const h = html(r.path);
      expect(h).not.toContain('id="videos"');
      expect(h).not.toContain('id="follow"');
      expect(h).not.toMatch(/youtube/i);
    }
  });

  it('endereços: barra final, .html e desconhecido', () => {
    expect(matchRoute('/roadmap/').path).toBe('/roadmap');
    expect(matchRoute('/projects.html').path).toBe('/projects');
    expect(matchRoute('/about').path).toBe('/');
    expect(matchRoute('/nada').path).toBe('/');
  });
});
